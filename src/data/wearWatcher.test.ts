import assert from 'node:assert/strict';
import { test } from 'node:test';
import { DEFAULT_TASK_ID, TASKS_REGISTRY } from './taskRegistry';
import {
  ARM_RL_FAILURES,
  CELL_STATION_SPECS,
  FORTRESS_ARM_EXPERIMENTS,
  LAYOUT_BENCHMARK_TABLE,
  MAINTENANCE_PLAN_MATRIX,
  WEAR_AI_PLAYBOOK,
  WEAR_WATCHER_CONTRACTS,
  WEAR_WATCHER_PROPERTY_METADATA,
  WEAR_WATCHER_RUBRIC,
  WEAR_WATCHER_SECTIONS,
  accumulateJointWear,
  computeJerkLimitedProfile,
  computeStribeckFrictionTorque,
  optimizeCellLayout,
  stepGentleHandsPolicy,
  validateRulArmSplit,
} from './wearWatcherContent';
import {
  buildWearWatcherBodyHtml,
  buildWearWatcherStandaloneHtml,
} from '../utils/buildWearWatcherHtml';

test('registry puts industrial-arm-wear-watcher #07 (Wear Watcher) as default and preserves all 7 sheets', () => {
  assert.equal(DEFAULT_TASK_ID, 'industrial-arm-wear-watcher');
  assert.equal(TASKS_REGISTRY.length, 7);
  assert.equal(TASKS_REGISTRY[0].id, 'industrial-arm-wear-watcher');
  assert.ok(TASKS_REGISTRY[0].title.includes('Wear Watcher'));
});

test('wear watcher rubric totals exactly 100 points and domain tables are populated', () => {
  const sum = WEAR_WATCHER_RUBRIC.reduce((acc, r) => acc + r.points, 0);
  assert.equal(sum, 100);
  assert.equal(CELL_STATION_SPECS.length, 5);
  assert.equal(MAINTENANCE_PLAN_MATRIX.length, 6);
  assert.ok(FORTRESS_ARM_EXPERIMENTS.length >= 4);
  assert.ok(LAYOUT_BENCHMARK_TABLE.length >= 4);
  assert.ok(ARM_RL_FAILURES.length >= 4);
  assert.ok(WEAR_AI_PLAYBOOK.length >= 6);
});

test('property metadata omits Assigned to, Status, Start-End Date, and time estimates', () => {
  const keys = WEAR_WATCHER_PROPERTY_METADATA.map((m) => m.key.toLowerCase());
  assert.ok(
    !keys.some(
      (k) => k.includes('assigned') || k.includes('status') || k.includes('date') || k.includes('time')
    )
  );
});

test('generated Wear Watcher HTML enforces zero time estimates, zero <img> tags, locked topics, and verified tools', () => {
  const body = buildWearWatcherBodyHtml({ interactiveReactCheckboxes: true });
  const standalone = buildWearWatcherStandaloneHtml();

  assert.ok(!body.includes('<img'), 'must have zero <img> tags');
  assert.ok(body.includes('Illustration —'));
  assert.ok(body.includes('Put your own screenshot here'));

  // Zero duration/time-estimate wording anywhere
  const forbiddenTimeRegex =
    /\b(\d+\s*(hours?|hrs?|days?|weeks?|minutes?|mins?)|estimated\s*time|time\s*budget|day\s*[12])\b/i;
  assert.equal(forbiddenTimeRegex.test(body), false, 'body must contain zero time estimates');
  assert.equal(forbiddenTimeRegex.test(standalone), false, 'standalone must contain zero time estimates');

  // Explicit numeric target disclaimer
  assert.ok(body.includes('Targets &mdash; Tune'));

  // Locked ROS 2 contracts present
  for (const c of WEAR_WATCHER_CONTRACTS) {
    assert.ok(body.includes(c.topic), `Missing locked topic ${c.topic}`);
  }

  // Verified UR5e / Gazebo / MuJoCo / Isaac Sim toolchain IDs & portfolio deliverable present
  assert.ok(body.includes('ros-humble-gz-ros2-control'));
  assert.ok(body.includes('ur_simulation_gz'));
  assert.ok(body.includes('mujoco_ros2_control'));
  assert.ok(body.includes('universal_robots_ur5e'));
  assert.ok(body.includes('robotiq_2f85'));
  assert.ok(body.includes('isaac_moveit'));
  assert.ok(body.includes('Isaac-Reach-UR10-v0'));
  assert.ok(body.includes('Isaac-Lift-Cube-Franka-v0'));
  assert.ok(body.includes('Fast-Forward 10,000 Cycles'));
  assert.ok(body.includes('Maintenance Plan'));
  assert.ok(standalone.includes('industrial_arm_wear_watcher_checklist_v1'));

  // All section anchors match WEAR_WATCHER_SECTIONS
  for (const sec of WEAR_WATCHER_SECTIONS) {
    assert.ok(body.includes(`id="${sec.id}"`), `Missing section id="${sec.id}"`);
  }

  // Cover SVG must include explicit dimensions so flex header never collapses
  assert.ok(body.includes('width="235" height="155"'));
});

