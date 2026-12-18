import type {
  ChecklistItem,
  PropertyMetadataItem,
  ResourceLink,
  RubricRow,
  TaskSectionMeta,
  TroubleshootingRow,
} from './taskTypes';

export interface RoverContractRow {
  topic: string;
  direction: string;
  fields: string;
  ros2Type: string;
  frameAndUnits: string;
}

export interface TerrainPatchSpec {
  patch: string;
  surfaceLook: string;
  muTarget: string;
  maxAccelMS2: string;
  sdfFriction: string;
  isaacStaticDynamic: string;
  plannerCost: string;
}

export interface FortressExperimentRow {
  patch: string;
  commandedPath: string;
  uncompensatedDriftM: string;
  peakSlipKappa: string;
  physicalObservation: string;
}

export interface GazeboBreakageRow {
  knob: string;
  brokenValue: string;
  symptom: string;
  safeRange: string;
}

export interface SimCompareRow {
  dimension: string;
  gazeboFortress: string;
  mujoco: string;
}

export interface RlSpaceRow {
  signal: string;
  shape: string;
  unit: string;
  rangeOrNorm: string;
}

export interface RewardTermRow {
  term: string;
  formula: string;
  weight: string;
  purpose: string;
}

export interface DomainRandRow {
  parameter: string;
  nominal: string;
  randomizedRange: string;
  whyItMatters: string;
}

export interface HardwareTierRow {
  tier: string;
  compute: string;
  sensors: string;
  actuatorsAndPower: string;
  bestFor: string;
}

export interface BomPartRow {
  subsystem: string;
  partType: string;
  keySpec: string;
  interfaceBus: string;
}

export interface SimRealGapRow {
  metric: string;
  mujocoOrIsaacValue: string;
  benchMeasuredValue: string;
  likelyCause: string;
  calibrationFix: string;
}

export interface AiProblemSolutionRow {
  problem: string;
  aiOrAlgoSolution: string;
  whenToUse: string;
  commonPitfallAndFix: string;
}

export interface SlipReportRow {
  terrain: string;
  baselineOdomErrM: string;
  ekfOdomErrM: string;
  gripmasterRlErrM: string;
  meanSlipBaselineVsRl: string;
}

export const ROVER_PROPERTY_METADATA: PropertyMetadataItem[] = [
  {
    key: 'Project',
    value: ['Project 1 of 4', 'ROS 2 Humble', 'Gazebo Fortress', 'MuJoCo', 'Isaac Lab'],
    type: 'tags',
  },
  { key: 'Difficulty', value: 'Advanced', type: 'priority' },
  {
    key: 'Signature problem',
    value: 'Friction & slipping (F ≤ μN, slip ratio κ, yaw scrub) — "knowing when your own sensors lie"',
    type: 'text',
  },
  {
    key: 'Theme & identical sensors',
    value: 'Estimation under uncertainty · Wheel encoders + IMU + 2D LiDAR in every simulator & hardware tier',
    type: 'text',
  },
  {
    key: 'Arena & mission',
    value: 'Traction Checkerboard (ice-like, polished tile, carpet, loose sand-like) + slopes + obstacles + sample pickup & return base',
    type: 'text',
  },
];

export const ROVER_SECTIONS: TaskSectionMeta[] = [
  {
    id: 'rv-overview',
    number: '00',
    title: 'Cover & The Big Picture',
    subtitle: 'Traction Checkerboard map, mission FSM, contracts & world-swap core',
    navLabel: 'Big Picture',
  },
  {
    id: 'rv-ai-workflow',
    number: '01',
    title: 'How to Use AI Like an Engineer',
    subtitle: 'Contract-first prompts, PROMPTS.md & Any AI Problem Playbook',
    navLabel: 'AI Rules',
  },
  {
    id: 'rv-checklist',
    number: '02',
    title: 'Finish Checklist (12)',
    subtitle: 'Synced completion tracker across Parts 0–10',
  },
  {
    id: 'rv-part-0',
    number: '03',
    title: 'Part 0 · Physics Primer',
    subtitle: 'Coulomb F ≤ μN, slip ratio κ, skid-steer scrub & motor current μ',
    navLabel: 'Part 0',
  },
  {
    id: 'rv-part-1',
    number: '04',
    title: 'Part 1 · Python Simulator',
    subtitle: 'Tyre friction model, checkerboard patches & odom-vs-truth plot',
  },
  {
    id: 'rv-part-2',
    number: '05',
    title: 'Part 2 · ROS 2 Humble Nodes',
    subtitle: 'sim_node, odom_node, slip_detector, controller & RViz2 dual paths',
    navLabel: 'ROS 2',
  },
  {
    id: 'rv-part-3',
    number: '06',
    title: 'Part 3 · Gazebo Fortress',
    subtitle: 'DiffDrive SDF μ/μ2 per patch, drift experiment & 4 solver breakages',
  },
  {
    id: 'rv-part-4',
    number: '07',
    title: 'Part 4 · MuJoCo Contact',
    subtitle: 'condim=6 sliding/torsional/rolling friction vs Gazebo drift table',
    navLabel: 'MuJoCo',
  },
  {
    id: 'rv-part-5',
    number: '08',
    title: 'Part 5 · Classical Baseline',
    subtitle: 'robot_localization EKF, traction limiter, Weighted A* & sample FSM',
  },
  {
    id: 'rv-part-6',
    number: '09',
    title: 'Part 6 · GRU / 1D-CNN Classifier',
    subtitle: 'Slip yes/no + μ terrain class, terrain-split confusion matrix',
  },
  {
    id: 'rv-part-7',
    number: '10',
    title: 'Part 7 · RL "Gripmaster"',
    subtitle: 'SB3 PPO/SAC with slip estimate obs, curriculum & DR beating Part 5',
    navLabel: 'RL',
  },
  {
    id: 'rv-part-8',
    number: '11',
    title: 'Part 8 · Dashboard & Viz',
    subtitle: 'PySide6 gauges + "Inject Ice Patch" button, RViz2 & PlotJuggler',
  },
  {
    id: 'rv-part-9',
    number: '12',
    title: 'Part 9 · Prototype Hardware',
    subtitle: 'ESP32 micro-ROS, optical flow option, dry test surfaces & gap table',
    navLabel: 'Hardware',
  },
  {
    id: 'rv-part-10',
    number: '13',
    title: 'Part 10 · Finale: Isaac Sim + Lab',
    subtitle: 'PhysicsMaterial patches, System ID, parallel Gripmaster & MuJoCo check',
    navLabel: 'Isaac Sim',
  },
  {
    id: 'rv-outputs-rubric',
    number: '14',
    title: 'Slip Report, Outputs & Rubric',
    subtitle: 'One-page Slip Report comparison, pass targets & 100-pt rubric',
    navLabel: 'Slip Report',
  },
  {
    id: 'rv-resources-notes',
    number: '15',
    title: 'Resources, Challenges & Notes',
    subtitle: 'Verified docs, optional challenges & instructor guide',
  },
];

