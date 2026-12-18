import {
  AI_PROBLEM_SOLUTION_MATRIX,
  DOMAIN_RANDOMIZATION_TABLE,
  FORTRESS_PATCH_EXPERIMENTS,
  GAZEBO_BREAKAGES,
  GAZEBO_VS_MUJOCO,
  HARDWARE_BOM_PARTS,
  HARDWARE_TIERS,
  ISAAC_BREAKAGES,
  RL_ACTION_SPACE,
  RL_OBSERVATION_SPACE,
  RL_REWARD_TERMS,
  RL_TRAINING_FAILURES,
  ROVER_CHALLENGES,
  ROVER_CHECKLIST_ITEMS,
  ROVER_CONTRACTS,
  ROVER_INSTRUCTOR_NOTES,
  ROVER_PROPERTY_METADATA,
  ROVER_RESOURCES,
  ROVER_RUBRIC,
  SIM_VS_REAL_GAPS,
  SLIP_HUNTER_TERRAIN_PATCHES,
  SLIP_REPORT_COMPARISON,
} from '../data/roverIsaacContent';
import {
  svgCoreNeverChanges,
  svgMissionMinPathSample,
  svgPart0SlipPhysics,
  svgPart10IsaacFinale,
  svgPart1PythonSim,
  svgPart2RvizMock,
  svgPart3GazeboKnobs,
  svgPart4MujocoArch,
  svgPart5EkfBaseline,
  svgPart6SlipNnPipeline,
  svgPart7RlLoopAndCurves,
  svgPart8PlotJugglerAndGui,
  svgPart9HardwareWiring,
  svgRoverDataFlow,
  svgRoverHeaderMotif,
  svgRoverMindMap,
  svgRoverStaircase,
  svgSlipReportChart,
} from '../data/roverIsaacSvgs';
import { buildTaskSheetCss } from './sheetCss';

function esc(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function renderCode(title: string, code: string): string {
  return `
    <div class="code-shell">
      <div class="code-head">
        <span class="code-dots"><i></i><i></i><i></i></span>
        <span class="code-lang">${esc(title)}</span>
      </div>
      <pre><code>${esc(code.trim())}</code></pre>
    </div>
  `;
}

function renderFigure(svgHtml: string, caption: string): string {
  return `
    <figure class="svg-figure">
      ${svgHtml}
      <figcaption>${esc(caption)}</figcaption>
    </figure>
  `;
}

function renderStep(
  stepLabel: string,
  whatToDo: string,
  whatToTellAi: string,
  whatYouShouldSee: string
): string {
  return `
    <div class="ticket-box">
      <span class="ticket-label">${esc(stepLabel)}</span>
      <p><strong>What to do:</strong> ${whatToDo}</p>
      <p><strong>What to tell your AI:</strong> ${whatToTellAi}</p>
      <p><strong>What you should see:</strong> ${whatYouShouldSee}</p>
    </div>
  `;
}

function renderCheckpoint(command: string, expected: string): string {
  return `
    <div class="success-box">
      <p class="done-copy"><strong>Checkpoint · Run &amp; Verify:</strong> <code>${esc(command)}</code> → ${expected}</p>
    </div>
  `;
}

function renderQuestion(question: string, hint: string): string {
  return `
    <div class="callout-question">
      <span class="q-icon" aria-hidden="true">🤔</span>
      <div>
        <strong>Think Before Coding:</strong> ${question}
        <p class="micro-note"><em>Check yourself:</em> ${hint}</p>
      </div>
    </div>
  `;
}

function renderHardMode(challenge: string): string {
  return `
    <div class="callout-info">
      <strong>Hard Mode:</strong> ${challenge}
    </div>
  `;
}

function renderCapture(caption: string): string {
  return `
    <div class="capture-slot">
      <span class="cam-glyph" aria-hidden="true">📷</span>
      <strong>Put your own screenshot here</strong>
      <span>${esc(caption)}</span>
    </div>
  `;
}

export function buildRoverIsaacBodyHtml(opts?: {
  interactiveReactCheckboxes?: boolean;
}): string {
  const isInteractive = Boolean(opts?.interactiveReactCheckboxes);

  const propRows = ROVER_PROPERTY_METADATA.map((item) => {
    if (item.type === 'priority') {
      return `<tr><th>${esc(item.key)}</th><td><span class="prop-priority">${esc(item.value)}</span></td></tr>`;
    }
    if (item.type === 'tags') {
      const tags = item.value.map((t) => `<span class="tag-pill">${esc(t)}</span>`).join(' ');
      return `<tr><th>${esc(item.key)}</th><td>${tags}</td></tr>`;
    }
    return `<tr><th>${esc(item.key)}</th><td>${esc(item.value)}</td></tr>`;
  }).join('');

  const checklistHtml = ROVER_CHECKLIST_ITEMS.map((item) => {
    const attr = isInteractive
      ? `data-checklist-id="${esc(item.id)}"`
      : `onclick="toggleChecklist()"`;
    return `
      <label class="chk-row">
        <input type="checkbox" id="${esc(item.id)}" ${attr} />
        <span class="chk-box" aria-hidden="true"></span>
        <span class="chk-text">${esc(item.label)}</span>
        <span class="chk-ref">${esc(item.partRef)}</span>
      </label>
    `;
  }).join('');

  const patchRows = SLIP_HUNTER_TERRAIN_PATCHES.map(
    (p) => `
      <tr>
        <td class="fw6">${esc(p.patch)}</td>
        <td>${esc(p.surfaceLook)}</td>
        <td class="mono">${esc(p.muTarget)}</td>
        <td class="mono">${esc(p.maxAccelMS2)}</td>
        <td class="mono">${esc(p.sdfFriction)}</td>
        <td class="mono">${esc(p.isaacStaticDynamic)}</td>
        <td class="mono">${esc(p.plannerCost)}</td>
      </tr>
    `
  ).join('');

  const contractRows = ROVER_CONTRACTS.map(
    (c) => `
      <tr>
        <td class="mono fw6">${esc(c.topic)}</td>
        <td>${esc(c.direction)}</td>
        <td class="mono">${esc(c.fields)}</td>
        <td class="mono">${esc(c.ros2Type)}</td>
        <td class="mono">${esc(c.frameAndUnits)}</td>
      </tr>
    `
  ).join('');

  const fortressPatchRows = FORTRESS_PATCH_EXPERIMENTS.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.patch)}</td>
        <td>${esc(r.commandedPath)}</td>
        <td class="mono fw6">${esc(r.uncompensatedDriftM)}</td>
        <td class="mono">${esc(r.peakSlipKappa)}</td>
        <td>${esc(r.physicalObservation)}</td>
      </tr>
    `
  ).join('');

  const gazeboRows = GAZEBO_BREAKAGES.map(
    (r) => `
      <tr>
        <td class="mono fw6">${esc(r.knob)}</td>
        <td class="mono">${esc(r.brokenValue)}</td>
        <td>${esc(r.symptom)}</td>
        <td class="mono">${esc(r.safeRange)}</td>
      </tr>
    `
  ).join('');

  const simCompareRows = GAZEBO_VS_MUJOCO.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.dimension)}</td>
        <td>${esc(r.gazeboFortress)}</td>
        <td>${esc(r.mujoco)}</td>
      </tr>
    `
  ).join('');

  const obsRows = RL_OBSERVATION_SPACE.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.signal)}</td>
        <td class="mono">${esc(r.shape)}</td>
        <td class="mono">${esc(r.unit)}</td>
        <td class="mono">${esc(r.rangeOrNorm)}</td>
      </tr>
    `
  ).join('');

  const actRows = RL_ACTION_SPACE.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.signal)}</td>
        <td class="mono">${esc(r.shape)}</td>
        <td class="mono">${esc(r.unit)}</td>
        <td class="mono">${esc(r.rangeOrNorm)}</td>
      </tr>
    `
  ).join('');

  const rewardRows = RL_REWARD_TERMS.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.term)}</td>
        <td class="mono">${esc(r.formula)}</td>
        <td class="mono num fw6">${esc(r.weight)}</td>
        <td>${esc(r.purpose)}</td>
      </tr>
    `
  ).join('');

  const drRows = DOMAIN_RANDOMIZATION_TABLE.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.parameter)}</td>
        <td class="mono">${esc(r.nominal)}</td>
        <td class="mono">${esc(r.randomizedRange)}</td>
        <td>${esc(r.whyItMatters)}</td>
      </tr>
    `
  ).join('');

  const rlFailRows = RL_TRAINING_FAILURES.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.symptom)}</td>
        <td>${esc(r.cause)}</td>
        <td>${esc(r.fix)}</td>
      </tr>
    `
  ).join('');

  const tierRows = HARDWARE_TIERS.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.tier)}</td>
        <td>${esc(r.compute)}</td>
        <td>${esc(r.sensors)}</td>
        <td>${esc(r.actuatorsAndPower)}</td>
        <td>${esc(r.bestFor)}</td>
      </tr>
    `
  ).join('');

  const bomRows = HARDWARE_BOM_PARTS.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.subsystem)}</td>
        <td>${esc(r.partType)}</td>
        <td>${esc(r.keySpec)}</td>
        <td class="mono">${esc(r.interfaceBus)}</td>
      </tr>
    `
  ).join('');

  const gapRows = SIM_VS_REAL_GAPS.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.metric)}</td>
        <td class="mono">${esc(r.mujocoOrIsaacValue)}</td>
        <td class="mono">${esc(r.benchMeasuredValue)}</td>
        <td>${esc(r.likelyCause)}</td>
        <td>${esc(r.calibrationFix)}</td>
      </tr>
    `
  ).join('');

  const isaacFailRows = ISAAC_BREAKAGES.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.symptom)}</td>
        <td>${esc(r.cause)}</td>
        <td>${esc(r.fix)}</td>
      </tr>
    `
  ).join('');

  const slipReportRows = SLIP_REPORT_COMPARISON.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.terrain)}</td>
        <td class="mono">${esc(r.baselineOdomErrM)}</td>
        <td class="mono">${esc(r.ekfOdomErrM)}</td>
        <td class="mono fw6">${esc(r.gripmasterRlErrM)}</td>
        <td class="mono">${esc(r.meanSlipBaselineVsRl)}</td>
      </tr>
    `
  ).join('');

  const rubricRows = ROVER_RUBRIC.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.criterion)}</td>
        <td>${esc(r.details)}</td>
        <td class="mono num fw6">${r.points}</td>
      </tr>
    `
  ).join('');

  const totalPoints = ROVER_RUBRIC.reduce((sum, r) => sum + r.points, 0);

  const resourceItems = ROVER_RESOURCES.map(
    (res) => `
      <li>
        <a href="${esc(res.url)}" target="_blank" rel="noopener noreferrer">${esc(res.title)}</a>
        <span class="res-desc"> — ${esc(res.description)}</span>
      </li>
    `
  ).join('');

  const aiProblemRows = AI_PROBLEM_SOLUTION_MATRIX.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.problem)}</td>
        <td>${esc(r.aiOrAlgoSolution)}</td>
        <td>${esc(r.whenToUse)}</td>
        <td>${esc(r.commonPitfallAndFix)}</td>
      </tr>
    `
  ).join('');

  return `
  <div class="sheet-doc">
    <!-- COVER -->
    <header class="card header-card blueprint-header" id="rv-overview">
      <span class="screw tl" aria-hidden="true"></span>
      <span class="screw tr" aria-hidden="true"></span>
      <span class="screw bl" aria-hidden="true"></span>
      <span class="screw br" aria-hidden="true"></span>

      <div class="header-top">
        <div class="header-copy">
          <div class="kicker-line">
            <span class="node-dot" aria-hidden="true"></span>
            <span class="mono">PROJECT 1 OF 4 · MOBILE ROBOT (→ DRONE → INDUSTRIAL ARM → HUMANOID)</span>
          </div>
          <h1>Slip Hunter — Build a Mobile Robot That Knows When Its Wheels Lie</h1>
          <p class="subtitle">Theme: <strong>Estimation &amp; sensing under uncertainty.</strong> Wheels do not always grip. Notice slipping across a Traction Checkerboard arena, fuse IMU + LiDAR + encoders, classify floor grip with a GRU/1D-CNN, train RL agent <strong>Gripmaster</strong>, validate on hardware, and finish in NVIDIA Isaac Sim + Isaac Lab.</p>
        </div>
        <div class="header-svg-wrap">
          ${svgRoverHeaderMotif()}
        </div>
      </div>

      <table class="prop-table" aria-label="Project metadata">
        <tbody>
          ${propRows}
        </tbody>
      </table>
    </header>

    <!-- THE BIG PICTURE -->
    <section class="card mindmap-card" id="rv-big-picture">
      <span class="screw tl" aria-hidden="true"></span>
      <span class="screw tr" aria-hidden="true"></span>
      <div class="section-head">
        <span class="part-num mono">00</span>
        <h2>The Big Picture · Traction Checkerboard &amp; Locked Contract</h2>
      </div>
      <p class="lead">Your 4-wheel skid-steer robot carries the <strong>exact same three sensors in every simulator and on real hardware</strong>: wheel encoders, an IMU, and a 2D LiDAR. Its job is a full physical mission across the <strong>Traction Checkerboard</strong> arena: compute a minimum-cost path around ice-like and sandy patches, dodge obstacles with <code>/scan</code>, dock to retrieve a sample, and return safely to base.</p>

      ${renderFigure(svgRoverMindMap(), 'Illustration — Mind map uniting friction estimation, ROS 2 Humble, Gazebo/MuJoCo, GRU/CNN, RL Gripmaster, hardware, and Isaac Lab.')}
      ${renderFigure(svgMissionMinPathSample(), 'Illustration — Top-down Traction Checkerboard arena map: ice, sand, tile, carpet, 10° slope, LiDAR obstacles, minimum-cost route, sample dock, and return base.')}
      ${renderFigure(svgRoverDataFlow(), 'Illustration — Closed-loop data path connecting sim_node/ESP32, odom_node, slip_detector, controller/RL, SafetyMux, and RViz2/GUI.')}
      ${renderFigure(svgRoverStaircase(), 'Illustration — Progression staircase from Coulomb friction math (Part 0) to NVIDIA Isaac Lab (Part 10).')}
      ${renderFigure(svgCoreNeverChanges(), 'Illustration — Architectural invariant: keep estimators, policies, and dashboard frozen while swapping the world adapter.')}

      <h3>Traction Checkerboard Surface Specifications (Shared Across Parts 1–10)</h3>
      <table class="data-table">
        <thead>
          <tr>
            <th>Surface Patch</th>
            <th>Visual Look</th>
            <th>Target μ</th>
            <th>Max Accel (μg)</th>
            <th>Gazebo SDF Tag</th>
            <th>Isaac Static / Dyn</th>
            <th>A* Terrain Cost</th>
          </tr>
        </thead>
        <tbody>${patchRows}</tbody>
      </table>

      <h3>Locked ROS 2 Topic Contract (Identical Across Every World)</h3>
      <table class="data-table contracts-table">
        <thead>
          <tr>
            <th>Topic</th>
            <th>Direction</th>
            <th>Payload Fields</th>
            <th>ROS 2 Message Type</th>
            <th>Frame &amp; Units</th>
          </tr>
        </thead>
        <tbody>
          ${contractRows}
        </tbody>
      </table>

      <div class="split-two align-top">
        ${renderCode('Repository Folder Tree (slip_hunter_ws)', `slip_hunter/
