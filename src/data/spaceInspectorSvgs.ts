// Inline blueprint SVGs for Space Inspector – Build a Robot That Checks Spaceships.
// Zero external images. Every explanatory SVG carries an explicit "Illustration" badge.

export function svgSiHeaderMotif(): string {
  return `<svg viewBox="0 0 210 104" width="210" height="104" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Minimalist line-art free-flying space inspector robot scanning a satellite solar panel">
  <rect x="1" y="1" width="208" height="102" rx="8" fill="#F4F5F6" stroke="#C8CACD"/>
  <!-- Satellite solar array on right -->
  <rect x="122" y="18" width="70" height="58" rx="3" fill="#E4E5E7" stroke="#262626" stroke-width="1.4"/>
  <line x1="122" y1="37" x2="192" y2="37" stroke="#9EA3A8" stroke-width="1"/>
  <line x1="122" y1="56" x2="192" y2="56" stroke="#9EA3A8" stroke-width="1"/>
  <line x1="145" y1="18" x2="145" y2="76" stroke="#9EA3A8" stroke-width="1"/>
  <line x1="169" y1="18" x2="169" y2="76" stroke="#9EA3A8" stroke-width="1"/>
  <!-- Crack + hot spot marker on panel -->
  <polyline points="154,42 160,48 157,53" fill="none" stroke="#F2541B" stroke-width="1.6" stroke-linecap="round"/>
  <circle cx="158" cy="47" r="7" fill="#F2541B" fill-opacity="0.16" stroke="#F2541B" stroke-dasharray="2 2"/>

  <!-- Scan cone from free-flying cube robot -->
  <polygon points="62,48 148,30 148,66" fill="#F2541B" fill-opacity="0.12" stroke="#F2541B" stroke-width="1" stroke-dasharray="3 3"/>

  <!-- Free-flying Astrobee-style cube robot -->
  <rect x="26" y="30" width="36" height="36" rx="7" fill="#262626" stroke="#111" stroke-width="1.2"/>
  <rect x="33" y="37" width="16" height="12" rx="3" fill="#3B3F45" stroke="#9EA3A8" stroke-width="1"/>
  <circle cx="41" cy="43" r="3" fill="#A4C639"/>
  <!-- Thruster puffs -->
  <line x1="16" y1="42" x2="23" y2="42" stroke="#9EA3A8" stroke-width="1.5" stroke-linecap="round"/>
  <line x1="14" y1="52" x2="23" y2="52" stroke="#9EA3A8" stroke-width="1.5" stroke-linecap="round"/>
  <!-- Small orange status LED -->
  <circle cx="56" cy="36" r="3.2" fill="#F2541B"/>
  <circle cx="56" cy="36" r="5.5" fill="none" stroke="#F2541B" stroke-opacity="0.45"/>

  <text x="105" y="93" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="600" fill="#5A5D62">ASTROBEE-STYLE INSPECTOR · 3 CAMERAS</text>
</svg>`;
}

// 1. Mind Map
export function svgSiMindMap(): string {
  return `<svg viewBox="0 0 700 315" width="700" height="315" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mind map with Space Inspector at the center, 6 core branches, and Real Hardware plus ROS 2 later side branches">
  <rect x="0" y="0" width="700" height="315" rx="8" fill="#E4E5E7" stroke="#C8CACD"/>
  <rect x="598" y="10" width="88" height="20" rx="4" fill="#EAEBEC" stroke="#C8CACD"/>
  <text x="642" y="23" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600" fill="#5A5D62">Illustration</text>

  <!-- Main connectors -->
  <line x1="275" y1="128" x2="178" y2="74" stroke="#F2541B" stroke-width="2"/>
  <line x1="350" y1="115" x2="350" y2="86" stroke="#4D6310" stroke-width="2"/>
  <line x1="425" y1="128" x2="522" y2="74" stroke="#F2541B" stroke-width="2"/>
  <line x1="275" y1="168" x2="178" y2="216" stroke="#5A5D62" stroke-width="2"/>
  <line x1="350" y1="178" x2="350" y2="206" stroke="#F2541B" stroke-width="2"/>
  <line x1="425" y1="168" x2="522" y2="216" stroke="#5A5D62" stroke-width="2"/>

  <!-- Side dashed branches (Real Hardware / ROS 2 Later) -->
  <line x1="115" y1="100" x2="115" y2="246" stroke="#5A5D62" stroke-width="1.3" stroke-dasharray="4 3"/>
  <line x1="585" y1="100" x2="585" y2="246" stroke="#4D6310" stroke-width="1.3" stroke-dasharray="4 3"/>
  <line x1="215" y1="274" x2="265" y2="178" stroke="#5A5D62" stroke-width="1.3" stroke-dasharray="4 3"/>
  <line x1="485" y1="274" x2="435" y2="178" stroke="#4D6310" stroke-width="1.3" stroke-dasharray="4 3"/>

  <!-- Center hub -->
  <rect x="260" y="116" width="180" height="62" rx="10" fill="#262626" stroke="#F2541B" stroke-width="2"/>
  <circle cx="276" cy="130" r="4" fill="#F2541B"/>
  <text x="350" y="141" text-anchor="middle" font-family="Sora, sans-serif" font-size="14" font-weight="800" fill="#EAEBEC">Space Inspector</text>
  <text x="350" y="159" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#A4C639">Python · AI · Web · Zero ROS Today</text>

  <!-- 1. Sense -->
  <rect x="22" y="34" width="194" height="66" rx="8" fill="#F4F5F6" stroke="#9EA3A8"/>
  <text x="34" y="54" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#262626">👀 Sense (9 Sensors)</text>
  <text x="34" y="70" font-family="Inter Tight, sans-serif" font-size="10" fill="#5A5D62">RGB + Thermal + Depth eyes</text>
  <text x="34" y="85" font-family="JetBrains Mono, monospace" font-size="9" fill="#C93B08">IMU, Battery, Range, Rad, Comms</text>

  <!-- 2. Think -->
  <rect x="245" y="20" width="210" height="66" rx="8" fill="#F4F5F6" stroke="#9EA3A8"/>
  <text x="258" y="40" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#262626">🧠 Think (AI Eyes)</text>
  <text x="258" y="56" font-family="Inter Tight, sans-serif" font-size="10" fill="#5A5D62">OpenCV rules + Colab YOLO</text>
  <text x="258" y="71" font-family="JetBrains Mono, monospace" font-size="9" fill="#4D6310">Gemini second opinion + score</text>

  <!-- 3. Fly -->
  <rect x="484" y="34" width="194" height="66" rx="8" fill="#F4F5F6" stroke="#9EA3A8"/>
  <text x="496" y="54" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#262626">🛰️ Fly (Waypoints)</text>
  <text x="496" y="70" font-family="Inter Tight, sans-serif" font-size="10" fill="#5A5D62">Undock → Inspect → Return</text>
  <text x="496" y="85" font-family="JetBrains Mono, monospace" font-size="9" fill="#C93B08">State machine + Replay log</text>

  <!-- 4. Watch -->
  <rect x="22" y="182" width="194" height="62" rx="8" fill="#F4F5F6" stroke="#9EA3A8"/>
  <text x="34" y="202" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#262626">🖥️ Watch (Public Link)</text>
  <text x="34" y="218" font-family="Inter Tight, sans-serif" font-size="10" fill="#5A5D62">Anyone sees live map &amp; cameras</text>
  <text x="34" y="233" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">Auto Replay Mode if offline</text>

  <!-- 5. Override -->
  <rect x="250" y="204" width="200" height="58" rx="8" fill="#F6DFD6" stroke="#E4A893"/>
  <text x="262" y="223" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#262626">🔐 Override (Admin)</text>
  <text x="262" y="238" font-family="Inter Tight, sans-serif" font-size="10" fill="#5A5D62">Env passcode unlocks E-Stop</text>
  <text x="262" y="252" font-family="JetBrains Mono, monospace" font-size="9" fill="#C93B08">Manual control + Audit log</text>

  <!-- 6. Report -->
  <rect x="484" y="182" width="194" height="62" rx="8" fill="#F4F5F6" stroke="#9EA3A8"/>
  <text x="496" y="202" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#262626">📊 Report (Admin PDF)</text>
  <text x="496" y="218" font-family="Inter Tight, sans-serif" font-size="10" fill="#5A5D62">4 graphs + severity ranking</text>
  <text x="496" y="233" font-family="JetBrains Mono, monospace" font-size="9" fill="#4D6310">AI-written astronaut summary</text>

  <!-- Side future boxes -->
  <rect x="78" y="262" width="196" height="40" rx="7" fill="#EAEBEC" stroke="#9EA3A8"/>
  <text x="176" y="279" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">🔌 Real Hardware Later</text>
  <text x="176" y="294" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#5A5D62">Swap SimSource → ESP32 pod</text>

  <rect x="426" y="262" width="196" height="40" rx="7" fill="#EDF3DB" stroke="#B5CA74"/>
  <text x="524" y="279" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">🌉 ROS 2 Later (Next Class)</text>
  <text x="524" y="294" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#4D6310">Humble · Fortress / Isaac Sim</text>
</svg>`;
}