export const ROVER_CHECKLIST_ITEMS: ChecklistItem[] = [
  {
    id: 'rv-chk-0',
    label: 'Part 0 script derives F ≤ μN, slip ratio κ, and proves encoder drift ≥0.40 m on ice-like μ=0.12/0.25 surface',
    partRef: 'Part 0',
  },
  {
    id: 'rv-chk-1',
    label: 'Part 1 Python tyre model plots wheel-odom path vs true path across Traction Checkerboard with zero ROS imports',
    partRef: 'Part 1',
  },
  {
    id: 'rv-chk-2',
    label: 'Part 2 ROS 2 nodes (sim_node, odom_node, slip_detector, controller) stream RViz2 dual Paths + floor slip heat-marker',
    partRef: 'Part 2',
  },
  {
    id: 'rv-chk-3',
    label: 'Part 3 Gazebo Fortress runs DiffDrive with per-patch μ/μ2 SDF tags, patch drift table & 4 logged breakages',
    partRef: 'Part 3',
  },
  {
    id: 'rv-chk-4',
    label: 'Part 4 MuJoCo uses condim=6 wheel friction and completes Gazebo-vs-MuJoCo drift comparison table',
    partRef: 'Part 4',
  },
  {
    id: 'rv-chk-5',
    label: 'Part 5 robot_localization EKF + traction limiter + Weighted A* completes sample mission with <0.30 m lap error',
    partRef: 'Part 5',
  },
  {
    id: 'rv-chk-6',
    label: 'Part 6 GRU / 1D-CNN hits ≥90% terrain/slip accuracy under strict terrain-split validation (confusion matrix saved)',
    partRef: 'Part 6',
  },
  {
    id: 'rv-chk-7',
    label: 'Part 7 "Gripmaster" PPO/SAC uses Part 6 slip estimate, passes ≥90% unseen courses & beats Part 5 mean slip',
    partRef: 'Part 7',
  },
  {
    id: 'rv-chk-8',
    label: 'Part 8 PySide6 GUI shows arena map, live κ/μ gauges, error plot & working "Inject Ice Patch" + PlotJuggler',
    partRef: 'Part 8',
  },
  {
    id: 'rv-chk-9',
    label: 'Part 9 ESP32 micro-ROS (Tier 1–3) + optional optical flow logs tile, carpet & dry plastic sheet gap table safely',
    partRef: 'Part 9',
  },
  {
    id: 'rv-chk-10',
    label: 'Part 10 Isaac Sim 5.1 PhysicsMaterial patches + isaacsim.ros2.bridge + Isaac Lab 2.3 parallel Gripmaster verified',
    partRef: 'Part 10',
  },
  {
    id: 'rv-chk-11',
    label: 'Portfolio "Slip Report" chart compares Baseline vs EKF vs Gripmaster + MuJoCo sim2sim check & PROMPTS.md logged',
    partRef: 'Finale',
  },
];

export const SLIP_HUNTER_TERRAIN_PATCHES: TerrainPatchSpec[] = [
  {
    patch: 'Ice-like (PTFE / Wet Slate)',
    surfaceLook: 'Pale frosted cyan-slate tile',
    muTarget: '0.12',
    maxAccelMS2: '1.18 m/s²',
    sdfFriction: '<mu>0.12</mu> <mu2>0.12</mu2>',
    isaacStaticDynamic: '0.14 / 0.11',
    plannerCost: '8.0× (avoid unless forced)',
  },
  {
    patch: 'Loose Sand-like',
    surfaceLook: 'Ochre stippled grain',
    muTarget: '0.35',
    maxAccelMS2: '3.43 m/s²',
    sdfFriction: '<mu>0.35</mu> <mu2>0.30</mu2>',
    isaacStaticDynamic: '0.38 / 0.32',
    plannerCost: '3.2×',
  },
  {
    patch: 'Polished Tile',
    surfaceLook: 'Smooth light-slate grid',
    muTarget: '0.45',
    maxAccelMS2: '4.41 m/s²',
    sdfFriction: '<mu>0.45</mu> <mu2>0.45</mu2>',
    isaacStaticDynamic: '0.48 / 0.42',
    plannerCost: '2.2×',
  },
  {
    patch: 'Carpet',
    surfaceLook: 'Textured woven charcoal',
    muTarget: '0.72',
    maxAccelMS2: '7.06 m/s²',
    sdfFriction: '<mu>0.72</mu> <mu2>0.72</mu2>',
    isaacStaticDynamic: '0.76 / 0.68',
    plannerCost: '1.2×',
  },
  {
    patch: 'Dry Rubber Track (Ref)',
    surfaceLook: 'High-grip dark mat',
    muTarget: '0.90',
    maxAccelMS2: '8.83 m/s²',
    sdfFriction: '<mu>0.90</mu> <mu2>0.90</mu2>',
    isaacStaticDynamic: '0.95 / 0.85',
    plannerCost: '1.0× (fastest dry lane)',
  },
];

export const AI_PROBLEM_SOLUTION_MATRIX: AiProblemSolutionRow[] = [
  {
    problem: 'Find the minimum-cost path across obstacles & slippery checkerboard patches',
    aiOrAlgoSolution: 'Weighted A* / Dijkstra over terrain-cost grid (cell cost scales with 1 / μ_est)',
    whenToUse: 'Known or LiDAR-updated arena map where ice/sand cost more than carpet/tile',
    commonPitfallAndFix: 'Unweighted BFS cuts straight across ice-like patches; assign cost = 8.0× on ice and 3.2× on loose sand before planning.',
  },
  {
    problem: 'Avoid sudden/unmapped obstacles in real time',
    aiOrAlgoSolution: 'Gripmaster RL policy using 18-sector LiDAR + local clearance guard',
    whenToUse: 'Pillars or dynamic props inside low-traction zones where braking distance triples',
    commonPitfallAndFix: 'Agent brakes too late on μ=0.12 ice; feed live /mu_estimate and clamp inf LiDAR scans to max_range.',
  },
  {
    problem: 'Retrieve a target sample & return to base dock cleanly',
    aiOrAlgoSolution: 'Explicit Mission FSM (PLAN_MIN_PATH → AVOID_AND_APPROACH → RETRIEVE_SAMPLE → RETURN_BASE)',
    whenToUse: 'Multi-stage mission requiring safe slow docking (d ≤ 0.30 m, v ≤ 0.08 m/s)',
    commonPitfallAndFix: 'Rover slides past dock on polished tile; trigger traction-limited speed ramp 1.0 m before dock.',
  },
  {
    problem: 'Know when wheel encoders lie (sense slip yes/no & floor μ class)',
    aiOrAlgoSolution: 'GRU or 1D-CNN on sliding windows of (wheel vel, cmd vel, IMU accel/gyro, motor current)',
    whenToUse: 'No ground-speed optical sensor onboard; classify ice/sand/tile/carpet live at 50 Hz',
    commonPitfallAndFix: 'Random frame split cheats by memorizing trajectories; always split strictly by terrain patch / layout.',
  },
  {
    problem: 'Stabilize turns & limit spin when traction disappears mid-corner',
    aiOrAlgoSolution: 'GPU-parallel RL ("Gripmaster" PPO/SAC) + Domain Randomization of μ, mass, gain, latency',
    whenToUse: 'Nonlinear scrub + saturation breaks fixed-gain Pure Pursuit / PID loops',
    commonPitfallAndFix: 'Survival bonus makes rover spin in circles; use progress reward minus slip-above-threshold & jerk penalties.',
  },
  {
    problem: 'Policy works in simulation but spins out on physical tile/carpet/plastic',
    aiOrAlgoSolution: 'Part 9 hardware bench ID (coast-down, slip ratio, effective μ) + MuJoCo cross-check',
    whenToUse: 'Before deploying Isaac Lab checkpoints onto ESP32 / Raspberry Pi hardware',
    commonPitfallAndFix: 'Never pour water/liquids near electronics; test ice friction safely on dry plastic sheet and calibrate motor lag.',
  },
  {
    problem: 'AI coding assistant invents ROS topic names or mixes units',
    aiOrAlgoSolution: 'Contract-first prompts locking /cmd_vel, /wheel_ticks, /imu/data, /scan, /odom, /slip_estimate, /mu_estimate',
    whenToUse: 'Every module across this 4-project series (1. Mobile Robot → 2. Drone → 3. Arm → 4. Humanoid)',
    commonPitfallAndFix: 'Never accept code without running acceptance commands and logging real output in PROMPTS.md.',
  },
];

