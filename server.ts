import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import express, { type NextFunction, type Request, type Response } from 'express';
import { createServer as createViteServer } from 'vite';
import { computeGroundTruthScore } from './server/groundTruth';
import { MockTelemetryHub, isValidSourceMode } from './server/mockStream';

const PORT = Number(process.env.PORT) || 3000;
const SESSION_TTL_MS = 1000 * 60 * 60 * 4; // 4 hours
const MAX_SESSIONS = 100;
const MAX_SSE_CLIENTS = 50;
const MIN_SETUP_PASSCODE_LENGTH = 6;
const AUTH_WINDOW_MS = 60_000;
const AUTH_MAX_ATTEMPTS = 10;

interface AdminSession {
  createdAt: number;
}

interface StoredHash {
  saltHex: string;
  hashHex: string;
}

interface RateBucket {
  count: number;
  resetAt: number;
}

// In-memory auth & rate-limit state: zero plaintext secrets persisted to disk.
const activeSessions = new Map<string, AdminSession>();
const authRateBuckets = new Map<string, RateBucket>();
let claimedPasscodeHash: StoredHash | null = null;

function getEnvPasscode(): string {
  return (process.env.ADMIN_PASSCODE ?? '').trim();
}

function hashPasscode(passcode: string): StoredHash {
  const salt = crypto.randomBytes(16);
  const derived = crypto.scryptSync(passcode, salt, 32);
  return {
    saltHex: salt.toString('hex'),
    hashHex: derived.toString('hex'),
  };
}

function verifyPasscodeAgainstEnv(input: string, envPasscode: string): boolean {
  const a = crypto.createHash('sha256').update(input, 'utf8').digest();
  const b = crypto.createHash('sha256').update(envPasscode, 'utf8').digest();
  return crypto.timingSafeEqual(a, b);
}

function verifyPasscodeAgainstHash(input: string, stored: StoredHash): boolean {
  const salt = Buffer.from(stored.saltHex, 'hex');
  const expected = Buffer.from(stored.hashHex, 'hex');
  const actual = crypto.scryptSync(input, salt, 32);
  if (actual.length !== expected.length) return false;
  return crypto.timingSafeEqual(actual, expected);
}

function verifyAdminPasscode(input: string): boolean {
  const envPasscode = getEnvPasscode();
  if (envPasscode.length > 0) {
    return verifyPasscodeAgainstEnv(input, envPasscode);
  }
  if (claimedPasscodeHash) {
    return verifyPasscodeAgainstHash(input, claimedPasscodeHash);
  }
  return false;
}

function pruneExpiredSessions(now = Date.now()): void {
  for (const [token, session] of activeSessions.entries()) {
    if (now - session.createdAt > SESSION_TTL_MS) {
      activeSessions.delete(token);
    }
  }
  // Enforce bounded memory by evicting oldest entries if cap is exceeded.
  if (activeSessions.size >= MAX_SESSIONS) {
    const oldestKey = activeSessions.keys().next().value;
    if (oldestKey) activeSessions.delete(oldestKey);
  }
}

function issueSessionToken(): string {
  pruneExpiredSessions();
  const token = crypto.randomBytes(32).toString('hex');
  activeSessions.set(token, { createdAt: Date.now() });
  return token;
}

function extractBearerToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) return null;
  const token = header.slice('Bearer '.length).trim();
  return token.length > 0 ? token : null;
}

function isTokenValid(token: string | null): boolean {
  if (!token) return false;
  const session = activeSessions.get(token);
  if (!session) return false;
  if (Date.now() - session.createdAt > SESSION_TTL_MS) {
    activeSessions.delete(token);
    return false;
  }
  return true;
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const token = extractBearerToken(req);
  if (!isTokenValid(token)) {
    res.status(401).json({ error: 'Admin authentication required.' });
    return;
  }
  next();
}

function authRateLimit(req: Request, res: Response, next: NextFunction): void {
  const now = Date.now();
  const key = req.ip || req.socket.remoteAddress || 'unknown';
  const existing = authRateBuckets.get(key);
  if (!existing || now >= existing.resetAt) {
    authRateBuckets.set(key, { count: 1, resetAt: now + AUTH_WINDOW_MS });
    if (authRateBuckets.size > 500) {
      for (const [k, v] of authRateBuckets.entries()) {
        if (now >= v.resetAt) authRateBuckets.delete(k);
      }
    }
    next();
    return;
  }
  if (existing.count >= AUTH_MAX_ATTEMPTS) {
    const retryAfterSec = Math.max(1, Math.ceil((existing.resetAt - now) / 1000));
    res.setHeader('Retry-After', String(retryAfterSec));
    res.status(429).json({ error: 'Too many attempts. Try again shortly.' });
    return;
  }
  existing.count += 1;
  next();
}