// 2. Data-path Flowchart
export function svgSiDataFlowchart(): string {
  const steps = [
    { x: 16, title: '1. SensorSource', sub: 'Sim or ESP32', fill: '#262626', fg: '#EAEBEC', subFg: '#A4C639' },
    { x: 112, title: '2. Bus', sub: '13 topics', fill: '#F4F5F6', fg: '#262626', subFg: '#5A5D62' },
    { x: 208, title: '3. Vision', sub: 'CV + YOLO + AI', fill: '#F4F5F6', fg: '#262626', subFg: '#5A5D62' },
    { x: 304, title: '4. Brain', sub: 'state machine', fill: '#F6DFD6', fg: '#262626', subFg: '#C93B08' },
    { x: 400, title: '5. FastAPI', sub: 'SSE + REST', fill: '#F4F5F6', fg: '#262626', subFg: '#5A5D62' },
    { x: 496, title: '6. Dashboard', sub: 'Live / Replay', fill: '#F4F5F6', fg: '#262626', subFg: '#5A5D62' },
    { x: 592, title: '7. Report', sub: '4 graphs + AI', fill: '#EDF3DB', fg: '#262626', subFg: '#4D6310' },
  ];
  const nodes = steps
    .map((s, idx) => {
      const arrow =
        idx < steps.length - 1
          ? `<line x1="${s.x + 88}" y1="62" x2="${s.x + 96}" y2="62" stroke="#F2541B" stroke-width="2"/>`
          : '';
      return `
        <rect x="${s.x}" y="38" width="88" height="48" rx="7" fill="${s.fill}" stroke="#9EA3A8"/>
        <text x="${s.x + 44}" y="58" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="${s.fg}">${s.title}</text>
        <text x="${s.x + 44}" y="74" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="${s.subFg}">${s.sub}</text>
        ${arrow}
      `;
    })
    .join('');

  return `<svg viewBox="0 0 700 108" width="700" height="108" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="7-stage data-path flowchart from SensorSource through Bus, Vision, Brain, FastAPI, Dashboard, to Report">
  <rect x="0" y="0" width="700" height="108" rx="8" fill="#E4E5E7" stroke="#C8CACD"/>
  <text x="16" y="22" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#262626">Data Pipeline (Everything Talks Through the Bus)</text>
  <rect x="598" y="8" width="88" height="18" rx="4" fill="#EAEBEC" stroke="#C8CACD"/>
  <text x="642" y="20" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600" fill="#5A5D62">Illustration</text>
  ${nodes}
  <text x="350" y="100" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#5A5D62">Rule: Steps 2–7 NEVER care if step 1 is SimSource (fake) or HardwareSource (real ESP32)!</text>
</svg>`;
}

// 3. Engineer - Claude - AI Studio Loop
export function svgSiTeamLoop(): string {
  return `<svg viewBox="0 0 700 226" width="700" height="226" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three-person AI teamwork loop between Engineer, Claude Project Manager, and Google AI Studio Builder">
  <rect x="0" y="0" width="700" height="226" rx="8" fill="#E4E5E7" stroke="#C8CACD"/>
  <text x="16" y="22" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#262626">How We Work: The 3-Role Team Loop</text>
  <rect x="598" y="8" width="88" height="18" rx="4" fill="#EAEBEC" stroke="#C8CACD"/>
  <text x="642" y="20" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600" fill="#5A5D62">Illustration</text>

  <!-- 1. YOU = ENGINEER -->
  <rect x="20" y="42" width="188" height="114" rx="9" fill="#262626" stroke="#F2541B" stroke-width="1.8"/>
  <text x="114" y="64" text-anchor="middle" font-family="Sora, sans-serif" font-size="12" font-weight="800" fill="#EAEBEC">1. YOU = ENGINEER</text>
  <text x="114" y="83" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="10" fill="#C8CACD">• Decide what to build</text>
  <text x="114" y="99" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="10" fill="#C8CACD">• Carry tickets as messenger</text>
  <text x="114" y="115" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="10" fill="#A4C639">• Run tests &amp; read errors</text>
  <text x="114" y="140" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#F2541B">Boss of the project!</text>

  <!-- 2. CLAUDE = PROJECT MANAGER -->
  <rect x="256" y="42" width="188" height="114" rx="9" fill="#F4F5F6" stroke="#262626" stroke-width="1.4"/>
  <text x="350" y="64" text-anchor="middle" font-family="Sora, sans-serif" font-size="11.5" font-weight="800" fill="#262626">2. CLAUDE = PM</text>
  <text x="350" y="83" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="10" fill="#4A4D52">• Reads Master Prompt once</text>
  <text x="350" y="99" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="10" fill="#4A4D52">• Splits work into tiny tickets</text>
  <text x="350" y="115" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="10" fill="#C93B08">• Reviews bugs RUTHLESSLY</text>
  <text x="350" y="140" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#5A5D62">Writes: PROJECT_STATE.md</text>

  <!-- 3. AI STUDIO = BUILDER -->
  <rect x="492" y="42" width="188" height="114" rx="9" fill="#EDF3DB" stroke="#4D6310" stroke-width="1.4"/>
  <text x="586" y="64" text-anchor="middle" font-family="Sora, sans-serif" font-size="11.5" font-weight="800" fill="#262626">3. AI STUDIO = BUILDER</text>
  <text x="586" y="83" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="10" fill="#262626">• Gets 1 small ticket at a time</text>
  <text x="586" y="99" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="10" fill="#262626">• Writes React/UI + code</text>
  <text x="586" y="115" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="10" fill="#4D6310">• Ships live Cloud Run link</text>
  <text x="586" y="140" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#4D6310">Cannot talk to Claude directly</text>

  <!-- Forward arrows top -->
  <line x1="208" y1="78" x2="254" y2="78" stroke="#F2541B" stroke-width="2"/>
  <polygon points="256,78 248,74 248,82" fill="#F2541B"/>
  <text x="232" y="70" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" font-weight="700" fill="#C93B08">prompt</text>

  <line x1="444" y1="78" x2="490" y2="78" stroke="#F2541B" stroke-width="2"/>
  <polygon points="492,78 484,74 484,82" fill="#F2541B"/>
  <text x="468" y="70" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" font-weight="700" fill="#C93B08">ticket</text>

  <!-- Return test loop at bottom -->
  <path d="M586,156 L586,182 L114,182 L114,158" fill="none" stroke="#262626" stroke-width="1.8"/>
  <polygon points="114,156 110,164 118,164" fill="#262626"/>
  <rect x="200" y="170" width="300" height="22" rx="5" fill="#F4F5F6" stroke="#9EA3A8"/>
  <text x="350" y="184" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600" fill="#262626">You test code → paste output/bugs back to Claude → Review!</text>

  <text x="350" y="212" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="9.5" fill="#5A5D62">Tip: Paste PROJECT_STATE.md when starting a fresh AI chat so the new PM picks up cleanly.</text>
</svg>`;
}

