import type {
  ChecklistItem,
  PropertyMetadataItem,
  ResourceLink,
  RubricRow,
  TaskSectionMeta,
  TroubleshootingRow,
} from './taskTypes';

export const NEVER_FALL_PROPERTY_METADATA: PropertyMetadataItem[] = [
  {
    key: 'Difficulty & Priority',
    value: 'Advanced · Project 4 of 4 (Stability & Learning Finale)',
    type: 'priority',
  },
  {
    key: 'Audience',
    value: 'Robotics students fluent in Python & ROS 2 basics; ready for LIPM balance, MuJoCo contacts, fall prediction & Isaac Lab RL',
    type: 'text',
  },
  {
    key: 'Core Stack',
    value: [
      'Python 3.10+',
      'ROS 2 Humble',
      'Gazebo Fortress',
      'MuJoCo',
      'PyTorch',
      'SB3 / rsl_rl',
      'PySide6',
      'Isaac Sim + Lab',
    ],
    type: 'tags',
  },
  {
    key: 'Humanoid & Locked Sensors',
    value: 'Unitree G1 (29-DoF std / 23-DoF variant, BSD-3-Clause; H1 19-DoF alt) · ≥12 leg joints + torso · IMU + joint encoders + foot contact/force sensors',
    type: 'text',
  },
  {
    key: 'Hardware Ladder (Part 9)',
    value: 'Rung 1: ESP32 CoM Trainer → Rung 2: Load-Cell Ankle Stand → Rung 3: 12–17 Servo Mini Humanoid on Overhead Safety Harness',
    type: 'text',
  },
  {
    key: 'Unique Portfolio Output',
    value: '"Push Test Video + Survival Chart" (max push force N survived vs. 8 compass directions: Baseline LIPM vs. RL Acrobat)',
    type: 'text',
  },
];

export const NEVER_FALL_SECTIONS: TaskSectionMeta[] = [
  {
    id: 'nf-overview',
    number: 'Cover',
    title: 'Overview & Metadata',
    subtitle: 'Project 4 · Never Fall · Stability & Learning',
  },
  {
    id: 'nf-big-picture',
    number: '00',
    title: 'The Big Picture & Locked Contracts',
    subtitle: 'Support polygon, flat→slope→rough terrain, push tool & ROS 2 contract',
    navLabel: 'Big Picture',
  },
  {
    id: 'nf-ai-guide',
    number: '01',
    title: 'How to Use AI Like an Engineer',
    subtitle: 'Contract-first prompts & Any-AI balance/path playbook',
    navLabel: 'AI Rules',
  },
  {
    id: 'nf-checklist',
    number: '02',
    title: 'Finish Checklist',
    subtitle: '12 stability milestones from broom-stick math to Isaac Lab',
  },
  {
    id: 'nf-part-0',
    number: 'Part 0',
    title: 'Balance Physics Primer (CoM, ZMP & LIPM)',
    subtitle: 'Support polygon, capture point, ankle/hip/step strategies & foot slip',
    navLabel: 'Part 0',
  },
  {
    id: 'nf-part-1',
    number: 'Part 1',
    title: 'Python 2D Inverted-Pendulum Sim',
    subtitle: 'Push it, watch it fall, add ankle PD & live CoM/ZMP plot',
  },
  {
    id: 'nf-part-2',
    number: 'Part 2',
    title: 'ROS 2 Humble · 5 Nodes & RViz2 Polygon',
    subtitle: 'state, com_zmp_estimator, balance_controller, push_node, fall_monitor',
    navLabel: 'ROS 2',
  },
  {
    id: 'nf-part-3',
    number: 'Part 3',
    title: 'Gazebo Fortress · Static Balance & Lean Table',
    subtitle: 'ros2_control standing, weight shift & honest Gazebo limits',
  },
  {
    id: 'nf-part-4',
    number: 'Part 4',
    title: 'MuJoCo · Unitree G1 & mujoco_ros2_control',
    subtitle: 'Contact dynamics, random pushes & Gazebo vs. MuJoCo parity',
    navLabel: 'MuJoCo',
  },
  {
    id: 'nf-part-5',
    number: 'Part 5',
    title: 'Classical · LIPM, Capture Point & Walking',
    subtitle: 'Ankle/hip/step switching, footstep planner & sample retrieval',
  },
  {
    id: 'nf-part-6',
    number: 'Part 6',
    title: 'Fall Predictor Neural Net (0.5 s Horizon)',
    subtitle: 'Predict fall + direction early to trigger crouch/step recovery',
  },
  {
    id: 'nf-part-7',
    number: 'Part 7',
    title: 'RL "Acrobat" (SB3 PPO/SAC) & Fragility Guide',
    subtitle: '5-stage curriculum, DR, honest SB3 warnings & recovery tricks',
    navLabel: 'RL',
  },
  {
    id: 'nf-part-8',
    number: 'Part 8',
    title: 'PySide6 Balance Cockpit & Push Button',
    subtitle: 'Live CoM/ZMP/polygon view, fall gauge, torque bars & policy toggle',
  },
  {
    id: 'nf-part-9',
    number: 'Part 9',
    title: 'Prototype Hardware Ladder & Safety Harness',
    subtitle: 'Rung 1 CoM trainer → Rung 2 force plate → Rung 3 harnessed humanoid',
    navLabel: 'Hardware',
  },
  {
    id: 'nf-part-10',
    number: 'Part 10',
    title: 'FINALE · Isaac Sim + Isaac Lab',
    subtitle: 'G1/H1 parallel RL (rsl_rl/skrl/sb3), unseen terrain & MuJoCo check',
    navLabel: 'Isaac Lab',
  },
  {
    id: 'nf-outputs-rubric',
    number: '14',
    title: 'Survival Chart, Pass Targets & Rubric',
    subtitle: 'Push Test Video + Survival Chart, deliverables & 100-pt rubric',
    navLabel: 'Survival Chart',
  },
  {
    id: 'nf-resources-notes',
    number: '15',
    title: 'Free Resources, Challenges & Instructor Notes',
    subtitle: 'Verified repos, licences, stretch tasks & safety gates',
  },
];

