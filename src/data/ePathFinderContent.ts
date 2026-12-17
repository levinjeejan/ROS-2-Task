import type {
  ChecklistItem,
  PropertyMetadataItem,
  ResourceLink,
  RubricRow,
  TaskSectionMeta,
  TroubleshootingRow,
} from './taskTypes';

export const E_PATH_PROPERTY_METADATA: PropertyMetadataItem[] = [
  { key: 'Priority', value: 'High (Core Algorithms)', type: 'priority' },
  { key: 'Field', value: ['Python', 'Algorithms', 'Simulation'], type: 'tags' },
  { key: 'Estimated time', value: '2–3 hours', type: 'text' },
  { key: 'Difficulty', value: 'Beginner–Intermediate', type: 'text' },
];

export const E_PATH_SECTIONS: TaskSectionMeta[] = [
  { id: 'section-overview', number: '00', title: 'Overview & Big Picture', subtitle: 'Mind map, loop & checklist', navLabel: 'Big Picture' },
  { id: 'section-part-0', number: '01', title: 'Part 0 · Ideas in 5 Minutes', subtitle: 'Grid, cost, BFS, Dijkstra, IMU', navLabel: 'Ideas' },
  { id: 'section-part-1', number: '02', title: 'Part 1 · Setup Python & Pygame', subtitle: 'venv, pip & hello window' },
  { id: 'section-part-2', number: '03', title: 'Part 2 · Draw the 20×15 Map', subtitle: 'map_grid.py & terrain costs', navLabel: 'Map' },
  { id: 'section-part-3', number: '04', title: 'Part 3 · Spawn 5 Robots', subtitle: 'robot.py & class diagram' },
  { id: 'section-part-4', number: '05', title: 'Part 4 · Teach Search', subtitle: 'planners.py (5 strategies)', navLabel: 'Search' },
  { id: 'section-part-5', number: '06', title: 'Part 5 · Count the Cost', subtitle: 'Shortest vs cheapest & scoreboard', navLabel: 'Cost' },
  { id: 'section-part-6', number: '07', title: 'Part 6 · Battery & Sim IMU', subtitle: 'battery.py, imu.py & panel.py' },
  { id: 'section-part-7', number: '08', title: 'Part 7 · Travel Best Path', subtitle: 'main.py loop & controls' },
  { id: 'section-part-8', number: '09', title: 'Part 8 · Test, Fix & Uses', subtitle: 'Troubleshooting & real world' },
  { id: 'section-expected', number: '10', title: 'Expected Outputs & Done', subtitle: 'Scoreboard, table & Done box', navLabel: 'Outputs' },
  { id: 'section-deliverables', number: '11', title: 'Deliverables & Rubric', subtitle: 'Hand-in list & 100 pts' },
  { id: 'section-resources', number: '12', title: 'Links, Challenges & Notes', subtitle: 'Docs, 8 extras & fixes' },
];

export const E_PATH_CHECKLIST_ITEMS: ChecklistItem[] = [
  { id: 'epf-window-map', label: 'Pygame window opens cleanly and draws the 20×15 colour map', partRef: 'Part 2' },
  { id: 'epf-spawn-5', label: 'All 5 coloured robots spawn at Start (S) ready to explore', partRef: 'Part 3' },
  { id: 'epf-search-run', label: 'Each robot explores cells and returns a path (or fails safely)', partRef: 'Part 4' },
  { id: 'epf-scoreboard', label: 'Scoreboard prints steps, explored cells, cost, and battery needed', partRef: 'Part 5' },
  { id: 'epf-winner-highlight', label: 'Cheapest route (around mud!) is picked and highlighted in orange', partRef: 'Part 5' },
  { id: 'epf-winner-travel', label: 'Winning robot drives along the winning path to Goal (G)', partRef: 'Part 7' },
  { id: 'epf-battery-drain', label: 'Battery bar drains by 0.5 × cell cost and warns at 20%', partRef: 'Part 6' },
  { id: 'epf-imu-updates', label: 'Simulated IMU numbers and compass needle update on every move', partRef: 'Part 6' },
  { id: 'epf-deliverables', label: 'Video, screenshot, zip, requirements.txt, 3-sentence note, and post ready', partRef: 'Submit' },
];

