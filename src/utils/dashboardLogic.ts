import type { DataSourceMode, SensorChipState, Vec3 } from '../data/dashboardTypes';

export interface SourceBadgeInfo {
  label: string;
  className: string;
  description: string;
}

const SOURCE_BADGE_MAP: Record<DataSourceMode, SourceBadgeInfo> = {
  sim: {
    label: 'SIM',
    className: 'source-badge source-badge--sim',
    description: 'Task 1 Python simulator',
  },
  hardware: {
    label: 'HARDWARE',
    className: 'source-badge source-badge--hardware',
    description: 'Physical inspector hardware',
  },
  gazebo: {
    label: 'GAZEBO',
    className: 'source-badge source-badge--gazebo',
    description: 'Gazebo Fortress via ROS 2 Humble',
  },
  'replay-gazebo': {
    label: 'REPLAY OF GAZEBO RUN',
    className: 'source-badge source-badge--replay-gazebo',
    description: 'Recorded Gazebo telemetry replay',
  },
};

export function getSourceBadgeInfo(source: DataSourceMode): SourceBadgeInfo {
  return SOURCE_BADGE_MAP[source] ?? SOURCE_BADGE_MAP.sim;
}

export function shouldShowSimTime(source: DataSourceMode): boolean {
  return source === 'gazebo';
}

export function shouldShowPhysicsPanel(source: DataSourceMode): boolean {
  return source === 'gazebo';
}

export function formatSimTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '00:00.0';
  const totalTenths = Math.round(seconds * 10);
  const mins = Math.floor(totalTenths / 600);
  const remTenths = totalTenths % 600;
  const remSec = (remTenths / 10).toFixed(1);
  return `${String(mins).padStart(2, '0')}:${remSec.padStart(4, '0')}`;
}

export function formatRtf(rtf: number): string {
  if (!Number.isFinite(rtf)) return '—';
  return `${rtf.toFixed(2)}×`;
}

export function formatSigned(value: number, digits = 3): string {
  if (!Number.isFinite(value)) return `+${(0).toFixed(digits)}`;
  const threshold = Math.pow(10, -digits) / 2;
  const normalized = Math.abs(value) < threshold ? 0 : value;
  const fixed = normalized.toFixed(digits);
  return normalized >= 0 ? `+${fixed}` : fixed;
}

export function formatCoord3(pos: Vec3, digits = 2): string {
  return `(${formatSigned(pos.x, digits)}, ${formatSigned(pos.y, digits)}, ${formatSigned(pos.z, digits)}) m`;
}

export function formatPercent(ratio: number): string {
  if (!Number.isFinite(ratio)) return '0.0%';
  return `${(ratio * 100).toFixed(1)}%`;
}

export function clampUnit(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

/**
 * Only accept strict base64 image payloads so untrusted strings cannot inject unsafe URIs.
 */
export function toSafeJpegDataUrl(rawBase64: string | null | undefined): string | null {
  if (typeof rawBase64 !== 'string') return null;
  const trimmed = rawBase64.trim();
  if (trimmed.length < 16) return null;
  // Allow optional valid JPEG data-uri prefix stripping or raw base64 (including multiline encodebytes).
  const withoutPrefix = trimmed.startsWith('data:image/jpeg;base64,')
    ? trimmed.slice('data:image/jpeg;base64,'.length)
    : trimmed;
  const payload = withoutPrefix.replace(/\s+/g, '');
  if (payload.length < 16 || !/^[A-Za-z0-9+/=]+$/.test(payload)) return null;
  return `data:image/jpeg;base64,${payload}`;
}

export function formatSensorStateLabel(state: SensorChipState | undefined): string {
  if (!state) return 'UNKNOWN';
  return state.replace(/_/g, ' ');
}

export function sensorStateToneClass(state: SensorChipState | undefined): string {
  switch (state) {
    case 'ONLINE':
      return 'text-emerald-400 border-emerald-500/35 bg-emerald-500/10';
    case 'DEGRADED':
      return 'text-amber-300 border-amber-500/35 bg-amber-500/10';
    case 'NO_FRAME':
      return 'text-amber-300 border-amber-500/35 bg-amber-500/10';
    case 'OFFLINE':
    default:
      return 'text-rose-300 border-rose-500/35 bg-rose-500/10';
  }
}