export const NEVER_FALL_CHECKLIST_ITEMS: ChecklistItem[] = [
  { id: 'nf-chk-01', label: 'CoM, ZMP, support polygon, LIPM, capture point & strategy switching verified in NumPy', partRef: 'Part 0' },
  { id: 'nf-chk-02', label: 'Python 2D biped simulator shows uncontrolled fall vs. ankle PD recovery & live ZMP plot', partRef: 'Part 1' },
  { id: 'nf-chk-03', label: '5 ROS 2 Humble nodes & locked topics render CoM, ZMP, polygon & push arrow in RViz2', partRef: 'Part 2' },
  { id: 'nf-chk-04', label: 'Gazebo Fortress static stand + lean-angle table filled across foot sizes & friction μ', partRef: 'Part 3' },
  { id: 'nf-chk-05', label: 'MuJoCo Unitree G1 + mujoco_ros2_control survives push sweeps & matches Gazebo static lean', partRef: 'Part 4' },
  { id: 'nf-chk-06', label: 'Classical LIPM + capture point (ankle/hip/step) + min-risk footstep sample mission working', partRef: 'Part 5' },
  { id: 'nf-chk-07', label: 'Fall predictor NN hits ≥ 90% recall (0.5 s horizon) with direction + verified inference latency', partRef: 'Part 6' },
  { id: 'nf-chk-08', label: 'RL "Acrobat" completes curriculum & beats Part 5 baseline on push force or rough terrain', partRef: 'Part 7' },
  { id: 'nf-chk-09', label: 'PySide6 cockpit plots live support polygon/CoM/ZMP, fall gauge, Push btn & policy selector', partRef: 'Part 8' },
  { id: 'nf-chk-10', label: 'Hardware Ladder rung built safely (ESP32 CoM trainer / force plate / harnessed mini humanoid)', partRef: 'Part 9' },
  { id: 'nf-chk-11', label: 'Isaac Lab G1/H1 parallel RL evaluated on unseen rough terrain + pushes & MuJoCo sim2sim check', partRef: 'Part 10' },
  { id: 'nf-chk-12', label: 'Unique "Push Test Video + Survival Chart" exported (max N survived vs. 8 compass directions)', partRef: 'Deliverable' },
];

export interface HumanoidContractSpec {
  topic: string;
  direction: string;
  fields: string;
  ros2Type: string;
  frameAndRate: string;
}

export const NEVER_FALL_CONTRACTS: HumanoidContractSpec[] = [
  {
    topic: '/joint_states',
    direction: 'robot_state_node → all',
    fields: 'name[≥12+torso], position (rad), velocity (rad/s), effort (Nm)',
    ros2Type: 'sensor_msgs/JointState',
    frameAndRate: 'pelvis · 250–500 Hz',
  },
  {
    topic: '/imu/data',
    direction: 'robot_state_node → estimator/NN',
    fields: 'orientation (quat), angular_velocity (rad/s), linear_accel (m/s²)',
    ros2Type: 'sensor_msgs/Imu',
    frameAndRate: 'imu_link · 250–500 Hz',
  },
  {
    topic: '/foot_contact',
    direction: 'robot_state_node → all',
    fields: '[left_on, right_on, left_fz_n, right_fz_n, left_cop_xy, right_cop_xy]',
    ros2Type: 'std_msgs/Float32MultiArray',
    frameAndRate: 'sole_frames · 250 Hz',
  },
  {
    topic: '/com',
    direction: 'com_zmp_estimator → controller/GUI',
    fields: 'point (x, y, z m) of whole-body centre of mass in world frame',
    ros2Type: 'geometry_msgs/PointStamped',
    frameAndRate: 'odom · 250 Hz',
  },
  {
    topic: '/zmp',
    direction: 'com_zmp_estimator → controller/GUI',
    fields: 'point (px, py, 0 m) computed from CoM + acceleration / foot CoP',
    ros2Type: 'geometry_msgs/PointStamped',
    frameAndRate: 'odom · 250 Hz',
  },
  {
    topic: '/support_polygon',
    direction: 'com_zmp_estimator → RViz2/GUI',
    fields: 'polygon.points[] convex hull of active foot corners + zmp_margin',
    ros2Type: 'geometry_msgs/PolygonStamped',
    frameAndRate: 'odom · 50 Hz',
  },
  {
    topic: '/push',
    direction: 'push_node / GUI → sim / monitor',
    fields: 'force vector (fx, fy, fz N) applied at torso for stated pulse (e.g. 0.15 s)',
    ros2Type: 'geometry_msgs/WrenchStamped',
    frameAndRate: 'torso_link · event',
  },
  {
    topic: '/fall_alarm',
    direction: 'fall_monitor / NN → controller/GUI',
    fields: 'data: true if tilt > limit or p_fall(0.5 s) > threshold (+ dir vector)',
    ros2Type: 'std_msgs/Bool',
    frameAndRate: 'odom · 50 Hz',
  },
];

export interface HumanoidAiPlaybookRow {
  problem: string;
  aiOrAlgoSolution: string;
  whenToUse: string;
  commonPitfallAndFix: string;
}