├── config/
│   ├── world.yaml            # world: python|gazebo|mujoco|esp32|isaac
│   ├── ekf.yaml              # robot_localization ekf_node params
│   ├── rviz_slip_hunter.rviz # dual Paths + MarkerArray layout
│   └── plotjuggler.xml
├── contracts/
│   └── topics.py             # Locked names: /cmd_vel /wheel_ticks /imu/data ...
├── core/                     # ZERO simulator imports allowed!
│   ├── slip_physics.py       # Part 0 Coulomb, slip ratio κ & current μ ID
│   ├── min_path_planner.py   # Weighted A* minimum-cost terrain planner
│   ├── mission_fsm.py        # PLAN_MIN_PATH → RETRIEVE_SAMPLE → RETURN_BASE
│   ├── slip_classifier.py    # Part 6 GRU / 1D-CNN (terrain-split clean)
│   └── safety_mux.py         # /estop wins over every command
├── worlds/
│   ├── python_sim.py         # Part 1 tyre model + checkerboard arena
│   ├── ros2_nodes/           # Part 2 sim_node, odom_node, slip_detector, controller
│   ├── gazebo_fortress/      # Part 3 DiffDrive + per-patch SDF μ/μ2
│   ├── mujoco_env/           # Part 4 condim=6 + Gymnasium Gripmaster env
│   ├── esp32_microros/       # Part 9 firmware + optional optical flow SPI
│   └── isaac_lab/            # Part 10 PhysicsMaterial + parallel Gripmaster
├── ui/
│   └── dashboard.py          # Part 8 PySide6 + "Inject Ice Patch" button
├── PROMPTS.md                # AI prompts + real test outputs
└── tests/                    # pytest contract, split & mission gates`)}

        <div>
          ${renderCode('config/world.yaml — One-Line World Swap', `# Swap the active world without editing core/ or ui/
active_world: "mujoco"   # python | gazebo | mujoco | esp32 | isaac

robot:
  wheel_radius_m: 0.08
  track_width_m: 0.36
  mass_kg: 8.0
  max_wheel_rad_s: 18.0
  sensors: ["wheel_encoders", "imu", "lidar_2d"]

ros2_bridge:
  domain_id: 0
  control_hz: 50.0`)}
          <div class="callout-info">
            <strong>Architectural Gate:</strong> Nothing inside <code>core/</code> or <code>ui/</code> may import <code>mujoco</code>, <code>rclpy</code>, or <code>isaacsim</code> directly. Every simulator adapter emits exact <code>contracts/topics.py</code> payloads so estimators, classifiers, and Gripmaster transfer untouched.
          </div>
        </div>
      </div>
    </section>

    <!-- HOW TO USE AI LIKE AN ENGINEER -->
    <section class="card" id="rv-ai-workflow">
      <div class="section-head">
        <span class="part-num mono">01</span>
        <h2>How to Use AI Like an Engineer</h2>
      </div>
      <p class="lead">You may use any AI coding assistant, but <strong>you remain the lead engineer</strong>. Treat AI like a fast junior developer whose physics code fails silently unless you enforce locked contracts and real terminal tests.</p>

      <div class="build-strip">
        <div class="build-pill">
          <strong>1. Contract-First Rule</strong><br/>
          Paste <code>contracts/topics.py</code> (<code>/cmd_vel</code>, <code>/wheel_ticks</code>, <code>/imu/data</code>, <code>/scan</code>, <code>/odom</code>, <code>/slip_estimate</code>, <code>/mu_estimate</code>) into every prompt.
        </div>
        <div class="build-pill">
          <strong>2. AI Writes, You Run</strong><br/>
          Never say "looks right" from reading code. Run the checkpoint command, verify plots/numbers, and log output.
        </div>
        <div class="build-pill">
          <strong>3. 3-Sentence Gate</strong><br/>
          Before keeping any generated file, state in 3 plain sentences its inputs, physics math, and failure modes.
        </div>
        <div class="build-pill">
          <strong>4. Maintain PROMPTS.md</strong><br/>
          Record each prompt, changed files, and exact terminal pass output. Graded directly in the final rubric.
        </div>
        <div class="build-pill">
          <strong>5. Ruthless Review</strong><br/>
          Ask your AI to <em>"find 5 ways this breaks in units, zero-speed math, or coordinate frames"</em> before keeping any module.
        </div>
        <div class="build-pill">
          <strong>6. Zero Random-Split Cheating</strong><br/>
          Never accept ML/RL scores without fixed random seeds, terrain-separated splits, and saved evaluation commands.
        </div>
      </div>

      <div class="split-two align-top">
        <div class="ticket-box">
          <span class="ticket-label">Worked Example · High-Precision AI Prompt</span>
          <p><code>"Write core/slip_physics.py using ONLY numpy. Implement slip_ratio(r, omega, vx, eps=0.15), estimate_mu(ax_imu, i_motor), and step_skid_steer(state, dt). Prove with pytest that raw wheel odom drifts &ge; 0.40 m on mu=0.25 over 4.0 s. Zero rclpy or mujoco imports."</code></p>
        </div>

        <div class="ruthless-box">
          <strong>Worked Example · Ruthless Review Catch</strong><br/>
          <em>"List 4 hidden bugs in AI's first draft:"</em><br/>
          1. <code>kappa = (r*w - vx)/vx</code> crashes at <code>vx = 0</code> takeoff (fix: floor denominator at <code>max(|r*w|, |vx|, 0.15)</code>).<br/>
          2. Kinematic turn rate ignores lateral scrub when <code>mu &lt; 0.3</code> (fix: scale turn efficiency by <code>clamp(mu/0.75, 0.2, 1.0)</code>).<br/>
          3. Random frame train/test split gives fake 99% NN score (fix: assert disjoint terrain patch IDs).
        </div>
      </div>

      <h3>Any AI Problem &amp; Solution Playbook (This &amp; All Future Projects)</h3>
      <p class="lead">Keep this diagnostic playbook open whenever a mission gate fails—it carries directly into Projects 2–4 (<strong>1. Mobile Robot → 2. Drone → 3. Industrial Arm → 4. Humanoid</strong>).</p>
      <table class="data-table">
        <thead>
          <tr>
            <th>Problem</th>
            <th>AI / Algorithm Solution</th>
            <th>When to Use</th>
            <th>Common Pitfall &amp; Fix</th>
          </tr>
        </thead>
        <tbody>
          ${aiProblemRows}
        </tbody>
      </table>
    </section>

    <!-- FINISH CHECKLIST -->
    <section class="card checklist-card" id="rv-checklist">
      <div class="section-head">
        <span class="part-num mono">02</span>
        <h2>Finish Checklist</h2>
        <span class="checklist-counter mono" id="checklist-counter">0 / 12 done</span>
      </div>
      <div class="checklist-list">
        ${checklistHtml}
      </div>
    </section>

    <!-- PART 0 -->
    <section class="card" id="rv-part-0">
      <div class="section-head">
        <span class="part-num mono">Part 0</span>
        <h2>Physics Primer · Why Wheels Lie (Coulomb Friction &amp; Slip)</h2>
      </div>
      <p class="lead"><strong>Plain-English Physics:</strong> A floor can only push a tyre sideways or forward up to <strong>Coulomb's limit <code>F &le; &mu; &middot; N</code></strong>, where <code>N = m &middot; g</code> is the weight pressing down and <code>&mu;</code> is grip. Command wheel speed <code>r &middot; &omega;</code> harder than <code>a<sub>max</sub> = &mu; &middot; g</code>, and the tyre breaks loose: <strong>slip ratio <code>&kappa;</code></strong> spikes, encoders count fake travel, and skid-steer sideways drag (<strong>scrub</strong>) steals turning rate.</p>

      ${renderFigure(svgPart0SlipPhysics(), 'Illustration — Tyre friction circle (carpet vs ice), slip-ratio force curve F(κ), and kinematic vs true skid trajectory.')}

      <div class="concept-grid">
        <div class="concept-item">
          <h3>1. Coulomb Traction Limit (<code>F &le; &mu; &middot; N</code>)</h3>
          <p>Forward force <code>F<sub>x</sub></code> plus sideways turning force <code>F<sub>y</sub></code> must stay inside the <strong>tyre friction circle</strong> <code>&radic;(F<sub>x</sub><sup>2</sup> + F<sub>y</sub><sup>2</sup>) &le; &mu;N</code>. On ice (<code>&mu; = 0.12</code>), max acceleration is only <code>1.18 m/s<sup>2</sup></code>—turning sharply leaves almost zero grip for braking!</p>
        </div>
        <div class="concept-item">
          <h3>2. Slip Ratio (<code>&kappa;</code>) &amp; Odometry Drift</h3>
          <p><code>&kappa; = (r&middot;&omega; &minus; v<sub>x</sub>) / max(|r&middot;&omega;|, |v<sub>x</sub>|, &epsilon;)</code>. When wheels spin on ice while chassis stays slow, <code>&kappa; &rarr; 1</code>. Wheel odometry integrates <code>&int; r&middot;&omega; dt</code> blindly and claims the robot crossed the room when it barely moved.</p>
        </div>
        <div class="concept-item">
          <h3>3. Skid-Steer Scrub</h3>
          <p>A 4-wheel skid-steer robot has no steering knuckles—to turn, left and right tyres must drag sideways across the floor. That lateral drag torque (<em>scrub</em>) consumes torque and widens turning radius whenever <code>&mu;</code> drops.</p>
        </div>
        <div class="concept-item">
          <h3>4. Reading <code>&mu;</code> From Motor Current &amp; IMU</h3>
          <p>During wheelspin (<code>|&kappa;| &gt; 0.15</code>), true ground force equals <code>m &middot; |a<sub>x,imu</sub>|</code> while motor current <code>I</code> plateaus low because spinning tyres offer little resistance. Comparing <code>|a<sub>x,imu</sub>| / g</code> with motor current ratio yields live <code>/mu_estimate</code>!</p>
        </div>
      </div>

      ${renderStep(
        'Step 0.1 · Slip & Friction Identification Script',
        'Create <code>core/slip_physics.py</code> computing slip ratio <code>&kappa;</code>, traction-limited skid-steer drift, and motor-current + IMU friction estimation <code>&mu;<sub>est</sub></code>.',
        'Tell AI: "Implement slip_ratio(), estimate_mu_from_imu_current(), and step_skid_steer() in core/slip_physics.py using ONLY NumPy. Compare mu=0.72 carpet vs mu=0.25/0.12 ice-like turns."',
        'Uncompensated wheel odometry drifts &ge; 0.40 m on mu=0.25 (and &gt;1.2 m on mu=0.12 ice) while estimate_mu prints values within &plusmn;0.05 of floor truth.'
      )}

      ${renderCode('Part 0 · Pure-NumPy Coulomb Limit, Slip Ratio & Current/IMU μ ID', `import numpy as np

def slip_ratio(r, omega, vx, eps=0.15):
    v_w = r * omega
    return float(np.clip((v_w - vx) / max(abs(v_w), abs(vx), eps), -1.0, 1.0))

def estimate_mu(ax_imu, omega, vx, i_motor, i_noload=0.4, i_nom=3.2, r=0.08, g=9.81):
    kappa = slip_ratio(r, omega, vx)
    imu_mu = abs(ax_imu) / g
    cur_ratio = min(1.0, max(0.0, i_motor - i_noload) / i_nom)
    mu_hat = 0.7 * imu_mu + 0.3 * cur_ratio if abs(kappa) > 0.15 else max(imu_mu, cur_ratio)
    return float(np.clip(mu_hat, 0.08, 1.0)), kappa`)}

      ${renderCheckpoint('python3 core/slip_physics.py', 'Dry carpet drift &lt; 0.25 m; Gravel/Ice drift &ge; 0.40 m and <code>estimate_mu</code> matches simulated patch friction.')}
      ${renderQuestion('If motor current stays low while wheel encoders jump to 15 rad/s and IMU forward acceleration reads only 1.1 m/s², what did the tyres just hit?', 'Low-friction surface (μ ≈ 0.11–0.12 ice-like patch): tyres broke traction, so current stops climbing even at high spin.')}
      ${renderHardMode('Plot the full Pacejka-like force curve F(κ) from κ = 0 to 1.0 and verify peak grip occurs near κ ≈ 0.15 before sliding drops force.')}
    </section>

    <!-- PART 1 -->
    <section class="card" id="rv-part-1">
      <div class="section-head">
        <span class="part-num mono">Part 1</span>
        <h2>Python Simulator · Tyre Model &amp; Traction Checkerboard</h2>
      </div>
      <p class="lead">Build your deterministic 2D Traction Checkerboard world in pure Python (<strong>zero ROS imports</strong>). Model the tyre slip curve (<code>&kappa; &rarr; F(&kappa;)</code>) and plot <strong>wheel-odometry path vs ground-truth path</strong> live as the robot crosses ice, sand, tile, and carpet patches.</p>

      ${renderFigure(svgPart1PythonSim(), 'Illustration — Part 1 Python simulator plotting wheel-odometry path (green dashed) vs ground-truth trajectory (orange) across checkerboard patches.')}

      ${renderStep(
        'Step 1.1 · Tyre Model & Checkerboard WorldAdapter',
        'Implement <code>worlds/python_sim.py</code> with our Traction Checkerboard grid (ice <code>0.12</code>, sand <code>0.35</code>, tile <code>0.45</code>, carpet <code>0.72</code>), 2 obstacles, sample dock, 180-ray 2D LiDAR, IMU noise, and live dual-path Matplotlib/Pygame plot.',
        'Tell AI: "Write worlds/python_sim.py with WorldAdapter(reset, step, read_sensors). Compute traction force from a slip_ratio → F(κ) curve, emit exact contracts/topics.py dicts, and plot wheel_odom vs ground_truth live. Zero ROS imports."',
        'Live window shows wheel-odometry believing the robot curved smoothly while true robot slid straight across the ice patch with κ &gt; 0.5.'
      )}

      <div class="split-two">
        ${renderCapture('Part 1 live plot comparing wheel-odometry path vs true path across ice and sand checkerboard tiles.')}
        <div>
          ${renderCheckpoint('python3 -m worlds.python_sim --seed 7 --steps 300', 'Runs headless &gt;200 Hz, logs <code>logs/part1_checkerboard.csv</code>, and shows odom-vs-truth gap growing on ice/sand.')}
          ${renderQuestion('Why does Part 1 simulate noisy wheel encoders, IMU, and 2D LiDAR identically to Gazebo and hardware?', 'Keeping one WorldAdapter sensor contract lets every downstream estimator and RL brain swap worlds cleanly.')}
        </div>
      </div>
      ${renderHardMode('Add motor current proxy telemetry (I ∝ torque_delivered + coulomb_drag) to the Part 1 CSV log for Part 6 training.')}
    </section>

    <!-- PART 2 -->
    <section class="card" id="rv-part-2">
      <div class="section-head">
        <span class="part-num mono">Part 2</span>
        <h2>ROS 2 Humble Nodes · Dual Paths &amp; Floor Slip Heat-Marker</h2>
      </div>
      <p class="lead">Split the Python simulator cleanly into four <strong>ROS 2 Humble</strong> nodes under <code>worlds/ros2_nodes/</code>: <code>sim_node</code>, <code>odom_node</code>, <code>slip_detector</code>, and <code>controller</code>. Lock every topic in the contract and inspect live drift in <strong>RViz2</strong>.</p>

      ${renderFigure(svgPart2RvizMock(), 'Illustration — RViz2 displaying TWO Paths (/path_odom vs /path_truth) alongside color-coded floor slip heat-markers (/slip_markers).')}

      ${renderStep(
        'Step 2.1 · Launch the 4 Locked ROS 2 Nodes + RViz2 Config',
        'Wire <code>sim_node</code> (publishes <code>/wheel_ticks</code>, <code>/imu/data</code>, <code>/scan</code>, <code>/odom_truth</code>; subscribes <code>/cmd_vel</code>, <code>/inject_ice_patch</code>), <code>odom_node</code> (<code>/odom</code>, <code>/path_odom</code>), <code>slip_detector</code> (<code>/slip_estimate</code>, <code>/mu_estimate</code>, floor <code>MarkerArray</code> on <code>/slip_markers</code>), and <code>controller</code>.',
        'Tell AI: "Create 4 rclpy nodes (sim_node, odom_node, slip_detector, controller) in worlds/ros2_nodes/ matching contracts/topics.py. Publish two Path topics (/path_odom and /path_truth) and a floor heat-marker MarkerArray colored green→orange→red by |κ|."',
        'RViz2 displays two diverging paths across the ice tile while floor cubes glow bright orange-red wherever wheelspin spikes.'
      )}

      <div class="split-two">
        ${renderCapture('Part 2 RViz2 screenshot showing /path_odom vs /path_truth diverging and orange-red floor slip heat-markers.')}
        <div>
          ${renderCheckpoint('ros2 topic hz /cmd_vel /wheel_ticks /imu/data /scan /odom /slip_estimate /mu_estimate', 'All 7 locked topics run cleanly (50 Hz sim/odom, ≥15 Hz scan) with zero broken links in <code>view_frames</code>.')}
          ${renderQuestion('Why do we publish BOTH /path_odom and /path_truth inside RViz2 during Parts 2–4?', 'Seeing the robot’s noisy belief diverge visually from truth lets you catch subtle slip bugs before training AI.')}
        </div>
      </div>
      ${renderHardMode('Trigger <code>ros2 topic pub /estop std_msgs/msg/Bool "{data: true}"</code> mid-turn and verify <code>/cmd_vel</code> zeros in &lt;20 ms.')}
    </section>

    <!-- PART 3 -->
    <section class="card" id="rv-part-3">
      <div class="section-head">
        <span class="part-num mono">Part 3</span>
        <h2>Gazebo Fortress · DiffDrive, Per-Patch SDF μ &amp; Drift Table</h2>
      </div>
      <p class="lead">Move into rigid-body 3D simulation with <strong>Gazebo Fortress</strong> (<code>ign gazebo</code> + <code>ros-humble-ros-gz</code>). Spawn the Traction Checkerboard floor using per-patch <code>&lt;mu&gt;</code> and <code>&lt;mu2&gt;</code> collision tags, drive with <code>ignition-gazebo-diff-drive-system</code>, and measure drift on every patch.</p>

      ${renderFigure(svgPart3GazeboKnobs(), 'Illustration — Gazebo Fortress checkerboard SDF patches (μ/μ2) bridged via ros_gz_bridge with measured drift per surface.')}

      ${renderCode('Part 3 · Verified Gazebo Fortress Patch Friction & DiffDrive SDF Snippet', `<link name="ice_patch_link">
  <collision name="ice_collision">
    <geometry><box><size>2.0 2.0 0.02</size></box></geometry>
    <surface>
      <friction><ode><mu>0.12</mu><mu2>0.12</mu2><slip1>0.0</slip1><slip2>0.0</slip2></ode></friction>
    </surface>
  </collision>
</link>

<plugin filename="ignition-gazebo-diff-drive-system" name="ignition::gazebo::systems::DiffDrive">
  <left_joint>left_wheel_joint</left_joint>
  <right_joint>right_wheel_joint</right_joint>
  <wheel_separation>0.36</wheel_separation>
  <wheel_radius>0.08</wheel_radius>
  <topic>/cmd_vel</topic>
</plugin>`)}

      <h3>Part 3 Experiment Table · Same Commanded 3×3 m Path Across Each Patch</h3>
      <table class="data-table">
        <thead>
          <tr>
            <th>Checkerboard Patch</th>
            <th>Commanded Path</th>
            <th>Recorded Odom Drift</th>
            <th>Peak κ</th>
            <th>Observed Robot Behaviour</th>
          </tr>
        </thead>
        <tbody>${fortressPatchRows}</tbody>
      </table>

      <h3>Mandatory 4 Physics Breakages (Break Deliberately &amp; Record)</h3>
      <table class="data-table">
        <thead>
          <tr><th>SDF Knob</th><th>Broken Value</th><th>Failure Symptom</th><th>Safe Range</th></tr>
        </thead>
        <tbody>${gazeboRows}</tbody>
      </table>

      ${renderStep(
        'Step 3.1 · Run Fortress Checkerboard + Record Patch Drift Table',
        'Launch <code>ign gazebo</code> with the 4 checkerboard terrain patches, 10° slope, obstacles, and sample dock bridged via <code>ros_gz_bridge</code> (NOT classic <code>gazebo_ros_pkgs</code>). Drive the exact same square path on each patch and log real drift.',
        'Tell AI: "Write worlds/gazebo_fortress/checkerboard.sdf with per-patch <mu>/<mu2> surfaces, ignition-gazebo-diff-drive-system, IMU, and 2D gpu_lidar bridged via ros-humble-ros-gz to match contracts/topics.py."',
        'Gazebo Fortress &amp; RViz2 show matching live slip heat-markers while your experiment table fills with real drift differences (0.11 m carpet vs &gt;1.4 m ice).'
      )}

      <div class="split-two">
        ${renderCapture('Part 3 Gazebo Fortress checkerboard world + RViz2 dual paths side-by-side.')}
        <div>
          ${renderCheckpoint('ign gazebo -r worlds/gazebo_fortress/checkerboard.sdf && ros2 launch slip_gz bridge.launch.py', '<code>/imu/data</code> gravity z ≈ 9.81 m/s², 4 patch drifts recorded, and 4 physics breakages logged.')}
          ${renderQuestion('If your 4-wheel robot has free caster balls, why must caster <mu> and <mu2> be set to 0.01 instead of 1.0?', 'High caster friction drags sideways against the drive wheels and prevents clean turning.')}
        </div>
      </div>
      ${renderHardMode('Add anisotropic sand friction (<mu>0.35</mu>, <mu2>0.22</mu>) and verify tighter sideways scrub during high-speed turns.')}
    </section>

    <!-- PART 4 -->
    <section class="card" id="rv-part-4">
      <div class="section-head">
        <span class="part-num mono">Part 4</span>
        <h2>MuJoCo Contact Physics · condim=6 vs Gazebo Drift</h2>
      </div>
      <p class="lead">Build the same robot in DeepMind <strong>MuJoCo</strong> (<code>pip install mujoco</code>) using <code>condim="6"</code> wheel contacts with 3-term <code>friction="sliding torsional rolling"</code>. Run the identical Part 2/3 controller and compare <strong>Gazebo vs MuJoCo drift</strong> side-by-side.</p>

      ${renderFigure(svgPart4MujocoArch(), 'Illustration — MuJoCo condim=6 sliding/torsional/rolling wheel contact model and Gazebo vs MuJoCo drift comparison.')}

      <h3>Gazebo Fortress vs. MuJoCo — Contact &amp; Drift Comparison Table</h3>
      <table class="data-table">
        <thead>
          <tr>
            <th>Comparison Dimension</th>
            <th>Gazebo Fortress (SDF + ODE/DART)</th>
            <th>MuJoCo (MJCF + condim=6)</th>
          </tr>
        </thead>
        <tbody>${simCompareRows}</tbody>
      </table>

      ${renderStep(
        'Step 4.1 · MJCF Checkerboard Model & Cross-Simulator Drift Check',
        'Configure wheel and patch geoms in <code>worlds/mujoco_env/rover.xml</code> with <code>condim="6" friction="0.35 0.01 0.005"</code> (matching each tile), test in <code>mujoco.viewer</code> + <code>mujoco_ros2_control</code> (<code>humble</code> branch), and benchmark the same square path against Part 3.',
        'Tell AI: "Write worlds/mujoco_env/rover.xml with condim=6 wheels, checkerboard plane geoms, velocity actuators, and a Python benchmark script logging Gazebo vs MuJoCo drift across all 4 terrain μ values."',
        'Headless MuJoCo simulates at &gt;500× real-time and produces slightly smoother diagonal skid-steer corners than Fortress pyramid cones.'
      )}

      <div class="split-two">
        ${renderCapture('Part 4 MuJoCo viewer showing wheel contact forces on slippery checkerboard tiles.')}
        <div>
          ${renderCheckpoint('python3 -m mujoco.viewer --mjcf worlds/mujoco_env/rover.xml', 'Loads with zero XML warnings; headless benchmark hits &ge;1,000 steps/sec and populates Gazebo-vs-MuJoCo drift table.')}
          ${renderQuestion('Why does setting condim="3" instead of condim="6" make simulated rover wheels coast unrealistically on carpet?', 'condim="3" computes tangential sliding only and skips torsional spin and rolling resistance.')}
        </div>
      </div>
      ${renderHardMode('Expose a live Python <code>inject_ice_patch(x, y, radius, mu=0.12)</code> hook on the MuJoCo env ready for Part 8’s GUI button.')}
    </section>

    <!-- PART 5 -->
    <section class="card" id="rv-part-5">
      <div class="section-head">
        <span class="part-num mono">Part 5</span>
        <h2>Classical Baseline · EKF, Traction Limiter &amp; Weighted A*</h2>
      </div>
      <p class="lead">Before using neural networks, build an honest classical baseline: fuse <code>/odom</code> + <code>/imu/data</code> using <strong>ROS 2 <code>robot_localization</code> (<code>ekf_node</code>)</strong>, clamp acceleration using a traction-aware speed/accel limiter, and plan minimum-cost routes around ice/sand via <strong>Weighted A*</strong> + <code>MissionFSM</code>.</p>

      ${renderFigure(svgPart5EkfBaseline(), 'Illustration — robot_localization EKF fusing /odom + /imu/data into traction-limited Weighted A* + MissionFSM control.')}

      ${renderCode('Part 5 · Verified ROS 2 Humble robot_localization (ekf_node) Config', `ekf_filter_node:
  ros__parameters:
    frequency: 50.0
    two_d_mode: true
    odom_frame: odom
    base_link_frame: base_link
    world_frame: odom
    odometry0: /odom
    odometry0_config: [true, true, false, false, false, true,
                       true, false, false, false, false, true, false, false, false]
    imu0: /imu/data
    imu0_config: [false, false, false, true, true, true,
                  false, false, false, true, true, true, true, true, true]
    imu0_remove_gravitational_acceleration: true`)}

      ${renderStep(
        'Step 5.1 · EKF Fusion, Traction Limiter & Sample Retrieval FSM',
        'Install <code>ros-humble-robot-localization</code>, configure <code>config/ekf.yaml</code>, add <code>core/min_path_planner.py</code> (Weighted A* using cost <code>1/&mu;</code>) + <code>core/mission_fsm.py</code> (<code>PLAN_MIN_PATH → AVOID_AND_APPROACH → RETRIEVE_SAMPLE → RETURN_BASE</code>), and cap acceleration <code>|a<sub>cmd</sub>| &le; 0.85 &middot; &mu;<sub>est</sub> &middot; g</code>.',
        'Tell AI: "Configure robot_localization ekf_node fusing /odom and /imu/data, inflate wheel odometry covariance when |slip_estimate| > 0.2, and benchmark Weighted A* + traction-limited Pure Pursuit recording path error and max slip ratio."',
        'EKF lap position error drops &lt; 0.30 m across full mixed checkerboard laps while max slip ratio stays controlled—creating our clear benchmark for Parts 6–7 to beat.'
      )}

      <div class="split-two">
        ${renderCapture('Part 5 benchmark plot comparing raw wheel odom vs robot_localization EKF vs ground truth around checkerboard obstacles.')}
        <div>
          ${renderCheckpoint('ros2 launch slip_nav ekf_baseline.launch.py && python3 -m tests.bench_classical', 'Full-lap EKF position error &lt; 0.30 m vs ground truth; exports baseline path error &amp; max slip κ to <code>logs/baseline_metrics.json</code>.')}
          ${renderQuestion('Why does EKF keep working across ice patches even when wheel encoders report 2× the true velocity?', 'IMU yaw rate + linear acceleration mismatch alerts the filter to trust gyro/accel covariance over spinning wheel ticks.')}
        </div>
      </div>
      ${renderHardMode('Add curvature braking <code>v_max = sqrt(0.8 * mu_est * g / |curvature|)</code> before turns and compare corner overshoot.')}
    </section>

    <!-- PART 6 -->
    <section class="card" id="rv-part-6">
      <div class="section-head">
        <span class="part-num mono">Part 6</span>
        <h2>Neural Network · GRU / 1D-CNN Slip &amp; Terrain Classifier</h2>
      </div>
      <p class="lead">Collect labeled driving logs across all four checkerboard terrains and train a compact PyTorch <strong>GRU or 1D-CNN</strong> taking sliding windows of <code>(wheel speed, commanded speed, IMU accel/gyro, motor current proxy)</code> to predict <strong>slip (yes/no)</strong> and <strong>&mu; class</strong> (<code>ice / sand / tile / carpet</code>).</p>

      ${renderFigure(svgPart6SlipNnPipeline(), 'Illustration — 20-step sliding window → GRU / 1D-CNN → Slip (Yes/No) + Terrain μ Class + Terrain-Split Confusion Matrix.')}

      <div class="ruthless-box">
        <strong>CRITICAL ML RULE · Why Random Frame Splits Cheat:</strong><br/>
        At 50 Hz, frame <code>t</code> and frame <code>t + 20 ms</code> are 98% identical. If you randomly shuffle windows before splitting train/val/test, nearly identical adjacent windows leak into both training and testing—producing a fake <strong>99% validation score</strong> that collapses on any unseen floor! You <strong>MUST split strictly by TERRAIN PATCH / LAYOUT ID</strong> and verify zero overlap in code.
      </div>

      ${renderStep(
        'Step 6.1 · Dataset Collector, Strict Terrain Split & Confusion Matrix',
        'Run <code>scripts/collect_slip_dataset.py</code> across distinct checkerboard layouts, split <code>train / val / test</code> strictly by terrain/layout ID, train a PyTorch GRU or 1D-CNN outputting <code>slip_yes_no</code> + 4-class <code>μ</code> terrain label, and plot the confusion matrix.',
        'Tell AI: "Write core/slip_classifier.py with a PyTorch 1D-CNN / GRU on 20×8 windows (wheel_vel_L/R, cmd_v/w, imu_ax/ay/gz, current_proxy). Enforce strictly disjoint terrain-ID train/val/test splits, assert zero ID overlap, and save the confusion matrix."',
        'Held-out unseen terrain accuracy reaches &ge; 90% with clean diagonal confusion matrix; random-split test is explicitly rejected by pytest.'
      )}

      <div class="split-two">
        ${renderCapture('Part 6 confusion matrix + loss curve comparing honest terrain-split validation against cheating random-split curve.')}
        <div>
          ${renderCheckpoint('python3 -m core.slip_classifier --eval-checkpoint runs/slip_gru.pt', 'Prints held-out terrain-split accuracy &ge; 90%, saves confusion matrix PNG, and publishes live <code>/slip_estimate</code> + <code>/mu_estimate</code>.')}
          ${renderQuestion('Which two terrain pairs confuse the classifier most at very slow cruising speed, and why?', 'Polished tile (μ=0.45) and carpet (μ=0.72) share zero slip when acceleration stays tiny—grip differences only surface when braking or cornering!')}
        </div>
      </div>
      ${renderHardMode('Export <code>runs/slip_gru.onnx</code> and publish live <code>/slip_estimate</code> + <code>/mu_estimate</code> inside ROS 2 at 50 Hz.')}
    </section>

    <!-- PART 7 -->
    <section class="card" id="rv-part-7">
      <div class="section-head">
        <span class="part-num mono">Part 7</span>
        <h2>RL Agent "Gripmaster" · SB3 PPO / SAC Beating Baseline</h2>
      </div>
      <p class="lead">Train <strong>Gripmaster</strong> (Stable-Baselines3 <strong>PPO or SAC</strong>) using your Part 6 <code>/slip_estimate</code> and <code>/mu_estimate</code> right inside the observation vector. Use curriculum + Domain Randomization so Gripmaster navigates unseen checkerboard layouts with <strong>lower mean slip &amp; lower path error</strong> than Part 5.</p>

      ${renderFigure(svgPart7RlLoopAndCurves(), 'Illustration — Gripmaster closed RL loop feeding Part 6 slip/μ estimates into obs[32] and curriculum TensorBoard curves.')}

      <div class="split-two align-top">
        <div>
          <h3>Observation Space (32-D Normalized)</h3>
          <table class="data-table rl-space-table">
            <thead>
              <tr><th>Signal</th><th>Shape</th><th>Unit</th><th>Normalization</th></tr>
            </thead>
            <tbody>${obsRows}</tbody>
          </table>
        </div>
        <div>
          <h3>Action Space (2-D Continuous)</h3>
          <table class="data-table rl-space-table">
            <thead>
              <tr><th>Target</th><th>Shape</th><th>Unit</th><th>Bounds</th></tr>
            </thead>
            <tbody>${actRows}</tbody>
          </table>
          <div class="callout-info">
            <strong>3-Stage Curriculum:</strong><br/>
            <strong>Stage 1:</strong> Single <code>μ = 0.72</code> flat floor, 0 obstacles.<br/>
            <strong>Stage 2:</strong> Random <code>μ</code> checkerboard patches (<code>0.12–0.90</code>).<br/>
            <strong>Stage 3:</strong> Slopes (0–12°) + obstacles + IMU/encoder sensor noise.
          </div>
        </div>
      </div>

      <h3>Reward Function Weights &amp; Anti-Hacking Guard</h3>
      <table class="data-table">
        <thead>
          <tr><th>Term</th><th>Formula</th><th>Weight</th><th>Engineering Purpose</th></tr>
        </thead>
        <tbody>${rewardRows}</tbody>
      </table>

      <h3>Domain Randomization Schedule</h3>
      <table class="data-table">
        <thead>
          <tr><th>Parameter</th><th>Nominal</th><th>Randomized Range</th><th>Why It Matters</th></tr>
        </thead>
        <tbody>${drRows}</tbody>
      </table>

      <h3>Why Did Training Fail? — Troubleshooting Matrix</h3>
      <table class="data-table">
        <thead>
          <tr><th>Symptom</th><th>Root Cause</th><th>Verified Fix</th></tr>
        </thead>
        <tbody>${rlFailRows}</tbody>
      </table>

      ${renderStep(
        'Step 7.1 · Train Gripmaster Across Curriculum & Beat Part 5',
        'Train SB3 <code>PPO</code> (or compare <code>SAC</code>) across Stages 1→3 with <code>/slip_estimate</code> &amp; <code>/mu_estimate</code> in observations and friction/mass/gain/latency randomized. Benchmark 50 unseen courses head-to-head against Part 5.',
        'Tell AI: "Write worlds/mujoco_env/train_gripmaster.py using SB3 PPO + SubprocVecEnv(8), 32-D normalized obs including Part 6 κ_hat & μ_hat, reward = progress - slip_excess - energy - jerk + dock - collision, and auto-curriculum."',
        'Gripmaster achieves &ge; 90% waypoint/sample success on unseen layouts while cutting mean slip ratio and lap error clearly below Part 5.'
      )}

      <div class="split-two">
        ${renderCapture('Part 7 TensorBoard curves showing Gripmaster beating Part 5 baseline reward while dropping mean slip ratio κ.')}
        <div>
          ${renderCheckpoint('python3 -m worlds.mujoco_env.eval_gripmaster --baseline logs/baseline_metrics.json', 'Prints &ge;90% unseen terrain pass rate and lower mean slip κ &amp; lap error than Part 5.')}
          ${renderQuestion('Why does feeding Part 6’s /mu_estimate directly into Gripmaster’s observation beat blind domain randomization?', 'A policy that knows friction just dropped to 0.12 brakes immediately instead of wasting turns discovering ice the hard way.')}
        </div>
      </div>
      ${renderHardMode('Compare PPO vs SAC convergence speed on Stage 3 slopes + ice patches across 3 fixed seeds.')}
    </section>

    <!-- PART 8 -->
    <section class="card" id="rv-part-8">
      <div class="section-head">
        <span class="part-num mono">Part 8</span>
        <h2>Visualization &amp; Custom Dashboard · "Inject Ice Patch"</h2>
      </div>
      <p class="lead">Build your complete operator cockpit: saved <strong>RViz2</strong> config (dual paths + floor slip heat-marker), <strong>PlotJuggler</strong> layout (<code>ros-humble-plotjuggler-ros</code>), and a custom <strong>PySide6 Dashboard</strong> with live arena map, <code>&kappa;</code> &amp; <code>&mu;</code> gauges, odom-vs-truth error plot, E-stop, and an <strong>"Inject Ice Patch"</strong> button.</p>

      ${renderFigure(svgPart8PlotJugglerAndGui(), 'Illustration — PlotJuggler slip telemetry alongside custom PySide6 dashboard featuring arena map, live κ/μ gauges, error plot, and Inject Ice Patch button.')}

      <h3>PySide6 Dashboard Component Inventory (<code>ui/dashboard.py</code>)</h3>
      <table class="data-table">
        <thead>
          <tr><th>Widget / Control</th><th>Purpose</th><th>Connected ROS 2 Topic</th></tr>
        </thead>
        <tbody>
          <tr><td class="mono fw6">Checkerboard Arena Map</td><td>Draws terrain tiles, <code>/odom</code> vs <code>/odom_truth</code> trails, LiDAR scan &amp; injected ice</td><td><code>/odom</code>, <code>/odom_truth</code>, <code>/scan</code></td></tr>
          <tr><td class="mono fw6">Live Slip Gauge (κ)</td><td>Color bar + readout warning when <code>|κ| &gt; 0.15</code></td><td><code>/slip_estimate</code></td></tr>
          <tr><td class="mono fw6">Live Friction Gauge (μ)</td><td>Displays Part 6 class &amp; numeric grip estimate (0.10–1.0)</td><td><code>/mu_estimate</code></td></tr>
          <tr><td class="mono fw6">Odom-vs-Truth Error Plot</td><td>Scrolling <code>pyqtgraph</code> curve tracking <code>||p_odom - p_truth||</code></td><td><code>/odom</code> − <code>/odom_truth</code></td></tr>
          <tr><td class="mono fw6">"Inject Ice Patch" Button</td><td>Drops a surprise <code>μ = 0.12</code> patch 1.2 m ahead of the robot live!</td><td>Publishes <code>/inject_ice_patch</code> JSON</td></tr>
          <tr><td class="mono fw6">"E-STOP" + QTimer Watchdog</td><td>Latches zero wheel velocity &amp; flags stale topics &gt;250 ms</td><td><code>/estop = True</code></td></tr>
        </tbody>
      </table>

      ${renderStep(
        'Step 8.1 · Live Dashboard + Inject-Ice Stress Test',
        'Save <code>config/rviz_slip_hunter.rviz</code> and <code>config/plotjuggler.xml</code>, then build <code>ui/dashboard.py</code> with a worker <code>QThread</code> spinning <code>rclpy</code> so gauges never freeze. Click <strong>"Inject Ice Patch"</strong> mid-run and watch Part 6 + Gripmaster react live!',
        'Tell AI: "Build ui/dashboard.py in PySide6 + pyqtgraph on a worker QThread. Add arena map, live κ and μ gauges, odom-vs-truth error plot, E-STOP button, and an Inject Ice Patch button publishing /inject_ice_patch."',
        'Clicking "Inject Ice Patch" spawns a blue ice patch ahead of the rover; /mu_estimate drops to ~0.12, floor heat-markers flash red, and Gripmaster feathers throttle smoothly.'
      )}

      <div class="split-two">
        ${renderCapture('Part 8 screenshot showing PySide6 Dashboard (after clicking Inject Ice Patch) alongside PlotJuggler traces.')}
        <div>
          ${renderCheckpoint('ros2 run plotjuggler plotjuggler & python3 ui/dashboard.py', 'Live gauges update cleanly at 30+ Hz; Inject Ice Patch &amp; E-stop respond within 20 ms.')}
          ${renderQuestion('What happens to PlotJuggler and your PySide6 dashboard if sim_node stops publishing /odom_truth on physical hardware?', 'The QTimer watchdog flags /odom_truth absent gracefully while gauges switch cleanly to optical-flow or EKF internal error bounds.')}
        </div>
      </div>
      ${renderHardMode('Add a 1-click "Export Slip Report Snapshot" button that dumps the current error trace directly to CSV/PNG.')}
    </section>

    <!-- PART 9 -->
    <section class="card" id="rv-part-9">
      <div class="section-head">
        <span class="part-num mono">Part 9</span>
        <h2>Prototype Hardware · ESP32 micro-ROS, Optical Flow &amp; Dry Floors</h2>
      </div>
      <p class="lead">Deploy onto real hardware using an <strong>ESP32 + DC gear motors with encoders + motor driver + IMU</strong> (plus an <strong>optional optical-flow ground-truth sensor</strong> like <code>PAA5100JE</code> or <code>PMW3901</code> over VSPI) talking via <code>micro-ROS</code> to your laptop or Raspberry Pi (ROS 2 Humble).</p>

      ${renderFigure(svgPart9HardwareWiring(), 'Illustration — ESP32-S3 micro-ROS wiring with encoders, IMU, optional VSPI optical flow, 33kΩ/10kΩ ADC divider, E-stop, and dry floor tests.')}

      <h3>Three Prototype Hardware Tiers</h3>
      <table class="data-table">
        <thead>
          <tr><th>Tier</th><th>Compute</th><th>Sensors</th><th>Actuators &amp; Power</th><th>Best For</th></tr>
        </thead>
        <tbody>${tierRows}</tbody>
      </table>

      <h3>Bill of Materials (Specs Only — Verify Local Stock)</h3>
      <table class="data-table">
        <thead>
          <tr><th>Subsystem</th><th>Part Type</th><th>Key Spec</th><th>Bus / Interface</th></tr>
        </thead>
        <tbody>${bomRows}</tbody>
      </table>

      <div class="ruthless-box">
        <strong>MANDATORY HARDWARE &amp; FLOOR SAFETY RULES:</strong><br/>
        1. <strong>KEEP LIQUIDS AWAY FROM ELECTRONICS:</strong> NEVER pour water, soap, or oil near LiPo batteries, ESP32 pins, or motors! Test on <strong>dry polished tile, carpet, and a dry polyethylene/PTFE plastic sheet</strong> taped flat to simulate ice.<br/>
        2. <strong>33 k&Omega; / 10 k&Omega; ADC Divider + Common Star GND:</strong> Never put raw 12.6 V 3S LiPo on an ESP32 3.3 V pin; wire a physical <strong>15 A fuse + latching E-stop</strong> on battery V+.<br/>
        3. <strong>Wheels Off Ground First + 200 ms Watchdog:</strong> Test firmware first on bench blocks; auto-brake if host packets stall &gt;200 ms.
      </div>

      ${renderCode('Part 9 · micro-ROS ESP32 + Optional Optical Flow Measurement Protocol', `# Inside ESP-IDF project components/:
git clone -b humble \\
  https://github.com/micro-ROS/micro_ros_espidf_component.git \\
  components/micro_ros_espidf_component

# On Laptop / Raspberry Pi (ROS 2 Humble):
docker run -it --rm --net=host microros/micro-ros-agent:humble udp4 --port 8888 -v6

# Measure per surface (tile, carpet, dry plastic sheet):
python3 scripts/measure_real_slip.py --surface dry_plastic --csv logs/real_plastic.csv`)}

      <h3>Sim-vs-Real Gap Table (Fill With Your Measured Surfaces)</h3>
      <table class="data-table">
        <thead>
          <tr><th>Measured Metric</th><th>Nominal Sim</th><th>Measured Bench</th><th>Physical Cause</th><th>Calibration Fix (Part 10)</th></tr>
        </thead>
        <tbody>${gapRows}</tbody>
      </table>

      ${renderStep(
        'Step 9.1 · Measure Slip Ratio, Accel Limit & Effective μ Per Surface',
        'Drive identical controlled ramps across <strong>carpet, polished tile, and dry plastic sheet</strong>. Compare encoder speed against tape-measure / optional <code>PAA5100JE</code> optical-flow speed (remembering optical flow needs matte texture &amp; fixed height <code>h</code>!) to measure real slip ratio <code>&kappa;</code>, max accel before wheelspin, and effective <code>&mu;<sub>eff</sub></code>.',
        'Tell AI: "Write scripts/measure_real_slip.py to compute slip ratio κ, peak acceleration before wheelspin, effective μ, and step-lag from ROS 2 /wheel_ticks + /imu/data logs."',
        'Real effective μ on dry plastic (~0.19) and carpet (~0.70) fills your Sim-vs-Real gap table ready for Part 10 calibration.'
      )}

      <div class="split-two">
        ${renderCapture('Part 9 hardware rig on dry plastic sheet / tile test strip + PlotJuggler measured slip log.')}
        <div>
          ${renderCheckpoint('python3 scripts/measure_real_slip.py --csv logs/real_surfaces.csv', 'Prints measured <code>κ</code>, accel threshold, <code>μ_eff</code> per surface, and motor lag within ±10% repeatability.')}
          ${renderQuestion('Why does an optical-flow sensor like PAA5100JE struggle on a mirror-smooth blank floor, and how does it still fail cleanly?', 'Optical flow tracks surface micro-texture—give it textured matte tape markers beside the dry sheet or verify non-zero surface quality flags before trusting it as ground truth.')}
        </div>
      </div>
      ${renderHardMode('Add a VL53L0X ToF height check if your suspension compresses so optical-flow scale factor (Δpixels / h) stays calibrated.')}
    </section>

    <!-- PART 10 FINALE -->
    <section class="card" id="rv-part-10">
      <div class="section-head">
        <span class="part-num mono">Part 10 · FINALE</span>
        <h2>NVIDIA Isaac Sim 5.1 + Isaac Lab 2.3 (Parallel Gripmaster)</h2>
      </div>
      <p class="lead">Bring everything together in <strong>Isaac Sim 5.1</strong> and <strong>Isaac Lab 2.3</strong>. Import your robot, bind <code>UsdPhysics.MaterialAPI</code> static &amp; dynamic friction materials to every Traction Checkerboard patch, calibrate motor lag &amp; <code>&mu;</code> from Part 9, bridge to RViz2 via <code>isaacsim.ros2.bridge</code>, train <strong>Gripmaster</strong> across 2,048 parallel environments, test on <strong>unseen <code>&mu;</code> values</strong>, and cross-check back in MuJoCo.</p>

      ${renderFigure(svgPart10IsaacFinale(), 'Illustration — Isaac Sim 5.1 Traction Checkerboard (UsdPhysics.MaterialAPI) + 2048-env Isaac Lab Gripmaster + MuJoCo sim-to-sim check.')}

      <div class="callout-info">
        <strong>Verified Requirements &amp; Isolation:</strong><br/>
        • <strong>Hardware Minimums:</strong> Ubuntu 22.04/24.04 x86_64 · <strong>&ge;32 GB RAM</strong> · <strong>&ge;16 GB VRAM NVIDIA RTX GPU (RT Cores)</strong>.<br/>
        • <strong>Python Isolation:</strong> Isaac Sim 5.1 + Isaac Lab 2.3 use <strong>Python 3.11</strong> (6.x/3.x use 3.12); ROS 2 Humble uses <strong>Python 3.10</strong>. Keep shells strictly separate and connect exclusively via <code>isaacsim.ros2.bridge</code>.
      </div>

      ${renderCode('Part 10 · UsdPhysics.MaterialAPI Patch Binding + Isaac Lab Gripmaster Workflow', `# Bind static & dynamic friction per checkerboard tile in Isaac Sim 5.1 (Python 3.11):
from pxr import UsdPhysics, UsdShade
mat_prim = stage.DefinePrim("/World/Looks/IcePatchMat", "Material")
mat_api = UsdPhysics.MaterialAPI.Apply(mat_prim)
mat_api.GetStaticFrictionAttr().Set(0.19)   # calibrated from Part 9 dry plastic!
mat_api.GetDynamicFrictionAttr().Set(0.15)
UsdShade.MaterialBindingAPI.Apply(
    stage.GetPrimAtPath("/World/Checkerboard/IceTile")
).Bind(UsdShade.Material(mat_prim))

# Terminal A (Isaac Lab 2.3): Train 2048 parallel Gripmaster envs headless
./isaaclab.sh -p worlds/isaac_lab/train_gripmaster.py \\
  --task SlipHunter-v0 --num_envs 2048 --headless

# Evaluate on UNSEEN mu values (0.18, 0.55), export ONNX, and cross-check in MuJoCo:
./isaaclab.sh -p worlds/isaac_lab/eval_unseen_mu.py \\
  --checkpoint logs/gripmaster_best.pt --export-onnx runs/gripmaster.onnx
python3 -m worlds.mujoco_env.sim2sim_check --onnx runs/gripmaster.onnx --episodes 50`)}

      <h3>What Usually Breaks in Isaac Sim / Lab (And Exact Fixes)</h3>
      <table class="data-table">
        <thead><tr><th>Failure Symptom</th><th>Root Cause</th><th>Exact Fix</th></tr></thead>
        <tbody>${isaacFailRows}</tbody>
      </table>

      ${renderStep(
        'Step 10.1 · Calibrate USD Patches, Train Gripmaster & Cross-Check MuJoCo',
        'Apply Part 9’s measured friction &amp; motor lag to Isaac USD, verify live <code>isaacsim.ros2.bridge</code> telemetry in Humble RViz2, train 2048-env Gripmaster with friction DR <code>[0.10, 1.00]</code>, evaluate on <strong>unseen <code>&mu; = 0.18, 0.55</code> layouts</strong>, and run <code>sim2sim_check</code> in Part 4 MuJoCo.',
        'Tell AI: "Write worlds/isaac_lab/train_gripmaster.py preserving our exact 32-D obs and 2-D action space from Part 7 so runs/gripmaster.onnx replays directly inside MuJoCo and ROS 2 Humble."',
        'Gripmaster completes &ge;90% unseen terrain waypoint/sample goals in Isaac Sim, matches Part 9 bench curves within tolerance, AND beats Part 5 inside MuJoCo with zero retraining.'
      )}

      <div class="split-two">
        ${renderCapture('Part 10 Isaac Sim Traction Checkerboard + RTX LiDAR bridged live into ROS 2 Humble RViz2.')}
        ${renderCapture('Part 10 Isaac Lab 2048 parallel Gripmaster grid + unseen-μ & MuJoCo sim-to-sim evaluation terminal output.')}
      </div>

      ${renderCheckpoint('./isaaclab.sh -p worlds/isaac_lab/eval_unseen_mu.py && python3 -m worlds.mujoco_env.sim2sim_check --onnx runs/gripmaster.onnx', 'Unseen μ evaluation &ge; 90% goal reach, Isaac vs Part 9 within tolerance, and MuJoCo cross-check passes.')}
      ${renderQuestion('Why test Gripmaster on unseen μ values (0.18 and 0.55) instead of only the four training tiles?', 'Testing between training tiles proves the policy actually uses live /slip_estimate and /mu_estimate physics rather than memorizing discrete patch textures.')}
      ${renderHardMode('Drop a dynamic "Inject Ice Patch" zone live inside Isaac Sim while streaming /odom & /slip_markers to RViz2.')}
    </section>

    <!-- SLIP REPORT, EXPECTED OUTPUTS & RUBRIC -->
    <section class="card expected-card" id="rv-outputs-rubric">
      <div class="section-head">
        <span class="part-num mono">14</span>
        <h2>One-Page Portfolio "Slip Report", Pass Targets &amp; Rubric</h2>
      </div>
      <p class="lead"><strong>Unique Portfolio Deliverable — "Slip Report":</strong> Export one clean visual summary comparing odometry error and mean slip per terrain for <strong>Baseline (Raw Odom / Pursuit) vs. EKF (<code>robot_localization</code>) vs. RL (Gripmaster)</strong>. All numeric thresholds below are <strong>targets — tune proportionally for your robot chassis</strong>.</p>

      ${renderFigure(svgSlipReportChart(), 'Illustration — One-page Portfolio "Slip Report" chart comparing odometry error across Carpet, Tile, Sand, and Ice (Baseline vs EKF vs Gripmaster).')}

      <h3>Slip Report Summary Matrix (Baseline vs. EKF vs. RL "Gripmaster")</h3>
      <table class="data-table">
        <thead>
          <tr>
            <th>Terrain Surface</th>
            <th>Baseline Raw Odom Err</th>
            <th>Part 5 EKF Err (Target &lt;0.30 m)</th>
            <th>Part 7/10 Gripmaster RL Err</th>
            <th>Mean Slip κ Reduction</th>
          </tr>
        </thead>
        <tbody>${slipReportRows}</tbody>
      </table>

      <h3>Numeric Pass Targets (Targets — Tune for Your Robot)</h3>
      <div class="scoreboard-grid">
        <div class="score-tile">
          <div class="score-val">&ge; 90%</div>
          <div class="score-lbl">Target: Waypoints / sample goals reached on unseen terrains</div>
        </div>
        <div class="score-tile">
          <div class="score-val">&lt; 0.30 m</div>
          <div class="score-lbl">Target: Final position error vs truth after full lap with EKF</div>
        </div>
        <div class="score-tile">
          <div class="score-val">&ge; 90%</div>
          <div class="score-lbl">Target: GRU/1D-CNN slip &amp; terrain accuracy (terrain-split)</div>
        </div>
        <div class="score-tile">
          <div class="score-val">Beats Part 5</div>
          <div class="score-lbl">Target: Gripmaster lowers mean slip κ &amp; lap error vs baseline</div>
        </div>
        <div class="score-tile">
          <div class="score-val">&plusmn;10% ID</div>
          <div class="score-lbl">Target: Isaac Sim matches Part 9 prototype bench tolerance</div>
        </div>
        <div class="score-tile">
          <div class="score-val">50 Hz / &lt;20 ms</div>
          <div class="score-lbl">Target: PySide6 "Inject Ice Patch" + E-stop response</div>
        </div>
      </div>

      ${renderCode('Sample Verified Evaluation & Slip Report Output', `$ python3 -m worlds.mujoco_env.sim2sim_check --onnx runs/gripmaster.onnx --episodes 50
[EVAL] Policy: runs/gripmaster.onnx (Isaac Lab 2.3, 2048 envs, unseen mu=[0.18, 0.55])
[EVAL] Unseen Waypoints/Sample : 47 / 50 (94.0%)   [TARGET >= 90%]
[EVAL] Full-Lap EKF Error      : 0.21 m            [TARGET < 0.30 m]
[EVAL] Mean Slip Ratio (kappa) : 0.11 vs 0.28 Part 5 baseline (-60.7% slip!)
[EVAL] Classifier Held-Out Acc : 92.8% (terrain-split) [TARGET >= 90%]
[EVAL] Slip Report Exported    : reports/slip_report_one_pager.pdf`)}

      <h3>Portfolio Deliverables Checklist</h3>
      <ul class="deliv-list">
        <li><strong>One-Page "Slip Report" (PDF/PNG):</strong> Comparative bar/trajectory chart showing Baseline vs. EKF vs. Gripmaster odometry error &amp; mean slip across Carpet, Tile, Sand, and Ice.</li>
        <li><strong>Clean Git Repository:</strong> Locked contracts (<code>/cmd_vel</code>, <code>/wheel_ticks</code>, <code>/imu/data</code>, <code>/scan</code>, <code>/odom</code>, <code>/slip_estimate</code>, <code>/mu_estimate</code>), zero-sim-import <code>core/</code>, terrain-split test suite, and all 5 worlds.</li>
        <li><strong>Mission &amp; UI Recordings (MP4/GIF):</strong> RViz2 dual Paths + floor slip heat-marker, Gazebo Fortress patch drift comparison, PySide6 <strong>"Inject Ice Patch"</strong> reaction, and Isaac Lab parallel Gripmaster finale.</li>
        <li><strong>Hardware / Dry-Surface Proof:</strong> Photo of ESP32 micro-ROS rig (plus optional optical flow) on tile/carpet/dry plastic sheet + calibrated Sim-vs-Real gap table.</li>
        <li><strong>AI Engineering Audit:</strong> Complete <code>PROMPTS.md</code> with real terminal test logs + confusion matrix proving zero random-split leakage.</li>
      </ul>

      <h3>Grading Rubric (${totalPoints} Points Total)</h3>
      <table class="data-table">
        <thead>
          <tr><th>Section</th><th>Evidence Required</th><th class="num">Pts</th></tr>
        </thead>
        <tbody>
          ${rubricRows}
          <tr class="total-row">
            <td colspan="2" class="fw6">Total Score</td>
            <td class="mono num fw6">${totalPoints}</td>
          </tr>
        </tbody>
      </table>
    </section>

    <!-- FREE RESOURCES, CHALLENGES & INSTRUCTOR NOTES -->
    <section class="card resources-card" id="rv-resources-notes">
      <div class="section-head">
        <span class="part-num mono">15</span>
        <h2>Free Resources, Optional Challenges &amp; Instructor Notes</h2>
      </div>

      <h3>Verified Official Documentation &amp; Tools</h3>
      <ul class="res-list">
        ${resourceItems}
      </ul>

      <h3>Optional Advanced Challenges</h3>
      <ol class="adv-list">
        ${ROVER_CHALLENGES.map((c) => `<li>${esc(c)}</li>`).join('')}
      </ol>
    </section>

    <section class="card instructor-card">
      <h3>Notes for the Instructor</h3>
      <ul class="notes-list">
        ${ROVER_INSTRUCTOR_NOTES.map((n) => `<li>${esc(n)}</li>`).join('')}
      </ul>
    </section>
  </div>
  `;
}

export function buildRoverIsaacStandaloneHtml(): string {
  const css = buildTaskSheetCss({
    topLeft: 'PROJECT 1 · MOBILE ROBOT: SLIP HUNTER',
    topRight: 'ROS 2 HUMBLE · FORTRESS · MUJOCO · GRIPMASTER · ISAAC LAB',
    footerLabel: 'Slip Hunter — Mobile Robot Project 1',
  });
  const body = buildRoverIsaacBodyHtml({ interactiveReactCheckboxes: false });

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Project 1 – Mobile Robot: Slip Hunter</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Sora:wght@600;700;800&display=swap" rel="stylesheet" />
  <style>${css}</style>
</head>
<body class="standalone-sheet">
  <div class="standalone-bar no-print">
    <div class="standalone-bar-inner">
      <div class="standalone-brand">
        <span class="node-dot" aria-hidden="true"></span>
        <span>Project 1 · Mobile Robot: Slip Hunter</span>
      </div>
      <button type="button" class="standalone-print-btn" onclick="window.print()">Print / Save PDF</button>
    </div>
  </div>
  ${body}
  <div class="screen-footer no-print">Slip Hunter — Mobile Robot Project 1 · A4 Print-Ready Student Sheet</div>
  <script>
    const STORAGE_KEY = 'mobile_rover_isaac_checklist_v1';
    function toggleChecklist() {
      const inputs = document.querySelectorAll('.chk-row input[type="checkbox"]');
      const state = {};
      let done = 0;
      inputs.forEach((el) => {
        state[el.id] = el.checked;
        if (el.checked) done++;
      });
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      const counter = document.getElementById('checklist-counter');
      if (counter) counter.textContent = done + ' / ' + inputs.length + ' done';
    }
    (function restore() {
      try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
        const inputs = document.querySelectorAll('.chk-row input[type="checkbox"]');
        let done = 0;
        inputs.forEach((el) => {
          if (saved[el.id]) {
            el.checked = true;
            done++;
          }
        });
        const counter = document.getElementById('checklist-counter');
        if (counter) counter.textContent = done + ' / ' + inputs.length + ' done';
      } catch (e) {}
    })();
  </script>
</body>
</html>`;
}
