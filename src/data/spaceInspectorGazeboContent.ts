import type {
  ChecklistItem,
  PropertyMetadataItem,
  ResourceLink,
  RubricRow,
  TaskSectionMeta,
  TroubleshootingRow,
} from './taskTypes';

export interface SiGzContractRow {
  topic: string;
  ros2Type: string;
  origin: string;
  qosNote: string;
  rate: string;
}

export interface SiGzCustomMsgRow {
  msgFile: string;
  task1Json: string;
  rosFields: string;
  topic: string;
}

export interface SiGzTempRow {
  surface: string;
  kelvin: string;
  celsius: string;
  gazeboSetup: string;
  appearance: string;
}

export interface SiGzSensorSpecRow {
  sensor: string;
  gazeboType: string;
  fovOrSpec: string;
  resolution: string;
  rate: string;
  topic: string;
}

export interface SiGzBridgeRow {
  rosTopic: string;
  rosType: string;
  ignTopic: string;
  ignType: string;
  direction: '[' | ']' | '@';
  note: string;
  needsVerify?: boolean;
}

export interface SiGzExperimentRow {
  id: number;
  title: string;
  setup: string;
  prediction: string;
  measuredPlaceholder: string;
  lesson: string;
}

export interface SiGzTargetRow {
  metric: string;
  target: string;
  howToCheck: string;
}

export interface SiGzScoreSampleRow {
  id: string;
  type: string;
  trueXyz: string;
  foundXyz: string;
  errorM: string;
  status: string;
}

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface Quat {
  x: number;
  y: number;
  z: number;
  w: number;
}

export interface RadiationSource {
  id: string;
  pos: Vec3;
  strengthAt1m: number;
}

export interface CameraIntrinsics {
  fx: number;
  fy: number;
  cx: number;
  cy: number;
}

export interface RigidTransform {
  translation: Vec3;
  rotation: Quat;
}

export interface ThrusterCommandCandidate {
  source: 'mission' | 'manual' | 'pid' | 'estop';
  priority: number;
  force: Vec3;
  torque: Vec3;
}

export interface ManifestDefect {
  id: string;
  kind: 'crack' | 'dent' | 'hotspot';
  pos: Vec3;
}

export interface DetectedDefect {
  id: string;
  kind: 'crack' | 'dent' | 'hotspot';
  pos: Vec3;
}

export interface ScoreReport {
  totalPlanted: number;
  truePositives: number;
  falsePositives: number;
  recall: number;
  falseAlarmRate: number;
  meanErrorM: number;
}

export const SPACE_INSPECTOR_GZ_PROPERTY_METADATA: PropertyMetadataItem[] = [
  {
    key: 'Field',
    value: ['ROS 2', 'Gazebo', 'RViz2', 'Physics', 'Computer Vision'],
    type: 'tags',
  },
  { key: 'Difficulty', value: 'Advanced', type: 'priority' },
  { key: 'Builds on', value: 'Space Inspector – Task 1', type: 'text' },
  { key: 'New skill', value: 'Digital twin', type: 'text' },
];

export const SPACE_INSPECTOR_GZ_SECTIONS: TaskSectionMeta[] = [
  { id: 'sigz-cover', number: 'Cover', title: 'Overview & Metadata', subtitle: 'The Gazebo Digital Twin · ROS 2 Humble', navLabel: 'Cover' },
  { id: 'sigz-big-picture', number: '00', title: 'Big Picture & Core Swap', subtitle: 'Mind map, data path & Task 1 vs Task 2', navLabel: 'Big Picture' },
  { id: 'sigz-how-we-work', number: '01', title: 'How We Work & Review Gate', subtitle: 'Team flow, PROMPTS.md & PM critique', navLabel: 'Workflow' },
  { id: 'sigz-checklist', number: '02', title: 'Finish Checklist (12)', subtitle: 'Digital twin acceptance tracker' },
  { id: 'sigz-part-0', number: 'Part 0', title: 'What Changes & Space Physics', subtitle: 'Zero-g, hard sun & vacuum shadows', navLabel: 'Part 0' },
  { id: 'sigz-part-1', number: 'Part 1', title: 'Workspace & Interfaces', subtitle: 'colcon tree, .msg files & contracts' },
  { id: 'sigz-part-2', number: 'Part 2', title: 'Build the Spacecraft World', subtitle: 'Generator, zero-g SDF & damage manifest', navLabel: 'World' },
  { id: 'sigz-part-3', number: 'Part 3', title: 'Build the Inspector Robot', subtitle: 'SDF sensors, URDF & TF tree' },
  { id: 'sigz-part-4', number: 'Part 4', title: 'Bridge Gazebo to ROS 2', subtitle: 'YAML bridge, /clock & optical frames', navLabel: 'Bridge' },
  { id: 'sigz-part-5', number: 'Part 5', title: 'Custom Sensors & Colorizers', subtitle: 'Radiation, comms, health & Kelvin maps' },
  { id: 'sigz-part-6', number: 'Part 6', title: 'Move with Real Physics', subtitle: 'Thrusters, PID, safety gate & 9 labs', navLabel: 'Physics' },
  { id: 'sigz-part-7', number: 'Part 7', title: 'Mission Brain & Vision', subtitle: 'FSM, time-sync, 3D project & manifest' },
  { id: 'sigz-part-8', number: 'Part 8', title: 'RViz2 Layout & PlotJuggler', subtitle: 'Mission-control screen & live plots', navLabel: 'RViz2' },
  { id: 'sigz-part-9', number: 'Part 9', title: 'Feed the Same Dashboard', subtitle: 'Ros2Source, SOURCE=gazebo & replay', navLabel: 'Dashboard' },
  { id: 'sigz-part-10', number: 'Part 10', title: 'Prove It & Publish', subtitle: 'Validation, video, README & next steps' },
  { id: 'sigz-outputs', number: '14', title: 'Expected Outputs & Targets', subtitle: 'Numeric pass targets, logs & scores', navLabel: 'Targets' },
  { id: 'sigz-troubleshoot', number: '15', title: 'Troubleshooting (12 Fixes)', subtitle: 'Thermal, depth, TF, bridge & Python env' },
  { id: 'sigz-rubric', number: '16', title: 'Deliverables & Rubric (100 pt)', subtitle: 'Required evidence & grading matrix', navLabel: 'Rubric' },
  { id: 'sigz-resources', number: '17', title: 'Resources, Hard Mode & Notes', subtitle: 'Verified docs, stretch tasks & support' },
];