export const ROVER_CONTRACTS: RoverContractRow[] = [
  {
    topic: '/cmd_vel',
    direction: 'controller / RL → SafetyMux',
    fields: 'linear.x (v_x), angular.z (omega_z)',
    ros2Type: 'geometry_msgs/msg/Twist',
    frameAndUnits: 'base_link · m/s, rad/s',
  },
  {
    topic: '/wheel_ticks',
    direction: 'sim_node / ESP32 → odom_node',
    fields: 'data[0..3] ticks (fl, fr, rl, rr)',
    ros2Type: 'std_msgs/msg/Int32MultiArray',
    frameAndUnits: 'wheel_joints · counts',
  },
  {
    topic: '/imu/data',
    direction: 'sim_node / IMU → EKF & slip_detector',
    fields: 'orientation(q), angular_velocity.z, linear_acc(x,y,z)',
    ros2Type: 'sensor_msgs/msg/Imu',
    frameAndUnits: 'imu_link · rad/s, m/s^2',
  },
  {
    topic: '/scan',
    direction: 'sim_node / LiDAR → Planner / RL',
    fields: 'angle_min, angle_max, ranges[180]',
    ros2Type: 'sensor_msgs/msg/LaserScan',
    frameAndUnits: 'lidar_link · m (0.12–12.0)',
  },
  {
    topic: '/odom',
    direction: 'odom_node / EKF → controller & RViz2',
    fields: 'pose(x,y,yaw), twist(vx,wz)',
    ros2Type: 'nav_msgs/msg/Odometry',
    frameAndUnits: 'odom → base_link · m, rad',
  },
  {
    topic: '/odom_truth',
    direction: 'sim_node → RViz2 & Slip Report',
    fields: 'ground-truth pose + /path_odom vs /path_truth',
    ros2Type: 'nav_msgs/msg/Odometry',
    frameAndUnits: 'map → base_link · m, rad',
  },
  {
    topic: '/slip_estimate',
    direction: 'slip_detector → controller / RL / UI',
    fields: 'data = kappa_long (0.0=grip, >0.2=slip)',
    ros2Type: 'std_msgs/msg/Float32',
    frameAndUnits: 'base_link · unitless',
  },
  {
    topic: '/mu_estimate',
    direction: 'slip_detector / NN → Planner / UI',
    fields: 'data = mu_hat (0.10 ice .. 0.95 dry)',
    ros2Type: 'std_msgs/msg/Float32',
    frameAndUnits: 'base_link · unitless',
  },
  {
    topic: '/slip_markers',
    direction: 'slip_detector → RViz2 floor heat-marker',
    fields: 'color-coded floor cubes (green→orange→red)',
    ros2Type: 'visualization_msgs/msg/MarkerArray',
    frameAndUnits: 'odom · m, RGBA',
  },
  {
    topic: '/inject_ice_patch',
    direction: 'Part 8 GUI button → sim_node',
    fields: '{"x":m, "y":m, "radius":m, "mu":0.12}',
    ros2Type: 'std_msgs/msg/String',
    frameAndUnits: 'map · JSON cmd',
  },
  {
    topic: '/mission_state',
    direction: 'MissionFSM → World / UI',
    fields: 'PLAN_MIN_PATH | RETRIEVE_SAMPLE | RETURN_BASE',
    ros2Type: 'std_msgs/msg/String',
    frameAndUnits: 'map · JSON status',
  },
  {
    topic: '/estop',
    direction: 'PySide6 / Switch → SafetyMux',
    fields: 'data (true = zero wheel torque)',
    ros2Type: 'std_msgs/msg/Bool',
    frameAndUnits: 'safety_mux · bool',
  },
  {
    topic: '/tf',
    direction: 'robot_state_pub / EKF → RViz2',
    fields: 'map → odom → base_link → sensors',
    ros2Type: 'tf2_msgs/msg/TFMessage',
    frameAndUnits: 'REP-105 ENU · m, quat',
  },
];

export const FORTRESS_PATCH_EXPERIMENTS: FortressExperimentRow[] = [
  {
    patch: 'Carpet (μ = 0.72, μ2 = 0.72)',
    commandedPath: '3×3 m square loop @ 0.8 m/s, 1.0 rad/s corners',
    uncompensatedDriftM: '0.11 m',
    peakSlipKappa: '0.07',
    physicalObservation: 'Wheel ticks match true floor travel closely; sharp 90° corners hold radius.',
  },
  {
    patch: 'Polished Tile (μ = 0.45, μ2 = 0.45)',
    commandedPath: 'Same 3×3 m square loop @ 0.8 m/s',
    uncompensatedDriftM: '0.34 m',
    peakSlipKappa: '0.21',
    physicalObservation: 'Mild wide arc on corner entry; encoders over-report acceleration length.',
  },
  {
    patch: 'Loose Sand-like (μ = 0.35, μ2 = 0.30)',
    commandedPath: 'Same 3×3 m square loop @ 0.8 m/s',
    uncompensatedDriftM: '0.62 m',
    peakSlipKappa: '0.36',
    physicalObservation: 'Wheelspin during startup + anisotropic sideways slide on anisotropic turn.',
  },
  {
    patch: 'Ice-like (μ = 0.12, μ2 = 0.12)',
    commandedPath: 'Same 3×3 m square loop @ 0.8 m/s',
    uncompensatedDriftM: '1.48 m+',
    peakSlipKappa: '0.84',
    physicalObservation: 'Encoders claim full lap complete while chassis skids straight off trajectory.',
  },
];

export const GAZEBO_BREAKAGES: GazeboBreakageRow[] = [
  {
    knob: 'Patch/Wheel <mu>, <mu2>',
    brokenValue: 'mu = 0.05, mu2 = 0.05 everywhere',
    symptom: 'Wheels spin at 15 rad/s on flat ground; rover drifts sideways like a puck',
    safeRange: 'Ice-like: 0.12 · Sand: 0.35/0.30 · Tile: 0.45 · Carpet: 0.72 · Caster: 0.01',
  },
  {
    knob: 'Physics <max_step_size>',
    brokenValue: '0.020 s (50 Hz) on rigid wheels',
    symptom: 'Wheels tunnel into floor patch seam, then spring-launch rover into orbit',
    safeRange: '0.001–0.004 s (250–1000 Hz) in Fortress SDF <physics>',
  },
  {
    knob: 'Chassis inertia <ixx, iyy, izz>',
    brokenValue: '0.001 kg·m² (100× too small)',
    symptom: 'Yaw PID oscillates violently at Nyquist frequency and explodes NaN',
    safeRange: 'Box formula m/12*(w²+h²): ~0.12–0.28 kg·m² for 8 kg, 0.45×0.36 m rover',
  },
  {
    knob: 'Wheel mass vs chassis ratio',
    brokenValue: 'wheel_mass = 0.02 kg vs 15 kg body',
    symptom: 'Solver constraint jitter vibrates wheels and climbs flat seams sideways',
    safeRange: 'Keep wheel mass ≥ 0.4 kg (within 1:15 of sprung chassis mass)',
  },
];