// 4. Folder Tree
export function svgSiFolderTree(): string {
  return `<svg viewBox="0 0 700 184" width="700" height="184" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Space Inspector clean modular project folder structure">
  <rect x="0" y="0" width="700" height="184" rx="8" fill="#222426" stroke="#3A3D42"/>
  <text x="16" y="22" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#EAEBEC">space_inspector/ — Clean Modular Folder Tree</text>
  <rect x="598" y="8" width="88" height="18" rx="4" fill="#2E3136" stroke="#4A4E54"/>
  <text x="642" y="20" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600" fill="#C8CACD">Illustration</text>

  <text x="20" y="46" font-family="JetBrains Mono, monospace" font-size="10" fill="#A4C639">space_inspector/</text>
  <text x="20" y="64" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#EAEBEC">├── PROJECT_STATE.md      <tspan fill="#9EA3A8"># Memory file for any fresh AI chat</tspan></text>
  <text x="20" y="80" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#EAEBEC">├── .env.example          <tspan fill="#9EA3A8"># SOURCE=sim, ADMIN_PASSCODE=, API keys (no real secrets!)</tspan></text>
  <text x="20" y="96" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#F2541B">├── contracts/topics.py   <tspan fill="#C8CACD"># 13 topic names &amp; Python message shapes</tspan></text>
  <text x="20" y="112" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#EAEBEC">├── core/bus.py           <tspan fill="#9EA3A8"># Plain-Python pub/sub topic bus + health</tspan></text>
  <text x="20" y="128" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#EAEBEC">├── sensors/source.py     <tspan fill="#9EA3A8"># SensorSource + SimSource + HardwareSource</tspan></text>
  <text x="20" y="144" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#EAEBEC">├── world/sim_world.py    <tspan fill="#9EA3A8"># 2D satellite + RGB/Thermal/Depth generators</tspan></text>
  <text x="20" y="160" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#EAEBEC">├── vision/ &amp; brain/      <tspan fill="#9EA3A8"># detectors + ai_router + mission state + replay</tspan></text>
  <text x="20" y="176" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#38BDF8">└── api/ &amp; web/           <tspan fill="#C8CACD"># FastAPI SSE + REST · AI Studio React dashboard</tspan></text>
</svg>`;
}

// 5. Sim vs Hardware plug-in picture
export function svgSiSensorSourcePlugin(): string {
  return `<svg viewBox="0 0 700 170" width="700" height="170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="SensorSource plug-in design showing SimSource and HardwareSource swapping cleanly via one config line">
  <rect x="0" y="0" width="700" height="170" rx="8" fill="#E4E5E7" stroke="#C8CACD"/>
  <text x="16" y="22" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#262626">Core Rule: The Core Never Changes — Only the Plug Changes!</text>
  <rect x="598" y="8" width="88" height="18" rx="4" fill="#EAEBEC" stroke="#C8CACD"/>
  <text x="642" y="20" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600" fill="#5A5D62">Illustration</text>

  <!-- Plug A: SimSource -->
  <rect x="20" y="38" width="186" height="54" rx="8" fill="#F4F5F6" stroke="#262626" stroke-width="1.3"/>
  <text x="34" y="58" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#262626">SimSource (Today)</text>
  <text x="34" y="75" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#5A5D62">SOURCE=sim · Synthetic OpenCV</text>

  <!-- Plug B: HardwareSource -->
  <rect x="20" y="102" width="186" height="54" rx="8" fill="#EDF3DB" stroke="#4D6310" stroke-width="1.3"/>
  <text x="34" y="122" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#262626">HardwareSource (Later)</text>
  <text x="34" y="139" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#4D6310">SOURCE=hardware · ESP32 Pod</text>

  <!-- Socket -->
  <line x1="206" y1="65" x2="256" y2="96" stroke="#F2541B" stroke-width="2"/>
  <line x1="206" y1="129" x2="256" y2="96" stroke="#4D6310" stroke-width="1.8" stroke-dasharray="4 3"/>

  <rect x="256" y="52" width="150" height="88" rx="9" fill="#262626" stroke="#F2541B" stroke-width="2"/>
  <text x="331" y="78" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#EAEBEC">SensorSource</text>
  <text x="331" y="95" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#A4C639">read_frames()</text>
  <text x="331" y="110" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#A4C639">read_telemetry()</text>
  <text x="331" y="128" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#F2541B">Identical JSON socket</text>

  <!-- Arrow to frozen downstream -->
  <line x1="406" y1="96" x2="442" y2="96" stroke="#F2541B" stroke-width="2.2"/>
  <polygon points="444,96 436,92 436,100" fill="#F2541B"/>

  <rect x="444" y="46" width="236" height="100" rx="9" fill="#F4F5F6" stroke="#9EA3A8"/>
  <text x="562" y="68" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#262626">Untouched Downstream Core</text>
  <text x="562" y="88" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">MessageBus (13 topics)</text>
  <text x="562" y="104" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">Vision Eyes + Brain + Audit Log</text>
  <text x="562" y="120" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">FastAPI SSE + Dashboard + Report</text>
  <text x="562" y="137" text-anchor="middle" font-family="Sora, sans-serif" font-size="9" font-weight="700" fill="#C93B08">Zero code changes downstream!</text>
</svg>`;
}

// 6. Topic Bus Graphic (School Bus Analogy)
export function svgSiTopicBusGraphic(): string {
  return `<svg viewBox="0 0 700 132" width="700" height="132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Plain-Python publish/subscribe bus visualized as a school bus carrying radio topic messages">
  <rect x="0" y="0" width="700" height="132" rx="8" fill="#E4E5E7" stroke="#C8CACD"/>
  <text x="16" y="22" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#262626">Topic Bus Analogy: A School Bus Carrying Radio Channels</text>
  <rect x="598" y="8" width="88" height="18" rx="4" fill="#EAEBEC" stroke="#C8CACD"/>
  <text x="642" y="20" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600" fill="#5A5D62">Illustration</text>

  <!-- Central Bus Bar -->
  <rect x="20" y="54" width="660" height="32" rx="6" fill="#262626" stroke="#F2541B" stroke-width="1.5"/>
  <text x="350" y="74" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#EAEBEC">bus.publish(topic, msg)  ═══════════════▶  bus.subscribe(topic, fn)</text>

  <!-- Topic pills along top & bottom -->
  <text x="95" y="45" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#C93B08">/inspector/rgb/image_raw</text>
  <text x="275" y="45" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#C93B08">/inspector/thermal/image_raw</text>
  <text x="455" y="45" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#C93B08">/inspector/depth/image_raw</text>
  <text x="612" y="45" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#4D6310">/inspector/health</text>

  <text x="95" y="106" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#262626">/inspector/imu · battery</text>
  <text x="275" y="106" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#262626">/inspector/odom · range</text>
  <text x="455" y="106" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#C93B08">/inspector/findings</text>
  <text x="612" y="106" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#4D6310">/mission/command</text>

  <text x="350" y="122" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="9" fill="#5A5D62">Publishers drop dicts onto named channels; Vision, Brain, and FastAPI subscribe without knowing who sent them.</text>
</svg>`;
}

