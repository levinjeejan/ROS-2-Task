import {
  DASHBOARD_PALETTES,
  FREE_AI_API_PROVIDERS,
  SPACE_INSPECTOR_CHALLENGES,
  SPACE_INSPECTOR_CHECKLIST_ITEMS,
  SPACE_INSPECTOR_INSTRUCTOR_NOTES,
  SPACE_INSPECTOR_PROPERTY_METADATA,
  SPACE_INSPECTOR_RESOURCES,
  SPACE_INSPECTOR_RUBRIC,
  SPACE_INSPECTOR_TOPICS,
  SPACE_INSPECTOR_TROUBLESHOOTING,
} from '../data/spaceInspectorContent';
import {
  svgSiAdminDrawerMock,
  svgSiDashboardMock,
  svgSiDataFlowchart,
  svgSiFolderTree,
  svgSiHardwareWiring,
  svgSiHeaderMotif,
  svgSiMindMap,
  svgSiPublishGuide,
  svgSiReportGraphsMock,
  svgSiRos2Bridge,
  svgSiSensorSourcePlugin,
  svgSiSpacecraftMap,
  svgSiStateMachine,
  svgSiTeamLoop,
  svgSiThreeCameras,
  svgSiTopicBusGraphic,
} from '../data/spaceInspectorSvgs';
import { buildTaskSheetCss } from './sheetCss';

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function renderCodeBlock(title: string, code: string): string {
  return `
    <div class="code-shell">
      <div class="code-head">
        <span class="code-dots"><i></i><i></i><i></i></span>
        <span class="code-lang">${escapeHtml(title)}</span>
      </div>
      <pre><code>${escapeHtml(code.trim())}</code></pre>
    </div>
  `;
}

function renderTicket(label: string, text: string): string {
  return `
    <div class="ticket-box">
      <span class="ticket-label">${escapeHtml(label)}</span>
      <p>${text}</p>
    </div>
  `;
}

function renderCaptureSlot(caption: string): string {
  return `
    <div class="capture-slot">
      <span class="cam-glyph" aria-hidden="true">📷</span>
      <strong>Put your own screenshot here</strong>
      <span>${escapeHtml(caption)}</span>
    </div>
  `;
}