export const GAZEBO_VS_MUJOCO: SimCompareRow[] = [
  {
    dimension: 'Friction model & tuning',
    gazeboFortress: 'Pyramid friction cone via SDF <ode><mu><mu2><slip1><slip2> per patch link',
    mujoco: 'Elliptic friction cone via condim="6" & friction="sliding torsional rolling"',
  },
  {
    dimension: 'Measured 3×3 m square drift (sand μ≈0.35)',
    gazeboFortress: '~0.62 m uncompensated drift (anisotropic mu2 scrub matches ramp tests)',
    mujoco: '~0.58 m drift (smoother diagonal yaw scrub due to elliptic cone + rolling term)',
  },
  {
    dimension: 'Throughput (single CPU core)',
    gazeboFortress: '1×–4× real-time with 2D LiDAR & SDF scenes',
    mujoco: '200×–2,000× real-time headless (collects 50k NN steps & trains RL fast)',
  },
  {
    dimension: 'ROS 2 Humble interface',
    gazeboFortress: 'ignition-gazebo-diff-drive-system + ros-humble-ros-gz bridge',
    mujoco: 'mujoco_ros2_control (humble branch) + custom rclpy slip publisher',
  },
  {
    dimension: 'Best role in Slip Hunter',
    gazeboFortress: '3D Traction Checkerboard world + SDF patch drift experiments',
    mujoco: 'Dataset generation (Part 6), Gripmaster CPU RL (Part 7), and Part 10 sim2sim check',
  },
];

export const RL_OBSERVATION_SPACE: RlSpaceRow[] = [
  {
    signal: 'Relative goal vector (dx, dy) in base_link',
    shape: '(2,)',
    unit: 'm',
    rangeOrNorm: 'Clipped at 10 m, normalized / 10.0',
  },
  {
    signal: 'Heading error cos(Δψ), sin(Δψ)',
    shape: '(2,)',
    unit: 'unitless',
    rangeOrNorm: '[-1.0, 1.0] (continuous across ±π)',
  },
  {
    signal: 'Wheel speeds (ω_L, ω_R) + body vx',
    shape: '(3,)',
    unit: 'rad/s, m/s',
    rangeOrNorm: '[ω_L/18, ω_R/18, vx/2.0]',
  },
  {
    signal: 'IMU gyro_z & accel (ax, ay)',
    shape: '(3,)',
    unit: 'rad/s, m/s²',
    rangeOrNorm: '[ωz/3.0, ax/10.0, ay/10.0]',
  },
  {
    signal: '18-sector 2D LiDAR min-pooled scan',
    shape: '(18,)',
    unit: 'm',
    rangeOrNorm: 'Clamped inf→12.0 m, divided by 12.0 → [0, 1]',
  },
  {
    signal: 'Part 6 Neural Slip & Grip (κ_hat, μ_hat)',
    shape: '(2,)',
    unit: 'unitless',
    rangeOrNorm: 'κ_hat ∈ [-1, 1], μ_hat ∈ [0.1, 1.0]',
  },
  {
    signal: 'Previous action (a_L, a_R)',
    shape: '(2,)',
    unit: 'norm',
    rangeOrNorm: '[-1.0, 1.0] for smooth throttle jerk penalty',
  },
];

export const RL_ACTION_SPACE: RlSpaceRow[] = [
  {
    signal: 'Left wheel angular velocity or torque target',
    shape: '(1,)',
    unit: 'rad/s (or N·m)',
    rangeOrNorm: 'Policy [-1, 1] → scaled to [-18.0, +18.0] rad/s',
  },
  {
    signal: 'Right wheel angular velocity or torque target',
    shape: '(1,)',
    unit: 'rad/s (or N·m)',
    rangeOrNorm: 'Policy [-1, 1] → scaled to [-18.0, +18.0] rad/s',
  },
];

export const RL_REWARD_TERMS: RewardTermRow[] = [
  {
    term: 'Progress toward waypoint/sample',
    formula: '(dist_prev - dist_now) / dt',
    weight: '+2.5',
    purpose: 'Rewards true ground advancement without lingering hacks',
  },
  {
    term: 'Excess slip ratio above threshold',
    formula: '-max(0, |kappa| - 0.15)²',
    weight: '-1.5',
    purpose: 'Teaches Gripmaster to feather torque on ice & loose sand',
  },
  {
    term: 'Wheel energy / torque effort',
    formula: '-(u_L² + u_R²) / 2',
    weight: '-0.05',
    purpose: 'Discourages slamming full opposite wheels during skid-steer turns',
  },
  {
    term: 'Action rate (jerk) penalty',
    formula: '-||a_t - a_{t-1}||²',
    weight: '-0.08',
    purpose: 'Keeps commands smooth enough for real motors & gearboxes',
  },
  {
    term: 'Waypoint / sample dock bonus',
    formula: '+50.0 if dist < 0.30 m and v < 0.15',
    weight: '+50.0',
    purpose: 'Rewards controlled braking inside low-friction docks',
  },
  {
    term: 'Collision / tip-over penalty',
    formula: '-40.0 on contact or |roll| > 0.7 rad',
    weight: '-40.0',
    purpose: 'Immediate episode end stops wall-scraping shortcuts',
  },
];

export const DOMAIN_RANDOMIZATION_TABLE: DomainRandRow[] = [
  {
    parameter: 'Checkerboard patch friction (μ)',
    nominal: '0.45',
    randomizedRange: 'Uniform [0.10, 1.00] per tile patch & unseen test μ',
    whyItMatters: 'Forces Gripmaster to read /mu_estimate & IMU instead of memorizing dry carpet',
  },
  {
    parameter: 'Chassis mass & CoM shift',
    nominal: '8.0 kg, (0, 0)',
    randomizedRange: 'Mass [6.5, 11.5] kg · Δx, Δy ±0.05 m',
    whyItMatters: 'Battery pack & sample payload shift normal force N across front/rear wheels',
  },
  {
    parameter: 'Motor gain & transport latency',
    nominal: '1.0×, 0 ms',
    randomizedRange: 'Gain [0.75, 1.15] · Latency [10, 45] ms',
    whyItMatters: 'Matches LiPo sag and micro-ROS Wi-Fi/serial control delay',
  },
  {
    parameter: 'Slope grade & IMU/encoder noise',
    nominal: '0° slope, 0 noise',
    randomizedRange: 'Slopes 0°–12° · Gyro bias ±0.03 rad/s · 2% tick drop',
    whyItMatters: 'Prevents brittle reliance on noiseless derivatives on tilted ramps',
  },
];

export const RL_TRAINING_FAILURES: TroubleshootingRow[] = [
  {
    symptom: 'Reward spikes early then collapses to −40 every episode',
    cause: 'Policy slams full speed into obstacles or skids off ice before learning corner braking',
    fix: 'Start Stage 1 on single μ=0.72, drop lr from 3e-4 to 1e-4, check progress reward sign',
  },
  {
    symptom: 'Rover crawls at 0.05 m/s forever and refuses to enter goal',
    cause: 'Positive survival bonus (+alive) outweighs sparse +50 goal completion',
    fix: 'Remove every survival bonus; rely strictly on potential progress (dist_prev - dist_now)',
  },
  {
    symptom: 'Left/right wheel targets chatter ±18 rad/s at 50 Hz',
    cause: 'Missing jerk & energy penalties or zero 1st-order motor lag in env',
    fix: 'Keep -0.08 * ||Δa||² and -0.05 * energy with motor filter τ = 0.04 s',
  },
  {
    symptom: 'PPO loss turns NaN after ~200k steps',
    cause: 'Unbounded inf LiDAR beams or 0/0 division inside slip_ratio when v_x ≈ 0',
    fix: 'Clamp inf LiDAR readings to 12.0 m and floor slip denominator at ε = 0.15 m/s',
  },
  {
    symptom: 'Gripmaster crushes carpet & tile but wipes out on sudden μ=0.12 ice patch',
    cause: 'Obs omitted /slip_estimate & /mu_estimate or Stage-2 patch randomization was too narrow',
    fix: 'Verify Part 6 NN /slip_estimate & /mu_estimate feed obs[28..29] and include μ=0.10–0.20 patches',
  },
  {
    symptom: 'Value loss climbs while ep_rew_mean stays flat',
    cause: 'Mixing unscaled rad/s (±18) with normalized LiDAR ([0, 1]) in MLP inputs',
    fix: 'Normalize all 32 obs dims cleanly to [-1, 1] or wrap with VecNormalize(norm_reward=False)',
  },
  {
    symptom: 'Isaac Lab 2048-env policy succeeds in PhysX but fails in MuJoCo',
    cause: 'Wheel joint axis sign or static vs dynamic friction calibration mismatch',
    fix: 'Run identical step-velocity & coast-down test in both MuJoCo and Isaac Sim before eval',
  },
];