// 7. 2D Spacecraft Map with Waypoints & Planted Damage
export function svgSiSpacecraftMap(): string {
  return `<svg viewBox="0 0 700 226" width="700" height="226" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="2D spacecraft map showing solar panels, radiators, 6 waypoints W1 to W6, and planted dent, crack, and hot-spot damage">
  <rect x="0" y="0" width="700" height="226" rx="8" fill="#181C21" stroke="#3A3D42"/>
  <text x="16" y="22" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#EAEBEC">2D Spacecraft Inspection Arena (Top-Down Map + Waypoints W1–W6)</text>
  <rect x="598" y="8" width="88" height="18" rx="4" fill="#26292E" stroke="#4A4E54"/>
  <text x="642" y="20" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600" fill="#C8CACD">Illustration</text>

  <!-- Faint space grid -->
  <line x1="20" y1="60" x2="470" y2="60" stroke="#282C33" stroke-width="1"/>
  <line x1="20" y1="115" x2="470" y2="115" stroke="#282C33" stroke-width="1"/>
  <line x1="20" y1="170" x2="470" y2="170" stroke="#282C33" stroke-width="1"/>
  <line x1="120" y1="35" x2="120" y2="210" stroke="#282C33" stroke-width="1"/>
  <line x1="245" y1="35" x2="245" y2="210" stroke="#282C33" stroke-width="1"/>
  <line x1="370" y1="35" x2="370" y2="210" stroke="#282C33" stroke-width="1"/>

  <!-- Spacecraft Hull & Solar Panels -->
  <rect x="195" y="96" width="100" height="44" rx="8" fill="#5A606A" stroke="#C8CACD" stroke-width="1.5"/>
  <text x="245" y="122" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#EAEBEC">CORE BUS</text>

  <!-- Left Solar Array -->
  <rect x="65" y="102" width="122" height="32" rx="3" fill="#234263" stroke="#38BDF8" stroke-width="1.2"/>
  <text x="126" y="121" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#EAEBEC">PANEL_PORT_A</text>
  <!-- Planted Crack on Port Panel -->
  <polyline points="104,104 112,115 107,125" fill="none" stroke="#F2541B" stroke-width="2"/>
  <circle cx="108" cy="115" r="8" fill="#F2541B" fill-opacity="0.22" stroke="#F2541B"/>

  <!-- Right Solar Array -->
  <rect x="303" y="102" width="122" height="32" rx="3" fill="#234263" stroke="#38BDF8" stroke-width="1.2"/>
  <text x="364" y="121" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#EAEBEC">PANEL_STBD_B</text>
  <!-- Planted Hot Spot -->
  <circle cx="388" cy="117" r="9" fill="#FF5500" fill-opacity="0.45" stroke="#FF5500" stroke-width="1.5"/>
  <circle cx="388" cy="117" r="3" fill="#FFF3B0"/>

  <!-- Top Radiator + Dent -->
  <rect x="220" y="54" width="50" height="36" rx="3" fill="#3A3F47" stroke="#9EA3A8"/>
  <text x="245" y="75" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#EAEBEC">RAD_1</text>
  <circle cx="232" cy="64" r="6" fill="#A4C639" fill-opacity="0.35" stroke="#A4C639"/>

  <!-- Dock port bottom -->
  <rect x="227" y="144" width="36" height="14" rx="2" fill="#A4C639"/>
  <text x="245" y="154" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" font-weight="700" fill="#1E2407">DOCK</text>

  <!-- Waypoint Route W1 -> W6 -->
  <polyline points="245,180 108,162 108,74 245,38 388,74 388,162 245,180" fill="none" stroke="#F2541B" stroke-width="1.8" stroke-dasharray="5 3"/>
  <circle cx="245" cy="180" r="6" fill="#A4C639" stroke="#111"/><text x="245" y="198" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#A4C639">W1/Dock</text>
  <circle cx="108" cy="162" r="5" fill="#F2541B"/><text x="86" y="176" font-family="JetBrains Mono, monospace" font-size="8" fill="#EAEBEC">W2</text>
  <circle cx="108" cy="74" r="5" fill="#F2541B"/><text x="86" y="68" font-family="JetBrains Mono, monospace" font-size="8" fill="#EAEBEC">W3</text>
  <circle cx="245" cy="38" r="5" fill="#F2541B"/><text x="260" y="42" font-family="JetBrains Mono, monospace" font-size="8" fill="#EAEBEC">W4</text>
  <circle cx="388" cy="74" r="5" fill="#F2541B"/><text x="402" y="68" font-family="JetBrains Mono, monospace" font-size="8" fill="#EAEBEC">W5</text>
  <circle cx="388" cy="162" r="5" fill="#F2541B"/><text x="402" y="176" font-family="JetBrains Mono, monospace" font-size="8" fill="#EAEBEC">W6</text>

  <!-- Inspector Robot at W3 -->
  <rect x="96" y="64" width="22" height="20" rx="4" fill="#EAEBEC" stroke="#F2541B" stroke-width="2"/>
  <circle cx="111" cy="71" r="2.5" fill="#F2541B"/>

  <!-- Legend Box on Right -->
  <rect x="484" y="38" width="198" height="170" rx="8" fill="#23262B" stroke="#3E4248"/>
  <text x="498" y="60" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#EAEBEC">Planted Damage Key</text>
  <circle cx="506" cy="82" r="6" fill="#F2541B" fill-opacity="0.3" stroke="#F2541B"/>
  <text x="520" y="86" font-family="Inter Tight, sans-serif" font-size="10" fill="#C8CACD">Crack on PANEL_PORT_A</text>
  <circle cx="506" cy="108" r="6" fill="#FF5500" stroke="#FFF3B0"/>
  <text x="520" y="112" font-family="Inter Tight, sans-serif" font-size="10" fill="#C8CACD">88°C Hotspot on STBD_B</text>
  <circle cx="506" cy="134" r="6" fill="#A4C639" fill-opacity="0.35" stroke="#A4C639"/>
  <text x="520" y="138" font-family="Inter Tight, sans-serif" font-size="10" fill="#C8CACD">7mm Dent on RAD_1</text>
  <text x="498" y="168" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#38BDF8">Bot flies W1 → W6 → Dock</text>
  <text x="498" y="185" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#9EA3A8">Stops at each panel &amp; snaps</text>
  <text x="498" y="199" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#9EA3A8">3 synchronized views</text>
</svg>`;
}

