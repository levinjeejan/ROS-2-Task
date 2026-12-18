import type {
  ChecklistItem,
  PropertyMetadataItem,
  ResourceLink,
  RubricRow,
  TaskSectionMeta,
  TroubleshootingRow,
} from './taskTypes';

export interface DroneContractRow {
  topic: string;
  direction: string;
  fields: string;
  ros2Type: string;
  frameAndUnits: string;
}

export interface GateSpecRow {
  gateId: string;
  xyzMeters: string;
  apertureM: string;
  localWindHazard: string;
  passCondition: string;
}

export interface FortressWindExperimentRow {
  condition: string;
  dragPluginState: string;
  steadyWindMS: string;
  stepOvershootPct: string;
  rmsTrackingErrM: string;
  flightOutcome: string;
}

export interface DroneSimCompareRow {
  dimension: string;
  gazeboFortress: string;
  mujoco: string;
}

export interface PidStageRow {
  loopLevel: string;
  inputError: string;
  outputCommand: string;
  rateHz: string;
  tuningRule: string;
}

export interface DroneRlSpaceRow {
  signal: string;
  shape: string;
  unit: string;
  rangeOrNorm: string;
}

export interface DroneRewardRow {
  term: string;
  formula: string;
  weight: string;
  purpose: string;
}

export interface DroneDomainRandRow {
  parameter: string;
  nominal: string;
  randomizedRange: string;
  whyItMatters: string;
}

export interface DroneHardwareTierRow {
  stage: string;
  rigOrPlatform: string;
  sensorsAndActuators: string;
  containmentAndSafety: string;
  purpose: string;
}

export interface DroneBomRow {
  subsystem: string;
  partType: string;
  keySpec: string;
  interfaceBus: string;
}

export interface DroneSimRealGapRow {
  metric: string;
  nominalSimValue: string;
  thrustStandOrBenchValue: string;
  physicalCause: string;
  calibrationFix: string;
}

export interface AiProblemSolutionRow {
  problem: string;
  aiOrAlgoSolution: string;
  whenToUse: string;
  commonPitfallAndFix: string;
}

export interface WindTunnelReportRow {
  windSpeedMS: string;
  pidErrM: string;
  pidPlusNnErrM: string;
  rlPolicyErrM: string;
  gatesCleared: string;
}

export const GUST_RIDER_PROPERTY_METADATA: PropertyMetadataItem[] = [
  {
    key: 'Project',
    value: ['Project 2 of 4', 'ROS 2 Humble', 'Gazebo Fortress', 'MuJoCo', 'Isaac Lab'],
    type: 'tags',
  },
  { key: 'Difficulty', value: 'Advanced', type: 'priority' },
  {
    key: 'Signature problem',
    value: 'Drag, air friction & PID — "control under disturbance when loops can crash in a second"',
    type: 'text',
  },
  {
    key: 'Identical sensors',
    value: 'IMU + Barometer / altitude estimate + Downward/Forward Camera in every simulator & hardware tier',
    type: 'text',
  },
  {
    key: 'Course & mission',
    value: '5-gate 3D outdoor course across changing wind fields (steady, gusts, turbulence) + obstacles + air-sample relay',
    type: 'text',
  },
];

export const GUST_RIDER_SECTIONS: TaskSectionMeta[] = [
  {
    id: 'gr-big-picture',
    number: '00',
    title: 'Cover & The Big Picture',
    subtitle: '5-gate top-down + side-view wind map, mission FSM & locked contract',
    navLabel: 'Big Picture',
  },
  {
    id: 'gr-ai-guide',
    number: '01',
    title: 'How to Use AI Like an Engineer',
    subtitle: 'Contract-first prompts, PROMPTS.md & Any AI Problem Playbook',
    navLabel: 'AI Rules',
  },
  {
    id: 'gr-checklist',
    number: '02',
    title: 'Finish Checklist (12)',
    subtitle: 'Synced completion tracker across Parts 0–10',
  },
  {
    id: 'gr-part-0',
    number: 'Part 0',
    title: 'Part 0 · Aerodynamics & PID Primer',
    subtitle: 'Thrust ∝ ω², quadratic drag −½ρCdA|v|v, motor lag, battery sag & windup',
    navLabel: 'Part 0',
  },
  {
    id: 'gr-part-1',
    number: 'Part 1',
    title: 'Part 1 · Python 6-DoF Drone Sim',
    subtitle: '3-DoF → 6-DoF quadrotor with drag, wind vector & live motor plots',
  },
  {
    id: 'gr-part-2',
    number: 'Part 2',
    title: 'Part 2 · ROS 2 Humble Nodes',
    subtitle: 'dynamics, estimator, pid_controller, wind_node, gate_judge & RViz2',
    navLabel: 'ROS 2',
  },
  {
    id: 'gr-part-3',
    number: 'Part 3',
    title: 'Part 3 · Gazebo Fortress X3',
    subtitle: 'MulticopterMotorModel, VelocityControl, LiftDrag & 0/3/6 m/s wind table',
  },
  {
    id: 'gr-part-4',
    number: 'Part 4',
    title: 'Part 4 · MuJoCo Fluid & Wind',
    subtitle: 'Menagerie quadrotor (skydio_x2 / crazyflie), density/wind & Gazebo table',
    navLabel: 'MuJoCo',
  },
  {
    id: 'gr-part-5',
    number: 'Part 5',
    title: 'Part 5 · Cascaded PID Baseline',
    subtitle: 'Pos→Vel→Att→Rate + anti-windup, drag FF, step tuning & wind-cost A*',
  },
  {
    id: 'gr-part-6',
    number: 'Part 6',
    title: 'Part 6 · Residual Aero Neural Net',
    subtitle: 'Learn unmodeled aerodynamic force/torque residual on unseen wind fields',
  },
  {
    id: 'gr-part-7',
    number: 'Part 7',
    title: 'Part 7 · RL Gust Pilot & Shield',
    subtitle: 'PPO/SAC collective thrust + body rates with curriculum, DR & safety clipper',
    navLabel: 'RL',
  },
  {
    id: 'gr-part-8',
    number: 'Part 8',
    title: 'Part 8 · Dashboard, RViz2 & PlotJuggler',
    subtitle: '3D trail, live PID sliders, wind arrow, motor bars & "Gust" button',
  },
  {
    id: 'gr-part-9',
    number: 'Part 9',
    title: 'Part 9 · Thrust Stand & Netted Rig',
    subtitle: 'Step 1 ESP32+HX711 thrust stand, Step 2 netted ESP-Drone + LiPo safety',
    navLabel: 'Hardware',
  },
  {
    id: 'gr-part-10',
    number: 'Part 10',
    title: 'Part 10 · Isaac Sim + Pegasus / Lab',
    subtitle: 'Pegasus 5.1.0 + Isaac-Quadcopter-Direct-v0 DR & MuJoCo sim-to-sim check',
    navLabel: 'Isaac Sim',
  },
  {
    id: 'gr-outputs-rubric',
    number: '14',
    title: 'Wind Tunnel Report & Rubric',
    subtitle: 'PID vs PID+NN vs RL error curve, numeric targets & 100-pt rubric',
    navLabel: 'Wind Report',
  },
  {
    id: 'gr-resources-notes',
    number: '15',
    title: 'Resources, Challenges & Notes',
    subtitle: 'Verified docs, optional challenges & instructor guide',
  },
];