export const HARDWARE_TIERS: HardwareTierRow[] = [
  {
    tier: 'Tier 1 · ESP32 Only (Minimum Rig)',
    compute: 'ESP32-S3 DevKit running micro-ROS UDP/Serial directly to laptop (ROS 2 Humble)',
    sensors: '2×/4× quadrature encoders + IMU (MPU-6050 / ICM-42688) + optional PAA5100JE optical flow',
    actuatorsAndPower: '2×–4× geared DC motors + TB6612FNG/BTS7960 driver + 3S LiPo + 33kΩ/10kΩ divider',
    bestFor: 'Smallest hardware footprint: streams /wheel_ticks & /imu/data to laptop EKF/GUI',
  },
  {
    tier: 'Tier 2 · ESP32 + Raspberry Pi (Recommended)',
    compute: 'ESP32-S3 (real-time encoder PID & 200 ms watchdog) + Raspberry Pi 4 (ROS 2 Humble + EKF/ONNX)',
    sensors: 'Tier 1 + 2D LiDAR (RPLIDAR A1/C1) + optional PAA5100JE/PMW3901 ground-truth optical flow',
    actuatorsAndPower: 'Metal-gear motors w/ Hall encoders + 3S LiPo + 15 A fuse + latching E-stop switch',
    bestFor: 'Untethered autonomous checkerboard & obstacle runs with live RViz2 + PySide6 dashboard',
  },
  {
    tier: 'Tier 3 · Pi + Motor HAT + Camera / Jetson',
    compute: 'Raspberry Pi 4/5 + dedicated Motor HAT (or Jetson Orin Nano + ESP32 safety supervisor)',
    sensors: 'Tier 2 + RGB/depth camera for visual terrain patch ahead-preview + optical flow',
    actuatorsAndPower: 'High-torque metal-gear or brushless FOC drive + 4S LiFePO4/LiPo + hardware contactor',
    bestFor: 'Seeing ice/sand patches optically ahead of front wheels and full Isaac Lab sim-to-real',
  },
];

export const HARDWARE_BOM_PARTS: BomPartRow[] = [
  {
    subsystem: 'Real-Time MCU',
    partType: 'ESP32-S3 dual-core microcontroller',
    keySpec: '3.3 V logic, hardware PCNT quadrature counters, VSPI + I²C + Wi-Fi/UART',
    interfaceBus: 'micro-ROS UDP / UART ↔ Host Agent',
  },
  {
    subsystem: 'Companion SBC (Tier 2+)',
    partType: 'Raspberry Pi 4 / Linux ARM64 SBC',
    keySpec: 'Ubuntu 22.04 / Docker running ROS 2 Humble, robot_localization & ONNX Runtime',
    interfaceBus: '5 V regulated UBEC, USB/Serial',
  },
  {
    subsystem: 'Ground-Truth Option',
    partType: 'PAA5100JE (15–35 mm) or PMW3901 (80 mm+) Optical Flow',
    keySpec: 'Near-range surface Δx/Δy tracking; requires textured matte floor + fixed height h',
    interfaceBus: 'ESP32 VSPI (SCK 18, MISO 19, MOSI 23, CS 5)',
  },
  {
    subsystem: 'Motor Drivers & Motors',
    partType: 'Dual H-Bridge driver + 2×/4× DC gear motors w/ encoders',
    keySpec: 'Continuous current ≥2× stall margin; ≥300–1000 encoder ticks per wheel rev',
    interfaceBus: '20 kHz PWM + DIR + PCNT A/B',
  },
  {
    subsystem: 'IMU + 2D LiDAR',
    partType: '6-axis/9-axis IMU (MPU-6050 / BNO085) + 360° 2D LiDAR',
    keySpec: '≥100 Hz IMU bolted at chassis CoM + ≥10 Hz planar /scan rays',
    interfaceBus: 'I²C (400 kHz) + USB-UART',
  },
  {
    subsystem: 'Battery Voltage Sense',
    partType: '33 kΩ high + 10 kΩ low resistor divider + 100 nF cap',
    keySpec: 'Scales 12.6 V 3S LiPo down to 2.93 V max (safe below 3.3 V ESP32 ADC limit)',
    interfaceBus: 'ESP32 ADC1 + Common Star GND',
  },
  {
    subsystem: 'Safety & Dry Test Rig',
    partType: '15 A inline fuse + latching E-stop + dry plastic sheet / tile / carpet',
    keySpec: 'Physical V+ cutoff; NEVER bring water or liquids near batteries or electronics',
    interfaceBus: 'Series on main battery + line',
  },
];

export const SIM_VS_REAL_GAPS: SimRealGapRow[] = [
  {
    metric: 'Effective friction on dry plastic sheet ("ice" test)',
    mujocoOrIsaacValue: 'μ = 0.12 (ideal Coulomb)',
    benchMeasuredValue: 'μ_eff = 0.19 (measured from max accel before wheelspin)',
    likelyCause: 'Rubber tire compound softens slightly against polyethylene sheet',
    calibrationFix: 'Update Isaac UsdPhysics.MaterialAPI & MuJoCo sliding friction to 0.19',
  },
  {
    metric: 'Polished tile peak slip ratio κ during 0.8 m/s² launch',
    mujocoOrIsaacValue: 'κ = 0.16',
    benchMeasuredValue: 'κ = 0.24 (encoder speed vs optical-flow ground speed)',
    likelyCause: 'High static-to-dynamic friction drop on glossy tile',
    calibrationFix: 'Set dynamicFriction lower than staticFriction in Isaac Sim',
  },
  {
    metric: 'Step rise time & micro-ROS latency (0 → 0.8 m/s)',
    mujocoOrIsaacValue: '0.04 s, 0 ms lag',
    benchMeasuredValue: '0.16 s rise + 28 ms transport lag',
    likelyCause: 'Wi-Fi UDP packet buffering + motor inductance & current limit',
    calibrationFix: 'Add τ = 0.14 s 1st-order filter & 30 ms delay buffer in Isaac Lab DR',
  },
  {
    metric: 'Coast-down drag deceleration on carpet',
    mujocoOrIsaacValue: '-0.42 m/s²',
    benchMeasuredValue: '-0.94 m/s² (measured from encoder tick decay)',
    likelyCause: 'Gearbox cogging + carpet pile rolling resistance',
    calibrationFix: 'Increase MuJoCo condim=6 rolling term & Isaac joint damping ±10% match',
  },
];

