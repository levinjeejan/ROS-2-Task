import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ARENA_OBSTACLES,
  CHECKLIST_ITEMS,
  GRADING_RUBRIC,
  TASK_SECTIONS,
  computeLidarSectors,
  decideLidarCommand,
  decideUltrasonicCommand,
  filterFiniteRanges,
  verifyArenaSpawnClear,
} from './taskContent';
import { buildStandaloneHtmlDocument } from '../utils/buildStandaloneHtml';

test('arena obstacles, checklist count, and 100-point rubric match specification', () => {
  assert.equal(ARENA_OBSTACLES.length, 5);
  assert.equal(CHECKLIST_ITEMS.length, 7);
  const totalPoints = GRADING_RUBRIC.reduce((sum, row) => sum + row.points, 0);
  assert.equal(totalPoints, 100);
});

test('tiny_bot spawn at (0,0) has generous clearance from all walls and obstacles', () => {
  const result = verifyArenaSpawnClear();
  assert.equal(result.clear, true);
  assert.ok(result.minGapM >= 1.2, `expected clear spawn, got minGapM=${result.minGapM}`);
});

test('filterFiniteRanges drops inf, -inf, NaN, and out-of-range spikes', () => {
  const cleaned = filterFiniteRanges([Infinity, NaN, 0.02, 0.45, 2.5, -Infinity, 9.5], 0.08, 8.0);
  assert.deepEqual(cleaned, [0.45, 2.5]);
});

test('Phase 1 ultrasonic avoider stops and turns when front < 0.5 m and drives when clear', () => {
  const blocked = decideUltrasonicCommand([Infinity, 0.48, 0.65, NaN], 0.5);
  assert.equal(blocked.linearX, 0.0);
  assert.equal(blocked.angularZ, 0.7);
  assert.equal(blocked.minFrontM, 0.48);

  const clear = decideUltrasonicCommand([Infinity, 1.4, 2.1], 0.5);
  assert.equal(clear.linearX, 0.25);
  assert.equal(clear.angularZ, 0.0);

  const allInf = decideUltrasonicCommand([Infinity, Infinity], 0.5);
  assert.equal(allInf.linearX, 0.25);
  assert.equal(allInf.angularZ, 0.0);
});

test('Phase 2 lidar slicing maps index 180 to front and steers toward the wider side', () => {
  const makeScan = (rightDist: number, frontDist: number, leftDist: number) => {
    const arr = new Array<number>(360).fill(5.0);
    for (let i = 90; i < 150; i++) arr[i] = rightDist;
    for (let i = 150; i < 210; i++) arr[i] = frontDist;
    for (let i = 210; i < 270; i++) arr[i] = leftDist;
    arr[0] = 0.2; // obstacle directly BEHIND must not trigger front stop!
    return arr;
  };

  // Clear ahead even with close obstacle behind at index 0
  const forward = decideLidarCommand(makeScan(1.5, 2.2, 1.5));
  assert.equal(forward.action, 'FORWARD');
  assert.equal(forward.linearX, 0.25);
  assert.equal(forward.angularZ, 0.0);

  // Blocked ahead, more space on left -> TURN_LEFT (+0.7)
  const turnLeft = decideLidarCommand(makeScan(0.7, 0.45, 2.8));
  assert.equal(turnLeft.action, 'TURN_LEFT');
  assert.equal(turnLeft.angularZ, 0.7);

  // Blocked ahead, more space on right -> TURN_RIGHT (-0.7)
  const turnRight = decideLidarCommand(makeScan(3.1, 0.42, 0.65));
  assert.equal(turnRight.action, 'TURN_RIGHT');
  assert.equal(turnRight.angularZ, -0.7);

  const sectors = computeLidarSectors(makeScan(1.1, 0.9, 2.4));
  assert.equal(sectors.rightMinM, 1.1);
  assert.equal(sectors.frontMinM, 0.9);
  assert.equal(sectors.leftMinM, 2.4);
});

test('standalone HTML enforces Humble+Fortress, print rules, inline SVGs labelled Illustration, and section anchors', () => {
  const html = buildStandaloneHtmlDocument();
  assert.ok(html.includes('@page'));
  assert.ok(html.includes('@media print'));
  assert.ok(html.includes('page-break-inside: avoid'));
  assert.ok(html.includes('Obstacle Avoidance Task · page '));
  assert.equal(html.includes('<img'), false, 'HTML must contain zero external <img> tags');
  const svgMatches = html.match(/<svg\b/g) ?? [];
  assert.ok(svgMatches.length >= 9, `expected at least 9 inline SVGs, got ${svgMatches.length}`);
  const illustrationMatches = html.match(/Illustration/g) ?? [];
  assert.ok(illustrationMatches.length >= 9);

  // Humble & Fortress checks
  assert.ok(html.includes('ros-humble-ros-gz'));
  assert.ok(html.includes('ros-humble-rviz2'));
  assert.ok(html.includes('ignition-gazebo-diff-drive-system'));
  assert.ok(html.includes('ignition-gazebo-sensors-system'));
  assert.ok(html.includes('ignition.msgs.LaserScan'));
  assert.ok(html.includes('ignition.msgs.Pose_V'));
  assert.ok(html.includes('LIBGL_ALWAYS_SOFTWARE=1'));

  // Excluded header fields
  assert.equal(html.includes('Assigned to'), false);
  assert.equal(html.includes('Start–End Date'), false);
  assert.equal(html.includes('>Status<'), false);

  // Every navigator section exists in HTML
  for (const section of TASK_SECTIONS) {
    assert.ok(html.includes(`id="${section.id}"`), `missing section anchor ${section.id}`);
  }
});