export const GUST_RIDER_CHECKLIST_ITEMS: ChecklistItem[] = [
  { id: 'gr-chk-01', label: 'Part 0 quadratic drag, hover balance, motor lag & windup math verified', partRef: 'Part 0' },
  { id: 'gr-chk-02', label: 'Part 1 pure-Python 6-DoF quadrotor sim logs flight CSV with zero ROS', partRef: 'Part 1' },
  { id: 'gr-chk-03', label: 'Part 2 5 ROS 2 nodes + RViz2 trail Path, wind MarkerArray & 5 gates live', partRef: 'Part 2' },
  { id: 'gr-chk-04', label: 'Part 3 Gazebo Fortress X3 0/3/6 m/s wind & drag experiment table filled', partRef: 'Part 3' },
  { id: 'gr-chk-05', label: 'Part 4 MuJoCo Menagerie drone with fluid density/wind matches Gazebo table', partRef: 'Part 4' },
  { id: 'gr-chk-06', label: 'Part 5 cascaded PID (<10% step overshoot) + wind-cost A* flies ≥4/5 steady gates', partRef: 'Part 5' },
  { id: 'gr-chk-07', label: 'Part 6 residual aero NN cuts unseen-wind force error below physics-only model', partRef: 'Part 6' },
  { id: 'gr-chk-08', label: 'Part 7 PPO/SAC + safety shield clears ≥3/5 gust gates and beats PID+NN', partRef: 'Part 7' },
  { id: 'gr-chk-09', label: 'Part 8 3D GUI sliders, motor bars, scoreboard & "Gust" button + PlotJuggler saved', partRef: 'Part 8' },
  { id: 'gr-chk-10', label: 'Part 9 Step 1 ESP32 + HX711 thrust stand safe bench curve & motor lag measured', partRef: 'Part 9' },
  { id: 'gr-chk-11', label: 'Part 10 Pegasus / Isaac Lab Isaac-Quadcopter-Direct-v0 & MuJoCo sim2sim pass', partRef: 'Part 10' },
  { id: 'gr-chk-12', label: 'One-page "Wind Tunnel Report" (PID vs PID+NN vs RL) exported for portfolio', partRef: '14' },
];

export const GUST_RIDER_CONTRACTS: DroneContractRow[] = [
  {
    topic: '/cmd_vel',
    direction: 'planner / teleop → pid_controller',
    fields: 'linear.x, linear.y, linear.z, angular.z (m/s, rad/s)',
    ros2Type: 'geometry_msgs/Twist',
    frameAndUnits: 'base_link or map velocity setpoint',
  },
  {
    topic: '/cmd_attitude',
    direction: 'rl_pilot / rate_ctrl → safety_shield → dynamics',
    fields: 'orientation (q_des), body_rate (p,q,r), thrust [0..1]',
    ros2Type: 'geometry_msgs/TwistStamped / AttitudeTarget',
    frameAndUnits: 'FLU body rates (rad/s) + normalized thrust',
  },
  {
    topic: '/imu/data',
    direction: 'dynamics_node / ESP-Drone → state_estimator & NN',
    fields: 'orientation, angular_velocity, linear_acceleration',
    ros2Type: 'sensor_msgs/Imu',
    frameAndUnits: 'imu_link (ENU/FLU), ≥200 Hz',
  },
  {
    topic: '/baro/altitude',
    direction: 'dynamics_node / hardware → state_estimator',
    fields: 'altitude_m, pressure_pa, variance (z drift guard)',
    ros2Type: 'sensor_msgs/FluidPressure',
    frameAndUnits: 'world Z (m / Pa), 50 Hz',
  },
  {
    topic: '/camera/image_raw',
    direction: 'downward/forward cam → gate_vision / obstacle node',
    fields: '640×480 RGB frames + camera_info for gate & pylon detection',
    ros2Type: 'sensor_msgs/Image',
    frameAndUnits: 'camera_optical_frame, 30 Hz',
  },
  {
    topic: '/odom',
    direction: 'state_estimator → pid_controller, RL, RViz2 Path',
    fields: 'pose.position (x,y,z), orientation, twist (vx,vy,vz,p,q,r)',
    ros2Type: 'nav_msgs/Odometry',
    frameAndUnits: 'odom → base_link (REP-105), 100 Hz',
  },
  {
    topic: '/motor_cmd',
    direction: 'mixer / ESC bridge → motors & PlotJuggler',
    fields: 'data[0..3] rotor angular speeds (rad/s) or PWM [0..1]',
    ros2Type: 'std_msgs/Float32MultiArray',
    frameAndUnits: 'm0..m3 X-frame order, 250–400 Hz',
  },
  {
    topic: '/wind',
    direction: 'wind_node / GUI "Gust" → physics & RViz2 wind arrows',
    fields: 'vector (wx, wy, wz) ambient wind + gust turbulence',
    ros2Type: 'geometry_msgs/Vector3Stamped',
    frameAndUnits: 'world frame (m/s), 50 Hz',
  },
  {
    topic: '/gate_status',
    direction: 'gate_judge → planner, RL reward, GUI scoreboard',
    fields: 'gate_idx, cleared_count, rms_err_m, mission_phase, sample_ok',
    ros2Type: 'std_msgs/String (JSON contract)',
    frameAndUnits: '5 gates + air-sample relay state',
  },
  {
    topic: '/nn_residual_force',
    direction: 'aero_nn_node → pid_controller (feed-forward)',
    fields: 'force (fx_res, fy_res, fz_res), torque_yaw_res',
    ros2Type: 'geometry_msgs/WrenchStamped',
    frameAndUnits: 'base_link (N, N·m), 100 Hz',
  },
  {
    topic: '/estop',
    direction: 'GUI / safety switch → safety_shield (wins always)',
    fields: 'data: true kills motors / holds idle spin',
    ros2Type: 'std_msgs/Bool',
    frameAndUnits: 'Latched immediate motor cut',
  },
];