export const ISAAC_BREAKAGES: TroubleshootingRow[] = [
  {
    symptom: 'ImportError / wrong Python version when sourcing ROS 2 Humble inside Isaac Sim',
    cause: 'Ubuntu 22.04 ROS 2 Humble uses Python 3.10 while Isaac Sim 5.1 uses Python 3.11 (6.x uses 3.12)',
    fix: 'NEVER mix site-packages. Run Isaac Sim via ./python.sh and talk across DDS with isaacsim.ros2.bridge',
  },
  {
    symptom: 'Isaac Sim crashes on startup with "No RT Cores" or VRAM OOM',
    cause: 'Non-RTX GPU (e.g. A100/GTX) or <16 GB VRAM / <32 GB system RAM',
    fix: 'Require RTX GPU (≥16 GB VRAM, ≥32 GB RAM) and train parallel Gripmaster runs with --headless',
  },
  {
    symptom: 'Imported URDF rover explodes or ignores per-patch friction materials',
    cause: 'Missing UsdShade.MaterialBindingAPI on patch collision prims or zero wheel damping',
    fix: 'Bind UsdPhysics.MaterialAPI materials directly onto ground patch collisions & set wheel drive damping=40+',
  },
  {
    symptom: 'RViz2 shows no /scan, /odom, or /tf from Isaac Sim',
    cause: 'ROS_DOMAIN_ID mismatch or isaacsim.ros2.bridge disabled before World reset',
    fix: 'Enable isaacsim.ros2.bridge before simulation reset and match ROS_DOMAIN_ID=0 in both shells',
  },
  {
    symptom: 'Isaac Lab 2048 environments drop below 500 FPS',
    cause: 'RTX camera raytracing running inside every parallel env step',
    fix: 'Train proprioceptive + height/raycast Gripmaster --headless with zero viewport rendering',
  },
];

export const SLIP_REPORT_COMPARISON: SlipReportRow[] = [
  {
    terrain: 'Carpet (μ ≈ 0.72)',
    baselineOdomErrM: '0.14 m (raw odom)',
    ekfOdomErrM: '0.08 m (<0.30 m PASS)',
    gripmasterRlErrM: '0.06 m',
    meanSlipBaselineVsRl: 'κ = 0.09 → 0.05 (-44% slip)',
  },
  {
    terrain: 'Polished Tile (μ ≈ 0.45)',
    baselineOdomErrM: '0.46 m',
    ekfOdomErrM: '0.16 m (<0.30 m PASS)',
    gripmasterRlErrM: '0.11 m',
    meanSlipBaselineVsRl: 'κ = 0.23 → 0.09 (-61% slip)',
  },
  {
    terrain: 'Loose Sand-like (μ ≈ 0.35)',
    baselineOdomErrM: '0.79 m',
    ekfOdomErrM: '0.22 m (<0.30 m PASS)',
    gripmasterRlErrM: '0.13 m',
    meanSlipBaselineVsRl: 'κ = 0.38 → 0.12 (-68% slip)',
  },
  {
    terrain: 'Ice-like Patch (μ ≈ 0.12)',
    baselineOdomErrM: '1.65 m (missed dock)',
    ekfOdomErrM: '0.27 m (<0.30 m PASS)',
    gripmasterRlErrM: '0.15 m',
    meanSlipBaselineVsRl: 'κ = 0.81 → 0.14 (-83% slip)',
  },
];

export const ROVER_RUBRIC: RubricRow[] = [
  {
    criterion: 'Part 0–1 · Slip Physics & Traction Checkerboard Py Sim',
    details: 'Coulomb F ≤ μN, slip ratio κ, motor-current μ ID, tyre curve, and odom-vs-truth plot with zero ROS',
    points: 15,
  },
  {
    criterion: 'Part 2–4 · ROS 2 Humble, Gazebo Fortress & MuJoCo',
    details: 'Locked topic contract, RViz2 dual Paths + floor slip heat-marker, SDF patch drift table & MuJoCo condim=6 comparison',
    points: 20,
  },
  {
    criterion: 'Part 5–6 · EKF Baseline & GRU/1D-CNN Terrain Classifier',
    details: 'robot_localization EKF (<0.30 m lap err) + Weighted A* sample FSM + terrain-split classifier (≥90% acc) + confusion matrix',
    points: 15,
  },
  {
    criterion: 'Part 7 · RL "Gripmaster" (PPO / SAC)',
    details: 'Uses Part 6 slip/μ estimate, hits ≥90% unseen courses, cuts slip & error below Part 5, zero reward hacking',
    points: 15,
  },
  {
    criterion: 'Part 8 · PySide6 Dashboard, RViz2 & PlotJuggler',
    details: 'Arena map, κ/μ gauges, error plot, working "Inject Ice Patch" button, E-stop & saved layouts',
    points: 10,
  },
  {
    criterion: 'Part 9 · Prototype Hardware & Sim-vs-Real Calibration',
    details: 'Safe ESP32 micro-ROS (Tier 1–3, dry surfaces only), optional optical flow, honest gap measurements',
    points: 10,
  },
  {
    criterion: 'Part 10 · Isaac Sim/Lab Finale & One-Page Slip Report',
    details: 'PhysicsMaterial patches, calibrated USD, 2048-env Gripmaster on unseen μ, MuJoCo sim2sim check & Slip Report chart',
    points: 15,
  },
];

export const ROVER_RESOURCES: ResourceLink[] = [
  {
    title: 'ROS 2 Humble Documentation (Ubuntu 22.04)',
    description: 'Official rclpy nodes, TF2 (REP-105), launch files, and nav_msgs/Odometry + MarkerArray specs',
    url: 'https://docs.ros.org/en/humble/',
  },
  {
    title: 'ROS 2 robot_localization (ekf_node) Docs',
    description: 'Fusing /odom and /imu/data with 15-state boolean configs in ROS 2 Humble',
    url: 'https://docs.ros.org/en/humble/p/robot_localization/',
  },
  {
    title: 'Gazebo Fortress + DiffDrive & ros_gz Integration',
    description: 'ignition-gazebo-diff-drive-system SDF tags, <mu>/<mu2> surface friction, and ros-humble-ros-gz',
    url: 'https://gazebosim.org/docs/fortress/ros2_integration',
  },
  {
    title: 'MuJoCo Contact Model & Python Bindings',
    description: 'Official DeepMind MuJoCo docs on condim="6", sliding/torsional/rolling friction & MJCF',
    url: 'https://mujoco.readthedocs.io/en/stable/modeling.html',
  },
  {
    title: 'Farama Gymnasium & Stable-Baselines3',
    description: 'Standard Env API and PPO/SAC algorithms used to train Gripmaster',
    url: 'https://stable-baselines3.readthedocs.io/en/master/',
  },
  {
    title: 'PlotJuggler ROS 2 (ros-humble-plotjuggler-ros)',
    description: 'Millisecond time-series telemetry viewer for /odom, /imu/data, /slip_estimate & /mu_estimate',
    url: 'https://wiki.ros.org/plotjuggler',
  },
  {
    title: 'micro-ROS ESP-IDF Component (humble branch)',
    description: 'Official micro-ROS component for ESP32 firmware talking to micro-ros-agent',
    url: 'https://github.com/micro-ROS/micro_ros_espidf_component/tree/humble',
  },
  {
    title: 'NVIDIA Isaac Sim 5.1 & UsdPhysics.MaterialAPI',
    description: 'Official URDF importer, PhysicsMaterial static/dynamic friction, and isaacsim.ros2.bridge',
    url: 'https://docs.isaacsim.omniverse.nvidia.com/5.1.0/index.html',
  },
  {
    title: 'NVIDIA Isaac Lab 2.3 Documentation (Parallel RL)',
    description: 'GPU-vectorized Gripmaster RL environments, friction randomization, and ONNX export',
    url: 'https://isaac-sim.github.io/IsaacLab/main/index.html',
  },
];