// 20 columns × 15 rows grid map.
// '#' = wall, '.' = road (1), ',' = grass (2), '~' = mud (5), 'S' = start (1), 'G' = goal (1).
export const DEFAULT_MAP: string[] = [
  '####################',
  '#..................#',
  '#.##.###..###.###..#',
  '#.#...,....,...#...#',
  '#.#..###..###..#.#.#',
  '#....~~~..~~~....#.#',
  '#.###~~~~~~~~###.#.#',
  '#S...~~~~~~~~...G..#',
  '#.###~~~~~~~~###.#.#',
  '#....~~~..~~~....#.#',
  '#.#..#,,,,,,#..###.#',
  '#.#..#,,,,,,#......#',
  '#.#..###,,###..##..#',
  '#..................#',
  '####################',
];

export type CellType = 'wall' | 'road' | 'grass' | 'mud' | 'start' | 'goal';

export interface GridPoint {
  row: number;
  col: number;
}

export interface PlannerResult {
  name: string;
  colorName: string;
  colorHex: string;
  reached: boolean;
  path: GridPoint[];
  explored: GridPoint[];
  steps: number;
  exploredCount: number;
  cost: number;
  batteryNeeded: number;
  batteryLeft: number;
  note: string;
}

export const CELL_COSTS: Record<string, number> = {
  '.': 1,
  S: 1,
  G: 1,
  ',': 2,
  '~': 5,
};

export function getCellCost(ch: string): number {
  return CELL_COSTS[ch] ?? Infinity;
}

export function findChar(grid: string[], target: string): GridPoint {
  for (let r = 0; r < grid.length; r++) {
    const c = grid[r].indexOf(target);
    if (c !== -1) return { row: r, col: c };
  }
  throw new Error(`Map missing '${target}' cell`);
}

export function getNeighbors(grid: string[], pt: GridPoint): GridPoint[] {
  const dirs: GridPoint[] = [
    { row: 0, col: 1 },   // right
    { row: 1, col: 0 },   // down
    { row: -1, col: 0 },  // up
    { row: 0, col: -1 },  // left
  ];
  const rows = grid.length;
  const cols = grid[0].length;
  const out: GridPoint[] = [];
  for (const d of dirs) {
    const nr = pt.row + d.row;
    const nc = pt.col + d.col;
    if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] !== '#') {
      out.push({ row: nr, col: nc });
    }
  }
  return out;
}

function keyOf(pt: GridPoint): string {
  return `${pt.row},${pt.col}`;
}

export function computePathCost(grid: string[], path: GridPoint[]): number {
  if (path.length <= 1) return 0;
  let total = 0;
  // Cost is sum of entered cell costs along the path (excluding starting tile)
  for (let i = 1; i < path.length; i++) {
    const p = path[i];
    total += getCellCost(grid[p.row][p.col]);
  }
  return total;
}

export function computeBatteryDrain(cellCost: number): number {
  return Number((0.5 * cellCost).toFixed(2));
}

export function computeBatteryRemaining(totalPathCost: number, startBattery = 100): number {
  const drained = 0.5 * totalPathCost;
  return Number(Math.max(0, startBattery - drained).toFixed(1));
}

export function wrapAngleDeltaDeg(newDeg: number, oldDeg: number): number {
  return ((newDeg - oldDeg + 180) % 360 + 360) % 360 - 180;
}