export const GUST_AI_PLAYBOOK: AiProblemSolutionRow[] = [
  {
    problem: 'Flight loop oscillates violently in wind or drops altitude during turns',
    aiOrAlgoSolution: 'Cascaded PID (Pos→Vel→Att→Rate) + Anti-Windup + Hover/Tilt FF',
    whenToUse: 'Any flying platform needing deterministic inner stability (<10% overshoot)',
    commonPitfallAndFix: 'I-term winds up while motors saturate → always clamp integrator when thrust hits 0 or 1',
  },
  {
    problem: 'Pylons, poles & wind shears make straight lines crash or waste battery',
    aiOrAlgoSolution: '3D Weighted A* (edge cost = distance + headwind drag + turbulence penalty)',
    whenToUse: 'Choosing safe low-energy corridors between gates, obstacles & sample relay pad',
    commonPitfallAndFix: 'Euclidean planner flies straight into a 7 m/s cross-gust → add wind-headwind penalty to edge weights',
  },
  {
    problem: 'Simple quadratic drag formula misses rotor blade flapping & wake interference',
    aiOrAlgoSolution: 'Residual Aerodynamics MLP / TCN trained on (state, motor_cmd) → ΔF, Δτ',
    whenToUse: 'After classical PID is tuned and flight logs show systematic wind force bias',
    commonPitfallAndFix: 'Training NN on raw total force breaks when mass changes → predict ONLY residual force ΔF',
  },
  {
    problem: 'Wind gusts push drone sideways faster than linear PID gains react',
    aiOrAlgoSolution: 'Deep RL (PPO / SAC) outputting collective thrust + body rates with DR',
    whenToUse: 'Flying aggressive 3D gate courses across sudden wind gusts & unseen turbulence',
    commonPitfallAndFix: 'Raw RL policy commands 100% flips or zero thrust → wrap output inside a hard Safety Shield clipper',
  },
  {
    problem: 'Controller trained on one airframe crashes on real hardware',
    aiOrAlgoSolution: 'Thrust-stand System ID (HX711 + ESP32) + Isaac Lab Domain Randomization',
    whenToUse: 'Bridging idealized simulator motor curves to real battery sag & ESC spin-up lag',
    commonPitfallAndFix: 'Ignoring battery voltage sag drops hover throttle mid-flight → measure voltage vs thrust curve',
  },
  {
    problem: 'Telemetry crashes are impossible to debug in one-line terminal prints',
    aiOrAlgoSolution: 'Fixed-frequency ROS 2 bags + PlotJuggler + 3D RViz2 wind MarkerArray',
    whenToUse: 'Every time step response overshoots >10% or a gate is clipped sideways',
    commonPitfallAndFix: 'Logging at irregular callback rates aliases motor lag → timestamp at fixed 200+ Hz physics ticks',
  },
];

export const WIND_GATE_SPECS: GateSpecRow[] = [
  {
    gateId: 'Gate 1 · Launch Arch',
    xyzMeters: '(4.0, 0.0, 1.5)',
    apertureM: '1.6 × 1.6 m',
    localWindHazard: 'Gentle steady crosswind (2.5 m/s +Y)',
    passCondition: 'Plane crossing along +X with center dist < 0.70 m',
  },
  {
    gateId: 'Gate 2 · High Ridge',
    xyzMeters: '(9.0, 2.5, 3.2)',
    apertureM: '1.5 × 1.5 m',
    localWindHazard: 'Altitude shear + rising climb gust (4.5 m/s)',
    passCondition: 'Climb +1.7 m around obstacle pylon; center < 0.65 m',
  },
  {
    gateId: 'Gate 3 · Canyon Shear',
    xyzMeters: '(14.0, -2.0, 2.4)',
    apertureM: '1.4 × 1.4 m',
    localWindHazard: 'Cross-gust corridor (6.0 m/s sinusoidal pulse)',
    passCondition: 'Survive 6 m/s lateral impulse & hold roll < 32°',
  },
  {
    gateId: 'Gate 4 · Sample Dip',
    xyzMeters: '(18.5, 1.0, 1.2)',
    apertureM: '1.5 × 1.5 m + Sample Pod',
    localWindHazard: 'Ground-effect swirl + obstacle tree pylon nearby',
    passCondition: 'Descend cleanly, snag/confirm air sample hover (0.4 s)',
  },
  {
    gateId: 'Gate 5 · Home Dive',
    xyzMeters: '(10.0, -3.2, 2.8) → Pad (0,0,0.2)',
    apertureM: '1.6 × 1.6 m',
    localWindHazard: 'Dryden turbulence tail-gust on descent to Home Pad',
    passCondition: 'Clear Gate 5 & touch down within 0.35 m of Home Pad',
  },
];

export const FORTRESS_WIND_EXPERIMENTS: FortressWindExperimentRow[] = [
  {
    condition: '0 m/s · No LiftDrag Plugin',
    dragPluginState: 'Disabled',
    steadyWindMS: '0.0 m/s',
    stepOvershootPct: '4.2%',
    rmsTrackingErrM: '0.08 m',
    flightOutcome: '5 / 5 gates — unrealistically slides forever when pitched level',
  },
  {
    condition: '0 m/s · LiftDrag + Rotor Drag ON',
    dragPluginState: 'Enabled',
    steadyWindMS: '0.0 m/s',
    stepOvershootPct: '6.8%',
    rmsTrackingErrM: '0.11 m',
    flightOutcome: '5 / 5 gates — natural aerodynamic braking appears',
  },
  {
    condition: '3 m/s Steady Crosswind',
    dragPluginState: 'Enabled + WindEffects',
    steadyWindMS: '3.0 m/s',
    stepOvershootPct: '9.4% (tuned PID)',
    rmsTrackingErrM: '0.24 m',
    flightOutcome: '4 / 5 – 5 / 5 gates (meets ≥4/5 steady target)',
  },
  {
    condition: '6 m/s Gusts + Turbulence',
    dragPluginState: 'Enabled + Sinusoid/Noise Wind',
    steadyWindMS: '6.0 m/s peak',
    stepOvershootPct: '24.5% (plain PID)',
    rmsTrackingErrM: '0.68 m',
    flightOutcome: '2 / 5 plain PID → 4 / 5 with PID+NN / RL Gust Rider',
  },
];

export const DRONE_FORTRESS_BREAKAGES: TroubleshootingRow[] = [
  {
    symptom: 'X3 quadcopter sits on the ground ignoring /cmd_vel Twist commands',
    cause: 'MulticopterVelocityControl starts disabled until its enableSubTopic receives true',
    fix: 'Publish std_msgs/Bool true on /X3/enable (or bridge it on launch before sending Twist)',
  },
  {
    symptom: 'Quadcopter flips violently at spawn in Gazebo Fortress',
    cause: 'Opposite CCW/CW turningDirection or wrong rotor joint direction (+1/-1) in SDF',
    fix: 'Verify motors 0,1 = CCW and 2,3 = CW with matching reaction torque signs in <rotorConfiguration>',
  },
  {
    symptom: 'WindEffects plugin appears to exert zero sideways push on the drone',
    cause: 'Model links have no aerodynamic LiftDrag / drag area configured so wind has nothing to push against',
    fix: 'Attach ignition-gazebo-lift-drag-system (or custom wind-drag force plugin) on fuselage & rotor plane',
  },
  {
    symptom: 'ROS 2 /imu/data and /odom run at wildly jittery dt in Fortress',
    cause: 'Physics max_step_size too coarse (e.g. 0.01 s) for 400 Hz attitude loop',
    fix: 'Set SDF <max_step_size>0.002</max_step_size> (500 Hz physics) and throttle IMU bridge cleanly',
  },
];

