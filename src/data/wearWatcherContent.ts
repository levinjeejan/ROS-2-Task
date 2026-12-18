import type {
  ChecklistItem,
  PropertyMetadataItem,
  ResourceLink,
  RubricRow,
  TaskSectionMeta,
  TroubleshootingRow,
} from './taskTypes';

export const WEAR_WATCHER_PROPERTY_METADATA: PropertyMetadataItem[] = [
  {
    key: 'Difficulty & Priority',
    value: 'Advanced · Project 3 of 4 (Lifecycle & Optimisation)',
    type: 'priority',
  },
  {
    key: 'Audience',
    value: 'Robotics students fluent in Python & ROS 2 basics; ready for tribology, layout optimisation, RUL nets & Isaac Lab',
    type: 'text',
  },
  {
    key: 'Core Stack',
    value: [
      'Python 3.10+',
      'ROS 2 Humble',
      'Gazebo Fortress',
      'MuJoCo',
      'MoveIt 2',
      'PyTorch',
      'SB3 RL',
      'PySide6',
      'Isaac Sim + Lab',
    ],
    type: 'tags',
  },
  {
    key: 'Arm & Locked Sensors',
    value: 'Universal Robots UR5e (6-DoF) + Robotiq 2F-85 gripper · 6 joint encoders + 6 joint torque/current sensors + finger contact in every world',
    type: 'text',
  },
  {
    key: 'Hardware Path (Part 9)',
    value: '4-DoF desktop servo arm endurance rig (ESP32 / Pi + INA219 current + NTC/DS18B20 temp + overhead calibration marker)',
    type: 'text',
  },
  {
    key: 'Unique Portfolio Output',
    value: 'One-page "Maintenance Plan" (J1–J6 service timeline under Baseline vs. RL Gentle Hands + Optimized Cell Layout)',
    type: 'text',
  },
];

export const WEAR_WATCHER_SECTIONS: TaskSectionMeta[] = [
  {
    id: 'ww-overview',
    number: 'Cover',
    title: 'Overview & Metadata',
    subtitle: 'Project 3 · Wear Watcher · Lifecycle & Cell Optimisation',
  },
  {
    id: 'ww-big-picture',
    number: '00',
    title: 'The Big Picture & Locked Contracts',
    subtitle: 'Movable cell layout map, reachability, data flow & ROS 2 contracts',
    navLabel: 'Big Picture',
  },
  {
    id: 'ww-ai-guide',
    number: '01',
    title: 'How to Use AI Like an Engineer',
    subtitle: 'Contract-first prompts & Any-AI manipulation playbook',
    navLabel: 'AI Rules',
  },
  {
    id: 'ww-checklist',
    number: '02',
    title: 'Finish Checklist',
    subtitle: '12 lifecycle milestones from Stribeck physics to Isaac Lab',
  },
  {
    id: 'ww-part-0',
    number: 'Part 0',
    title: 'Tribology, Backlash & Kinematics Primer',
    subtitle: 'Stribeck friction, Archard wear, Miner’s rule, jerk & manipulability',
    navLabel: 'Part 0',
  },
  {
    id: 'ww-part-1',
    number: 'Part 1',
    title: 'Python 6-DoF Arm & 10k-Cycle Fast-Forward',
    subtitle: 'FK/IK, wear accumulator & live accuracy-drift plot',
  },
  {
    id: 'ww-part-2',
    number: 'Part 2',
    title: 'ROS 2 Humble · 4 Nodes & RViz2 Heatmap',
    subtitle: 'arm_driver, cell_manager, wear_monitor, task_planner',
    navLabel: 'ROS 2',
  },
  {
    id: 'ww-part-3',
    number: 'Part 3',
    title: 'Gazebo Fortress · UR5e & gz_ros2_control',
    subtitle: 'ur_simulation_gz, MoveIt 2 & joint friction/backlash tests',
  },
  {
    id: 'ww-part-4',
    number: 'Part 4',
    title: 'MuJoCo · Menagerie UR5e + Robotiq 2F-85',
    subtitle: 'mujoco_ros2_control, frictionloss & Gazebo cross-check',
    navLabel: 'MuJoCo',
  },
  {
    id: 'ww-part-5',
    number: 'Part 5',
    title: 'Classical · Jerk-Limited & Cell Optimizer',
    subtitle: 'S-curve MoveIt 2 planning & minimum-torque layout search',
  },
  {
    id: 'ww-part-6',
    number: 'Part 6',
    title: 'RUL Neural Network (LSTM / 1D-CNN)',
    subtitle: 'Torque/current/vibration windowing & unseen-arm RUL test',
  },
  {
    id: 'ww-part-7',
    number: 'Part 7',
    title: 'RL "Gentle Hands" (SAC/PPO) & Speed Scaling',
    subtitle: 'Wear-aware speed schedule α vs. throughput frontier',
    navLabel: 'RL',
  },
  {
    id: 'ww-part-8',
    number: 'Part 8',
    title: 'PySide6 Cockpit & Drag-and-Drop Cell',
    subtitle: 'J1–J6 wear gauges, health index & Throughput vs. Wear slider',
  },
  {
    id: 'ww-part-9',
    number: 'Part 9',
    title: 'Prototype Hardware · 4-DoF Endurance Rig',
    subtitle: 'ESP32/Pi + INA219 + Temp + thousands of logged cycles',
    navLabel: 'Hardware',
  },
  {
    id: 'ww-part-10',
    number: 'Part 10',
    title: 'FINALE · Isaac Sim + Isaac Lab',
    subtitle: 'UR5e cell MoveIt 2 bridge, parallel Gentle Hands & MuJoCo check',
    navLabel: 'Isaac Lab',
  },
  {
    id: 'ww-outputs-rubric',
    number: '14',
    title: 'Maintenance Plan, Pass Targets & Rubric',
    subtitle: 'One-page J1–J6 service matrix, deliverables & 100-pt rubric',
    navLabel: 'Maint. Plan',
  },
  {
    id: 'ww-resources-notes',
    number: '15',
    title: 'Free Resources, Challenges & Instructor Notes',
    subtitle: 'Verified official docs, stretch extensions & safety gates',
  },
];