// 8. Three Camera Views (RGB, Thermal, Depth) of one panel
export function svgSiThreeCameras(): string {
  return `<svg viewBox="0 0 700 184" width="700" height="184" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three synchronized camera views of one damaged panel: RGB color, Thermal heat map, and Depth distance map">
  <rect x="0" y="0" width="700" height="184" rx="8" fill="#1F2124" stroke="#3A3D42"/>
  <text x="16" y="22" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#EAEBEC">Three Robot Eyes Looking at the Same Panel (RGB + Thermal + Depth)</text>
  <rect x="598" y="8" width="88" height="18" rx="4" fill="#2B2E33" stroke="#4A4E54"/>
  <text x="642" y="20" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600" fill="#C8CACD">Illustration</text>

  <!-- 1. RGB View -->
  <rect x="18" y="38" width="210" height="114" rx="7" fill="#172A41" stroke="#38BDF8"/>
  <line x1="18" y1="76" x2="228" y2="76" stroke="#2B4B72"/>
  <line x1="18" y1="114" x2="228" y2="114" stroke="#2B4B72"/>
  <line x1="88" y1="38" x2="88" y2="152" stroke="#2B4B72"/>
  <line x1="158" y1="38" x2="158" y2="152" stroke="#2B4B72"/>
  <polyline points="72,62 92,88 86,112 106,126" fill="none" stroke="#EAEBEC" stroke-width="2.5" stroke-linecap="round"/>
  <rect x="64" y="54" width="50" height="80" fill="none" stroke="#F2541B" stroke-width="1.5" stroke-dasharray="3 2"/>
  <text x="123" y="170" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#38BDF8">1. RGB: Finds surface CRACK</text>

  <!-- 2. Thermal View -->
  <rect x="245" y="38" width="210" height="114" rx="7" fill="#1E1442" stroke="#F2541B"/>
  <circle cx="378" cy="96" r="34" fill="#A02060" fill-opacity="0.55"/>
  <circle cx="378" cy="96" r="21" fill="#F2541B" fill-opacity="0.8"/>
  <circle cx="378" cy="96" r="9" fill="#FFE680"/>
  <text x="378" y="60" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" fill="#FFE680">88.4°C MAX</text>
  <text x="350" y="170" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#F2541B">2. Thermal: Finds HOT SPOT</text>

  <!-- 3. Depth View -->
  <rect x="472" y="38" width="210" height="114" rx="7" fill="#3B3E42" stroke="#A4C639"/>
  <circle cx="556" cy="96" r="26" fill="#232528" stroke="#A4C639" stroke-dasharray="3 2"/>
  <circle cx="556" cy="96" r="14" fill="#111214"/>
  <text x="615" y="88" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#EAEBEC">Flat: 0.80m</text>
  <text x="615" y="106" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#A4C639">Dent: +7mm</text>
  <text x="577" y="170" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#A4C639">3. Depth: Measures DENT</text>
</svg>`;
}

// 9. Mission State Machine
export function svgSiStateMachine(): string {
  const mainStates = [
    { x: 18, name: 'IDLE', sub: 'at dock', fill: '#E4E5E7' },
    { x: 150, name: 'UNDOCK', sub: 'clear port', fill: '#F4F5F6' },
    { x: 282, name: 'INSPECT', sub: 'W2..W6 loop', fill: '#F6DFD6' },
    { x: 414, name: 'RETURN', sub: 'fly home', fill: '#F4F5F6' },
    { x: 546, name: 'DOCKED', sub: 'save replay', fill: '#EDF3DB' },
  ];

  const mainRow = mainStates
    .map((s, idx) => {
      const arrow =
        idx < mainStates.length - 1
          ? `<line x1="${s.x + 114}" y1="62" x2="${s.x + 130}" y2="62" stroke="#F2541B" stroke-width="2"/><polygon points="${s.x + 132},62 ${s.x + 125},58 ${s.x + 125},66" fill="#F2541B"/>`
          : '';
      return `
        <rect x="${s.x}" y="40" width="114" height="44" rx="8" fill="${s.fill}" stroke="#262626" stroke-width="1.3"/>
        <text x="${s.x + 57}" y="59" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">${s.name}</text>
        <text x="${s.x + 57}" y="74" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#5A5D62">${s.sub}</text>
        ${arrow}
      `;
    })
    .join('');

  return `<svg viewBox="0 0 700 176" width="700" height="176" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mission state machine diagram showing IDLE, UNDOCK, INSPECT, RETURN, DOCKED, plus PAUSED, EMERGENCY_STOP, and MANUAL overrides">
  <rect x="0" y="0" width="700" height="176" rx="8" fill="#E4E5E7" stroke="#C8CACD"/>
  <text x="16" y="22" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#262626">Mission Brain State Machine + Admin Safety Overrides</text>
  <rect x="598" y="8" width="88" height="18" rx="4" fill="#EAEBEC" stroke="#C8CACD"/>
  <text x="642" y="20" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600" fill="#5A5D62">Illustration</text>

  ${mainRow}

  <!-- Interrupt arrows from INSPECT down to Admin override states -->
  <line x1="339" y1="84" x2="152" y2="112" stroke="#5A5D62" stroke-width="1.4" stroke-dasharray="3 2"/>
  <line x1="339" y1="84" x2="350" y2="112" stroke="#C93B08" stroke-width="1.6"/>
  <line x1="339" y1="84" x2="548" y2="112" stroke="#5A5D62" stroke-width="1.4" stroke-dasharray="3 2"/>

  <rect x="72" y="112" width="160" height="44" rx="7" fill="#F4F5F6" stroke="#9EA3A8"/>
  <text x="152" y="131" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">PAUSED</text>
  <text x="152" y="146" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#5A5D62">Hold position · Resume</text>

  <rect x="270" y="112" width="160" height="44" rx="7" fill="#262626" stroke="#F2541B" stroke-width="1.8"/>
  <text x="350" y="131" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#F2541B">EMERGENCY_STOP</text>
  <text x="350" y="146" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#EAEBEC">Zero cmd_vel · Admin audit</text>

  <rect x="468" y="112" width="160" height="44" rx="7" fill="#F4F5F6" stroke="#9EA3A8"/>
  <text x="548" y="131" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">MANUAL</text>
  <text x="548" y="146" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#5A5D62">Admin arrow keys → cmd_vel</text>
</svg>`;
}