export const DRONE_SIM_COMPARE: DroneSimCompareRow[] = [
  {
    dimension: 'Official Quadrotor Model',
    gazeboFortress: 'OpenRobotics X3 UAV SDF (ignition-gazebo multicopter world)',
    mujoco: 'MuJoCo Menagerie skydio_x2 or bitcraze_crazyflie_2 MJCF',
  },
  {
    dimension: 'Aerodynamic Drag & Wind',
    gazeboFortress: 'ignition-gazebo-lift-drag-system + ignition-gazebo-wind-effects-system',
    mujoco: '<option density="1.2" viscosity="0.00002" wind="wx wy wz"/> + geom fluidcoef',
  },
  {
    dimension: 'Motor Dynamics',
    gazeboFortress: 'ignition-gazebo-multicopter-motor-model-system (timeConstantUp/Down)',
    mujoco: '<general> actuator thrust/torque mapping + 1st-order low-pass dyntype="filter"',
  },
  {
    dimension: 'Speed & Iteration',
    gazeboFortress: '~1×–4× real time with Ignition transport + ros_gz_bridge',
    mujoco: '5,000+ FPS headless — ideal for fast PID/NN/RL verification',
  },
  {
    dimension: 'Sensor & Topic Contract',
    gazeboFortress: 'Exact /imu/data, /odom, /wind, /motor_cmd via ros_gz_bridge',
    mujoco: 'Identical topics & shapes via Python WorldAdapter wrapper',
  },
];

export const PID_CASCADE_TUNING_TABLE: PidStageRow[] = [
  {
    loopLevel: '1. Body Rate Loop (Innermost)',
    inputError: 'e_ω = ω_cmd − ω_gyro (p, q, r)',
    outputCommand: 'Differential roll/pitch/yaw motor torques (τ_x, τ_y, τ_z)',
    rateHz: '250–400 Hz',
    tuningRule: 'Tune FIRST with props on safe bench/tether; raise Kp until fast snap, add Kd to kill wobble',
  },
  {
    loopLevel: '2. Attitude Loop',
    inputError: 'e_θ = (φ_des, θ_des, ψ_des) − IMU attitude',
    outputCommand: 'Desired angular rates ω_cmd (clamped ±6 rad/s)',
    rateHz: '100–200 Hz',
    tuningRule: 'Tune SECOND; pure P or tight PD so tilt follows smoothly without rate saturation',
  },
  {
    loopLevel: '3. Velocity + Drag FF Loop',
    inputError: 'e_v = v_des − v_odom (vx, vy, vz)',
    outputCommand: 'Desired acceleration → tilt angles (φ_des, θ_des) + thrust T',
    rateHz: '50–100 Hz',
    tuningRule: 'Tune THIRD; add hover FF (m·g) + quadratic drag/NN FF (F_aero) before I-term',
  },
  {
    loopLevel: '4. Position / Gate Loop (Outermost)',
    inputError: 'e_p = p_gate − p_odom',
    outputCommand: 'Desired velocity v_des (clamped to safe airspeed)',
    rateHz: '20–50 Hz',
    tuningRule: 'Tune LAST; raise Kp until 1 m step settles with <10% overshoot and zero ringing',
  },
];

export const DRONE_RL_OBS_ACTION: DroneRlSpaceRow[] = [
  { signal: 'Rel. Gate Position Error e_p', shape: '3', unit: 'm', rangeOrNorm: 'Δp to next gate & gate+1 preview / 5.0' },
  { signal: 'Body Velocity v_body', shape: '3', unit: 'm/s', rangeOrNorm: '[vx, vy, vz] / 8.0' },
  { signal: 'Attitude Rotation (g_body + sin/cos yaw)', shape: '5', unit: 'unitless', rangeOrNorm: 'Body-frame gravity vector + yaw sin/cos' },
  { signal: 'Body Angular Rates ω', shape: '3', unit: 'rad/s', rangeOrNorm: '[p, q, r] / 10.0 from /imu/data' },
  { signal: 'Previous Action a_{t-1}', shape: '4', unit: 'norm', rangeOrNorm: '[thrust_prev, p_cmd, q_cmd, r_cmd]' },
  { signal: 'Optional Wind / NN Force Est.', shape: '3', unit: 'N or m/s', rangeOrNorm: 'Part 6 residual /wind_est / 6.0' },
  { signal: 'Action Space (to Safety Shield)', shape: '4', unit: 'norm + rad/s', rangeOrNorm: '[collective_thrust [0,1], ω_x, ω_y, ω_z]' },
];

export const DRONE_RL_REWARD_TERMS: DroneRewardRow[] = [
  {
    term: 'Gate Progress',
    formula: '+k_prog · (‖p_{t-1} − p_gate‖ − ‖p_t − p_gate‖)',
    weight: '+12.0 / m',
    purpose: 'Pulls quadcopter cleanly along the minimum-drag gate line',
  },
  {
    term: 'Gate Clearance Bonus',
    formula: '+B_gate on positive gate plane crossing inside aperture',
    weight: '+45.0 / gate',
    purpose: 'Directly optimizes the ≥4/5 steady & ≥3/5 gust pass target',
  },
  {
    term: 'Tracking & Center Error',
    formula: '−k_dist · ‖p_t − p_ref‖',
    weight: '−1.2 · dt',
    purpose: 'Holds RMS tracking error below target bound inside crosswinds',
  },
  {
    term: 'Attitude & Spin Penalty',
    formula: '−k_tilt · (φ² + θ²) − k_rate · ‖ω‖²',
    weight: '−0.4 · dt',
    purpose: 'Prevents crazy acrobatic flipping or camera motion blur',
  },
  {
    term: 'Smoothness Penalty',
    formula: '−k_smooth · ‖a_t − a_{t-1}‖²',
    weight: '−0.35',
    purpose: 'Protects motors/ESCs from 400 Hz bang-bang chatter',
  },
  {
    term: 'Crash / Boundary Penalty',
    formula: '−C_crash on ground impact, obstacle hit, or |tilt| > 75°',
    weight: '−60.0',
    purpose: 'Terminates unsafe flights immediately rather than grazing obstacles',
  },
];

export const DRONE_DOMAIN_RAND: DroneDomainRandRow[] = [
  {
    parameter: 'Quadcopter Mass m',
    nominal: '0.85 kg (or 0.032 kg micro)',
    randomizedRange: '0.82× – 1.22× nominal',
    whyItMatters: 'Covers battery swap, air-sample pod payload & frame tolerance',
  },
  {
    parameter: 'Thrust Coefficient k_T',
    nominal: 'Measured Part 9 k_T',
    randomizedRange: '0.80× – 1.18× (battery sag)',
    whyItMatters: 'Handles LiPo voltage drop from 12.6 V full to 10.8 V under load',
  },
  {
    parameter: 'Quadratic Drag C_d · A',
    nominal: '0.065 m² equivalent',
    randomizedRange: '0.50× – 1.80× per episode',
    whyItMatters: 'Prevents overfitting to one idealized airfoil/body drag shape',
  },
  {
    parameter: 'Motor Time Constant τ_m',
    nominal: '0.025 s up / 0.045 s down',
    randomizedRange: '0.015 s – 0.065 s',
    whyItMatters: 'Reflects real ESC spin-up delay and slower aerodynamic spin-down',
  },
  {
    parameter: 'Wind Field (Steady + Gusts)',
    nominal: '0 – 6 m/s + Dryden turb.',
    randomizedRange: '0 – 7.5 m/s random 3D azimuth + step pulses',
    whyItMatters: 'Trains Gust Rider to reject unseen gusts without failing steady gates',
  },
];