export const ROVER_CHALLENGES: string[] = [
  'Proactive Brake-Before-Ice Camera Preview: Add a forward-looking terrain patch detector (RGB floor patch classifier) so Gripmaster slows down 0.6 m BEFORE hitting an ice-like tile.',
  '4-Wheel Independent Torque Allocation: Upgrade action space from 2-channel (L, R) to 4-channel wheel torque limits weighted by dynamic normal load N during braking/ramps.',
  'Zero-Copy ONNX on Raspberry Pi: Export Gripmaster + the GRU/1D-CNN slip classifier to ONNX and run both inside a 50 Hz ROS 2 C++/Python node without PyTorch installed.',
  'Online Adaptive Slip Threshold: Replace the fixed Part 5 traction cap with live Bayesian smoothing over /mu_estimate so sudden "Inject Ice Patch" clicks trigger immediate deceleration.',
  'Dynamic Moving Obstacles: Add 2 moving warehouse carts inside Gazebo Fortress & Isaac Sim and train Gripmaster with stacked 3-frame LiDAR history.',
];

export const ROVER_INSTRUCTOR_NOTES: string[] = [
  'Series Standard for All Future Projects (1. Mobile Robot → 2. Drone → 3. Industrial Arm → 4. Humanoid): Every project in this 4-part series MUST (a) execute an explicit physical mission — retrieve/deliver a target sample, avoid obstacles via live sensors, and compute a minimum-cost path around high-risk terrain — and (b) include an "Any AI Problem & Solution" reference matrix pairing each robotics bottleneck with the right AI/algorithmic method and failure fix.',
  'Targets — Tune for Your Robot: All numeric targets (≥90% unseen goal success, <0.30 m EKF lap error, ≥90% terrain classifier accuracy, Gripmaster vs Part 5 margin, and Part 9 gap tolerances) are benchmark targets assuming a ~0.45×0.36 m, 8 kg rover at 0.6–1.2 m/s; instructors should scale distance/speed tolerances proportionally for micro-chassis or heavier builds.',
  'Pinned Toolchain & Python Isolation: ROS 2 Humble uses Ubuntu 22.04 Python 3.10; Gazebo Fortress uses ign gazebo + ros-humble-ros-gz (NOT Harmonic/Jazzy or classic gazebo_ros_pkgs); Isaac Sim 5.1 + Isaac Lab 2.3 use Python 3.11 (6.x/3.x use Python 3.12). Keep ROS 2 and Isaac Sim Python environments strictly isolated and bridge only through isaacsim.ros2.bridge.',
  'Hardware Safety & Zero Time Estimates: NEVER allow water, oil, or soapy liquids near LiPo batteries, ESP32 pins, or motor drivers—use dry polyethylene/PTFE plastic sheets for low-friction testing. No unverified component prices or schedule estimates are printed so grading focuses solely on reproducible engineering gates.',
];

// ---------------------------------------------------------------------------
// Pure, testable physics, estimation, ML split & RL verification helpers
// ---------------------------------------------------------------------------

/**
 * Computes longitudinal tire slip ratio kappa in [-1, 1] using a safe denominator
 * so low-speed startup (|v_x| ≈ 0) never produces NaN or division by zero.
 */
export function computeLongitudinalSlipRatio(
  wheelRadiusM: number,
  wheelOmegaRadS: number,
  chassisVxMS: number,
  minDenomMS = 0.15
): number {
  const wheelSpeed = wheelRadiusM * wheelOmegaRadS;
  const denom = Math.max(Math.abs(wheelSpeed), Math.abs(chassisVxMS), minDenomMS);
  const raw = (wheelSpeed - chassisVxMS) / denom;
  return Math.max(-1, Math.min(1, raw));
}

/**
 * Estimates effective floor friction coefficient mu from IMU forward acceleration
 * and motor current plateau during wheelspin (kappa > 0.12).
 */
export function estimateFrictionMuFromImuAndCurrent(params: {
  accelXMS2: number;
  wheelOmegaRadS: number;
  chassisVxMS: number;
  wheelRadiusM: number;
  motorCurrentA: number;
  noLoadCurrentA: number;
  nominalTorqueCurrentA: number;
}): { muEstimate: number; isSlipping: boolean; kappa: number } {
  const g = 9.81;
  const kappa = computeLongitudinalSlipRatio(
    params.wheelRadiusM,
    params.wheelOmegaRadS,
    params.chassisVxMS
  );
  const isSlipping = Math.abs(kappa) > 0.15;

  // At traction saturation (wheelspin), actual IMU acceleration |a_x| ≈ mu * g
  // while motor current stays low compared to high-grip commanded torque demand.
  const imuMu = Math.abs(params.accelXMS2) / g;
  const netCurrent = Math.max(0, params.motorCurrentA - params.noLoadCurrentA);
  const currentRatio =
    params.nominalTorqueCurrentA > 0
      ? Math.min(1.0, netCurrent / params.nominalTorqueCurrentA)
      : 0.5;

  const rawMu = isSlipping ? 0.7 * imuMu + 0.3 * currentRatio : Math.max(imuMu, currentRatio);
  const muEstimate = Number(Math.max(0.08, Math.min(1.0, rawMu)).toFixed(3));
  return { muEstimate, isSlipping, kappa };
}

/**
 * Enforces Part 6's strict terrain/layout split rule:
 * train, validation, and test splits must share ZERO terrain patch IDs so the
 * GRU / 1D-CNN cannot cheat by memorizing trajectory autocorrelation.
 */
export function validateTerrainSplit(
  trainTerrains: string[],
  valTerrains: string[],
  testTerrains: string[]
): { valid: boolean; overlapCount: number; overlappingTerrains: string[] } {
  const trainSet = new Set(trainTerrains);
  const valSet = new Set(valTerrains);
  const testSet = new Set(testTerrains);

  const overlaps = new Set<string>();
  for (const id of trainSet) {
    if (valSet.has(id) || testSet.has(id)) overlaps.add(id);
  }
  for (const id of valSet) {
    if (testSet.has(id)) overlaps.add(id);
  }

  const overlappingTerrains = Array.from(overlaps).sort();
  return {
    valid: overlappingTerrains.length === 0,
    overlapCount: overlappingTerrains.length,
    overlappingTerrains,
  };
}

/**
 * Single-step skid-steer slip physics check:
 * On low-friction surfaces (mu), maximum traction force F_max = mu * mass * g
 * caps forward acceleration and causes lateral scrub during tight turns.
 */
export function stepSkidSteerSlipModel(state: {
  x: number;
  y: number;
  yaw: number;
  vx: number;
  omegaCmd: number;
  wheelOmegaL: number;
  wheelOmegaR: number;
  wheelRadiusM: number;
  trackWidthM: number;
  massKg: number;
  mu: number;
  dt: number;
}): {
  x: number;
  y: number;
  yaw: number;
  vx: number;
  kappaAvg: number;
  lateralDriftM: number;
  kinematicX: number;
} {
  const g = 9.81;
  const vWheelTarget = 0.5 * state.wheelRadiusM * (state.wheelOmegaL + state.wheelOmegaR);
  const wKinematic =
    (state.wheelRadiusM * (state.wheelOmegaR - state.wheelOmegaL)) / state.trackWidthM;

  // Skid-steer yaw scrub factor degrades turning efficiency at low mu
  const scrubEfficiency = Math.min(1, Math.max(0.2, state.mu / 0.75));
  const wActual = wKinematic * scrubEfficiency;

  const avgOmega = 0.5 * (state.wheelOmegaL + state.wheelOmegaR);
  const kappaAvg = computeLongitudinalSlipRatio(state.wheelRadiusM, avgOmega, state.vx);

  // Traction force capped by mu * m * g
  const maxAccel = state.mu * g;
  const desiredAccel = (vWheelTarget - state.vx) / Math.max(state.dt, 1e-4);
  const actualAccel = Math.max(-maxAccel, Math.min(maxAccel, desiredAccel));
  const nextVx = state.vx + actualAccel * state.dt;

  // Lateral slip velocity proportional to yaw rate * speed / mu
  const lateralSlipVel = Math.min(
    0.8,
    (Math.abs(wActual) * Math.abs(nextVx)) / Math.max(state.mu * g, 0.5)
  );
  const nextYaw = state.yaw + wActual * state.dt;
  const nextX = state.x + nextVx * Math.cos(nextYaw) * state.dt;
  const nextY = state.y + (nextVx * Math.sin(nextYaw) + lateralSlipVel) * state.dt;
  const kinematicX =
    state.x + vWheelTarget * Math.cos(state.yaw + wKinematic * state.dt) * state.dt;

  return {
    x: nextX,
    y: nextY,
    yaw: nextYaw,
    vx: nextVx,
    kappaAvg,
    lateralDriftM: Math.abs(lateralSlipVel * state.dt),
    kinematicX,
  };
}