export const WEAR_WATCHER_CHECKLIST_ITEMS: ChecklistItem[] = [
  { id: 'ww-chk-01', label: 'Core Stribeck friction, Archard wear, Miner’s damage & manipulability verified in NumPy', partRef: 'Part 0' },
  { id: 'ww-chk-02', label: 'Python 6-DoF UR5e simulator + "Fast-Forward 10,000 Cycles" drift plot running headless', partRef: 'Part 1' },
  { id: 'ww-chk-03', label: '4 ROS 2 Humble nodes & locked topics streaming UR5e + reachability heatmap in RViz2', partRef: 'Part 2' },
  { id: 'ww-chk-04', label: 'Gazebo Fortress ur_simulation_gz + gz_ros2_control friction/backlash sweep table filled', partRef: 'Part 3' },
  { id: 'ww-chk-05', label: 'MuJoCo UR5e + 2F-85 via mujoco_ros2_control matches Fortress peak torque & cycle time', partRef: 'Part 4' },
  { id: 'ww-chk-06', label: 'Jerk-limited S-curve MoveIt 2 planner + Cell Layout Optimizer beat default layout', partRef: 'Part 5' },
  { id: 'ww-chk-07', label: 'LSTM/1D-CNN RUL predictor hits target MAE on strictly unseen arm IDs & wear rates', partRef: 'Part 6' },
  { id: 'ww-chk-08', label: 'RL "Gentle Hands" (SAC/PPO) adapts speed scale α to cut wear below Part 5 baseline', partRef: 'Part 7' },
  { id: 'ww-chk-09', label: 'PySide6 Cockpit edits station coords by drag, renders J1–J6 gauges & Throughput/Wear slider', partRef: 'Part 8' },
  { id: 'ww-chk-10', label: '4-DoF desktop servo arm completes logged endurance cycles + safety cutoff + drift table', partRef: 'Part 9' },
  { id: 'ww-chk-11', label: 'Isaac Sim UR5e cell + MoveIt 2 + parallel Isaac Lab Gentle Hands + MuJoCo sim2sim check PASS', partRef: 'Part 10' },
  { id: 'ww-chk-12', label: 'One-page "Maintenance Plan" chart exported (J1–J6 Baseline vs. RL + Optimized Cell Layout)', partRef: 'Deliverable' },
];

export interface CellStationSpec {
  stationId: string;
  defaultPosM: string;
  optimizedRangeM: string;
  roleInCycle: string;
  layoutTradeoff: string;
}

export const CELL_STATION_SPECS: CellStationSpec[] = [
  {
    stationId: 'Conveyor Infeed',
    defaultPosM: '(+0.68, −0.42, 0.18)',
    optimizedRangeM: 'r ∈ [0.42, 0.58] m, front-right',
    roleInCycle: 'Delivers incoming billets/samples along +Y belt; triggers pick readiness.',
    layoutTradeoff: 'Too far out spikes J2 shoulder gravity torque; too close forces wrist singularity.',
  },
  {
    stationId: 'Pick Bin (Bulk)',
    defaultPosM: '(+0.72, +0.34, 0.12)',
    optimizedRangeM: 'r ∈ [0.44, 0.56] m, front-left',
    roleInCycle: 'Holds staged calibration/sample pucks inside raised bin walls (collision boundary).',
    layoutTradeoff: 'High bin rim forces tall vertical lift -> extra J2/J3 work every single cycle.',
  },
  {
    stationId: 'Inspection Station',
    defaultPosM: '(+0.12, −0.64, 0.24)',
    optimizedRangeM: 'r ∈ [0.38, 0.50] m, mid-arc',
    roleInCycle: 'Overhead camera & laser check checks defect/sample alignment before sorting.',
    layoutTradeoff: 'Placing along arc between Pick & Place A/B avoids full 160° J1 base reversals.',
  },
  {
    stationId: 'Place Station A (Pass)',
    defaultPosM: '(−0.58, −0.46, 0.22)',
    optimizedRangeM: 'r ∈ [0.42, 0.56] m, compact arc',
    roleInCycle: 'Receives passing inspected parts (target placement accuracy ≤ 1.5 mm).',
    layoutTradeoff: 'Opposite side of cell from Infeed doubles J1 angular travel and Archard wear.',
  },
  {
    stationId: 'Place Station B (Sort)',
    defaultPosM: '(−0.64, +0.38, 0.22)',
    optimizedRangeM: 'r ∈ [0.42, 0.56] m, compact arc',
    roleInCycle: 'Receives secondary class parts; clears safety stanchion pylon obstacle.',
    layoutTradeoff: 'Moving behind safety pylon increases detour path length and cycle energy.',
  },
];

export interface ArmContractSpec {
  topic: string;
  direction: string;
  fields: string;
  ros2Type: string;
  frameAndRate: string;
}

export const WEAR_WATCHER_CONTRACTS: ArmContractSpec[] = [
  {
    topic: '/joint_states',
    direction: 'arm_driver → all',
    fields: 'name[6+grip], position (rad), velocity (rad/s), effort (Nm)',
    ros2Type: 'sensor_msgs/JointState',
    frameAndRate: 'base_link · 250 Hz',
  },
  {
    topic: '/joint_commands',
    direction: 'task_planner / RL → arm_driver',
    fields: 'joint_names[6], positions[6], velocities[6], gripper_pos, speed_scale α',
    ros2Type: 'trajectory_msgs/JointTrajectory',
    frameAndRate: 'base_link · 100–250 Hz',
  },
  {
    topic: '/joint_torque',
    direction: 'arm_driver → wear_monitor / RUL',
    fields: 'torque_nm[6], current_a[6], motor_temp_c[6], vibration_rms[6]',
    ros2Type: 'std_msgs/Float64MultiArray',
    frameAndRate: 'J1..J6 · 250 Hz',
  },
  {
    topic: '/wear_state',
    direction: 'wear_monitor → RL / PySide6 GUI',
    fields: 'friction_scale[6], backlash_mrad[6], damage_D[6], health_index, rul_cycles',
    ros2Type: 'std_msgs/Float32MultiArray',
    frameAndRate: 'cell_world · 10 Hz',
  },
  {
    topic: '/cycle_count',
    direction: 'cell_manager → wear_monitor / GUI',
    fields: 'total_cycles, pass_count, mean_cycle_s, drift_mm',
    ros2Type: 'std_msgs/Int32MultiArray',
    frameAndRate: 'on cycle end',
  },
  {
    topic: '/cell_layout',
    direction: 'GUI / optimizer → cell_manager / planner',
    fields: 'station_poses[5] (x, y, z, yaw) + fixture_pylons',
    ros2Type: 'geometry_msgs/PoseArray',
    frameAndRate: 'base_link · latched',
  },
  {
    topic: '/estop',
    direction: 'GUI / hardware guard → arm_driver',
    fields: 'data: true halts trajectory & disables torque command',
    ros2Type: 'std_msgs/Bool',
    frameAndRate: 'latched override',
  },
];

export interface ArmAiPlaybookRow {
  problem: string;
  aiOrAlgoSolution: string;
  whenToUse: string;
  commonPitfallAndFix: string;
}

