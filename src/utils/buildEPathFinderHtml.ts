import {
  DEFAULT_MAP,
  E_PATH_CHECKLIST_ITEMS,
  E_PATH_INSTRUCTOR_NOTES,
  E_PATH_OPTIONAL_CHALLENGES,
  E_PATH_PROPERTY_METADATA,
  E_PATH_RESOURCES,
  E_PATH_RUBRIC,
  E_PATH_TROUBLESHOOTING,
  runAllPlannersOnDefaultMap,
} from '../data/ePathFinderContent';
import {
  svgBatteryImuPanel,
  svgBfsVsDijkstraExplore,
  svgEPathFlowchart,
  svgEPathGridMap,
  svgEPathHeaderMotif,
  svgEPathHelloWindow,
  svgEPathMindMap,
  svgMockFinalApp,
  svgMockTerminalScoreboard,
  svgMudShortestVsCheapest,
  svgRealWorldUses,
  svgRobotClassDiagram,
} from '../data/ePathFinderSvgs';
import { buildTaskSheetCss } from './sheetCss';

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function highlightPythonKeywords(escapedCode: string): string {
  // Highlight Python keywords sparingly while skipping comment lines (# ...)
  return escapedCode
    .split('\n')
    .map((line) => {
      const trimmed = line.trimStart();
      if (trimmed.startsWith('#')) return line;
      const hashIdx = line.indexOf(' #');
      const codePart = hashIdx >= 0 ? line.slice(0, hashIdx) : line;
      const commentPart = hashIdx >= 0 ? line.slice(hashIdx) : '';
      const styled = codePart.replace(
        /\b(def|class|return|import|from|if|elif|else|for|while|in|break|and|or)\b/g,
        '<span class="kw">$1</span>'
      );
      return styled + commentPart;
    })
    .join('\n');
}

function renderCodeBlock(code: string, lang: string, isPython = false): string {
  const escaped = escapeHtml(code.trimEnd());
  const content = isPython ? highlightPythonKeywords(escaped) : escaped;
  return `<div class="code-shell">
  <div class="code-head">
    <span class="code-dots" aria-hidden="true"><i></i><i></i><i></i></span>
    <span class="code-lang">${escapeHtml(lang)}</span>
  </div>
  <pre><code>${content}</code></pre>
</div>`;
}