// 10. Dashboard Mock
export function svgSiDashboardMock(): string {
  return `<svg viewBox="0 0 700 264" width="700" height="264" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mock sleek dark web dashboard showing sensor health chips, live camera feeds, battery and IMU gauges, and findings feed">
  <rect x="0" y="0" width="700" height="264" rx="10" fill="#0F141B" stroke="#2D3748" stroke-width="1.5"/>
  <!-- Top Bar -->
  <rect x="0" y="0" width="700" height="32" rx="10" fill="#18202B"/>
  <circle cx="18" cy="16" r="4.5" fill="#F2541B"/>
  <text x="32" y="20" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#F4F5F6">Space Inspector Control</text>
  <rect x="200" y="7" width="84" height="18" rx="4" fill="#143227" stroke="#A4C639"/>
  <text x="242" y="19" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#A4C639">LIVE SSE</text>
  <rect x="292" y="7" width="122" height="18" rx="4" fill="#232B38" stroke="#38BDF8"/>
  <text x="353" y="19" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#38BDF8">STATE: INSPECT (W4)</text>
  <rect x="524" y="7" width="74" height="18" rx="4" fill="#F2541B"/>
  <text x="561" y="19" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#FFF">Admin 🔐</text>
  <rect x="606" y="7" width="80" height="18" rx="4" fill="#232B38" stroke="#475569"/>
  <text x="646" y="19" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#C8CACD">Illustration</text>

  <!-- Sensor Health Chip Strip -->
  <text x="16" y="50" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#94A3B8">SENSORS:</text>
  <rect x="68" y="39" width="66" height="16" rx="3" fill="#143227"/><text x="101" y="50" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#A4C639">RGB: ON</text>
  <rect x="140" y="39" width="74" height="16" rx="3" fill="#143227"/><text x="177" y="50" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#A4C639">THERM: ON</text>
  <rect x="220" y="39" width="72" height="16" rx="3" fill="#143227"/><text x="256" y="50" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#A4C639">DEPTH: ON</text>
  <rect x="298" y="39" width="64" height="16" rx="3" fill="#143227"/><text x="330" y="50" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#A4C639">IMU: ON</text>
  <rect x="368" y="39" width="84" height="16" rx="3" fill="#3B2B14"/><text x="410" y="50" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#FBBF24">RAD: DEGRADED</text>
  <rect x="458" y="39" width="74" height="16" rx="3" fill="#143227"/><text x="495" y="50" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#A4C639">COMMS: -58dB</text>

  <!-- Left: 2D Map + Cameras -->
  <rect x="16" y="64" width="268" height="122" rx="7" fill="#18202B" stroke="#2D3748"/>
  <text x="28" y="80" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#F4F5F6">2D Spacecraft + Telemetry Path</text>
  <rect x="48" y="106" width="204" height="22" rx="3" fill="#234263" stroke="#38BDF8"/>
  <rect x="122" y="96" width="56" height="42" rx="4" fill="#475569" stroke="#CBD5E1"/>
  <circle cx="88" cy="117" r="6" fill="#F2541B"/><circle cx="218" cy="117" r="6" fill="#FF5500"/>
  <circle cx="150" cy="84" r="6" fill="#EAEBEC" stroke="#A4C639" stroke-width="2"/>
  <text x="26" y="174" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#94A3B8">Pos: (4.2m, 1.8m) · Range: 0.82m · Read-Only View</text>

  <!-- Middle: 3 Camera Strip -->
  <rect x="16" y="194" width="268" height="56" rx="7" fill="#18202B" stroke="#2D3748"/>
  <rect x="24" y="202" width="78" height="40" rx="4" fill="#172A41" stroke="#38BDF8"/><text x="63" y="226" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#38BDF8">RGB CAM</text>
  <rect x="110" y="202" width="78" height="40" rx="4" fill="#2C1338" stroke="#F2541B"/><text x="149" y="226" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#F2541B">THERMAL</text>
  <rect x="196" y="202" width="78" height="40" rx="4" fill="#272A2E" stroke="#A4C639"/><text x="235" y="226" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#A4C639">DEPTH</text>

  <!-- Center Right: Battery & IMU Gauges -->
  <rect x="296" y="64" width="176" height="186" rx="7" fill="#18202B" stroke="#2D3748"/>
  <text x="308" y="82" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#F4F5F6">Power &amp; IMU Gauges</text>
  <text x="308" y="102" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#A4C639">Battery: 78.4% (11.8V)</text>
  <rect x="308" y="108" width="150" height="10" rx="3" fill="#0F141B" stroke="#475569"/>
  <rect x="310" y="110" width="116" height="6" rx="2" fill="#A4C639"/>
  <text x="308" y="138" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#38BDF8">IMU Yaw  : +90.4°</text>
  <text x="308" y="155" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#CBD5E1">Gyro Z   : +0.02 rad/s</text>
  <text x="308" y="172" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#CBD5E1">Accel X  : +0.14 m/s²</text>
  <text x="308" y="192" font-family="JetBrains Mono, monospace" font-size="8" fill="#94A3B8">Timeline: W1 ✓ W2 ✓ W3 ✓ W4 →</text>
  <rect x="308" y="206" width="150" height="32" rx="4" fill="#131922" stroke="#334155"/>
  <text x="316" y="220" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#94A3B8">Palette: Mission Control</text>
  <text x="316" y="232" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#38BDF8">Fallback: Replay Ready</text>

  <!-- Far Right: Findings Feed -->
  <rect x="484" y="64" width="202" height="186" rx="7" fill="#18202B" stroke="#2D3748"/>
  <text x="496" y="82" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#F4F5F6">Live Findings Feed (3)</text>
  <rect x="496" y="92" width="178" height="42" rx="5" fill="#2A1717" stroke="#F2541B"/>
  <text x="504" y="107" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#F2541B">[CRITICAL · 86] Hotspot</text>
  <text x="504" y="123" font-family="Inter Tight, sans-serif" font-size="8.5" fill="#E2E8F0">STBD_B · 88.4°C · AI agrees</text>

  <rect x="496" y="142" width="178" height="42" rx="5" fill="#282014" stroke="#F59E0B"/>
  <text x="504" y="157" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#FBBF24">[HIGH · 68] Hairline Crack</text>
  <text x="504" y="173" font-family="Inter Tight, sans-serif" font-size="8.5" fill="#E2E8F0">PORT_A · 4.2cm · YOLO 0.91</text>

  <rect x="496" y="192" width="178" height="42" rx="5" fill="#18261B" stroke="#A4C639"/>
  <text x="504" y="207" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#A4C639">[MEDIUM · 44] Impact Dent</text>
  <text x="504" y="223" font-family="Inter Tight, sans-serif" font-size="8.5" fill="#E2E8F0">RAD_1 · 7.0mm depth dip</text>
</svg>`;
}

// 11. Admin Drawer Mock (NO hardcoded passcode shown!)
export function svgSiAdminDrawerMock(): string {
  return `<svg viewBox="0 0 700 186" width="700" height="186" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mock Admin override drawer requiring an environment-variable passcode to unlock Pause, Return Home, E-Stop, Manual control, Report, and Audit log">
  <rect x="0" y="0" width="700" height="186" rx="8" fill="#14181F" stroke="#2D3748"/>
  <text x="16" y="22" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#F4F5F6">Admin Override Drawer (Locked by ADMIN_PASSCODE Env Var)</text>
  <rect x="598" y="8" width="88" height="18" rx="4" fill="#232A35" stroke="#475569"/>
  <text x="642" y="20" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600" fill="#C8CACD">Illustration</text>

  <!-- Left: Passcode + Buttons -->
  <rect x="18" y="38" width="320" height="134" rx="7" fill="#1E2530" stroke="#38BDF8"/>
  <text x="30" y="56" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#94A3B8">Passcode verified server-side (never in client code):</text>
  <rect x="30" y="64" width="210" height="24" rx="4" fill="#0F141B" stroke="#475569"/>
  <text x="40" y="80" font-family="JetBrains Mono, monospace" font-size="10" fill="#EAEBEC">••••••••••  (Unlocked ✓)</text>

  <rect x="30" y="96" width="88" height="24" rx="4" fill="#334155"/><text x="74" y="112" text-anchor="middle" font-family="Sora, sans-serif" font-size="8.5" font-weight="700" fill="#FFF">⏸ Pause</text>
  <rect x="124" y="96" width="96" height="24" rx="4" fill="#334155"/><text x="172" y="112" text-anchor="middle" font-family="Sora, sans-serif" font-size="8.5" font-weight="700" fill="#FFF">🏠 Return Home</text>
  <rect x="226" y="96" width="98" height="24" rx="4" fill="#C93B08"/><text x="275" y="112" text-anchor="middle" font-family="Sora, sans-serif" font-size="8.5" font-weight="700" fill="#FFF">🛑 E-STOP</text>

  <rect x="30" y="128" width="92" height="24" rx="4" fill="#334155"/><text x="76" y="144" text-anchor="middle" font-family="Sora, sans-serif" font-size="8.5" font-weight="700" fill="#FFF">⏭ Skip WP</text>
  <rect x="128" y="128" width="92" height="24" rx="4" fill="#334155"/><text x="174" y="144" text-anchor="middle" font-family="Sora, sans-serif" font-size="8.5" font-weight="700" fill="#FFF">🕹 Manual</text>
  <rect x="226" y="128" width="98" height="24" rx="4" fill="#4D6310"/><text x="275" y="144" text-anchor="middle" font-family="Sora, sans-serif" font-size="8.5" font-weight="700" fill="#FFF">📊 Open Report</text>

  <!-- Right: Audit Log -->
  <rect x="352" y="38" width="330" height="134" rx="7" fill="#1E2530" stroke="#475569"/>
  <text x="364" y="56" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#EAEBEC">Admin Audit Log (Live / Replay Labelled)</text>
  <text x="364" y="78" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#A4C639">[12:04:01] admin · AUTH_OK (live mode)</text>
  <text x="364" y="96" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#CBD5E1">[12:04:15] admin · CMD: SKIP_WAYPOINT (W3→W4)</text>
  <text x="364" y="114" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#FBBF24">[12:04:29] admin · CMD: PAUSE (inspect hotspot)</text>
  <text x="364" y="132" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#38BDF8">[12:04:55] admin · CMD: OPEN_REPORT</text>
  <text x="364" y="154" font-family="Inter Tight, sans-serif" font-size="8.5" fill="#94A3B8">If BACKEND_URL is offline, buttons control Replay Mode cleanly.</text>
</svg>`;
}