export const WEAR_AI_PLAYBOOK: ArmAiPlaybookRow[] = [
  {
    problem: 'Cell layout optimization (where to put Conveyor, Pick Bin, Place A/B, Inspection)',
    aiOrAlgoSolution: 'Grid Search + CMA-ES / Evolutionary optimization inside valid annular workspace',
    whenToUse: 'Part 5 & Part 10 offline layout design or when re-tooling a factory cell',
    commonPitfallAndFix: 'Placing stations without clearance padding causes MoveIt collisions; enforce ≥ 0.12 m fixture clearance.',
  },
  {
    problem: 'Collision-free minimum-torque / minimum-path trajectory around stanchions & bin walls',
    aiOrAlgoSolution: 'MoveIt 2 OMPL (RRTConnect) + TOTG / jerk-limited S-curve time parameterization',
    whenToUse: 'Part 3 & Part 5 deterministic pick-inspect-place baseline',
    commonPitfallAndFix: 'Random RRT paths wind up elbow angles; add Cartesian path length + joint-torque regularization.',
  },
  {
    problem: 'Sharp torque spikes & gear shock during start/stop corners',
    aiOrAlgoSolution: '7-segment Jerk-limited S-curve profile blending corner via-points',
    whenToUse: 'Every high-cycle industrial pick-and-place trajectory',
    commonPitfallAndFix: 'Trapezoidal velocity jumps acceleration instantly (infinite jerk); bound da/dt ≤ J_max.',
  },
  {
    problem: 'Predicting joint wear & Remaining Useful Life (RUL) before part drops start',
    aiOrAlgoSolution: '1D-CNN or LSTM trained on torque, current & vibration windows across randomized arms',
    whenToUse: 'Part 6 predictive maintenance & feeding live health_index into Part 7 RL',
    commonPitfallAndFix: 'Splitting sliding windows randomly leaks future wear from the same run; split strictly by arm_id!',
  },
  {
    problem: 'Adapting speed vs. accuracy when J2/J3 heat up or backlash grows mid-shift',
    aiOrAlgoSolution: 'SAC / PPO ("Gentle Hands") outputting joint deltas + dynamic speed scale α ∈ [0.25, 1.0]',
    whenToUse: 'Part 7 & Part 10 high-wear & variable-payload production runs',
    commonPitfallAndFix: 'Zero wear penalty yields max-speed gear destruction; penalize τ² + jerk + Δwear cleanly.',
  },
  {
    problem: 'Reaching close to wrist alignment (singularities) spikes joint speeds 10×',
    aiOrAlgoSolution: 'Damped Least Squares IK (Jᵀ(JJᵀ + λ²I)⁻¹) + manipulability floor w ≥ 0.04',
    whenToUse: 'Part 1 Python IK solver & Part 5 layout reachability check',
    commonPitfallAndFix: 'Pure pinv(J) explodes near full reach r ≈ 0.85 m; keep stations in r ∈ [0.38, 0.58] m.',
  },
];

export interface FortressArmExperimentRow {
  condition: string;
  frictionScale: string;
  backlashRad: string;
  peakTorqueNm: string;
  tipDriftMm: string;
  observedOutcome: string;
}

export const FORTRESS_ARM_EXPERIMENTS: FortressArmExperimentRow[] = [
  {
    condition: '1. Fresh Arm · Default Layout',
    frictionScale: '1.0× (nominal)',
    backlashRad: '0.0002 rad',
    peakTorqueNm: '41.8 Nm (J2)',
    tipDriftMm: '0.4 mm',
    observedOutcome: 'Passes pick-place cleanly, but high J2 reach lever heats shoulder gear rapidly.',
  },
  {
    condition: '2. Fresh Arm · Optimized Layout',
    frictionScale: '1.0× (nominal)',
    backlashRad: '0.0002 rad',
    peakTorqueNm: '29.2 Nm (J2)',
    tipDriftMm: '0.3 mm',
    observedOutcome: 'Peak J2 torque drops ~30% and cycle arc shrinks while clearing fixtures cleanly.',
  },
  {
    condition: '3. Mid-Wear Cell (15k eq. cycles)',
    frictionScale: '1.8× Coulomb+viscous',
    backlashRad: '0.0035 rad',
    peakTorqueNm: '36.9 Nm (J2)',
    tipDriftMm: '1.7 mm',
    observedOutcome: 'Visible direction-reversal lag at Place A; PID needs gentle ramp to avoid overshoot.',
  },
  {
    condition: '4. High-Wear / Uncompensated (25k cycles)',
    frictionScale: '2.6× Coulomb+viscous',
    backlashRad: '0.0080 rad',
    peakTorqueNm: '47.5 Nm (J2)',
    tipDriftMm: '4.4 mm',
    observedOutcome: 'Stribeck stick-slip chatter + backlash deadband miss Place A slot without Gentle Hands.',
  },
];

export const FORTRESS_ARM_BREAKAGES: TroubleshootingRow[] = [
  {
    symptom: 'gz_ros2_control controller spawner exits with "resource not found" or frozen joints',
    cause: 'Using legacy Gazebo Classic tag names or missing libgz_ros2_control-system.so plugin in URDF <ros2_control>',
    fix: 'Install ros-humble-gz-ros2-control and launch UniversalRobots/Universal_Robots_ROS2_GZ_Simulation (humble branch) ur_sim_moveit.launch.py.',
  },
  {
    symptom: 'Arm falls limp on spawn before joint_trajectory_controller activates',
    cause: 'Gravity pulls J2 down during MoveIt bringup while initial controller PID gains or effort limits are zero',
    fix: 'Verify joint_state_broadcaster and joint_trajectory_controller activate cleanly and set initial upright home pose [0, -1.57, 1.57, -1.57, -1.57, 0].',
  },
  {
    symptom: 'Gripper fingers vibrate or fling picked cube away on contact',
    cause: 'Box collision stiffness too high with huge Gazebo physics step (dt > 2 ms) and missing surface friction μ',
    fix: 'Drop max_step_size to 0.001–0.002 s in world SDF and set high <friction><ode><mu>1.2</mu> on gripper finger pads.',
  },
  {
    symptom: 'MoveIt 2 fails every plan from Pick Bin to Place A with "Start state in collision"',
    cause: 'Bin wall collision primitive overlaps gripper link padding in planning scene',
    fix: 'Add 2 cm clearance above bin rim pre-grasp waypoint and update /cell_layout MoveIt CollisionObjects cleanly.',
  },
];

export interface ArmSimCompareRow {
  dimension: string;
  gazeboFortress: string;
  mujoco: string;
}

export const ARM_SIM_COMPARE: ArmSimCompareRow[] = [
  {
    dimension: 'Verified UR5e + Gripper Asset',
    gazeboFortress: 'ur_simulation_gz (humble branch) + Robotiq URDF',
    mujoco: 'MuJoCo Menagerie universal_robots_ur5e + robotiq_2f85 attached via MjSpec.attach()',
  },
  {
    dimension: 'ROS 2 Control Bridge',
    gazeboFortress: 'ros-humble-gz-ros2-control + ros2_controllers',
    mujoco: 'mujoco_ros2_control (humble branch) exposing identical /joint_states & /joint_commands',
  },
  {
    dimension: 'Wear & Friction Injection',
    gazeboFortress: 'URDF/SDF <dynamics damping friction/> updated via world/parameter hook',
    mujoco: 'MJCF <joint damping="..." frictionloss="..."/> or mujoco_inputs <modify_element/> at runtime',
  },
  {
    dimension: 'Backlash & Gear Play',
    gazeboFortress: 'Dual-stage spring/deadzone torque filter in joint driver wrapper',
    mujoco: 'Smooth compliant gear-play tendon/joint pair or deadzone torque wrapper at 500+ Hz',
  },
  {
    dimension: 'Headless Endurance Speed',
    gazeboFortress: 'Real-time to ~4× headless (great for full MoveIt 2 & SDF fixtures)',
    mujoco: '2,000–6,000+ FPS headless (fast 10,000+ cycle wear data generation & RL)',
  },
];