export function buildEPathFinderBodyHtml(options?: { interactiveReactCheckboxes?: boolean }): string {
  const interactive = options?.interactiveReactCheckboxes ?? false;
  const computedResults = runAllPlannersOnDefaultMap();

  const propertyRows = E_PATH_PROPERTY_METADATA.map((item) => {
    if (item.type === 'priority') {
      return `<tr>
        <th scope="row">${escapeHtml(item.key)}</th>
        <td><span class="prop-priority">${escapeHtml(item.value)}</span></td>
      </tr>`;
    }
    if (item.type === 'tags') {
      const pills = item.value.map((tag) => `<span class="tag-pill">${escapeHtml(tag)}</span>`).join('');
      return `<tr>
        <th scope="row">${escapeHtml(item.key)}</th>
        <td>${pills}</td>
      </tr>`;
    }
    return `<tr>
      <th scope="row">${escapeHtml(item.key)}</th>
      <td>${escapeHtml(item.value)}</td>
    </tr>`;
  }).join('\n');

  const checklistRows = E_PATH_CHECKLIST_ITEMS.map((item) => {
    const idAttr = interactive ? `data-checklist-id="${escapeHtml(item.id)}"` : `data-checklist-id="${escapeHtml(item.id)}"`;
    return `<label class="chk-row">
      <input type="checkbox" ${idAttr} />
      <span class="chk-box" aria-hidden="true"></span>
      <span class="chk-text">${escapeHtml(item.label)}</span>
      <span class="chk-ref">${escapeHtml(item.partRef)}</span>
    </label>`;
  }).join('\n');

  const setupCommands = `# 1. Check Python 3.10 or newer
python3 --version
# Expected: Python 3.10.12 (or 3.11 / 3.12)

# 2. Create project folder and virtual environment
mkdir e_path_finder && cd e_path_finder
python3 -m venv .venv
source .venv/bin/activate      # Windows: .venv\\Scripts\\activate

# 3. Install pygame and save requirements.txt
pip install pygame
echo "pygame>=2.5.0" > requirements.txt`;

  const helloPygameCode = `# hello_pygame.py — 10-line window test (GIVEN)
import pygame

pygame.init()
screen = pygame.display.set_mode((360, 180))
pygame.display.set_caption("E Path Finder - Hello!")
screen.fill((228, 229, 231))
pygame.draw.circle(screen, (242, 84, 27), (180, 90), 22)
pygame.display.flip()
pygame.time.wait(1500)
pygame.quit()`;

  const defaultMapPy = `# map_grid.py — 20x15 grid map, terrain costs, and neighbor lookup (GIVEN)
import pygame

TILE = 32
COSTS = {'.': 1, 'S': 1, 'G': 1, ',': 2, '~': 5}
COLORS = {
    '#': (44, 47, 52),     '.': (243, 244, 246),
    ',': (221, 232, 199),  '~': (197, 180, 165),
    'S': (2, 132, 199),    'G': (164, 198, 57),
}

DEFAULT_MAP = [
${DEFAULT_MAP.map((row) => `    "${row}",`).join('\n')}
]

# YOUR TURN (Optional): Make a MY_MAP list with 15 strings of 20 chars!

def find_cell(grid, target):
    for r, row in enumerate(grid):
        c = row.find(target)
        if c != -1:
            return (r, c)
    raise ValueError(f"Missing {target}")

def neighbors(grid, cell):
    r, c = cell
    for dr, dc in ((0, 1), (1, 0), (-1, 0), (0, -1)):
        nr, nc = r + dr, c + dc
        if 0 <= nr < len(grid) and 0 <= nc < len(grid[0]) and grid[nr][nc] != '#':
            yield (nr, nc)

def draw_grid(screen, grid):
    for r, row in enumerate(grid):
        for c, ch in enumerate(row):
            rect = (c * TILE, r * TILE, TILE - 1, TILE - 1)
            pygame.draw.rect(screen, COLORS[ch], rect)`;

  const robotPyCode = `# robot.py — Robot data holder for 5 coloured explorers (GIVEN)
from battery import Battery
from imu import SimIMU

class Robot:
    def __init__(self, name, strategy, color, start_pos):
        self.name = name
        self.strategy = strategy
        self.color = color
        self.pos = start_pos
        self.path = []
        self.explored = []
        self.battery = Battery()
        self.imu = SimIMU()

    def draw(self, screen, tile=32):
        r, c = self.pos
        cx = c * tile + tile // 2
        cy = r * tile + tile // 2
        pygame.draw.circle(screen, self.color, (cx, cy), tile // 3)`;

  const plannersSimpleCode = `# planners.py — Shared helpers + Random, DFS, BFS (GIVEN)
from collections import deque
import heapq, random
from map_grid import COSTS, find_cell, neighbors

def rebuild_path(parent, goal):
    path, cur = [], goal
    while cur is not None:
        path.append(cur)
        cur = parent[cur]
    return list(reversed(path))

def random_walk(grid, max_steps=220):
    cur = find_cell(grid, 'S')
    goal = find_cell(grid, 'G')
    path, explored = [cur], [cur]
    for _ in range(max_steps):
        if cur == goal:
            return path, explored, True
        cur = random.choice(list(neighbors(grid, cur)))
        path.append(cur)
        if cur not in explored:
            explored.append(cur)
    return path, explored, False

def dfs(grid):
    start, goal = find_cell(grid, 'S'), find_cell(grid, 'G')
    stack, parent, explored = [start], {start: None}, []
    while stack:
        cur = stack.pop()
        explored.append(cur)
        if cur == goal:
            return rebuild_path(parent, goal), explored, True
        for nxt in neighbors(grid, cur):
            if nxt not in parent:
                parent[nxt] = cur
                stack.append(nxt)
    return [start], explored, False

def bfs(grid):
    start, goal = find_cell(grid, 'S'), find_cell(grid, 'G')
    q, parent, explored = deque([start]), {start: None}, []
    while q:
        cur = q.popleft()
        explored.append(cur)
        if cur == goal:
            return rebuild_path(parent, goal), explored, True
        for nxt in neighbors(grid, cur):
            if nxt not in parent:
                parent[nxt] = cur
                q.append(nxt)
    return [start], explored, False`;

  const dijkstraAstarCode = `# planners.py (part 2) — Dijkstra & A* (YOUR TURN inside Dijkstra!)
def dijkstra(grid):
    start, goal = find_cell(grid, 'S'), find_cell(grid, 'G')
    pq, dist, parent, explored = [(0, start)], {start: 0}, {start: None}, []
    while pq:
        cost, cur = heapq.heappop(pq)
        if cost > dist.get(cur, 999999):
            continue
        explored.append(cur)
        if cur == goal:
            return rebuild_path(parent, goal), explored, True
        for nxt in neighbors(grid, cur):
            tile_cost = COSTS[grid[nxt[0]][nxt[1]]]
            # YOUR TURN: Replace 1 below with tile_cost!
            new_cost = cost + 1  # <-- YOUR TURN: change 1 to tile_cost
            if new_cost < dist.get(nxt, 999999):
                dist[nxt] = new_cost
                parent[nxt] = cur
                heapq.heappush(pq, (new_cost, nxt))
    return [start], explored, False

def astar(grid):
    start, goal = find_cell(grid, 'S'), find_cell(grid, 'G')
    h = lambda p: abs(p[0] - goal[0]) + abs(p[1] - goal[1])
    pq, g, parent, explored = [(h(start), 0, start)], {start: 0}, {start: None}, []
    while pq:
        _, cur_g, cur = heapq.heappop(pq)
        if cur_g > g.get(cur, 999999):
            continue
        explored.append(cur)
        if cur == goal:
            return rebuild_path(parent, goal), explored, True
        for nxt in neighbors(grid, cur):
            new_g = cur_g + COSTS[grid[nxt[0]][nxt[1]]]
            if new_g < g.get(nxt, 999999):
                g[nxt] = new_g
                parent[nxt] = cur
                heapq.heappush(pq, (new_g + h(nxt), new_g, nxt))
    return [start], explored, False`;

  const costPickCode = `# Cost counting helper (GIVEN + YOUR TURN winner picker)
def path_cost(grid, path):
    # Sum tile costs along path (skip Start cell 0)
    return sum(COSTS[grid[r][c]] for r, c in path[1:])

def pick_winner(results):
    # Filter robots that reached Goal (r['reached'] is True)
    winners = [r for r in results if r['reached']]
    # YOUR TURN: Pick the robot with the smallest r['cost']!
    # Hint: min(winners, key=lambda r: r['cost'])
    return winners[0]  # <-- YOUR TURN: replace with min(...)`;

  const batteryImuCode = `# battery.py — Robot snack bar (YOUR TURN drain rule)
class Battery:
    def __init__(self, level=100.0):
        self.level = level

    def consume(self, cell_cost):
        # YOUR TURN: Drain 0.5 * cell_cost, never drop below 0.0!
        drain = 0.0  # <-- YOUR TURN: change 0.0 to 0.5 * cell_cost
        self.level = max(0.0, self.level - drain)
        return self.level > 0.0

    def is_low(self):
        return self.level <= 20.0

# imu.py — Pretend inner-ear sensor (YOUR TURN heading rule)
import random

class SimIMU:
    def __init__(self):
        self.heading, self.speed, self.accel, self.yaw_rate = 0.0, 0.0, 0.0, 0.0

    def update(self, dr, dc, dt=0.25):
        # YOUR TURN: Map move (dr, dc) to degrees: Right=0, Down=90, Left=180, Up=270
        raw = 0 if dc == 1 else 90 if dr == 1 else 180 if dc == -1 else 270
        diff = (raw - self.heading + 180) % 360 - 180  # Safe 359->0 wrap
        new_speed = (1.0 / dt) + random.uniform(-0.15, 0.15)
        self.accel = (new_speed - self.speed) / dt
        self.speed = max(0.0, new_speed)
        self.yaw_rate = diff / dt
        self.heading = (raw + random.uniform(-0.8, 0.8)) % 360`;

  const panelPyCode = `# panel.py — Draw battery bar, pretend IMU data & scoreboard (GIVEN)
import math, pygame

def draw_panel(screen, font, robot, results, x=648):
    pygame.draw.rect(screen, (31, 33, 36), (x, 0, 272, 480))
    # Battery bar (green >20%, orange <=20%)
    bar_col = (242, 84, 27) if robot.battery.is_low() else (164, 198, 57)
    pygame.draw.rect(screen, (60, 64, 70), (x + 16, 40, 220, 18), border_radius=4)
    fill_w = int(220 * (robot.battery.level / 100.0))
    pygame.draw.rect(screen, bar_col, (x + 16, 40, fill_w, 18), border_radius=4)
    # Compass needle (from simulated IMU heading)
    rad = math.radians(robot.imu.heading)
    cx, cy = x + 56, 118
    pygame.draw.circle(screen, (90, 94, 100), (cx, cy), 28, 2)
    pygame.draw.line(screen, (242, 84, 27), (cx, cy),
                     (cx + int(22 * math.cos(rad)), cy + int(22 * math.sin(rad))), 3)`;

  const mainPyCode = `# main.py — Main game loop & controls (GIVEN)
import pygame
from map_grid import DEFAULT_MAP, draw_grid, find_cell, COSTS
from planners import random_walk, dfs, bfs, dijkstra, astar
from robot import Robot
from panel import draw_panel

pygame.init()
screen = pygame.display.set_mode((920, 480))
clock, font = pygame.time.Clock(), pygame.font.SysFont("monospace", 14)

STRATS = [("1.Random", random_walk, (100,116,139)), ("2.DFS", dfs, (124,58,237)),
          ("3.BFS", bfs, (2,132,199)), ("4.Dijkstra", dijkstra, (242,84,27)),
          ("5.A*", astar, (101,163,13))]

robots = [Robot(n, fn, col, find_cell(DEFAULT_MAP, 'S')) for n, fn, col in STRATS]
for bot in robots:
    bot.path, bot.explored, bot.reached = bot.strategy(DEFAULT_MAP)

winner = min([b for b in robots if b.reached], key=lambda b: sum(COSTS[DEFAULT_MAP[r][c]] for r,c in b.path[1:]))
step_idx, paused, speed_fps = 1, False, 6

running = True
while running:
    for e in pygame.event.get():
        if e.type == pygame.QUIT or (e.type == pygame.KEYDOWN and e.key == pygame.K_ESCAPE):
            running = False
        elif e.type == pygame.KEYDOWN:
            if e.key == pygame.K_SPACE: paused = not paused
            elif e.key == pygame.K_r: step_idx = 1; winner.battery.level = 100.0
            elif e.key in (pygame.K_EQUALS, pygame.K_KP_PLUS): speed_fps = min(20, speed_fps + 2)
            elif e.key in (pygame.K_MINUS, pygame.K_KP_MINUS): speed_fps = max(2, speed_fps - 2)

    if not paused and step_idx < len(winner.path):
        pr, pc = winner.pos
        nr, nc = winner.path[step_idx]
        if winner.battery.consume(COSTS[DEFAULT_MAP[nr][nc]]):
            winner.imu.update(nr - pr, nc - pc)
            winner.pos = (nr, nc)
            step_idx += 1

    screen.fill((228, 229, 231))
    draw_grid(screen, DEFAULT_MAP)
    for r, c in winner.path:
        pygame.draw.circle(screen, (242, 84, 27), (c * 32 + 16, r * 32 + 16), 4)
    winner.draw(screen)
    draw_panel(screen, font, winner, robots)
    pygame.display.flip()
    clock.tick(speed_fps)
pygame.quit()`;

  const expectedResultRows = computedResults
    .map((r) => {
      const isWinner = r.name.includes('Dijkstra') || r.name.includes('A*');
      return `<tr class="${isWinner ? 'winner-row' : ''}">
        <td class="fw6">${escapeHtml(r.name)}</td>
        <td class="mono num">${r.steps}</td>
        <td class="mono num">${r.exploredCount}</td>
        <td class="mono num">${r.cost}</td>
        <td class="mono num">${r.batteryLeft.toFixed(1)}%</td>
        <td>${escapeHtml(r.note)}</td>
      </tr>`;
    })
    .join('\n');

  const troubleRows = E_PATH_TROUBLESHOOTING.map(
    (r) => `<tr>
      <td class="fw6">${escapeHtml(r.symptom)}</td>
      <td>${escapeHtml(r.cause)}</td>
      <td>${escapeHtml(r.fix)}</td>
    </tr>`
  ).join('\n');

  const rubricRows = E_PATH_RUBRIC.map(
    (r) => `<tr>
      <td class="fw6">${escapeHtml(r.criterion)}</td>
      <td>${escapeHtml(r.details)}</td>
      <td class="mono num fw6">${r.points}</td>
    </tr>`
  ).join('\n');

  const resourceItems = E_PATH_RESOURCES.map(
    (res) => `<li>
      <a href="${escapeHtml(res.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(res.title)}</a>
      <span class="res-desc"> — ${escapeHtml(res.description)}</span>
    </li>`
  ).join('\n');

  const challengeItems = E_PATH_OPTIONAL_CHALLENGES.map(
    (ch) => `<li><strong>${escapeHtml(ch.title)}:</strong> ${escapeHtml(ch.detail)}</li>`
  ).join('\n');

  const instructorNotesItems = E_PATH_INSTRUCTOR_NOTES.map((note) => `<li>${escapeHtml(note)}</li>`).join('\n');

  return `<article class="sheet-doc">
  <!-- HEADER BLOCK -->
  <header id="section-overview" class="card header-card blueprint-header">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <span class="screw bl" aria-hidden="true"></span>
    <span class="screw br" aria-hidden="true"></span>

    <div class="header-top">
      <div class="header-copy">
        <div class="kicker-line">
          <span class="node-dot" aria-hidden="true"></span>
          <span>PURE PYTHON PROJECT · PYTHON 3.10+ · PYGAME · ALGORITHMS</span>
        </div>
        <h1>E Path Finder (Efficient Path Finder) – Python Project</h1>
        <p class="subtitle">
          Spawn five tiny robots on a 20×15 map, score every route by terrain cost, and watch the smartest robot travel home!
        </p>
      </div>
      <div class="header-svg-wrap">
        ${svgEPathHeaderMotif()}
      </div>
    </div>

    <table class="prop-table" aria-label="Project properties">
      <tbody>
        ${propertyRows}
      </tbody>
    </table>
  </header>

  <!-- A. THE BIG PICTURE -->
  <section id="section-big-picture" class="card mindmap-card" aria-labelledby="big-picture-title">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot lime" aria-hidden="true"></span>
      <h2 id="big-picture-title">The Big Picture: How Five Robots Race Smart</h2>
    </div>
    <p class="lead">
      Every robot tries its own brain rule to reach Goal (G). The cheapest path wins—not always the shortest!
    </p>
    <figure class="svg-figure">
      ${svgEPathMindMap()}
      <figcaption>Figure 1 · Mind map of E Path Finder: Map, 5 Robots, Explore, Cost Score, Travel, Battery, and IMU.</figcaption>
    </figure>
    <figure class="svg-figure">
      ${svgEPathFlowchart()}
      <figcaption>Figure 2 · Whole program loop from drawing the grid to reaching Goal (G).</figcaption>
    </figure>
    <div class="build-strip-4">
      <div class="build-pill"><strong>1 Map:</strong> 20×15 grid with road, grass, mud, and walls</div>
      <div class="build-pill"><strong>5 Robots:</strong> Random, DFS, BFS, Dijkstra, and A*</div>
      <div class="build-pill"><strong>1 Scoreboard:</strong> Steps, explored tiles, and total cost</div>
      <div class="build-pill"><strong>1 Panel:</strong> Live battery bar and pretend IMU compass</div>
    </div>
  </section>

  <!-- B. FINISH CHECKLIST -->
  <section id="section-checklist" class="card checklist-card" aria-labelledby="checklist-title">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot lime" aria-hidden="true"></span>
      <h2 id="checklist-title">Finish Checklist</h2>
      <span class="checklist-counter mono" id="checklist-counter">0 / 9 done</span>
    </div>
    <div class="checklist-list">
      ${checklistRows}
    </div>
  </section>

  <!-- C. PART 0 – IDEAS IN 5 MINUTES -->
  <section id="section-part-0" class="card concept-card" aria-labelledby="part-0">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <span class="part-num mono">00</span>
      <h2 id="part-0">Part 0 – Ideas in 5 Minutes</h2>
    </div>
    <p class="lead">Learn every word with a picture before writing one line of Python.</p>
    <div class="concept-grid">
      <div class="concept-item">
        <h3>1. Grid = Chessboard</h3>
        <p>The map is 20 squares wide and 15 squares tall. Each square has a row and column.</p>
      </div>
      <div class="concept-item">
        <h3>2. Cell Cost = How tired you get</h3>
        <p>A smooth road costs <strong>1</strong>. Grass costs <strong>2</strong>. Sticky mud costs <strong>5</strong>!</p>
      </div>
      <div class="concept-item">
        <h3>3. Explore vs Travel</h3>
        <p>First robots peek at squares to plan (<strong>explore</strong>). Then the winner actually drives (<strong>travel</strong>).</p>
      </div>
      <div class="concept-item">
        <h3>4. BFS = Ripples in a pond</h3>
        <p>Drops a stone at Start. Waves spread evenly and find the fewest steps—ignoring mud!</p>
      </div>
      <div class="concept-item">
        <h3>5. DFS = Maze runner</h3>
        <p>Picks one hallway and runs deep until a dead end, then backs up.</p>
      </div>
      <div class="concept-item">
        <h3>6. Dijkstra = Cheapest road first</h3>
        <p>Always checks the least tiring square next, so it walks right around mud.</p>
      </div>
      <div class="concept-item">
        <h3>7. A* = Dijkstra + Compass</h3>
        <p>Checks cheap roads while peeking toward the Goal direction, exploring far fewer squares!</p>
      </div>
      <div class="concept-item">
        <h3>8. Battery &amp; IMU = Snacks + Inner Ear</h3>
        <p><strong>Battery</strong> is the robot&apos;s snack bar (drains per move). <strong>IMU</strong> is its inner ear feeling speed and turns.</p>
      </div>
    </div>
  </section>

  <!-- D. PART 1 – SETUP -->
  <section id="section-part-1" class="card" aria-labelledby="part-1">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <span class="part-num mono">01</span>
      <h2 id="part-1">Part 1 – Setup Python 3.10+ &amp; Pygame</h2>
    </div>
    <p>Make a folder, start a clean virtual environment (<code>venv</code>), and install <code>pygame</code>:</p>
    ${renderCodeBlock(setupCommands, 'bash · create folder & install pygame', false)}
    <div class="split-two align-top">
      <div>
        <p>Run this 10-line hello test so you know Pygame draws cleanly:</p>
        ${renderCodeBlock(helloPygameCode, 'python · hello_pygame.py', true)}
      </div>
      <figure class="svg-figure">
        ${svgEPathHelloWindow()}
        <figcaption>What you should see: a grey window with one bright orange dot.</figcaption>
      </figure>
    </div>
    <div class="callout-info">
      <strong>No-install fallback:</strong> On a locked school PC where <code>pip install pygame</code> is blocked, Python&apos;s built-in <code>tkinter.Canvas</code> draws the exact same grid rectangles and circles with zero installs!
    </div>
  </section>

  <!-- E. PART 2 – DRAW THE MAP -->
  <section id="section-part-2" class="card" aria-labelledby="part-2">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <span class="part-num mono">02</span>
      <h2 id="part-2">Part 2 – Draw the 20×15 Map (map_grid.py)</h2>
    </div>
    <p>Each letter in <code>DEFAULT_MAP</code> paints one square. <span class="given-badge">GIVEN</span> plus optional <span class="turn-badge">YOUR TURN</span> map:</p>
    ${renderCodeBlock(defaultMapPy, 'python · e_path_finder/map_grid.py', true)}
    <figure class="svg-figure">
      ${svgEPathGridMap()}
      <figcaption>Figure 3 · The 20×15 default map with road (1), grass (2), mud (5), walls (#), Start (S), and Goal (G).</figcaption>
    </figure>
    <div class="capture-slot" style="min-height: 112px;">
      <span class="cam-glyph" aria-hidden="true">📷</span>
      <strong>Put your own screenshot here</strong>
      <span>Snap a picture of your 20×15 terrain grid window before spawning any robots.</span>
    </div>
  </section>

  <!-- F. PART 3 – SPAWN ROBOTS -->
  <section id="section-part-3" class="card" aria-labelledby="part-3">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <span class="part-num mono">03</span>
      <h2 id="part-3">Part 3 – Spawn 5 Robots (robot.py)</h2>
    </div>
    <p>One <code>Robot</code> blueprint holds each explorer&apos;s colour, current square, planned path, battery, and pretend IMU:</p>
    ${renderCodeBlock(robotPyCode, 'python · e_path_finder/robot.py', true)}
    <figure class="svg-figure">
      ${svgRobotClassDiagram()}
      <figcaption>Figure 4 · Robot class diagram and the 5 coloured dots spawned together at Start (S).</figcaption>
    </figure>
    <div class="callout-question">
      <span class="q-icon" aria-hidden="true">🤔</span>
      <div>
        <strong>Quick puzzle:</strong> Why do all five robots start at the exact same square with <em>different colours</em>? What would happen if all five were grey?
      </div>
    </div>
  </section>

  <!-- G. PART 4 – TEACH ROBOTS TO SEARCH -->
  <section id="section-part-4" class="card" aria-labelledby="part-4">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <span class="part-num mono">04</span>
      <h2 id="part-4">Part 4 – Teach Robots to Search (planners.py)</h2>
    </div>
    <p>First write the three simple explorers (<span class="given-badge">GIVEN</span>: <strong>Random Walker</strong>, <strong>DFS</strong>, and <strong>BFS</strong>):</p>
    ${renderCodeBlock(plannersSimpleCode, 'python · planners.py (random, dfs, bfs)', true)}
    <p>Next add <strong>Dijkstra</strong> (<span class="turn-badge">YOUR TURN</span> cost rule) and <strong>A*</strong> (adds Manhattan distance hint toward Goal):</p>
    ${renderCodeBlock(dijkstraAstarCode, 'python · planners.py (dijkstra & astar)', true)}
    <figure class="svg-figure">
      ${svgBfsVsDijkstraExplore()}
      <figcaption>Figure 5 · Explored-cell shading side by side: BFS ripples uniformly (blue) while Dijkstra hugs cheap roads (orange).</figcaption>
    </figure>
  </section>

  <!-- H. PART 5 – COUNT THE COST -->
  <section id="section-part-5" class="card" aria-labelledby="part-5">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <span class="part-num mono">05</span>
      <h2 id="part-5">Part 5 – Count the Cost &amp; Pick the Winner</h2>
    </div>
    <p><strong>Cost formula:</strong> <code>path_cost = sum of cell costs</code> for every square you step onto (Start = 0). Example 5-cell walk:</p>
    <div class="callout-info mono" style="font-size: 11.8px;">
      Start(S) → Road(.) +1 → Grass(,) +2 → Mud(~) +5 → Goal(G) +1 &nbsp;=&nbsp; <strong>Total Cost: 9</strong> &nbsp;|&nbsp; Battery used: 0.5 × 9 = <strong>4.5%</strong>
    </div>
    ${renderCodeBlock(costPickCode, 'python · cost score & winner picker', true)}
    <figure class="svg-figure">
      ${svgMudShortestVsCheapest()}
      <figcaption>Figure 6 · Shortest path (BFS, 15 steps through mud = Cost 47) vs Cheapest path (Dijkstra/A*, 23 steps around mud = Cost 25).</figcaption>
    </figure>
  </section>

  <!-- I. PART 6 – BATTERY AND IMU STATUS PANEL -->
  <section id="section-part-6" class="card" aria-labelledby="part-6">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <span class="part-num mono">06</span>
      <h2 id="part-6">Part 6 – Battery &amp; Simulated IMU Panel</h2>
    </div>
    <p>Battery starts at <strong>100%</strong>, drains <code>0.5 × cell_cost</code> per step, warns at <strong>20%</strong>, and stops at <strong>0%</strong>. The IMU is <em>pretend sensor data</em> calculated from each grid move plus tiny random noise:</p>
    ${renderCodeBlock(batteryImuCode, 'python · battery.py & imu.py (YOUR TURN)', true)}
    ${renderCodeBlock(panelPyCode, 'python · panel.py (side status drawer)', true)}
    <figure class="svg-figure">
      ${svgBatteryImuPanel()}
      <figcaption>Figure 7 · Mock Battery snack bar (20% warning mark) and Simulated IMU compass with pretend sensor numbers.</figcaption>
    </figure>
  </section>

  <!-- J. PART 7 – TRAVEL THE BEST PATH -->
  <section id="section-part-7" class="card" aria-labelledby="part-7">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot lime" aria-hidden="true"></span>
      <span class="part-num mono">07</span>
      <h2 id="part-7">Part 7 – Travel the Best Path (main.py)</h2>
    </div>
    <p>Keep your code tidy across 8 tiny files (every file under ~80 lines):</p>
    <div class="callout-info mono" style="font-size: 11px; line-height: 1.55;">
      e_path_finder/ → <strong>main.py</strong> (GIVEN loop) · <strong>map_grid.py</strong> (GIVEN + custom map) · <strong>robot.py</strong> (GIVEN) · <strong>planners.py</strong> (YOUR TURN Dijkstra) · <strong>battery.py</strong> (YOUR TURN drain) · <strong>imu.py</strong> (YOUR TURN heading) · <strong>panel.py</strong> (GIVEN) · <strong>requirements.txt</strong>
    </div>
    ${renderCodeBlock(mainPyCode, 'python · e_path_finder/main.py', true)}
    <div class="callout-info">
      <strong>Keyboard Controls:</strong> <code>SPACE</code> Start/Pause · <code>R</code> Reset · <code>1–5</code> Follow robot · <code>+/−</code> Speed · <code>ESC</code> Quit
    </div>
    <div class="capture-slot" style="min-height: 112px;">
      <span class="cam-glyph" aria-hidden="true">📷</span>
      <strong>Put your own screenshot here</strong>
      <span>Snap the winning robot reaching Goal (G) with the orange path highlighted.</span>
    </div>
  </section>

  <!-- K & L. PART 8 – TEST, FIX & REAL-WORLD USES -->
  <section id="section-part-8" class="card" aria-labelledby="part-8">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <span class="part-num mono">08</span>
      <h2 id="part-8">Part 8 – Test, Fix &amp; Real-World Uses</h2>
    </div>
    <ul class="tips-list">
      <li><strong>Test one file at a time:</strong> Run Part 1 hello window, then Part 2 map, before adding all 5 planners.</li>
      <li><strong>Check mud first:</strong> If Dijkstra walks straight across row 7, you forgot <code>COSTS[grid[nr][nc]]</code>!</li>
    </ul>
    <table class="data-table">
      <thead>
        <tr>
          <th style="width: 28%;">What happened</th>
          <th style="width: 34%;">Why it happened</th>
          <th style="width: 38%;">Easy fix</th>
        </tr>
      </thead>
      <tbody>
        ${troubleRows}
      </tbody>
    </table>

    <figure class="svg-figure" style="margin-top: 14px;">
      ${svgRealWorldUses()}
      <figcaption>Figure 10 · Real-world engineering uses: Space rover (save battery), Maze solver, and Warehouse robots.</figcaption>
    </figure>
  </section>

  <!-- M. EXPECTED OUTPUTS & DEFINITION OF DONE -->
  <section id="section-expected" class="card expected-card" aria-labelledby="expected-title">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot lime" aria-hidden="true"></span>
      <h2 id="expected-title">Expected Outputs &amp; Definition of Done</h2>
    </div>

    <figure class="svg-figure">
      ${svgMockFinalApp()}
      <figcaption>Figure 8 · Mock final app window showing winning orange path, GOAL REACHED banner, battery bar, and IMU panel.</figcaption>
    </figure>

    <figure class="svg-figure">
      ${svgMockTerminalScoreboard()}
      <figcaption>Figure 9 · Mock terminal scoreboard printout comparing all 5 explorers.</figcaption>
    </figure>

    <h3>Exact Computed Results on DEFAULT_MAP (20×15)</h3>
    <table class="data-table">
      <thead>
        <tr>
          <th>Robot</th>
          <th class="num">Steps</th>
          <th class="num">Explored</th>
          <th class="num">Cost</th>
          <th class="num">Battery Left</th>
          <th>Behavior</th>
        </tr>
      </thead>
      <tbody>
        ${expectedResultRows}
      </tbody>
    </table>

    <div class="expected-stack">
      <div class="scoreboard-grid">
        <div class="score-tile">
          <div class="score-val mono">Cost 25</div>
          <div class="score-lbl">Dijkstra &amp; A* beat BFS (Cost 47)</div>
        </div>
        <div class="score-tile">
          <div class="score-val mono">59 tiles</div>
          <div class="score-lbl">A* explores 2.5× fewer tiles than Dijkstra</div>
        </div>
        <div class="score-tile">
          <div class="score-val mono">87.5%</div>
          <div class="score-lbl">Winner reaches Goal with battery to spare</div>
        </div>
      </div>

      <div class="success-box">
        <h3>Definition of Done</h3>
        <p class="done-copy">
          Your project is complete when all 5 robots explore the 20×15 map, the scoreboard picks the cheapest mud-avoiding path (Cost 25), and the winning robot drives smoothly to <strong>GOAL REACHED</strong> while updating the Battery bar and Simulated IMU panel.
        </p>
      </div>
    </div>
  </section>

  <!-- N & O. DELIVERABLES & GRADING RUBRIC -->
  <section id="section-deliverables" class="card deliverables-card" aria-labelledby="deliverables-title">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <h2 id="deliverables-title">What to Hand In (Deliverables)</h2>
    </div>
    <ol class="deliv-list">
      <li><strong>Screen recording:</strong> Full run showing exploration, scoreboard, and winner driving to Goal.</li>
      <li><strong>Scoreboard screenshot:</strong> Clear picture of the final window with Cost 25 and <code>GOAL REACHED!</code>.</li>
      <li><strong>Source code zip + requirements.txt:</strong> Your 7 clean Python modules and <code>requirements.txt</code>.</li>
      <li><strong>3-sentence reflection:</strong> Three short sentences on what you learned about BFS vs Dijkstra/A*.</li>
      <li><strong>Short LinkedIn post:</strong> 3–4 friendly sentences sharing your demo clip and terrain-cost lesson.</li>
    </ol>
    <div class="split-two">
      <div class="capture-slot">
        <span class="cam-glyph" aria-hidden="true">📷</span>
        <strong>Put your own screenshot here</strong>
        <span>Final Pygame scoreboard + Battery/IMU panel screenshot.</span>
      </div>
      <div class="capture-slot">
        <span class="cam-glyph" aria-hidden="true">📷</span>
        <strong>Put your own screenshot here</strong>
        <span>Your custom drawn map (MY_MAP) tested with A* winning!</span>
      </div>
    </div>
  </section>

  <section class="card rubric-card" aria-labelledby="rubric-title">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <h2 id="rubric-title">Grading Rubric (100 Points)</h2>
    </div>
    <table class="data-table">
      <thead>
        <tr>
          <th style="width: 30%;">Part</th>
          <th style="width: 58%;">How to get full points</th>
          <th style="width: 12%;">Pts</th>
        </tr>
      </thead>
      <tbody>
        ${rubricRows}
        <tr class="total-row">
          <td colspan="2" class="fw6">Total Score</td>
          <td class="mono num fw6">100</td>
        </tr>
      </tbody>
    </table>
  </section>

  <!-- P & Q. FREE RESOURCES & OPTIONAL CHALLENGES -->
  <section id="section-resources" class="card resources-card" aria-labelledby="resources-title">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="split-two align-top">
      <div>
        <div class="section-head">
          <span class="node-dot" aria-hidden="true"></span>
          <h2 id="resources-title">Free Helpful Links</h2>
        </div>
        <ul class="res-list">
          ${resourceItems}
        </ul>
      </div>
      <div>
        <div class="section-head">
          <span class="node-dot lime" aria-hidden="true"></span>
          <h2>Optional Challenges (8 Ideas)</h2>
        </div>
        <ul class="adv-list">
          ${challengeItems}
        </ul>
      </div>
    </div>
  </section>

  <!-- R. NOTES FOR THE INSTRUCTOR -->
  <section class="card instructor-card" aria-labelledby="instructor-title">
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <h2 id="instructor-title">Notes for the Instructor (Design Fixes Applied)</h2>
    </div>
    <ul class="notes-list">
      ${instructorNotesItems}
    </ul>
  </section>
</article>`;
}