export const SPACE_INSPECTOR_GZ_CHECKLIST_ITEMS: ChecklistItem[] = [
  { id: 'sigz-chk-ws', label: 'colcon workspace builds cleanly with all 8 packages and inspector_interfaces', partRef: 'Part 1' },
  { id: 'sigz-chk-world', label: 'World generator writes satellite SDF, cracks/dents/hotspots, and damage_manifest.yaml', partRef: 'Part 2' },
  { id: 'sigz-chk-robot', label: 'Robot SDF (inertia + 5 native sensors) and matching URDF pass view_frames', partRef: 'Part 3' },
  { id: 'sigz-chk-bridge', label: 'ros_gz_bridge YAML translates all sensors, /clock, /tf, and optical frames', partRef: 'Part 4' },
  { id: 'sigz-chk-custom', label: 'Radiation, comms, health, temp probes, thermal & depth colorizers publish cleanly', partRef: 'Part 5' },
  { id: 'sigz-chk-phys', label: 'Safety gate + thruster allocator + PID complete all 9 physics experiments', partRef: 'Part 6' },
  { id: 'sigz-chk-estop', label: 'Latched transient_local E-stop halts thrusters within target drift distance', partRef: 'Part 6' },
  { id: 'sigz-chk-vision', label: 'Time-synced RGB+Thermal+Depth vision projects findings to 3D world frame', partRef: 'Part 7' },
  { id: 'sigz-chk-rviz', label: 'Saved .rviz config shows RGB, thermal, depth, PointCloud2, Path, Range & markers', partRef: 'Part 8' },
  { id: 'sigz-chk-dash', label: 'Dashboard shows GAZEBO badge, RTF, Physics panel & admin ground-truth score', partRef: 'Part 9' },
  { id: 'sigz-chk-replay', label: 'Recorded Gazebo run replays cleanly in a private browser window', partRef: 'Part 9' },
  { id: 'sigz-chk-ship', label: 'Side-by-side demo video, rosbag2, score table, PROMPTS.md & README finished', partRef: 'Part 10' },
];

export const SPACE_INSPECTOR_GZ_CONTRACTS: SiGzContractRow[] = [
  { topic: '/inspector/rgb/image_raw', ros2Type: 'sensor_msgs/msg/Image (rgb8)', origin: 'Gazebo camera', qosNote: 'Best Effort · Sensor', rate: '15 Hz' },
  { topic: '/inspector/rgb/camera_info', ros2Type: 'sensor_msgs/msg/CameraInfo', origin: 'Gazebo camera', qosNote: 'Best Effort · Sensor', rate: '15 Hz' },
  { topic: '/inspector/thermal/image_raw', ros2Type: 'sensor_msgs/msg/Image (mono16)', origin: 'Gazebo thermal', qosNote: 'Best Effort · Sensor', rate: '10 Hz' },
  { topic: '/inspector/thermal/image_color', ros2Type: 'sensor_msgs/msg/Image (rgb8)', origin: 'thermal_colorizer node', qosNote: 'Best Effort · Sensor', rate: '10 Hz' },
  { topic: '/inspector/depth/image_raw', ros2Type: 'sensor_msgs/msg/Image (32FC1)', origin: 'Gazebo depth_camera', qosNote: 'Best Effort · Sensor', rate: '10 Hz' },
  { topic: '/inspector/depth/points', ros2Type: 'sensor_msgs/msg/PointCloud2', origin: 'Gazebo depth_camera', qosNote: 'Best Effort · Sensor', rate: '10 Hz' },
  { topic: '/inspector/depth/camera_info', ros2Type: 'sensor_msgs/msg/CameraInfo', origin: 'Gazebo depth_camera', qosNote: 'Best Effort · Sensor', rate: '10 Hz' },
  { topic: '/inspector/imu', ros2Type: 'sensor_msgs/msg/Imu', origin: 'Gazebo imu (with noise)', qosNote: 'Best Effort · Sensor', rate: '50 Hz' },
  { topic: '/inspector/battery', ros2Type: 'sensor_msgs/msg/BatteryState', origin: 'LinearBatteryPlugin', qosNote: 'Best Effort · Sensor', rate: '2 Hz' },
  { topic: '/inspector/odom', ros2Type: 'nav_msgs/msg/Odometry', origin: 'OdometryPublisher (3D)', qosNote: 'Reliable · Depth 10', rate: '30 Hz' },
  { topic: '/inspector/range', ros2Type: 'sensor_msgs/msg/Range', origin: 'gpu_lidar → range node', qosNote: 'Best Effort · Sensor', rate: '10 Hz' },
  { topic: '/inspector/radiation', ros2Type: 'inspector_interfaces/msg/Radiation', origin: 'radiation_node (custom)', qosNote: 'Reliable · Depth 10', rate: '5 Hz' },
  { topic: '/inspector/comms', ros2Type: 'inspector_interfaces/msg/CommsLink', origin: 'comms_node (custom)', qosNote: 'Reliable · Depth 10', rate: '2 Hz' },
  { topic: '/inspector/health', ros2Type: 'diagnostic_msgs/msg/DiagnosticArray', origin: 'health_monitor node', qosNote: 'Reliable · Depth 10', rate: '1 Hz' },
  { topic: '/inspector/findings', ros2Type: 'inspector_interfaces/msg/Finding', origin: 'detector_node (custom)', qosNote: 'Reliable · Depth 20', rate: 'Event' },
  { topic: '/mission/command', ros2Type: 'inspector_interfaces/msg/MissionCmd', origin: 'FastAPI → Ros2Source', qosNote: 'Reliable · Depth 10', rate: 'Event' },
  { topic: '/inspector/cmd_vel', ros2Type: 'geometry_msgs/msg/Twist', origin: 'mission / manual', qosNote: 'Reliable · Depth 10', rate: '20 Hz' },
  { topic: '/inspector/thruster_cmd', ros2Type: 'geometry_msgs/msg/Wrench', origin: 'safety_gate → thruster bridge', qosNote: 'Reliable · Depth 10', rate: '50 Hz' },
  { topic: '/inspector/estop', ros2Type: 'std_msgs/msg/Bool', origin: 'Admin / safety button', qosNote: 'Reliable · transient_local', rate: 'Latched' },
  { topic: '/clock', ros2Type: 'rosgraph_msgs/msg/Clock', origin: 'Gazebo sim clock', qosNote: 'Best Effort · Depth 1', rate: 'Sim step' },
  { topic: '/tf & /tf_static', ros2Type: 'tf2_msgs/msg/TFMessage', origin: 'PosePublisher + RSP', qosNote: 'Reliable / transient_local', rate: '30 Hz / Once' },
];