export const DRONE_RL_FAILURES: TroubleshootingRow[] = [
  {
    symptom: 'Quadcopter climbs to ceiling forever or hovers safely far before Gate 1',
    cause: 'Alive/survival reward too large compared to gate-progress reward',
    fix: 'Remove unconditional alive bonus; reward delta-distance progress + gate crossing only',
  },
  {
    symptom: 'Policy bangs motors 0 ↔ 100% at every step ("chattering flight")',
    cause: 'Missing action-delta penalty and motor-lag filter in training env',
    fix: 'Add −0.35·‖a_t − a_{t-1}‖² smoothness penalty + 1st-order motor lag τ_m inside env',
  },
  {
    symptom: 'Policy cuts thrust to zero near wind gusts and flips inverted',
    cause: 'No Safety Shield clipping min thrust and max commanded body rates',
    fix: 'Enforce Safety Shield: thrust ∈ [0.18, 0.92], |ω_xy| ≤ 4.5 rad/s, tilt cutoff → auto-level',
  },
  {
    symptom: 'Agent flies great in 0 m/s wind then tumbles immediately at 5 m/s',
    cause: 'Wind added at full 6 m/s on Episode 1 before hover & gate basics stabilized',
    fix: 'Use 4-stage curriculum: Hover → Waypoints → 5-Gate Calm → Gusts & Turbulence',
  },
];

export const DRONE_HARDWARE_TIERS: DroneHardwareTierRow[] = [
  {
    stage: 'Step 1 (MANDATORY FIRST) · Static Thrust Stand',
    rigOrPlatform: 'ESP32-S3 + HX711 24-bit Load Cell Amp (5 kg beam) + Clamp Fixture',
    sensorsAndActuators: '1× brushless motor + 20A BLHeli ESC (or coreless + MOSFET) + INA219 current/volt + optical RPM',
    containmentAndSafety: 'Bolted solidly to wooden/aluminum bench, clear polycarbonate blast shield, 15 A fuse + physical battery cutoff',
    purpose: 'Measure Thrust vs PWM/RPM (k_T), motor step lag τ_m, current draw & LiPo voltage sag with ZERO free-flight crash risk',
  },
  {
    stage: 'Step 2 (Optional) · Netted ESP-Drone Micro Rig',
    rigOrPlatform: 'Espressif ESP-Drone (ESP32-S2/S3 + MPU-6050 + PMW3901/VL53L1X) with full prop guards',
    sensorsAndActuators: '4× micro brushed/brushless motors, onboard IMU + barometer/ToF, Wi-Fi telemetry',
    containmentAndSafety: 'FLOWN ONLY INSIDE A CLOSED SAFETY NET/CAGE with full 360° prop guards & dual-operator hardware kill switch',
    purpose: 'Validate real PID gains, hover throttle & step response safely inside a netted indoor test box',
  },
  {
    stage: 'Companion Logger · Raspberry Pi Ground/Tether Node',
    rigOrPlatform: 'Raspberry Pi 4/5 running ROS 2 Humble + cfclient / PlotJuggler bridge',
    sensorsAndActuators: 'Receives ESP32 UDP/Serial /imu/data, /motor_cmd & logs 200+ Hz CSV bags for Part 10 calibration',
    containmentAndSafety: 'Remains outside net/cage during Step 2 flights; handles ONNX/NN inference & box-fan gust tests',
    purpose: 'Produces real hardware CSV logs to compare directly against Isaac Sim + Pegasus / MuJoCo',
  },
];

export const DRONE_BOM_PARTS: DroneBomRow[] = [
  {
    subsystem: 'Thrust Stand MCU & Load Cell',
    partType: 'ESP32-S3 DevKit + 5 kg Strain Gauge + HX711 Amp',
    keySpec: 'Calibrated with known 100 g / 500 g test weights; 80 SPS HX711 conversion mode',
    interfaceBus: 'ESP32 GPIO (DOUT/SCK) + USB-UART 115200+',
  },
  {
    subsystem: 'Propulsion Test Pair',
    partType: '2204/2205 Brushless Motor + 20 A ESC + 5" Prop (or 8520 coreless)',
    keySpec: 'Mounted puller-down or lever arm on thrust block; balanced prop before spin-up',
    interfaceBus: '50 Hz–400 Hz PWM / DShot300 from ESP32 LEDC/RMT',
  },
  {
    subsystem: 'Current & Voltage Sensor',
    partType: 'INA219 / INA226 I²C Shunt Monitor (or Hall current sensor)',
    keySpec: 'Logs voltage sag (V_bat) & amps (I_motor) alongside thrust N',
    interfaceBus: 'I²C (400 kHz) to ESP32',
  },
  {
    subsystem: 'Optional Flight Kit',
    partType: 'Espressif ESP-Drone (ESP32-S2/S3) + Full Prop Guards',
    keySpec: 'MPU-6050 IMU + PMW3901 flow + VL53L1X range / MS5611 baro; <110 g AUW',
    interfaceBus: 'Wi-Fi UDP ↔ Raspberry Pi ROS 2 / cfclient',
  },
  {
    subsystem: 'LiPo Battery Safety Kit',
    partType: '2S/3S LiPo + LiPo-Safe Fireproof Bag + Cell Checker + 15 A Fuse',
    keySpec: 'Storage charge 3.80–3.85 V/cell; strict 3.50 V/cell cutoff under load',
    interfaceBus: 'XT30/XT60 + Inline Fuse + Kill Switch',
  },
];

export const DRONE_SIM_REAL_GAPS: DroneSimRealGapRow[] = [
  {
    metric: 'Thrust coefficient k_T (N per (krpm)²)',
    nominalSimValue: '8.55 × 10⁻⁶ N/(rad/s)²',
    thrustStandOrBenchValue: 'Measured from HX711 thrust sweep (typically 12–18% lower at high RPM)',
    physicalCause: 'Blade tip vortex stall & prop flex at high throttle',
    calibrationFix: 'Fit quadratic + saturation curve to Pegasus / Isaac Lab rotor model',
  },
  {
    metric: 'Motor spin-up / spin-down lag τ_m',
    nominalSimValue: '0.012 s up / 0.025 s down',
    thrustStandOrBenchValue: '0.032 s up / 0.068 s down (measured on step PWM test)',
    physicalCause: 'Rotor rotational inertia & unbraked ESC freewheeling',
    calibrationFix: 'Set Gazebo/MuJoCo asymmetric time constants & Isaac Lab DR [0.02, 0.075] s',
  },
  {
    metric: 'Hover throttle under battery sag',
    nominalSimValue: 'Fixed 48% throttle',
    thrustStandOrBenchValue: '49% fresh (12.5 V) → 58% near end of flight (10.8 V)',
    physicalCause: 'LiPo internal resistance drop reduces max RPM per throttle unit',
    calibrationFix: 'Add voltage-scaled thrust gain (V_bat / V_nom) inside Python, MuJoCo & Isaac Lab',
  },
  {
    metric: 'Induced lateral rotor drag d_1',
    nominalSimValue: '0.00 (X3 default without LiftDrag)',
    thrustStandOrBenchValue: 'Measured from box-fan lateral force on stand',
    physicalCause: 'Blade-flapping drag opposes sideways velocity linearly with speed',
    calibrationFix: 'Enable MuJoCo viscosity + Isaac Lab linear+quadratic body drag',
  },
];