export const NEVER_FALL_AI_PLAYBOOK: HumanoidAiPlaybookRow[] = [
  {
    problem: 'Keeping CoM over tiny feet during small/medium shoves',
    aiOrAlgoSolution: 'LIPM + Capture Point (ICP) switching Ankle PD → Hip Momentum → Protective Step',
    whenToUse: 'Part 5 deterministic baseline & Part 9 Rung 1–2 hardware balance stands',
    commonPitfallAndFix: 'Ignoring ankle torque saturation makes feet tip up on heel/toe; clamp CoP strictly inside foot sole.',
  },
  {
    problem: 'Walking across flat floor, slopes, rough patches & debris barriers to retrieve a sample',
    aiOrAlgoSolution: 'Weighted Footstep A* avoiding barrier obstacles & high-slip/slope tiles + sample carry crouch',
    whenToUse: 'Part 5 classical navigation + sample-carry return mission',
    commonPitfallAndFix: 'Shortest Euclidean path clips sloped gravel or barrier posts; add terrain slope/roughness cost penalties.',
  },
  {
    problem: 'Warning the robot 0.5 s BEFORE a fall becomes unrecoverable',
    aiOrAlgoSolution: 'Compact 1D-CNN / GRU Fall Predictor on short IMU + joint + foot-contact window',
    whenToUse: 'Part 6 early protective crouch/step/wide-stance trigger',
    commonPitfallAndFix: 'Random frame splits leak the exact fall run into test; split strictly by push-episode ID!',
  },
  {
    problem: 'Surviving huge random pushes & uneven terrain without hand-coded heuristics',
    aiOrAlgoSolution: 'PPO / Asymmetric Actor-Critic ("Acrobat") with 5-stage curriculum & DR (rsl_rl / SB3)',
    whenToUse: 'Part 7 MuJoCo & Part 10 GPU-parallel Isaac Lab rough-terrain locomotion',
    commonPitfallAndFix: 'Sparse survival reward collapses to kneeling; shape upright + CoM height + velocity tracking + action rate.',
  },
  {
    problem: 'Feet sliding sideways like ice skates on slopes or rough tiles',
    aiOrAlgoSolution: 'Foot-slip velocity penalty in RL + friction-cone force clamping (|F_t| ≤ μ F_n) in planner',
    whenToUse: 'Part 4 MuJoCo contact tuning, Part 5 planner & Part 7/10 RL reward',
    commonPitfallAndFix: 'Default contact friction μ = 1.0 hides slip bugs; randomize μ ∈ [0.35, 1.1] during training.',
  },
  {
    problem: 'Standard SB3 PPO training too slowly or oscillating on 29-DoF humanoids',
    aiOrAlgoSolution: 'Start with frozen upper-body / 12-DoF legs + PD delta actions, or move to Isaac Lab rsl_rl',
    whenToUse: 'Part 7 when learning stalls or rewards plateau below standing',
    commonPitfallAndFix: 'Raw torque commands blow up instantly; always output low-gain PD position offsets around standing pose!',
  },
];

export interface GazeboLeanExperimentRow {
  footSizeCm: string;
  frictionMu: string;
  maxStaticLeanDeg: string;
  comMarginAtLimitCm: string;
  observedFailureMode: string;
}

export const GAZEBO_LEAN_EXPERIMENTS: GazeboLeanExperimentRow[] = [
  {
    footSizeCm: 'Compact 16 × 7 cm',
    frictionMu: 'μ = 0.40 (slick tile)',
    maxStaticLeanDeg: '4.1° forward',
    comMarginAtLimitCm: '0.6 cm before slip',
    observedFailureMode: 'Foot slides backward before tipping — friction cone fails first.',
  },
  {
    footSizeCm: 'Compact 16 × 7 cm',
    frictionMu: 'μ = 0.90 (rubber mat)',
    maxStaticLeanDeg: '6.8° forward',
    comMarginAtLimitCm: '0.2 cm to toe edge',
    observedFailureMode: 'Heel lifts off floor; robot pitches forward past toe support edge.',
  },
  {
    footSizeCm: 'Wide 24 × 10 cm',
    frictionMu: 'μ = 0.40 (slick tile)',
    maxStaticLeanDeg: '7.4° forward',
    comMarginAtLimitCm: '0.8 cm before slip',
    observedFailureMode: 'Bigger polygon delays tip, but low μ still causes lateral skid on side shift.',
  },
  {
    footSizeCm: 'Wide 24 × 10 cm',
    frictionMu: 'μ = 0.90 (rubber mat)',
    maxStaticLeanDeg: '10.6° forward',
    comMarginAtLimitCm: '0.3 cm to toe edge',
    observedFailureMode: 'Ankle actuator torque limit clips just before CoM leaves the wider sole.',
  },
];

export const GAZEBO_HUMANOID_BREAKAGES: TroubleshootingRow[] = [
  {
    symptom: 'Humanoid explodes or sinks halfway through the floor on Gazebo Fortress spawn',
    cause: 'Self-colliding hip/foot meshes or excessive ODE contact stiffness with coarse dt > 2 ms',
    fix: 'Use simplified box/capsule foot collision primitives, lower max_step_size to 0.001 s, and spawn +3 cm above floor.',
  },
  {
    symptom: 'Biped shakes violently during slow weight shift even while standing still',
    cause: 'Zero-damping ros2_control position PID fighting Gazebo joint friction at 100 Hz update rate',
    fix: 'Keep update_rate ≥ 250–500 Hz, start with soft Kp and healthy Kd damping, and verify standing pose first.',
  },
  {
    symptom: 'Ankles bend cleanly but feet twist uncontrollably in yaw on flat ground',
    cause: 'Single point contact under rigid flat sole lacks torsional friction',
    fix: 'Model 4 corner contact pads (or torsional friction fdir/mu2) and keep Gazebo strictly for static lean & ROS 2 wiring.',
  },
  {
    symptom: 'Leg joint order swapped between URDF and controller YAML',
    cause: 'Left/right hip_roll vs hip_yaw ordering mismatch across 12+ leg joints',
    fix: 'Lock exact joint name array in contracts/topics.py and verify every single joint with a +0.1 rad solo jog test.',
  },
];

export interface HumanoidSimCompareRow {
  dimension: string;
  gazeboFortress: string;
  mujoco: string;
}

export const HUMANOID_SIM_COMPARE: HumanoidSimCompareRow[] = [
  {
    dimension: 'Verified Humanoid Asset & Licence',
    gazeboFortress: 'unitree_ros / unitree_ros2 g1_description URDF (BSD-3-Clause)',
    mujoco: 'MuJoCo Menagerie unitree_g1 (29-DoF) / unitree_h1 (19-DoF) — BSD-3-Clause',
  },
  {
    dimension: 'ROS 2 Humble Control Bridge',
    gazeboFortress: 'ros-humble-gz-ros2-control + ros2_controllers',
    mujoco: 'moveit/mujoco_ros2_control (humble branch) / ros-controls/mujoco_ros2_control',
  },
  {
    dimension: 'Foot-Ground Contact Stability',
    gazeboFortress: 'Finicky for dynamic biped walking; best for static lean, kinematics & ROS 2 integration',
    mujoco: 'Fast, smooth soft-contact solver (solref/solimp) — ideal for dynamic push tests & walking',
  },
  {
    dimension: 'Push Force Injection',
    gazeboFortress: 'ApplyWrench service / Gazebo GUI plugin (manual slow tests)',
    mujoco: 'Direct data.xfrc_applied[torso_id, :3] at 500 Hz for scripted 8-direction sweeps',
  },
  {
    dimension: 'Headless Throughput (RL / NN Data)',
    gazeboFortress: 'Real-time to ~2× (slow for fall-predictor datasets)',
    mujoco: '1,000–4,000+ FPS headless — fast Part 6 fall dataset & Part 7 RL training',
  },
];