export const SPACE_INSPECTOR_GZ_CUSTOM_MSGS: SiGzCustomMsgRow[] = [
  {
    msgFile: 'Radiation.msg',
    task1Json: '{ ts, uSv_per_hr, alert_level }',
    rosFields: 'std_msgs/Header header; float32 usv_per_hr; uint8 alert_level  # 0=OK 1=WARN 2=CRIT',
    topic: '/inspector/radiation',
  },
  {
    msgFile: 'CommsLink.msg',
    task1Json: '{ ts, rssi_dbm, packet_loss_pct, link_ok }',
    rosFields: 'std_msgs/Header header; float32 rssi_dbm; float32 packet_loss_pct; bool link_ok; bool los_blocked',
    topic: '/inspector/comms',
  },
  {
    msgFile: 'Finding.msg',
    task1Json: '{ id, panel_id, kind, severity, conf, box, note }',
    rosFields: 'std_msgs/Header header; string id; string panel_id; string kind; uint8 severity; float32 confidence; float32[4] box_xyxy; geometry_msgs/Point position_world; string note',
    topic: '/inspector/findings',
  },
  {
    msgFile: 'MissionCmd.msg',
    task1Json: '{ cmd, actor, waypoint_idx, ts }',
    rosFields: 'std_msgs/Header header; string cmd; string actor; int32 waypoint_idx; string reason',
    topic: '/mission/command',
  },
];

export const SPACE_INSPECTOR_GZ_TEMPERATURES: SiGzTempRow[] = [
  { surface: 'Deep-space background', kelvin: '240 K (floor)', celsius: '-33 °C', gazeboSetup: 'World <atmosphere><temperature>240</temperature> (camera clamp floor)', appearance: 'Dark indigo / black' },
  { surface: 'Shadowed hull & truss', kelvin: '255 K', celsius: '-18 °C', gazeboSetup: 'Thermal plugin <temperature>255.0</temperature>', appearance: 'Deep blue / purple' },
  { surface: 'Solar panel (shadow side)', kelvin: '268 K', celsius: '-5 °C', gazeboSetup: 'Thermal plugin <temperature>268.0</temperature>', appearance: 'Cool slate blue' },
  { surface: 'Dish antenna & bus wall', kelvin: '295 K', celsius: '+22 °C', gazeboSetup: 'Thermal plugin <temperature>295.0</temperature>', appearance: 'Teal / muted green' },
  { surface: 'Sun-lit solar wing', kelvin: '330 K', celsius: '+57 °C', gazeboSetup: 'Thermal plugin <temperature>330.0</temperature>', appearance: 'Warm amber / gold' },
  { surface: 'Planted hot spot (crack/short)', kelvin: '368–410 K', celsius: '+95 to +137 °C', gazeboSetup: 'heat_signature PNG (<min_temp>255</min_temp> <max_temp>410</max_temp>)', appearance: 'Bright orange → white' },
];