export function computeImuSample(params: {
  dRow: number;
  dCol: number;
  prevHeadingDeg: number;
  prevSpeed: number;
  dtSec: number;
  noiseDeg?: number;
  noiseSpeed?: number;
}): { headingDeg: number; speed: number; accel: number; yawRateDegPerSec: number } {
  const { dRow, dCol, prevHeadingDeg, prevSpeed, dtSec, noiseDeg = 0, noiseSpeed = 0 } = params;
  // 0 deg = East (Right), 90 deg = South (Down), 180 deg = West (Left), 270 deg = North (Up)
  const rawHeading =
    dCol === 1 ? 0 : dRow === 1 ? 90 : dCol === -1 ? 180 : dRow === -1 ? 270 : prevHeadingDeg;
  const headingDeg = ((rawHeading + noiseDeg) % 360 + 360) % 360;
  const moved = dRow !== 0 || dCol !== 0;
  const speed = Math.max(0, (moved ? 1 / dtSec : 0) + noiseSpeed);
  const accel = (speed - prevSpeed) / dtSec;
  const deltaHeading = wrapAngleDeltaDeg(rawHeading, prevHeadingDeg);
  const yawRateDegPerSec = deltaHeading / dtSec;
  return {
    headingDeg: Number(headingDeg.toFixed(1)),
    speed: Number(speed.toFixed(2)),
    accel: Number(accel.toFixed(2)),
    yawRateDegPerSec: Number(yawRateDegPerSec.toFixed(1)),
  };
}

function reconstructPath(parent: Map<string, GridPoint | null>, goal: GridPoint): GridPoint[] {
  const path: GridPoint[] = [];
  let curr: GridPoint | null = goal;
  while (curr) {
    path.push(curr);
    curr = parent.get(keyOf(curr)) ?? null;
  }
  path.reverse();
  return path;
}

export function runRandomWalker(grid: string[], seed = 7, maxSteps = 220): PlannerResult {
  const start = findChar(grid, 'S');
  const goal = findChar(grid, 'G');
  let state = seed >>> 0;
  const nextRand = () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };

  let curr = start;
  const path: GridPoint[] = [start];
  const explored: GridPoint[] = [start];
  const seen = new Set<string>([keyOf(start)]);
  let cost = 0;
  let battery = 100;
  let reached = false;

  for (let i = 0; i < maxSteps; i++) {
    if (curr.row === goal.row && curr.col === goal.col) {
      reached = true;
      break;
    }
    const nbrs = getNeighbors(grid, curr);
    const pick = nbrs[Math.floor(nextRand() * nbrs.length)];
    const stepCost = getCellCost(grid[pick.row][pick.col]);
    const drain = 0.5 * stepCost;
    if (battery - drain <= 0) {
      battery = 0;
      break;
    }
    battery -= drain;
    cost += stepCost;
    curr = pick;
    path.push(curr);
    if (!seen.has(keyOf(curr))) {
      seen.add(keyOf(curr));
      explored.push(curr);
    }
    if (curr.row === goal.row && curr.col === goal.col) {
      reached = true;
      break;
    }
  }

  return {
    name: '1. Random Walker',
    colorName: 'Slate',
    colorHex: '#64748B',
    reached,
    path,
    explored,
    steps: path.length - 1,
    exploredCount: explored.length,
    cost,
    batteryNeeded: Number((0.5 * cost).toFixed(1)),
    batteryLeft: Number(battery.toFixed(1)),
    note: reached ? 'Lucky wander' : 'Battery empty (stopped)',
  };
}

export function runDfs(grid: string[]): PlannerResult {
  const start = findChar(grid, 'S');
  const goal = findChar(grid, 'G');
  // Deliberately order directions [Down, Left, Up, Right] popped from stack so Right/Down/Up/Left explores far rooms first
  const stack: GridPoint[] = [start];
  const visited = new Set<string>([keyOf(start)]);
  const parent = new Map<string, GridPoint | null>([[keyOf(start), null]]);
  const explored: GridPoint[] = [];
  let reached = false;

  while (stack.length > 0) {
    const curr = stack.pop()!;
    explored.push(curr);
    if (curr.row === goal.row && curr.col === goal.col) {
      reached = true;
      break;
    }
    // Prefer diving Up/Down/Right in stack order
    const dirs: GridPoint[] = [
      { row: 0, col: -1 },
      { row: -1, col: 0 },
      { row: 0, col: 1 },
      { row: 1, col: 0 },
    ];
    for (const d of dirs) {
      const nr = curr.row + d.row;
      const nc = curr.col + d.col;
      if (nr >= 0 && nr < grid.length && nc >= 0 && nc < grid[0].length && grid[nr][nc] !== '#') {
        const nxt = { row: nr, col: nc };
        const k = keyOf(nxt);
        if (!visited.has(k)) {
          visited.add(k);
          parent.set(k, curr);
          stack.push(nxt);
        }
      }
    }
  }

  const path = reached ? reconstructPath(parent, goal) : [start];
  const cost = computePathCost(grid, path);
  const batteryNeeded = Number((0.5 * cost).toFixed(1));
  return {
    name: '2. DFS Explorer',
    colorName: 'Plum',
    colorHex: '#7C3AED',
    reached,
    path,
    explored,
    steps: path.length - 1,
    exploredCount: explored.length,
    cost,
    batteryNeeded,
    batteryLeft: computeBatteryRemaining(cost),
    note: 'Dives deep first (long detour)',
  };
}