export function buildSpaceInspectorBodyHtml(opts?: {
  interactiveReactCheckboxes?: boolean;
}): string {
  const isInteractive = Boolean(opts?.interactiveReactCheckboxes);

  const propRows = SPACE_INSPECTOR_PROPERTY_METADATA.map((item) => {
    if (item.type === 'priority') {
      return `<tr><th>${escapeHtml(item.key)}</th><td><span class="prop-priority">${escapeHtml(item.value)}</span></td></tr>`;
    }
    if (item.type === 'tags') {
      const tags = item.value.map((t) => `<span class="tag-pill">${escapeHtml(t)}</span>`).join(' ');
      return `<tr><th>${escapeHtml(item.key)}</th><td>${tags}</td></tr>`;
    }
    return `<tr><th>${escapeHtml(item.key)}</th><td>${escapeHtml(item.value)}</td></tr>`;
  }).join('');

  const checklistHtml = SPACE_INSPECTOR_CHECKLIST_ITEMS.map((item) => {
    const attr = isInteractive
      ? `data-checklist-id="${escapeHtml(item.id)}"`
      : `onclick="toggleChecklist()"`;
    return `
      <label class="chk-row">
        <input type="checkbox" id="${escapeHtml(item.id)}" ${attr} />
        <span class="chk-box" aria-hidden="true"></span>
        <span class="chk-text">${escapeHtml(item.label)}</span>
        <span class="chk-ref">${escapeHtml(item.partRef)}</span>
      </label>
    `;
  }).join('');

  const topicRows = SPACE_INSPECTOR_TOPICS.map(
    (t) => `
      <tr>
        <td class="mono fw6">${escapeHtml(t.topic)}</td>
        <td>${escapeHtml(t.direction)}</td>
        <td class="mono">${escapeHtml(t.fields)}</td>
        <td class="mono">${escapeHtml(t.ros2Type)}</td>
      </tr>
    `
  ).join('');

  const apiRows = FREE_AI_API_PROVIDERS.map(
    (p) => `
      <tr>
        <td class="fw6">${escapeHtml(p.provider)}${
          p.needsVerifyTag ? ' <span class="verify-tag">verify</span>' : ''
        }</td>
        <td>${escapeHtml(p.bestFor)}</td>
        <td>${escapeHtml(p.friction)}</td>
        <td><a href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(p.rateNote)}</a></td>
      </tr>
    `
  ).join('');

  const paletteCards = DASHBOARD_PALETTES.map(
    (p) => `
      <div class="palette-card">
        <strong>${escapeHtml(p.name)}</strong>
        <div class="swatch-row">
          <span class="swatch-chip" style="background:${p.bg}" title="Background ${p.bg}"></span>
          <span class="swatch-chip" style="background:${p.panel}" title="Panel ${p.panel}"></span>
          <span class="swatch-chip" style="background:${p.accent}" title="Accent ${p.accent}"></span>
          <span class="swatch-chip" style="background:${p.alert}" title="Alert ${p.alert}"></span>
        </div>
        <p class="mono" style="font-size:10px;margin:0 0 3px">${p.bg} · ${p.panel} · ${p.accent} · ${p.alert}</p>
        <p style="margin:0;color:var(--ink-muted)">${escapeHtml(p.vibe)}</p>
      </div>
    `
  ).join('');

  const troubleRows = SPACE_INSPECTOR_TROUBLESHOOTING.map(
    (r) => `
      <tr>
        <td class="fw6">${escapeHtml(r.symptom)}</td>
        <td>${escapeHtml(r.cause)}</td>
        <td>${escapeHtml(r.fix)}</td>
      </tr>
    `
  ).join('');

  const rubricRows = SPACE_INSPECTOR_RUBRIC.map(
    (r) => `
      <tr>
        <td class="fw6">${escapeHtml(r.criterion)}</td>
        <td>${escapeHtml(r.details)}</td>
        <td class="mono num fw6">${r.points}</td>
      </tr>
    `
  ).join('');

  const resourceItems = SPACE_INSPECTOR_RESOURCES.map(
    (res) => `
      <li>
        <a href="${escapeHtml(res.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(res.title)}</a>
        <span class="res-desc"> — ${escapeHtml(res.description)}</span>
      </li>
    `
  ).join('');

  const challengeItems = SPACE_INSPECTOR_CHALLENGES.map((c) => `<li>${escapeHtml(c)}</li>`).join('');
  const noteItems = SPACE_INSPECTOR_INSTRUCTOR_NOTES.map((n) => `<li>${escapeHtml(n)}</li>`).join('');

  return `
<article class="sheet-doc">
  <!-- COVER + PROBLEM STATEMENT + THE BIG PICTURE -->
  <section id="si-overview" class="card header-card blueprint-header">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <span class="screw bl" aria-hidden="true"></span>
    <span class="screw br" aria-hidden="true"></span>

    <div class="header-top">
      <div class="header-copy">
        <div class="kicker-line">
          <span class="node-dot" aria-hidden="true"></span>
          <span>PYTHON + AI + ROBOTICS PORTFOLIO · ZERO ROS REQUIRED TODAY</span>
        </div>
        <h1>Space Inspector – Build a Robot That Checks Spaceships</h1>
        <p class="subtitle">
          Fly a simulated free-flying inspector robot around a satellite, inspect panels with 3 camera eyes, score damage with AI, and ship a live web dashboard.
        </p>
      </div>
      <div class="header-svg-wrap">
        ${svgSiHeaderMotif()}
      </div>
    </div>

    <table class="prop-table" aria-label="Project properties">
      <tbody>${propRows}</tbody>
    </table>
  </section>

  <!-- PROBLEM STATEMENT & WHY THIS PROJECT -->
  <section class="card concept-card">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot lime" aria-hidden="true"></span>
      <h2>Problem Statement &amp; Why This Project</h2>
    </div>
    <p class="lead">
      Checking spacecraft and satellites for damage usually means risky, expensive spacewalks. A small robot can do the first check: fly around, look with three kinds of eyes (colour, heat, depth), find problems, and tell astronauts what is wrong and how bad it is.
    </p>
    <p>
      I chose this because it joins Python, AI, sensors, dashboards, and robotics in one story that hiring managers and competition judges understand in 30 seconds.
    </p>
    <div class="build-strip">
      <div class="build-pill"><strong>🛰️ Real Problem:</strong> Cuts risky astronaut spacewalks by scanning panels first.</div>
      <div class="build-pill"><strong>🧱 Full Stack:</strong> Python sensors, OpenCV + YOLO + Gemini AI, FastAPI, and React UI.</div>
      <div class="build-pill"><strong>🎬 Easy to Demo:</strong> Anyone opens your public URL and watches live or auto-replay!</div>
    </div>
  </section>

  <!-- THE BIG PICTURE -->
  <section class="card mindmap-card">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <h2>The Big Picture: One Robot, Six Jobs, Clean Future Upgrade</h2>
    </div>
    <p class="lead">Every piece snaps onto a simple message bus, so you can swap fake sensors for real ESP32 hardware or ROS 2 later without rewriting your app.</p>
    <figure class="svg-figure">
      ${svgSiMindMap()}
      <figcaption>Figure 1 · Space Inspector mind map: Sense, Think, Fly, Watch, Override, Report, plus Hardware &amp; ROS 2 later.</figcaption>
    </figure>
    <figure class="svg-figure">
      ${svgSiDataFlowchart()}
      <figcaption>Figure 2 · Full data pipeline from SensorSource (fake or ESP32) all the way to the 4-graph Report.</figcaption>
    </figure>
    <div class="callout-info">
      <strong>Kid-friendly dictionary (save these!):</strong>
      <strong>Topic</strong> = a radio channel. <strong>Bus</strong> = a school bus carrying messages. <strong>Sensor</strong> = a robot's sense. <strong>Thermal camera</strong> = sees heat like a snake. <strong>Depth camera</strong> = measures distance like a bat. <strong>API</strong> = a restaurant waiter carrying orders. <strong>AI model</strong> = a fast learner who studied many pictures.
    </div>
  </section>

  <!-- HOW WE WORK (HERO PAGE) -->
  <section id="si-how-we-work" class="card mindmap-card">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <span class="part-num mono">WORKFLOW</span>
      <h2>How We Work: Engineer → Project Manager → Builder</h2>
    </div>
    <p class="lead">You are never just clicking buttons—you run the team like a real robotics lead.</p>
    <figure class="svg-figure">
      ${svgSiTeamLoop()}
      <figcaption>Figure 3 · You lead; Claude plans and reviews ruthlessly; Google AI Studio builds tickets.</figcaption>
    </figure>
    <div class="concept-grid">
      <div class="concept-item">
        <h3>1. You = Engineer (The Messenger)</h3>
        <p>Claude cannot talk directly to AI Studio, so YOU carry small tickets over, run the code, and paste real errors back. <strong>Use any AI you like and the newest tools—testing and understanding the code is YOUR job.</strong></p>
      </div>
      <div class="concept-item">
        <h3>2. Master Prompt, Tickets &amp; PROJECT_STATE.md</h3>
        <p>Paste the <strong>Master Prompt</strong> once into Claude so it acts as your strict PM. It splits big work into tiny <strong>tickets</strong> and updates <code>PROJECT_STATE.md</code> so any new chat continues seamlessly.</p>
      </div>
    </div>
    <div class="split-two">
      ${renderTicket(
        'Worked Ticket Example (Claude → AI Studio)',
        '<strong>Ticket #06 · Add Sensor Health Chips.</strong> Read <code>/inspector/health</code> from SSE. Show one chip per sensor (online=green, degraded=amber, offline=red). Do NOT touch SensorSource code. Verify on localhost.'
      )}
      <div class="ruthless-box">
        <span class="ticket-label" style="font-family:'JetBrains Mono',monospace;font-size:10px;font-weight:700;color:#C93B08;display:block;margin-bottom:3px">WORKED RUTHLESS PM REVIEW (CLAUDE)</span>
        <p style="margin:0">"This will break at 2 drones because the bus is a global singleton. Pass a <code>bus</code> instance into <code>MissionBrain(bus)</code> and <code>VisionPipeline(bus)</code> before moving to Phase 4."</p>
      </div>
    </div>
    <div class="callout-info">
      <strong>Appendix Cards (Provided Separately by Instructor):</strong> Ask your instructor or grab the two helper cards from class notes: <strong>Master Prompt (Claude)</strong> · <strong>Ticket Template (AI Studio)</strong>.
    </div>
  </section>

  <!-- FINISH CHECKLIST -->
  <section id="si-checklist" class="card checklist-card">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot lime" aria-hidden="true"></span>
      <h2>Finish Checklist (Check As You Go)</h2>
      <span id="checklist-counter" class="checklist-counter mono">0 / 10 done</span>
    </div>
    <div class="checklist-list">${checklistHtml}</div>
  </section>

  <!-- DAY 1 BANNER -->
  <div class="day-banner">
    <span>DAY 1 BUILD PLAN · Task 0 + Phases 1–4</span>
    <span class="day-meta">Colab AI · Contracts · Sensor Bus · Fake World · Vision Eyes</span>
  </div>

  <!-- TASK 0: WARM-UP IN GOOGLE COLAB + FREE AI APIS -->
  <section id="si-task-0" class="card concept-card">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <span class="part-num mono">TASK 0</span>
      <h2>Warm-Up in Google Colab &amp; The Free AI Router</h2>
      <span class="time-budget">⏱ ~1 hour</span>
    </div>
    <p class="lead">Train a tiny defect detector on 200 synthetic panel photos using Colab’s free GPU, then build a smart AI Router so free API rate limits never crash your robot.</p>
    <div class="split-two">
      ${renderCodeBlock(
        'colab · train tiny panel detector + save to Drive',
        `!pip install -q ultralytics
from ultralytics import YOLO
from google.colab import drive
drive.mount('/content/drive')

# Train tiny YOLO detector on 200 synthetic panels (clean/crack/hotspot/dent)
model = YOLO("yolo11n.pt")
model.train(data="/content/panels/data.yaml", epochs=30, imgsz=320)
!cp runs/detect/train/weights/best.pt /content/drive/MyDrive/space_inspector_best.pt`
      )}
      ${renderCodeBlock(
        'python · ai_router.py (failover on HTTP 429)',
        `# Free-tier safety net: try Provider A -> B -> C on 429 limits!
import time

def ask_ai_with_router(prompt, image_b64, providers):
    for name, call_fn in providers:
        status, text = call_fn(prompt, image_b64)
        if status == 200:
            return {"provider": name, "reply": text}
        if status == 429:  # Restaurant busy! Wait a moment, try next waiter
            time.sleep(1.5)
            continue
    return {"provider": "opencv_only", "reply": "All AI waiters busy; local CV active."}`
      )}
    </div>
    <h3>Free AI API Options (Warning: Free Quotas Change — Check Official Pages!)</h3>
    <table class="data-table">
      <thead><tr><th>Provider</th><th>Best For</th><th>Sign-Up &amp; Privacy Note</th><th>Live Quota Link</th></tr></thead>
      <tbody>${apiRows}</tbody>
    </table>
    <p class="micro-note">Live community quota directory: <a href="https://github.com/cheahjs/free-llm-api-resources" target="_blank" rel="noopener noreferrer" style="color:var(--orange-ink);font-weight:600">github.com/cheahjs/free-llm-api-resources</a>. Never send personal secrets or phone numbers to free tiers that train on prompts.</p>
    ${renderTicket(
      'Task 0 Worked Ticket + Checkpoint',
      '<strong>Goal:</strong> Generate 200 synthetic panel PNGs with OpenCV, train YOLO in Colab, save <code>best.pt</code> + one mAP accuracy number, and verify <code>ai_router.py</code> skips a mocked 429 error.'
    )}
    <div class="callout-question">
      <span class="q-icon" aria-hidden="true">🤔</span>
      <div><strong>Think like an engineer:</strong> Why should our AI Router try Groq or OpenRouter automatically when Gemini returns HTTP 429, instead of stopping the whole inspection?</div>
    </div>
  </section>

  <!-- PHASE 1: MEET THE TEAM & SET THE RULES -->
  <section id="si-phase-1" class="card">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <span class="part-num mono">PHASE 1</span>
      <h2>Meet the Team &amp; Set the Contracts</h2>
      <span class="time-budget">⏱ ~1.5 hours</span>
    </div>
    <p class="lead">Agree on folder structure, all 13 bus topic names, and <code>.env.example</code> before writing features. Notice our topic names map 1:1 to ROS 2 Humble later—yet zero ROS is installed today!</p>
    <figure class="svg-figure">
      ${svgSiFolderTree()}
      <figcaption>Figure 4 · Modular repo tree. Every module stays small so Claude &amp; AI Studio stay fast and accurate.</figcaption>
    </figure>
    <table class="data-table">
      <thead><tr><th>Internal Topic (Python Bus)</th><th>Flow</th><th>Message Fields</th><th>Later ROS 2 Humble Type</th></tr></thead>
      <tbody>${topicRows}</tbody>
    </table>
    ${renderCodeBlock(
      '.env.example (never commit real passcodes or API keys!)',
      `SOURCE=sim
BACKEND_URL=http://localhost:8000
ADMIN_PASSCODE=replace_me_in_your_private_env_only
GEMINI_API_KEY=your_key_here
OPENROUTER_API_KEY=optional_backup_key`
    )}
    ${renderTicket(
      'Phase 1 Checkpoint & Worked Ticket',
      '<strong>Ask Claude:</strong> "Review my <code>contracts/topics.py</code>, <code>PROJECT_STATE.md</code>, and <code>.env.example</code> ruthlessly. Do all 13 topics work identically for SimSource and ESP32?" Checkpoint: Claude approves contracts.'
    )}
    <div class="callout-question">
      <span class="q-icon" aria-hidden="true">🤔</span>
      <div><strong>Spot the safety bug:</strong> Why must <code>ADMIN_PASSCODE</code> live only in environment variables and NEVER inside your React or Python source files?</div>
    </div>
  </section>

  <!-- PHASE 2: THE BUS AND THE SENSORSOURCE -->
  <section id="si-phase-2" class="card">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <span class="part-num mono">PHASE 2</span>
      <h2>The Bus &amp; Pluggable SensorSource</h2>
      <span class="time-budget">⏱ ~2 hours</span>
    </div>
    <p class="lead">Build the plain-Python pub/sub bus and the golden rule: <strong>only <code>SensorSource</code> knows if data is fake or real</strong>.</p>
    <div class="split-two">
      <figure class="svg-figure" style="margin:0">${svgSiSensorSourcePlugin()}</figure>
      <figure class="svg-figure" style="margin:0">${svgSiTopicBusGraphic()}</figure>
    </div>
    <figcaption style="font-family:'JetBrains Mono',monospace;font-size:10.5px;color:var(--ink-muted);margin:6px 0 8px">
      Figures 5 &amp; 6 · Left: Swap SimSource and HardwareSource with <code>SOURCE=sim|hardware</code>. Right: School bus pub/sub channels.
    </figcaption>
    <div class="split-two">
      ${renderCodeBlock(
        'python · core/bus.py & sensors/source.py',
        `class MessageBus:
    def __init__(self):
        self._subs = {}
    def subscribe(self, topic, fn):
        self._subs.setdefault(topic, []).append(fn)
    def publish(self, topic, msg):
        for fn in self._subs.get(topic, []):
            fn(msg)

class SensorSource:
    def step(self, dt: float) -> dict: ...

def make_source(mode: str, bus: MessageBus):
    return SimSource(bus) if mode == "sim" else HardwareSource(bus)`
      )}
      ${renderCodeBlock(
        'Expected console output · Phase 2 Checkpoint',
        `[BUS] /inspector/imu      yaw=+12.4deg gz=0.03
[BUS] /inspector/battery  94.2% (12.1V, 1.4A)
[BUS] /inspector/range    0.84m  rad=0.12 uSv/h
[BUS] /inspector/comms    -56dBm loss=0.0%
[BUS] /inspector/health   rgb=online therm=online`
      )}
    </div>
    ${renderTicket(
      'Phase 2 Checkpoint + Worked Ticket',
      '<strong>Worked Prompt:</strong> "Build <code>core/bus.py</code>, <code>sensors/sim_source.py</code>, and a <code>HealthMonitor</code> that flags a sensor <code>degraded</code> if silent &gt; 1.5s or <code>offline</code> if &gt; 4s."'
    )}
    <div class="callout-question">
      <span class="q-icon" aria-hidden="true">🤔</span>
      <div><strong>Architecture check:</strong> If a new teammate writes a <code>HealthMonitor</code> subscriber, why does it keep working without edits when you plug in an ESP32 next month?</div>
    </div>
  </section>

  <!-- PHASE 3: THE FAKE WORLD -->
  <section id="si-phase-3" class="card">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <span class="part-num mono">PHASE 3</span>
      <h2>The Fake 2D World &amp; Three Robot Eyes</h2>
      <span class="time-budget">⏱ ~2 hours</span>
    </div>
    <p class="lead">Draw a 2D spacecraft with solar arrays, radiators, 6 waypoints, and planted cracks, hot spots, and dents—then snap RGB, Thermal, and Depth views at every panel.</p>
    <figure class="svg-figure">
      ${svgSiSpacecraftMap()}
      <figcaption>Figure 7 · 2D spacecraft arena with waypoints W1–W6 and 3 planted defects ready to test our detectors.</figcaption>
    </figure>
    <figure class="svg-figure">
      ${svgSiThreeCameras()}
      <figcaption>Figure 8 · Three synchronized camera feeds: RGB catches surface cracks, Thermal catches 88°C heat, Depth catches 7mm dents.</figcaption>
    </figure>
    <div class="split-two">
      ${renderCodeBlock(
        'python · world/cameras.py (synthetic generator)',
        `def snap_panel_views(panel_state):
    # 1) Solar grid + crack lines
    rgb = draw_panel_rgb(panel_state)
    # 2) Float32 22C..105C heat grid
    thermal_c = draw_heat_float(panel_state)
    # 3) Distance 800mm + dent dip
    depth_mm = draw_depth_float(panel_state)
    return rgb, thermal_c, depth_mm`
      )}
      ${renderCaptureSlot('Paste your 3-camera gallery PNG from Phase 3 (RGB + Thermal + Depth side by side).')}
    </div>
    ${renderTicket(
      'Phase 3 Checkpoint + Worked Ticket',
      '<strong>Worked Prompt:</strong> "Create <code>world/sim_world.py</code> with 6 waypoints around a 2D satellite and render 3 synchronized 256×256 NumPy/OpenCV views (RGB, float thermal °C, float depth mm)." Checkpoint: gallery PNG shows all 3 views.'
    )}
    <div class="callout-question">
      <span class="q-icon" aria-hidden="true">🤔</span>
      <div><strong>Why 3 eyes?</strong> Why does an RGB color camera alone struggle to spot an overheating solar wire or a tiny shallow dent in dark shadow?</div>
    </div>
  </section>

  <!-- PHASE 4: THE EYES -->
  <section id="si-phase-4" class="card">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <span class="part-num mono">PHASE 4</span>
      <h2>The Eyes: 3-Tier AI Team &amp; Severity Score</h2>
      <span class="time-budget">⏱ ~2.5 hours</span>
    </div>
    <p class="lead">Combine fast classic OpenCV rules, your Colab-trained YOLO detector, and Gemini Vision (via the AI Router) as a smart second opinion.</p>
    <div class="split-two">
      ${renderCodeBlock(
        'python · vision/detectors.py + severity',
        `# 1) OpenCV fast checks: Canny edges (cracks), T>65C (hot), depth gradient (dent)
# 2) YOLO weights best.pt from Task 0 -> class + bounding box + confidence
# 3) Gemini second opinion via ask_ai_with_router() on ambiguous hits
severity = 25 * (0.4*size + 0.35*heat + 0.25*depth) * zone_weight`
      )}
      <table class="data-table" style="margin:0">
        <thead><tr><th>Detector Tier</th><th>What It Catches Best</th><th>Speed &amp; Limit</th></tr></thead>
        <tbody>
          <tr><td class="fw6">1. OpenCV Rules</td><td>Clear hotspots (&gt;65°C) &amp; deep dents</td><td>&lt;5 ms · offline free</td></tr>
          <tr><td class="fw6">2. Colab YOLO</td><td>Cracks + multi-defect boxes</td><td>~20 ms · offline free</td></tr>
          <tr><td class="fw6">3. Gemini (Router)</td><td>Tricky edge cases + human note</td><td>~0.8s · HTTP 429 safe</td></tr>
        </tbody>
      </table>
    </div>
    ${renderTicket(
      'Phase 4 Checkpoint + Worked Ticket',
      '<strong>Checkpoint:</strong> Run <code>python -m vision.eval</code> on 20 synthetic test panels and print your 3-method accuracy comparison table + findings JSON with severity labels (LOW / MEDIUM / HIGH / CRITICAL).'
    )}
    <div class="callout-question">
      <span class="q-icon" aria-hidden="true">🤔</span>
      <div><strong>Critical thinking:</strong> Why is a small crack next to a thruster nozzle scored higher than the same crack on an empty outer panel border?</div>
    </div>
  </section>

  <!-- PHASE 5: THE BRAIN -->
  <section id="si-phase-5" class="card">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <span class="part-num mono">PHASE 5</span>
      <h2>The Brain: State Machine, Overrides &amp; Replay File</h2>
      <span class="time-budget">⏱ ~2 hours</span>
    </div>
    <p class="lead">Give the robot safe manners: follow waypoints cleanly, pause or return home when told by Admin, record every admin action to an audit log, and save a replay file.</p>
    <figure class="svg-figure">
      ${svgSiStateMachine()}
      <figcaption>Figure 9 · State machine (IDLE → UNDOCK → INSPECT → RETURN → DOCKED) plus Admin safety overrides.</figcaption>
    </figure>
    <div class="split-two">
      ${renderCodeBlock(
        'python · brain/mission.py (state + audit)',
        `STATES = ("IDLE","UNDOCK","INSPECT","RETURN","DOCKED","PAUSED","EMERGENCY_STOP","MANUAL")
def on_command(cmd, actor):
    audit_log.append({"ts": now(), "actor": actor, "cmd": cmd})
    if cmd == "EMERGENCY_STOP":
        state = "EMERGENCY_STOP"
        bus.publish("/inspector/cmd_vel", {"vx": 0.0, "vy": 0.0, "wz": 0.0})`
      )}
      ${renderCodeBlock(
        'Checkpoint · data/mission_replay.json',
        `{"state":"DOCKED","waypoints_done":6,
 "findings_count":3,"battery_end":74.2,
 "audit":[{"actor":"admin","cmd":"PAUSE"}]}`
      )}
    </div>
    ${renderTicket(
      'Phase 5 Worked Ticket',
      '<strong>Ask AI Studio / Claude:</strong> "Add a ReplayRecorder subscriber that captures every telemetry frame and audit event into <code>data/mission_replay.json</code> when state hits <code>DOCKED</code>."'
    )}
    <div class="callout-question">
      <span class="q-icon" aria-hidden="true">🤔</span>
      <div><strong>Why record replay?</strong> When your laptop is turned off tomorrow morning, how does <code>mission_replay.json</code> keep your public demo link alive for recruiters?</div>
    </div>
  </section>

  <!-- DAY 2 BANNER -->
  <div class="day-banner">
    <span>DAY 2 BUILD PLAN · Phases 6–8 + Hardware &amp; ROS 2 Bridge</span>
    <span class="day-meta">FastAPI SSE · AI Studio UI · 4-Graph Report · Cloud Run Ship</span>
  </div>

  <!-- PHASE 6: THE FACE (API + DASHBOARD) -->
  <section id="si-phase-6" class="card">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <span class="part-num mono">PHASE 6</span>
      <h2>The Face: FastAPI SSE + AI Studio Dashboard</h2>
      <span class="time-budget">⏱ ~2.5 hours</span>
    </div>
    <p class="lead">Stream live sensor frames via Server-Sent Events (SSE) and send admin commands over REST—so it works seamlessly on localhost, Cloud Run, and Vercel.</p>
    <div class="callout-info">
      <strong>Honest Live vs. Replay Rule:</strong> Anyone opening your URL sees the robot read-only. If <code>BACKEND_URL</code> answers, you see <strong>LIVE MODE</strong>. If your laptop backend is sleeping, the dashboard plays <code>mission_replay.json</code> with a clear <strong>REPLAY MODE</strong> badge (and Admin controls act on playback, labelled "replay").
    </div>
    <div class="split-two">
      ${renderCodeBlock(
        'python · api/server.py (FastAPI SSE + Env Passcode)',
        `ADMIN_KEY = os.getenv("ADMIN_PASSCODE", "").strip()

@app.get("/api/stream")
async def stream(req: Request):
    async def gen():
        while not await req.is_disconnected():
            yield f"data: {json.dumps(latest_frame)}\\n\\n"
            await asyncio.sleep(0.25)
    return StreamingResponse(gen(), media_type="text/event-stream",
        headers={"X-Accel-Buffering": "no"})

@app.post("/api/admin/command")
def admin_cmd(body: CmdIn, x_passcode: str = Header("")):
    if not ADMIN_KEY or not secrets.compare_digest(x_passcode, ADMIN_KEY):
        raise HTTPException(401, "Invalid passcode")`
      )}
      <div>
        <h3>Choose Your UI Palette (+ CSS Vars Prompt)</h3>
        <div class="palette-grid">${paletteCards}</div>
        <div class="ticket-box" style="margin-top:6px">
          <span class="ticket-label">Pasteable "Design Your Own" Prompt (AI Studio)</span>
          <p style="margin:0;font-size:11px">"Create CSS variables <code>--bg</code>, <code>--panel</code>, <code>--accent</code>, <code>--alert</code> in <code>index.css</code> and add a 3-preset Palette Picker + custom hex color inputs in the dashboard header."</p>
        </div>
      </div>
    </div>
    <figure class="svg-figure">
      ${svgSiDashboardMock()}
      <figcaption>Figure 10 · Sleek dark Space Inspector dashboard: sensor health chips, live 2D map, 3 cameras, gauges, and severity feed.</figcaption>
    </figure>
    <figure class="svg-figure">
      ${svgSiAdminDrawerMock()}
      <figcaption>Figure 11 · Admin override drawer: password checked server-side against ADMIN_PASSCODE env var, every action audit-logged.</figcaption>
    </figure>
    ${renderTicket(
      'Phase 6 Checkpoint + Worked Ticket',
      '<strong>Worked Ticket (#09):</strong> "Build the React dashboard reading <code>/api/stream</code> via <code>EventSource</code>. Auto-switch to bundled Replay Mode if <code>BACKEND_URL</code> times out, and show a lockable Admin drawer." Checkpoint: works cleanly on localhost.'
    )}
    <div class="callout-question">
      <span class="q-icon" aria-hidden="true">🤔</span>
      <div><strong>Security first:</strong> Why must the server verify <code>ADMIN_PASSCODE</code> using <code>secrets.compare_digest()</code> instead of checking the password inside React JavaScript?</div>
    </div>
  </section>

  <!-- PHASE 7: THE REPORT -->
  <section id="si-phase-7" class="card">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot lime" aria-hidden="true"></span>
      <span class="part-num mono">PHASE 7</span>
      <h2>The Report: 4 Graphs &amp; AI Plain-English Summary</h2>
      <span class="time-budget">⏱ ~1.5 hours</span>
    </div>
    <p class="lead">Keep the final inspection report behind Admin login: 4 clean charts, prioritized repair table, and a 3-line summary written by your AI Router.</p>
    <figure class="svg-figure">
      ${svgSiReportGraphsMock()}
      <figcaption>Figure 12 · Admin Report page: Severity by Panel, Heat Histogram, Battery &amp; IMU Timeline, Coverage Map + AI Summary.</figcaption>
    </figure>
    ${renderTicket(
      'Phase 7 Checkpoint + Worked Ticket',
      '<strong>Checkpoint:</strong> Unlock Admin drawer, click <em>Open Report</em>, confirm all 4 charts + AI summary render cleanly and export cleanly with Print / Save as PDF.'
    )}
    <div class="callout-question">
      <span class="q-icon" aria-hidden="true">🤔</span>
      <div><strong>Judge’s view:</strong> Why does showing 4 visual telemetry graphs plus a 3-sentence AI summary communicate faster to astronauts (and competition judges) than raw CSV logs?</div>
    </div>
  </section>

  <!-- PHASE 8: SHIP IT + AI STUDIO PUBLISH + VERCEL CHECKLIST -->
  <section id="si-phase-8" class="card">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <span class="part-num mono">PHASE 8</span>
      <h2>Ship It Live (Google AI Studio + Vercel Stretch)</h2>
      <span class="time-budget">⏱ ~1.5 hours</span>
    </div>
    <figure class="svg-figure">
      ${svgSiPublishGuide()}
      <figcaption>Figure 13 · Google AI Studio Build mode → Cloud Run deployment steps (use personal Gmail for Starter Tier!).</figcaption>
    </figure>
    <div class="split-two">
      <div class="callout-info" style="margin:0">
        <h3>Public &amp; Admin Launch Test</h3>
        <ul class="tips-list">
          <li>Open your Cloud Run URL in an <strong>Incognito / Private Window</strong>: watch live/replay view load read-only with no login needed.</li>
          <li>Try clicking Pause without passcode → blocked (HTTP 401).</li>
          <li>Enter your <code>ADMIN_PASSCODE</code> secret from Cloud Run env vars → overrides unlock &amp; log!</li>
        </ul>
      </div>
      <div class="callout-info" style="margin:0">
        <h3>"Move It to Vercel" Checklist (Stretch)</h3>
        <ul class="tips-list">
          <li>Standard folder structure + zero hardcoded <code>localhost</code> URLs (use <code>VITE_BACKEND_URL</code> env var).</li>
          <li>Keep secrets like <code>ADMIN_PASSCODE</code> &amp; API keys in Vercel Project Env Vars.</li>
          <li><strong>Why SSE + REST, not WebSockets:</strong> Vercel Functions WebSockets are in Public Beta with max duration limits (300s Hobby / 800–1800s Pro); SSE auto-reconnects cleanly via <code>EventSource</code>.</li>
        </ul>
      </div>
    </div>
    ${renderTicket(
      'Phase 8 Checkpoint + Ship Ticket',
      '<strong>Worked Ticket:</strong> "Audit all frontend fetch URLs so zero localhost strings remain, add <code>README.md</code> + architecture SVG, and verify public read-only link + Admin override in an Incognito browser."'
    )}
    <div class="callout-question">
      <span class="q-icon" aria-hidden="true">🤔</span>
      <div><strong>Ship check:</strong> Why do we always test the deployed Cloud Run URL inside an Incognito / Private browser window right after clicking Publish?</div>
    </div>
  </section>

  <!-- EXTRA: REAL HARDWARE + HOW THIS BECOMES ROS 2 -->
  <section id="si-hardware-ros" class="card">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot lime" aria-hidden="true"></span>
      <span class="part-num mono">NEXT STEP</span>
      <h2>Real Hardware Pod (Design) &amp; How This Becomes ROS 2</h2>
    </div>
    <figure class="svg-figure">
      ${svgSiHardwareWiring()}
      <figcaption>Figure 14 · Optional ESP32 hardware pod (3.3V shared I2C: MLX90640 0x33, MPU-6050 0x68, VL53L0X 0x29) feeding HardwareSource.</figcaption>
    </figure>
    <div class="build-strip">
      <div class="build-pill"><strong>Option A (ESP32 Pod):</strong> MLX90640 (32×24, 0x33) + MPU-6050 (0x68) + VL53L0X (0x29) + ESP32-CAM. Clean 3.3V only!</div>
      <div class="build-pill"><strong>Option B (Raspberry Pi):</strong> Pi 4/5 + Pi Camera + MLX90640 running Python directly onboard.</div>
      <div class="build-pill"><strong>Option C (Laptop Hybrid):</strong> Plug in a USB webcam for real RGB + simulated thermal/IMU — <em>same JSON, different source!</em></div>
    </div>
    <figure class="svg-figure">
      ${svgSiRos2Bridge()}
      <figcaption>Figure 15 · Next course lesson: bridge our exact 13 Python topics to ROS 2 Humble, Gazebo Fortress (ign gazebo), or Isaac Sim.</figcaption>
    </figure>
    <p class="micro-note">
      <strong>Note for the next course:</strong> Today requires zero ROS 2. Next module runs on <strong>Ubuntu 22.04 + ROS 2 Humble</strong> using <strong>Gazebo Fortress</strong> (<code>ign gazebo</code>, <code>ros-humble-ros-gz</code>) or <strong>NVIDIA Isaac Sim</strong> (whose <code>isaacsim.ros2.bridge</code> supports Humble and Jazzy).
    </p>
  </section>

  <!-- EXPECTED OUTPUTS + TROUBLESHOOTING + RUBRIC -->
  <section id="si-outputs" class="card expected-card">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot lime" aria-hidden="true"></span>
      <h2>Expected Outputs, Success Rules &amp; Troubleshooting</h2>
    </div>
    <div class="split-two">
      ${renderCodeBlock(
        'Example Finding JSON (/inspector/findings)',
        `{
  "id": "F-002", "panel_id": "PANEL_STBD_B",
  "kind": "hotspot", "peak_temp_c": 88.4,
  "severity_score": 86.2, "severity": "CRITICAL",
  "yolo_conf": 0.93, "gemini_agrees": true,
  "note": "Short-circuit hotspot near power bus"
}`
      )}
      ${renderCodeBlock(
        'Example Mission + Audit Log',
        `[00:01] STATE IDLE -> UNDOCK (batt 100%)
[00:14] WAYPOINT W3 -> PORT_A crack [HIGH 68]
[00:26] WAYPOINT W5 -> STBD_B hotspot [CRITICAL 86]
[00:31] ADMIN_CMD: PAUSE (actor=admin, mode=live)
[00:48] STATE RETURN -> DOCKED (replay saved)`
      )}
    </div>
    <div class="scoreboard-grid" style="margin:8px 0">
      <div class="score-tile"><div class="score-val mono">≥ 85%</div><div class="score-lbl">Planted damage detected</div></div>
      <div class="score-tile"><div class="score-val mono">&lt; 10%</div><div class="score-lbl">False alarm rate</div></div>
      <div class="score-tile"><div class="score-val mono">Private Tab</div><div class="score-lbl">Public live/replay + Admin override verified</div></div>
    </div>

    <h3 style="margin-top:10px">Friendly Troubleshooting Table (9 Fixes)</h3>
    <table class="data-table">
      <thead><tr><th>What Happened</th><th>Why It Happened</th><th>Quick Fix</th></tr></thead>
      <tbody>${troubleRows}</tbody>
    </table>

    <div class="split-two" style="margin-top:10px">
      <div>
        <h3>What to Hand In (Deliverables)</h3>
        <ul class="deliv-list">
          <li><strong>Live URL + GitHub repo</strong> (tested in Incognito/Private window)</li>
          <li><strong>Screen recording</strong> showing live flyover, findings, &amp; Admin override</li>
          <li><strong>Exported Report PDF</strong> with all 4 telemetry graphs + AI summary</li>
          <li><strong>Architecture diagram + <code>PROJECT_STATE.md</code></strong> + LinkedIn post</li>
        </ul>
      </div>
      ${renderCaptureSlot('Paste your live AI Studio dashboard + Admin Report screenshot here.')}
    </div>

    <h3 style="margin-top:8px">Grading Rubric (100 Points)</h3>
    <table class="data-table">
      <thead><tr><th>Area</th><th>What Earns Full Credit</th><th class="num">Pts</th></tr></thead>
      <tbody>
        ${rubricRows}
        <tr class="total-row"><td colspan="2" class="fw6">Total Score</td><td class="mono num fw6">100</td></tr>
      </tbody>
    </table>
  </section>

  <!-- INTERVIEW PAGE + RESOURCES + CHALLENGES + CUT LINE + INSTRUCTOR NOTES -->
  <section id="si-interview" class="card rubric-card">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <h2>2-Minute Portfolio Interview Pitch &amp; Cut Line</h2>
    </div>
    <div class="callout-info">
      <strong>30-Second Pitch:</strong> "I built <em>Space Inspector</em>, an autonomous free-flying satellite inspection system in Python, OpenCV, YOLO, and Gemini Vision with a live FastAPI + React console. It fuses RGB, thermal, and depth sensors over a ROS-2-shaped topic bus, guards overrides behind an audited env-var admin gate, and swaps seamlessly from 2D simulation to a real ESP32 sensor pod or ROS 2 Humble later."
    </div>
    <div class="split-two">
      <div>
        <h3>3 Technical Talking Points</h3>
        <ul class="tips-list">
          <li><strong>Decoupled Contracts:</strong> Same 13 internal topics and <code>SensorSource</code> plugin mean downstream AI &amp; UI never change for hardware.</li>
          <li><strong>3-Tier Resilient Vision:</strong> OpenCV catches thermal/depth physics, Colab YOLO boxes cracks, and the AI Router fails over cleanly on 429 limits.</li>
          <li><strong>Production Web Engineering:</strong> Server-Sent Events with replay fallback &amp; timing-safe server passcode verification.</li>
        </ul>
      </div>
      <div>
        <h3>3 Hard Questions (Ready Answers)</h3>
        <ul class="tips-list">
          <li><em>Why SSE over WebSockets?</em> One-way telemetry fits SSE natively with browser auto-reconnect and zero Vercel Beta timeout risk.</li>
          <li><em>What if Gemini hits quota?</em> Our AI Router fails over across free providers and falls back to local OpenCV + YOLO offline.</li>
          <li><em>How do you move to 3D Gazebo?</em> Write one <code>ros2_bridge_node</code> mapping our 13 dicts 1:1 onto ROS 2 Humble messages.</li>
        </ul>
      </div>
    </div>

    <div class="cutline-grid">
      <div class="cutline-must">
        <h3 style="color:var(--lime-ink)">Must Ship (Before Deadline)</h3>
        <ul class="tips-list" style="margin-bottom:0">
          <li>Task 0 Colab model saved (<code>best.pt</code>) + 13 topic contracts</li>
          <li>Phases 2–5: Bus, SimSource, 2D world, 3-eye AI + Replay file</li>
          <li>Phases 6–8: Public Cloud Run link, Admin passcode &amp; 4-graph Report</li>
        </ul>
      </div>
      <div class="cutline-stretch">
        <h3>Stretch Goals (Only After Must-Ship Works!)</h3>
        <ul class="tips-list" style="margin-bottom:0">
          <li>Move frontend/API to Vercel + Cloud Run hybrid</li>
          <li>Build physical ESP32 + MLX90640 + MPU-6050 sensor pod</li>
          <li>Add Gazebo Fortress / Isaac Sim 3D bridge &amp; voice alerts</li>
        </ul>
      </div>
    </div>

    <div class="split-two" style="margin-top:10px">
      <div>
        <h3>Free Verified Resources</h3>
        <ul class="res-list">${resourceItems}</ul>
      </div>
      <div>
        <h3>Optional Challenges</h3>
        <ul class="adv-list">${challengeItems}</ul>
      </div>
    </div>
  </section>

  <!-- INSTRUCTOR NOTES -->
  <section class="card instructor-card">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <h2>Notes for the Instructor (Design Fixes &amp; Verified Rules)</h2>
    </div>
    <ul class="notes-list">${noteItems}</ul>
  </section>
</article>`;
}