export const SPACE_INSPECTOR_GZ_SENSORS_TABLE: SiGzSensorSpecRow[] = [
  { sensor: 'RGB Camera', gazeboType: 'camera', fovOrSpec: 'HFOV 1.047 rad (60°) · rgb8', resolution: '640 × 480', rate: '15 Hz', topic: '/inspector/rgb/image_raw' },
  { sensor: 'Thermal Camera', gazeboType: 'thermal (L16)', fovOrSpec: '240–450 K · res 0.01 K/lsb', resolution: '320 × 240', rate: '10 Hz', topic: '/inspector/thermal/image_raw' },
  { sensor: 'Depth Camera', gazeboType: 'depth_camera', fovOrSpec: 'Clip 0.2–12.0 m · 32FC1 + PC2', resolution: '320 × 240', rate: '10 Hz', topic: '/inspector/depth/image_raw' },
  { sensor: 'IMU', gazeboType: 'imu', fovOrSpec: 'Gyro σ 0.002 rad/s · Acc σ 0.02 m/s²', resolution: '3-axis + quat', rate: '50 Hz', topic: '/inspector/imu' },
  { sensor: 'Range Sensor', gazeboType: 'gpu_lidar (1×1 beam)', fovOrSpec: '0.15–10.0 m · single front ray', resolution: '1 sample → Range', rate: '10 Hz', topic: '/inspector/range_scan → /inspector/range' },
  { sensor: 'Battery Monitor', gazeboType: 'LinearBatteryPlugin', fovOrSpec: '24 V · 4.0 Ah · load 18 W + thrusters', resolution: 'Voltage + SoC', rate: '2 Hz', topic: '/inspector/battery' },
  { sensor: '3D Odometry', gazeboType: 'OdometryPublisher', fovOrSpec: 'dimensions=3 · odom → base_link', resolution: 'Pose + twist', rate: '30 Hz', topic: '/inspector/odom' },
  { sensor: 'Robot Chassis', gazeboType: 'Rigid body', fovOrSpec: 'Mass 12.0 kg · Box 0.45×0.45×0.40 m', resolution: 'Ixx=0.36 Iyy=0.36 Izz=0.41', rate: '500 Hz physics', topic: 'base_link' },
];

export const SPACE_INSPECTOR_GZ_BRIDGE_TABLE: SiGzBridgeRow[] = [
  { rosTopic: '/clock', rosType: 'rosgraph_msgs/msg/Clock', ignTopic: '/clock', ignType: 'ignition.msgs.Clock', direction: '[', note: 'Sim time source' },
  { rosTopic: '/inspector/rgb/image_raw', rosType: 'sensor_msgs/msg/Image', ignTopic: '/inspector/rgb/image_raw', ignType: 'ignition.msgs.Image', direction: '[', note: 'Dedicated bridge if using override_frame_id (global in Humble)' },
  { rosTopic: '/inspector/rgb/camera_info', rosType: 'sensor_msgs/msg/CameraInfo', ignTopic: '/inspector/rgb/camera_info', ignType: 'ignition.msgs.CameraInfo', direction: '[', note: 'Intrinsics K matrix' },
  { rosTopic: '/inspector/thermal/image_raw', rosType: 'sensor_msgs/msg/Image', ignTopic: '/inspector/thermal/image_raw', ignType: 'ignition.msgs.Image', direction: '[', note: '16-bit mono16 Kelvin' },
  { rosTopic: '/inspector/depth/image_raw', rosType: 'sensor_msgs/msg/Image', ignTopic: '/inspector/depth/image_raw', ignType: 'ignition.msgs.Image', direction: '[', note: '32FC1 metres' },
  { rosTopic: '/inspector/depth/points', rosType: 'sensor_msgs/msg/PointCloud2', ignTopic: '/inspector/depth/points', ignType: 'ignition.msgs.PointCloud2', direction: '[', note: 'Set Best Effort in RViz2' },
  { rosTopic: '/inspector/depth/camera_info', rosType: 'sensor_msgs/msg/CameraInfo', ignTopic: '/inspector/depth/camera_info', ignType: 'ignition.msgs.CameraInfo', direction: '[', note: 'Matches depth optical frame' },
  { rosTopic: '/inspector/imu', rosType: 'sensor_msgs/msg/Imu', ignTopic: '/inspector/imu', ignType: 'ignition.msgs.IMU', direction: '[', note: 'With Gaussian noise' },
  { rosTopic: '/inspector/battery', rosType: 'sensor_msgs/msg/BatteryState', ignTopic: '/model/inspector/battery/linear_battery/state', ignType: 'ignition.msgs.BatteryState', direction: '[', note: 'LinearBatteryPlugin' },
  { rosTopic: '/inspector/odom', rosType: 'nav_msgs/msg/Odometry', ignTopic: '/model/inspector/odometry', ignType: 'ignition.msgs.Odometry', direction: '[', note: 'dimensions=3' },
  { rosTopic: '/tf', rosType: 'tf2_msgs/msg/TFMessage', ignTopic: '/model/inspector/tf', ignType: 'ignition.msgs.Pose_V', direction: '[', note: 'Pose_V → TFMessage' },
  { rosTopic: '/inspector/range_scan', rosType: 'sensor_msgs/msg/LaserScan', ignTopic: '/inspector/range_scan', ignType: 'ignition.msgs.LaserScan', direction: '[', note: 'Converted to /inspector/range' },
  { rosTopic: '/world/space_world/wrench', rosType: 'ros_gz_interfaces/msg/EntityWrench', ignTopic: '/world/space_world/wrench', ignType: 'ignition.msgs.EntityWrench', direction: ']', note: 'Check apt version ≥0.244.16; else fallback helper', needsVerify: true },
];

