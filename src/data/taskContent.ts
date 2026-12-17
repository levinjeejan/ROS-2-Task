export interface ArenaObstacle {
  id: string;
  shape: 'box' | 'cylinder';
  x: number;
  y: number;
  sizeLabel: string;
  radiusM: number;
}

export interface ChecklistItem {
  id: string;
  label: string;
  partRef: string;
}

export interface TroubleshootingRow {
  symptom: string;
  cause: string;
  fix: string;
}

export interface ComparisonRow {
  feature: string;
  ultrasonic: string;
  lidar: string;
}

export interface RubricRow {
  criterion: string;
  details: string;
  points: number;
}

export interface ResourceLink {
  title: string;
  description: string;
  url: string;
}

export type PropertyMetadataItem =
  | { key: string; value: string; type: 'text' | 'priority' }
  | { key: string; value: string[]; type: 'tags' };

export const PROPERTY_METADATA: PropertyMetadataItem[] = [
  { key: 'Priority', value: 'High (Core Autonomy)', type: 'priority' },
  { key: 'Field', value: ['ROS2', 'Simulation', 'Sensors'], type: 'tags' },
  { key: 'Estimated time', value: '2–3 hours', type: 'text' },
  { key: 'Difficulty', value: 'Beginner', type: 'text' },
];

export interface TaskSectionMeta {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  navLabel?: string;
}

export const TASK_SECTIONS: TaskSectionMeta[] = [
  { id: 'section-overview', number: '00', title: 'Overview & Big Picture', subtitle: 'Mind map, loop & checklist', navLabel: 'Big Picture' },
  { id: 'section-part-0', number: '01', title: 'Part 0 · Ideas in 5 Minutes', subtitle: 'Topic, sensor, Scan & Twist', navLabel: 'Ideas' },
  { id: 'section-part-1', number: '02', title: 'Part 1 · Setup Tools', subtitle: 'Ubuntu 22.04 apt & workspace' },
  { id: 'section-part-2', number: '03', title: 'Part 2 · Arena & Keyboard', subtitle: 'Gazebo Fortress & teleop', navLabel: 'Arena' },
  { id: 'section-part-3', number: '04', title: 'Part 3 · See in RViz2', subtitle: 'Fixed Frame & orange dots', navLabel: 'RViz2' },
  { id: 'section-part-4', number: '05', title: 'Part 4 · Phase 1 Ultrasonic', subtitle: 'ultrasonic_avoider.py', navLabel: 'Phase 1' },
  { id: 'section-part-5', number: '06', title: 'Part 5 · Phase 2 Lidar', subtitle: '3 slices & lidar_avoider.py', navLabel: 'Phase 2' },
  { id: 'section-part-6', number: '07', title: 'Part 6 · Test & Fix', subtitle: 'Tips & troubleshooting table' },
  { id: 'section-expected', number: '08', title: 'Expected Outputs & Done', subtitle: 'Scoreboard & Done box', navLabel: 'Outputs' },
  { id: 'section-deliverables', number: '09', title: 'Deliverables & Rubric', subtitle: 'What to hand in & 100 pts' },
  { id: 'section-resources', number: '10', title: 'Free Links & Challenges', subtitle: 'Docs, extras & notes' },
];

export const CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: 'world-opens',
    label: 'The walled arena opens in Gazebo with tiny_bot and 5 obstacles',
    partRef: 'Part 2',
  },
  {
    id: 'keyboard-drive',
    label: 'You can drive tiny_bot around with teleop_twist_keyboard',
    partRef: 'Part 2',
  },
  {
    id: 'topics-visible',
    label: 'Both /ultrasonic and /scan appear in ros2 topic list with numbers',
    partRef: 'Part 2',
  },
  {
    id: 'rviz-scan',
    label: 'RViz2 shows live orange laser dots around the robot (Fixed Frame: odom)',
    partRef: 'Part 3',
  },
  {
    id: 'phase1-ultrasonic',
    label: 'Phase 1 ultrasonic_avoider stops before 0.5 m walls and turns away',
    partRef: 'Part 4',
  },
  {
    id: 'phase2-lidar',
    label: 'Phase 2 lidar_avoider checks left/front/right and turns toward open space',
    partRef: 'Part 5',
  },
  {
    id: 'deliverables-ready',
    label: 'Video, RViz screenshot, 2 nodes, 3-sentence note, and LinkedIn post ready',
    partRef: 'Submit',
  },
];

