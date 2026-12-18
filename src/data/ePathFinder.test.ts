import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_MAP,
  E_PATH_CHECKLIST_ITEMS,
  E_PATH_PROPERTY_METADATA,
  E_PATH_RUBRIC,
  E_PATH_SECTIONS,
  computeBatteryDrain,
  computeBatteryRemaining,
  computeImuSample,
  findChar,
  runAllPlannersOnDefaultMap,
  runAstar,
  runBfs,
  runDijkstra,
  wrapAngleDeltaDeg,
} from './ePathFinderContent';
import { TASKS_REGISTRY } from './taskRegistry';
import { buildEPathFinderStandaloneHtml } from '../utils/buildEPathFinderHtml';
import { buildDroneQrStandaloneHtml } from '../utils/buildDroneQrHtml';

test('DEFAULT_MAP is 15 rows by 20 cols with valid Start (S) and Goal (G)', () => {
  assert.equal(DEFAULT_MAP.length, 15);
  for (const row of DEFAULT_MAP) {
    assert.equal(row.length, 20);
  }
  const s = findChar(DEFAULT_MAP, 'S');
  const g = findChar(DEFAULT_MAP, 'G');
  assert.deepEqual(s, { row: 7, col: 1 });
  assert.deepEqual(g, { row: 7, col: 16 });
});

test('E Path Finder checklist, property metadata, and 100-point rubric match specification', () => {
  assert.equal(E_PATH_CHECKLIST_ITEMS.length, 9);
  assert.equal(E_PATH_PROPERTY_METADATA.length, 4);
  const propKeys = E_PATH_PROPERTY_METADATA.map((p) => p.key);
  assert.deepEqual(propKeys, ['Priority', 'Field', 'Estimated time', 'Difficulty']);
  const totalPoints = E_PATH_RUBRIC.reduce((sum, row) => sum + row.points, 0);
  assert.equal(totalPoints, 100);
});

test('BFS finds fewer steps through mud while Dijkstra and A* find strictly lower cost around mud', () => {
  const bfs = runBfs(DEFAULT_MAP);
  const dijkstra = runDijkstra(DEFAULT_MAP);
  const astar = runAstar(DEFAULT_MAP);
  const all = runAllPlannersOnDefaultMap();

  assert.equal(all.length, 5);
  assert.equal(bfs.reached, true);
  assert.equal(dijkstra.reached, true);
  assert.equal(astar.reached, true);

  // Shortest steps vs cheapest cost
  assert.ok(bfs.steps < dijkstra.steps, `expected bfs.steps (${bfs.steps}) < dijkstra.steps (${dijkstra.steps})`);
  assert.ok(dijkstra.cost < bfs.cost, `expected dijkstra.cost (${dijkstra.cost}) < bfs.cost (${bfs.cost})`);

  // A* achieves same optimal cost as Dijkstra while exploring strictly fewer cells
  assert.equal(astar.cost, dijkstra.cost);
  assert.ok(
    astar.exploredCount < dijkstra.exploredCount,
    `expected astar.exploredCount (${astar.exploredCount}) < dijkstra.exploredCount (${dijkstra.exploredCount})`
  );
});

test('Battery drain formula uses 0.5 * cell_cost and clamps at 0%', () => {
  assert.equal(computeBatteryDrain(1), 0.5);
  assert.equal(computeBatteryDrain(2), 1.0);
  assert.equal(computeBatteryDrain(5), 2.5);
  assert.equal(computeBatteryRemaining(25), 87.5);
  assert.equal(computeBatteryRemaining(47), 76.5);
  assert.equal(computeBatteryRemaining(300), 0);
});

test('Simulated IMU wraps heading deltas cleanly across 359° -> 0°', () => {
  assert.equal(wrapAngleDeltaDeg(0, 359), 1);
  assert.equal(wrapAngleDeltaDeg(359, 0), -1);
  assert.equal(wrapAngleDeltaDeg(90, 0), 90);

  const sample = computeImuSample({
    dRow: 0,
    dCol: 1,
    prevHeadingDeg: 270,
    prevSpeed: 0,
    dtSec: 0.25,
  });
  assert.equal(sample.headingDeg, 0);
  assert.equal(sample.speed, 4);
  assert.equal(sample.accel, 16);
  assert.equal(sample.yawRateDegPerSec, 360);
});

test('E Path Finder standalone HTML is pure Python + Pygame with zero ROS/Gazebo and complete SVGs', () => {
  const html = buildEPathFinderStandaloneHtml();
  assert.ok(html.includes('@page'));
  assert.ok(html.includes('@media print'));
  assert.ok(html.includes('page-break-inside: avoid'));
  assert.ok(html.includes('E Path Finder · page '));
  assert.equal(html.includes('<img'), false, 'HTML must contain zero external <img> tags');

  const svgMatches = html.match(/<svg\b/g) ?? [];
  assert.ok(svgMatches.length >= 12, `expected at least 12 inline SVGs, got ${svgMatches.length}`);
  const illustrationMatches = html.match(/Illustration/g) ?? [];
  assert.ok(illustrationMatches.length >= 11);

  // Pure Python & Pygame requirements
  assert.ok(html.includes('pygame'));
  assert.ok(html.includes('tkinter'));
  assert.ok(html.includes('https://docs.python.org/3/'));
  assert.ok(html.includes('https://www.pygame.org/docs/'));

  // Zero ROS / Gazebo / robotics middleware anywhere in the E Path Finder sheet
  assert.equal(/\bros\s*2\b/i.test(html), false, 'E Path Finder sheet must not mention ROS 2');
  assert.equal(/\bgazebo\b/i.test(html), false, 'E Path Finder sheet must not mention Gazebo');
  assert.equal(/\brviz/i.test(html), false, 'E Path Finder sheet must not mention RViz');
  assert.equal(/\bturtlebot/i.test(html), false, 'E Path Finder sheet must not mention TurtleBot');

  // Excluded header fields
  assert.equal(html.includes('Assigned to'), false);
  assert.equal(html.includes('Start–End Date'), false);
  assert.equal(html.includes('>Status<'), false);

  for (const section of E_PATH_SECTIONS) {
    assert.ok(html.includes(`id="${section.id}"`), `missing section anchor ${section.id}`);
  }
});

test('Task registry preserves Space Inspector (#04) and all previous tasks (#03, #02, #01)', () => {
  const ids = TASKS_REGISTRY.map((t) => t.id);
  for (const prevId of ['space-inspector', 'e-path-finder', 'obstacle-avoidance', 'drone-qr-code'] as const) {
    assert.ok(ids.includes(prevId), `missing previous task ${prevId}`);
  }

  const droneHtml = buildDroneQrStandaloneHtml();
  assert.ok(droneHtml.includes('Drone Simulation Task – QR Code · page '));
  assert.equal(droneHtml.includes('<img'), false);
});