export interface ClassicalBalanceMetricRow {
  mode: string;
  maxPushSurvivedN: string;
  zmpMarginCm: string;
  walkDistanceM: string;
  notes: string;
}

export const CLASSICAL_BALANCE_METRICS: ClassicalBalanceMetricRow[] = [
  {
    mode: '1. Ankle PD Only (Fixed Feet)',
    maxPushSurvivedN: '42 N (0.15 s pulse)',
    zmpMarginCm: '±4.2 cm inside sole',
    walkDistanceM: '0.0 m (stand only)',
    notes: 'Matches broom-stick small nudges; tips rapidly when CoM leaves ankle authority.',
  },
  {
    mode: '2. Ankle + Hip / Torso Momentum',
    maxPushSurvivedN: '78 N (0.15 s pulse)',
    zmpMarginCm: '±5.8 cm effective',
    walkDistanceM: '0.0 m (stand only)',
    notes: 'Swinging torso bends angular momentum to pull CoM back inside the same foot.',
  },
  {
    mode: '3. Full LIPM + Capture Point + Step',
    maxPushSurvivedN: '135 N (0.15 s pulse)',
    zmpMarginCm: 'Dynamic (shifts polygon)',
    walkDistanceM: '12.0 m flat / 6.0 m slope',
    notes: 'Takes a protective step onto capture point ξ and completes sample retrieval path.',
  },
  {
    mode: '4. RL "Acrobat" Policy (Part 7 / 10)',
    maxPushSurvivedN: '185+ N (0.15 s pulse)',
    zmpMarginCm: 'Learned recovery',
    walkDistanceM: '20.0+ m rough + sample',
    notes: 'Combines arm/torso swing, fast ankle damping & reactive multi-stepping smoothly.',
  },
];

export interface HumanoidRlSpaceRow {
  signal: string;
  shape: string;
  unit: string;
  role: string;
}

export const HUMANOID_RL_OBS_ACTION: HumanoidRlSpaceRow[] = [
  { signal: 'Obs: Joint positions q − q_default & vel q̇', shape: '24+ (legs)', unit: 'rad, rad/s', role: 'Centered around comfortable standing bend (bent knees absorb pushes)' },
  { signal: 'Obs: Base orientation (projected gravity g_b)', shape: '3', unit: 'unit vec', role: 'Avoids quaternion wrap discontinuities; pure tilt signal in pelvis frame' },
  { signal: 'Obs: Base angular velocity ω_b', shape: '3', unit: 'rad/s', role: 'IMU gyroscope catching sudden rotational tip velocity from torso pushes' },
  { signal: 'Obs: Commanded velocity [v_x, v_y, ω_z]', shape: '3', unit: 'm/s, rad/s', role: '0 during Stand/Push curriculum; ramped up during Walk & Rough stages' },
  { signal: 'Obs: Previous action a_{t−1} & foot contact', shape: '14+', unit: 'norm, 0/1', role: 'Smooth action-rate damping + binary/force stance phase indicators' },
  { signal: 'Act: Joint position offsets Δq (PD targets)', shape: '12+ (legs)', unit: 'rad', role: 'q_target = q_default + scale · a_t tracked by inner 250–500 Hz PD loop' },
];

export interface HumanoidRlRewardRow {
  term: string;
  formula: string;
  weight: string;
  purpose: string;
}

export const HUMANOID_RL_REWARD_TERMS: HumanoidRlRewardRow[] = [
  { term: 'Upright Orientation', formula: 'exp(−||g_b_xy||² / 0.08)', weight: '+1.5', purpose: 'Strongly rewards keeping torso vertical without collapsing into a kneel' },
  { term: 'Velocity Tracking', formula: 'exp(−||v_cmd − v_xy||² / 0.25)', weight: '+2.0 (Stage 4+)', purpose: 'Tracks forward/lateral/yaw commands cleanly once standing is solid' },
  { term: 'CoM Height Maintenance', formula: '−(z_com − z_target)²', weight: '−10.0', purpose: 'Stops reward hacking where the robot sits down to avoid falling over' },
  { term: 'Energy / Torque Cost', formula: '−sum((τ_j / τ_max_j)²)', weight: '−0.04', purpose: 'Encourages efficient bent-knee posture & graceful swing rather than stiff fighting' },
  { term: 'Action Rate Smoothness', formula: '−||a_t − a_{t−1}||²', weight: '−0.08', purpose: 'Eliminates high-frequency jitter that overheats servos & breaks sim2real' },
  { term: 'Foot Slip & Early Fall', formula: '−slip_vel² · contact − 15.0 on fall', weight: 'Hard penalty', purpose: 'Prevents skating feet on slopes and penalizes head/pelvis ground drops' },
];

export interface HumanoidDrRow {
  parameter: string;
  nominal: string;
  randomizedRange: string;
  whyItMatters: string;
}

export const HUMANOID_DOMAIN_RAND: HumanoidDrRow[] = [
  { parameter: 'Ground Friction μ', nominal: '0.85', randomizedRange: '0.35 – 1.25', whyItMatters: 'Prepares balance policy for slick tile, slopes, grass & dusty rough terrain' },
  { parameter: 'Link Mass & Payload', nominal: '1.0× nominal', randomizedRange: '0.85× – 1.20× (+sample)', whyItMatters: 'Handles manufacturing tolerances + carrying sample capsule without tipping' },
  { parameter: 'Motor Strength (Kp / τ_max)', nominal: '1.0× nominal', randomizedRange: '0.80× – 1.15×', whyItMatters: 'Covers voltage sag, warm coils & gearbox drag differences on real servos' },
  { parameter: 'Random Push Force & Pulse', nominal: '0 N', randomizedRange: '0 – 190 N (0.15 s, 360°)', whyItMatters: 'Forces fast ankle/hip/step reflexes instead of brittle open-loop walking' },
  { parameter: 'Control Latency', nominal: '0 ms', randomizedRange: '10 – 40 ms ring buffer', whyItMatters: 'Matches real ROS 2 / IMU / Raspberry Pi loop delay for safe sim2real transfer' },
];