// 8m x 8m enclosed arena centered at (0, 0), walls at +/- 4.0m.
// Robot spawns at (0, 0, 0.08) with radius ~0.24m.
export const ARENA_HALF_EXTENT_M = 4.0;

export const ARENA_OBSTACLES: ArenaObstacle[] = [
  { id: 'pillar_ne', shape: 'cylinder', x: 1.6, y: 1.4, sizeLabel: 'r=0.35 m', radiusM: 0.35 },
  { id: 'crate_nw', shape: 'box', x: -1.7, y: 1.5, sizeLabel: '0.8×0.8 m', radiusM: 0.57 },
  { id: 'crate_se', shape: 'box', x: 1.8, y: -1.6, sizeLabel: '0.9×0.7 m', radiusM: 0.57 },
  { id: 'pillar_sw', shape: 'cylinder', x: -1.6, y: -1.5, sizeLabel: 'r=0.35 m', radiusM: 0.35 },
  { id: 'crate_north', shape: 'box', x: 0.0, y: 2.6, sizeLabel: '1.0×0.6 m', radiusM: 0.58 },
];

export function filterFiniteRanges(
  ranges: number[],
  minRange = 0.08,
  maxRange = 8.0
): number[] {
  return ranges.filter((r) => Number.isFinite(r) && r >= minRange && r <= maxRange);
}

/**
 * Pure Phase 1 decision rule:
 * Drive forward at 0.25 m/s when clear; stop and turn left at 0.7 rad/s when < stopDistM.
 */
export function decideUltrasonicCommand(
  ranges: number[],
  stopDistM = 0.5
): { linearX: number; angularZ: number; minFrontM: number } {
  const valid = filterFiniteRanges(ranges, 0.08, 4.0);
  const minFrontM = valid.length > 0 ? Math.min(...valid) : 4.0;
  if (minFrontM < stopDistM) {
    return { linearX: 0.0, angularZ: 0.7, minFrontM };
  }
  return { linearX: 0.25, angularZ: 0.0, minFrontM };
}

/**
 * Computes minimum distance in Right (-90° to -30°), Front (-30° to +30°),
 * and Left (+30° to +90°) slices from a standard ROS LaserScan array.
 */
export function computeLidarSectors(
  ranges: number[],
  angleMinRad = -Math.PI,
  angleIncrementRad = (2 * Math.PI) / 360
): { rightMinM: number; frontMinM: number; leftMinM: number } {
  const rightVals: number[] = [];
  const frontVals: number[] = [];
  const leftVals: number[] = [];

  for (let i = 0; i < ranges.length; i++) {
    const val = ranges[i];
    if (!Number.isFinite(val) || val < 0.12 || val > 8.0) continue;
    const rawDeg = ((angleMinRad + i * angleIncrementRad) * 180) / Math.PI;
    const angleDeg = Math.round(rawDeg * 1e6) / 1e6;
    if (angleDeg >= -90 && angleDeg < -30) {
      rightVals.push(val);
    } else if (angleDeg >= -30 && angleDeg < 30) {
      frontVals.push(val);
    } else if (angleDeg >= 30 && angleDeg < 90) {
      leftVals.push(val);
    }
  }

  return {
    rightMinM: rightVals.length > 0 ? Math.min(...rightVals) : 8.0,
    frontMinM: frontVals.length > 0 ? Math.min(...frontVals) : 8.0,
    leftMinM: leftVals.length > 0 ? Math.min(...leftVals) : 8.0,
  };
}

/**
 * Pure Phase 2 decision rule:
 * Go forward if front >= stopDistM; otherwise turn toward whichever side (left or right) has more free room.
 */
