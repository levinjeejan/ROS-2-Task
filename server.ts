import 'dotenv/config';
import crypto from 'node:crypto';
import path from 'node:path';
import express, { type NextFunction, type Request, type Response } from 'express';
import { createServer as createViteServer } from 'vite';
import { computeGroundTruthScore } from './server/groundTruth';
import { MockTelemetryHub, isValidSourceMode } from './server/mockStream';

const PORT = Number(process.env.PORT) || 3000;
const SESSION_TTL_MS = 1000 * 60 * 60 * 4; // 4 hours
const MIN_SETUP_PASSCODE_LENGTH = 6;

interface AdminSession {
  createdAt: number;
}

interface StoredHash {
  saltHex: string;
  hashHex: string;
}

// In-memory auth state: zero plaintext secrets persisted to disk.
const activeSessions = new Map<string, AdminSession>();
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

function issueSessionToken(): string {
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

function writeSseEvent(res: Response, eventName: string, payload: unknown): void {
  res.write(`event: ${eventName}\n`);
  res.write(`data: ${JSON.stringify(payload)}\n\n`);
}

async function startServer(): Promise<void> {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '64kb' }));

  const hub = new MockTelemetryHub();
  const clients = new Set<Response>();

  const broadcastTick = () => {
    if (clients.size === 0) return;
    hub.advanceTick(1.0);
    const status = hub.buildStatusEvent();
    const physics = hub.getSource() === 'gazebo' ? hub.buildPhysicsEvent() : null;
    const rgb = hub.buildFrameEvent('rgb');
    const thermal = hub.buildFrameEvent('thermal');
    const depth = hub.buildFrameEvent('depth');

    for (const res of clients) {
      writeSseEvent(res, 'status', status);
      if (physics) writeSseEvent(res, 'physics', physics);
      if (rgb) writeSseEvent(res, 'frame_rgb', rgb);
      if (thermal) writeSseEvent(res, 'frame_thermal', thermal);
      if (depth) writeSseEvent(res, 'frame_depth', depth);
    }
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
    if (!body || typeof body !== 'object') {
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

    for (const client of clients) {
      writeSseEvent(client, 'status', status);
      if (physics) writeSseEvent(client, 'physics', physics);
      if (rgb) writeSseEvent(client, 'frame_rgb', rgb);
      if (thermal) writeSseEvent(client, 'frame_thermal', thermal);
      if (depth) writeSseEvent(client, 'frame_depth', depth);
    }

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

  app.post('/api/admin/setup', (req: Request, res: Response) => {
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

  app.post('/api/admin/login', (req: Request, res: Response) => {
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
    app.use(express.static(distDir));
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