export const PEGASUS_ISAAC_BREAKAGES: TroubleshootingRow[] = [
  {
    symptom: 'Pegasus Simulator fails to load with API attribute errors in Isaac Sim',
    cause: 'Version mismatch between Pegasus Simulator extension and Isaac Sim release',
    fix: 'Pin exact matching pair: Pegasus Simulator v5.1.0 with Isaac Sim 5.1.0 (or v4.2.0 ↔ 4.2.0)',
  },
  {
    symptom: 'Isaac Lab built-in quadcopter task name throws KeyError on launch',
    cause: 'Wrong Gym environment ID (e.g., guessing v1 or Manager-v0)',
    fix: 'Use verified built-in Direct workflow ID: Isaac-Quadcopter-Direct-v0 (Crazyflie base)',
  },
  {
    symptom: 'Zero aerodynamic drag on quadcopter inside PhysX / Isaac Sim',
    cause: 'PhysX rigid bodies do not add air drag or wind unless applied explicitly via Python step',
    fix: 'Compute F_drag = -0.5*rho*Cd*A*|v_rel|*v_rel - d_rotor*v_rel and apply via set_external_force_and_torque',
  },
  {
    symptom: 'Policy succeeds in Isaac Lab 4,096 envs then fails MuJoCo sim2sim check',
    cause: 'Observation axis frame mismatch (world velocity vs body velocity) or missing Safety Shield',
    fix: 'Assert identical body-frame obs ordering + Safety Shield wrapper before exporting ONNX',
  },
];

export const WIND_TUNNEL_REPORT_DATA: WindTunnelReportRow[] = [
  {
    windSpeedMS: '0.0 m/s (Calm)',
    pidErrM: '0.09 m',
    pidPlusNnErrM: '0.07 m',
    rlPolicyErrM: '0.07 m',
    gatesCleared: '5 / 5 (All)',
  },
  {
    windSpeedMS: '3.0 m/s (Steady)',
    pidErrM: '0.24 m',
    pidPlusNnErrM: '0.14 m',
    rlPolicyErrM: '0.11 m',
    gatesCleared: 'PID 4/5 · PID+NN 5/5 · RL 5/5',
  },
  {
    windSpeedMS: '5.0 m/s (Cross Gust)',
    pidErrM: '0.52 m',
    pidPlusNnErrM: '0.26 m',
    rlPolicyErrM: '0.16 m',
    gatesCleared: 'PID 3/5 · PID+NN 4/5 · RL 5/5',
  },
  {
    windSpeedMS: '6.5 m/s (Peak Turbulence)',
    pidErrM: '0.94 m (clip risk)',
    pidPlusNnErrM: '0.43 m',
    rlPolicyErrM: '0.23 m',
    gatesCleared: 'PID 2/5 · PID+NN 3/5 · RL 4/5 (PASS ≥3/5)',
  },
];

export const GUST_RIDER_RUBRIC: RubricRow[] = [
  {
    criterion: 'Part 0–1 · Drag/PID Physics & Python 6-DoF Drone Sim',
    details: 'Hover thrust, quadratic drag, rotor drag, motor lag & battery sag proven in pure-Python 6-DoF sim with zero ROS',
    points: 15,
  },
  {
    criterion: 'Part 2–4 · ROS 2 Humble, Gazebo Fortress X3 & MuJoCo Fluid/Wind',
    details: 'Locked topics (/wind, /motor_cmd, /gate_status), RViz2 wind MarkerArray + 5 gates, 0/3/6 m/s Fortress table & MuJoCo cross-check',
    points: 20,
  },
  {
    criterion: 'Part 5–6 · Cascaded PID (<10% Overshoot), Wind A* & Residual Aero NN',
    details: '4-loop PID + anti-windup passes ≥4/5 steady gates; residual NN lowers force prediction error on unseen wind profiles',
    points: 20,
  },
  {
    criterion: 'Part 7 · RL "Gust Rider" (PPO/SAC) + Safety Shield',
    details: 'Curriculum + DR policy clears ≥3/5 gust gates and outperforms Part 5 PID+NN under unseen turbulence without reward hacking',
    points: 15,
  },
  {
    criterion: 'Part 8 · Live 3D GUI, PID Sliders, Gust Button & PlotJuggler',
    details: 'Live PID gain sliders, 4 motor bars, wind arrow, gate scoreboard, working "Gust" impulse button & PlotJuggler config',
    points: 10,
  },
  {
    criterion: 'Part 9 · Thrust Stand System ID & LiPo Safety Protocol',
    details: 'Step 1 ESP32 + HX711 bench thrust curve, motor lag τ_m & voltage sag measured safely within tolerance + Go/No-Go checklist',
    points: 10,
  },
  {
    criterion: 'Part 10 · Isaac Sim/Pegasus + Isaac Lab & "Wind Tunnel Report"',
    details: 'Calibrated Pegasus/Isaac-Quadcopter-Direct-v0 4096-env RL, MuJoCo sim2sim check & one-page Wind Tunnel Report',
    points: 10,
  },
];

export const GUST_RIDER_RESOURCES: ResourceLink[] = [
  {
    title: 'Gazebo Fortress Multicopter Control & LiftDrag Docs',
    description: 'Official X3 multicopter motor model, MulticopterVelocityControl, LiftDrag, and WindEffects SDF plugins',
    url: 'https://gazebosim.org/docs/fortress/',
  },
  {
    title: 'Google DeepMind MuJoCo Menagerie & Fluid Drag Model',
    description: 'Official skydio_x2 / bitcraze_crazyflie_2 MJCF quadrotor assets + <option density viscosity wind/> reference',
    url: 'https://mujoco.readthedocs.io/en/stable/modeling.html',
  },
  {
    title: 'ROS 2 Humble & REP-105 Frame Conventions',
    description: 'Official rclpy nodes, Vector3Stamped /wind contract, Odometry, and RViz2 MarkerArray visualization',
    url: 'https://docs.ros.org/en/humble/',
  },
  {
    title: 'Stable-Baselines3 & Farama Gymnasium',
    description: 'PPO/SAC policy training for Gust Rider collective thrust + body-rate control',
    url: 'https://stable-baselines3.readthedocs.io/en/master/',
  },
  {
    title: 'PlotJuggler ROS 2 Time-Series Inspector',
    description: 'Synchronized multi-plot monitoring of position error, attitude tracking, motor commands & wind gusts',
    url: 'https://wiki.ros.org/plotjuggler',
  },
  {
    title: 'Espressif Official ESP-Drone Repository',
    description: 'ESP32 / ESP32-S2 / ESP32-S3 flight-controller firmware, MPU6050 fusion & PMW3901 optical flow support',
    url: 'https://github.com/espressif/esp-drone',
  },
  {
    title: 'Pegasus Simulator (Isaac Sim Multirotor Framework)',
    description: 'Pegasus Simulator v5.1.0 for Isaac Sim 5.1.0 multirotor dynamics, PX4/ROS 2 & custom wind forces',
    url: 'https://pegasussimulator.github.io/PegasusSimulator/',
  },
  {
    title: 'NVIDIA Isaac Lab & Isaac-Quadcopter-Direct-v0',
    description: 'GPU-parallel DirectRLEnv quadcopter baseline for 4,096-env gust training and ONNX export',
    url: 'https://isaac-sim.github.io/IsaacLab/main/index.html',
  },
];