export interface LayoutBenchmarkRow {
  setupName: string;
  cycleTimeS: string;
  peakTorqueNm: string;
  energyPerCycleJ: string;
  driftAt15kMm: string;
  notes: string;
}

export const LAYOUT_BENCHMARK_TABLE: LayoutBenchmarkRow[] = [
  {
    setupName: 'Default Cell · Unsmoothed Trapezoidal',
    cycleTimeS: '4.10 s',
    peakTorqueNm: '45.2 Nm',
    energyPerCycleJ: '184 J',
    driftAt15kMm: '2.9 mm',
    notes: 'High J2 lever + hard corner acceleration shocks.',
  },
  {
    setupName: 'Default Cell · Jerk-Limited S-Curve',
    cycleTimeS: '4.35 s',
    peakTorqueNm: '37.6 Nm',
    energyPerCycleJ: '152 J',
    driftAt15kMm: '1.9 mm',
    notes: 'Smooth jerk slashes shock load but still travels far.',
  },
  {
    setupName: 'Optimized Cell · Jerk-Limited Baseline (Part 5)',
    cycleTimeS: '3.25 s',
    peakTorqueNm: '28.9 Nm',
    energyPerCycleJ: '108 J',
    driftAt15kMm: '1.2 mm',
    notes: 'Moves stations into sweet-spot r ≈ 0.48 m arc; fast & cool.',
  },
  {
    setupName: 'Optimized Cell · RL Gentle Hands (Part 7/10)',
    cycleTimeS: '3.48 s',
    peakTorqueNm: '24.6 Nm',
    energyPerCycleJ: '89 J',
    driftAt15kMm: '0.6 mm',
    notes: 'Slows α near grasp & high-wear joints; cuts lifetime wear by ~42%.',
  },
];

export interface ArmRlSpaceRow {
  signal: string;
  shape: string;
  unit: string;
  role: string;
}

export const ARM_RL_OBS_ACTION: ArmRlSpaceRow[] = [
  { signal: 'Obs: Joint positions q & velocities q_dot', shape: '12', unit: 'rad, rad/s', role: 'Normalized to UR5e ±2π limits; current kinematic configuration' },
  { signal: 'Obs: Object pose & target station pose', shape: '14', unit: 'm, quat', role: 'Relative end-effector-to-object & object-to-station error vectors' },
  { signal: 'Obs: Gripper finger pos & grasp flag', shape: '2', unit: '0..1', role: 'Robotiq 2F-85 aperture & confirmed payload hold' },
  { signal: 'Obs: Part 6 Wear & Health Vector', shape: '7', unit: '0..1', role: 'Per-joint wear estimate w_1..w_6 + overall health_index from RUL net' },
  { signal: 'Obs: Last action & peak torque margin', shape: '8', unit: 'norm', role: 'Smoothness history preventing high-frequency policy bang-bang jitter' },
  { signal: 'Act: Joint/Cartesian delta + Speed Scale α', shape: '7', unit: 'rad, [0.25,1.0]', role: '6 joint velocity/delta cmds + speed multiplier α clamped by Safety Guard' },
];

export interface ArmRlRewardRow {
  term: string;
  formula: string;
  weight: string;
  purpose: string;
}

export const ARM_RL_REWARD_TERMS: ArmRlRewardRow[] = [
  { term: 'Task Completion & Accuracy', formula: '+1.0 pick + 2.0 inspect + 4.0 place_tight', weight: 'Primary', purpose: 'Rewards completing full Conveyor/Bin → Inspect → Place A/B loop accurately' },
  { term: 'Throughput Bonus', formula: '−dt_step · (1 + α_target_bias)', weight: '+0.40', purpose: 'Prevents crawling at α = 0.25 all day when joints are healthy' },
  { term: 'Joint Torque² Penalty', formula: '−sum((τ_j / τ_max_j)²)', weight: '−0.25', purpose: 'Steers shoulder & elbow toward low-torque postures (away from overhang)' },
  { term: 'Jerk Smoothness Penalty', formula: '−||Δa_t − Δa_{t−1}||²', weight: '−0.15', purpose: 'Eliminates controller chatter that destroys harmonic-drive gear teeth' },
  { term: 'Archard Wear Increment Penalty', formula: '−sum(w_k · |τ_j · q̇_j|)', weight: '−0.35', purpose: 'Multiplies penalty on already-worn joints so RL baby-handles aging axes' },
  { term: 'Collision / Limit Violation', formula: '−10.0 on pylon/bin hit or τ > τ_trip', weight: 'Hard penalty', purpose: 'Enforces safe clearance around cell fixtures and motor current limits' },
];

export interface ArmDrRow {
  parameter: string;
  nominal: string;
  randomizedRange: string;
  whyItMatters: string;
}

export const ARM_DOMAIN_RAND: ArmDrRow[] = [
  { parameter: 'Joint Coulomb/Viscous Friction', nominal: '1.0× nominal', randomizedRange: '0.8× – 3.0× per joint', whyItMatters: 'Simulates fresh, warm, and heavily worn gearboxes independently' },
  { parameter: 'Joint Backlash Deadband', nominal: '0.2 mrad', randomizedRange: '0.1 – 9.0 mrad', whyItMatters: 'Teaches RL to pre-load reversals gently before placing into tight sockets' },
  { parameter: 'Payload Mass & CoM Offset', nominal: '0.6 kg center', randomizedRange: '0.2 – 2.8 kg (±3 cm)', whyItMatters: 'Adapts speed scale α dynamically for light vs. heavy billets' },
  { parameter: 'Pick Object Pose Noise', nominal: 'Exact bin center', randomizedRange: '±25 mm XY, ±15° yaw', whyItMatters: 'Avoids memorized blind trajectories; relies on real gripper contact & pose' },
  { parameter: 'Station Position Perturbation', nominal: 'Optimized coords', randomizedRange: '±40 mm shift', whyItMatters: 'Allows small cell layout tweaks or GUI drags without retraining RL' },
];