export function runBfs(grid: string[]): PlannerResult {
  const start = findChar(grid, 'S');
  const goal = findChar(grid, 'G');
  const queue: GridPoint[] = [start];
  const visited = new Set<string>([keyOf(start)]);
  const parent = new Map<string, GridPoint | null>([[keyOf(start), null]]);
  const explored: GridPoint[] = [];
  let reached = false;

  while (queue.length > 0) {
    const curr = queue.shift()!;
    explored.push(curr);
    if (curr.row === goal.row && curr.col === goal.col) {
      reached = true;
      break;
    }
    for (const nxt of getNeighbors(grid, curr)) {
      const k = keyOf(nxt);
      if (!visited.has(k)) {
        visited.add(k);
        parent.set(k, curr);
        queue.push(nxt);
      }
    }
  }

  const path = reached ? reconstructPath(parent, goal) : [start];
  const cost = computePathCost(grid, path);
  return {
    name: '3. BFS Explorer',
    colorName: 'Sky',
    colorHex: '#0284C7',
    reached,
    path,
    explored,
    steps: path.length - 1,
    exploredCount: explored.length,
    cost,
    batteryNeeded: Number((0.5 * cost).toFixed(1)),
    batteryLeft: computeBatteryRemaining(cost),
    note: 'Fewest steps, cuts through mud!',
  };
}

export function runDijkstra(grid: string[]): PlannerResult {
  const start = findChar(grid, 'S');
  const goal = findChar(grid, 'G');
  const dist = new Map<string, number>([[keyOf(start), 0]]);
  const parent = new Map<string, GridPoint | null>([[keyOf(start), null]]);
  const pq: Array<{ cost: number; pt: GridPoint }> = [{ cost: 0, pt: start }];
  const settled = new Set<string>();
  const explored: GridPoint[] = [];
  let reached = false;

  while (pq.length > 0) {
    pq.sort((a, b) => a.cost - b.cost);
    const { cost: currCost, pt: curr } = pq.shift()!;
    const ck = keyOf(curr);
    if (settled.has(ck)) continue;
    settled.add(ck);
    explored.push(curr);

    if (curr.row === goal.row && curr.col === goal.col) {
      reached = true;
      break;
    }

    for (const nxt of getNeighbors(grid, curr)) {
      const nk = keyOf(nxt);
      const stepCost = getCellCost(grid[nxt.row][nxt.col]);
      const newCost = currCost + stepCost;
      if (newCost < (dist.get(nk) ?? Infinity)) {
        dist.set(nk, newCost);
        parent.set(nk, curr);
        pq.push({ cost: newCost, pt: nxt });
      }
    }
  }

  const path = reached ? reconstructPath(parent, goal) : [start];
  const cost = computePathCost(grid, path);
  return {
    name: '4. Dijkstra Explorer',
    colorName: 'Orange',
    colorHex: '#F2541B',
    reached,
    path,
    explored,
    steps: path.length - 1,
    exploredCount: explored.length,
    cost,
    batteryNeeded: Number((0.5 * cost).toFixed(1)),
    batteryLeft: computeBatteryRemaining(cost),
    note: 'Cheapest cost! Detours around mud',
  };
}

