import {
  ARM_BOM_PARTS,
  ARM_DOMAIN_RAND,
  ARM_HARDWARE_TIERS,
  ARM_RL_FAILURES,
  ARM_RL_OBS_ACTION,
  ARM_RL_REWARD_TERMS,
  ARM_SIM_COMPARE,
  ARM_SIM_REAL_GAPS,
  CELL_STATION_SPECS,
  FORTRESS_ARM_BREAKAGES,
  FORTRESS_ARM_EXPERIMENTS,
  ISAAC_ARM_BREAKAGES,
  LAYOUT_BENCHMARK_TABLE,
  MAINTENANCE_PLAN_MATRIX,
  WEAR_AI_PLAYBOOK,
  WEAR_WATCHER_CHECKLIST_ITEMS,
  WEAR_WATCHER_CONTRACTS,
  WEAR_WATCHER_PROPERTY_METADATA,
  WEAR_WATCHER_RESOURCES,
  WEAR_WATCHER_RUBRIC,
} from '../data/wearWatcherContent';
import {
  svgCellLayoutAndReachMap,
  svgMaintenancePlanChart,
  svgPart0FrictionWearChain,
  svgPart10IsaacCellScene,
  svgPart1PythonWearSim,
  svgPart2RvizCellMock,
  svgPart3GazeboArm,
  svgPart4MujocoArm,
  svgPart5JerkAndLayoutOpt,
  svgPart6RulNetwork,
  svgPart7GentleHandsRl,
  svgPart8WearDashboard,
  svgPart9ServoEndurance,
  svgWearDataFlow,
  svgWearHeaderMotif,
  svgWearMindMap,
  svgWearStaircase,
} from '../data/wearWatcherSvgs';
import { buildTaskSheetCss } from './sheetCss';

function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderFigure(svg: string, caption: string): string {
  return `
    <figure class="svg-figure">
      ${svg}
      <figcaption>${esc(caption)}</figcaption>
    </figure>
  `;
}