/**
 * Evaluates a single Gripmaster RL reward step and flags potential reward hacking
 * (e.g., spinning wheels in place or lingering with positive survival reward).
 */
export function computeRoverRlReward(params: {
  distPrevM: number;
  distNowM: number;
  headingErrRad: number;
  kappaAvg: number;
  actionDeltaNormSq: number;
  energyNorm?: number;
  dt: number;
  reachedGoal: boolean;
  collidedOrTipped: boolean;
  survivalBonus?: number;
}): { reward: number; hackWarning: string | null } {
  const survivalBonus = params.survivalBonus ?? 0;
  const energyNorm = params.energyNorm ?? 0;
  const progress = (params.distPrevM - params.distNowM) / Math.max(params.dt, 1e-4);
  const headingTerm = Math.cos(params.headingErrRad);
  const excessSlip = Math.max(0, Math.abs(params.kappaAvg) - 0.15);
  const slipPenalty = excessSlip * excessSlip;

  let reward =
    2.5 * progress +
    0.25 * headingTerm -
    1.5 * slipPenalty -
    0.05 * energyNorm -
    0.08 * params.actionDeltaNormSq +
    survivalBonus;

  if (params.reachedGoal) reward += 50.0;
  if (params.collidedOrTipped) reward -= 40.0;

  let hackWarning: string | null = null;
  if (survivalBonus > 0) {
    hackWarning = 'Positive survivalBonus encourages lingering instead of reaching the goal.';
  } else if (Math.abs(params.kappaAvg) > 0.5 && params.distNowM >= params.distPrevM) {
    hackWarning = 'High wheel spin without forward progress detected.';
  }

  return { reward, hackWarning };
}

export type GridPoint = [number, number];

/**
 * 4-connected A* minimum-cost terrain path planner.
 * Cell cost encoding: Infinity (or < 0) = obstacle wall, 1 = dry road, > 1 = slippery ice/sand penalty.
 * Guarantees lowest cumulative slip+distance path while avoiding every obstacle.
 */
export function planMinCostSlipPath(
  costGrid: number[][],
  start: GridPoint,
  goal: GridPoint
): { path: GridPoint[]; totalCost: number } | null {
  const rows = costGrid.length;
  const cols = rows > 0 ? costGrid[0].length : 0;
  const isWalkable = (r: number, c: number) =>
    r >= 0 &&
    r < rows &&
    c >= 0 &&
    c < cols &&
    Number.isFinite(costGrid[r][c]) &&
    costGrid[r][c] > 0;

  if (!isWalkable(start[0], start[1]) || !isWalkable(goal[0], goal[1])) {
    return null;
  }

  const key = (r: number, c: number) => `${r},${c}`;
  const heuristic = (r: number, c: number) => Math.abs(r - goal[0]) + Math.abs(c - goal[1]);

  const gScore = new Map<string, number>([[key(start[0], start[1]), 0]]);
  const cameFrom = new Map<string, GridPoint>();
  const open: Array<{ pos: GridPoint; f: number }> = [
    { pos: start, f: heuristic(start[0], start[1]) },
  ];
  const closed = new Set<string>();

  const dirs: GridPoint[] = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
  ];

  while (open.length > 0) {
    open.sort((a, b) => a.f - b.f);
    const current = open.shift()!;
    const [cr, cc] = current.pos;
    const cKey = key(cr, cc);

    if (cr === goal[0] && cc === goal[1]) {
      const path: GridPoint[] = [[cr, cc]];
      let curKey = cKey;
      while (cameFrom.has(curKey)) {
        const prev = cameFrom.get(curKey)!;
        path.unshift(prev);
        curKey = key(prev[0], prev[1]);
      }
      return { path, totalCost: gScore.get(cKey)! };
    }

    if (closed.has(cKey)) continue;
    closed.add(cKey);

    for (const [dr, dc] of dirs) {
      const nr = cr + dr;
      const nc = cc + dc;
      if (!isWalkable(nr, nc)) continue;
      const nKey = key(nr, nc);
      if (closed.has(nKey)) continue;

      const tentativeG = (gScore.get(cKey) ?? Infinity) + costGrid[nr][nc];
      if (tentativeG < (gScore.get(nKey) ?? Infinity)) {
        cameFrom.set(nKey, [cr, cc]);
        gScore.set(nKey, tentativeG);
        open.push({ pos: [nr, nc], f: tentativeG + heuristic(nr, nc) });
      }
    }
  }

  return null;
}

export type SampleMissionPhase =
  | 'PLAN_MIN_PATH'
  | 'AVOID_AND_APPROACH'
  | 'RETRIEVE_SAMPLE'
  | 'RETURN_BASE'
  | 'MISSION_COMPLETE'
  | 'ESTOP_HALT';

/**
 * Deterministic finite-state transition for the sample retrieval + obstacle avoidance mission.
 */
export function advanceSampleMission(input: {
  phase: SampleMissionPhase;
  estopActive: boolean;
  pathReady: boolean;
  distToSampleM: number;
  distToBaseM: number;
  speedMS: number;
  minLidarClearanceM: number;
  sampleCollected: boolean;
}): { nextPhase: SampleMissionPhase; sampleCollected: boolean; avoidanceOverride: boolean } {
  if (input.estopActive) {
    return {
      nextPhase: 'ESTOP_HALT',
      sampleCollected: input.sampleCollected,
      avoidanceOverride: false,
    };
  }

  const avoidanceOverride = input.minLidarClearanceM < 0.45;

  if (input.phase === 'PLAN_MIN_PATH') {
    return {
      nextPhase: input.pathReady ? 'AVOID_AND_APPROACH' : 'PLAN_MIN_PATH',
      sampleCollected: false,
      avoidanceOverride,
    };
  }

  if (input.phase === 'AVOID_AND_APPROACH') {
    if (input.distToSampleM <= 0.30 && input.speedMS <= 0.08) {
      return {
        nextPhase: 'RETRIEVE_SAMPLE',
        sampleCollected: false,
        avoidanceOverride,
      };
    }
    return { nextPhase: 'AVOID_AND_APPROACH', sampleCollected: false, avoidanceOverride };
  }

  if (input.phase === 'RETRIEVE_SAMPLE') {
    return {
      nextPhase: 'RETURN_BASE',
      sampleCollected: true,
      avoidanceOverride,
    };
  }

  if (input.phase === 'RETURN_BASE') {
    if (input.sampleCollected && input.distToBaseM <= 0.35 && input.speedMS <= 0.10) {
      return {
        nextPhase: 'MISSION_COMPLETE',
        sampleCollected: true,
        avoidanceOverride: false,
      };
    }
    return { nextPhase: 'RETURN_BASE', sampleCollected: true, avoidanceOverride };
  }

  return {
    nextPhase: input.phase,
    sampleCollected: input.sampleCollected,
    avoidanceOverride: false,
  };
}