function writeSseEvent(res: Response, eventName: string, payload: unknown): boolean {
  try {
    res.write(`event: ${eventName}\n`);
    res.write(`data: ${JSON.stringify(payload)}\n\n`);
    return true;
  } catch {
    return false;
  }
}

async function startServer(): Promise<void> {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Security headers (omit X-Frame-Options so iframe preview continues working).
  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'no-referrer');
    next();
  });

  // Never cache admin auth or ground-truth score responses.
  app.use('/api/admin', (_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('Cache-Control', 'no-store');
    next();
  });

  app.use(express.json({ limit: '64kb' }));

  // Clean JSON error response instead of default Express HTML stack trace.
  app.use((err: unknown, _req: Request, res: Response, next: NextFunction) => {
    if (err && typeof err === 'object' && 'type' in err && (err as { type?: string }).type === 'entity.parse.failed') {
      res.status(400).json({ error: 'Invalid JSON request body.' });
      return;
    }
    next(err);
  });

  const hub = new MockTelemetryHub();
  const clients = new Set<Response>();

  const broadcastEventToAll = (eventName: string, payload: unknown) => {
    for (const client of Array.from(clients)) {
      if (!writeSseEvent(client, eventName, payload)) {
        clients.delete(client);
      }
    }
  };

  const broadcastTick = () => {
    if (clients.size === 0) return;
    hub.advanceTick(1.0);
    const status = hub.buildStatusEvent();
    const physics = hub.getSource() === 'gazebo' ? hub.buildPhysicsEvent() : null;
    const rgb = hub.buildFrameEvent('rgb');
    const thermal = hub.buildFrameEvent('thermal');
    const depth = hub.buildFrameEvent('depth');

    broadcastEventToAll('status', status);
    if (physics) broadcastEventToAll('physics', physics);
    if (rgb) broadcastEventToAll('frame_rgb', rgb);
    if (thermal) broadcastEventToAll('frame_thermal', thermal);
    if (depth) broadcastEventToAll('frame_depth', depth);
  };

  setInterval(broadcastTick, 1000).unref();

  const pushSnapshot = (res: Response) => {
    writeSseEvent(res, 'status', hub.buildStatusEvent());
    if (hub.getSource() === 'gazebo') {
      writeSseEvent(res, 'physics', hub.buildPhysicsEvent());
    }
    const rgb = hub.buildFrameEvent('rgb');
    const thermal = hub.buildFrameEvent('thermal');
    const depth = hub.buildFrameEvent('depth');
    if (rgb) writeSseEvent(res, 'frame_rgb', rgb);
    if (thermal) writeSseEvent(res, 'frame_thermal', thermal);
    if (depth) writeSseEvent(res, 'frame_depth', depth);
    for (const finding of hub.getFindings()) {
      writeSseEvent(res, 'finding', finding);
    }
  };

  // --- SSE Telemetry Stream ---
  app.get('/api/stream', (req: Request, res: Response) => {
    if (clients.size >= MAX_SSE_CLIENTS) {
      res.status(503).json({ error: 'Too many active stream subscribers.' });
      return;
    }
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

    clients.add(res);
    pushSnapshot(res);

    req.on('close', () => {
      clients.delete(res);
    });
  });

  // --- Mock stream control (switches demo source & signal state for acceptance checks) ---
  app.post('/api/mock/control', (req: Request, res: Response) => {
    const body = req.body as { source?: unknown; framesEnabled?: unknown } | undefined;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({ error: 'Invalid request body.' });
      return;
    }

    let nextSource = hub.getSource();
    if (body.source !== undefined) {
      if (!isValidSourceMode(body.source)) {
        res.status(400).json({ error: 'Invalid source value.' });
        return;
      }
      nextSource = body.source;
    }

    let nextFrames = hub.getFramesEnabled();
    if (body.framesEnabled !== undefined) {
      if (typeof body.framesEnabled !== 'boolean') {
        res.status(400).json({ error: 'framesEnabled must be a boolean.' });
        return;
      }
      nextFrames = body.framesEnabled;
    }

    hub.setControl({ source: nextSource, framesEnabled: nextFrames });

    const status = hub.buildStatusEvent();
    const physics = hub.getSource() === 'gazebo' ? hub.buildPhysicsEvent() : null;
    const rgb = hub.buildFrameEvent('rgb');
    const thermal = hub.buildFrameEvent('thermal');
    const depth = hub.buildFrameEvent('depth');

    broadcastEventToAll('status', status);
    if (physics) broadcastEventToAll('physics', physics);
    if (rgb) broadcastEventToAll('frame_rgb', rgb);
    if (thermal) broadcastEventToAll('frame_thermal', thermal);
    if (depth) broadcastEventToAll('frame_depth', depth);

    res.json({
      source: hub.getSource(),
      framesEnabled: hub.getFramesEnabled(),
    });
  });

  // --- Admin Auth Endpoints (no secrets ever leave the server) ---
  app.get('/api/admin/session', (req: Request, res: Response) => {
    const token = extractBearerToken(req);
    res.json({
      configured: getEnvPasscode().length > 0,
      claimed: claimedPasscodeHash !== null,
      authenticated: isTokenValid(token),
    });
  });

  app.post('/api/admin/setup', authRateLimit, (req: Request, res: Response) => {
    if (getEnvPasscode().length > 0) {
      res.status(409).json({ error: 'Admin passcode is already configured on the server.' });
      return;
    }
    if (claimedPasscodeHash !== null) {
      res.status(409).json({ error: 'Admin passcode has already been set.' });
      return;
    }
    const raw = (req.body as { passcode?: unknown } | undefined)?.passcode;
    if (typeof raw !== 'string' || raw.trim().length < MIN_SETUP_PASSCODE_LENGTH) {
      res.status(400).json({
        error: `Passcode must be at least ${MIN_SETUP_PASSCODE_LENGTH} characters.`,
      });
      return;
    }
    claimedPasscodeHash = hashPasscode(raw.trim());
    const token = issueSessionToken();
    res.status(201).json({ token, authenticated: true });
  });

  app.post('/api/admin/login', authRateLimit, (req: Request, res: Response) => {
    const envConfigured = getEnvPasscode().length > 0;
    if (!envConfigured && claimedPasscodeHash === null) {
      res.status(409).json({ error: 'Admin passcode is not configured yet. Complete setup first.' });
      return;
    }
    const raw = (req.body as { passcode?: unknown } | undefined)?.passcode;
    if (typeof raw !== 'string' || raw.trim().length === 0) {
      res.status(400).json({ error: 'Passcode is required.' });
      return;
    }
    if (!verifyAdminPasscode(raw.trim())) {
      res.status(401).json({ error: 'Invalid passcode.' });
      return;
    }
    const token = issueSessionToken();
    res.json({ token, authenticated: true });
  });

  app.post('/api/admin/logout', (req: Request, res: Response) => {
    const token = extractBearerToken(req);
    if (token) activeSessions.delete(token);
    res.json({ ok: true });
  });

  // --- Protected Ground-Truth Score Endpoint (server-only manifest) ---
  app.get('/api/admin/score', requireAdmin, (_req: Request, res: Response) => {
    const score = computeGroundTruthScore(hub.getFindings());
    res.json(score);
  });

  // --- Frontend Middleware / Static Serving ---
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    const gzipCache = new Map<string, { mtimeMs: number; buffer: Buffer }>();
    const mimeByExt: Record<string, string> = {
      '.js': 'application/javascript; charset=utf-8',
      '.mjs': 'application/javascript; charset=utf-8',
      '.css': 'text/css; charset=utf-8',
      '.html': 'text/html; charset=utf-8',
      '.svg': 'image/svg+xml; charset=utf-8',
      '.json': 'application/json; charset=utf-8',
    };

    app.use((req: Request, res: Response, next: NextFunction) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        next();
        return;
      }
      if (req.path.startsWith('/api/')) {
        next();
        return;
      }
      const acceptEncoding = req.headers['accept-encoding'] ?? '';
      if (!acceptEncoding.includes('gzip')) {
        next();
        return;
      }
      const relPath = req.path === '/' ? '/index.html' : req.path;
      const ext = path.extname(relPath).toLowerCase();
      const contentType = mimeByExt[ext];
      if (!contentType) {
        next();
        return;
      }
      const safePath = path.resolve(distDir, `.${relPath}`);
      if (!safePath.startsWith(distDir + path.sep)) {
        next();
        return;
      }
      fs.stat(safePath, (statErr, stat) => {
        if (statErr || !stat.isFile()) {
          next();
          return;
        }
        const sendBuffer = (buf: Buffer) => {
          res.setHeader('Content-Type', contentType);
          res.setHeader('Content-Encoding', 'gzip');
          res.setHeader('Vary', 'Accept-Encoding');
          if (relPath.startsWith('/assets/')) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else {
            res.setHeader('Cache-Control', 'public, max-age=300');
          }
          res.setHeader('Content-Length', String(buf.length));
          if (req.method === 'HEAD') {
            res.end();
          } else {
            res.end(buf);
          }
        };
        const cached = gzipCache.get(safePath);
        if (cached && cached.mtimeMs === stat.mtimeMs) {
          sendBuffer(cached.buffer);
          return;
        }
        fs.readFile(safePath, (readErr, raw) => {
          if (readErr) {
            next();
            return;
          }
          zlib.gzip(raw, { level: 6 }, (gzErr, gzBuf) => {
            if (gzErr) {
              next();
              return;
            }
            if (gzipCache.size > 128) gzipCache.clear();
            gzipCache.set(safePath, { mtimeMs: stat.mtimeMs, buffer: gzBuf });
            sendBuffer(gzBuf);
          });
        });
      });
    });

    app.use(express.static(distDir, { maxAge: '1h' }));
    app.get(/^(?!\/api\/).*/, (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Space Inspector server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
