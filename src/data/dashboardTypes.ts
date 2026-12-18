export type DataSourceMode = 'sim' | 'hardware' | 'gazebo' | 'replay-gazebo';
export type CameraFeedKey = 'rgb' | 'thermal' | 'depth';
export type SensorChipState = 'ONLINE' | 'DEGRADED' | 'OFFLINE' | 'NO_FRAME';

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface StatusEvent {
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

export interface FrameEvent {
  jpeg: string;
  width: number;
  height: number;
  frame_id: string;
  ts: number;
}

export interface PhysicsEvent {
  linear_velocity: Vec3;
  angular_velocity: Vec3;
  thrusters: [number, number, number, number, number, number];
  delta_v_used: number;
  angular_momentum_mag: number;
  ts: number;
}

export interface FindingEvent {
  id: string;
  panel_id: string;
  kind: 'crack' | 'dent' | 'hotspot';
  severity: number;
  confidence: number;
  position_world: Vec3;
  note: string;
  ts: number;
}

export type ScoreRowStatus = 'matched' | 'missed' | 'false_positive';

export interface AdminScoreRow {
  status: ScoreRowStatus;
  id: string;
  panel_id: string;
  kind: 'crack' | 'dent' | 'hotspot';
  true_position_world: Vec3 | null;
  detected_position_world: Vec3 | null;
  error_m: number | null;
  note: string;
}

export interface AdminScoreReport {
  precision: number;
  recall: number;
  mean_error_m: number;
  match_threshold_m: number;
  total_planted: number;
  total_detected: number;
  matched_count: number;
  missed_count: number;
  false_positive_count: number;
  rows: AdminScoreRow[];
  evaluated_at: string;
}

export interface AdminSessionStatus {
  configured: boolean;
  claimed: boolean;
  authenticated: boolean;
}
