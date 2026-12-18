import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  DRONE_RL_FAILURES,
  FORTRESS_WIND_EXPERIMENTS,
  GUST_AI_PLAYBOOK,
  GUST_RIDER_CONTRACTS,
  GUST_RIDER_PROPERTY_METADATA,
  GUST_RIDER_RUBRIC,
  GUST_RIDER_SECTIONS,
  WIND_GATE_SPECS,
  WIND_TUNNEL_REPORT_DATA,
  advanceGateMission,
  applyDroneSafetyShield,
  computeHoverOmega,
  computeMotorLagStep,
  computeQuadraticDragForce,
  planMinWindCostGateRoute,
  simulateStepResponse1D,
  updatePidWithAntiWindup,
  validateGustWindSplit,
} from './gustRiderContent';
import { DEFAULT_TASK_ID, TASKS_REGISTRY } from './taskRegistry';
import {
  buildGustRiderBodyHtml,
  buildGustRiderStandaloneHtml,
} from '../utils/buildGustRiderHtml';

test('registry preserves drone-gust-rider #06 (Gust Rider) alongside #07 (Wear Watcher) across all 7 sheets', () => {
  assert.equal(DEFAULT_TASK_ID, 'industrial-arm-wear-watcher');
  assert.equal(TASKS_REGISTRY.length, 7);
  assert.equal(TASKS_REGISTRY[1].id, 'drone-gust-rider');
  assert.ok(TASKS_REGISTRY[1].title.includes('Gust Rider'));
});

test('gust rider rubric totals exactly 100 points and key tables are populated', () => {
  const sum = GUST_RIDER_RUBRIC.reduce((acc, r) => acc + r.points, 0);
  assert.equal(sum, 100);
  assert.equal(WIND_GATE_SPECS.length, 5);
  assert.ok(FORTRESS_WIND_EXPERIMENTS.length >= 4);
  assert.ok(DRONE_RL_FAILURES.length >= 4);
  assert.ok(WIND_TUNNEL_REPORT_DATA.length >= 4);
  assert.ok(GUST_AI_PLAYBOOK.length >= 6);
});

test('property metadata omits Assigned to, Status, Start-End Date, and time estimates', () => {
  const keys = GUST_RIDER_PROPERTY_METADATA.map((m) => m.key.toLowerCase());
  assert.ok(!keys.some((k) => k.includes('assigned') || k.includes('status') || k.includes('date') || k.includes('time')));
});

test('generated Gust Rider HTML enforces zero time estimates, zero <img> tags, locked topics, and verified tools', () => {
  const body = buildGustRiderBodyHtml({ interactiveReactCheckboxes: true });
  const standalone = buildGustRiderStandaloneHtml();

  assert.ok(!body.includes('<img'), 'must have zero <img> tags');
  assert.ok(body.includes('Illustration —'));
  assert.ok(body.includes('Put your own screenshot here'));

  // Zero duration/time-estimate wording anywhere
  const forbiddenTimeRegex = /\b(\d+\s*(hours?|hrs?|days?|weeks?|minutes?|mins?)|estimated\s*time|time\s*budget|day\s*[12])\b/i;
  assert.equal(forbiddenTimeRegex.test(body), false, 'body must not contain time estimates');

  // Locked contract topics
  for (const row of GUST_RIDER_CONTRACTS) {
    assert.ok(body.includes(row.topic), `Missing contract topic ${row.topic}`);
  }
  for (const requiredTopic of ['/cmd_vel', '/cmd_attitude', '/imu/data', '/odom', '/motor_cmd', '/wind', '/gate_status']) {
    assert.ok(body.includes(requiredTopic), `Missing Gust Rider topic ${requiredTopic}`);
  }

  // Verified technical strings & curriculum specifics
  assert.ok(body.includes('Gust Rider'));
  assert.ok(body.includes('dynamics_node'));
  assert.ok(body.includes('state_estimator'));
  assert.ok(body.includes('pid_controller'));
  assert.ok(body.includes('wind_node'));
  assert.ok(body.includes('gate_judge'));
  assert.ok(body.includes('ignition-gazebo-multicopter-motor-model-system'));
  assert.ok(body.includes('ignition-gazebo-multicopter-control-system'));
  assert.ok(body.includes('ignition-gazebo-lift-drag-system'));
  assert.ok(body.includes('ignition-gazebo-wind-effects-system'));
  assert.ok(body.includes('skydio_x2'));
  assert.ok(body.includes('bitcraze_crazyflie_2'));
  assert.ok(body.includes('espressif/esp-drone'));
  assert.ok(body.includes('HX711'));
  assert.ok(body.includes('Pegasus Simulator v5.1.0'));
  assert.ok(body.includes('Isaac-Quadcopter-Direct-v0'));
  assert.ok(body.includes('Wind Tunnel Report'));
  assert.ok(body.includes('targets — tune') || body.includes('targets &mdash; tune'));
  assert.ok(standalone.includes('Gust Rider — Drone Project 2'));

  for (const s of GUST_RIDER_SECTIONS) {
    assert.ok(body.includes(`id="${s.id}"`), `Missing section anchor ${s.id}`);
  }
});