export const SPACE_INSPECTOR_GZ_PHYSICS_EXPERIMENTS: SiGzExperimentRow[] = [
  { id: 1, title: "Newton's First Law", setup: 'Apply 2 N for 1 s, then 0 N', prediction: 'Coasts forever at constant v ≈ 0.167 m/s', measuredPlaceholder: 'v_10s = ____ m/s', lesson: 'No air, no friction → zero drag' },
  { id: 2, title: 'F = ma (Two Masses)', setup: 'Run F = 6 N at m = 12 kg & 24 kg', prediction: 'a = 0.50 m/s² vs 0.25 m/s²', measuredPlaceholder: 'a₁=____ a₂=____', lesson: 'Doubling mass halves acceleration' },
  { id: 3, title: 'Body vs World Frame', setup: 'Yaw robot 90°, command +X force', prediction: 'World-frame bug pushes sideways (+X world)', measuredPlaceholder: 'err_angle = ____°', lesson: 'Rotate body force by q before wrench' },
  { id: 4, title: 'Thruster Limits', setup: 'Clamp max 10 N, min impulse 0.05 N·s', prediction: 'Step slew rises slower; tiny errors pulse', measuredPlaceholder: 'sat_time = ____ s', lesson: 'Real thrusters saturate & chatter' },
  { id: 5, title: 'No Free Damping', setup: 'Run air-tuned P-only controller', prediction: 'Endless oscillation around waypoint', measuredPlaceholder: 'overshoot = ____%', lesson: 'Add D term (Kd) for brake thrust' },
  { id: 6, title: 'Physics Step Size', setup: 'Compare max_step_size 0.002 vs 0.01 s', prediction: 'Larger step speeds RTF, drifts energy', measuredPlaceholder: 'RTF=____ drift=____', lesson: 'Balance accuracy against real time' },
  { id: 7, title: 'Panel Contact Bump', setup: 'Drift into solar panel at 0.3 m/s', prediction: 'Bounces off with restitution e & spin', measuredPlaceholder: 'v_after = ____ m/s', lesson: 'Restitution + friction cause tumble' },
  { id: 8, title: 'Hard Sun & Shadow', setup: 'Orbit to dark side behind satellite', prediction: 'RGB blinds; thermal still sees 255–410 K', measuredPlaceholder: 'RGB_mean=___ T=___K', lesson: 'Multi-modal sensing saves missions' },
  { id: 9, title: 'Delta-v Budget', setup: 'Integrate Σ(|F|·Δt / m) over full lap', prediction: 'Aggressive PID burns far more Δv', measuredPlaceholder: 'Δv_total = ____ m/s', lesson: 'Smooth trajectories save propellant' },
];

export const SPACE_INSPECTOR_GZ_EXPECTED_TARGETS: SiGzTargetRow[] = [
  { metric: 'Sensor topic rates', target: 'Within ±10% of contract (RGB 15 Hz, Therm/Depth 10 Hz, IMU 50 Hz)', howToCheck: 'ros2 topic hz <topic>' },
  { metric: 'Complete TF tree', target: 'world → odom → base_link → 5 sensor links + 3 optical frames', howToCheck: 'ros2 run tf2_tools view_frames' },
  { metric: 'Station-keeping drift', target: '≤ 0.08 m position error over 30 sim seconds (zero-g)', howToCheck: 'odom Euclidean delta' },
  { metric: 'Waypoint arrival error', target: '≤ 0.15 m & ≤ 5° yaw within settling window', howToCheck: 'mission_manager log' },
  { metric: 'Real-time factor (RTF)', target: '≥ 0.65 with RGB + Thermal + Depth active (tune for GPU/CPU)', howToCheck: 'Gazebo bottom status bar' },
  { metric: 'Damage recall vs manifest', target: '≥ 80% planted cracks, dents & hotspots found (tune after YOLO fine-tune)', howToCheck: 'manifest_scorer.py' },
  { metric: 'False-alarm rate', target: '≤ 15% of total published findings', howToCheck: 'manifest_scorer.py' },
  { metric: '3D finding position error', target: '≤ 0.20 m mean distance vs damage_manifest.yaml', howToCheck: 'manifest_scorer.py' },
  { metric: 'E-stop stopping distance', target: '≤ 0.25 m from 0.4 m/s cruise via retro-brake + latch', howToCheck: 'publish /inspector/estop true' },
  { metric: 'Dashboard parity', target: 'Shows GAZEBO badge & values match ros2 topic echo within 1%', howToCheck: 'side-by-side capture' },
  { metric: 'Private-window replay', target: 'Public link plays recorded Gazebo run labelled REPLAY OF GAZEBO RUN', howToCheck: 'Incognito browser check' },
];

export const SPACE_INSPECTOR_GZ_SCORE_SAMPLE: SiGzScoreSampleRow[] = [
  { id: 'DMG-01', type: 'hotspot', trueXyz: '(2.10, -0.85, 0.40)', foundXyz: '(2.16, -0.82, 0.37)', errorM: '0.07', status: 'MATCH' },
  { id: 'DMG-02', type: 'crack', trueXyz: '(1.40, 1.80, 0.12)', foundXyz: '(1.48, 1.74, 0.18)', errorM: '0.12', status: 'MATCH' },
  { id: 'DMG-03', type: 'dent', trueXyz: '(-0.65, 0.92, 0.55)', foundXyz: '(-0.58, 0.97, 0.61)', errorM: '0.10', status: 'MATCH' },
  { id: 'DMG-04', type: 'hotspot', trueXyz: '(-1.85, -1.60, -0.10)', foundXyz: '(-1.79, -1.53, -0.05)', errorM: '0.10', status: 'MATCH' },
  { id: 'DMG-05', type: 'crack', trueXyz: '(0.10, -0.95, 0.80)', foundXyz: '— (in deep shadow)', errorM: '—', status: 'MISS' },
  { id: 'FP-01', type: 'dent?', trueXyz: '—', foundXyz: '(2.45, 0.12, 0.04)', errorM: '—', status: 'FALSE ALARM' },
];