test('Stribeck friction captures breakaway peak and viscous rise', () => {
  const slow = computeStribeckFrictionTorque({
    velocityRadS: 0.01,
    torqueStaticNm: 2.0,
    torqueCoulombNm: 1.2,
    viscousCoeff: 0.2,
    vStribeckRadS: 0.08,
  });
  const mid = computeStribeckFrictionTorque({
    velocityRadS: 0.25,
    torqueStaticNm: 2.0,
    torqueCoulombNm: 1.2,
    viscousCoeff: 0.2,
    vStribeckRadS: 0.08,
  });
  const fast = computeStribeckFrictionTorque({
    velocityRadS: 2.5,
    torqueStaticNm: 2.0,
    torqueCoulombNm: 1.2,
    viscousCoeff: 0.2,
    vStribeckRadS: 0.08,
  });

  // Breakaway stiction > Coulomb mid dip, and high speed viscous > mid
  assert.ok(slow > mid);
  assert.ok(fast > mid);
  assert.equal(
    computeStribeckFrictionTorque({
      velocityRadS: 0,
      torqueStaticNm: 2.0,
      torqueCoulombNm: 1.2,
      viscousCoeff: 0.2,
    }),
    0
  );
});

test('accumulateJointWear monotonically increases friction, backlash, drift, and Miner damage', () => {
  const atZero = accumulateJointWear({
    cycles: 0,
    meanLoadNm: 30,
    angularTravelPerCycleRad: 2.2,
    wearCoeff: 1.0,
  });
  const at10k = accumulateJointWear({
    cycles: 10_000,
    meanLoadNm: 30,
    angularTravelPerCycleRad: 2.2,
    wearCoeff: 1.0,
  });
  const at20k = accumulateJointWear({
    cycles: 20_000,
    meanLoadNm: 30,
    angularTravelPerCycleRad: 2.2,
    wearCoeff: 1.0,
  });

  assert.equal(atZero.healthIndex, 1);
  assert.ok(at10k.frictionScale > atZero.frictionScale);
  assert.ok(at20k.backlashRad > at10k.backlashRad);
  assert.ok(at20k.tipDriftMm > at10k.tipDriftMm);
  assert.ok(at20k.minerDamageIndex > at10k.minerDamageIndex);
  assert.ok(at20k.healthIndex < at10k.healthIndex);
});

test('jerk-limited S-curve cuts peak inertial shock cleanly below unsmoothed step', () => {
  const sc = computeJerkLimitedProfile({
    distanceRad: 1.4,
    vMaxRadS: 2.2,
    aMaxRadS2: 5.0,
    jMaxRadS3: 24.0,
    inertiaKgM2: 1.8,
  });
  assert.ok(sc.durationS > 0.5);
  assert.ok(sc.shockRatioVsStep < 0.5);
});

test('optimizeCellLayout beats default stretched cell on cycle time, peak J2 torque, and clearance', () => {
  const defaultStations = [
    { id: 'conveyor', x: 0.68, y: -0.42 },
    { id: 'pick_bin', x: 0.72, y: 0.34 },
    { id: 'inspect', x: 0.12, y: -0.64 },
    { id: 'place_a', x: -0.58, y: -0.46 },
    { id: 'place_b', x: -0.64, y: 0.38 },
  ];
  const obstacles = [
    { x: -0.15, y: 0.32, radius: 0.08 },
    { x: 0.18, y: 0.34, radius: 0.08 },
  ];

  const { baseline, optimized } = optimizeCellLayout(defaultStations, obstacles, 1.5);
  assert.equal(optimized.feasible, true);
  assert.ok(optimized.minObstacleClearanceM >= 0.12);
  assert.ok(optimized.peakShoulderTorqueNm < baseline.peakShoulderTorqueNm);
  assert.ok(optimized.cycleTimeS < baseline.cycleTimeS);
  assert.ok(optimized.wearCostPerCycle < baseline.wearCostPerCycle);
});

test('validateRulArmSplit rejects overlapping arm IDs and accepts strictly disjoint splits', () => {
  const okRes = validateRulArmSplit(['arm1', 'arm2'], ['arm3'], ['arm4', 'arm5']);
  assert.equal(okRes.ok, true);
  assert.equal(okRes.overlap.length, 0);

  const leakRes = validateRulArmSplit(['arm1', 'arm2'], ['arm2'], ['arm4']);
  assert.equal(leakRes.ok, false);
  assert.deepEqual(leakRes.overlap, ['arm2']);
});

test('Gentle Hands adapts speed scale α safely, obeys E-stop immediately, and cuts wear vs fixed α=1', () => {
  const halted = stepGentleHandsPolicy({
    healthIndex: 0.9,
    maxJointTorqueNm: 20,
    torqueLimitNm: 60,
    estopActive: true,
    throughputPreference: 1.0,
    requestedAlpha: 1.0,
  });
  assert.equal(halted.halted, true);
  assert.equal(halted.safeAlpha, 0);

  const aged = stepGentleHandsPolicy({
    healthIndex: 0.35,
    maxJointTorqueNm: 38,
    torqueLimitNm: 60,
    estopActive: false,
    throughputPreference: 0.5,
    requestedAlpha: 0.95,
  });
  assert.equal(aged.halted, false);
  assert.ok(aged.safeAlpha >= 0.25 && aged.safeAlpha < 0.75);
  assert.ok(aged.stepWearIncrement < aged.baselineFixedWearIncrement);
  assert.ok(aged.wearReductionRatio > 0.3);
});