function renderStep(title: string, whatToDo: string, promptTip: string, expected: string): string {
  return `
    <div class="ticket-box">
      <span class="ticket-label">${esc(title)}</span>
      <p><strong>What to do:</strong> ${whatToDo}</p>
      <p><strong>What to tell your AI:</strong> ${esc(promptTip)}</p>
      <p><strong>What you should see:</strong> ${expected}</p>
    </div>
  `;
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

function renderCheckpoint(command: string, outcome: string): string {
  return `
    <div class="success-box">
      <p class="done-copy"><strong>Checkpoint &middot; Run &amp; Verify:</strong> <code>${esc(command)}</code> &rarr; ${outcome}</p>
    </div>
  `;
}

function renderQuestion(q: string, hint: string): string {
  return `
    <div class="callout-question">
      <span class="q-icon" aria-hidden="true">&#129300;</span>
      <div>
        <strong>Think Before Coding:</strong> ${esc(q)}
        <p class="micro-note"><em>Check yourself:</em> ${esc(hint)}</p>
      </div>
    </div>
  `;
}

function renderHardMode(text: string): string {
  return `
    <div class="callout-info">
      <strong>Hard Mode:</strong> ${esc(text)}
    </div>
  `;
}

function renderCapture(label: string): string {
  return `
    <div class="capture-slot">
      <span class="cam-glyph" aria-hidden="true">&#128247;</span>
      <strong>Put your own screenshot here</strong>
      <span>${esc(label)}</span>
    </div>
  `;
}

export function buildWearWatcherBodyHtml(options?: {
  interactiveReactCheckboxes?: boolean;
}): string {
  const interactive = options?.interactiveReactCheckboxes ?? false;

  const propRows = WEAR_WATCHER_PROPERTY_METADATA.map((item) => {
    if (item.type === 'tags') {
      const tags = item.value.map((t) => `<span class="tag-pill">${esc(t)}</span>`).join(' ');
      return `<tr><th>${esc(item.key)}</th><td>${tags}</td></tr>`;
    }
    if (item.type === 'priority') {
      return `<tr><th>${esc(item.key)}</th><td><span class="prop-priority">${esc(item.value)}</span></td></tr>`;
    }
    return `<tr><th>${esc(item.key)}</th><td>${esc(item.value)}</td></tr>`;
  }).join('\n');

  const checklistHtml = WEAR_WATCHER_CHECKLIST_ITEMS.map((item) => {
    const attrs = interactive
      ? `type="checkbox" id="${esc(item.id)}" data-checklist-id="${esc(item.id)}"`
      : `type="checkbox" id="${esc(item.id)}" onclick="toggleChecklist()"`;
    return `
      <label class="chk-row">
        <input ${attrs} />
        <span class="chk-box" aria-hidden="true"></span>
        <span class="chk-text">${esc(item.label)}</span>
        <span class="chk-ref">${esc(item.partRef)}</span>
      </label>
    `;
  }).join('\n');

  const stationRows = CELL_STATION_SPECS.map(
    (s) => `
      <tr>
        <td class="fw6">${esc(s.stationId)}</td>
        <td class="mono">${esc(s.defaultPosM)}</td>
        <td class="mono">${esc(s.optimizedRangeM)}</td>
        <td>${esc(s.roleInCycle)}</td>
        <td>${esc(s.layoutTradeoff)}</td>
      </tr>
    `
  ).join('\n');

  const contractRows = WEAR_WATCHER_CONTRACTS.map(
    (c) => `
      <tr>
        <td class="mono fw6">${esc(c.topic)}</td>
        <td>${esc(c.direction)}</td>
        <td class="mono">${esc(c.fields)}</td>
        <td class="mono">${esc(c.ros2Type)}</td>
        <td class="mono">${esc(c.frameAndRate)}</td>
      </tr>
    `
  ).join('\n');

  const aiPlaybookRows = WEAR_AI_PLAYBOOK.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.problem)}</td>
        <td>${esc(r.aiOrAlgoSolution)}</td>
        <td>${esc(r.whenToUse)}</td>
        <td>${esc(r.commonPitfallAndFix)}</td>
      </tr>
    `
  ).join('\n');

  const fortressRows = FORTRESS_ARM_EXPERIMENTS.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.condition)}</td>
        <td class="mono">${esc(r.frictionScale)}</td>
        <td class="mono">${esc(r.backlashRad)}</td>
        <td class="mono">${esc(r.peakTorqueNm)}</td>
        <td class="mono">${esc(r.tipDriftMm)}</td>
        <td>${esc(r.observedOutcome)}</td>
      </tr>
    `
  ).join('\n');

  const fortressBreakRows = FORTRESS_ARM_BREAKAGES.map(
    (b) => `
      <tr>
        <td class="fw6">${esc(b.symptom)}</td>
        <td>${esc(b.cause)}</td>
        <td>${esc(b.fix)}</td>
      </tr>
    `
  ).join('\n');

  const simCompareRows = ARM_SIM_COMPARE.map(
    (s) => `
      <tr>
        <td class="fw6">${esc(s.dimension)}</td>
        <td>${esc(s.gazeboFortress)}</td>
        <td>${esc(s.mujoco)}</td>
      </tr>
    `
  ).join('\n');

  const layoutBenchRows = LAYOUT_BENCHMARK_TABLE.map(
    (l) => `
      <tr>
        <td class="fw6">${esc(l.setupName)}</td>
        <td class="mono">${esc(l.cycleTimeS)}</td>
        <td class="mono">${esc(l.peakTorqueNm)}</td>
        <td class="mono">${esc(l.energyPerCycleJ)}</td>
        <td class="mono">${esc(l.driftAt15kMm)}</td>
        <td>${esc(l.notes)}</td>
      </tr>
    `
  ).join('\n');

  const rlSpaceRows = ARM_RL_OBS_ACTION.map(
    (s) => `
      <tr>
        <td class="fw6">${esc(s.signal)}</td>
        <td class="mono">${esc(s.shape)}</td>
        <td class="mono">${esc(s.unit)}</td>
        <td>${esc(s.role)}</td>
      </tr>
    `
  ).join('\n');

  const rewardRows = ARM_RL_REWARD_TERMS.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.term)}</td>
        <td class="mono">${esc(r.formula)}</td>
        <td class="mono">${esc(r.weight)}</td>
        <td>${esc(r.purpose)}</td>
      </tr>
    `
  ).join('\n');

  const drRows = ARM_DOMAIN_RAND.map(
    (d) => `
      <tr>
        <td class="fw6">${esc(d.parameter)}</td>
        <td class="mono">${esc(d.nominal)}</td>
        <td class="mono">${esc(d.randomizedRange)}</td>
        <td>${esc(d.whyItMatters)}</td>
      </tr>
    `
  ).join('\n');

  const rlFailRows = ARM_RL_FAILURES.map(
    (f) => `
      <tr>
        <td class="fw6">${esc(f.symptom)}</td>
        <td>${esc(f.cause)}</td>
        <td>${esc(f.fix)}</td>
      </tr>
    `
  ).join('\n');

  const hardwareTierRows = ARM_HARDWARE_TIERS.map(
    (t) => `
      <tr>
        <td class="fw6">${esc(t.stage)}</td>
        <td>${esc(t.controllerRig)}</td>
        <td>${esc(t.sensorsIncluded)}</td>
        <td>${esc(t.safetyAndContainment)}</td>
        <td>${esc(t.endurancePurpose)}</td>
      </tr>
    `
  ).join('\n');

  const bomRows = ARM_BOM_PARTS.map(
    (b) => `
      <tr>
        <td class="fw6">${esc(b.subsystem)}</td>
        <td>${esc(b.partSpec)}</td>
        <td>${esc(b.keyRequirement)}</td>
        <td class="mono">${esc(b.busOrRole)}</td>
      </tr>
    `
  ).join('\n');

  const gapRows = ARM_SIM_REAL_GAPS.map(
    (g) => `
      <tr>
        <td class="fw6">${esc(g.metric)}</td>
        <td class="mono">${esc(g.simPrediction)}</td>
        <td class="mono">${esc(g.benchMeasurement)}</td>
        <td>${esc(g.physicalCause)}</td>
        <td>${esc(g.calibrationFix)}</td>
      </tr>
    `
  ).join('\n');

  const isaacBreakRows = ISAAC_ARM_BREAKAGES.map(
    (f) => `
      <tr>
        <td class="fw6">${esc(f.symptom)}</td>
        <td>${esc(f.cause)}</td>
        <td>${esc(f.fix)}</td>
      </tr>
    `
  ).join('\n');

  const maintenanceRows = MAINTENANCE_PLAN_MATRIX.map(
    (m) => `
      <tr>
        <td class="fw6">${esc(m.joint)}</td>
        <td class="mono">${esc(m.peakTorqueBaseVsRl)}</td>
        <td class="mono">${esc(m.serviceCycleBaseline)}</td>
        <td class="mono fw6">${esc(m.serviceCycleRl)}</td>
        <td class="mono fw6">${esc(m.lifeExtension)}</td>
        <td>${esc(m.primaryWearDriver)}</td>
      </tr>
    `
  ).join('\n');

  const rubricRows = WEAR_WATCHER_RUBRIC.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.criterion)}</td>
        <td>${esc(r.details)}</td>
        <td class="num mono fw6">${r.points}</td>
      </tr>
    `
  ).join('\n');

  const resourceLinks = WEAR_WATCHER_RESOURCES.map(
    (r) => `
      <li>
        <a href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(r.title)}</a>
        <span class="res-desc"> &mdash; ${esc(r.description)}</span>
      </li>
    `
  ).join('\n');

  return `
  <div class="sheet-doc">
    <!-- COVER -->
    <header class="card header-card blueprint-header" id="ww-overview">
      <span class="screw tl" aria-hidden="true"></span>
      <span class="screw tr" aria-hidden="true"></span>
      <span class="screw bl" aria-hidden="true"></span>
      <span class="screw br" aria-hidden="true"></span>

      <div class="header-top">
        <div class="header-copy">
          <div class="kicker-line">
            <span class="node-dot" aria-hidden="true"></span>
            <span class="mono">PROJECT 3 OF 4 &middot; INDUSTRIAL ARM (ROVER &amp; DRONE DONE &rarr; ARM &rarr; HUMANOID)</span>
          </div>
          <h1>Wear Watcher &mdash; Build an Industrial Arm Cell That Optimizes Layout &amp; Saves Its Own Gears</h1>
          <p class="subtitle">Theme: <strong>Lifecycle &amp; Optimisation.</strong> An industrial arm repeating one motion thousands of times slowly ruins its own joints: friction climbs, backlash grows, and accuracy drifts. Optimize where the machines sit around a <strong>UR5e + Robotiq 2F-85</strong>, predict Remaining Useful Life (RUL), train <strong>Gentle Hands RL</strong>, verify on a 4-DoF endurance bench, and finish in <strong>Isaac Sim + Isaac Lab</strong>.</p>
        </div>
        <div class="header-svg-wrap">
          ${svgWearHeaderMotif()}
        </div>
      </div>

      <table class="prop-table" aria-label="Project metadata">
        <tbody>
          ${propRows}
        </tbody>
      </table>
    </header>

    <!-- THE BIG PICTURE -->
    <section class="card mindmap-card" id="ww-big-picture">
      <span class="screw tl" aria-hidden="true"></span>
      <span class="screw tr" aria-hidden="true"></span>
      <div class="section-head">
        <span class="part-num mono">00</span>
        <h2>The Big Picture &middot; Movable Robot Cell &amp; Locked Contracts</h2>
      </div>
      <p class="lead">Your <strong>UR5e 6-DoF arm + Robotiq 2F-85</strong> keeps the <strong>exact same sensor suite in every world</strong>: 6 joint encoders, 6 joint torque/current telemetry channels, and gripper finger contact state. Unlike static pick-and-place tutorials, the five stations in this cell (<strong>Conveyor, Pick Bin, Inspection, Place A, Place B</strong>) are movable variables—you optimize both the cell layout and the arm's speed schedule to keep production high <em>and</em> gears healthy while avoiding fixture stanchions.</p>

      ${renderFigure(svgWearMindMap(), 'Illustration — Whole-project mind map uniting tribology physics, 10k-cycle Python sim, ROS 2 Humble, Gazebo ur_simulation_gz, MuJoCo ur5e, S-curve + Layout Optimizer, RUL net, RL Gentle Hands, 4-DoF endurance bench, and Isaac Sim + Lab.')}
      ${renderFigure(svgCellLayoutAndReachMap(), 'Illustration — Top-down movable Robot Cell map (Conveyor, Pick Bin, Inspection, Place A/B + stanchion obstacles) alongside the UR5e manipulability/J2-torque annulus heatmap.')}
      ${renderFigure(svgWearDataFlow(), 'Illustration — Closed-loop architecture connecting arm_driver/hardware, wear_monitor + RUL Net, task_planner/RL, Safety Guard (/estop), RViz2, and PySide6 Drag Cockpit.')}
      ${renderFigure(svgWearStaircase(), 'Illustration — Progression staircase from Tribology & Kinematics (Part 0) to Isaac Sim + Isaac Lab (Part 10 Finale).')}

      <h3>Movable Robot Cell Stations &amp; Layout Tradeoffs</h3>
      <table class="data-table">
        <thead>
          <tr>
            <th>Station</th>
            <th>Default Pos (m)</th>
            <th>Sweet-Spot Range</th>
            <th>Role in Pick-Inspect-Place Cycle</th>
            <th>Wear &amp; Path Tradeoff</th>
          </tr>
        </thead>
        <tbody>
          ${stationRows}
        </tbody>
      </table>

      <h3>Locked Cross-World ROS 2 Contract (Never Break Downstream Interfaces)</h3>
      <table class="data-table contracts-table">
        <thead>
          <tr>
            <th>Topic</th>
            <th>Publisher &rarr; Subscriber</th>
            <th>Payload Fields</th>
            <th>ROS 2 Type</th>
            <th>Frame &amp; Rate</th>
          </tr>
        </thead>
        <tbody>
          ${contractRows}
        </tbody>
      </table>
    </section>

    <!-- HOW TO USE AI -->
    <section class="card" id="ww-ai-guide">
      <div class="section-head">
        <span class="part-num mono">01</span>
        <h2>How to Use AI Like an Engineer (Contract-First &amp; Playbook)</h2>
      </div>
      <div class="callout-info">
        <strong>Rule of Manipulation Lifecycle:</strong> Never ask an AI to "write a robot arm cell." Joint ordering bugs (<code>shoulder_pan..wrist_3</code>), random sliding-window RUL leakage, or missing obstacle clearance crash hardware fast. Lock <code>contracts/topics.py</code> first, keep wear math pure NumPy in <code>core/</code>, and record every verified check in <code>PROMPTS.md</code>.
      </div>
      ${renderCode('Locked Repository Layout & PROMPTS.md Discipline', `wear_watcher/