export const SPACE_INSPECTOR_GZ_TROUBLESHOOTING: TroubleshootingRow[] = [
  {
    symptom: 'Thermal image is completely black (all 0s)',
    cause: 'Missing ignition-gazebo-thermal-sensor-system plugin, missing <render_engine>ogre2</render_engine>, or ambient/object temps below min_temp.',
    fix: 'Add Sensors system with ogre2 to the world SDF, add ThermalSensor to the camera, and set object <temperature> (e.g., 255–410 K) inside [min_temp, max_temp].',
  },
  {
    symptom: 'Depth image is full of inf or NaN values',
    cause: 'Pixels hit empty deep-space void beyond clip.far (12 m) or are closer than clip.near (0.2 m).',
    fix: 'Expected for space sky! Filter np.isfinite(d) & (d >= clip_near) & (d <= clip_far) before projecting 3D points or normalising the colormap.',
  },
  {
    symptom: 'Camera image is rotated or sideways in RViz2',
    cause: 'Gazebo cameras use X-forward/Z-up link axes, whereas RViz2 camera projection expects optical frame Z-forward/X-right/Y-down.',
    fix: 'Add a static transform rpy=(-π/2, 0, -π/2) from *_link to *_optical_frame; if overriding with override_frame_id in Humble, run a separate parameter_bridge per camera so IMU/odom frames are not overwritten.',
  },
  {
    symptom: 'PointCloud2 is invisible in RViz2',
    cause: 'Fixed Frame mismatch, optical frame missing from TF tree, or QoS reliability mismatch (Reliable subscriber vs Best Effort publisher).',
    fix: 'Set Fixed Frame to world, verify optical frame in view_frames, and switch RViz2 PointCloud2 Reliability policy to Best Effort.',
  },
  {
    symptom: 'ROS 2 nodes ignore simulation time or pause',
    cause: '/clock is not bridged or nodes were launched without use_sim_time:=true.',
    fix: 'Bridge /clock [ ignition.msgs.Clock and pass {"use_sim_time": True} to every node in your launch file.',
  },
  {
    symptom: 'Bridge runs cleanly but no messages arrive on one side',
    cause: 'Wrong direction bracket ([ vs ] vs @) or mismatched ignition.msgs vs ros_gz type name.',
    fix: 'Check ign topic -i -t <topic> and swap bracket so [ sends Gazebo→ROS and ] sends ROS→Gazebo.',
  },
  {
    symptom: 'Cameras stay black or frozen until you click Play',
    cause: 'Gazebo Fortress starts paused by default unless -r is passed to ign gazebo.',
    fix: 'Launch with ign gazebo -r space_world.sdf (or click the orange Play button inside Gazebo).',
  },
  {
    symptom: 'Inspector robot spins wildly when commanded forward',
    cause: 'Thrust vector computed in body frame was sent raw to ApplyLinkWrench, which expects world-frame forces.',
    fix: 'Rotate body force and torque by the current IMU/odom quaternion q before publishing to /world/space_world/wrench.',
  },
  {
    symptom: 'ApplyLinkWrench has no effect on the robot',
    cause: 'Wrong entity name/type (must match scoped link e.g. inspector::base_link), missing world plugin, or older Humble ros_gz lacking EntityWrench.',
    fix: 'Verify ignition-gazebo-apply-link-wrench-system is inside <world>, check entity.name, and test with ign topic -t /world/space_world/wrench.',
  },
  {
    symptom: 'Low real-time factor (RTF < 0.3) makes sim sluggish',
    cause: 'Three high-res ogre2 cameras rendering simultaneously on software CPU graphics.',
    fix: 'Drop thermal/depth to 320×240 @ 10 Hz, RGB to 640×480 @ 15 Hz, and increase max_step_size cautiously (verify stability).',
  },
  {
    symptom: 'Python virtualenv cannot find rclpy',
    cause: 'venv was created isolated without --system-site-packages, hiding /opt/ros/humble Python bindings.',
    fix: 'Recreate the venv using python3 -m venv --system-site-packages .venv and source /opt/ros/humble/setup.bash before activating.',
  },
  {
    symptom: 'YOLO/NumPy crashes rclpy (ABI / NumPy 2.x clash)',
    cause: 'pip upgraded numpy to 2.x or opencv inside the venv, breaking Humble cv_bridge compiled against NumPy 1.x.',
    fix: 'Pin "numpy<2" and opencv-python-headless compatible with Humble, or run YOLO/FastAPI in a separate worker process via Ros2Source.',
  },
];

