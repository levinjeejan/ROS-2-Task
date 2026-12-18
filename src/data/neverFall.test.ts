import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  CLASSICAL_BALANCE_METRICS,
  GAZEBO_LEAN_EXPERIMENTS,
  HUMANOID_HARDWARE_LADDER,
  HUMANOID_RL_FAILURES,
  NEVER_FALL_AI_PLAYBOOK,
  NEVER_FALL_CONTRACTS,
  NEVER_FALL_PROPERTY_METADATA,
  NEVER_FALL_RUBRIC,
  NEVER_FALL_SECTIONS,
  PUSH_SURVIVAL_MATRIX,
  computeAcrobatStepReward,
  computeCapturePoint,
  computeZmpAndMargin,
  evaluateFallPredictorMetrics,
  planMinRiskFootstepPath,
  selectBalanceStrategy,
  stepPlanarLipmAnklePd,
  validatePushSplitDisjoint,
} from './neverFallContent';
import { DEFAULT_TASK_ID, TASKS_REGISTRY } from './taskRegistry';
import {
  buildNeverFallBodyHtml,
  buildNeverFallStandaloneHtml,
} from '../utils/buildNeverFallHtml';

test('registry preserves humanoid-never-fall #08 (Never Fall) across all 9 sheets', () => {
  assert.equal(DEFAULT_TASK_ID, 'space-inspector-gazebo');
  assert.equal(TASKS_REGISTRY.length, 9);
  assert.equal(TASKS_REGISTRY[1].id, 'humanoid-never-fall');
  assert.ok(TASKS_REGISTRY[1].title.includes('Never Fall'));
});

test('never fall rubric totals exactly 100 points and domain tables are complete', () => {
  const sum = NEVER_FALL_RUBRIC.reduce((acc, r) => acc + r.points, 0);
  assert.equal(sum, 100);
  assert.equal(NEVER_FALL_CONTRACTS.length, 8);
  assert.equal(PUSH_SURVIVAL_MATRIX.length, 8);
  assert.equal(HUMANOID_HARDWARE_LADDER.length, 3);
  assert.ok(GAZEBO_LEAN_EXPERIMENTS.length >= 4);
  assert.ok(CLASSICAL_BALANCE_METRICS.length >= 4);
  assert.ok(HUMANOID_RL_FAILURES.length >= 4);
  assert.ok(NEVER_FALL_AI_PLAYBOOK.length >= 6);
});

test('property metadata omits Assigned to, Status, Start-End Date, and time estimates', () => {
  const keys = NEVER_FALL_PROPERTY_METADATA.map((m) => m.key.toLowerCase());
  assert.ok(
    !keys.some(
      (k) => k.includes('assigned') || k.includes('status') || k.includes('date') || k.includes('time')
    )
  );
});

test('generated Never Fall HTML enforces zero time estimates, zero <img> tags, locked topics, verified tools, and honest limits', () => {
  const body = buildNeverFallBodyHtml({ interactiveReactCheckboxes: true });
  const standalone = buildNeverFallStandaloneHtml();

  assert.ok(!body.includes('<img'), 'must have zero <img> tags');
  assert.ok(body.includes('Illustration —'));
  assert.ok(body.includes('Put your own screenshot here'));

  const forbiddenTimeRegex = /\b(\d+\s*(hours?|hrs?|days?|weeks?|minutes?|mins?)|estimated\s*time|time\s*budget|day\s*[12])\b/i;
  assert.equal(forbiddenTimeRegex.test(body), false, 'body must not contain time estimates');
  assert.equal(forbiddenTimeRegex.test(standalone), false, 'standalone must not contain time estimates');

  // Locked 8 ROS 2 topics
  for (const c of NEVER_FALL_CONTRACTS) {
    assert.ok(body.includes(c.topic), `missing locked topic ${c.topic}`);
  }

  // Verified assets, licences, bridges, Isaac Lab task IDs & deliverable
  for (const needle of [
    'unitree_g1',
    'BSD-3-Clause',
    'mujoco_ros2_control',
    'Isaac-Velocity-Rough-G1-v0',
    'Isaac-Velocity-Flat-G1-v0',
    'Isaac-Velocity-Rough-H1-v0',
    'rsl_rl',
    'Survival Chart',
    'width="235" height="155"',
    'NOT guaranteed',
    'Gazebo Fortress Biped Walking Is Finicky',
    'Standard SB3 on 29-DoF Humanoids From Scratch',
    'targets',
  ]) {
    assert.ok(body.includes(needle), `missing required marker: ${needle}`);
  }

  // Every section ID exists in rendered body
  for (const sec of NEVER_FALL_SECTIONS) {
    assert.ok(body.includes(`id="${sec.id}"`), `missing section id ${sec.id}`);
  }

  assert.ok(standalone.startsWith('<!DOCTYPE html>'));
  assert.ok(standalone.includes('humanoid_never_fall_checklist_v1'));
});