export const HUMANOID_RL_FAILURES: TroubleshootingRow[] = [
  {
    symptom: 'Agent instantly drops to its knees or freezes in a wide crouch for "free survival reward"',
    cause: 'Reward grants points per alive timestep without strongly penalizing CoM height loss',
    fix: 'Add tight z_com target penalty + terminate episode immediately when pelvis drops < 0.55× stand height.',
  },
  {
    symptom: 'Robot vibrates ankles wildly at 50 Hz and falls within 2 seconds on real MuJoCo contacts',
    cause: 'Missing action-rate penalty (||a_t − a_{t−1}||²) or action scale Δq too large (e.g. ±1.0 rad)',
    fix: 'Shrink PD delta scale to 0.25–0.35 rad, add −0.08 action-rate cost, and clip policy output smoothly.',
  },
  {
    symptom: 'SB3 PPO stays flat after millions of steps on full 29-DoF G1 from scratch',
    cause: 'Standard single-CPU/few-env SB3 struggles with huge 29-DoF exploration space & high contact noise',
    fix: 'Lock upper body to 12 leg DoFs first, start at Stage 1 (Stand only), initialize near bent-knee pose, or switch to Isaac Lab rsl_rl (2,048–4,096 envs)!',
  },
  {
    symptom: 'Policy walks cleanly on flat floor but collapses on the first 8° slope or bump',
    cause: 'Curriculum jumped directly from flat floor to rough terrain with no slope/push randomization',
    fix: 'Progress strictly: Stand → Push → Single Step → Flat Walk → Gentle Slopes (4°→12°) → Rough + Obstacles.',
  },
];

export interface HardwareLadderRow {
  rung: string;
  buildPlatform: string;
  sensorsAndActuators: string;
  safetyLimit: string;
  honestSuccessGoal: string;
}

export const HUMANOID_HARDWARE_LADDER: HardwareLadderRow[] = [
  {
    rung: 'Rung 1 · "CoM Trainer" (Starter)',
    buildPlatform: 'ESP32 + IMU + 2 servos balancing a small inverted-pendulum / ankle platform',
    sensorsAndActuators: 'MPU6050/BNO055 IMU + 2 metal-gear servos + rigid vertical pendulum mast',
    safetyLimit: '5 V regulated PSU + 3 A fuse + soft mechanical end-stop bumpers',
    honestSuccessGoal: 'Proves real broom-stick ankle PD balance & recovers from finger flicks in both axes.',
  },
  {
    rung: 'Rung 2 · Ankle Balance Stand + Force Plate',
    buildPlatform: '1- or 2-leg ankle stand mounted on a DIY 4-load-cell force plate (HX711 + ESP32)',
    sensorsAndActuators: '4× corner load cells (real CoP/ZMP!), IMU & 2–4 high-torque ankle/knee servos',
    safetyLimit: 'Baseplate bolted down + 5 A inline fuse + software current stall cutoff',
    honestSuccessGoal: 'Displays live measured ZMP dot vs. support polygon while shifting weight & taking side nudges.',
  },
  {
    rung: 'Rung 3 · Mini Humanoid (12–17 Servos + Harness)',
    buildPlatform: '12–17 metal-gear/bus servo mini humanoid + Raspberry Pi + IMU on overhead safety harness',
    sensorsAndActuators: 'Serial bus servos (pos/current feedback), BNO085 IMU, sole FSR pressure pads',
    safetyLimit: 'MANDATORY overhead bungee/cord gantry harness + hardware PSU E-STOP + 8 A fuse',
    honestSuccessGoal: 'Honest limit: full walking is NOT guaranteed — success = solid standing balance + recovering gentle pushes!',
  },
];

export interface HumanoidBomRow {
  subsystem: string;
  partType: string;
  keySpec: string;
  interfaceOrRole: string;
}

export const HUMANOID_BOM_PARTS: HumanoidBomRow[] = [
  { subsystem: 'Controller (Rung 1–2 / 3)', partType: 'ESP32 DevKit (Rung 1–2) + Raspberry Pi 4/5 (Rung 3)', keySpec: 'Fast hardware PWM / UART bus for 12–17 servos + ROS 2 Humble bridge', interfaceOrRole: 'I2C + UART + Wi-Fi' },
  { subsystem: 'IMU Orientation', partType: 'BNO085 or MPU6050 6/9-DoF IMU module', keySpec: 'Mounted rigidly at torso/pelvis CoM with low-pass vibration foam', interfaceOrRole: 'I2C / SPI @ ≥200 Hz' },
  { subsystem: 'Foot Force / ZMP', partType: '4× HX711 + bar load cells (Rung 2) or FSR sole pads (Rung 3)', keySpec: 'Measures true ground contact & real Centre of Pressure (CoP/ZMP)', interfaceOrRole: 'GPIO / ADC' },
  { subsystem: 'Servo Actuators', partType: 'High-torque metal-gear or smart serial-bus servos (12–17×)', keySpec: 'Feedback on position + load current; obey strict stall current limits', interfaceOrRole: '1 Mbps UART / PWM' },
  { subsystem: 'Harness & Power Cutoff', partType: 'Overhead gantry frame + loose tether + latched DC E-STOP + fuse', keySpec: 'Catches robot above ground before face-plant; cuts servo rail instantly', interfaceOrRole: 'Hardwired safety' },
];

export interface HumanoidSimRealGapRow {
  metric: string;
  simValue: string;
  realBenchValue: string;
  physicalCause: string;
  calibrationFix: string;
}