export function buildSpaceInspectorStandaloneHtml(): string {
  const css = buildTaskSheetCss({
    topLeft: 'SPACE INSPECTOR – PYTHON ROBOTICS + AI PROJECT',
    topRight: 'PYTHON 3.10+ · FASTAPI · OPENCV · YOLO · AI STUDIO',
    footerLabel: 'Space Inspector',
  });

  const bodyHtml = buildSpaceInspectorBodyHtml({ interactiveReactCheckboxes: false });

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Space Inspector – Build a Robot That Checks Spaceships</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Sora:wght@600;700;800&display=swap" rel="stylesheet" />
  <style>${css}</style>
</head>
<body class="standalone-sheet">
  <div class="standalone-bar no-print">
    <div class="standalone-bar-inner">
      <span class="standalone-brand">
        <span class="node-dot" aria-hidden="true"></span>
        Space Inspector – Student Project Sheet (A4 Print-Ready)
      </span>
      <button type="button" class="standalone-print-btn" onclick="window.print()">Print / Save as PDF</button>
    </div>
  </div>
  ${bodyHtml}
  <div class="screen-footer">Space Inspector · A4 Print-Ready Student Project Sheet</div>
  <script>
    function toggleChecklist() {
      var boxes = document.querySelectorAll('.chk-row input[type="checkbox"]');
      var done = 0;
      boxes.forEach(function (b) { if (b.checked) done++; });
      var counter = document.getElementById('checklist-counter');
      if (counter) counter.textContent = done + ' / ' + boxes.length + ' done';
    }
  </script>
</body>
</html>`;
}