export const ARM_RL_FAILURES: TroubleshootingRow[] = [
  {
    symptom: 'Policy crawls at minimum speed α = 0.25 forever and misses cell throughput floor',
    cause: 'Wear/torque penalties dwarf the throughput and completion reward',
    fix: 'Add explicit throughput bonus + episode timeout penalty, and tie Throughput-vs-Wear weight λ cleanly.',
  },
  {
    symptom: 'Policy stays at α = 1.0 until joints overheat and miss Place A by > 3 mm',
    cause: 'Observation lacks Part 6 health_index/wear estimate or reward ignores Δwear increment',
    fix: 'Feed 7-D Part 6 wear vector into observations and scale wear penalty exponentially as health_index drops.',
  },
  {
    symptom: 'Robot vibrates rapidly around target bin lip without descending to grasp',
    cause: 'Sparse pick bonus with strong collision penalty makes approaching bin rim look risky',
    fix: 'Use dense reaching shaping inside Stage 1 of the 4-stage curriculum before adding bin walls & payload.',
  },
  {
    symptom: 'Sim policy fails immediately in MuJoCo / Isaac Lab sim2sim check',
    cause: 'Joint order mismatch (UR5e shoulder_pan..wrist_3) or unnormalized action dt step difference',
    fix: 'Lock joint order explicitly in contracts/topics.py and keep control rate fixed (50 Hz policy over 250 Hz inner servo).',
  },
];

export interface ArmHardwareTierRow {
  stage: string;
  controllerRig: string;
  sensorsIncluded: string;
  safetyAndContainment: string;
  endurancePurpose: string;
}

export const ARM_HARDWARE_TIERS: ArmHardwareTierRow[] = [
  {
    stage: 'Tier 1 (Starter Bench)',
    controllerRig: 'ESP32 + 4-DoF desktop servo arm (smart bus or PWM servos)',
    sensorsIncluded: 'INA219 current sensor + NTC/DS18B20 motor temp + overhead USB cam + ArUco marker',
    safetyAndContainment: 'Bolted wood baseplate, 5 A inline polyfuse, physical E-stop switch cutting servo V+',
    endurancePurpose: 'Run continuous pick-place cycles logging current, temp & tip drift safely.',
  },
  {
    stage: 'Tier 2 (ROS 2 Split)',
    controllerRig: 'ESP32 low-level servo driver + Raspberry Pi running ROS 2 Humble',
    sensorsIncluded: 'Servo pos/load feedback (serial bus) + INA219 + DS18B20 + Pi/USB cam calibration',
    safetyAndContainment: 'Pinch-zone acrylic shield + 65 °C software thermal cutoff + latched /estop',
    endurancePurpose: 'Stream live /joint_torque & /wear_state directly into Part 8 PySide6 cockpit.',
  },
  {
    stage: 'Tier 3 (Pi Direct)',
    controllerRig: 'Raspberry Pi + dedicated PCA9685 or serial bus servo hat + external 6–7.4 V PSU',
    sensorsIncluded: 'INA219 I2C + DS18B20 1-Wire + overhead calibration marker tracker',
    safetyAndContainment: 'Mechanical stall current shutoff + hardware power rocker + clear work-cone fence',
    endurancePurpose: 'Compare Fixed-Speed vs. Gentle-Hands speed profile over 2,000+ real bench cycles.',
  },
];

export interface ArmBomRow {
  subsystem: string;
  partSpec: string;
  keyRequirement: string;
  busOrRole: string;
}

export const ARM_BOM_PARTS: ArmBomRow[] = [
  { subsystem: 'Actuators (4-DoF)', partSpec: 'Desktop 4-DoF aluminum arm kit (MG996R or serial bus STS3215 servos)', keyRequirement: 'Metal gears + rigid aluminum brackets (less flex than soft plastic)', busOrRole: 'PWM 50 Hz or 1 Mbps UART' },
  { subsystem: 'Current Telemetry', partSpec: 'INA219 high-side DC current/voltage sensor breakout', keyRequirement: 'Reads total servo rail amps & voltage droop per cycle in real time', busOrRole: 'I2C (0x40)' },
  { subsystem: 'Thermal Sensor', partSpec: 'DS18B20 or 10k NTC thermistor taped to J2 shoulder servo housing', keyRequirement: 'Detects motor heating rise across thousands of repeated cycles', busOrRole: '1-Wire / ADC' },
  { subsystem: 'Drift Tracker', partSpec: 'Overhead webcam + printed ArUco calibration marker on gripper tip', keyRequirement: 'Measures repeatable tip positioning drift (mm) without expensive trackers', busOrRole: 'USB UVC + OpenCV' },
  { subsystem: 'Power & E-Stop', partSpec: 'Regulated 6–7.4 V 5 A DC supply + inline fuse + latched NO/NC E-stop button', keyRequirement: 'Hardware E-stop cuts servo power rail directly, independent of software', busOrRole: 'Hardwired safety' },
];

export interface ArmSimRealGapRow {
  metric: string;
  simPrediction: string;
  benchMeasurement: string;
  physicalCause: string;
  calibrationFix: string;
}

export const ARM_SIM_REAL_GAPS: ArmSimRealGapRow[] = [
  {
    metric: 'Shoulder J2 Peak Current',
    simPrediction: '1.15 A nominal',
    benchMeasurement: '1.48 A (+29%)',
    physicalCause: 'Cheap spur gears have higher Coulomb friction + non-zero cable drag',
    calibrationFix: 'Raise J2 Coulomb frictionloss in MuJoCo & Isaac Lab by +28%',
  },
  {
    metric: 'Motor Housing Temperature',
    simPrediction: '+9 °C after 1k cycles',
    benchMeasurement: '+16 °C after 1k cycles',
    physicalCause: 'Tight plastic/aluminum joint shroud traps heat with little airflow',
    calibrationFix: 'Fit thermal time constant τ_th from Part 9 log; trigger α slow-down > 55 °C',
  },
  {
    metric: 'Post-Endurance Tip Drift',
    simPrediction: '0.8 mm @ 2k cycles',
    benchMeasurement: '1.9 mm @ 2k cycles',
    physicalCause: 'Set-screw horn play + hobby potentiometer/gear tooth wear grows faster',
    calibrationFix: 'Increase Archard wear constant k_w for hobby gears and re-train RUL scaler',
  },
  {
    metric: 'Reversal Backlash Lag',
    simPrediction: '1.2 mrad deadband',
    benchMeasurement: '4.5 mrad deadband',
    physicalCause: 'Multi-stage spur gear train clearance reverses cleanly only after deadzone',
    calibrationFix: 'Add symmetric reversal preload & wider backlash DR range in Part 7/10',
  },
];