export function buildEPathFinderStandaloneHtml(): string {
  const css = buildTaskSheetCss({
    topLeft: 'E PATH FINDER – PYTHON PROJECT',
    topRight: 'PYTHON 3.10+ · PYGAME · ALGORITHMS',
    footerLabel: 'E Path Finder',
  });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>E Path Finder (Efficient Path Finder) – Python Project</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Sora:wght@600;700;800&display=swap" rel="stylesheet" />
  <style>${css}</style>
</head>
<body class="standalone-sheet">
  <div class="standalone-bar no-print">
    <div class="standalone-bar-inner">
      <span class="standalone-brand">
        <span class="node-dot" aria-hidden="true"></span>
        <span>E Path Finder – Python Project · Print View</span>
      </span>
      <button type="button" class="standalone-print-btn" onclick="window.print()">
        Print / Save as PDF
      </button>
    </div>
  </div>
  ${buildEPathFinderBodyHtml({ interactiveReactCheckboxes: false })}
  <footer class="screen-footer">E Path Finder · A4 Print-Ready Student Sheet</footer>
  <script>
    (function () {
      var KEY = 'e_path_finder_checklist_v1';
      var saved = {};
      try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
      var inputs = document.querySelectorAll('input[data-checklist-id]');
      var counter = document.getElementById('checklist-counter');
      function updateCounter() {
        var done = 0;
        inputs.forEach(function (el) { if (el.checked) done++; });
        if (counter) counter.textContent = done + ' / ' + inputs.length + ' done';
      }
      inputs.forEach(function (el) {
        var id = el.getAttribute('data-checklist-id');
        if (saved[id]) el.checked = true;
        el.addEventListener('change', function () {
          saved[id] = el.checked;
          try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
          updateCounter();
        });
      });
      updateCounter();
    })();
  </script>
</body>
</html>`;
}