export const HUMANOID_SIM_REAL_GAPS: HumanoidSimRealGapRow[] = [
  {
    metric: 'Measured CoM Height (z_com)',
    simValue: '0.24 m (CAD estimate)',
    realBenchValue: '0.27 m (+12% higher)',
    physicalCause: 'Battery pack & Raspberry Pi mounted high inside torso raised real pendulum',
    calibrationFix: 'Update torso mass/inertia & ω_0 = √(g/z_c) inside LIPM & MuJoCo/Isaac XML',
  },
  {
    metric: 'Effective Foot Support Width',
    simValue: '9.0 cm flat sole',
    realBenchValue: '7.4 cm usable pad',
    physicalCause: 'Rounded sole edges & soft rubber foam flex near toe tip',
    calibrationFix: 'Shrink /support_polygon safety margin by 18% on hardware & RL eval',
  },
  {
    metric: 'Ankle Servo Current & Latency',
    simValue: '10 ms / 1.0× torque',
    realBenchValue: '28 ms / 0.82× stall',
    physicalCause: 'Serial bus polling + voltage droop under 12+ simultaneous moving joints',
    calibrationFix: 'Inject 20–40 ms latency buffer & 0.8× motor strength DR in Part 7 & 10',
  },
  {
    metric: 'Max Gentle Push Survived',
    simValue: '10.5 N (scaled rig)',
    realBenchValue: '7.2 N on harness',
    physicalCause: 'Unmodeled frame flex, backlash & slight IMU mounting pitch bias',
    calibrationFix: 'Tare IMU zero-bias before every stand; re-measure push curve after damping tune',
  },
];

export const ISAAC_HUMANOID_BREAKAGES: TroubleshootingRow[] = [
  {
    symptom: 'Isaac Lab humanoid immediately collapses with NaN joint torques on reset',
    cause: 'Default asset self-collisions or extreme PD stiffness with large physics dt',
    fix: 'Run built-in Isaac-Velocity-Rough-G1-v0 / H1-v0 configs cleanly (dt ≤ 0.005 s, decimation=4) before swapping custom meshes.',
  },
  {
    symptom: 'SB3 crashes or runs 20× slower than expected on 4,096 parallel G1 environments',
    cause: 'SB3 copies observations to CPU/numpy easily; massive GPU humanoid envs are tuned for rsl_rl / skrl',
    fix: 'Use verified rsl_rl (--task Isaac-Velocity-Rough-G1-v0) or skrl for thousands of parallel envs; reserve SB3 for smaller/Direct demos.',
  },
  {
    symptom: 'MuJoCo sim2sim_check falls backwards despite 99% score in Isaac Lab',
    cause: 'Joint order, default pose q_default, or action scale mismatch between Isaac USD and Menagerie MJCF',
    fix: 'Export a JSON manifest alongside ONNX locking joint_names, q_default, Kp, Kd, and action_scale identically across engines.',
  },
  {
    symptom: 'Feet appear to float or tunnel through rough terrain heightfield in Isaac Sim',
    cause: 'Collision mesh simplification turned small foot soles into tilted convex hulls',
    fix: 'Inspect Physics Collider Debug view and use clean box primitives matching the Menagerie sole geometry.',
  },
];

export interface SurvivalChartRow {
  direction: string;
  angleDeg: string;
  baselineMaxN: string;
  rlAcrobatMaxN: string;
  gainPct: string;
  dominantRecovery: string;
}

export const PUSH_SURVIVAL_MATRIX: SurvivalChartRow[] = [
  { direction: 'Forward (+X)', angleDeg: '0°', baselineMaxN: '132 N', rlAcrobatMaxN: '188 N', gainPct: '+42%', dominantRecovery: 'Quick forward step onto ICP ξ + arm counterbalance' },
  { direction: 'Front-Left', angleDeg: '45°', baselineMaxN: '118 N', rlAcrobatMaxN: '174 N', gainPct: '+47%', dominantRecovery: 'Diagonal crossover/lateral sidestep + hip yaw twist' },
  { direction: 'Left (+Y)', angleDeg: '90°', baselineMaxN: '104 N', rlAcrobatMaxN: '162 N', gainPct: '+56%', dominantRecovery: 'Side-step widening support polygon immediately' },
  { direction: 'Back-Left', angleDeg: '135°', baselineMaxN: '96 N', rlAcrobatMaxN: '148 N', gainPct: '+54%', dominantRecovery: 'Backward diagonal catch step + bent-knee crouch' },
  { direction: 'Backward (−X)', angleDeg: '180°', baselineMaxN: '92 N', rlAcrobatMaxN: '144 N', gainPct: '+57%', dominantRecovery: 'Short heel edge — fastest backward step required!' },
  { direction: 'Back-Right', angleDeg: '225°', baselineMaxN: '98 N', rlAcrobatMaxN: '150 N', gainPct: '+53%', dominantRecovery: 'Backward diagonal catch step + torso lean forward' },
  { direction: 'Right (−Y)', angleDeg: '270°', baselineMaxN: '106 N', rlAcrobatMaxN: '164 N', gainPct: '+55%', dominantRecovery: 'Wide right catch step stabilizing lateral roll' },
  { direction: 'Front-Right', angleDeg: '315°', baselineMaxN: '120 N', rlAcrobatMaxN: '176 N', gainPct: '+47%', dominantRecovery: 'Diagonal catch step + opposite arm pitch swing' },
];

export const NEVER_FALL_RUBRIC: RubricRow[] = [
  { criterion: 'Part 0 & 1 · CoM/ZMP/LIPM Math & Python 2D Sim', details: 'Clear broom-stick analogies, ZMP + ICP math, 2D inverted pendulum falling vs. ankle PD recovery & live plot', points: 12 },
  { criterion: 'Part 2 · ROS 2 Humble 5 Nodes & RViz2 Polygon', details: 'Exact contract (/joint_states, /imu/data, /foot_contact, /com, /zmp, /support_polygon, /push, /fall_alarm) + RViz2 markers', points: 10 },
  { criterion: 'Part 3 & 4 · Gazebo Lean Table & MuJoCo Parity', details: 'Honest Gazebo static lean table (foot size × friction) + MuJoCo Unitree G1 push sweeps via mujoco_ros2_control', points: 14 },
  { criterion: 'Part 5 · Classical LIPM + Capture Point & Sample Path', details: 'Ankle/hip/step strategy switcher + obstacle-free min-risk footstep planner retrieving & returning sample capsule', points: 14 },
  { criterion: 'Part 6 · Fall Predictor NN (0.5 s Horizon)', details: '1D-CNN/GRU on disjoint push episodes hitting ≥ 90% recall target, direction output & measured inference latency', points: 12 },
  { criterion: 'Part 7 & 8 · RL "Acrobat" + PySide6 Push Cockpit', details: 'Curriculum + DR + honest SB3 notes; beats Part 5 baseline; live support polygon/CoM/ZMP GUI + Push btn + policy toggle', points: 14 },
  { criterion: 'Part 9 · Hardware Ladder & Harness Safety', details: 'Rung 1/2/3 completed safely with current limits / overhead harness + measurement protocol & Sim-vs-Real gap table', points: 12 },
  { criterion: 'Part 10 & Portfolio · Isaac Lab + Survival Chart', details: 'G1/H1 parallel RL (rsl_rl/skrl/sb3), unseen terrain/push test, MuJoCo sim2sim check & Push Test Video + Survival Chart', points: 12 },
];