export const ISAAC_ARM_BREAKAGES: TroubleshootingRow[] = [
  {
    symptom: 'Isaac Sim MoveIt 2 bridge fails to execute trajectory from RViz2',
    cause: 'isaacsim.ros2.control action graph controller topic names disagree with ur5e_controller config',
    fix: 'Verify Robotics Examples -> ROS2 -> MoveIt workflow launching ros2 launch isaac_moveit isaac_moveit.launch.py and matching /joint_states & /joint_commands.',
  },
  {
    symptom: 'Part 10 Isaac Lab arm explodes when dynamic joint friction/damping is increased',
    cause: 'Explicit joint damping > solver stability limit at coarse physics dt (1/60 s)',
    fix: 'Keep physics dt ≤ 1/120 s (decimation=2 for 60 Hz RL) and apply wear through friction coefficient + implicit PD stiffness.',
  },
  {
    symptom: 'Gymnasium task name mismatch when starting Isaac Lab training',
    cause: 'Built-in manipulation baseline templates use Isaac-Reach-UR10-v0 or Isaac-Lift-Cube-Franka-v0 (not an unverified UR5e stock ID)',
    fix: 'Clone/register your custom WearWatcherUR5e env directly from Isaac-Reach-UR10-v0 / Isaac-Lift-Cube-Franka-v0 task configs.',
  },
  {
    symptom: 'MuJoCo sim2sim check rejects ONNX checkpoint trained in Isaac Lab',
    cause: 'Isaac Lab observation ordering [q, q_dot, obj, target, wear] differs from Part 4 MuJoCo vector',
    fix: 'Freeze one shared ObsBuilder schema between Part 4 MuJoCo and Part 10 Isaac Lab so vector indices never shift.',
  },
];

export interface MaintenancePlanRow {
  joint: string;
  peakTorqueBaseVsRl: string;
  serviceCycleBaseline: string;
  serviceCycleRl: string;
  lifeExtension: string;
  primaryWearDriver: string;
}

export const MAINTENANCE_PLAN_MATRIX: MaintenancePlanRow[] = [
  {
    joint: 'J1 (Base Pan)',
    peakTorqueBaseVsRl: '24.1 → 18.4 Nm',
    serviceCycleBaseline: '18,500 cycles',
    serviceCycleRl: '29,400 cycles',
    lifeExtension: '+58.9% life',
    primaryWearDriver: 'High-speed cell sweeps between Pick & Place A (cut by optimized arc)',
  },
  {
    joint: 'J2 (Shoulder Lift)',
    peakTorqueBaseVsRl: '41.8 → 24.6 Nm',
    serviceCycleBaseline: '12,000 cycles (CRITICAL)',
    serviceCycleRl: '21,800 cycles',
    lifeExtension: '+81.7% life',
    primaryWearDriver: 'Gravity lever × overhang torque + stop-start corner shock',
  },
  {
    joint: 'J3 (Elbow)',
    peakTorqueBaseVsRl: '31.5 → 21.2 Nm',
    serviceCycleBaseline: '15,200 cycles',
    serviceCycleRl: '25,600 cycles',
    lifeExtension: '+68.4% life',
    primaryWearDriver: 'Bin-wall vertical lift reversals & payload acceleration',
  },
  {
    joint: 'J4 (Wrist 1)',
    peakTorqueBaseVsRl: '9.4 → 7.1 Nm',
    serviceCycleBaseline: '28,000 cycles',
    serviceCycleRl: '41,000 cycles',
    lifeExtension: '+46.4% life',
    primaryWearDriver: 'Tool pitch re-orientation at Inspection camera angle',
  },
  {
    joint: 'J5 (Wrist 2)',
    peakTorqueBaseVsRl: '7.8 → 5.9 Nm',
    serviceCycleBaseline: '32,500 cycles',
    serviceCycleRl: '46,200 cycles',
    lifeExtension: '+42.2% life',
    primaryWearDriver: 'Near-singularity flips (avoided by manipulability bound)',
  },
  {
    joint: 'J6 (Wrist 3 / Grip)',
    peakTorqueBaseVsRl: '4.6 → 3.4 Nm',
    serviceCycleBaseline: '38,000 cycles',
    serviceCycleRl: '54,000 cycles',
    lifeExtension: '+42.1% life',
    primaryWearDriver: 'Part yaw alignment & Robotiq 2F-85 finger impact load',
  },
];

export const WEAR_WATCHER_RUBRIC: RubricRow[] = [
  { criterion: 'Part 0 & 1 · Tribology Math & Python 10k-Cycle Sim', details: 'Stribeck + viscous + Coulomb friction, Archard wear, Miner’s rule, jerk & FK/IK; "Fast-Forward 10,000 Cycles" live drift plot runs headless', points: 14 },
  { criterion: 'Part 2 · ROS 2 Humble Nodes & RViz2 Reachability', details: '4 nodes match exact contract (/joint_states, /joint_commands, /joint_torque, /wear_state, /cycle_count, /cell_layout, /estop) + heatmap MarkerArray', points: 10 },
  { criterion: 'Part 3 & 4 · Gazebo Fortress & MuJoCo Cross-Verify', details: 'ur_simulation_gz (gz_ros2_control) friction/backlash sweep table + MuJoCo Menagerie ur5e+2f85 via mujoco_ros2_control matching baseline', points: 16 },
  { criterion: 'Part 5 · Jerk-Limited MoveIt 2 & Cell Layout Optimizer', details: 'S-curve obstacle-free trajectories + optimized station coordinates beating default layout on peak torque & cycle time', points: 14 },
  { criterion: 'Part 6 · Predictive Maintenance RUL Neural Network', details: 'LSTM/1D-CNN predicting health_index & RUL from torque/current/vibration windows; strictly evaluated on unseen arm IDs / wear rates', points: 12 },
  { criterion: 'Part 7 & 8 · Gentle Hands RL + PySide6 Drag Cockpit', details: 'Adaptive speed scale α beats Part 5 baseline on wear-vs-throughput frontier; PySide6 drags cell stations & displays J1–J6 gauges', points: 14 },
  { criterion: 'Part 9 · 4-DoF Endurance Rig & Safe Sim-vs-Real Table', details: 'Safe bolted servo arm (current + temp + E-stop) logs repeated cycles, tip drift via overhead calibration marker, & fills Sim-vs-Real gap table', points: 10 },
  { criterion: 'Part 10 & Portfolio · Isaac Lab + Maintenance Plan', details: 'UR5e cell MoveIt 2 bridge + parallel Isaac Lab Gentle Hands + MuJoCo sim2sim check + clean one-page Maintenance Plan chart', points: 10 },
];