test('computeZmpAndMargin reports inside/outside support accurately', () => {
  const safe = computeZmpAndMargin({
    comX: 0.0,
    comAccelX: 0.0,
    comHeightM: 0.72,
    supportMinX: -0.11,
    supportMaxX: 0.11,
  });
  assert.equal(safe.insideSupport, true);
  assert.ok(Math.abs(safe.signedMarginM - 0.11) < 1e-6);

  const tipping = computeZmpAndMargin({
    comX: 0.02,
    comAccelX: -2.5,
    comHeightM: 0.72,
    supportMinX: -0.11,
    supportMaxX: 0.11,
  });
  assert.equal(tipping.insideSupport, false);
  assert.ok(tipping.signedMarginM < 0);
});

test('computeCapturePoint & selectBalanceStrategy escalate ankle -> hip -> step', () => {
  const xi = computeCapturePoint(0.0, 0.55, 0.72);
  assert.ok(Math.abs(xi - 0.149) < 0.01);

  assert.equal(selectBalanceStrategy(0.05, 0.11), 'ankle');
  assert.equal(selectBalanceStrategy(0.14, 0.11), 'hip');
  assert.equal(selectBalanceStrategy(-0.22, 0.11), 'step');
});

test('stepPlanarLipmAnklePd falls open-loop and recovers small shove with ankle PD', () => {
  const openLoop = stepPlanarLipmAnklePd({
    durationS: 2.0,
    dt: 0.002,
    pushForceN: 35,
    pushStartS: 0.2,
    pushEndS: 0.35,
    kp: 0,
    kd: 0,
  });
  assert.equal(openLoop.fell, true);

  const tuned = stepPlanarLipmAnklePd({
    durationS: 3.0,
    dt: 0.002,
    pushForceN: 35,
    pushStartS: 0.2,
    pushEndS: 0.35,
    kp: 950,
    kd: 180,
  });
  assert.equal(tuned.fell, false);
  assert.ok(tuned.maxZmpAbsM <= 0.1101);
});

test('planMinRiskFootstepPath routes around obstacles and slick slope tiles', () => {
  const grid = [
    [1, 1, 1, 1, 1],
    [1, 20, Infinity, 20, 1],
    [1, 1, 1, 1, 1],
  ];
  const res = planMinRiskFootstepPath(grid, { x: 0, y: 1 }, { x: 4, y: 1 });
  assert.ok(res.path.length > 0);
  assert.ok(res.totalCost < 10);
  assert.ok(!res.path.some((p) => p.x === 2 && p.y === 1));
});

test('fall predictor metrics & disjoint push-episode split validator catch leakage', () => {
  const m = evaluateFallPredictorMetrics([1, 1, 1, 0, 0, 0], [1, 1, 1, 1, 0, 0]);
  assert.equal(m.recall, 1);
  assert.equal(m.precision, 0.75);
  assert.ok(Math.abs(m.falseAlarmRate - 1 / 3) < 1e-6);

  assert.deepEqual(validatePushSplitDisjoint(['ep1', 'ep2'], ['ep3'], ['ep4']), {
    ok: true,
    overlap: [],
  });
  const bad = validatePushSplitDisjoint(['ep1', 'ep2'], ['ep2', 'ep3'], ['ep3']);
  assert.equal(bad.ok, false);
  assert.deepEqual(bad.overlap.sort(), ['ep2', 'ep3']);
});

test('computeAcrobatStepReward penalizes kneeling and falling compared to upright tracking', () => {
  const good = computeAcrobatStepReward({
    uprightErrorSq: 0.0,
    velTrackingErrSq: 0.01,
    comHeightM: 0.72,
    targetComHeightM: 0.72,
    torqueNormSq: 0.2,
    actionRateSq: 0.05,
    footSlipSq: 0.0,
    fell: false,
  });
  const kneel = computeAcrobatStepReward({
    uprightErrorSq: 0.02,
    velTrackingErrSq: 0.4,
    comHeightM: 0.42,
    targetComHeightM: 0.72,
    torqueNormSq: 0.2,
    actionRateSq: 0.05,
    footSlipSq: 0.0,
    fell: false,
  });
  const fall = computeAcrobatStepReward({
    uprightErrorSq: 0.9,
    velTrackingErrSq: 1.0,
    comHeightM: 0.1,
    targetComHeightM: 0.72,
    torqueNormSq: 1.0,
    actionRateSq: 1.0,
    footSlipSq: 1.0,
    fell: true,
  });
  assert.ok(good > kneel);
  assert.ok(kneel > fall);
  assert.equal(fall, -15.0);
});