// 12. Report Graphs Mock (4 graphs + AI Summary)
export function svgSiReportGraphsMock(): string {
  return `<svg viewBox="0 0 700 228" width="700" height="228" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mock Admin inspection report showing 4 graphs: Severity by Panel, Heat Histogram, Battery and IMU Timeline, and Coverage Map plus AI Summary">
  <rect x="0" y="0" width="700" height="228" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
  <text x="16" y="22" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#262626">Admin Inspection Report — 4 Telemetry Graphs + AI Plain-English Summary</text>
  <rect x="598" y="8" width="88" height="18" rx="4" fill="#E4E5E7" stroke="#C8CACD"/>
  <text x="642" y="20" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600" fill="#5A5D62">Illustration</text>

  <!-- Chart 1: Severity by Panel -->
  <rect x="16" y="34" width="160" height="114" rx="6" fill="#F4F5F6" stroke="#C8CACD"/>
  <text x="24" y="50" font-family="Sora, sans-serif" font-size="9" font-weight="700" fill="#262626">1. Severity by Panel</text>
  <rect x="28" y="96" width="24" height="36" fill="#F2541B"/><text x="40" y="142" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#5A5D62">PRT</text>
  <rect x="64" y="70" width="24" height="62" fill="#C93B08"/><text x="76" y="142" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#5A5D62">STB</text>
  <rect x="100" y="108" width="24" height="24" fill="#A4C639"/><text x="112" y="142" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#5A5D62">RAD</text>
  <rect x="136" y="122" width="24" height="10" fill="#9EA3A8"/><text x="148" y="142" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#5A5D62">BUS</text>

  <!-- Chart 2: Heat Histogram -->
  <rect x="184" y="34" width="160" height="114" rx="6" fill="#F4F5F6" stroke="#C8CACD"/>
  <text x="192" y="50" font-family="Sora, sans-serif" font-size="9" font-weight="700" fill="#262626">2. Heat Histogram (°C)</text>
  <rect x="196" y="72" width="22" height="60" fill="#38BDF8"/><text x="207" y="142" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#5A5D62">25°</text>
  <rect x="224" y="88" width="22" height="44" fill="#9EA3A8"/><text x="235" y="142" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#5A5D62">45°</text>
  <rect x="252" y="114" width="22" height="18" fill="#F59E0B"/><text x="263" y="142" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#5A5D62">65°</text>
  <rect x="280" y="96" width="22" height="36" fill="#F2541B"/><text x="291" y="142" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#C93B08">88°!</text>

  <!-- Chart 3: Battery & IMU Timeline -->
  <rect x="352" y="34" width="160" height="114" rx="6" fill="#F4F5F6" stroke="#C8CACD"/>
  <text x="360" y="50" font-family="Sora, sans-serif" font-size="9" font-weight="700" fill="#262626">3. Battery &amp; IMU Line</text>
  <polyline points="364,68 400,78 438,90 474,104 498,112" fill="none" stroke="#4D6310" stroke-width="2"/>
  <polyline points="364,116 392,102 420,124 456,104 498,120" fill="none" stroke="#F2541B" stroke-width="1.6"/>
  <text x="364" y="140" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#4D6310">Batt 100→74%</text>
  <text x="444" y="140" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#C93B08">Yaw spikes</text>

  <!-- Chart 4: Coverage Map -->
  <rect x="520" y="34" width="164" height="114" rx="6" fill="#F4F5F6" stroke="#C8CACD"/>
  <text x="528" y="50" font-family="Sora, sans-serif" font-size="9" font-weight="700" fill="#262626">4. Panel Coverage (96%)</text>
  <rect x="534" y="66" width="136" height="46" rx="4" fill="#234263"/>
  <rect x="536" y="68" width="128" height="42" fill="#A4C639" fill-opacity="0.35"/>
  <text x="602" y="93" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#FFF">6/6 WAYPOINTS OK</text>
  <text x="602" y="138" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#4D6310">All panels scanned cleanly</text>

  <!-- AI Summary Box -->
  <rect x="16" y="158" width="668" height="58" rx="6" fill="#262626"/>
  <text x="28" y="176" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#A4C639">AI ASTRONAUT SUMMARY (via AI Router):</text>
  <text x="28" y="193" font-family="Inter Tight, sans-serif" font-size="9.5" fill="#EAEBEC">Priority 1: Shut down STBD_B solar string before EVA — thermal sensor caught an 88.4°C short-circuit hotspot.</text>
  <text x="28" y="207" font-family="Inter Tight, sans-serif" font-size="9.5" fill="#C8CACD">Priority 2: Schedule tape patch on PORT_A crack (HIGH) and monitor RAD_1 7mm dent on next orbit.</text>
</svg>`;
}

