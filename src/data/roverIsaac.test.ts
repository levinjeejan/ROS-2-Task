import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  AI_PROBLEM_SOLUTION_MATRIX,
  FORTRESS_PATCH_EXPERIMENTS,
  ROVER_CONTRACTS,
  ROVER_PROPERTY_METADATA,
  ROVER_RUBRIC,
  ROVER_SECTIONS,
  RL_TRAINING_FAILURES,
  SLIP_HUNTER_TERRAIN_PATCHES,
  SLIP_REPORT_COMPARISON,
  advanceSampleMission,
  computeLongitudinalSlipRatio,
  computeRoverRlReward,
  estimateFrictionMuFromImuAndCurrent,
  planMinCostSlipPath,
  stepSkidSteerSlipModel,
  validateTerrainSplit,
} from './roverIsaacContent';
import { TASKS_REGISTRY, DEFAULT_TASK_ID } from './taskRegistry';
import {
  buildRoverIsaacBodyHtml,
  buildRoverIsaacStandaloneHtml,
} from '../utils/buildRoverIsaacHtml';

test('registry preserves mobile-rover-isaac #05 (Slip Hunter) across all 9 sheets', () => {
  assert.equal(DEFAULT_TASK_ID, 'space-inspector-gazebo');
  assert.equal(TASKS_REGISTRY.length, 9);
  assert.deepEqual(
    TASKS_REGISTRY.map((t) => t.id),
    [
      'space-inspector-gazebo',
      'humanoid-never-fall',
      'industrial-arm-wear-watcher',
      'drone-gust-rider',
      'mobile-rover-isaac',
      'space-inspector',
      'e-path-finder',
      'obstacle-avoidance',
      'drone-qr-code',
    ]
  );
  assert.ok(TASKS_REGISTRY[4].title.includes('Slip Hunter'));
});

test('rover rubric totals exactly 100 points and terrain/experiment/failure tables are populated', () => {
  const sum = ROVER_RUBRIC.reduce((acc, r) => acc + r.points, 0);
  assert.equal(sum, 100);
  assert.ok(RL_TRAINING_FAILURES.length >= 6);
  assert.ok(SLIP_HUNTER_TERRAIN_PATCHES.length >= 4);
  assert.ok(FORTRESS_PATCH_EXPERIMENTS.length >= 4);
  assert.ok(SLIP_REPORT_COMPARISON.length >= 4);
});

test('property metadata omits Assigned to, Status, Start-End Date, and time estimates', () => {
  const keys = ROVER_PROPERTY_METADATA.map((m) => m.key.toLowerCase());
  assert.ok(!keys.some((k) => k.includes('assigned') || k.includes('status') || k.includes('date') || k.includes('time')));
});

test('generated Slip Hunter HTML enforces zero time estimates, zero <img> tags, locked topics, and all required modules', () => {
  const body = buildRoverIsaacBodyHtml({ interactiveReactCheckboxes: true });
  const standalone = buildRoverIsaacStandaloneHtml();

  assert.ok(!body.includes('<img'), 'must have zero <img> tags');
  assert.ok(body.includes('Illustration —'));
  assert.ok(body.includes('Put your own screenshot here'));

  // No project duration / time-estimate wording anywhere
  const forbiddenTimeRegex = /\b(\d+\s*(hours?|hrs?|days?|weeks?|minutes?|mins?)|estimated\s*time|time\s*budget|day\s*[12])\b/i;
  assert.equal(forbiddenTimeRegex.test(body), false, 'body must not contain time estimates');

  // Topic contract consistency + exact Slip Hunter locked topics
  for (const row of ROVER_CONTRACTS) {
    assert.ok(body.includes(row.topic), `Missing contract topic ${row.topic}`);
  }
  for (const requiredTopic of ['/cmd_vel', '/wheel_ticks', '/imu/data', '/scan', '/odom', '/slip_estimate', '/mu_estimate']) {
    assert.ok(body.includes(requiredTopic), `Missing Slip Hunter topic ${requiredTopic}`);
  }

  // Verify Slip Hunter curriculum specifics & verified simulator tags
  assert.ok(body.includes('Slip Hunter'));
  assert.ok(body.includes('Traction Checkerboard'));
  assert.ok(body.includes('sim_node'));
  assert.ok(body.includes('odom_node'));
  assert.ok(body.includes('slip_detector'));
  assert.ok(body.includes('ignition-gazebo-diff-drive-system'));
  assert.ok(body.includes('ros-humble-ros-gz'));
  assert.ok(body.includes('condim=&quot;6&quot;') || body.includes('condim="6"'));
  assert.ok(body.includes('robot_localization'));
  assert.ok(body.includes('GRU / 1D-CNN'));
  assert.ok(body.includes('Gripmaster'));
  assert.ok(body.includes('Inject Ice Patch'));
  assert.ok(body.includes('PAA5100JE'));
  assert.ok(body.includes('KEEP LIQUIDS AWAY FROM ELECTRONICS'));
  assert.ok(body.includes('UsdPhysics.MaterialAPI'));
  assert.ok(body.includes('Isaac Sim 5.1'));
  assert.ok(body.includes('Isaac Lab 2.3'));
  assert.ok(body.includes('isaacsim.ros2.bridge'));
  assert.ok(body.includes('Slip Report'));
  assert.ok(body.includes('targets — tune'));
  assert.ok(body.includes('Any AI Problem'));
  assert.ok(body.includes('RETRIEVE_SAMPLE'));
  assert.ok(body.includes('Series Standard for All Future Projects'));
  assert.ok(AI_PROBLEM_SOLUTION_MATRIX.length >= 6);
  assert.ok(standalone.includes('Slip Hunter — Mobile Robot Project 1'));

  for (const s of ROVER_SECTIONS) {
    assert.ok(body.includes(`id="${s.id}"`), `Missing section anchor ${s.id}`);
  }
});