export function runAstar(grid: string[]): PlannerResult {
  const start = findChar(grid, 'S');
  const goal = findChar(grid, 'G');
  const h = (p: GridPoint) => Math.abs(p.row - goal.row) + Math.abs(p.col - goal.col);
  const gScore = new Map<string, number>([[keyOf(start), 0]]);
  const parent = new Map<string, GridPoint | null>([[keyOf(start), null]]);
  const pq: Array<{ f: number; g: number; pt: GridPoint }> = [{ f: h(start), g: 0, pt: start }];
  const closed = new Set<string>();
  const explored: GridPoint[] = [];
  let reached = false;

  while (pq.length > 0) {
    pq.sort((a, b) => a.f - b.f || a.g - b.g);
    const { g: currG, pt: curr } = pq.shift()!;
    const ck = keyOf(curr);
    if (closed.has(ck)) continue;
    closed.add(ck);
    explored.push(curr);

    if (curr.row === goal.row && curr.col === goal.col) {
      reached = true;
      break;
    }

    for (const nxt of getNeighbors(grid, curr)) {
      const nk = keyOf(nxt);
      const stepCost = getCellCost(grid[nxt.row][nxt.col]);
      const tentativeG = currG + stepCost;
      if (tentativeG < (gScore.get(nk) ?? Infinity)) {
        gScore.set(nk, tentativeG);
        parent.set(nk, curr);
        pq.push({ f: tentativeG + h(nxt), g: tentativeG, pt: nxt });
      }
    }
  }

  const path = reached ? reconstructPath(parent, goal) : [start];
  const cost = computePathCost(grid, path);
  return {
    name: '5. A* Explorer',
    colorName: 'Lime',
    colorHex: '#65A30D',
    reached,
    path,
    explored,
    steps: path.length - 1,
    exploredCount: explored.length,
    cost,
    batteryNeeded: Number((0.5 * cost).toFixed(1)),
    batteryLeft: computeBatteryRemaining(cost),
    note: 'Cheapest cost + explores fewer cells!',
  };
}

export function runAllPlannersOnDefaultMap(): PlannerResult[] {
  return [
    runRandomWalker(DEFAULT_MAP, 7, 220),
    runDfs(DEFAULT_MAP),
    runBfs(DEFAULT_MAP),
    runDijkstra(DEFAULT_MAP),
    runAstar(DEFAULT_MAP),
  ];
}

export const E_PATH_TROUBLESHOOTING: TroubleshootingRow[] = [
  {
    symptom: 'Pygame window freezes or shows "Not Responding"',
    cause: 'Missing pygame.event.get() inside the while loop, or missing clock.tick(60).',
    fix: 'Always pump events with for event in pygame.event.get(): and end each loop with clock.tick(30).',
  },
  {
    symptom: 'Robots jump from Start straight to Goal instantly',
    cause: 'You drew the whole path at once without waiting a few frames between steps.',
    fix: 'Advance only 1 explored cell or 1 move step every 3–5 ticks using a small step counter.',
  },
  {
    symptom: 'A path draws straight through dark # walls',
    cause: 'neighbors() forgot to check grid[r][c] != "#", or swapped (row, col) with (x, y).',
    fix: 'Check grid[nr][nc] != "#" and convert screen position with x = col * TILE, y = row * TILE.',
  },
  {
    symptom: 'Battery drops below 0% (like -12%)',
    cause: 'Subtracting 0.5 * cell_cost without clamping at zero.',
    fix: 'Use self.level = max(0.0, self.level - 0.5 * cell_cost) and stop the robot when level <= 0.',
  },
  {
    symptom: 'Winner path is missing or hidden under map tiles',
    cause: 'Path lines were drawn before draw_grid(), so map squares painted right over them.',
    fix: 'Keep draw order: 1) grid tiles, 2) explored shading, 3) winner path, 4) robots, 5) side panel.',
  },
  {
    symptom: 'IMU heading jumps wildly (359° → 0° looks like -359° spin)',
    cause: 'Subtracting raw headings (0 - 359 = -359) instead of wrapping around the 360° circle.',
    fix: 'Wrap the difference first: delta = (new_deg - old_deg + 180) % 360 - 180.',
  },
];