export const SPACE_INSPECTOR_GZ_RUBRIC: RubricRow[] = [
  { criterion: 'Part 0–1 · Contracts, Workspace & Custom Messages', details: 'All 8 packages build cleanly; inspector_interfaces maps every Task 1 JSON schema; zero Task 1 topic renames.', points: 10 },
  { criterion: 'Part 2–3 · Spacecraft World & Robot SDF/URDF', details: 'Zero-g SDF, hard sun, damage_manifest.yaml (cracks/dents/hotspots), inertia, 5 sensors, complete TF tree.', points: 15 },
  { criterion: 'Part 4–5 · Bridge, Optical Frames & Custom Sensors', details: 'YAML bridge + /clock + optical frames; radiation, comms, health, temp probes & Kelvin/depth colorizers live.', points: 15 },
  { criterion: 'Part 6 · Physics, Thrusters, Safety Gate & 9 Labs', details: 'World-frame wrench rotation, PID damping, transient_local E-stop victory & filled 9-experiment physics table.', points: 15 },
  { criterion: 'Part 7 · Mission Brain, Time-Synced Vision & 3D Score', details: 'FSM flies route, projects RGB/thermal/depth detections to 3D world coords, meets recall/false-alarm/error targets.', points: 15 },
  { criterion: 'Part 8 · RViz2 Layout & PlotJuggler', details: 'Saved .rviz config with dark panels, all 3 Images, PointCloud2, Path, Range, Markers & PlotJuggler telemetry.', points: 10 },
  { criterion: 'Part 9 · Dashboard Swap (SOURCE=gazebo) & Replay', details: 'Ros2Source feeds unchanged core; GAZEBO badge, RTF, Physics panel, admin score & private-window replay work.', points: 10 },
  { criterion: 'Part 10 · Proof, Video, rosbag2 & PROMPTS.md', details: 'Side-by-side demo video, ros2 bag, README, LinkedIn post, interview pitch & honest review log.', points: 10 },
];

export const SPACE_INSPECTOR_GZ_RESOURCES: ResourceLink[] = [
  {
    title: 'Gazebo Releases & Fortress LTS Lifecycle',
    description: 'Official release schedule confirming Fortress LTS support window (Sep 2021 – May 2027 EOL).',
    url: 'https://gazebosim.org/docs/latest/releases.html',
  },
  {
    title: 'Gazebo Fortress Sensors (RGB, Thermal, Depth, IMU)',
    description: 'Official SDF sensor docs covering thermal <min_temp>/<max_temp>/<resolution> and ogre2 rendering.',
    url: 'https://gazebosim.org/docs/fortress/sensors/',
  },
  {
    title: 'gazebosim/ros_gz (humble branch)',
    description: 'Official ros_gz_bridge YAML config, override_frame_id, ros_gz_image & EntityWrench backport history.',
    url: 'https://github.com/gazebosim/ros_gz/tree/humble',
  },
  {
    title: 'ROS 2 Humble Documentation',
    description: 'Official Humble guides for colcon, QoS (Best Effort / transient_local), tf2, message_filters & ros2 bag.',
    url: 'https://docs.ros.org/en/humble/index.html',
  },
  {
    title: 'ROS 2 Humble RViz2 User Guide',
    description: 'Configuring Fixed Frame, Image/PointCloud2 QoS reliability, MarkerArray & saving .rviz layouts.',
    url: 'https://docs.ros.org/en/humble/Tutorials/Intermediate/RViz/RViz-User-Guide/RViz-User-Guide.html',
  },
  {
    title: 'PlotJuggler Official Documentation',
    description: 'Real-time plotting of ROS 2 IMU, thruster forces, battery voltage and cumulative delta-v.',
    url: 'https://plotjuggler.io/',
  },
  {
    title: 'SDFormat Specification',
    description: 'Exact XML schema for <world>, <gravity>, <light>, <inertial>, <visual> and <plugin> tags.',
    url: 'http://sdformat.org/spec',
  },
];

// ============================================================================
// Pure Physics, Sensing, Safety & Validation Helpers (Unit-Testable via node:test)
// ============================================================================

/** Rotate a 3D vector from body frame to world frame using unit quaternion q. */
export function rotateVectorByQuat(v: Vec3, q: Quat): Vec3 {
  const norm = Math.hypot(q.x, q.y, q.z, q.w) || 1;
  const x = q.x / norm;
  const y = q.y / norm;
  const z = q.z / norm;
  const w = q.w / norm;

  // v' = v + 2*w*(q_xyz x v) + 2*(q_xyz x (q_xyz x v))
  const tx = 2 * (y * v.z - z * v.y);
  const ty = 2 * (z * v.x - x * v.z);
  const tz = 2 * (x * v.y - y * v.x);

  return {
    x: v.x + w * tx + (y * tz - z * ty),
    y: v.y + w * ty + (z * tx - x * tz),
    z: v.z + w * tz + (x * ty - y * tx),
  };
}

/** Convert body-frame thruster force/torque into world-frame wrench for ApplyLinkWrench. */
export function rotateBodyWrenchToWorld(
  forceBody: Vec3,
  torqueBody: Vec3,
  orientation: Quat
): { forceWorld: Vec3; torqueWorld: Vec3 } {
  return {
    forceWorld: rotateVectorByQuat(forceBody, orientation),
    torqueWorld: rotateVectorByQuat(torqueBody, orientation),
  };
}

/** Inverse-square radiation dose (µSv/hr) summed across all marker sources. */
export function computeRadiationDose(
  robotPos: Vec3,
  sources: RadiationSource[],
  minDistM = 0.25
): { usvPerHr: number; alertLevel: 0 | 1 | 2 } {
  let total = 0;
  for (const s of sources) {
    const dx = robotPos.x - s.pos.x;
    const dy = robotPos.y - s.pos.y;
    const dz = robotPos.z - s.pos.z;
    const d = Math.max(minDistM, Math.hypot(dx, dy, dz));
    total += s.strengthAt1m / (d * d);
  }
  const alertLevel: 0 | 1 | 2 = total >= 120 ? 2 : total >= 40 ? 1 : 0;
  return { usvPerHr: Number(total.toFixed(3)), alertLevel };
}