├── contracts/topics.py        # Locked: /joint_states, /joint_commands, /joint_torque, /wear_state, /cell_layout, /estop
├── core/tribology.py          # Pure NumPy Stribeck friction, Archard wear, Miner's rule & FK/IK (ZERO ROS)
├── core/cell_optimizer.py     # S-curve jerk limiter, obstacle clearance & station layout optimizer
├── core/safety_guard.py       # Hard torque/current/thermal limit & /estop override
├── worlds/                    # python_sim.py | ros2_nodes/ | fortress_ur5e/ | mujoco_env/ | isaac_lab/
├── models/                    # rul_predictor.pt & gentle_hands.onnx
└── PROMPTS.md                 # Every prompt + terminal drift/RUL/sim2sim proof`)}

      <h3>Any AI Problem &amp; Solution Playbook (Cell Layout, Wear &amp; Min-Torque Planning)</h3>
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
          ${aiPlaybookRows}
        </tbody>
      </table>
    </section>

    <!-- FINISH CHECKLIST -->
    <section class="card checklist-card" id="ww-checklist">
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
    <section class="card" id="ww-part-0">
      <div class="section-head">
        <span class="part-num mono">Part 0</span>
        <h2>Tribology, Backlash &amp; Kinematics Primer &middot; Why Layout Kills Gears</h2>
      </div>
      <p class="lead"><strong>Plain-English Physics:</strong> Every time a gear tooth slides against its partner under load, microscopic metal wears away. Put a heavy tray far from the robot base and every pick multiplies shoulder torque, motor heat (<code>I&sup2;R</code>), and gear fatigue. Here are the eight core mechanisms you will model and control.</p>

      ${renderFigure(svgPart0FrictionWearChain(), 'Illustration — Part 0 Stribeck + Coulomb + viscous friction curve, Archard wear / Miner damage growth across cycles, and why reach distance r scales J2 shoulder torque.')}

      <div class="concept-grid">
        <div class="concept-item">
          <h3>1. Coulomb + Viscous + Stribeck Friction</h3>
          <p><code>&tau;<sub>f</sub> = sgn(q&dot;)&middot;(&tau;<sub>c</sub> + (&tau;<sub>s</sub>&minus;&tau;<sub>c</sub>)e<sup>&minus;(q&dot;/v<sub>s</sub>)&sup2;</sup>) + b&middot;q&dot;</code>. <em>Analogy:</em> Pushing a heavy sofa starts sticky (Stribeck breakaway), slides steadily (Coulomb), and resists faster if dragged through thick oil (viscous).</p>
        </div>
        <div class="concept-item">
          <h3>2. Gear Backlash</h3>
          <p>Lost rotation deadzone <code>&delta;<sub>b</sub></code> when a gear reverses direction. <em>Analogy:</em> Wiggling an old bicycle pedal slightly before the chain actually catches—your motor turns 0.3&deg; but the tool tip sits still.</p>
        </div>
        <div class="concept-item">
          <h3>3. Archard Gear Wear</h3>
          <p><code>Wear &prop; k<sub>w</sub> &middot; |&tau;| &middot; |&Delta;q|</code>. <em>Analogy:</em> Rubbing sandpaper lightly lasts forever; pressing hard while sanding across the whole table burns out the grit in seconds.</p>
        </div>
        <div class="concept-item">
          <h3>4. Motor I&sup2;R Heating</h3>
          <p>Copper coil heat rises with <strong>current squared</strong> (<code>P<sub>heat</sub> = I&sup2;R</code>) while torque <code>&tau; = k<sub>t</sub>&middot;I</code>. <em>Analogy:</em> Double the payload torque and motor waste heat jumps <strong>4&times;</strong>, thinning grease inside J2.</p>
        </div>
        <div class="concept-item">
          <h3>5. Cycle Counting &amp; Miner's Rule</h3>
          <p>Damage adds up linearly as <code>D = &Sigma;(w<sub>k</sub> / W<sub>limit</sub>)</code>; when <code>D &ge; 1.0</code>, service is due. <em>Analogy:</em> A punch-card with 10,000 gentle ticks vs. 2,000 heavy hammer strikes—both fill the same fatigue bucket.</p>
        </div>
        <div class="concept-item">
          <h3>6. Jerk &amp; Smooth Motion</h3>
          <p>Jerk is the rate of change of acceleration (<code>j = d&sup3;q/dt&sup3;</code>). <em>Analogy:</em> Slamming a car brake throws passengers forward; easing onto the pedal (bounded jerk) avoids slamming gear teeth together.</p>
        </div>
        <div class="concept-item">
          <h3>7. Manipulability &amp; Reach</h3>
          <p><code>w = &radic;det(J&middot;J<sup>T</sup>)</code> measures how freely the wrist can move in every direction. <em>Analogy:</em> Holding a wrench with your elbow locked straight gives zero leverage sideways; bend your arm midway (<code>r &approx; 0.48 m</code>) for peak agility.</p>
        </div>
        <div class="concept-item">
          <h3>8. Why Cell Layout Changes Torque</h3>
          <p><code>&tau; = J<sup>T</sup>F + Mq&ddot; + C + g(q)</code>. <em>Analogy:</em> Holding a milk carton close to your chest feels effortless; holding it at arm's length burns your shoulder in ten seconds.</p>
        </div>
      </div>

      ${renderStep(
        'Step 0.1 · Build Pure-NumPy Tribology & Torque Primitives',
        'Create <code>core/tribology.py</code> (zero ROS imports) computing Stribeck friction torque, Archard per-cycle wear &amp; Miner damage <code>D</code>, jerk-limited S-curve shock reduction, and station reach torque.',
        'Tell AI: "Write core/tribology.py in pure NumPy with compute_stribeck_friction(), accumulate_wear(), and reach_torque_nm(). Verify analytically that doubling J2 overhang doubles static gravity torque and quadruples I^2R heat."',
        'Terminal script prints Stribeck breakaway peak, linear Miner damage accumulation D, and 4× heating growth under doubled reach load.'
      )}

      ${renderCode('Part 0 · Pure-NumPy Stribeck Friction & Archard/Miner Wear', `import numpy as np

def stribeck_friction(qd, tau_c=1.2, tau_s=1.9, viscous=0.18, vs=0.08):
    if abs(qd) < 1e-9:
        return 0.0
    mag = tau_c + (tau_s - tau_c) * np.exp(-(qd / vs) ** 2) + viscous * abs(qd)
    return float(np.sign(qd) * mag)

def miner_wear_step(cycles, torque_nm, travel_rad, k_w=1.2e-6, limit_work=950_000.0):
    work = cycles * abs(torque_nm) * abs(travel_rad)
    damage_D = work / limit_work
    backlash_rad = 0.0002 + k_w * work * 6.25
    return damage_D, backlash_rad`)}

      ${renderCheckpoint('python3 core/tribology.py', 'Confirms Stribeck low-speed breakaway, Archard linear work growth, and 4× I²R heating when torque doubles.')}
      ${renderQuestion('Why does moving Place Station A from r = 0.78 m inward to r = 0.48 m cut J2 motor heating by MORE than half?', 'Gravity torque scales with reach (0.48/0.78 ≈ 0.615), and copper heat scales with torque SQUARED (0.615² ≈ 0.38)—cutting J2 I²R heating by over 60% every cycle.')}
      ${renderHardMode('Add an explicit thermal RC differential equation (dT/dt = (I²R - (T-T_amb)/R_th) / C_th) showing how duty cycle speed governs steady-state grease temperature.')}
    </section>

    <!-- PART 1 -->
    <section class="card" id="ww-part-1">
      <div class="section-head">
        <span class="part-num mono">Part 1</span>
        <h2>Python Simulator &middot; 6-DoF Arm &amp; "Fast-Forward 10,000 Cycles"</h2>
      </div>
      <p class="lead">Build your deterministic 6-DoF UR5e kinematic and dynamic engine in pure Python (<strong>zero ROS imports</strong>). Implement analytical/Damped-Least-Squares IK, per-cycle friction + backlash wear growth, a <strong>"Fast-Forward 10,000 Cycles"</strong> button, and a live Matplotlib accuracy-drift plot showing how wear ruins placement precision.</p>

      ${renderFigure(svgPart1PythonWearSim(), 'Illustration — Part 1 pure-Python UR5e FK/IK simulator with "Fast-Forward 10,000 Cycles" button and live tip positioning drift vs. friction scale plot.')}

      ${renderStep(
        'Step 1.1 · Pure-Python UR5e Arm + 10k-Cycle Fast-Forward Drift Plot',
        'Write <code>worlds/python_sim.py</code> with UR5e DH/link geometry, DLS inverse kinematics, gravity + Stribeck dynamics, a Matplotlib button triggering <code>fast_forward_cycles(10000)</code>, and live accuracy-drift + joint-friction plots.',
        'Tell AI: "Implement worlds/python_sim.py (zero ROS) with 6-DoF UR5e FK/DLS-IK, joint torque + Archard wear accumulator, a Matplotlib Button labeled Fast-Forward 10,000 Cycles, and live plots of tip drift (mm) vs cycle count."',
        'Clicking "Fast-Forward 10,000 Cycles" twice advances N from 0 → 20,000, raising J2 backlash and pushing tip drift past the 1.5 mm Place Station tolerance line.'
      )}

      <div class="split-two">
        ${renderCapture('Part 1 Matplotlib window showing UR5e wireframe arm, Fast-Forward 10,000 Cycles button, and climbing tip-drift curve.')}
        <div>
          ${renderCheckpoint('python3 -m worlds.python_sim --fast-forward 20000 --headless', 'Runs 20k wear cycles in under 2 seconds headless and saves <code>logs/part1_wear_drift.csv</code>.')}
          ${renderQuestion('Why can a joint encoder report 0.00 mm error while the real tool tip misses the Place A socket by 2.5 mm after 20,000 cycles?', 'Standard motor encoders measure the motor shaft BEFORE harmonic/gear backlash—any deadband play in the worn gear train disappears from encoder readings until an external tip tracker checks it.')}
        </div>
      </div>
      ${renderHardMode('Export an interactive manipulability ellipse overlay in Matplotlib showing singular directions shrinking near r = 0.85 m.')}
    </section>

    <!-- PART 2 -->
    <section class="card" id="ww-part-2">
      <div class="section-head">
        <span class="part-num mono">Part 2</span>
        <h2>ROS 2 Humble Nodes &middot; 4 Nodes, Reachability &amp; RViz2 Cell</h2>
      </div>
      <p class="lead">Split your Python cell cleanly into four <strong>ROS 2 Humble</strong> nodes under <code>worlds/ros2_nodes/</code>: <code>arm_driver</code> (<code>ros2_control</code>-style), <code>cell_manager</code>, <code>wear_monitor</code>, and <code>task_planner</code>. Lock every topic and visualize the UR5e URDF, workspace envelope, movable stations, and a <strong>reachability heatmap <code>MarkerArray</code></strong> inside <strong>RViz2</strong>.</p>

      ${renderFigure(svgPart2RvizCellMock(), 'Illustration — RViz2 cell view showing UR5e RobotModel, /reach_heatmap MarkerArray annulus, /cell_layout station blocks, and planned obstacle-free arc.')}

      ${renderStep(
        'Step 2.1 · Four ROS 2 Nodes + RViz2 Reachability Heatmap Launch',
        'Build <code>arm_driver</code> (publishing <code>/joint_states</code> &amp; <code>/joint_torque</code>, obeying <code>/estop</code>), <code>cell_manager</code> (tracks <code>/cell_layout</code> &amp; <code>/cycle_count</code>), <code>wear_monitor</code> (<code>/wear_state</code>), and <code>task_planner</code>.',
        'Tell AI: "Create 4 ROS 2 Humble rclpy nodes matching contracts/topics.py (/joint_states, /joint_commands, /joint_torque, /wear_state, /cycle_count, /cell_layout, /estop) plus an RViz2 launch displaying UR5e RobotModel, movable stations, and manipulability heatmap MarkerArray."',
        'RViz2 renders the green/orange reachability ring around the UR5e base; publishing an updated /cell_layout immediately shifts station markers cleanly.'
      )}

      <div class="split-two">
        ${renderCapture('Part 2 RViz2 screenshot displaying UR5e RobotModel, workspace heatmap MarkerArray, and 5 cell station boxes.')}
        <div>
          ${renderCheckpoint('ros2 topic echo /wear_state --once && ros2 topic echo /cycle_count --once', '<code>/wear_state</code> streams friction_scale, backlash &amp; health_index at 10 Hz; <code>/cycle_count</code> increments cleanly.')}
          ${renderQuestion('Why keep wear_monitor separate from arm_driver instead of baking RUL prediction directly inside the hardware driver?', 'Decoupling wear_monitor lets the exact same Python node monitor Gazebo Fortress, MuJoCo, Isaac Sim, and the real Part 9 hardware rig unchanged.')}
        </div>
      </div>
      ${renderHardMode('Add an InteractiveMarker on each station in RViz2 so dragging a box live recalculates its local manipulability score w.')}
    </section>

    <!-- PART 3 -->
    <section class="card" id="ww-part-3">
      <div class="section-head">
        <span class="part-num mono">Part 3</span>
        <h2>Gazebo Fortress &middot; UR5e, gz_ros2_control &amp; Friction Sweep</h2>
      </div>
      <p class="lead">Deploy the real <strong>UR5e + Robotiq 2F-85 cell</strong> inside <strong>Gazebo Fortress</strong> using verified Humble packages: <code>ros-humble-gz-ros2-control</code>, <code>UniversalRobots/Universal_Robots_ROS2_GZ_Simulation</code> (<code>ur_simulation_gz</code>, <code>humble</code> branch), <code>ros-humble-moveit</code>, and <code>ros-humble-ros2-controllers</code>. Run identical pick-and-place runs as joint friction and backlash climb.</p>

      ${renderFigure(svgPart3GazeboArm(), 'Illustration — Verified Gazebo Fortress stack (ur_sim_moveit.launch.py ur_type:=ur5e + gz_ros2_control) and measured tip drift across 4 wear sweep conditions.')}

      ${renderCode('Part 3 · Verified Humble Gazebo Fortress UR5e + gz_ros2_control Setup', `# 1. Install verified ROS 2 Humble control + MoveIt 2 + Gazebo Fortress bridge packages:
sudo apt update && sudo apt install -y \\
  ros-humble-gz-ros2-control ros-humble-ros2-control \\
  ros-humble-ros2-controllers ros-humble-moveit

# 2. Clone official Universal Robots Gazebo Simulation repo (Humble branch):
git clone -b humble https://github.com/UniversalRobots/Universal_Robots_ROS2_GZ_Simulation.git src/ur_simulation_gz
colcon build --packages-select ur_simulation_gz

# 3. Launch UR5e with MoveIt 2 + gz_ros2_control inside Gazebo Fortress:
ros2 launch ur_simulation_gz ur_sim_moveit.launch.py ur_type:=ur5e`)}

      <h3>Gazebo Fortress Friction &amp; Backlash Sweep Experiment Table</h3>
      <table class="data-table">
        <thead>
          <tr>
            <th>Run Condition</th>
            <th>Friction Scale</th>
            <th>Backlash Deadband</th>
            <th>Peak J2 Torque</th>
            <th>Tip Drift (mm)</th>
            <th>Observed Cell Outcome</th>
          </tr>
        </thead>
        <tbody>
          ${fortressRows}
        </tbody>
      </table>

      <h3>Four Common Gazebo Fortress UR5e Failures</h3>
      <table class="data-table">
        <thead><tr><th>Symptom</th><th>Root Cause</th><th>Exact Fix</th></tr></thead>
        <tbody>${fortressBreakRows}</tbody>
      </table>

      ${renderStep(
        'Step 3.1 · Run UR5e Cell in Gazebo Fortress & Fill Sweep Table',
        'Add Conveyor, Pick Bin, Inspection, Place A/B, and 2 stanchions into your <code>ur_simulation_gz</code> cell world, inject progressive joint friction/backlash parameters across 4 runs, and log every peak torque &amp; tip drift value.',
        'Tell AI: "Write launch/fortress_cell.launch.py wrapping ur_simulation_gz (ur_type:=ur5e) with our 5 movable cell stations, pylon fixtures, and a wear-injection script logging peak J2 torque and tip drift across 4 friction/backlash tiers."',
        'Peak J2 torque drops ~30% simply by moving stations inward, while 2.6× high-wear friction pushes uncompensated tip drift past 4 mm.'
      )}

      <div class="split-two">
        ${renderCapture('Part 3 Gazebo Fortress UR5e + Robotiq 2F-85 picking from bin inside the 5-station robot cell.')}
        <div>
          ${renderCheckpoint('ros2 launch wear_watcher fortress_cell.launch.py', 'Spawns UR5e + cell stations; joint_state_broadcaster &amp; joint_trajectory_controller activate cleanly.')}
          ${renderQuestion('Why does Gazebo Fortress show gripper finger vibration when picking rigid cubes at dt = 0.005 s?', 'Rigid contact impulses over coarse 5 ms steps bounce between discrete contact points—lowering max_step_size to 0.001–0.002 s stabilizes grasp contact.')}
        </div>
      </div>
      ${renderHardMode('Measure J2 steady-state motor effort holding a 2 kg payload at default Station A vs. optimized Station A inside Fortress.')}
    </section>

    <!-- PART 4 -->
    <section class="card" id="ww-part-4">
      <div class="section-head">
        <span class="part-num mono">Part 4</span>
        <h2>MuJoCo &middot; Menagerie UR5e + 2F-85 via mujoco_ros2_control</h2>
      </div>
      <p class="lead">Cross-check your arm physics on a fast contact-accurate engine: attach <strong>MuJoCo Menagerie's</strong> verified <code>universal_robots_ur5e/ur5e.xml</code> and <code>robotiq_2f85/2f85.xml</code> using <code>MjSpec.attach()</code>, bridge to ROS 2 Humble via <code>mujoco_ros2_control</code> (<code>humble</code> branch), and tune <code>frictionloss</code> and <code>damping</code> to match Fortress.</p>

      ${renderFigure(svgPart4MujocoArm(), 'Illustration — MuJoCo Menagerie UR5e + Robotiq 2F-85 attached via MjSpec.attach() and bridged to ROS 2 Humble through mujoco_ros2_control.')}

      ${renderCode('Part 4 · Verified MuJoCo Attach + Wear Injection (frictionloss & damping)', `# Attach Robotiq 2F-85 onto UR5e wrist flange programmatically with MjSpec:
import mujoco
arm_spec = mujoco.MjSpec.from_file("menagerie/universal_robots_ur5e/ur5e.xml")
grip_spec = mujoco.MjSpec.from_file("menagerie/robotiq_2f85/2f85.xml")
arm_spec.attach(grip_spec, prefix="gripper_", site=arm_spec.site("attachment_site"))

# Inject progressive joint wear via MJCF or mujoco_ros2_control URDF <mujoco_inputs>:
# <modify_element type="joint" name="shoulder_lift_joint" frictionloss="2.4" damping="0.85"/>
model = arm_spec.compile()
model.dof_frictionloss[1] *= 1.8   # J2 shoulder wear multiplier
model.dof_damping[1]      *= 1.5`)}

      <h3>Gazebo Fortress vs. MuJoCo Industrial Arm Comparison</h3>
      <table class="data-table">
        <thead>
          <tr><th>Aspect</th><th>Gazebo Fortress (ur_simulation_gz)</th><th>MuJoCo (Menagerie UR5e + 2F-85)</th></tr>
        </thead>
        <tbody>${simCompareRows}</tbody>
      </table>

      ${renderStep(
        'Step 4.1 · Attach 2F-85, Bridge mujoco_ros2_control & Match Fortress',
        'Build <code>worlds/mujoco_env/ur5e_cell.py</code> attaching Robotiq 2F-85 to UR5e, connect <code>mujoco_ros2_control</code> (<code>humble</code> branch) to your locked topics, and match Part 3 peak torque &amp; cycle time.',
        'Tell AI: "Implement worlds/mujoco_env/ur5e_cell.py using MuJoCo Menagerie universal_robots_ur5e + robotiq_2f85 via MjSpec.attach(), runtime dof_frictionloss/damping wear scaling, and mujoco_ros2_control Humble config."',
        'MuJoCo matches Gazebo Fortress J2 peak torque within ±3% while simulating 25,000 wear cycles cleanly in seconds headless.'
      )}

      <div class="split-two">
        ${renderCapture('Part 4 MuJoCo UR5e + Robotiq 2F-85 grasping cube inside reconfigurable cell at >2,000 FPS headless.')}
        <div>
          ${renderCheckpoint('python3 -m worlds.mujoco_env.ur5e_cell --verify-fortress-parity', 'Prints Gazebo-vs-MuJoCo J2 torque &amp; cycle-time match within ±3% parity tolerance.')}
          ${renderQuestion('Why inject both dry Coulomb friction (frictionloss) and viscous damping in MuJoCo instead of damping alone?', 'Damping vanishes at zero velocity—without frictionloss, a worn static joint will drift slowly under gravity instead of exhibiting real static stiction.')}
        </div>
      </div>
      ${renderHardMode('Add a compliant reversal backlash tendon model on J2 & J3 so Part 4 MuJoCo generates realistic deadband torque lags for Part 6 RUL training.')}
    </section>

    <!-- PART 5 -->
    <section class="card" id="ww-part-5">
      <div class="section-head">
        <span class="part-num mono">Part 5</span>
        <h2>Classical Baseline &middot; Jerk-Limited MoveIt 2 &amp; Cell Layout Optimizer</h2>
      </div>
      <p class="lead">Build your deterministic engineering benchmark: pair <strong>MoveIt 2</strong> obstacle-free planning around bin walls and safety stanchions with a <strong>7-segment Jerk-Limited S-Curve</strong> time parameterization, then run an automated <strong>Cell Layout Optimizer</strong> (grid / evolutionary search) relocating all 5 stations to minimize cycle time <em>and</em> peak joint torque.</p>

      ${renderFigure(svgPart5JerkAndLayoutOpt(), 'Illustration — Smooth jerk-limited S-curve acceleration profile (cutting corner shock) alongside Part 5 Cell Layout Optimizer gains (-21% cycle time, -36% peak J2 torque).')}

      <h3>Baseline vs. Jerk-Limited &amp; Optimized Layout Metrics (Targets &mdash; Tune for Your Cell)</h3>
      <table class="data-table">
        <thead>
          <tr>
            <th>Configuration</th>
            <th>Cycle Time</th>
            <th>Peak J2 Torque</th>
            <th>Energy / Cycle</th>
            <th>Drift @ 15k</th>
            <th>Engineering Takeaway</th>
          </tr>
        </thead>
        <tbody>${layoutBenchRows}</tbody>
      </table>

      ${renderStep(
        'Step 5.1 · Build Jerk-Limited S-Curve + Automated Cell Layout Optimizer',
        'Implement <code>core/cell_optimizer.py</code> searching valid annular coordinates (<code>r &isin; [0.38, 0.56] m</code>, clearance &ge; 0.12 m around stanchions), apply S-curve jerk bounds in MoveIt 2, and log all 4 benchmark rows.',
        'Tell AI: "Write core/cell_optimizer.py optimizing (x, y) positions of Conveyor, Pick Bin, Inspect, Place A, Place B inside reachable annulus avoiding obstacle pylons, minimizing J2 torque * angular_travel + cycle time, with S-curve jerk bounds."',
        'Optimizer pulls stations into a tight mid-reach arc around base_link, slashing peak J2 torque by >30% and cutting cycle time cleanly.'
      )}

      <div class="split-two">
        ${renderCapture('Part 5 Plot comparing before/after station map alongside MoveIt 2 S-curve acceleration & jerk-free torque curves.')}
        <div>
          ${renderCheckpoint('python3 -m core.cell_optimizer --export-layout config/optimized_cell.yaml', 'Outputs optimized coordinates, proves obstacle clearance ≥ 0.12 m, and beats default layout on cycle time &amp; torque.')}
          ${renderQuestion('Why can a station placed TOO CLOSE to base_link (r = 0.20 m) STILL spike joint velocities and wear?', 'Inside the central singular core, wrist joints J4/J5 must spin at extreme speeds to achieve tiny Cartesian shifts—staying in r ∈ [0.38, 0.58] m keeps manipulability high.')}
        </div>
      </div>
      ${renderHardMode('Sort station visiting sequence alongside coordinates (Travelling Arm TSP + Layout) for multi-bin kitting orders.')}
    </section>

    <!-- PART 6 -->
    <section class="card" id="ww-part-6">
      <div class="section-head">
        <span class="part-num mono">Part 6</span>
        <h2>Remaining Useful Life (RUL) Net &middot; LSTM / 1D-CNN Maintenance Predictor</h2>
      </div>
      <p class="lead">Can a neural network smell a dying gearbox before it ruins parts? Generate 24 simulated arm lifetimes in MuJoCo with <strong>randomized per-joint wear rates</strong>, then train a PyTorch <strong>1D-CNN or LSTM</strong> reading sliding windows of <code>[torque, current, vibration]</code> to output <code>health_index &isin; [0, 1]</code> and <code>cycles_to_maintenance</code>.</p>

      ${renderFigure(svgPart6RulNetwork(), 'Illustration — Sliding-window RUL neural pipeline predicting health_index and cycles_to_maintenance strictly on held-out unseen arm IDs.')}

      <div class="ruthless-box">
        <strong>CRITICAL EVALUATION RULE — SPLIT BY ARM ID (NEVER RANDOM WINDOWS!):</strong><br/>
        1. Two overlapping time windows from Arm #4 share nearly identical cycle numbers and background friction—a random 80/20 window split leaks future labels and fakes 99% accuracy.<br/>
        2. Hold out <strong>completely unseen arm IDs (with unseen random wear-rate multipliers)</strong> for validation &amp; test so your RUL MAE proves genuine generalization!
      </div>

      ${renderStep(
        'Step 6.1 · Generate Randomized-Wear Lifetimes & Train Unseen-Arm RUL Predictor',
        'Run headless MuJoCo episodes for Arms <code>#01..#24</code> with randomized wear rates, train a PyTorch 1D-CNN/LSTM mapping 64-step <code>[torque, current, vibration_rms]</code> windows to <code>[health_index, rul_cycles]</code>, and wire predictions onto <code>/wear_state</code>.',
        'Tell AI: "Write ml/train_rul_predictor.py generating multi-arm torque/current/vibration histories with randomized Archard wear rates, splitting strictly by arm_id (train 1..16, val 17..20, test 21..24), and plotting predicted vs true RUL on unseen arms."',
        'On unseen arm #21..#24 trajectories, predicted RUL tracks ground truth cleanly within target MAE and flags J2 wear well before drift exceeds 1.5 mm.'
      )}

      <div class="split-two">
        ${renderCapture('Part 6 chart showing Predicted vs. True RUL cycles on strictly held-out unseen test arm IDs.')}
        <div>
          ${renderCheckpoint('python3 ml/train_rul_predictor.py --eval-unseen-arms', 'Prints disjoint arm-ID check PASS, unseen RUL MAE, and health_index precision before maintenance trigger.')}
          ${renderQuestion('Why include motor vibration RMS alongside joint torque instead of using static torque alone?', 'Rising Coulomb friction shifts mean torque, whereas loose backlash chatter and tooth pitting spike high-frequency vibration RMS during reversals.')}
        </div>
      </div>
      ${renderHardMode('Predict individual health indices per joint (h_1..h_6) with a multi-head 1D-CNN so J2 vs J3 wear localization works independently.')}
    </section>

    <!-- PART 7 -->
    <section class="card" id="ww-part-7">
      <div class="section-head">
        <span class="part-num mono">Part 7</span>
        <h2>RL "Gentle Hands" (SAC / PPO) &middot; Adaptive Speed Scaling &alpha;</h2>
      </div>
      <p class="lead">Train a <strong>Stable-Baselines3 SAC or PPO</strong> controller called <strong>"Gentle Hands"</strong> across a 4-stage curriculum (<code>Reach &rarr; Pick &rarr; Place &rarr; High-Wear + Random Payload</code>). Unlike fixed-speed trajectories, Gentle Hands outputs an adaptive <strong>speed scaling factor <code>&alpha; &isin; [0.25, 1.0]</code></strong> alongside joint deltas—moving briskly in clean air and easing off near tight grasps or aging joints.</p>

      ${renderFigure(svgPart7GentleHandsRl(), 'Illustration — Gentle Hands RL architecture outputting joint delta + adaptive speed α through Safety Guard, beating fixed-speed Part 5 baseline on the Wear vs. Throughput frontier.')}

      <h3>RL Observation &amp; Action Contract</h3>
      <table class="data-table rl-space-table">
        <thead><tr><th>Signal</th><th>Dims</th><th>Units</th><th>Role in Gentle Hands Policy</th></tr></thead>
        <tbody>${rlSpaceRows}</tbody>
      </table>

      <h3>Wear-Aware Reward Design (Throughput Without Gear Destruction)</h3>
      <table class="data-table">
        <thead><tr><th>Reward Term</th><th>Formula</th><th>Weight</th><th>Purpose</th></tr></thead>
        <tbody>${rewardRows}</tbody>
      </table>

      <h3>Domain Randomization Ranges</h3>
      <table class="data-table">
        <thead><tr><th>Parameter</th><th>Nominal</th><th>Randomized Range</th><th>Real-World Transfer Purpose</th></tr></thead>
        <tbody>${drRows}</tbody>
      </table>

      <h3>What Breaks in Arm Lifecycle RL Training</h3>
      <table class="data-table">
        <thead><tr><th>Failure Symptom</th><th>Root Cause</th><th>Exact Fix</th></tr></thead>
        <tbody>${rlFailRows}</tbody>
      </table>

      ${renderStep(
        'Step 7.1 · Train Gentle Hands With Curriculum & Safety Guard',
        'Wrap your MuJoCo Gymnasium env inside <code>core/safety_guard.py</code> (clamping torque, current, temperature &amp; <code>/estop</code>), feed Part 6 <code>health_index</code> into observations, train SB3 SAC/PPO across the 4-stage curriculum, and beat Part 5 fixed-speed baseline.',
        'Tell AI: "Write rl/train_gentle_hands.py using Stable-Baselines3 SAC in MuJoCo with 4-stage curriculum (Reach->Pick->Place->HighWear+Payload), Part 6 wear observations, dynamic speed scale alpha in [0.25, 1.0], and SafetyGuard wrapper."',
        'Gentle Hands cuts per-cycle wear increment ~40% vs. fixed α=1.0 baseline while holding pick-place success ≥ 95% and staying above cell throughput floor.'
      )}

      <div class="split-two">
        ${renderCapture('Part 7 Pareto plot comparing Fixed-Speed Part 5 Baseline vs. RL Gentle Hands across wear & throughput.')}
        <div>
          ${renderCheckpoint('python3 rl/eval_gentle_hands.py --unseen-wear --episodes 30', 'Passes ≥ 95% pick-place on high-wear randomized payloads and cuts accumulated wear below Part 5 baseline.')}
          ${renderQuestion('What happens if you remove the throughput bonus while keeping the -torque² and -Δwear penalties?', 'The agent discovers an easy exploit: set α = 0.25 and barely move—getting almost zero wear penalty while ruining factory production rate.')}
        </div>
      </div>
      ${renderHardMode('Sweep the PySide6 Throughput-vs-Wear slider preference weight into the RL observation so a single trained policy smoothly shifts gear-saving vs. speed modes live.')}
    </section>

    <!-- PART 8 -->
    <section class="card" id="ww-part-8">
      <div class="section-head">
        <span class="part-num mono">Part 8</span>
        <h2>Visualization &amp; Cockpit &middot; Drag Cell Layout &amp; J1–J6 Gauges</h2>
      </div>
      <p class="lead">Save clean <strong>RViz2</strong> and <strong>PlotJuggler</strong> layouts (plotting joint torque, motor current, and live health index), then build a custom <strong>PySide6 Cockpit</strong> featuring an <strong>interactive drag-and-drop cell layout canvas</strong>, per-joint wear bars (<code>J1..J6</code>), overall health &amp; maintenance timeline, and a live <strong>"Throughput vs. Wear"</strong> slider.</p>

      ${renderFigure(svgPart8WearDashboard(), 'Illustration — Custom PySide6 Lifecycle Cockpit with draggable cell station editor (/cell_layout), J1–J6 wear bars, Health Index, Throughput-vs-Wear slider, and hard E-STOP.')}

      ${renderStep(
        'Step 8.1 · PySide6 Drag-and-Drop Cell Cockpit + J1–J6 Gauges',
        'Save <code>config/rviz_wear_watcher.rviz</code> and <code>config/plotjuggler_arm.xml</code>, then write <code>ui/wear_cockpit.py</code> running <code>rclpy</code> inside a worker <code>QThread</code> so dragging stations publishes <code>/cell_layout</code> and updates J2 peak torque estimates immediately.',
        'Tell AI: "Build ui/wear_cockpit.py in PySide6 + pyqtgraph with draggable 2D station icons publishing /cell_layout PoseArray, J1-J6 wear progress gauges, Health Index + RUL readout, Throughput-vs-Wear priority slider, and non-blocking /estop button."',
        'Dragging Place Station A closer immediately turns its manipulability ring green, drops predicted J2 load, and recalculates next maintenance cycle.'
      )}

      <div class="split-two">
        ${renderCapture('Part 8 screenshot showing PySide6 cockpit (after dragging stations inward) alongside PlotJuggler torque & health traces.')}
        <div>
          ${renderCheckpoint('ros2 run plotjuggler plotjuggler & python3 ui/wear_cockpit.py', 'Station drags publish /cell_layout live; slider shifts α cap &amp; E-STOP halts arm instantly.')}
          ${renderQuestion('Why forbid dragging a station outside r = 0.78 m or inside r = 0.36 m in the GUI?', 'Letting operators drop trays into singularities or un-reachable overhang causes immediate MoveIt planning failure or rapid J2 thermal trip.')}
        </div>
      </div>
      ${renderHardMode('Add a 1-click "Export Maintenance Plan PDF" button pulling live J1–J6 RUL predictions straight out of ROS 2 bags.')}
    </section>

    <!-- PART 9 -->
    <section class="card" id="ww-part-9">
      <div class="section-head">
        <span class="part-num mono">Part 9</span>
        <h2>Prototype Hardware &middot; 4-DoF Servo Endurance Rig &amp; Drift Log</h2>
      </div>
      <p class="lead">Prove wear physics on real metal and plastic gears. Build a bolted-down <strong>4-DoF desktop servo arm</strong> instrumented with an <strong>INA219 current sensor</strong>, a <strong>DS18B20/NTC shoulder temperature probe</strong>, and an <strong>overhead camera tracking a gripper ArUco marker</strong>. Run a continuous <strong>ENDURANCE TEST</strong> repeating thousands of pick-and-place cycles to measure real drift vs. simulation.</p>

      ${renderFigure(svgPart9ServoEndurance(), 'Illustration — 4-DoF desktop servo arm wiring (ESP32/Pi + INA219 + DS18B20 + overhead ArUco cam + hardwired E-stop) and logged endurance drift curves.')}

      <h3>Three Clean Hardware Control Tiers</h3>
      <table class="data-table">
        <thead>
          <tr><th>Tier</th><th>Controller &amp; Arm</th><th>Sensors &amp; Drift Tracker</th><th>Safety &amp; Shutdown</th><th>Endurance Goal</th></tr>
        </thead>
        <tbody>${hardwareTierRows}</tbody>
      </table>

      <h3>Bill of Materials (Specs Only &mdash; Verify Local Stock)</h3>
      <table class="data-table">
        <thead>
          <tr><th>Subsystem</th><th>Part Spec</th><th>Key Requirement</th><th>Bus / Interface</th></tr>
        </thead>
        <tbody>${bomRows}</tbody>
      </table>

      <div class="ruthless-box">
        <strong>MANDATORY ARM ENDURANCE SAFETY RULES + THERMAL / STALL CUTOFFS:</strong><br/>
        1. <strong>HARD E-STOP ON POWER RAIL:</strong> Wire a latched physical E-stop switch in series with the servo PSU positive rail (with a 5 A inline fuse)—never rely solely on software stop!<br/>
        2. <strong>PINCH-POINT CLEARANCE:</strong> Bolt the arm base firmly to a wooden/acrylic baseplate and keep a marked clear radius around moving brackets during unattended cycle loops.<br/>
        3. <strong>AUTO STALL &amp; THERMAL SHUTOFF:</strong> Program firmware to halt cycles immediately if INA219 rail current exceeds <strong>3.5 A</strong> for &gt; 250 ms or J2 servo temperature exceeds <strong>65 &deg;C</strong>.<br/>
        4. <strong>NO DRY OVER-TENSION:</strong> Verify zero binding at all 4 joint end-stops by hand with power off before starting automated endurance loops.
      </div>

      ${renderCode('Part 9 · Automated Endurance Logger (Current, Temp & ArUco Tip Drift)', `# Logs cycle count, INA219 amps, J2 motor temperature, and overhead ArUco marker tip error (mm)
python3 scripts/endurance_bench_logger.py \\
  --port /dev/ttyUSB0 --cam 0 --cycles 2000 \\
  --max-amps 3.5 --max-temp-c 65 --csv logs/endurance_2k.csv`)}

      <h3>Sim-vs-Real Gap Table (Measured From Your 4-DoF Endurance Bench)</h3>
      <table class="data-table">
        <thead>
          <tr><th>Measured Metric</th><th>Nominal Sim</th><th>Endurance Bench</th><th>Physical Cause</th><th>Calibration Fix (Part 10)</th></tr>
        </thead>
        <tbody>${gapRows}</tbody>
      </table>

      ${renderStep(
        'Step 9.1 · Run 2,000+ Cycle Endurance Test & Calibrate Sim Parameters',
        'Run automated pick-and-place endurance loops first at fixed full speed, then compare against Gentle Hands ramp smoothing while logging INA219 current, J2 temp, and overhead ArUco placement drift.',
        'Tell AI: "Write scripts/endurance_bench_logger.py reading ESP32 serial INA219 amps + DS18B20 °C and capturing an overhead OpenCV ArUco frame at Place A every 50 cycles to compute drift (mm) + enforce 3.5A/65°C safety cutoffs."',
        'Logs show shoulder temperature climbing +16 °C and measurable tip positioning drift in mm—all 5 Sim-vs-Real gap rows filled with measured bench data.'
      )}

      <div class="split-two">
        ${renderCapture('Part 9 photo of bolted 4-DoF servo arm + INA219/temp wiring alongside plotted endurance current, temp & ArUco drift.')}
        <div>
          ${renderCheckpoint('python3 scripts/endurance_bench_logger.py --analyze logs/endurance_2k.csv', 'Prints J2 peak current, thermal rise, tip drift slope (mm/1k cycles), and calibrated MuJoCo parameters.')}
          ${renderQuestion('Why track tip positioning drift using an overhead ArUco marker instead of reading servo potentiometer feedback alone?', 'Potentiometers and bus encoders sit on the gearmotor shaft—gear backlash, horn flex, and frame slip only show up cleanly at the actual tool tip.')}
        </div>
      </div>
      ${renderHardMode('Run Cycle Set B with Gentle Hands speed ramp α and compare steady-state J2 servo temperature against Cycle Set A.')}
    </section>

    <!-- PART 10 FINALE -->
    <section class="card" id="ww-part-10">
      <div class="section-head">
        <span class="part-num mono">Part 10 &middot; FINALE</span>
        <h2>NVIDIA Isaac Sim + MoveIt 2 &amp; Isaac Lab Parallel Cell</h2>
      </div>
      <p class="lead">Finish in <strong>NVIDIA Isaac Sim</strong> + <strong>Isaac Lab</strong>: import the full UR5e + Robotiq 2F-85 5-station cell (with optional dual-arm shared workspace), bridge live to ROS 2 Humble RViz2 &amp; MoveIt 2 via verified <code>isaacsim.ros2.control</code> (<code>isaac_moveit</code>), apply Part 9's calibrated friction/backlash wear schedule, train <strong>Gentle Hands</strong> from verified Isaac Lab tasks (<code>Isaac-Reach-UR10-v0</code> / <code>Isaac-Lift-Cube-Franka-v0</code>), and verify with a final <strong>MuJoCo <code>sim2sim_check</code></strong>.</p>

      ${renderFigure(svgPart10IsaacCellScene(), 'Illustration — Isaac Sim UR5e cell bridged to MoveIt 2 (isaac_moveit), parallel Isaac Lab Gentle Hands adaptation, and MuJoCo sim2sim_check.')}

      <div class="callout-info">
        <strong>Verified Isaac Sim &amp; Isaac Lab Manipulation Workflow:</strong><br/>
        &bull; <strong>ROS 2 MoveIt Bridge:</strong> Launch Isaac Sim's verified <code>Robotics Examples -&gt; ROS2 -&gt; MoveIt</code> scene alongside <code>ros2 launch isaac_moveit isaac_moveit.launch.py</code> driven via <code>isaacsim.ros2.control</code>.<br/>
        &bull; <strong>Isaac Lab Baseline Task IDs:</strong> Built-in verified manipulation IDs are <code>Isaac-Reach-UR10-v0</code> and <code>Isaac-Lift-Cube-Franka-v0</code> (plus <code>-IK-Rel-v0</code>)—subclass/register your <code>WearWatcher-UR5e-Cell-v0</code> env directly from these proven templates.<br/>
        &bull; <strong>Python Shell Isolation:</strong> Keep ROS 2 Humble (Python 3.10) separate from Isaac Sim's bundled Python (3.11) and communicate purely across locked ROS 2 topics.
      </div>

      ${renderCode('Part 10 · Isaac Sim MoveIt 2 Bridge, Isaac Lab Training & MuJoCo Cross-Check', `# 1. Terminal A (ROS 2 Humble): launch verified MoveIt 2 bridge while Isaac Sim scene plays:
ros2 launch isaac_moveit isaac_moveit.launch.py

# 2. Terminal B (Isaac Lab): train Gentle Hands on parallel UR5e cells (2048+ envs):
./isaaclab.sh -p worlds/isaac_lab/train_wear_watcher.py \\
  --base-template Isaac-Lift-Cube-Franka-v0 --robot ur5e_2f85 \\
  --num_envs 2048 --headless

# 3. Evaluate on unseen heavy payloads & cross-check exported ONNX in Part 4 MuJoCo:
./isaaclab.sh -p worlds/isaac_lab/eval_unseen_payload.py --checkpoint logs/gentle_best.pt --export-onnx models/gentle_hands.onnx
python3 -m worlds.mujoco_env.sim2sim_check --onnx models/gentle_hands.onnx --wear-tiers nominal mid high`)}

      <h3>What Usually Breaks in Isaac Sim / Isaac Lab Arms (And Exact Fixes)</h3>
      <table class="data-table">
        <thead><tr><th>Failure Symptom</th><th>Root Cause</th><th>Exact Fix</th></tr></thead>
        <tbody>${isaacBreakRows}</tbody>
      </table>

      ${renderStep(
        'Step 10.1 · Bridge Isaac Sim MoveIt 2, Train Parallel Cells & Verify MuJoCo',
        'Load UR5e + Robotiq 2F-85 + 5 stations in Isaac Sim, drive live via <code>isaac_moveit</code>, inject dynamic wear schedules, train parallel Gentle Hands + layout checks in Isaac Lab, test on unseen payloads, and run <code>sim2sim_check</code> in MuJoCo.',
        'Tell AI: "Adapt Isaac-Lift-Cube-Franka-v0 and Isaac-Reach-UR10-v0 templates into worlds/isaac_lab/train_wear_watcher.py for our UR5e 5-station cell with Part 9 calibrated friction/backlash wear schedules, export models/gentle_hands.onnx, and verify zero-shot in MuJoCo sim2sim_check."',
        'Isaac Sim UR5e follows MoveIt 2 plans smoothly, parallel Isaac Lab trains adaptive speed scaling α cleanly, and MuJoCo sim2sim_check passes on unseen wear + payloads.'
      )}

      <div class="split-two">
        ${renderCapture('Part 10 Isaac Sim UR5e + 2F-85 5-station cell bridged live into ROS 2 Humble RViz2 & MoveIt 2.')}
        <div>
          ${renderCapture('Part 10 Isaac Lab 2,048 parallel cell grid + MuJoCo sim2sim_check & Maintenance Plan terminal summary.')}
        </div>
      </div>

      ${renderCheckpoint('./isaaclab.sh -p worlds/isaac_lab/eval_unseen_payload.py && python3 -m worlds.mujoco_env.sim2sim_check --onnx models/gentle_hands.onnx', 'Unseen payload success ≥ 95%, Part 9 calibrated gap aligned, and MuJoCo sim2sim PASS.')}
      ${renderQuestion('Why evaluate the Isaac Lab policy on UNSEEN heavier payloads and UNSEEN high-wear joints inside MuJoCo before exporting your Maintenance Plan?', 'Passing an independent physics solver with zero retraining proves Gentle Hands adapts genuinely from live torque/wear feedback rather than memorizing PhysX contact quirks.')}
      ${renderHardMode('Add a second UR5e arm sharing Inspection Station as a collaborative dual-arm cell, enforcing dynamic inter-arm collision avoidance in MoveIt 2 & Isaac Lab.')}
    </section>

    <!-- MAINTENANCE PLAN, TARGETS & RUBRIC -->
    <section class="card expected-card" id="ww-outputs-rubric">
      <div class="section-head">
        <span class="part-num mono">14</span>
        <h2>One-Page "Maintenance Plan", Pass Targets &amp; Rubric</h2>
      </div>
      <p class="lead"><strong>Unique Portfolio Deliverable — "Maintenance Plan":</strong> Export one crisp engineering page combining your <strong>Optimized Cell Layout blueprint</strong> with the <strong>J1–J6 Service Interval Chart &amp; Matrix</strong> proving how much longer every joint lasts under <strong>RL ("Gentle Hands") + Layout Optimization</strong> vs. your initial fixed-speed baseline. All thresholds below are <strong>targets &mdash; tune proportionally for your arm &amp; payload</strong>.</p>

      ${renderFigure(svgMaintenancePlanChart(), 'Illustration — Unique Portfolio Deliverable: One-page "Maintenance Plan" comparing Baseline vs. RL Gentle Hands joint service intervals alongside the optimized cell layout.')}

      <h3>Joint-by-Joint Maintenance Plan Matrix (Baseline vs. RL Gentle Hands)</h3>
      <table class="data-table">
        <thead>
          <tr>
            <th>Joint</th>
            <th>Peak Torque (Base &rarr; RL)</th>
            <th>Baseline Service Due</th>
            <th>RL Gentle Service Due</th>
            <th>Life Extension</th>
            <th>Primary Wear Driver</th>
          </tr>
        </thead>
        <tbody>${maintenanceRows}</tbody>
      </table>

      <h3>Numeric Pass Criteria (Targets &mdash; Tune for Your Arm &amp; Cell)</h3>
      <div class="scoreboard-grid">
        <div class="score-tile">
          <div class="score-val">&ge; 95%</div>
          <div class="score-lbl">Target: Pick-inspect-place cycle success on unseen payloads &amp; wear</div>
        </div>
        <div class="score-tile">
          <div class="score-val">&minus;30%+ &tau;_J2</div>
          <div class="score-lbl">Target: Layout optimizer cuts peak shoulder torque vs. default cell</div>
        </div>
        <div class="score-tile">
          <div class="score-val">&minus;20% Cycle</div>
          <div class="score-lbl">Target: Optimized arc cuts average pick-place cycle time cleanly</div>
        </div>
        <div class="score-tile">
          <div class="score-val">Unseen MAE</div>
          <div class="score-lbl">Target: RUL Net hits low cycle MAE on strictly unseen arm IDs (&lt; 800 cyc)</div>
        </div>
        <div class="score-tile">
          <div class="score-val">&minus;40% Wear</div>
          <div class="score-lbl">Target: Gentle Hands cuts accumulated wear vs. Part 5 fixed-speed baseline</div>
        </div>
        <div class="score-tile">
          <div class="score-val">Sim = Bench</div>
          <div class="score-lbl">Target: Part 9 4-DoF drift direction &amp; thermal curve match calibrated sim</div>
        </div>
      </div>

      ${renderCode('Sample Verified Maintenance Plan & Cross-Sim Evaluation Output', `$ python3 -m worlds.mujoco_env.sim2sim_check \\
  --onnx models/gentle_hands.onnx --wear-tiers nominal mid high
[LAYOUT]  Optimized Cell : Peak J2 28.9 Nm vs 41.8 Nm (-30.9%) | Cycle 3.25s vs 4.10s (-20.7%)
[RUL NET] Unseen Arm #21 : MAE 612 cycles | Health Alert triggered 2,100 cycles before 1.5mm drift
[RL EVAL] High-Wear Grid : Success 96.7% [TARGET >= 95%] | Wear/cycle -42.3% vs Part 5 Baseline
[PART 9]  4-DoF Bench    : 2,000 cycles logged | ArUco Drift +1.9 mm | J2 Temp +16 C (Safe <= 65 C)
[REPORT]  Maintenance Plan exported -> reports/wear_watcher_maintenance_plan.pdf`)}

      <h3>Portfolio Deliverables Checklist</h3>
      <ul class="deliv-list">
        <li><strong>One-Page "Maintenance Plan" (PDF/PNG):</strong> Joint-by-joint (<code>J1–J6</code>) service interval chart comparing Baseline vs. RL Gentle Hands alongside the finalized Optimized Cell Layout map.</li>
        <li><strong>Clean Git Repository:</strong> Locked contracts (<code>/joint_states</code>, <code>/joint_commands</code>, <code>/joint_torque</code>, <code>/wear_state</code>, <code>/cycle_count</code>, <code>/cell_layout</code>, <code>/estop</code>), zero-ROS <code>core/</code> tribology/optimizer, and all 5 simulation stages.</li>
        <li><strong>Cell &amp; Cockpit Recordings (MP4/GIF):</strong> 10,000-cycle Python drift fast-forward, RViz2 reachability heatmap, Gazebo vs. MuJoCo parity, PySide6 live station drag + J1–J6 gauges, and Isaac Sim MoveIt 2 cell.</li>
        <li><strong>Hardware Endurance Proof:</strong> Photo of bolted 4-DoF servo arm (INA219 + DS18B20 + hard E-stop + overhead ArUco cam) + Sim-vs-Real gap table from real logged cycles.</li>
        <li><strong>AI Audit Trail:</strong> Complete <code>PROMPTS.md</code> with unseen-arm RUL test output, optimizer logs, and MuJoCo <code>sim2sim_check</code> output.</li>
      </ul>

      <h3>Grading Rubric (100 Points Total)</h3>
      <table class="data-table">
        <thead><tr><th>Section</th><th>Evidence Required</th><th class="num">Pts</th></tr></thead>
        <tbody>
          ${rubricRows}
          <tr class="total-row"><td colspan="2" class="fw6">Total Score</td><td class="num mono fw6">100</td></tr>
        </tbody>
      </table>
    </section>

    <!-- RESOURCES & INSTRUCTOR NOTES -->
    <section class="card resources-card" id="ww-resources-notes">
      <div class="section-head">
        <span class="part-num mono">15</span>
        <h2>Free Resources, Optional Challenges &amp; Instructor Notes</h2>
      </div>
      <h3>Verified Official Documentation &amp; Tools</h3>
      <ul class="res-list">
        ${resourceLinks}
      </ul>

      <h3>Optional Advanced Challenges</h3>
      <ol class="adv-list">
        <li><strong>Shared Dual-Arm Cell (Part 10 Extension):</strong> Place two UR5e arms feeding one central Inspection Station in Isaac Sim, scheduling alternating turns and dynamic MoveIt 2 self-collision checks.</li>
        <li><strong>Moving Conveyor Dynamic Grasp Tracking:</strong> Advance incoming billets continuously at 0.12 m/s along Conveyor Infeed so MoveIt/RL must synchronize wrist velocity at pickup.</li>
        <li><strong>On-the-Fly Thermal Derating Mode:</strong> Feed real Part 9 / simulated J2 coil temperature straight into Gentle Hands so sustained heatwaves smoothly shift production into cool-down duty cycles.</li>
        <li><strong>Online Backlash Calibration Loop:</strong> Use the overhead inspection camera to re-estimate per-axis reversal deadband every 1,000 cycles and automatically compensate MoveIt target offsets.</li>
        <li><strong>Torque-Limited Contact Insertion:</strong> Swap open-loop Place A drop-off for compliant spiral peg-in-hole insertion minimizing contact impulse wear.</li>
      </ol>
    </section>

    <section class="card instructor-card">
      <h3>Notes for the Instructor</h3>
      <ul class="notes-list">
        <li><strong>Series Standard Across Projects 1–4 (1. Mobile Robot &rarr; 2. Drone &rarr; 3. Industrial Arm &rarr; 4. Humanoid):</strong> Wear Watcher fulfills the full series pipeline (picking parts from Conveyor/Pick Bin, avoiding cell stanchions &amp; bin walls, computing minimum-torque/cycle-time trajectories &amp; cell layout, inspecting, and placing cleanly) plus the <em>Any AI Problem &amp; Solution</em> matrix.</li>
        <li><strong>Targets &mdash; Tune for Your Cell &amp; Payload:</strong> Numeric targets (<code>&ge; 95%</code> success, <code>&minus;30%+</code> shoulder torque, <code>&minus;20%</code> cycle time, <code>&lt; 800 cyc</code> unseen RUL MAE, <code>&minus;40%</code> RL wear reduction) assume a UR5e carrying ~0.6–2.8 kg billets inside a compact industrial bench cell.</li>
        <li><strong>Hardware Safety Gate in Part 9:</strong> Verify each student's hardwired servo power E-stop, 5 A inline fuse, bolted baseplate, and software thermal/current shutoffs (<code>3.5 A</code> / <code>65 &deg;C</code>) before permitting unattended multi-thousand-cycle endurance loops. Zero unverified prices or project duration estimates appear in this sheet.</li>
        <li><strong>Verified Manipulation Toolchain:</strong> Gazebo Fortress uses <code>ros-humble-gz-ros2-control</code> and <code>UniversalRobots/Universal_Robots_ROS2_GZ_Simulation</code> (<code>humble</code> branch); MuJoCo uses <code>universal_robots_ur5e</code> + <code>robotiq_2f85</code> via <code>MjSpec.attach()</code> + <code>mujoco_ros2_control</code>; Isaac Sim/Lab bridges via <code>isaacsim.ros2.control</code> / <code>isaac_moveit</code> and adapts <code>Isaac-Reach-UR10-v0</code> / <code>Isaac-Lift-Cube-Franka-v0</code>.</li>
      </ul>
    </section>
  </div>
  `;
}

export function buildWearWatcherStandaloneHtml(): string {
  const css = buildTaskSheetCss({
    topLeft: 'PROJECT 3 · INDUSTRIAL ARM: WEAR WATCHER',
    topRight: 'ROS 2 HUMBLE · UR5e · FORTRESS · MUJOCO · ISAAC LAB',
    footerLabel: 'Wear Watcher — Industrial Arm Project 3',
  });
  const body = buildWearWatcherBodyHtml({ interactiveReactCheckboxes: false });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Project 3 – Industrial Arm: Wear Watcher</title>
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
        <span>Project 3 · Industrial Arm: Wear Watcher</span>
      </div>
      <button type="button" class="standalone-print-btn" onclick="window.print()">Print / Save PDF</button>
    </div>
  </div>
  ${body}
  <div class="screen-footer no-print">Wear Watcher — Industrial Arm Project 3 · A4 Print-Ready Student Sheet</div>
  <script>
    const STORAGE_KEY = 'industrial_arm_wear_watcher_checklist_v1';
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