export const E_PATH_RUBRIC: RubricRow[] = [
  { criterion: '1. Map & Setup (map_grid.py)', details: '20×15 grid renders cleanly with walls, road (1), grass (2), mud (5), Start, and Goal.', points: 15 },
  { criterion: '2. 5 Robots & Search (planners.py)', details: 'Random, DFS, BFS, Dijkstra, and A* spawn, explore cells, and avoid walls.', points: 30 },
  { criterion: '3. Cost & Scoreboard', details: 'Path cost sums cell costs; scoreboard picks Dijkstra/A* around mud instead of BFS.', points: 20 },
  { criterion: '4. Battery & Sim IMU Panel', details: 'Battery drains by 0.5 × cell cost with 20% warning; IMU shows heading, speed, accel, yaw.', points: 20 },
  { criterion: '5. Controls & Deliverables', details: 'SPACE/R/1–5/+/-/ESC work; video, screenshot, zip, requirements.txt, note, and post done.', points: 15 },
];

export const E_PATH_RESOURCES: ResourceLink[] = [
  {
    title: 'Pygame Display Module Docs',
    description: 'Official reference for pygame.display.set_mode() and flip().',
    url: 'https://www.pygame.org/docs/ref/display.html',
  },
  {
    title: 'Pygame Draw Shapes Docs',
    description: 'Official reference for pygame.draw.rect(), circle(), and line().',
    url: 'https://www.pygame.org/docs/ref/draw.html',
  },
  {
    title: 'Pygame Key Constants & Font Docs',
    description: 'Key codes (K_SPACE, K_r, K_ESCAPE) and SysFont() text rendering.',
    url: 'https://www.pygame.org/docs/ref/key.html',
  },
  {
    title: 'Python 3 heapq — Priority Queue',
    description: 'Standard library heap used to pop the cheapest road first in Dijkstra and A*.',
    url: 'https://docs.python.org/3/library/heapq.html',
  },
  {
    title: 'Python 3 collections.deque',
    description: 'Fast two-ended queue used by BFS to ripple outward ring by ring.',
    url: 'https://docs.python.org/3/library/collections.html#collections.deque',
  },
  {
    title: 'Python 3 venv & tkinter Docs',
    description: 'Create clean virtual environments and learn the built-in no-install GUI fallback.',
    url: 'https://docs.python.org/3/library/tkinter.html',
  },
];

export const E_PATH_OPTIONAL_CHALLENGES: Array<{ title: string; detail: string }> = [
  { title: 'Diagonal moves', detail: 'Allow 8 directions and multiply diagonal cost by 1.414.' },
  { title: 'Moving obstacles', detail: 'Add 1 patrolling block that shifts each tick and triggers re-planning.' },
  { title: 'Charging stations', detail: 'Add a "C" tile that refills battery back to 100%.' },
  { title: 'Multiple goals', detail: 'Visit two checkpoints ("1", "2") before reaching Goal ("G").' },
  { title: 'Load map from text file', detail: 'Read level1.txt with open() so anyone can share custom maps.' },
  { title: 'Explored heatmap', detail: 'Tint explored tiles darker the more times robots visit them.' },
  { title: 'Add a 3rd terrain', detail: 'Add "w" water (cost 8) or "=" bridge (cost 1) to map_grid.py.' },
  { title: 'A* heuristics check', detail: 'Compare Manhattan distance vs Euclidean distance explored counts.' },
];

export const E_PATH_INSTRUCTOR_NOTES: string[] = [
  'Added a deterministic step cap (220 moves) and zero-battery stop on Random Walker so it never hangs the Pygame loop when wandering indefinitely.',
  'Included wrap-around angle math ((new - old + 180) % 360 - 180) in imu.py so crossing 359° → 0° never produces a huge false yaw-rate spike.',
  'Documented both pygame.K_EQUALS and pygame.K_KP_PLUS for the "+" speed key because US keyboards send K_EQUALS unless Shift is inspected.',
  'Clarified grid coordinate order (row, col) for Python lists vs (x = col * TILE, y = row * TILE) for Pygame pixels, preventing transposed maps.',
  'Provided a pure standard-library tkinter.Canvas fallback note for locked-down school lab computers that restrict pip installs.',
];