test('pure physics helpers verify tire slip ratio, gravel drift >= 0.40 m, and IMU+current mu estimate', () => {
  // Zero speed safety guard
  assert.equal(computeLongitudinalSlipRatio(0.08, 0, 0), 0);
  // Wheel spinning faster than chassis produces positive slip
  const kappa = computeLongitudinalSlipRatio(0.08, 18.0, 0.72);
  assert.ok(kappa > 0.4 && kappa <= 1.0);

  // IMU + motor current friction ID detects ice-like surface cleanly during wheelspin
  const iceEst = estimateFrictionMuFromImuAndCurrent({
    accelXMS2: 1.15,
    wheelOmegaRadS: 16.0,
    chassisVxMS: 0.35,
    wheelRadiusM: 0.08,
    motorCurrentA: 0.75,
    noLoadCurrentA: 0.4,
    nominalTorqueCurrentA: 3.2,
  });
  assert.equal(iceEst.isSlipping, true);
  assert.ok(iceEst.muEstimate >= 0.08 && iceEst.muEstimate <= 0.20, `expected ice mu ~0.12, got ${iceEst.muEstimate}`);

  // 4.0 second turning run on mu = 0.25 gravel must drift >= 0.40 m vs kinematic belief
  let state = {
    x: 0,
    y: 0,
    yaw: 0,
    vx: 0,
    omegaCmd: 0,
    wheelOmegaL: 12.0,
    wheelOmegaR: 18.0,
    wheelRadiusM: 0.08,
    trackWidthM: 0.36,
    massKg: 8.0,
    mu: 0.25,
    dt: 0.02,
  };
  let kx = 0;
  let ky = 0;
  let kyaw = 0;
  const vCmd = 0.5 * 0.08 * (12.0 + 18.0);
  const wKin = (0.08 * (18.0 - 12.0)) / 0.36;

  for (let i = 0; i < 200; i++) {
    kyaw += wKin * 0.02;
    kx += vCmd * Math.cos(kyaw) * 0.02;
    ky += vCmd * Math.sin(kyaw) * 0.02;
    const next = stepSkidSteerSlipModel(state);
    state = { ...state, x: next.x, y: next.y, yaw: next.yaw, vx: next.vx };
  }
  const drift = Math.hypot(kx - state.x, ky - state.y);
  assert.ok(drift >= 0.4, `Expected gravel drift >= 0.40 m, got ${drift.toFixed(3)} m`);
});

test('terrain-split validator rejects random/leaky splits and passes disjoint terrain layouts', () => {
  const clean = validateTerrainSplit(['carpet_a', 'tile_a'], ['sand_b'], ['ice_c', 'tile_c']);
  assert.equal(clean.valid, true);
  assert.equal(clean.overlapCount, 0);

  const leaky = validateTerrainSplit(['ice_patch_1', 'carpet_1'], ['sand_1'], ['ice_patch_1']);
  assert.equal(leaky.valid, false);
  assert.deepEqual(leaky.overlappingTerrains, ['ice_patch_1']);
});