export const NEVER_FALL_RESOURCES: ResourceLink[] = [
  { title: 'MuJoCo Menagerie (Unitree G1 & H1 — BSD-3-Clause)', description: 'Official verified MJCF humanoid models (G1 29-DoF, H1 19-DoF) under BSD-3-Clause licence.', url: 'https://github.com/google-deepmind/mujoco_menagerie' },
  { title: 'Unitree ROS 2 Descriptions (unitree_ros2 / g1_description)', description: 'Official URDF/Xacro meshes and joint configs for Unitree G1 (23/29-DoF) and H1 humanoids.', url: 'https://github.com/unitreerobotics/unitree_ros2' },
  { title: 'mujoco_ros2_control (Humble Branch)', description: 'moveit/mujoco_ros2_control (humble branch) & ros-controls upstream MujocoSystemInterface.', url: 'https://github.com/moveit/mujoco_ros2_control/tree/humble' },
  { title: 'NVIDIA Isaac Lab — Built-in Humanoid Locomotion Tasks', description: 'Verified Isaac-Velocity-Rough-G1-v0, Isaac-Velocity-Flat-G1-v0 & Isaac-Velocity-Rough-H1-v0 configs.', url: 'https://isaac-sim.github.io/IsaacLab/main/source/overview/environments.html' },
  { title: 'NVIDIA Isaac Lab — RL Workflows (rsl_rl, skrl, sb3)', description: 'Official reinforcement learning wrappers comparing rsl_rl (recommended for G1/H1), skrl, and SB3.', url: 'https://isaac-sim.github.io/IsaacLab/main/source/overview/reinforcement-learning/rl_existing_scripts.html' },
  { title: 'Stable-Baselines3 Documentation', description: 'PPO/SAC baseline library for Part 7 single/low-env experiments & curriculum prototypes.', url: 'https://stable-baselines3.readthedocs.io/' },
  { title: 'ROS 2 Humble & RViz2 Marker Visualization', description: 'Publishing PolygonStamped, PointStamped & Arrow Markers for CoM, ZMP, support polygon & push vectors.', url: 'https://docs.ros.org/en/humble/index.html' },
];

// ============================================================================
// Pure Decoupled Physics, LIPM/ICP, Path Planning, Fall Metrics & RL Functions
// Zero DOM / React / ROS imports — fully unit-tested via node:test.
// ============================================================================

export interface LipmZmpResult {
  zmpX: number;
  omega0: number;
  signedMarginM: number;
  insideSupport: boolean;
}

/**
 * Computes Linear Inverted Pendulum Model (LIPM) Zero-Moment Point (ZMP):
 * p_zmp = x - (z_c / g) * x_ddot, plus signed distance margin to [supportMinX, supportMaxX].
 */
export function computeZmpAndMargin(input: {
  comX: number;
  comAccelX: number;
  comHeightM: number;
  supportMinX: number;
  supportMaxX: number;
  gravity?: number;
}): LipmZmpResult {
  const g = input.gravity ?? 9.81;
  const zc = Math.max(input.comHeightM, 0.05);
  const omega0 = Math.sqrt(g / zc);
  const zmpX = input.comX - (zc / g) * input.comAccelX;
  const marginLeft = zmpX - input.supportMinX;
  const marginRight = input.supportMaxX - zmpX;
  const signedMarginM = Math.min(marginLeft, marginRight);
  return {
    zmpX,
    omega0,
    signedMarginM,
    insideSupport: signedMarginM >= 0,
  };
}

/**
 * Computes Instantaneous Capture Point (ICP / Divergent Component of Motion):
 * xi = x + x_dot / omega_0 where omega_0 = sqrt(g / z_c).
 */
export function computeCapturePoint(
  comX: number,
  comVelX: number,
  comHeightM: number,
  gravity = 9.81
): number {
  const omega0 = Math.sqrt(gravity / Math.max(comHeightM, 0.05));
  return comX + comVelX / omega0;
}

export type BalanceStrategy = 'ankle' | 'hip' | 'step';

/**
 * Classic humanoid push-recovery strategy switcher based on capture-point offset
 * relative to current foot support half-width.
 */
export function selectBalanceStrategy(
  capturePointOffsetM: number,
  footHalfWidthM: number,
  hipAuthorityM = 0.06
): BalanceStrategy {
  const dist = Math.abs(capturePointOffsetM);
  if (dist <= footHalfWidthM) return 'ankle';
  if (dist <= footHalfWidthM + hipAuthorityM) return 'hip';
  return 'step';
}

export interface PlanarSimResult {
  fell: boolean;
  maxTiltRad: number;
  finalTiltRad: number;
  maxZmpAbsM: number;
}

/**
 * Pure 2D planar inverted-pendulum simulator (Part 1):
 * Shows a push makes an uncontrolled robot fall, while tuned ankle PD recovers small shoves.
 */