// ============================================================================
// Pure Physics, Control, Planning & Validation Helpers (Tested via node:test)
// ============================================================================

export function computeHoverOmega(massKg: number, thrustCoeffK: number, g = 9.81): number {
  if (massKg <= 0 || thrustCoeffK <= 0) {
    throw new Error('massKg and thrustCoeffK must be positive');
  }
  // 4 * k_T * omega^2 = m * g  => omega_hover = sqrt(m * g / (4 * k_T))
  return Math.sqrt((massKg * g) / (4 * thrustCoeffK));
}

export function computeQuadraticDragForce(params: {
  vxMS: number;
  vyMS: number;
  vzMS: number;
  windXMS: number;
  windYMS: number;
  windZMS: number;
  rhoKgM3?: number;
  cd?: number;
  areaM2?: number;
  rotorLinearDrag?: number;
}): { fxN: number; fyN: number; fzN: number; speedRelMS: number } {
  const rho = params.rhoKgM3 ?? 1.225;
  const cd = params.cd ?? 1.1;
  const area = params.areaM2 ?? 0.055;
  const d1 = params.rotorLinearDrag ?? 0.14;

  const vrx = params.vxMS - params.windXMS;
  const vry = params.vyMS - params.windYMS;
  const vrz = params.vzMS - params.windZMS;
  const speedRelMS = Math.hypot(vrx, vry, vrz);

  const quadFactor = -0.5 * rho * cd * area * speedRelMS;
  return {
    fxN: quadFactor * vrx - d1 * vrx,
    fyN: quadFactor * vry - d1 * vry,
    fzN: quadFactor * vrz - d1 * vrz,
    speedRelMS,
  };
}

export function computeMotorLagStep(
  omegaPrev: number,
  omegaCmd: number,
  tauUpS: number,
  tauDownS: number,
  dt: number
): number {
  const tau = omegaCmd >= omegaPrev ? Math.max(tauUpS, 1e-4) : Math.max(tauDownS, 1e-4);
  const alpha = Math.min(1, Math.max(0, dt / (tau + dt)));
  return omegaPrev + alpha * (omegaCmd - omegaPrev);
}

export interface PidState {
  integral: number;
  prevError: number;
}

export function updatePidWithAntiWindup(params: {
  error: number;
  dt: number;
  kp: number;
  ki: number;
  kd: number;
  uMin: number;
  uMax: number;
  feedForward?: number;
  state: PidState;
}): { output: number; nextState: PidState; saturated: boolean } {
  const dt = Math.max(params.dt, 1e-5);
  const ff = params.feedForward ?? 0;
  const deriv = (params.error - params.state.prevError) / dt;
  const candidateIntegral = params.state.integral + params.error * dt;

  const rawOutput = ff + params.kp * params.error + params.ki * candidateIntegral + params.kd * deriv;
  const clamped = Math.min(params.uMax, Math.max(params.uMin, rawOutput));
  const saturated = rawOutput !== clamped;

  // Conditional integration anti-windup: freeze integral if saturated in the same direction
  const pushingFurtherOut =
    (rawOutput > params.uMax && params.error > 0) ||
    (rawOutput < params.uMin && params.error < 0);

  const nextIntegral = pushingFurtherOut ? params.state.integral : candidateIntegral;

  return {
    output: clamped,
    nextState: {
      integral: nextIntegral,
      prevError: params.error,
    },
    saturated,
  };
}

export function simulateStepResponse1D(params: {
  targetM: number;
  massKg: number;
  kp: number;
  ki: number;
  kd: number;
  tauMotorS: number;
  windForceN: number;
  feedForwardForceN?: number;
  dt?: number;
  steps?: number;
}): {
  finalPosM: number;
  maxPosM: number;
  overshootPct: number;
  rmsErrorM: number;
} {
  const dt = params.dt ?? 0.01;
  const steps = params.steps ?? 400;
  let pos = 0;
  let vel = 0;
  let actForce = 0;
  let pidState: PidState = { integral: 0, prevError: params.targetM };
  let maxPosM = 0;
  let sumSqErr = 0;

  for (let i = 0; i < steps; i++) {
    const err = params.targetM - pos;
    const pid = updatePidWithAntiWindup({
      error: err,
      dt,
      kp: params.kp,
      ki: params.ki,
      kd: params.kd,
      uMin: -12,
      uMax: 12,
      feedForward: params.feedForwardForceN ?? 0,
      state: pidState,
    });
    pidState = pid.nextState;

    // 1st-order actuator lag + quadratic air damping
    actForce = computeMotorLagStep(actForce, pid.output, params.tauMotorS, params.tauMotorS * 1.5, dt);
    const drag = -0.35 * vel - 0.12 * Math.abs(vel) * vel;
    const accel = (actForce + params.windForceN + drag) / params.massKg;
    vel += accel * dt;
    pos += vel * dt;

    if (pos > maxPosM) maxPosM = pos;
    sumSqErr += (params.targetM - pos) ** 2;
  }

  const overshootPct =
    params.targetM > 0 ? Math.max(0, ((maxPosM - params.targetM) / params.targetM) * 100) : 0;

  return {
    finalPosM: Number(pos.toFixed(4)),
    maxPosM: Number(maxPosM.toFixed(4)),
    overshootPct: Number(overshootPct.toFixed(2)),
    rmsErrorM: Number(Math.sqrt(sumSqErr / steps).toFixed(4)),
  };
}