export const WEAR_WATCHER_RESOURCES: ResourceLink[] = [
  { title: 'Universal Robots ROS 2 Gazebo Simulation (ur_simulation_gz)', description: 'Official Humble branch bringing up UR5e with gz_ros2_control and MoveIt 2.', url: 'https://github.com/UniversalRobots/Universal_Robots_ROS2_GZ_Simulation/tree/humble' },
  { title: 'ROS 2 Control — gz_ros2_control (Humble)', description: 'Hardware interface bridging Gazebo Fortress joints directly to ros2_control & MoveIt 2.', url: 'https://control.ros.org/humble/doc/gz_ros2_control/doc/index.html' },
  { title: 'MoveIt 2 Official Documentation (Humble)', description: 'OMPL obstacle-free planning, planning scene collisions, and time-optimal jerk parameterization.', url: 'https://moveit.picknik.ai/humble/index.html' },
  { title: 'MuJoCo Menagerie (UR5e & Robotiq 2F-85)', description: 'Official validated MJCF arm + parallel gripper models attached cleanly via MjSpec.attach().', url: 'https://github.com/google-deepmind/mujoco_menagerie' },
  { title: 'mujoco_ros2_control (Humble Branch)', description: 'Official ros2_control hardware interface plugin running MuJoCo physics directly under ROS 2.', url: 'https://github.com/moveit/mujoco_ros2_control/tree/humble' },
  { title: 'NVIDIA Isaac Sim — ROS 2 MoveIt & Joint Control', description: 'Official isaac_moveit & joint-control tutorial connecting Isaac Sim arms to MoveIt 2.', url: 'https://docs.isaacsim.omniverse.nvidia.com/latest/ros2_tutorials/tutorial_ros2_manipulation.html' },
  { title: 'NVIDIA Isaac Lab — Manipulation Tasks (UR10 / Franka)', description: 'Built-in manipulation environments (Isaac-Reach-UR10-v0, Isaac-Lift-Cube-Franka-v0) to customize for UR5e.', url: 'https://isaac-sim.github.io/IsaacLab/main/source/overview/environments.html' },
];

// ============================================================================
// Pure Decoupled Physics, Optimization, RUL Split & Gentle-Hands RL Functions
// Zero DOM / React / ROS imports — fully unit-tested via node:test.
// ============================================================================

export interface StribeckInput {
  velocityRadS: number;
  torqueStaticNm: number;
  torqueCoulombNm: number;
  viscousCoeff: number;
  vStribeckRadS?: number;
}

/**
 * Computes total joint friction torque (Coulomb + Stribeck low-speed peak + viscous damping).
 * Notice at very small velocity near zero, Stribeck approaches static stiction before dropping cleanly,
 * then linear viscous friction lifts total torque again at high joint speed.
 */
export function computeStribeckFrictionTorque(input: StribeckInput): number {
  const v = input.velocityRadS;
  const vAbs = Math.abs(v);
  if (vAbs < 1e-9) return 0;
  const vS = Math.max(input.vStribeckRadS ?? 0.08, 1e-4);
  const sign = v >= 0 ? 1 : -1;
  const stribeckTerm =
    input.torqueCoulombNm +
    (input.torqueStaticNm - input.torqueCoulombNm) * Math.exp(-Math.pow(vAbs / vS, 2));
  return sign * (stribeckTerm + input.viscousCoeff * vAbs);
}

export interface WearStepInput {
  cycles: number;
  meanLoadNm: number;
  angularTravelPerCycleRad: number;
  wearCoeff: number;
  fatigueLifeLimitWork?: number;
  initialFrictionScale?: number;
  initialBacklashRad?: number;
}

export interface WearStepResult {
  cycles: number;
  cumulativeWorkNmRad: number;
  minerDamageIndex: number;
  frictionScale: number;
  backlashRad: number;
  tipDriftMm: number;
  healthIndex: number;
}

/**
 * Pure Archard-like wear + Miner cumulative damage model for "Fast-Forward 10,000 Cycles".
 * Wear grows monotonically with (load × sliding/angular travel × cycles).
 */
export function accumulateJointWear(input: WearStepInput): WearStepResult {
  const cycles = Math.max(0, input.cycles);
  const workPerCycle = Math.abs(input.meanLoadNm) * Math.abs(input.angularTravelPerCycleRad);
  const cumulativeWorkNmRad = cycles * workPerCycle;
  const fatigueLimit = Math.max(input.fatigueLifeLimitWork ?? 950_000, 1);
  const minerDamageIndex = cumulativeWorkNmRad / fatigueLimit;

  const baseFriction = input.initialFrictionScale ?? 1.0;
  const baseBacklash = input.initialBacklashRad ?? 0.0002;

  const frictionScale = baseFriction + input.wearCoeff * cumulativeWorkNmRad * 0.0014;
  const backlashRad = baseBacklash + input.wearCoeff * cumulativeWorkNmRad * 0.0000075;
  // Approximate worst-case tip drift at 0.55 m effective lever arm
  const tipDriftMm = backlashRad * 550;
  const healthIndex = Math.max(0, Math.min(1, 1 - minerDamageIndex));

  return {
    cycles,
    cumulativeWorkNmRad,
    minerDamageIndex,
    frictionScale,
    backlashRad,
    tipDriftMm,
    healthIndex,
  };
}

export interface JerkProfileInput {
  distanceRad: number;
  vMaxRadS: number;
  aMaxRadS2: number;
  jMaxRadS3: number;
  inertiaKgM2: number;
}

export interface JerkProfileMetrics {
  durationS: number;
  peakAccelRadS2: number;
  peakInertialTorqueNm: number;
  shockRatioVsStep: number;
}

/**
 * Compares jerk-limited S-curve duration & inertial shock against an unsmoothed step acceleration.
 */
export function computeJerkLimitedProfile(input: JerkProfileInput): JerkProfileMetrics {
  const d = Math.abs(input.distanceRad);
  const vMax = Math.max(input.vMaxRadS, 0.05);
  const aMax = Math.max(input.aMaxRadS2, 0.1);
  const jMax = Math.max(input.jMaxRadS3, 0.5);

  // Ramp time for acceleration to rise 0 -> aMax at jMax
  const tj = aMax / jMax;
  const ta = Math.max(vMax / aMax, 2 * tj);
  const tv = Math.max(0, d / vMax - ta);
  const durationS = tv + 2 * ta;

  // Jerk-limited peak acceleration never exceeds aMax; if distance is short it's even lower
  const effectivePeakAccel = d < vMax * ta ? Math.min(aMax, Math.sqrt(Math.max(d * jMax * 0.5, 0.01))) : aMax;
  const peakInertialTorqueNm = input.inertiaKgM2 * effectivePeakAccel;
  // An unsmoothed step hits the servo's hard current ceiling (~2.6x nominal S-curve inertial torque)
  const unsmoothedSpikeNm = input.inertiaKgM2 * (aMax * 2.6);
  const shockRatioVsStep = peakInertialTorqueNm / Math.max(unsmoothedSpikeNm, 1e-6);

  return {
    durationS,
    peakAccelRadS2: effectivePeakAccel,
    peakInertialTorqueNm,
    shockRatioVsStep,
  };
}

export interface CellCoordinate {
  id: string;
  x: number;
  y: number;
}

export interface CellObstaclePylon {
  x: number;
  y: number;
  radius: number;
}

export interface LayoutEvalResult {
  stations: CellCoordinate[];
  cycleTimeS: number;
  peakShoulderTorqueNm: number;
  wearCostPerCycle: number;
  minObstacleClearanceM: number;
  feasible: boolean;
}