export function stepPlanarLipmAnklePd(input: {
  durationS: number;
  dt: number;
  pushForceN: number;
  pushStartS: number;
  pushEndS: number;
  kp: number;
  kd: number;
  massKg?: number;
  heightM?: number;
  footHalfWidthM?: number;
}): PlanarSimResult {
  const m = input.massKg ?? 32;
  const h = input.heightM ?? 0.72;
  const g = 9.81;
  const footHalf = input.footHalfWidthM ?? 0.11;
  const maxAnkleTorque = m * g * footHalf; // Cannot exceed CoP at foot edge!

  let theta = 0;
  let omega = 0;
  let maxTilt = 0;
  let maxZmpAbs = 0;
  let fell = false;

  const inertia = m * h * h;
  const steps = Math.max(1, Math.floor(input.durationS / input.dt));

  for (let i = 0; i < steps; i++) {
    const t = i * input.dt;
    const fPush = t >= input.pushStartS && t <= input.pushEndS ? input.pushForceN : 0;
    const tauGrav = m * g * h * Math.sin(theta);
    const tauPush = fPush * h;
    // Clamp ankle restoring torque strictly inside foot support polygon (CoP <= footHalf)
    const rawTauPd = -(input.kp * theta + input.kd * omega);
    const tauAnkle = Math.max(-maxAnkleTorque, Math.min(maxAnkleTorque, rawTauPd));

    const alpha = (tauGrav + tauPush + tauAnkle) / inertia;
    omega += alpha * input.dt;
    theta += omega * input.dt;

    const zmpEst = Math.abs(tauAnkle) / (m * g);
    if (zmpEst > maxZmpAbs) maxZmpAbs = zmpEst;
    if (Math.abs(theta) > maxTilt) maxTilt = Math.abs(theta);
    if (Math.abs(theta) > 0.75) {
      fell = true;
      break;
    }
  }

  return {
    fell,
    maxTiltRad: maxTilt,
    finalTiltRad: theta,
    maxZmpAbsM: maxZmpAbs,
  };
}

export interface FootstepGridNode {
  x: number;
  y: number;
}

/**
 * Minimum-risk Weighted A* footstep path planner (Part 5):
 * Navigates around barrier obstacles (cost Infinity) and prefers flat tiles over steep slopes/rough patches.
 */
export function planMinRiskFootstepPath(
  costGrid: number[][],
  start: FootstepGridNode,
  goal: FootstepGridNode
): { path: FootstepGridNode[]; totalCost: number } {
  const rows = costGrid.length;
  const cols = costGrid[0]?.length ?? 0;
  const key = (x: number, y: number) => `${x},${y}`;

  const open: Array<{ x: number; y: number; g: number; f: number }> = [
    { x: start.x, y: start.y, g: 0, f: Math.hypot(goal.x - start.x, goal.y - start.y) },
  ];
  const gScore = new Map<string, number>([[key(start.x, start.y), 0]]);
  const cameFrom = new Map<string, FootstepGridNode>();
  const dirs = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  while (open.length > 0) {
    open.sort((a, b) => a.f - b.f);
    const cur = open.shift()!;
    if (cur.x === goal.x && cur.y === goal.y) {
      const path: FootstepGridNode[] = [{ x: cur.x, y: cur.y }];
      let k = key(cur.x, cur.y);
      while (cameFrom.has(k)) {
        const prev = cameFrom.get(k)!;
        path.unshift(prev);
        k = key(prev.x, prev.y);
      }
      return { path, totalCost: cur.g };
    }

    for (const [dx, dy] of dirs) {
      const nx = cur.x + dx;
      const ny = cur.y + dy;
      if (nx < 0 || ny < 0 || nx >= cols || ny >= rows) continue;
      const tileCost = costGrid[ny][nx];
      if (!Number.isFinite(tileCost)) continue;
      const tentativeG = cur.g + tileCost;
      const nk = key(nx, ny);
      if (tentativeG < (gScore.get(nk) ?? Infinity)) {
        cameFrom.set(nk, { x: cur.x, y: cur.y });
        gScore.set(nk, tentativeG);
        open.push({ x: nx, y: ny, g: tentativeG, f: tentativeG + Math.hypot(goal.x - nx, goal.y - ny) });
      }
    }
  }

  return { path: [], totalCost: Infinity };
}

/**
 * Computes Fall Predictor (Part 6) binary classification metrics:
 * precision, recall, and false-alarm rate (FPR).
 */
export function evaluateFallPredictorMetrics(
  yTrue: number[],
  yPred: number[]
): { precision: number; recall: number; falseAlarmRate: number } {
  let tp = 0;
  let fp = 0;
  let fn = 0;
  let tn = 0;
  for (let i = 0; i < Math.min(yTrue.length, yPred.length); i++) {
    if (yTrue[i] === 1 && yPred[i] === 1) tp++;
    else if (yTrue[i] === 0 && yPred[i] === 1) fp++;
    else if (yTrue[i] === 1 && yPred[i] === 0) fn++;
    else tn++;
  }
  return {
    precision: tp / Math.max(tp + fp, 1),
    recall: tp / Math.max(tp + fn, 1),
    falseAlarmRate: fp / Math.max(fp + tn, 1),
  };
}

/**
 * Enforces disjoint episode IDs between train/val/test push runs (prevents fall-predictor leakage).
 */
export function validatePushSplitDisjoint(
  trainIds: string[],
  valIds: string[],
  testIds: string[]
): { ok: boolean; overlap: string[] } {
  const trainSet = new Set(trainIds);
  const valSet = new Set(valIds);
  const overlap: string[] = [];
  for (const id of valIds) if (trainSet.has(id)) overlap.push(id);
  for (const id of testIds) if (trainSet.has(id) || valSet.has(id)) overlap.push(id);
  return { ok: overlap.length === 0, overlap: Array.from(new Set(overlap)) };
}

/**
 * Pure RL Acrobat step reward helper verifying upright/height/velocity tracking beats kneeling hacks.
 */
export function computeAcrobatStepReward(input: {
  uprightErrorSq: number;
  velTrackingErrSq: number;
  comHeightM: number;
  targetComHeightM: number;
  torqueNormSq: number;
  actionRateSq: number;
  footSlipSq: number;
  fell: boolean;
}): number {
  if (input.fell) return -15.0;
  const uprightR = 1.5 * Math.exp(-input.uprightErrorSq / 0.08);
  const velR = 2.0 * Math.exp(-input.velTrackingErrSq / 0.25);
  const heightPenalty = -10.0 * Math.pow(input.comHeightM - input.targetComHeightM, 2);
  const effortPenalty = -0.04 * input.torqueNormSq;
  const ratePenalty = -0.08 * input.actionRateSq;
  const slipPenalty = -0.5 * input.footSlipSq;
  return uprightR + velR + heightPenalty + effortPenalty + ratePenalty + slipPenalty;
}
