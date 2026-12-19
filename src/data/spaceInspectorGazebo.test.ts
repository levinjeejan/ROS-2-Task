import assert from 'node:assert/strict';
import test from 'node:test';
import {
  SPACE_INSPECTOR_GZ_CHECKLIST_ITEMS,
  SPACE_INSPECTOR_GZ_CONTRACTS,
  SPACE_INSPECTOR_GZ_PHYSICS_EXPERIMENTS,
  SPACE_INSPECTOR_GZ_PROPERTY_METADATA,
  SPACE_INSPECTOR_GZ_RUBRIC,
  SPACE_INSPECTOR_GZ_TROUBLESHOOTING,
  computeCommsLink,
  computeRadiationDose,
  kelvinToCelsius,
  mono16ToKelvin,
  projectPixelToWorld,
  rotateBodyWrenchToWorld,
  safetyGateMux,
  scoreDetectionsAgainstManifest,
} from './spaceInspectorGazeboContent';
import { DEFAULT_TASK_ID, TASKS_REGISTRY } from './taskRegistry';
import { buildSpaceInspectorGazeboStandaloneHtml } from '../utils/buildSpaceInspectorGazeboHtml';

test('registry keeps beginner obstacle-avoidance as default while preserving space-inspector-gazebo #09 across all 9 sheets', () => {
  assert.equal(DEFAULT_TASK_ID, 'obstacle-avoidance');
  assert.equal(TASKS_REGISTRY.length, 9);
  assert.equal(TASKS_REGISTRY[0].id, 'space-inspector-gazebo');
  assert.equal(TASKS_REGISTRY[0].orderNumber, '09');
  assert.equal(TASKS_REGISTRY[0].topicId, 'paper-2-ros2');
  assert.ok(TASKS_REGISTRY.some((t) => t.id === 'humanoid-never-fall' && t.orderNumber === '08'));
  assert.ok(TASKS_REGISTRY.some((t) => t.id === 'space-inspector' && t.orderNumber === '04'));
});

test('property metadata forbids Assigned to, Status, Start-End Date, and time estimates', () => {
  const keys = SPACE_INSPECTOR_GZ_PROPERTY_METADATA.map((m) => m.key);
  assert.deepEqual(keys, ['Field', 'Difficulty', 'Builds on', 'New skill']);
  const joined = JSON.stringify(SPACE_INSPECTOR_GZ_PROPERTY_METADATA);
  assert.ok(!/assigned|status|start|end date|day|week|hour|minute/i.test(joined));
});

test('rubric totals exactly 100 points and domain tables meet counts', () => {
  const total = SPACE_INSPECTOR_GZ_RUBRIC.reduce((sum, r) => sum + r.points, 0);
  assert.equal(total, 100);
  assert.ok(SPACE_INSPECTOR_GZ_TROUBLESHOOTING.length >= 10);
  assert.equal(SPACE_INSPECTOR_GZ_PHYSICS_EXPERIMENTS.length, 9);
  assert.equal(SPACE_INSPECTOR_GZ_CHECKLIST_ITEMS.length, 12);
  assert.ok(SPACE_INSPECTOR_GZ_CONTRACTS.length >= 18);
});

test('generated Task 2 HTML enforces Fortress/Humble rules, 16+ inline SVGs, zero <img>, and May 2027 note', () => {
  const html = buildSpaceInspectorGazeboStandaloneHtml();
  const svgMatches = html.match(/<svg[\s\S]*?<\/svg>/g) ?? [];
  assert.ok(svgMatches.length >= 16, `Expected >=16 inline SVGs, got ${svgMatches.length}`);
  assert.ok(!/<img\b/i.test(html), 'Standalone HTML must contain zero <img> tags');

  const illustrationCount = (html.match(/ILLUSTRATION/gi) ?? []).length;
  assert.ok(illustrationCount >= 16, `Expected >=16 Illustration labels, got ${illustrationCount}`);

  // All Task 1 topic names preserved
  for (const topic of [
    '/inspector/rgb/image_raw',
    '/inspector/thermal/image_raw',
    '/inspector/depth/image_raw',
    '/inspector/imu',
    '/inspector/battery',
    '/inspector/odom',
    '/inspector/range',
    '/inspector/radiation',
    '/inspector/comms',
    '/inspector/health',
    '/inspector/findings',
    '/mission/command',
    '/inspector/cmd_vel',
  ]) {
    assert.ok(html.includes(topic), `Missing locked Task 1 topic ${topic}`);
  }

  // Fortress & Humble naming only (no classic or gz-prefixed CLI commands)
  assert.ok(html.includes('ign gazebo'));
  assert.ok(html.includes('ign topic'));
  assert.ok(html.includes('ros-humble-ros-gz'));
  assert.ok(html.includes('May 2027'));
  assert.ok(html.includes('verify'));
  assert.ok(html.includes('Space Inspector Task 2'));
  assert.ok(!/gz topic\b/i.test(html));
  assert.ok(!/gz-sim-thermal/i.test(html));
  assert.ok(!/ros-humble-gazebo-ros-pkgs|apt install[^\n]*gazebo_ros_pkgs/i.test(html));
});