// 13. Hardware Wiring Blocks
export function svgSiHardwareWiring(): string {
  return `<svg viewBox="0 0 700 206" width="700" height="206" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ESP32 3.3V shared I2C wiring diagram connecting MLX90640 thermal camera, MPU-6050 IMU, VL53L0X distance sensor, ESP32-CAM, and battery divider">
  <rect x="0" y="0" width="700" height="206" rx="8" fill="#E4E5E7" stroke="#C8CACD"/>
  <text x="16" y="22" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#262626">Real Hardware Pod Wiring Block (ESP32 · Clean 3.3V · Shared I2C)</text>
  <rect x="598" y="8" width="88" height="18" rx="4" fill="#EAEBEC" stroke="#C8CACD"/>
  <text x="642" y="20" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600" fill="#5A5D62">Illustration</text>

  <!-- ESP32 Brain -->
  <rect x="20" y="54" width="166" height="118" rx="8" fill="#262626" stroke="#F2541B" stroke-width="1.8"/>
  <text x="103" y="76" text-anchor="middle" font-family="Sora, sans-serif" font-size="12" font-weight="800" fill="#EAEBEC">ESP32 / S3</text>
  <text x="34" y="98" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#A4C639">3V3  ── Clean 3.3V ONLY!</text>
  <text x="34" y="114" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#38BDF8">GPIO21 ── I2C SDA</text>
  <text x="34" y="130" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#38BDF8">GPIO22 ── I2C SCL</text>
  <text x="34" y="146" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#EAEBEC">GPIO34 ── ADC Battery</text>
  <text x="34" y="162" font-family="JetBrains Mono, monospace" font-size="8" fill="#F2541B">USB / Wi-Fi HTTP → Python</text>

  <!-- Shared I2C Bus Spine -->
  <line x1="186" y1="118" x2="262" y2="118" stroke="#38BDF8" stroke-width="2.5"/>
  <line x1="262" y1="54" x2="262" y2="176" stroke="#38BDF8" stroke-width="2"/>
  <line x1="262" y1="54" x2="292" y2="54" stroke="#38BDF8" stroke-width="1.8"/>
  <line x1="262" y1="95" x2="292" y2="95" stroke="#38BDF8" stroke-width="1.8"/>
  <line x1="262" y1="136" x2="292" y2="136" stroke="#38BDF8" stroke-width="1.8"/>
  <line x1="262" y1="176" x2="292" y2="176" stroke="#9EA3A8" stroke-width="1.8"/>

  <!-- Sensor Blocks -->
  <rect x="292" y="38" width="214" height="34" rx="6" fill="#F6DFD6" stroke="#E4A893"/>
  <text x="302" y="54" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#262626">MLX90640 Thermal (32×24)</text>
  <text x="302" y="66" font-family="JetBrains Mono, monospace" font-size="8" fill="#C93B08">I2C 0x33 · Needs clean 3.3V</text>

  <rect x="292" y="79" width="214" height="34" rx="6" fill="#F4F5F6" stroke="#9EA3A8"/>
  <text x="302" y="95" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#262626">MPU-6050 / 9250 IMU</text>
  <text x="302" y="107" font-family="JetBrains Mono, monospace" font-size="8" fill="#5A5D62">I2C 0x68 (or 0x69) · Accel + Gyro</text>

  <rect x="292" y="120" width="214" height="34" rx="6" fill="#F4F5F6" stroke="#9EA3A8"/>
  <text x="302" y="136" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#262626">VL53L0X ToF Distance</text>
  <text x="302" y="148" font-family="JetBrains Mono, monospace" font-size="8" fill="#5A5D62">I2C 0x29 · Laser range in mm</text>

  <rect x="292" y="160" width="214" height="34" rx="6" fill="#EDF3DB" stroke="#B5CA74"/>
  <text x="302" y="176" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#262626">Battery Voltage Divider</text>
  <text x="302" y="188" font-family="JetBrains Mono, monospace" font-size="8" fill="#4D6310">Two 10kΩ resistors → ADC pin ≤3.3V</text>

  <!-- Camera + Transport on right -->
  <rect x="524" y="38" width="158" height="72" rx="7" fill="#F4F5F6" stroke="#262626"/>
  <text x="603" y="58" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">ESP32-CAM / S3</text>
  <text x="603" y="74" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="9" fill="#5A5D62">Captures JPEG RGB frames</text>
  <text x="603" y="90" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#C93B08">HTTP / Serial → OpenCV</text>

  <rect x="524" y="122" width="158" height="72" rx="7" fill="#262626" stroke="#A4C639"/>
  <text x="603" y="144" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#A4C639">HardwareSource</text>
  <text x="603" y="160" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="9" fill="#EAEBEC">Emits EXACT same JSON</text>
  <text x="603" y="176" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#38BDF8">SOURCE=hardware</text>
</svg>`;
}

// 14. Python <-> ROS 2 Bridge Picture
export function svgSiRos2Bridge(): string {
  return `<svg viewBox="0 0 700 150" width="700" height="150" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Architecture bridge diagram showing how the Python MessageBus connects to ROS 2 Humble, Gazebo Fortress, and NVIDIA Isaac Sim in the next course">
  <rect x="0" y="0" width="700" height="150" rx="8" fill="#E4E5E7" stroke="#C8CACD"/>
  <text x="16" y="22" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#262626">Next Lesson Preview: Python Bus ⇄ ROS 2 Humble ⇄ 3D Digital Twin</text>
  <rect x="598" y="8" width="88" height="18" rx="4" fill="#EAEBEC" stroke="#C8CACD"/>
  <text x="642" y="20" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600" fill="#5A5D62">Illustration</text>

  <!-- Left: Today's Python Project -->
  <rect x="20" y="42" width="194" height="86" rx="8" fill="#F4F5F6" stroke="#262626" stroke-width="1.4"/>
  <text x="117" y="64" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#262626">Your Python Bus (Today)</text>
  <text x="117" y="82" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#C93B08">/inspector/rgb/image_raw</text>
  <text x="117" y="96" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#5A5D62">/inspector/imu · /cmd_vel</text>
  <text x="117" y="114" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="9" fill="#4D6310">Same 13 topic names!</text>

  <!-- Center: ROS 2 Bridge Node -->
  <line x1="214" y1="85" x2="256" y2="85" stroke="#F2541B" stroke-width="2.2"/>
  <rect x="256" y="42" width="188" height="86" rx="8" fill="#262626" stroke="#F2541B" stroke-width="1.8"/>
  <text x="350" y="64" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#EAEBEC">ros2_bridge_node</text>
  <text x="350" y="82" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#A4C639">ROS 2 Humble (rclpy)</text>
  <text x="350" y="98" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#C8CACD">Ubuntu 22.04 · 1:1 msgs</text>
  <text x="350" y="114" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#38BDF8">Image, Imu, Range, Twist</text>
  <line x1="444" y1="85" x2="486" y2="85" stroke="#F2541B" stroke-width="2.2"/>

  <!-- Right: Simulators -->
  <rect x="486" y="42" width="194" height="86" rx="8" fill="#EDF3DB" stroke="#4D6310" stroke-width="1.4"/>
  <text x="583" y="64" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#262626">3D Digital Twin (Later)</text>
  <text x="583" y="83" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#262626">Gazebo Fortress (ign gazebo)</text>
  <text x="583" y="98" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#5A5D62">via ros-humble-ros-gz</text>
  <text x="583" y="114" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#4D6310">or NVIDIA Isaac Sim Bridge</text>
</svg>`;
}

// 15. Picture-Step Guide: Publishing from Google AI Studio Build Mode
export function svgSiPublishGuide(): string {
  const cards = [
    { x: 16, n: '1. Click Publish', l1: 'In AI Studio Build mode', l2: 'click Publish (top-right)', bg: '#F4F5F6' },
    { x: 184, n: '2. Click Get Started', l1: 'In Deploy app dialog', l2: 'pick Starter Tier (no card)', bg: '#F6DFD6' },
    { x: 352, n: '3. Use Personal Gmail', l1: 'School/Workspace blocked', l2: 'on free Starter Tier!', bg: '#F4F5F6' },
    { x: 520, n: '4. Publish App', l1: 'Deploys to Cloud Run', l2: 'Test link in Private tab', bg: '#EDF3DB' },
  ];
  const items = cards
    .map((c, idx) => {
      const arrow =
        idx < 3
          ? `<line x1="${c.x + 158}" y1="68" x2="${c.x + 168}" y2="68" stroke="#F2541B" stroke-width="2"/>`
          : '';
      return `
        <rect x="${c.x}" y="38" width="158" height="62" rx="7" fill="${c.bg}" stroke="#9EA3A8"/>
        <text x="${c.x + 10}" y="56" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#262626">${c.n}</text>
        <text x="${c.x + 10}" y="73" font-family="Inter Tight, sans-serif" font-size="8.8" fill="#4A4D52">${c.l1}</text>
        <text x="${c.x + 10}" y="88" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#C93B08">${c.l2}</text>
        ${arrow}
      `;
    })
    .join('');

  return `<svg viewBox="0 0 700 118" width="700" height="118" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="4-step picture guide to publish a Google AI Studio Build app to Cloud Run on the Starter Tier using a personal Gmail">
  <rect x="0" y="0" width="700" height="118" rx="8" fill="#E4E5E7" stroke="#C8CACD"/>
  <text x="16" y="22" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#262626">Picture-Step Guide: Ship Live from Google AI Studio to Cloud Run</text>
  <rect x="598" y="8" width="88" height="18" rx="4" fill="#EAEBEC" stroke="#C8CACD"/>
  <text x="642" y="20" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600" fill="#5A5D62">Illustration</text>
  ${items}
  <text x="350" y="111" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#5A5D62">Verify current Starter Tier app limits &amp; Workspace rules at ai.google.dev/gemini-api/docs/aistudio-deploying</text>
</svg>`;
}