export function applyDroneSafetyShield(params: {
  thrustCmd: number;
  omegaXCmd: number;
  omegaYCmd: number;
  omegaZCmd: number;
  tiltRad: number;
  estopActive: boolean;
  minThrust?: number;
  maxThrust?: number;
  maxRateXY?: number;
  maxRateZ?: number;
  maxTiltRad?: number;
}): {
  thrust: number;
  omegaX: number;
  omegaY: number;
  omegaZ: number;
  shieldTriggered: boolean;
} {
  if (params.estopActive) {
    return { thrust: 0, omegaX: 0, omegaY: 0, omegaZ: 0, shieldTriggered: true };
  }
  const minT = params.minThrust ?? 0.18;
  const maxT = params.maxThrust ?? 0.92;
  const maxXY = params.maxRateXY ?? 4.5;
  const maxZ = params.maxRateZ ?? 2.5;
  const maxTilt = params.maxTiltRad ?? 1.15; // ~66 deg hard shield

  const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

  if (Math.abs(params.tiltRad) > maxTilt) {
    // Override wild flips back toward level while preserving safe hover thrust
    return {
      thrust: clamp(params.thrustCmd, 0.45, maxT),
      omegaX: 0,
      omegaY: 0,
      omegaZ: 0,
      shieldTriggered: true,
    };
  }

  const thrust = clamp(params.thrustCmd, minT, maxT);
  const omegaX = clamp(params.omegaXCmd, -maxXY, maxXY);
  const omegaY = clamp(params.omegaYCmd, -maxXY, maxXY);
  const omegaZ = clamp(params.omegaZCmd, -maxZ, maxZ);

  const shieldTriggered =
    thrust !== params.thrustCmd ||
    omegaX !== params.omegaXCmd ||
    omegaY !== params.omegaYCmd ||
    omegaZ !== params.omegaZCmd;

  return { thrust, omegaX, omegaY, omegaZ, shieldTriggered };
}

export function validateGustWindSplit(
  trainProfiles: string[],
  valProfiles: string[],
  testProfiles: string[]
): { valid: boolean; overlapCount: number; overlappingProfiles: string[] } {
  const trainSet = new Set(trainProfiles);
  const valSet = new Set(valProfiles);
  const overlapping = new Set<string>();

  for (const p of testProfiles) {
    if (trainSet.has(p) || valSet.has(p)) overlapping.add(p);
  }
  for (const p of valProfiles) {
    if (trainSet.has(p)) overlapping.add(p);
  }
  return {
    valid: overlapping.size === 0,
    overlapCount: overlapping.size,
    overlappingProfiles: [...overlapping],
  };
}

export function planMinWindCostGateRoute(
  windCostGrid: number[][],
  start: [number, number],
  goal: [number, number]
): { path: [number, number][]; totalCost: number } | null {
  const rows = windCostGrid.length;
  const cols = windCostGrid[0]?.length ?? 0;
  if (rows === 0 || cols === 0) return null;

  const key = (r: number, c: number) => `${r},${c}`;
  const isBlocked = (r: number, c: number) =>
    r < 0 || c < 0 || r >= rows || c >= cols || !Number.isFinite(windCostGrid[r][c]);

  if (isBlocked(start[0], start[1]) || isBlocked(goal[0], goal[1])) return null;

  const gScore = new Map<string, number>([[key(start[0], start[1]), 0]]);
  const cameFrom = new Map<string, [number, number]>();
  const open: Array<{ r: number; c: number; f: number }> = [
    { r: start[0], c: start[1], f: Math.abs(goal[0] - start[0]) + Math.abs(goal[1] - start[1]) },
  ];
  const closed = new Set<string>();
  const dirs: Array<[number, number]> = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  while (open.length > 0) {
    open.sort((a, b) => a.f - b.f);
    const cur = open.shift()!;
    const curKey = key(cur.r, cur.c);
    if (closed.has(curKey)) continue;
    closed.add(curKey);

    if (cur.r === goal[0] && cur.c === goal[1]) {
      const path: [number, number][] = [[goal[0], goal[1]]];
      let traceKey = curKey;
      while (cameFrom.has(traceKey)) {
        const prev = cameFrom.get(traceKey)!;
        path.push(prev);
        traceKey = key(prev[0], prev[1]);
      }
      path.reverse();
      return { path, totalCost: gScore.get(curKey)! };
    }

    const curG = gScore.get(curKey)!;
    for (const [dr, dc] of dirs) {
      const nr = cur.r + dr;
      const nc = cur.c + dc;
      if (isBlocked(nr, nc)) continue;
      const nKey = key(nr, nc);
      if (closed.has(nKey)) continue;

      const tentativeG = curG + windCostGrid[nr][nc];
      if (tentativeG < (gScore.get(nKey) ?? Infinity)) {
        cameFrom.set(nKey, [cur.r, cur.c]);
        gScore.set(nKey, tentativeG);
        const h = Math.abs(goal[0] - nr) + Math.abs(goal[1] - nc);
        open.push({ r: nr, c: nc, f: tentativeG + h });
      }
    }
  }
  return null;
}

export type DroneMissionPhase =
  | 'INIT'
  | 'TAKEOFF_HOVER'
  | 'AVOID_AND_FLY_GATES'
  | 'RETRIEVE_AIR_SAMPLE'
  | 'RETURN_PAD'
  | 'LAND_COMPLETE'
  | 'ESTOP_CUT';

export function advanceGateMission(input: {
  phase: DroneMissionPhase;
  estopActive: boolean;
  altitudeM: number;
  gatesCleared: number;
  totalGates: number;
  obstacleDistM: number;
  distToSampleM: number;
  distToHomePadM: number;
  sampleCollected: boolean;
}): {
  nextPhase: DroneMissionPhase;
  avoidanceOverride: boolean;
  sampleCollected: boolean;
} {
  if (input.estopActive) {
    return {
      nextPhase: 'ESTOP_CUT',
      avoidanceOverride: false,
      sampleCollected: input.sampleCollected,
    };
  }

  const avoidanceOverride = input.obstacleDistM < 0.85;

  if (input.phase === 'INIT') {
    return { nextPhase: 'TAKEOFF_HOVER', avoidanceOverride: false, sampleCollected: false };
  }
  if (input.phase === 'TAKEOFF_HOVER') {
    return {
      nextPhase: input.altitudeM >= 1.1 ? 'AVOID_AND_FLY_GATES' : 'TAKEOFF_HOVER',
      avoidanceOverride: false,
      sampleCollected: false,
    };
  }
  if (input.phase === 'AVOID_AND_FLY_GATES') {
    if (!input.sampleCollected && input.gatesCleared >= 4 && input.distToSampleM <= 0.45) {
      return {
        nextPhase: 'RETRIEVE_AIR_SAMPLE',
        avoidanceOverride,
        sampleCollected: false,
      };
    }
    if (input.sampleCollected && input.gatesCleared >= input.totalGates) {
      return { nextPhase: 'RETURN_PAD', avoidanceOverride, sampleCollected: true };
    }
    return {
      nextPhase: 'AVOID_AND_FLY_GATES',
      avoidanceOverride,
      sampleCollected: input.sampleCollected,
    };
  }
  if (input.phase === 'RETRIEVE_AIR_SAMPLE') {
    return {
      nextPhase: 'AVOID_AND_FLY_GATES',
      avoidanceOverride: false,
      sampleCollected: true,
    };
  }
  if (input.phase === 'RETURN_PAD') {
    return {
      nextPhase: input.distToHomePadM <= 0.35 && input.altitudeM <= 0.3 ? 'LAND_COMPLETE' : 'RETURN_PAD',
      avoidanceOverride,
      sampleCollected: true,
    };
  }
  return {
    nextPhase: input.phase,
    avoidanceOverride: false,
    sampleCollected: input.sampleCollected,
  };
}