test('rotateBodyWrenchToWorld rotates body +X force cleanly when yawed 90 degrees', () => {
  const half = Math.SQRT1_2;
  const { forceWorld } = rotateBodyWrenchToWorld(
    { x: 5, y: 0, z: 0 },
    { x: 0, y: 0, z: 0 },
    { x: 0, y: 0, z: half, w: half } // +90° yaw around Z
  );
  assert.ok(Math.abs(forceWorld.x) < 1e-6);
  assert.ok(Math.abs(forceWorld.y - 5) < 1e-6);
  assert.ok(Math.abs(forceWorld.z) < 1e-6);
});

test('computeRadiationDose obeys inverse-square law and alert thresholds', () => {
  const src = [{ id: 'R1', pos: { x: 0, y: 0, z: 0 }, strengthAt1m: 100 }];
  const at1m = computeRadiationDose({ x: 1, y: 0, z: 0 }, src);
  const at2m = computeRadiationDose({ x: 2, y: 0, z: 0 }, src);
  assert.equal(at1m.usvPerHr, 100);
  assert.equal(at2m.usvPerHr, 25);
  assert.equal(at1m.alertLevel, 1);
  assert.equal(at2m.alertLevel, 0);
  const close = computeRadiationDose({ x: 0.5, y: 0, z: 0 }, src);
  assert.equal(close.alertLevel, 2);
});

test('computeCommsLink flags satellite occlusion dropout', () => {
  const clear = computeCommsLink({ x: 2, y: 0, z: 0 }, { x: 0, y: 0, z: 0 }, false);
  const blocked = computeCommsLink({ x: 2, y: 0, z: 0 }, { x: 0, y: 0, z: 0 }, true);
  assert.equal(clear.linkOk, true);
  assert.equal(blocked.linkOk, false);
  assert.ok(blocked.rssiDbm < clear.rssiDbm);
  assert.ok(blocked.packetLossPct > clear.packetLossPct);
});

test('mono16ToKelvin and kelvinToCelsius convert thermal readings accurately', () => {
  const k = mono16ToKelvin(39500, 0.01);
  assert.equal(k, 395);
  assert.equal(kelvinToCelsius(k), 121.85);
});

test('projectPixelToWorld maps optical center + depth directly into world frame', () => {
  const p = projectPixelToWorld(
    160,
    120,
    3.0,
    { fx: 280, fy: 280, cx: 160, cy: 120 },
    { translation: { x: 1, y: 2, z: 0 }, rotation: { x: 0, y: 0, z: 0, w: 1 } }
  );
  assert.deepEqual(p, { x: 1, y: 2, z: 3 });
  const bad = projectPixelToWorld(
    160,
    120,
    Number.POSITIVE_INFINITY,
    { fx: 280, fy: 280, cx: 160, cy: 120 },
    { translation: { x: 0, y: 0, z: 0 }, rotation: { x: 0, y: 0, z: 0, w: 1 } }
  );
  assert.equal(bad, null);
});

test('safetyGateMux guarantees latched E-stop always beats manual, PID, and mission', () => {
  const candidates = [
    { source: 'mission' as const, priority: 1, force: { x: 4, y: 0, z: 0 }, torque: { x: 0, y: 0, z: 0 } },
    { source: 'manual' as const, priority: 3, force: { x: 15, y: 0, z: 0 }, torque: { x: 0, y: 0, z: 0 } },
  ];
  const normal = safetyGateMux(candidates, false, 10);
  assert.equal(normal.winner, 'manual');
  assert.equal(normal.force.x, 10); // clamped!

  const stopped = safetyGateMux(candidates, true, 10);
  assert.equal(stopped.winner, 'estop');
  assert.deepEqual(stopped.force, { x: 0, y: 0, z: 0 });
});

test('scoreDetectionsAgainstManifest computes recall, false alarms, and mean 3D error', () => {
  const manifest = [
    { id: 'D1', kind: 'hotspot' as const, pos: { x: 1, y: 0, z: 0 } },
    { id: 'D2', kind: 'crack' as const, pos: { x: 2, y: 0, z: 0 } },
  ];
  const detections = [
    { id: 'F1', kind: 'hotspot' as const, pos: { x: 1.1, y: 0, z: 0 } },
    { id: 'F2', kind: 'dent' as const, pos: { x: 5, y: 5, z: 0 } },
  ];
  const score = scoreDetectionsAgainstManifest(detections, manifest, 0.25);
  assert.equal(score.truePositives, 1);
  assert.equal(score.falsePositives, 1);
  assert.equal(score.recall, 0.5);
  assert.equal(score.falseAlarmRate, 0.5);
  assert.equal(score.meanErrorM, 0.1);
});
