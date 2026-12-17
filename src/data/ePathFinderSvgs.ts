import {
  DEFAULT_MAP,
  runAllPlannersOnDefaultMap,
  runBfs,
  runDijkstra,
  type GridPoint,
} from './ePathFinderContent';

const TILE_COLORS: Record<string, string> = {
  '#': '#2C2F34', // wall charcoal
  '.': '#F3F4F6', // road light grey
  ',': '#DDE8C7', // grass muted lime tint
  '~': '#C5B4A5', // mud warm grey-brown
  S: '#0284C7',   // start marker
  G: '#A4C639',   // goal volt lime
};

function renderMiniGridTiles(params: {
  x0: number;
  y0: number;
  tile: number;
  exploredSet?: Set<string>;
  exploredFill?: string;
  path?: GridPoint[];
  pathStroke?: string;
  showStartGoalLabels?: boolean;
}): string {
  const {
    x0,
    y0,
    tile,
    exploredSet,
    exploredFill,
    path,
    pathStroke = '#F2541B',
    showStartGoalLabels = true,
  } = params;

  const rects: string[] = [];
  for (let r = 0; r < DEFAULT_MAP.length; r++) {
    for (let c = 0; c < DEFAULT_MAP[r].length; c++) {
      const ch = DEFAULT_MAP[r][c];
      const px = x0 + c * tile;
      const py = y0 + r * tile;
      const fill = TILE_COLORS[ch] ?? '#F3F4F6';
      rects.push(
        `<rect x="${px}" y="${py}" width="${tile}" height="${tile}" fill="${fill}" stroke="#D1D3D6" stroke-width="0.5"/>`
      );
      if (exploredSet && exploredFill && ch !== '#' && ch !== 'S' && ch !== 'G' && exploredSet.has(`${r},${c}`)) {
        rects.push(
          `<rect x="${px + 0.6}" y="${py + 0.6}" width="${tile - 1.2}" height="${tile - 1.2}" fill="${exploredFill}" fill-opacity="0.34"/>`
        );
      }
      if (showStartGoalLabels && (ch === 'S' || ch === 'G')) {
        rects.push(
          `<text x="${px + tile / 2}" y="${py + tile * 0.72}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="${Math.max(7, tile * 0.52)}" font-weight="700" fill="${ch === 'S' ? '#FFFFFF' : '#1E2407'}">${ch}</text>`
        );
      }
    }
  }

  let pathSvg = '';
  if (path && path.length > 1) {
    const pts = path
      .map((p) => `${(x0 + p.col * tile + tile / 2).toFixed(1)},${(y0 + p.row * tile + tile / 2).toFixed(1)}`)
      .join(' ');
    pathSvg = `<polyline points="${pts}" fill="none" stroke="${pathStroke}" stroke-width="${Math.max(2, tile * 0.22)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }

  return `${rects.join('')}${pathSvg}`;
}

export function svgEPathHeaderMotif(): string {
  return `<svg viewBox="0 0 264 118" width="264" height="118" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Minimalist grid map with point robot, orange LED dot, and dashed path">
  <defs>
    <pattern id="epfHdrGrid" width="14" height="14" patternUnits="userSpaceOnUse">
      <path d="M 14 0 L 0 0 0 14" fill="none" stroke="#C8CACD" stroke-width="0.7"/>
    </pattern>
  </defs>
  <rect x="2" y="2" width="260" height="114" rx="8" fill="#EAEBEC" stroke="#C8CACD" stroke-width="1"/>
  <rect x="14" y="14" width="236" height="84" rx="5" fill="url(#epfHdrGrid)" stroke="#9EA3A8" stroke-width="1"/>

  <!-- Wall blocks & mud patch -->
  <rect x="70" y="28" width="28" height="42" rx="2" fill="#2C2F34"/>
  <rect x="140" y="42" width="28" height="42" rx="2" fill="#2C2F34"/>
  <rect x="98" y="42" width="42" height="28" rx="2" fill="#C5B4A5" opacity="0.8"/>
  <text x="119" y="59" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#4A3B2E">mud=5</text>

  <!-- Dashed optimal route around mud -->
  <polyline points="35,56 56,56 56,21 126,21 126,35 182,35 182,63 224,63" fill="none" stroke="#F2541B" stroke-width="2.4" stroke-dasharray="5 3" stroke-linecap="round" stroke-linejoin="round"/>

  <!-- Start robot dot with orange LED -->
  <circle cx="35" cy="56" r="9" fill="#262626" stroke="#9EA3A8" stroke-width="1.3"/>
  <circle cx="38" cy="53" r="2.6" fill="#F2541B"/>

  <!-- Goal marker -->
  <rect x="215" y="54" width="18" height="18" rx="4" fill="#A4C639" stroke="#4D6310" stroke-width="1.3"/>
  <text x="224" y="66.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" fill="#262626">G</text>

  <text x="132" y="109" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#5A5D62">20×15 GRID · PURE PYTHON · CHEAPEST PATH WINS</text>
</svg>`;
}

export function svgEPathMindMap(): string {
  return `<svg viewBox="0 0 700 282" width="700" height="282" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mind map with E Path Finder in the center, 5 main branches, and Battery plus IMU side branches">
  <defs>
    <marker id="epfArrowO" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#F2541B"/>
    </marker>
    <marker id="epfArrowD" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#4A4D52"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="700" height="282" rx="8" fill="#EAEBEC" stroke="#C8CACD"/>
  <rect x="598" y="8" width="88" height="20" rx="4" fill="#E4E5E7" stroke="#C8CACD"/>
  <text x="642" y="21" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600" fill="#5A5D62">Illustration</text>

  <!-- Main connectors from center (350, 140) -->
  <path d="M 268 122 L 194 82" stroke="#F2541B" stroke-width="1.8" marker-end="url(#epfArrowO)"/>
  <path d="M 350 102 L 350 76" stroke="#F2541B" stroke-width="1.8" marker-end="url(#epfArrowO)"/>
  <path d="M 432 122 L 506 82" stroke="#F2541B" stroke-width="1.8" marker-end="url(#epfArrowO)"/>
  <path d="M 272 158 L 204 198" stroke="#4A4D52" stroke-width="1.7" marker-end="url(#epfArrowD)"/>
  <path d="M 428 158 L 496 198" stroke="#F2541B" stroke-width="1.8" marker-end="url(#epfArrowO)"/>

  <!-- Sequence arrows top -->
  <path d="M 206 58 L 250 58" stroke="#4D6310" stroke-width="1.4" marker-end="url(#epfArrowD)"/>
  <path d="M 450 58 L 494 58" stroke="#4D6310" stroke-width="1.4" marker-end="url(#epfArrowD)"/>

  <!-- Side branches from Branch 5 (Travel) to Battery & IMU -->
  <path d="M 594 218 L 620 218" stroke="#4D6310" stroke-width="1.4" stroke-dasharray="3 2"/>
  <path d="M 420 226 L 392 226" stroke="#4D6310" stroke-width="1.4" stroke-dasharray="3 2"/>

  <!-- Center Hub -->
  <rect x="262" y="102" width="176" height="72" rx="12" fill="#262626" stroke="#F2541B" stroke-width="2"/>
  <circle cx="278" cy="118" r="4" fill="#F2541B"/>
  <text x="350" y="128" text-anchor="middle" font-family="Sora, sans-serif" font-size="13" font-weight="700" fill="#EAEBEC">E Path Finder</text>
  <text x="350" y="146" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="10.5" fill="#C8CACD">5 Robots · 1 Grid Map</text>
  <text x="350" y="162" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#A4C639">Cheapest Route Wins</text>

  <!-- 1. Map -->
  <rect x="16" y="34" width="188" height="54" rx="9" fill="#F4F5F6" stroke="#9EA3A8" stroke-width="1.3"/>
  <text x="28" y="53" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#262626">1. 🗺️ 20×15 Map</text>
  <text x="28" y="69" font-family="Inter Tight, sans-serif" font-size="10" fill="#4A4D52">Road=1 · Grass=2 · Mud=5</text>
  <text x="28" y="81" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#C93B08">Walls block · S → G</text>

  <!-- 2. Spawn robots -->
  <rect x="256" y="32" width="188" height="44" rx="9" fill="#F4F5F6" stroke="#9EA3A8" stroke-width="1.3"/>
  <text x="350" y="50" text-anchor="middle" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#262626">2. 🤖 Spawn 5 Robots</text>
  <text x="350" y="65" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="10" fill="#4A4D52">5 colours, 5 brain rules</text>

  <!-- 3. Explore paths -->
  <rect x="496" y="34" width="188" height="54" rx="9" fill="#F4F5F6" stroke="#9EA3A8" stroke-width="1.3"/>
  <text x="508" y="53" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#262626">3. 🔍 Explore Paths</text>
  <text x="508" y="69" font-family="Inter Tight, sans-serif" font-size="10" fill="#4A4D52">Random, DFS, BFS, Dijkstra, A*</text>
  <text x="508" y="81" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#C93B08">Animate ripples on grid</text>

  <!-- 4. Compare costs -->
  <rect x="16" y="196" width="200" height="62" rx="9" fill="#E4E5E7" stroke="#9EA3A8" stroke-width="1.3"/>
  <text x="28" y="216" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#262626">4. 💰 Compare Costs</text>
  <text x="28" y="232" font-family="Inter Tight, sans-serif" font-size="10" fill="#4A4D52">Add up tile costs per route</text>
  <text x="28" y="246" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#4D6310">Shortest != Cheapest!</text>

  <!-- 5. Travel best path -->
  <rect x="420" y="196" width="174" height="62" rx="9" fill="#F6DFD6" stroke="#F2541B" stroke-width="1.5"/>
  <text x="432" y="216" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#262626">5. 🏁 Travel Best Path</text>
  <text x="432" y="232" font-family="Inter Tight, sans-serif" font-size="10" fill="#4A4D52">Highlight orange route</text>
  <text x="432" y="246" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#C93B08">Drive Start → Goal!</text>

  <!-- Side branch: Battery -->
  <rect x="242" y="202" width="150" height="52" rx="8" fill="#EDF3DB" stroke="#A4C639" stroke-width="1.3"/>
  <text x="252" y="220" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">🔋 Battery</text>
  <text x="252" y="234" font-family="Inter Tight, sans-serif" font-size="9.5" fill="#4A4D52">100% − 0.5 × cost</text>
  <text x="252" y="247" font-family="JetBrains Mono, monospace" font-size="8" fill="#4D6310">Warn at 20%</text>

  <!-- Side branch: IMU -->
  <rect x="614" y="196" width="76" height="62" rx="8" fill="#F4F5F6" stroke="#9EA3A8" stroke-width="1.3"/>
  <text x="652" y="215" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">🧭 IMU</text>
  <text x="652" y="230" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#5A5D62">Heading</text>
  <text x="652" y="242" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#5A5D62">Speed</text>
  <text x="652" y="253" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#5A5D62">Yaw rate</text>
</svg>`;
}

export function svgEPathFlowchart(): string {
  const steps = [
    { label: '1. Draw Map', sub: '20×15 tiles', dark: true },
    { label: '2. Spawn 5', sub: 'at Start S', dark: false },
    { label: '3. Search', sub: 'animate cells', dark: false },
    { label: '4. Compare', sub: 'score table', dark: false },
    { label: '5. Pick Best', sub: 'min cost', accent: true },
    { label: '6. Travel', sub: 'battery + IMU', dark: false },
    { label: '7. Done!', sub: 'GOAL REACHED', lime: true },
  ];

  const boxes = steps
    .map((s, idx) => {
      const x = 14 + idx * 96;
      const fill = s.dark ? '#262626' : s.accent ? '#F6DFD6' : s.lime ? '#EDF3DB' : '#F4F5F6';
      const stroke = s.accent ? '#F2541B' : s.lime ? '#A4C639' : '#9EA3A8';
      const fg = s.dark ? '#EAEBEC' : '#262626';
      const subFg = s.dark ? '#C8CACD' : s.accent ? '#C93B08' : '#5A5D62';
      const arrow =
        idx < steps.length - 1
          ? `<line x1="${x + 84}" y1="68" x2="${x + 95}" y2="68" stroke="#F2541B" stroke-width="1.6" marker-end="url(#fcArrow)"/>`
          : '';
      return `
        <rect x="${x}" y="42" width="84" height="52" rx="7" fill="${fill}" stroke="${stroke}" stroke-width="1.4"/>
        <text x="${x + 42}" y="63" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="${fg}">${s.label}</text>
        <text x="${x + 42}" y="79" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="${subFg}">${s.sub}</text>
        ${arrow}
      `;
    })
    .join('');

  return `<svg viewBox="0 0 700 124" width="700" height="124" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="7-step program flowchart from Draw Map to GOAL REACHED">
  <defs>
    <marker id="fcArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#F2541B"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="700" height="124" rx="8" fill="#EAEBEC" stroke="#C8CACD"/>
  <text x="16" y="23" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#262626">Program Loop Flow (SPACE = Pause · R = Reset)</text>
  <rect x="598" y="8" width="88" height="19" rx="4" fill="#E4E5E7" stroke="#C8CACD"/>
  <text x="642" y="21" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600" fill="#5A5D62">Illustration</text>
  ${boxes}
  <text x="350" y="112" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#5A5D62">Press R anytime to reset all 5 robots · Press 1–5 to inspect any robot</text>
</svg>`;
}

export function svgEPathHelloWindow(): string {
  return `<svg viewBox="0 0 320 154" width="320" height="154" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mock hello window created by the 10-line Pygame test">
  <rect x="0" y="0" width="320" height="154" rx="8" fill="#262626" stroke="#3A3D42"/>
  <rect x="0" y="0" width="320" height="24" rx="8" fill="#32353A"/>
  <circle cx="14" cy="12" r="4" fill="#F2541B"/>
  <circle cx="26" cy="12" r="4" fill="#A4C639"/>
  <circle cx="38" cy="12" r="4" fill="#9EA3A8"/>
  <text x="150" y="15.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#EAEBEC">E Path Finder - Hello!</text>
  <rect x="242" y="4" width="70" height="16" rx="3" fill="#262626" stroke="#5A5D62"/>
  <text x="277" y="14.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#C8CACD">Illustration</text>

  <rect x="14" y="34" width="292" height="106" rx="5" fill="#E4E5E7"/>
  <circle cx="160" cy="84" r="18" fill="#F2541B" stroke="#262626" stroke-width="2"/>
  <text x="160" y="122" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#262626">Pygame window works! Ready for Part 2.</text>
</svg>`;
}

export function svgEPathGridMap(): string {
  const tile = 21;
  const x0 = 18;
  const y0 = 36;
  const gridSvg = renderMiniGridTiles({ x0, y0, tile, showStartGoalLabels: true });

  return `<svg viewBox="0 0 700 374" width="700" height="374" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="20 by 15 terrain grid map with legend showing road, grass, mud, wall, start, and goal">
  <rect x="0" y="0" width="700" height="374" rx="8" fill="#EAEBEC" stroke="#C8CACD"/>
  <text x="18" y="22" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#262626">20×15 Grid Map (DEFAULT_MAP) &amp; Terrain Cost Legend</text>
  <rect x="598" y="8" width="88" height="20" rx="4" fill="#E4E5E7" stroke="#C8CACD"/>
  <text x="642" y="21" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600" fill="#5A5D62">Illustration</text>

  <!-- 20*21 = 420, 15*21 = 315 -->
  <rect x="${x0 - 2}" y="${y0 - 2}" width="${20 * tile + 4}" height="${15 * tile + 4}" rx="3" fill="#262626"/>
  ${gridSvg}

  <!-- Right Legend Panel -->
  <rect x="458" y="34" width="224" height="317" rx="8" fill="#F4F5F6" stroke="#C8CACD"/>
  <text x="474" y="56" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#262626">Map Key (map_grid.py)</text>

  <rect x="474" y="72" width="20" height="20" rx="3" fill="#F3F4F6" stroke="#9EA3A8"/>
  <text x="504" y="86" font-family="Sora, sans-serif" font-size="10.5" font-weight="600" fill="#262626">'.' Road (cost = 1)</text>

  <rect x="474" y="104" width="20" height="20" rx="3" fill="#DDE8C7" stroke="#9EA3A8"/>
  <text x="504" y="118" font-family="Sora, sans-serif" font-size="10.5" font-weight="600" fill="#262626">',' Grass (cost = 2)</text>

  <rect x="474" y="136" width="20" height="20" rx="3" fill="#C5B4A5" stroke="#9EA3A8"/>
  <text x="484" y="150" text-anchor="middle" font-family="Sora, sans-serif" font-size="13" font-weight="700" fill="#5A4535">~</text>
  <text x="504" y="150" font-family="Sora, sans-serif" font-size="10.5" font-weight="600" fill="#262626">Tilde '~' Mud (cost = 5!)</text>

  <rect x="474" y="168" width="20" height="20" rx="3" fill="#2C2F34" stroke="#262626"/>
  <text x="504" y="182" font-family="Sora, sans-serif" font-size="10.5" font-weight="600" fill="#262626">'#' Wall (blocked)</text>

  <rect x="474" y="200" width="20" height="20" rx="3" fill="#0284C7"/>
  <text x="484" y="214" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#FFF">S</text>
  <text x="504" y="214" font-family="Sora, sans-serif" font-size="10.5" font-weight="600" fill="#262626">'S' Start (row 7, col 1)</text>

  <rect x="474" y="232" width="20" height="20" rx="3" fill="#A4C639"/>
  <text x="484" y="246" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#1E2407">G</text>
  <text x="504" y="246" font-family="Sora, sans-serif" font-size="10.5" font-weight="600" fill="#262626">'G' Goal (row 7, col 16)</text>

  <rect x="474" y="268" width="192" height="68" rx="6" fill="#E4E5E7" stroke="#C8CACD"/>
  <text x="484" y="287" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#C93B08">Notice the Mud Trap!</text>
  <text x="484" y="303" font-family="Inter Tight, sans-serif" font-size="9.5" fill="#4A4D52">Straight across row 7 crosses 8 mud</text>
  <text x="484" y="317" font-family="Inter Tight, sans-serif" font-size="9.5" fill="#4A4D52">tiles (~). Top road loop avoids mud!</text>
</svg>`;
}

export function svgRobotClassDiagram(): string {
  const bots = [
    { name: '1. Random', color: '#64748B', dx: 0 },
    { name: '2. DFS', color: '#7C3AED', dx: 1 },
    { name: '3. BFS', color: '#0284C7', dx: 2 },
    { name: '4. Dijkstra', color: '#F2541B', dx: 3 },
    { name: '5. A*', color: '#65A30D', dx: 4 },
  ];

  const botDots = bots
    .map((b) => {
      const cx = 420 + b.dx * 54;
      return `
        <circle cx="${cx}" cy="112" r="14" fill="${b.color}" stroke="#262626" stroke-width="1.5"/>
        <circle cx="${cx + 4}" cy="108" r="2.6" fill="#FFFFFF"/>
        <text x="${cx}" y="142" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#262626">${b.name}</text>
      `;
    })
    .join('');

  return `<svg viewBox="0 0 700 186" width="700" height="186" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Robot class diagram and 5 coloured robot explorers spawned at Start">
  <rect x="0" y="0" width="700" height="186" rx="8" fill="#EAEBEC" stroke="#C8CACD"/>
  <rect x="598" y="8" width="88" height="20" rx="4" fill="#E4E5E7" stroke="#C8CACD"/>
  <text x="642" y="21" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600" fill="#5A5D62">Illustration</text>

  <!-- Class box -->
  <rect x="18" y="18" width="320" height="150" rx="8" fill="#F4F5F6" stroke="#262626" stroke-width="1.5"/>
  <rect x="18" y="18" width="320" height="30" rx="8" fill="#262626"/>
  <text x="178" y="37" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11.5" font-weight="700" fill="#EAEBEC">class Robot</text>
  <text x="32" y="66" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#262626">+ name, strategy, color</text>
  <text x="32" y="82" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#262626">+ row, col, path, explored</text>
  <text x="32" y="98" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#262626">+ battery: Battery (100%)</text>
  <text x="32" y="114" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#262626">+ imu: SimIMU (heading, speed)</text>
  <line x1="26" y1="126" x2="330" y2="126" stroke="#C8CACD"/>
  <text x="32" y="143" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#C93B08">+ step_along_path(grid, dt)</text>
  <text x="32" y="159" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#4D6310">+ total_cost(grid) -&gt; int</text>

  <!-- Arrow to 5 spawned bots -->
  <line x1="338" y1="92" x2="386" y2="92" stroke="#F2541B" stroke-width="1.8"/>
  <polygon points="392,92 382,87 382,97" fill="#F2541B"/>

  <rect x="394" y="42" width="286" height="122" rx="8" fill="#E4E5E7" stroke="#9EA3A8"/>
  <text x="537" y="66" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#262626">5 Tiny Explorers Spawn at S (7, 1)</text>
  ${botDots}
</svg>`;
}

export function svgBfsVsDijkstraExplore(): string {
  const bfsRes = runBfs(DEFAULT_MAP);
  const dijRes = runDijkstra(DEFAULT_MAP);
  const bfsSet = new Set(bfsRes.explored.map((p) => `${p.row},${p.col}`));
  const dijSet = new Set(dijRes.explored.map((p) => `${p.row},${p.col}`));
  const tile = 15;

  const leftGrid = renderMiniGridTiles({
    x0: 18,
    y0: 44,
    tile,
    exploredSet: bfsSet,
    exploredFill: '#0284C7',
    path: bfsRes.path,
    pathStroke: '#0284C7',
    showStartGoalLabels: true,
  });

  const rightGrid = renderMiniGridTiles({
    x0: 382,
    y0: 44,
    tile,
    exploredSet: dijSet,
    exploredFill: '#F2541B',
    path: dijRes.path,
    pathStroke: '#F2541B',
    showStartGoalLabels: true,
  });

  return `<svg viewBox="0 0 700 310" width="700" height="310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Side by side comparison of BFS ripples going through mud versus Dijkstra expanding cheapest road around mud">
  <rect x="0" y="0" width="700" height="310" rx="8" fill="#EAEBEC" stroke="#C8CACD"/>
  <text x="18" y="23" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#262626">BFS (Pond Ripples) vs Dijkstra (Cheapest Road First)</text>
  <rect x="598" y="8" width="88" height="19" rx="4" fill="#E4E5E7" stroke="#C8CACD"/>
  <text x="642" y="21" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600" fill="#5A5D62">Illustration</text>

  <text x="168" y="38" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#0284C7">BFS · ${bfsRes.steps} steps · Cost ${bfsRes.cost} (Mud!)</text>
  ${leftGrid}

  <text x="532" y="38" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#C93B08">Dijkstra · ${dijRes.steps} steps · Cost ${dijRes.cost} (Winner!)</text>
  ${rightGrid}

  <text x="168" y="294" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#4A4D52">Blue tint = ${bfsRes.exploredCount} explored · ignores tile cost</text>
  <text x="532" y="294" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#4A4D52">Orange tint = ${dijRes.exploredCount} explored · dodges mud (~=5)</text>
</svg>`;
}

export function svgMudShortestVsCheapest(): string {
  const bfsRes = runBfs(DEFAULT_MAP);
  const dijRes = runDijkstra(DEFAULT_MAP);
  const tile = 19;
  const x0 = 18;
  const y0 = 38;
  const grid = renderMiniGridTiles({ x0, y0, tile, showStartGoalLabels: true });

  const bfsPts = bfsRes.path
    .map((p) => `${(x0 + p.col * tile + tile / 2).toFixed(1)},${(y0 + p.row * tile + tile / 2 - 2).toFixed(1)}`)
    .join(' ');
  const dijPts = dijRes.path
    .map((p) => `${(x0 + p.col * tile + tile / 2).toFixed(1)},${(y0 + p.row * tile + tile / 2).toFixed(1)}`)
    .join(' ');

  return `<svg viewBox="0 0 700 340" width="700" height="340" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="BFS shortest path plowing through mud versus Dijkstra cheapest path looping around on paved road">
  <rect x="0" y="0" width="700" height="340" rx="8" fill="#EAEBEC" stroke="#C8CACD"/>
  <text x="18" y="23" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#262626">Key Lesson: Shortest (${bfsRes.steps} steps) Is NOT Cheapest (Cost ${dijRes.cost} vs ${bfsRes.cost})!</text>
  <rect x="598" y="8" width="88" height="19" rx="4" fill="#E4E5E7" stroke="#C8CACD"/>
  <text x="642" y="21" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600" fill="#5A5D62">Illustration</text>

  <rect x="${x0 - 2}" y="${y0 - 2}" width="${20 * tile + 4}" height="${15 * tile + 4}" rx="3" fill="#262626"/>
  ${grid}
  <polyline points="${bfsPts}" fill="none" stroke="#0284C7" stroke-width="3.2" stroke-dasharray="5 3" stroke-linecap="round"/>
  <polyline points="${dijPts}" fill="none" stroke="#F2541B" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/>

  <!-- Callout Box on Right -->
  <rect x="416" y="38" width="268" height="130" rx="8" fill="#F4F5F6" stroke="#0284C7" stroke-width="1.4"/>
  <text x="430" y="60" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#0284C7">BFS (Dashed Blue) — Straight</text>
  <text x="430" y="79" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#262626">Steps: ${bfsRes.steps} (shortest!)</text>
  <text x="430" y="96" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#262626">Crosses 8 Mud tiles (8 × 5 = 40)</text>
  <text x="430" y="114" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#0284C7">Total Cost: ${bfsRes.cost} · Battery left: ${bfsRes.batteryLeft}%</text>
  <text x="430" y="135" font-family="Inter Tight, sans-serif" font-size="9.5" fill="#4A4D52">Counts steps only — ignores mud pain!</text>
  <text x="430" y="150" font-family="Inter Tight, sans-serif" font-size="9.5" fill="#4A4D52">Uses ${bfsRes.batteryNeeded}% battery snack bar.</text>

  <rect x="416" y="182" width="268" height="140" rx="8" fill="#F6DFD6" stroke="#F2541B" stroke-width="1.6"/>
  <text x="430" y="204" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#C93B08">Dijkstra &amp; A* (Solid Orange) — Smart</text>
  <text x="430" y="223" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#262626">Steps: ${dijRes.steps} (+8 extra road steps)</text>
  <text x="430" y="240" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#262626">Crosses 0 Mud tiles · mostly Road (1)</text>
  <text x="430" y="258" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#C93B08">Total Cost: ${dijRes.cost} · Battery left: ${dijRes.batteryLeft}%</text>
  <text x="430" y="280" font-family="Inter Tight, sans-serif" font-size="9.5" fill="#262626">Saves ${(bfsRes.cost - dijRes.cost)} cost points and ${(dijRes.batteryLeft - bfsRes.batteryLeft).toFixed(1)}% battery!</text>
  <text x="430" y="298" font-family="JetBrains Mono, monospace" font-size="8.8" fill="#4D6310">WINNER PATH CHOSEN FOR ROBOT TRAVEL</text>
</svg>`;
}

export function svgBatteryImuPanel(): string {
  return `<svg viewBox="0 0 700 222" width="700" height="222" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mock battery bar and simulated IMU compass panel showing pretend sensor readings">
  <rect x="0" y="0" width="700" height="222" rx="8" fill="#262626" stroke="#3A3D42"/>
  <text x="20" y="24" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#EAEBEC">Live Robot Status Panel (panel.py)</text>
  <rect x="598" y="8" width="88" height="19" rx="4" fill="#32353A" stroke="#5A5D62"/>
  <text x="642" y="21" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600" fill="#C8CACD">Illustration</text>

  <!-- Left: Battery Card -->
  <rect x="20" y="38" width="320" height="166" rx="8" fill="#1F2124" stroke="#3F4348"/>
  <text x="36" y="60" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#A4C639">BATTERY (Snack Bar)</text>
  <text x="36" y="78" font-family="JetBrains Mono, monospace" font-size="9" fill="#C8CACD">Rule: drain = 0.5 × cell_cost</text>

  <!-- Battery Bar -->
  <rect x="36" y="92" width="268" height="26" rx="5" fill="#2F3338" stroke="#9EA3A8" stroke-width="1.3"/>
  <rect x="310" y="99" width="7" height="12" rx="2" fill="#9EA3A8"/>
  <!-- 87.5% filled -->
  <rect x="39" y="95" width="229" height="20" rx="3" fill="#A4C639"/>
  <!-- 20% warning marker line -->
  <line x1="90" y1="90" x2="90" y2="120" stroke="#F2541B" stroke-width="2" stroke-dasharray="3 2"/>
  <text x="90" y="133" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#F2541B">20% WARN</text>
  <text x="298" y="133" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#EAEBEC">87.5%</text>

  <text x="36" y="158" font-family="JetBrains Mono, monospace" font-size="9" fill="#9EA3A8">Step on Road (1) → -0.5%</text>
  <text x="36" y="174" font-family="JetBrains Mono, monospace" font-size="9" fill="#9EA3A8">Step on Mud (5)  → -2.5%</text>
  <text x="36" y="190" font-family="JetBrains Mono, monospace" font-size="9" fill="#F2541B">At 0.0% → Robot stops!</text>

  <!-- Right: Simulated IMU Card -->
  <rect x="358" y="38" width="322" height="166" rx="8" fill="#1F2124" stroke="#3F4348"/>
  <text x="374" y="60" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#F2541B">SIMULATED IMU (Pretend Sensor Data)</text>
  <text x="374" y="77" font-family="Inter Tight, sans-serif" font-size="9.5" fill="#C8CACD">Calculated from moves + tiny random noise</text>

  <!-- Compass Circle -->
  <circle cx="430" cy="136" r="42" fill="#2A2D32" stroke="#9EA3A8" stroke-width="1.3"/>
  <text x="430" y="106" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#9EA3A8">N 270°</text>
  <text x="462" y="139" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#F2541B">0° E</text>
  <text x="430" y="172" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#9EA3A8">S 90°</text>
  <text x="398" y="139" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#9EA3A8">180°</text>
  <!-- Compass needle pointing East-North-East -->
  <line x1="430" y1="136" x2="447" y2="128" stroke="#F2541B" stroke-width="3" stroke-linecap="round"/>
  <circle cx="430" cy="136" r="4" fill="#EAEBEC"/>

  <!-- Telemetry numbers -->
  <text x="494" y="110" font-family="JetBrains Mono, monospace" font-size="10" fill="#EAEBEC">Heading : 0.4°</text>
  <text x="494" y="130" font-family="JetBrains Mono, monospace" font-size="10" fill="#EAEBEC">Speed   : 4.02 c/s</text>
  <text x="494" y="150" font-family="JetBrains Mono, monospace" font-size="10" fill="#A4C639">Accel   : +0.18 c/s²</text>
  <text x="494" y="170" font-family="JetBrains Mono, monospace" font-size="10" fill="#EAEBEC">Yaw rate: -1.2 °/s</text>
  <text x="494" y="190" font-family="JetBrains Mono, monospace" font-size="8" fill="#9EA3A8">No hardware needed!</text>
</svg>`;
}

export function svgMockFinalApp(): string {
  const dijRes = runDijkstra(DEFAULT_MAP);
  const astarRes = runAstarMock();
  const tile = 19;
  const x0 = 16;
  const y0 = 42;
  const grid = renderMiniGridTiles({
    x0,
    y0,
    tile,
    exploredSet: new Set(astarRes.explored.map((p) => `${p.row},${p.col}`)),
    exploredFill: '#A4C639',
    path: dijRes.path,
    pathStroke: '#F2541B',
    showStartGoalLabels: true,
  });

  // Robot reached Goal (7, 16)
  const gx = x0 + 16 * tile + tile / 2;
  const gy = y0 + 7 * tile + tile / 2;

  return `<svg viewBox="0 0 700 356" width="700" height="356" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mock final Pygame application window showing 20 by 15 map, winner path, GOAL REACHED banner, battery bar, and IMU panel">
  <!-- Window frame -->
  <rect x="0" y="0" width="700" height="356" rx="10" fill="#232629" stroke="#42464B" stroke-width="1.5"/>
  <rect x="0" y="0" width="700" height="28" rx="10" fill="#32353A"/>
  <circle cx="16" cy="14" r="4.5" fill="#F2541B"/>
  <circle cx="30" cy="14" r="4.5" fill="#A4C639"/>
  <circle cx="44" cy="14" r="4.5" fill="#9EA3A8"/>
  <text x="330" y="18" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#EAEBEC">E Path Finder — Winning Robot: 5. A* Explorer (Cost 25)</text>
  <rect x="602" y="5" width="84" height="18" rx="4" fill="#232626" stroke="#5A5D62"/>
  <text x="644" y="17" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="600" fill="#C8CACD">Illustration</text>

  <!-- Left Grid (20*19 = 380, 15*19 = 285) -->
  ${grid}
  <!-- Winning robot sitting at Goal -->
  <circle cx="${gx}" cy="${gy}" r="7.5" fill="#F2541B" stroke="#FFFFFF" stroke-width="1.6"/>

  <!-- GOAL REACHED banner -->
  <rect x="92" y="148" width="228" height="44" rx="8" fill="#262626" fill-opacity="0.93" stroke="#A4C639" stroke-width="2"/>
  <text x="206" y="167" text-anchor="middle" font-family="Sora, sans-serif" font-size="12.5" font-weight="800" fill="#A4C639">GOAL REACHED!</text>
  <text x="206" y="183" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#EAEBEC">23 steps · Cost 25 · 87.5% Battery</text>

  <!-- Right Side Status Panel -->
  <rect x="410" y="42" width="274" height="285" rx="8" fill="#1A1C1F" stroke="#3B3E44"/>
  <text x="424" y="64" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#EAEBEC">STATUS &amp; SCOREBOARD</text>

  <!-- Battery Bar -->
  <text x="424" y="84" font-family="JetBrains Mono, monospace" font-size="9" fill="#A4C639">Battery: 87.5% [OK]</text>
  <rect x="424" y="90" width="244" height="13" rx="3" fill="#2E3237"/>
  <rect x="424" y="90" width="213" height="13" rx="3" fill="#A4C639"/>

  <!-- IMU mini strip -->
  <rect x="424" y="112" width="244" height="58" rx="6" fill="#24272B" stroke="#3B3E44"/>
  <text x="434" y="128" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#F2541B">SIM IMU (Pretend Sensor)</text>
  <text x="434" y="144" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#EAEBEC">HDG: 90.2°  SPD: 4.0 c/s</text>
  <text x="434" y="159" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#C8CACD">ACC: 0.00   YAW: +0.3 °/s</text>

  <!-- Mini Scoreboard -->
  <text x="424" y="188" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#9EA3A8">ROBOT       STEPS  COST  BATT</text>
  <text x="424" y="204" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#9EA3A8">1.Random      76   199    0%</text>
  <text x="424" y="219" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#C4B5FD">2.DFS         49    49   75%</text>
  <text x="424" y="234" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#7DD3FC">3.BFS         15    47   76%</text>
  <text x="424" y="249" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#FDBA74">4.Dijkstra    23    25   87%</text>
  <text x="424" y="264" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#A4C639">5.A* [WIN]    23    25   87%</text>

  <line x1="424" y1="278" x2="668" y2="278" stroke="#3B3E44"/>
  <text x="424" y="295" font-family="JetBrains Mono, monospace" font-size="8" fill="#C8CACD">SPACE Pause · R Reset · 1-5 Follow</text>
  <text x="424" y="310" font-family="JetBrains Mono, monospace" font-size="8" fill="#C8CACD">+/- Speed · ESC Quit</text>
</svg>`;
}

function runAstarMock() {
  return runAllPlannersOnDefaultMap()[4];
}

export function svgMockTerminalScoreboard(): string {
  const results = runAllPlannersOnDefaultMap();
  const lines = results.map((r) => {
    const padName = r.name.padEnd(20, ' ');
    const st = String(r.steps).padStart(5, ' ');
    const ex = String(r.exploredCount).padStart(8, ' ');
    const co = String(r.cost).padStart(6, ' ');
    const ba = `${r.batteryLeft.toFixed(1)}%`.padStart(8, ' ');
    return `${padName}${st}${ex}${co}${ba}`;
  });

  return `<svg viewBox="0 0 700 184" width="700" height="184" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mock terminal console printout showing scoreboard results for all 5 robots">
  <rect x="0" y="0" width="700" height="184" rx="8" fill="#1F2124" stroke="#3A3D42"/>
  <rect x="0" y="0" width="700" height="24" rx="8" fill="#2A2D32"/>
  <circle cx="14" cy="12" r="4" fill="#F2541B"/>
  <circle cx="27" cy="12" r="4" fill="#A4C639"/>
  <circle cx="40" cy="12" r="4" fill="#9EA3A8"/>
  <text x="60" y="15.5" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#C8CACD">python main.py — Scoreboard Output</text>
  <rect x="604" y="4" width="84" height="16" rx="3" fill="#1F2124" stroke="#5A5D62"/>
  <text x="646" y="15" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#C8CACD">Illustration</text>

  <text x="18" y="45" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#A4C639">=== E PATH FINDER SCOREBOARD ===</text>
  <text x="18" y="62" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#9EA3A8">Robot               Steps  Explored  Cost  BattLeft</text>
  <text x="18" y="79" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#EAEBEC" xml:space="preserve">${lines[0]}  (STOPPED)</text>
  <text x="18" y="95" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#EAEBEC" xml:space="preserve">${lines[1]}</text>
  <text x="18" y="111" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#7DD3FC" xml:space="preserve">${lines[2]}  (mud!)</text>
  <text x="18" y="127" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#FDBA74" xml:space="preserve">${lines[3]}</text>
  <text x="18" y="143" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#A4C639" xml:space="preserve">${lines[4]}  &lt;-- WINNER</text>
  <text x="18" y="167" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#F2541B">Winner: 5. A* Explorer (Cost 25, saved 22 cost over BFS)</text>
</svg>`;
}

export function svgRealWorldUses(): string {
  return `<svg viewBox="0 0 700 176" width="700" height="176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three real-world uses of cost-aware path finding: Space Rover, Maze Solver, and Warehouse Robot">
  <rect x="0" y="0" width="700" height="176" rx="8" fill="#EAEBEC" stroke="#C8CACD"/>
  <text x="18" y="22" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#262626">Where Real Engineers Use This Exact Idea</text>
  <rect x="598" y="8" width="88" height="19" rx="4" fill="#E4E5E7" stroke="#C8CACD"/>
  <text x="642" y="21" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600" fill="#5A5D62">Illustration</text>

  <!-- Card 1: Space Mission -->
  <rect x="16" y="34" width="214" height="128" rx="8" fill="#F4F5F6" stroke="#9EA3A8"/>
  <rect x="28" y="46" width="54" height="44" rx="5" fill="#262626"/>
  <circle cx="44" cy="72" r="5" fill="#C5B4A5"/>
  <circle cx="62" cy="60" r="6" fill="#C5B4A5"/>
  <path d="M 32 82 L 46 60 L 76 52" fill="none" stroke="#F2541B" stroke-width="2"/>
  <text x="92" y="61" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#262626">🚀 Space Rover</text>
  <text x="92" y="77" font-family="JetBrains Mono, monospace" font-size="8" fill="#C93B08">Save battery!</text>
  <text x="28" y="110" font-family="Inter Tight, sans-serif" font-size="9.5" fill="#262626">Rovers skip steep rocks to save</text>
  <text x="28" y="123" font-family="Inter Tight, sans-serif" font-size="9.5" fill="#262626">solar battery power on Mars.</text>
  <text x="28" y="145" font-family="JetBrains Mono, monospace" font-size="8" fill="#4D6310">Costs: Sand=2 · Rocks=6 · Cliff=#</text>

  <!-- Card 2: Maze Solver -->
  <rect x="243" y="34" width="214" height="128" rx="8" fill="#F4F5F6" stroke="#9EA3A8"/>
  <rect x="255" y="46" width="54" height="44" rx="5" fill="#E4E5E7" stroke="#262626"/>
  <path d="M 267 46 L 267 74 M 284 60 L 284 90 M 296 46 L 296 72" stroke="#262626" stroke-width="2.5"/>
  <polyline points="260,82 276,82 276,54 303,54" fill="none" stroke="#0284C7" stroke-width="2"/>
  <text x="319" y="61" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#262626">🧩 Maze Solver</text>
  <text x="319" y="77" font-family="JetBrains Mono, monospace" font-size="8" fill="#0284C7">Fastest exit!</text>
  <text x="255" y="110" font-family="Inter Tight, sans-serif" font-size="9.5" fill="#262626">Game bots and puzzle solvers find</text>
  <text x="255" y="123" font-family="Inter Tight, sans-serif" font-size="9.5" fill="#262626">the quickest exit around walls.</text>
  <text x="255" y="145" font-family="JetBrains Mono, monospace" font-size="8" fill="#4D6310">Costs: Hall=1 · Wall=#</text>

  <!-- Card 3: Warehouse Automation -->
  <rect x="470" y="34" width="214" height="128" rx="8" fill="#F4F5F6" stroke="#9EA3A8"/>
  <rect x="482" y="46" width="54" height="44" rx="5" fill="#EAEBEC" stroke="#9EA3A8"/>
  <rect x="492" y="54" width="12" height="24" fill="#262626"/>
  <rect x="516" y="54" width="12" height="24" fill="#262626"/>
  <polyline points="486,84 508,84 508,52 532,52" fill="none" stroke="#A4C639" stroke-width="2.2"/>
  <text x="546" y="61" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#262626">🏭 Warehouse</text>
  <text x="546" y="77" font-family="JetBrains Mono, monospace" font-size="8" fill="#4D6310">Skip busy lanes!</text>
  <text x="482" y="110" font-family="Inter Tight, sans-serif" font-size="9.5" fill="#262626">Shelf bots dodge racks and skip</text>
  <text x="482" y="123" font-family="Inter Tight, sans-serif" font-size="9.5" fill="#262626">crowded packing lanes.</text>
  <text x="482" y="145" font-family="JetBrains Mono, monospace" font-size="8" fill="#4D6310">Costs: Shelf=# · Traffic=4</text>
</svg>`;
}
