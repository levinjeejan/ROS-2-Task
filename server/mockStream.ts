import fs from 'node:fs';
import path from 'node:path';
import type { DetectedFindingInput } from './groundTruth';

export type DataSourceMode = 'sim' | 'hardware' | 'gazebo' | 'replay-gazebo';
export type SensorChipState = 'ONLINE' | 'DEGRADED' | 'OFFLINE' | 'NO_FRAME';

export interface StatusEventPayload {
  source: DataSourceMode;
  sim_time: number;
  rtf: number;
  mission_state: string;
  sensors: {
    rgb: SensorChipState;
    thermal: SensorChipState;
    depth: SensorChipState;
    imu: SensorChipState;
    range: SensorChipState;
    comms: SensorChipState;
  };
  ts: number;
}

export interface FrameEventPayload {
  jpeg: string;
  width: number;
  height: number;
  frame_id: string;
  ts: number;
}

export interface PhysicsEventPayload {
  linear_velocity: { x: number; y: number; z: number };
  angular_velocity: { x: number; y: number; z: number };
  thrusters: [number, number, number, number, number, number];
  delta_v_used: number;
  angular_momentum_mag: number;
  ts: number;
}

const VALID_SOURCES: readonly DataSourceMode[] = ['sim', 'hardware', 'gazebo', 'replay-gazebo'];

const FRAME_FILENAMES = {
  rgb: 'inspector_rgb_feed_1797625656527.jpg',
  thermal: 'inspector_thermal_feed_1797625657393.jpg',
  depth: 'inspector_depth_feed_1797625655824.jpg',
} as const;

function loadFrameBase64(filename: string): string | null {
  const candidates = [
    path.resolve(process.cwd(), 'src', 'assets', 'images', filename),
    path.resolve(process.cwd(), 'dist', 'src', 'assets', 'images', filename),
  ];
  for (const filePath of candidates) {
    try {
      if (fs.existsSync(filePath)) {
        return fs.readFileSync(filePath).toString('base64');
      }
    } catch {
      // fall through to next candidate
    }
  }
  return null;
}

const INITIAL_FINDINGS: DetectedFindingInput[] = [
  {
    id: 'F-101',
    panel_id: 'HULL-FWD-A',
    kind: 'crack',
    severity: 2,
    confidence: 0.91,
    position_world: { x: 1.88, y: -0.45, z: 0.93 },
    note: 'Hairline seam crack detected in RGB + depth edge pass.',
    ts: 12.4,
  },
  {
    id: 'F-102',
    panel_id: 'HULL-FWD-A',
    kind: 'dent',
    severity: 1,
    confidence: 0.84,
    position_world: { x: 1.97, y: -0.14, z: 0.81 },
    note: 'Circular depression consistent with micrometeoroid impact.',
    ts: 18.2,
  },
  {
    id: 'F-103',
    panel_id: 'SOLAR-STBD-1',
    kind: 'hotspot',
    severity: 3,
    confidence: 0.96,
    position_world: { x: 0.65, y: 2.11, z: 0.27 },
    note: 'Thermal peak at 391 K (+118 C) above panel baseline.',
    ts: 27.6,
  },
  {
    id: 'F-104',
    panel_id: 'HULL-AFT-B',
    kind: 'crack',
    severity: 2,
    confidence: 0.78,
    position_world: { x: -1.61, y: 0.39, z: -0.48 },
    note: 'Stress line near aft truss attachment bracket.',
    ts: 34.1,
  },
  {
    id: 'F-105',
    panel_id: 'SOLAR-PORT-2',
    kind: 'hotspot',
    severity: 1,
    confidence: 0.58,
    position_world: { x: 1.12, y: 1.64, z: 0.15 },
    note: 'Specular sun-glint candidate flagged for review.',
    ts: 41.8,
  },
];

function parseInitialSource(): DataSourceMode {
  const raw = (process.env.SOURCE ?? 'gazebo').trim().toLowerCase();
  if ((VALID_SOURCES as readonly string[]).includes(raw)) {
    return raw as DataSourceMode;
  }
  return 'gazebo';
}

export function isValidSourceMode(value: unknown): value is DataSourceMode {
  return typeof value === 'string' && (VALID_SOURCES as readonly string[]).includes(value);
}

/**
 * Stateful mock SSE stream source mirroring the Task 2 backend contract.
 * Keeps event names exact: status, frame_rgb, frame_thermal, frame_depth, physics, finding.
 */
export class MockTelemetryHub {
  private source: DataSourceMode = parseInitialSource();
  private framesEnabled = true;
  private tickCount = 0;
  private simTime = 42.0;
  private deltaVUsed = 1.84;
  private readonly frameCache: Record<'rgb' | 'thermal' | 'depth', string | null>;
  private readonly findings: DetectedFindingInput[] = [...INITIAL_FINDINGS];

  constructor() {
    this.frameCache = {
      rgb: loadFrameBase64(FRAME_FILENAMES.rgb),
      thermal: loadFrameBase64(FRAME_FILENAMES.thermal),
      depth: loadFrameBase64(FRAME_FILENAMES.depth),
    };
  }