test('pure aerodynamics helpers confirm 4x quadratic drag scaling, hover omega, and asymmetric motor lag', () => {
  const wHover = computeHoverOmega(0.85, 8.54858e-6);
  assert.ok(wHover > 400 && wHover < 600, `Unexpected hover omega ${wHover}`);

  const d3 = computeQuadraticDragForce({
    vxMS: 0,
    vyMS: 0,
    vzMS: 0,
    windXMS: 3.0,
    windYMS: 0,
    windZMS: 0,
    rotorLinearDrag: 0,
  });
  const d6 = computeQuadraticDragForce({
    vxMS: 0,
    vyMS: 0,
    vzMS: 0,
    windXMS: 6.0,
    windYMS: 0,
    windZMS: 0,
    rotorLinearDrag: 0,
  });
  // Doubling wind speed quadruples pure quadratic drag force
  assert.ok(Math.abs(d6.fxN / d3.fxN - 4.0) < 1e-6);
  assert.ok(d6.fxN > 0, 'Tailwind along +X pushes stationary quad along +X');

  // Spin-up is faster than spin-down when tau_up < tau_down
  const up = computeMotorLagStep(100, 500, 0.02, 0.06, 0.01);
  const down = computeMotorLagStep(500, 100, 0.02, 0.06, 0.01);
  assert.ok(Math.abs(up - 100) > Math.abs(500 - down));
});

test('cascaded PID anti-windup and 1 m step tuning achieve < 10% overshoot and NN/FF cuts wind error', () => {
  // Verify conditional integration freezes integral when saturated
  const sat = updatePidWithAntiWindup({
    error: 5.0,
    dt: 0.05,
    kp: 4.0,
    ki: 2.0,
    kd: 0.0,
    uMin: -10,
    uMax: 10,
    state: { integral: 1.5, prevError: 5.0 },
  });
  assert.equal(sat.saturated, true);
  assert.equal(sat.output, 10);
  assert.equal(sat.nextState.integral, 1.5);

  // Tuned 1 m step response passes <10% overshoot
  const stepOk = simulateStepResponse1D({
    targetM: 1.0,
    massKg: 0.85,
    kp: 5.0,
    ki: 0.08,
    kd: 3.2,
    tauMotorS: 0.025,
    windForceN: 0,
    steps: 600,
  });
  assert.ok(stepOk.overshootPct < 10, `Expected <10% overshoot, got ${stepOk.overshootPct}%`);
  assert.ok(Math.abs(stepOk.finalPosM - 1.0) < 0.05, `Expected finalPosM near 1.0, got ${stepOk.finalPosM}`);

  // Feed-forward force compensation reduces steady wind tracking error
  const noFf = simulateStepResponse1D({
    targetM: 1.0,
    massKg: 0.85,
    kp: 4.5,
    ki: 0.4,
    kd: 3.4,
    tauMotorS: 0.025,
    windForceN: -1.8,
    feedForwardForceN: 0,
  });
  const withFf = simulateStepResponse1D({
    targetM: 1.0,
    massKg: 0.85,
    kp: 4.5,
    ki: 0.4,
    kd: 3.4,
    tauMotorS: 0.025,
    windForceN: -1.8,
    feedForwardForceN: 1.8,
  });
  assert.ok(withFf.rmsErrorM < noFf.rmsErrorM);
});

test('RL Safety Shield clips unsafe thrust/rates, enforces estop, and unseen-wind validator catches leakage', () => {
  const cut = applyDroneSafetyShield({
    thrustCmd: 0.9,
    omegaXCmd: 3.0,
    omegaYCmd: 0,
    omegaZCmd: 0,
    tiltRad: 0.1,
    estopActive: true,
  });
  assert.equal(cut.thrust, 0);
  assert.equal(cut.shieldTriggered, true);

  const clamped = applyDroneSafetyShield({
    thrustCmd: 1.4,
    omegaXCmd: 12.0,
    omegaYCmd: -9.0,
    omegaZCmd: 0.5,
    tiltRad: 0.3,
    estopActive: false,
  });
  assert.equal(clamped.thrust, 0.92);
  assert.equal(clamped.omegaX, 4.5);
  assert.equal(clamped.omegaY, -4.5);
  assert.equal(clamped.shieldTriggered, true);

  const cleanSplit = validateGustWindSplit(['steady_2ms', 'gust_sin_4ms'], ['turb_a'], ['dryden_unseen_6ms']);
  assert.equal(cleanSplit.valid, true);
  const leakySplit = validateGustWindSplit(['steady_2ms', 'gust_sin_4ms'], ['turb_a'], ['gust_sin_4ms']);
  assert.equal(leakySplit.valid, false);
});

test('3D wind-cost A* avoids pylons/shear gusts and mission FSM runs takeoff, gates, sample, and return pad', () => {
  const windGrid: number[][] = [
    [1, 1, 1, 1, 1],
    [1, 9, 9, 5, 1],
    [1, Infinity, 9, 5, 1],
    [1, 9, 5, 5, 1],
    [1, 1, 1, 1, 1],
  ];
  const route = planMinWindCostGateRoute(windGrid, [2, 0], [2, 4]);
  assert.ok(route !== null);
  assert.equal(route.totalCost, 8);
  assert.ok(route.path.every(([r, c]) => windGrid[r][c] === 1));

  const m1 = advanceGateMission({
    phase: 'TAKEOFF_HOVER',
    estopActive: false,
    altitudeM: 1.4,
    gatesCleared: 0,
    totalGates: 5,
    obstacleDistM: 2.0,
    distToSampleM: 14.0,
    distToHomePadM: 1.4,
    sampleCollected: false,
  });
  assert.equal(m1.nextPhase, 'AVOID_AND_FLY_GATES');

  const m2 = advanceGateMission({
    phase: 'AVOID_AND_FLY_GATES',
    estopActive: false,
    altitudeM: 1.2,
    gatesCleared: 4,
    totalGates: 5,
    obstacleDistM: 0.65,
    distToSampleM: 0.3,
    distToHomePadM: 18.0,
    sampleCollected: false,
  });
  assert.equal(m2.nextPhase, 'RETRIEVE_AIR_SAMPLE');
  assert.equal(m2.avoidanceOverride, true);
});