export function decideLidarCommand(
  ranges: number[],
  angleMinRad = -Math.PI,
  angleIncrementRad = (2 * Math.PI) / 360,
  stopDistM = 0.6
): {
  linearX: number;
  angularZ: number;
  action: 'FORWARD' | 'TURN_LEFT' | 'TURN_RIGHT';
  sectors: { rightMinM: number; frontMinM: number; leftMinM: number };
} {
  const sectors = computeLidarSectors(ranges, angleMinRad, angleIncrementRad);
  if (sectors.frontMinM >= stopDistM) {
    return { linearX: 0.25, angularZ: 0.0, action: 'FORWARD', sectors };
  }
  if (sectors.leftMinM >= sectors.rightMinM) {
    return { linearX: 0.0, angularZ: 0.7, action: 'TURN_LEFT', sectors };
  }
  return { linearX: 0.0, angularZ: -0.7, action: 'TURN_RIGHT', sectors };
}

export function verifyArenaSpawnClear(
  spawnX = 0,
  spawnY = 0,
  robotRadiusM = 0.24,
  obstacles: ArenaObstacle[] = ARENA_OBSTACLES
): { clear: boolean; minGapM: number } {
  let minGapM = ARENA_HALF_EXTENT_M - Math.max(Math.abs(spawnX), Math.abs(spawnY)) - robotRadiusM;
  for (const obs of obstacles) {
    const gap = Math.hypot(spawnX - obs.x, spawnY - obs.y) - obs.radiusM - robotRadiusM;
    if (gap < minGapM) minGapM = gap;
  }
  return { clear: minGapM > 0.3, minGapM: Number(minGapM.toFixed(3)) };
}

export const ULTRASONIC_VS_LIDAR_ROWS: ComparisonRow[] = [
  {
    feature: 'How wide it sees',
    ultrasonic: 'One narrow cone straight ahead (~15°)',
    lidar: 'Full 360° circle all around the robot',
  },
  {
    feature: 'Number of distance readings',
    ultrasonic: '1–5 beams per snapshot',
    lidar: '360 beams per snapshot (1 every degree)',
  },
  {
    feature: 'Can it tell left vs right?',
    ultrasonic: 'No — only knows "something is ahead"',
    lidar: 'Yes — compares Left vs Front vs Right slices',
  },
  {
    feature: 'Best use case',
    ultrasonic: 'Simple bumper/front stop or cheap toys',
    lidar: 'Smart steering, room maps (SLAM), self-driving',
  },
];

export const TROUBLESHOOTING_ROWS: TroubleshootingRow[] = [
  {
    symptom: 'Robot spins around forever in one spot',
    cause: 'Front rays see inf (too far) or the node treats inf as 0.0, or stops too early.',
    fix: 'Keep math.isfinite(d) in your filter and set stop distance to 0.5–0.6 m.',
  },
  {
    symptom: 'RViz2 shows no orange laser dots (only grid)',
    cause: 'Fixed Frame is wrong, TF bridge is stopped, or static_transform_publisher is missing.',
    fix: 'Set Fixed Frame to odom, check /tf is bridged, and run the static transform commands.',
  },
  {
    symptom: 'Robot ignores teleop or Python /cmd_vel',
    cause: 'The ros_gz_bridge node stopped, or two nodes fight over /cmd_vel at once.',
    fix: 'Close teleop_twist_keyboard (Ctrl+C) before running your Python avoider node.',
  },
  {
    symptom: 'Robot gets stuck wobbling in a corner',
    cause: 'Phase 1 stops too close (< 0.35 m) or Phase 2 switches left/right every frame.',
    fix: 'Use stop distance 0.60 m and keep forward speed gentle (0.20–0.25 m/s).',
  },
  {
    symptom: '/scan or /ultrasonic prints nothing inside a VM or Docker',
    cause: 'Ogre2 GPU lidar could not open a hardware OpenGL context.',
    fix: 'Run export LIBGL_ALWAYS_SOFTWARE=1 before ign gazebo, or change ogre2 to ogre in the SDF.',
  },
  {
    symptom: 'Phase 2 sees walls behind the robot instead of in front',
    cause: 'In a -π to +π LaserScan, index 0 is behind (-180°) and index 180 is straight ahead (0°)!',
    fix: 'Always keep Front around the middle (indices 150..210), never at index 0.',
  },
  {
    symptom: 'Robot spawns upside down or flies away on restart',
    cause: 'An old Gazebo window was still running in the background.',
    fix: 'Run pkill -f "ign gazebo" first, then open Gazebo fresh.',
  },
];