test('pure RL reward helper rewards real progress and flags survival/spin hacking', () => {
  const clean = computeRoverRlReward({
    distPrevM: 4.0,
    distNowM: 3.96,
    headingErrRad: 0.05,
    kappaAvg: 0.1,
    actionDeltaNormSq: 0.01,
    energyNorm: 0.2,
    dt: 0.02,
    reachedGoal: false,
    collidedOrTipped: false,
  });
  assert.equal(clean.hackWarning, null);
  assert.ok(clean.reward > 5.0);

  const hacked = computeRoverRlReward({
    distPrevM: 4.0,
    distNowM: 4.0,
    headingErrRad: 0.0,
    kappaAvg: 0.7,
    actionDeltaNormSq: 0.0,
    dt: 0.02,
    reachedGoal: false,
    collidedOrTipped: false,
    survivalBonus: 0.5,
  });
  assert.ok(hacked.hackWarning !== null);
});

test('minimum-cost Weighted A* avoids obstacles and skirts high-slip ice/mud zone', () => {
  const grid: number[][] = [
    [1, 1, 1, 1, 1],
    [1, 8, 8, 4, 1],
    [1, Infinity, 8, 4, 1],
    [1, 8, 4, 4, 1],
    [1, 1, 1, 1, 1],
  ];
  const res = planMinCostSlipPath(grid, [2, 0], [2, 4]);
  assert.ok(res !== null);
  assert.equal(res.totalCost, 8);
  assert.ok(
    res.path.every(([r, c]) => grid[r][c] === 1),
    'Planner must take dry cost=1 perimeter instead of cost=8 ice or Infinity obstacle'
  );
  assert.deepEqual(res.path[0], [2, 0]);
  assert.deepEqual(res.path[res.path.length - 1], [2, 4]);
});

test('sample retrieval mission FSM handles obstacle avoidance, pickup dock, return home, and estop', () => {
  const s1 = advanceSampleMission({
    phase: 'PLAN_MIN_PATH',
    estopActive: false,
    pathReady: true,
    distToSampleM: 5.0,
    distToBaseM: 0.0,
    speedMS: 0.0,
    minLidarClearanceM: 1.5,
    sampleCollected: false,
  });
  assert.equal(s1.nextPhase, 'AVOID_AND_APPROACH');
  assert.equal(s1.avoidanceOverride, false);

  const s2 = advanceSampleMission({
    phase: 'AVOID_AND_APPROACH',
    estopActive: false,
    pathReady: true,
    distToSampleM: 1.2,
    distToBaseM: 3.8,
    speedMS: 0.4,
    minLidarClearanceM: 0.35,
    sampleCollected: false,
  });
  assert.equal(s2.nextPhase, 'AVOID_AND_APPROACH');
  assert.equal(s2.avoidanceOverride, true);

  const s3 = advanceSampleMission({
    phase: 'AVOID_AND_APPROACH',
    estopActive: false,
    pathReady: true,
    distToSampleM: 0.22,
    distToBaseM: 5.0,
    speedMS: 0.05,
    minLidarClearanceM: 0.9,
    sampleCollected: false,
  });
  assert.equal(s3.nextPhase, 'RETRIEVE_SAMPLE');

  const s4 = advanceSampleMission({
    phase: 'RETRIEVE_SAMPLE',
    estopActive: false,
    pathReady: true,
    distToSampleM: 0.22,
    distToBaseM: 5.0,
    speedMS: 0.02,
    minLidarClearanceM: 0.9,
    sampleCollected: false,
  });
  assert.equal(s4.nextPhase, 'RETURN_BASE');
  assert.equal(s4.sampleCollected, true);

  const s5 = advanceSampleMission({
    phase: 'RETURN_BASE',
    estopActive: false,
    pathReady: true,
    distToSampleM: 5.0,
    distToBaseM: 0.25,
    speedMS: 0.04,
    minLidarClearanceM: 1.0,
    sampleCollected: true,
  });
  assert.equal(s5.nextPhase, 'MISSION_COMPLETE');

  const estop = advanceSampleMission({
    phase: 'RETURN_BASE',
    estopActive: true,
    pathReady: true,
    distToSampleM: 5.0,
    distToBaseM: 0.5,
    speedMS: 0.5,
    minLidarClearanceM: 1.0,
    sampleCollected: true,
  });
  assert.equal(estop.nextPhase, 'ESTOP_HALT');
});