/** Comms link model: free-space path loss + satellite line-of-sight dropout. */
export function computeCommsLink(
  robotPos: Vec3,
  relayPos: Vec3,
  occludedBySatellite: boolean
): { rssiDbm: number; packetLossPct: number; linkOk: boolean } {
  const d = Math.max(0.5, Math.hypot(robotPos.x - relayPos.x, robotPos.y - relayPos.y, robotPos.z - relayPos.z));
  const fsplDb = 20 * Math.log10(d) + 38.0;
  const occPenalty = occludedBySatellite ? 32.0 : 0.0;
  const rssiDbm = -20.0 - fsplDb - occPenalty;
  const packetLossPct = occludedBySatellite
    ? Math.min(100, Math.max(35, (rssiDbm + 95) * -2.2 + 40))
    : Math.max(0, Math.min(20, (d - 4) * 1.4));
  const linkOk = !occludedBySatellite && rssiDbm >= -88 && packetLossPct < 25;
  return {
    rssiDbm: Number(rssiDbm.toFixed(2)),
    packetLossPct: Number(packetLossPct.toFixed(1)),
    linkOk,
  };
}

/** Convert Gazebo mono16 thermal pixel value to Kelvin and Celsius. */
export function mono16ToKelvin(rawValue: number, resolutionKPerLsb = 0.01): number {
  const clamped = Math.max(0, Math.min(65535, Math.round(rawValue)));
  return Number((clamped * resolutionKPerLsb).toFixed(2));
}

export function kelvinToCelsius(kelvin: number): number {
  return Number((kelvin - 273.15).toFixed(2));
}

/** Pinhole camera projection from pixel (u, v) + depth (m) into world frame. */
export function projectPixelToWorld(
  u: number,
  v: number,
  depthM: number,
  intrinsics: CameraIntrinsics,
  worldFromOptical: RigidTransform
): Vec3 | null {
  if (!Number.isFinite(depthM) || depthM <= 0) return null;
  const camPoint: Vec3 = {
    x: ((u - intrinsics.cx) * depthM) / intrinsics.fx,
    y: ((v - intrinsics.cy) * depthM) / intrinsics.fy,
    z: depthM,
  };
  const rotated = rotateVectorByQuat(camPoint, worldFromOptical.rotation);
  return {
    x: Number((rotated.x + worldFromOptical.translation.x).toFixed(4)),
    y: Number((rotated.y + worldFromOptical.translation.y).toFixed(4)),
    z: Number((rotated.z + worldFromOptical.translation.z).toFixed(4)),
  };
}

/** Safety gate priority mux: latched E-stop ALWAYS wins over every other source. */
export function safetyGateMux(
  candidates: ThrusterCommandCandidate[],
  estopLatched: boolean,
  maxForceN = 10
): { winner: ThrusterCommandCandidate['source']; force: Vec3; torque: Vec3 } {
  const clamp = (n: number) => Math.max(-maxForceN, Math.min(maxForceN, n));
  if (estopLatched || candidates.some((c) => c.source === 'estop')) {
    return { winner: 'estop', force: { x: 0, y: 0, z: 0 }, torque: { x: 0, y: 0, z: 0 } };
  }
  if (candidates.length === 0) {
    return { winner: 'mission', force: { x: 0, y: 0, z: 0 }, torque: { x: 0, y: 0, z: 0 } };
  }
  const best = [...candidates].sort((a, b) => b.priority - a.priority)[0];
  return {
    winner: best.source,
    force: { x: clamp(best.force.x), y: clamp(best.force.y), z: clamp(best.force.z) },
    torque: { x: clamp(best.torque.x), y: clamp(best.torque.y), z: clamp(best.torque.z) },
  };
}

/** Score 3D world detections greedily against damage_manifest.yaml ground truth. */
export function scoreDetectionsAgainstManifest(
  detections: DetectedDefect[],
  manifest: ManifestDefect[],
  matchDistM = 0.25
): ScoreReport {
  const matched = new Set<string>();
  const errors: number[] = [];
  let falsePositives = 0;

  for (const det of detections) {
    let bestId: string | null = null;
    let bestDist = Infinity;
    for (const m of manifest) {
      if (matched.has(m.id) || m.kind !== det.kind) continue;
      const dist = Math.hypot(det.pos.x - m.pos.x, det.pos.y - m.pos.y, det.pos.z - m.pos.z);
      if (dist <= matchDistM && dist < bestDist) {
        bestDist = dist;
        bestId = m.id;
      }
    }
    if (bestId) {
      matched.add(bestId);
      errors.push(bestDist);
    } else {
      falsePositives += 1;
    }
  }

  const truePositives = matched.size;
  const totalPlanted = manifest.length;
  const recall = totalPlanted === 0 ? 1 : truePositives / totalPlanted;
  const falseAlarmRate = detections.length === 0 ? 0 : falsePositives / detections.length;
  const meanErrorM = errors.length === 0 ? 0 : errors.reduce((a, b) => a + b, 0) / errors.length;
  return {
    totalPlanted,
    truePositives,
    falsePositives,
    recall: Number(recall.toFixed(3)),
    falseAlarmRate: Number(falseAlarmRate.toFixed(3)),
    meanErrorM: Number(meanErrorM.toFixed(3)),
  };
}