export const GRADING_RUBRIC: RubricRow[] = [
  {
    criterion: '1. Arena Opens & Keyboard Drive',
    details: 'arena_obstacle.sdf opens cleanly and tiny_bot drives around smoothly via teleop.',
    points: 15,
  },
  {
    criterion: '2. Bridge & RViz2 Visualization',
    details: '/cmd_vel, /odom, /tf, /ultrasonic, and /scan work; RViz2 shows live orange scan dots.',
    points: 20,
  },
  {
    criterion: '3. Phase 1 · Ultrasonic Avoider',
    details: 'ultrasonic_avoider stops before 0.5 m, turns until clear, and avoids crashing.',
    points: 25,
  },
  {
    criterion: '4. Phase 2 · 3-Slice Lidar Avoider',
    details: 'lidar_avoider ignores inf/NaN, compares Left/Front/Right, and turns toward open room.',
    points: 25,
  },
  {
    criterion: '5. 60 s Run & Deliverables',
    details: 'Drives 60 s collision-free, keeps ≥0.2 m clearance, plus video, screenshot, note & post.',
    points: 15,
  },
];

export const FREE_RESOURCES: ResourceLink[] = [
  {
    title: 'Gazebo Fortress – Building Your Own Robot',
    description: 'Official SDF tutorial for links, wheels, joints, and differential drive.',
    url: 'https://gazebosim.org/docs/fortress/tutorials/building_robot/building_robot.sdf',
  },
  {
    title: 'Gazebo Fortress – Sensors Guide',
    description: 'How the Sensors system plugin and gpu_lidar work in Gazebo Fortress.',
    url: 'https://gazebosim.org/docs/fortress/sensors/',
  },
  {
    title: 'Gazebo Fortress – ROS 2 Installation',
    description: 'Official compatibility table pairing ROS 2 Humble with Gazebo Fortress.',
    url: 'https://gazebosim.org/docs/fortress/ros_installation/',
  },
  {
    title: 'ros_gz Repository (Humble Branch)',
    description: 'Source code and examples for ros_gz_bridge and ros_gz_sim.',
    url: 'https://github.com/gazebosim/ros_gz/tree/humble',
  },
  {
    title: 'ROS 2 Humble – RViz2 Tutorials',
    description: 'Official guide to Fixed Frame, LaserScan displays, and TF trees.',
    url: 'https://docs.ros.org/en/humble/Tutorials/Intermediate/RViz/RViz-Main.html',
  },
  {
    title: 'ROS 2 Humble – Official Beginner Tutorials',
    description: 'Step-by-step practice for topics, Twist, colcon, and Python nodes.',
    url: 'https://docs.ros.org/en/humble/Tutorials.html',
  },
];

export const INSTRUCTOR_NOTES: string[] = [
  'Gazebo Fortress has no native ultrasonic sensor tag: implemented /ultrasonic as a 5-ray narrow-cone gpu_lidar (±0.13 rad ≈ 15°) publishing sensor_msgs/LaserScan, and explained this clearly to students.',
  'Included <render_engine>ogre2</render_engine> in the world Sensors plugin plus explicit CPU/VM fallback instructions (LIBGL_ALWAYS_SOFTWARE=1 or <render_engine>ogre</render_engine>) for students on virtual machines.',
  'Configured DiffDrive with explicit /cmd_vel, /odom, /tf, frame_id=odom, child_frame_id=base_link, added <ignition_frame_id> on both sensors (tagged verify), and provided static_transform_publisher commands so RViz2 resolves the full odom → base_link → lidar_link TF chain.',
  'Corrected LaserScan front indexing: in a -π to +π scan with 360 samples, index 0 faces backward (-180°) while index 180 (N//2) faces straight ahead (0°); Phase 2 slices Right [90:150], Front [150:210], and Left [210:270].',
  'Added explicit math.isfinite() filtering so inf and NaN rays beyond sensor max range never break min() comparisons.',
];