  public getSource(): DataSourceMode {
    return this.source;
  }

  public getFramesEnabled(): boolean {
    return this.framesEnabled;
  }

  public setControl(opts: { source?: DataSourceMode; framesEnabled?: boolean }): void {
    if (opts.source && isValidSourceMode(opts.source)) {
      this.source = opts.source;
    }
    if (typeof opts.framesEnabled === 'boolean') {
      this.framesEnabled = opts.framesEnabled;
    }
  }

  public getFindings(): readonly DetectedFindingInput[] {
    return this.findings;
  }

  public advanceTick(dtSec = 1.0): void {
    this.tickCount += 1;
    if (this.source === 'gazebo' || this.source === 'replay-gazebo') {
      const rtf = this.computeRtf();
      this.simTime = Number((this.simTime + dtSec * rtf).toFixed(2));
      this.deltaVUsed = Number((this.deltaVUsed + 0.012 + 0.008 * Math.abs(Math.sin(this.tickCount * 0.4))).toFixed(3));
    }
  }

  private computeRtf(): number {
    return Number((0.94 + 0.05 * Math.sin(this.tickCount * 0.25)).toFixed(2));
  }

  public buildStatusEvent(): StatusEventPayload {
    const camState: SensorChipState = this.framesEnabled ? 'ONLINE' : 'NO_FRAME';
    const hasFrames = this.framesEnabled;
    return {
      source: this.source,
      sim_time: this.simTime,
      rtf: this.source === 'gazebo' ? this.computeRtf() : 1.0,
      mission_state: this.framesEnabled ? 'SCANNING' : 'SENSOR_HOLD',
      sensors: {
        rgb: hasFrames && this.frameCache.rgb ? camState : 'OFFLINE',
        thermal: hasFrames && this.frameCache.thermal ? camState : 'OFFLINE',
        depth: hasFrames && this.frameCache.depth ? camState : 'OFFLINE',
        imu: 'ONLINE',
        range: 'ONLINE',
        comms: this.source === 'hardware' ? 'DEGRADED' : 'ONLINE',
      },
      ts: Date.now(),
    };
  }

  public buildPhysicsEvent(): PhysicsEventPayload {
    const t = this.tickCount * 0.45;
    const vx = Number((0.18 * Math.sin(t)).toFixed(3));
    const vy = Number((0.12 * Math.cos(t * 0.8)).toFixed(3));
    const vz = Number((0.05 * Math.sin(t * 0.5 + 1.1)).toFixed(3));
    const wx = Number((0.04 * Math.cos(t * 0.6)).toFixed(3));
    const wy = Number((0.07 * Math.sin(t * 0.9)).toFixed(3));
    const wz = Number((0.03 * Math.cos(t * 0.35)).toFixed(3));

    const thrusters: [number, number, number, number, number, number] = [
      Number(Math.max(0, Math.min(1, 0.42 + 0.38 * Math.sin(t))).toFixed(2)),
      Number(Math.max(0, Math.min(1, 0.42 - 0.38 * Math.sin(t))).toFixed(2)),
      Number(Math.max(0, Math.min(1, 0.28 + 0.25 * Math.cos(t * 1.1))).toFixed(2)),
      Number(Math.max(0, Math.min(1, 0.22 + 0.22 * Math.sin(t * 1.3 + 0.8))).toFixed(2)),
      Number(Math.max(0, Math.min(1, 0.16 + 0.14 * Math.cos(t * 0.7))).toFixed(2)),
      Number(Math.max(0, Math.min(1, 0.19 + 0.18 * Math.sin(t * 0.9 + 2.0))).toFixed(2)),
    ];

    // Approximate rigid-body angular momentum |I * w| for the 12 kg chassis (Ixx=0.36, Iyy=0.36, Izz=0.41).
    const hMag = Number(
      Math.hypot(0.36 * wx, 0.36 * wy, 0.41 * wz).toFixed(4)
    );

    return {
      linear_velocity: { x: vx, y: vy, z: vz },
      angular_velocity: { x: wx, y: wy, z: wz },
      thrusters,
      delta_v_used: this.deltaVUsed,
      angular_momentum_mag: hMag,
      ts: Date.now(),
    };
  }

  public buildFrameEvent(channel: 'rgb' | 'thermal' | 'depth'): FrameEventPayload | null {
    if (!this.framesEnabled) return null;
    const jpeg = this.frameCache[channel];
    if (!jpeg) return null;
    const specs = {
      rgb: { width: 640, height: 480, frame_id: 'camera_rgb_optical_frame' },
      thermal: { width: 320, height: 240, frame_id: 'camera_thermal_optical_frame' },
      depth: { width: 320, height: 240, frame_id: 'camera_depth_optical_frame' },
    }[channel];
    return {
      jpeg,
      width: specs.width,
      height: specs.height,
      frame_id: specs.frame_id,
      ts: Date.now(),
    };
  }
}