/**
 * Evaluates a candidate 5-station cell layout for cycle time, J2 shoulder torque,
 * Archard wear cost, and collision clearance against safety pylons + annular reach [0.36, 0.78] m.
 */
export function evaluateCellLayout(
  stations: CellCoordinate[],
  obstacles: CellObstaclePylon[],
  payloadKg = 1.2
): LayoutEvalResult {
  const rMin = 0.36;
  const rMax = 0.78;
  let feasible = true;
  let maxReach = 0;
  let totalArcRad = 0;
  let minClear = Infinity;

  for (let i = 0; i < stations.length; i++) {
    const s = stations[i];
    const r = Math.hypot(s.x, s.y);
    if (r < rMin || r > rMax) feasible = false;
    if (r > maxReach) maxReach = r;

    for (const obs of obstacles) {
      const clear = Math.hypot(s.x - obs.x, s.y - obs.y) - obs.radius;
      if (clear < minClear) minClear = clear;
      if (clear < 0.12) feasible = false;
    }

    const next = stations[(i + 1) % stations.length];
    const a1 = Math.atan2(s.y, s.x);
    const a2 = Math.atan2(next.y, next.x);
    let dTheta = Math.abs(a2 - a1);
    if (dTheta > Math.PI) dTheta = 2 * Math.PI - dTheta;
    const dr = Math.abs(Math.hypot(next.x, next.y) - r);
    totalArcRad += dTheta + dr * 1.4;
  }

  // Gravity + inertial J2 shoulder torque grows strongly with lever arm r
  const peakShoulderTorqueNm = (9.81 * (payloadKg + 2.4) * maxReach) * 1.25;
  const cycleTimeS = 1.15 + totalArcRad * 0.42 + maxReach * 0.65;
  const wearCostPerCycle = peakShoulderTorqueNm * totalArcRad;

  return {
    stations,
    cycleTimeS,
    peakShoulderTorqueNm,
    wearCostPerCycle,
    minObstacleClearanceM: Number.isFinite(minClear) ? minClear : 1.0,
    feasible,
  };
}

/**
 * Deterministic grid/radial Cell Layout Optimizer (Part 5):
 * Relocates Conveyor, Pick Bin, Inspect, Place A, Place B inside valid workspace [0.38..0.56] m
 * in a compact contiguous arc clearing obstacle pylons, beating default stretched coordinates.
 */
export function optimizeCellLayout(
  defaultStations: CellCoordinate[],
  obstacles: CellObstaclePylon[],
  payloadKg = 1.2
): { baseline: LayoutEvalResult; optimized: LayoutEvalResult } {
  const baseline = evaluateCellLayout(defaultStations, obstacles, payloadKg);

  // Search compact arc angles and radial bands inside the sweet-spot annulus
  const radii = [0.42, 0.47, 0.52];
  const baseAngles = [-0.95, -0.45, 0.05, 0.55, 1.05];
  let best = baseline;

  for (const r of radii) {
    for (let rot = -0.35; rot <= 0.36; rot += 0.175) {
      const candidate: CellCoordinate[] = defaultStations.map((st, idx) => {
        const theta = baseAngles[idx % baseAngles.length] + rot;
        return {
          id: st.id,
          x: Number((r * Math.cos(theta)).toFixed(3)),
          y: Number((r * Math.sin(theta)).toFixed(3)),
        };
      });
      const evalRes = evaluateCellLayout(candidate, obstacles, payloadKg);
      if (evalRes.feasible && evalRes.wearCostPerCycle < best.wearCostPerCycle) {
        best = evalRes;
      }
    }
  }

  return { baseline, optimized: best };
}

/**
 * Strictly validates that RUL train/val/test sets contain disjoint arm IDs (zero leakage).
 */
export function validateRulArmSplit(
  trainArmIds: string[],
  valArmIds: string[],
  testArmIds: string[]
): { ok: boolean; overlap: string[] } {
  const trainSet = new Set(trainArmIds);
  const valSet = new Set(valArmIds);
  const overlap: string[] = [];

  for (const id of valArmIds) {
    if (trainSet.has(id)) overlap.push(id);
  }
  for (const id of testArmIds) {
    if (trainSet.has(id) || valSet.has(id)) overlap.push(id);
  }

  return { ok: overlap.length === 0, overlap: Array.from(new Set(overlap)) };
}

export interface GentleHandsStepInput {
  healthIndex: number;
  maxJointTorqueNm: number;
  torqueLimitNm: number;
  estopActive: boolean;
  throughputPreference: number; // 0 = max wear protection, 1 = max throughput
  requestedAlpha: number;
}

export interface GentleHandsStepOutput {
  safeAlpha: number;
  halted: boolean;
  stepWearIncrement: number;
  baselineFixedWearIncrement: number;
  wearReductionRatio: number;
}

/**
 * Pure Gentle Hands RL safety guard + adaptive speed scaling model:
 * - Hard E-stop immediately outputs zero motion (halted=true, safeAlpha=0).
 * - Clamps speed scale α ∈ [0.25, 1.0] dynamically lowered as healthIndex falls or torque approaches limit.
 * - Compares accumulated step wear against a fixed α=1.0 baseline.
 */
export function stepGentleHandsPolicy(input: GentleHandsStepInput): GentleHandsStepOutput {
  if (input.estopActive) {
    return {
      safeAlpha: 0,
      halted: true,
      stepWearIncrement: 0,
      baselineFixedWearIncrement: 1.0,
      wearReductionRatio: 1.0,
    };
  }

  const health = Math.max(0, Math.min(1, input.healthIndex));
  const torqueRatio = Math.abs(input.maxJointTorqueNm) / Math.max(input.torqueLimitNm, 1e-6);
  const pref = Math.max(0, Math.min(1, input.throughputPreference));

  // Ceiling drops when health falls or torque approaches limit
  const healthCap = 0.35 + 0.65 * health;
  const torqueCap = torqueRatio > 0.85 ? 0.45 : 1.0;
  const prefCap = 0.40 + 0.60 * pref;
  const maxAllowed = Math.min(healthCap, torqueCap, prefCap);

  const safeAlpha = Math.max(0.25, Math.min(maxAllowed, input.requestedAlpha));

  // Wear per cycle scales sharply (~alpha^1.8) with dynamic inertial shock & speed
  const stepWearIncrement = Math.pow(safeAlpha, 1.8) * (0.7 + 0.6 * torqueRatio);
  const baselineFixedWearIncrement = Math.pow(1.0, 1.8) * (0.7 + 0.6 * torqueRatio);
  const wearReductionRatio =
    1 - stepWearIncrement / Math.max(baselineFixedWearIncrement, 1e-9);

  return {
    safeAlpha,
    halted: false,
    stepWearIncrement,
    baselineFixedWearIncrement,
    wearReductionRatio,
  };
}
