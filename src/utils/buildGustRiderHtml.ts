import {
  DRONE_BOM_PARTS,
  DRONE_DOMAIN_RAND,
  DRONE_FORTRESS_BREAKAGES,
  DRONE_HARDWARE_TIERS,
  DRONE_RL_FAILURES,
  DRONE_RL_OBS_ACTION,
  DRONE_RL_REWARD_TERMS,
  DRONE_SIM_COMPARE,
  DRONE_SIM_REAL_GAPS,
  FORTRESS_WIND_EXPERIMENTS,
  GUST_AI_PLAYBOOK,
  GUST_RIDER_CHECKLIST_ITEMS,
  GUST_RIDER_CONTRACTS,
  GUST_RIDER_PROPERTY_METADATA,
  GUST_RIDER_RESOURCES,
  GUST_RIDER_RUBRIC,
  PEGASUS_ISAAC_BREAKAGES,
  PID_CASCADE_TUNING_TABLE,
  WIND_GATE_SPECS,
  WIND_TUNNEL_REPORT_DATA,
} from '../data/gustRiderContent';
import {
  svgGustDataFlow,
  svgGustHeaderMotif,
  svgGustMindMap,
  svgGustStaircase,
  svgGustWindCourseMap,
  svgPart0QuadForcesAndDrag,
  svgPart10PegasusIsaacScene,
  svgPart1PythonQuadSim,
  svgPart2RvizDroneMock,
  svgPart3FortressWind,
  svgPart4MujocoFluid,
  svgPart5CascadedPid,
  svgPart6ResidualNn,
  svgPart7RlDroneLoop,
  svgPart8DroneDashboard,
  svgPart9ThrustStandWiring,
  svgWindTunnelReportChart,
} from '../data/gustRiderSvgs';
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

export function buildGustRiderBodyHtml(options?: {
  interactiveReactCheckboxes?: boolean;
}): string {
  const interactive = options?.interactiveReactCheckboxes ?? false;

  const propRows = GUST_RIDER_PROPERTY_METADATA.map((item) => {
    if (item.type === 'tags') {
      const tags = item.value.map((t) => `<span class="tag-pill">${esc(t)}</span>`).join(' ');
      return `<tr><th>${esc(item.key)}</th><td>${tags}</td></tr>`;
    }
    if (item.type === 'priority') {
      return `<tr><th>${esc(item.key)}</th><td><span class="prop-priority">${esc(item.value)}</span></td></tr>`;
    }
    return `<tr><th>${esc(item.key)}</th><td>${esc(item.value)}</td></tr>`;
  }).join('\n');

  const checklistHtml = GUST_RIDER_CHECKLIST_ITEMS.map((item) => {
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

  const contractRows = GUST_RIDER_CONTRACTS.map(
    (c) => `
      <tr>
        <td class="mono fw6">${esc(c.topic)}</td>
        <td>${esc(c.direction)}</td>
        <td class="mono">${esc(c.fields)}</td>
        <td class="mono">${esc(c.ros2Type)}</td>
        <td class="mono">${esc(c.frameAndUnits)}</td>
      </tr>
    `
  ).join('\n');

  const aiPlaybookRows = GUST_AI_PLAYBOOK.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.problem)}</td>
        <td>${esc(r.aiOrAlgoSolution)}</td>
        <td>${esc(r.whenToUse)}</td>
        <td>${esc(r.commonPitfallAndFix)}</td>
      </tr>
    `
  ).join('\n');

  const gateRows = WIND_GATE_SPECS.map(
    (g) => `
      <tr>
        <td class="fw6">${esc(g.gateId)}</td>
        <td class="mono">${esc(g.xyzMeters)}</td>
        <td class="mono">${esc(g.apertureM)}</td>
        <td>${esc(g.localWindHazard)}</td>
        <td>${esc(g.passCondition)}</td>
      </tr>
    `
  ).join('\n');

  const fortressRows = FORTRESS_WIND_EXPERIMENTS.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.condition)}</td>
        <td class="mono">${esc(r.dragPluginState)}</td>
        <td class="mono">${esc(r.steadyWindMS)}</td>
        <td class="mono">${esc(r.stepOvershootPct)}</td>
        <td class="mono">${esc(r.rmsTrackingErrM)}</td>
        <td>${esc(r.flightOutcome)}</td>
      </tr>
    `
  ).join('\n');

  const fortressBreakRows = DRONE_FORTRESS_BREAKAGES.map(
    (b) => `
      <tr>
        <td class="fw6">${esc(b.symptom)}</td>
        <td>${esc(b.cause)}</td>
        <td>${esc(b.fix)}</td>
      </tr>
    `
  ).join('\n');

  const simCompareRows = DRONE_SIM_COMPARE.map(
    (s) => `
      <tr>
        <td class="fw6">${esc(s.dimension)}</td>
        <td>${esc(s.gazeboFortress)}</td>
        <td>${esc(s.mujoco)}</td>
      </tr>
    `
  ).join('\n');

  const pidTuneRows = PID_CASCADE_TUNING_TABLE.map(
    (p) => `
      <tr>
        <td class="fw6">${esc(p.loopLevel)}</td>
        <td class="mono">${esc(p.inputError)}</td>
        <td>${esc(p.outputCommand)}</td>
        <td class="mono">${esc(p.rateHz)}</td>
        <td>${esc(p.tuningRule)}</td>
      </tr>
    `
  ).join('\n');

  const rlSpaceRows = DRONE_RL_OBS_ACTION.map(
    (s) => `
      <tr>
        <td class="fw6">${esc(s.signal)}</td>
        <td class="mono">${esc(s.shape)}</td>
        <td class="mono">${esc(s.unit)}</td>
        <td>${esc(s.rangeOrNorm)}</td>
      </tr>
    `
  ).join('\n');

  const rewardRows = DRONE_RL_REWARD_TERMS.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.term)}</td>
        <td class="mono">${esc(r.formula)}</td>
        <td class="mono">${esc(r.weight)}</td>
        <td>${esc(r.purpose)}</td>
      </tr>
    `
  ).join('\n');

  const drRows = DRONE_DOMAIN_RAND.map(
    (d) => `
      <tr>
        <td class="fw6">${esc(d.parameter)}</td>
        <td class="mono">${esc(d.nominal)}</td>
        <td class="mono">${esc(d.randomizedRange)}</td>
        <td>${esc(d.whyItMatters)}</td>
      </tr>
    `
  ).join('\n');

  const rlFailRows = DRONE_RL_FAILURES.map(
    (f) => `
      <tr>
        <td class="fw6">${esc(f.symptom)}</td>
        <td>${esc(f.cause)}</td>
        <td>${esc(f.fix)}</td>
      </tr>
    `
  ).join('\n');

  const hardwareTierRows = DRONE_HARDWARE_TIERS.map(
    (t) => `
      <tr>
        <td class="fw6">${esc(t.stage)}</td>
        <td>${esc(t.rigOrPlatform)}</td>
        <td>${esc(t.sensorsAndActuators)}</td>
        <td>${esc(t.containmentAndSafety)}</td>
        <td>${esc(t.purpose)}</td>
      </tr>
    `
  ).join('\n');

  const bomRows = DRONE_BOM_PARTS.map(
    (b) => `
      <tr>
        <td class="fw6">${esc(b.subsystem)}</td>
        <td>${esc(b.partType)}</td>
        <td>${esc(b.keySpec)}</td>
        <td class="mono">${esc(b.interfaceBus)}</td>
      </tr>
    `
  ).join('\n');

  const gapRows = DRONE_SIM_REAL_GAPS.map(
    (g) => `
      <tr>
        <td class="fw6">${esc(g.metric)}</td>
        <td class="mono">${esc(g.nominalSimValue)}</td>
        <td class="mono">${esc(g.thrustStandOrBenchValue)}</td>
        <td>${esc(g.physicalCause)}</td>
        <td>${esc(g.calibrationFix)}</td>
      </tr>
    `
  ).join('\n');

  const pegasusFailRows = PEGASUS_ISAAC_BREAKAGES.map(
    (f) => `
      <tr>
        <td class="fw6">${esc(f.symptom)}</td>
        <td>${esc(f.cause)}</td>
        <td>${esc(f.fix)}</td>
      </tr>
    `
  ).join('\n');

  const windReportRows = WIND_TUNNEL_REPORT_DATA.map(
    (w) => `
      <tr>
        <td class="fw6 mono">${esc(w.windSpeedMS)}</td>
        <td class="mono">${esc(w.pidErrM)}</td>
        <td class="mono">${esc(w.pidPlusNnErrM)}</td>
        <td class="mono">${esc(w.rlPolicyErrM)}</td>
        <td class="mono">${esc(w.gatesCleared)}</td>
      </tr>
    `
  ).join('\n');

  const rubricRows = GUST_RIDER_RUBRIC.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.criterion)}</td>
        <td>${esc(r.details)}</td>
        <td class="num mono fw6">${r.points}</td>
      </tr>
    `
  ).join('\n');

  const resourceLinks = GUST_RIDER_RESOURCES.map(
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
    <header class="card header-card blueprint-header" id="gr-overview">
      <span class="screw tl" aria-hidden="true"></span>
      <span class="screw tr" aria-hidden="true"></span>
      <span class="screw bl" aria-hidden="true"></span>
      <span class="screw br" aria-hidden="true"></span>

      <div class="header-top">
        <div class="header-copy">
          <div class="kicker-line">
            <span class="node-dot" aria-hidden="true"></span>
            <span class="mono">PROJECT 2 OF 4 &middot; DRONE (&rarr; MOBILE ROBOT DONE &rarr; ARM &rarr; HUMANOID)</span>
          </div>
          <h1>Gust Rider &mdash; Build a Quadcopter That Flies Gates Through Wind</h1>
          <p class="subtitle">Theme: <strong>Control under disturbance.</strong> Air pushes back with speed squared, wind gusts shove the quadcopter sideways, motors lag, and an untuned PID crashes in a second. Fly a 5-gate 3D outdoor course across steady wind, gusts, and turbulence from Python 6-DoF to <strong>Pegasus Simulator / Isaac Lab</strong>.</p>
        </div>
        <div class="header-svg-wrap">
          ${svgGustHeaderMotif()}
        </div>
      </div>

      <table class="prop-table" aria-label="Project metadata">
        <tbody>
          ${propRows}
        </tbody>
      </table>
    </header>

    <!-- THE BIG PICTURE -->
    <section class="card mindmap-card" id="gr-big-picture">
      <span class="screw tl" aria-hidden="true"></span>
      <span class="screw tr" aria-hidden="true"></span>
      <div class="section-head">
        <span class="part-num mono">00</span>
        <h2>The Big Picture &middot; 5-Gate Wind Course &amp; Locked Contract</h2>
      </div>
      <p class="lead">Your quadcopter keeps the <strong>exact same sensor suite in every world</strong>: an IMU, a barometer/altitude estimate, and a downward/forward camera. Every downstream node speaks one locked contract as the mission flies through <strong>5 height-varying gates</strong>, skirts pylons, picks up an air-sample pod at Gate 4, and returns safely to the Home Pad.</p>

      ${renderFigure(svgGustMindMap(), 'Illustration — Whole-project mind map uniting drag/PID physics, ROS 2 Humble, Fortress X3, MuJoCo, Cascaded PID, Residual NN, RL + Safety Shield, Thrust Stand, and Pegasus/Isaac Lab.')}
      ${renderFigure(svgGustWindCourseMap(), 'Illustration — Top-down (X–Y) and side-view elevation (X–Z) outdoor 5-gate course showing gate heights, wind shears, obstacles, minimum-drag corridor, and air-sample recovery.')}
      ${renderFigure(svgGustDataFlow(), 'Illustration — Closed-loop flight architecture connecting dynamics_node/hardware, state_estimator, PID/RL, SafetyShield, RViz2, and PySide6 GUI.')}
      ${renderFigure(svgGustStaircase(), 'Illustration — Difficulty progression staircase from aerodynamics & PID math (Part 0) to Isaac Sim + Pegasus / Isaac Lab (Part 10).')}

      <h3>5-Gate Course &amp; Changing Wind Field Layout</h3>
      <table class="data-table">
        <thead>
          <tr>
            <th>Gate</th>
            <th>Center (x, y, z)</th>
            <th>Opening</th>
            <th>Wind Field Hazard</th>
            <th>Pass Condition</th>
          </tr>
        </thead>
        <tbody>
          ${gateRows}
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
    <section class="card" id="gr-ai-guide">
      <div class="section-head">
        <span class="part-num mono">01</span>
        <h2>How to Use AI Like an Engineer (Contract-First &amp; Playbook)</h2>
      </div>
      <div class="callout-info">
        <strong>Rule of Flight Control:</strong> Never ask an AI to "write a drone project." A flight loop crashes in under a second when coordinate frames (<code>FLU</code> vs <code>FRD</code>) or motor ordering drift by one sign. Define your contracts first, tune one inner loop at a time, and save every prompt + verification output in <code>PROMPTS.md</code>.
      </div>
      ${renderCode('Locked Repository Layout & PROMPTS.md Discipline', `gust_rider/
├── contracts/topics.py        # Locked topics: /cmd_vel, /cmd_attitude, /wind, /motor_cmd, /gate_status
├── core/aero_physics.py       # Pure NumPy 6-DoF drag, motor lag & hover (ZERO ROS imports)
├── core/cascaded_pid.py       # Pos -> Vel -> Att -> Rate + anti-windup + Wind A* route
├── core/safety_shield.py      # Hard thrust/rate/tilt & /estop clipper
├── worlds/                    # python_sim.py | ros2_nodes/ | fortress_x3/ | mujoco_env/ | isaac_lab/
├── models/                    # residual_aero_nn.pt & gust_rider_ppo.onnx
└── PROMPTS.md                 # Every prompt + pasted terminal/PlotJuggler proof`)}

      <h3>Any AI Problem &amp; Solution Playbook (Control Under Disturbance)</h3>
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
    <section class="card checklist-card" id="gr-checklist">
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
    <section class="card" id="gr-part-0">
      <div class="section-head">
        <span class="part-num mono">Part 0</span>
        <h2>Aerodynamics &amp; PID Primer &middot; Why Wind Makes Loops Crash</h2>
      </div>
      <p class="lead"><strong>Plain-English Physics:</strong> Four spinning propellers must push down enough air to beat gravity while tilting into invisible walls of wind. Because <strong>air drag grows with the square of speed</strong> and electric motors cannot jump RPM instantly, an aggressive controller chases yesterday's error until it flips.</p>

      ${renderFigure(svgPart0QuadForcesAndDrag(), 'Illustration — Quadcopter free-body forces, quadratic vs linear rotor drag curve, and asymmetric motor lag + LiPo battery sag.')}

      <div class="concept-grid">
        <div class="concept-item">
          <h3>1. Thrust &prop; &omega;&sup2; &amp; Hover Balance</h3>
          <p><code>T<sub>i</sub> = k<sub>T</sub> &middot; &omega;<sub>i</sub>&sup2;</code>. <em>Analogy:</em> Like rowing twice as fast pushing four times harder against water. At hover, all four props balance weight: <code>4 &middot; k<sub>T</sub> &middot; &omega;<sub>hover</sub>&sup2; = m &middot; g</code>.</p>
        </div>
        <div class="concept-item">
          <h3>2. Reaction Torque &amp; Yaw</h3>
          <p><code>&tau;<sub>z</sub> = k<sub>Q</sub>(&omega;<sub>0</sub>&sup2; + &omega;<sub>1</sub>&sup2; &minus; &omega;<sub>2</sub>&sup2; &minus; &omega;<sub>3</sub>&sup2;)</code>. <em>Analogy:</em> Spinning two blenders clockwise and two counter-clockwise cancels body twist; imbalance spins yaw.</p>
        </div>
        <div class="concept-item">
          <h3>3. Quadratic Body Drag</h3>
          <p><code>F<sub>drag</sub> = &minus;&frac12;&rho; C<sub>d</sub> A |v<sub>rel</sub>| v<sub>rel</sub></code>, where <code>v<sub>rel</sub> = v &minus; w<sub>wind</sub></code>. <em>Analogy:</em> Sticking your hand out a car window—double the wind speed and the backward shove jumps <strong>4&times;</strong>.</p>
        </div>
        <div class="concept-item">
          <h3>4. Linear Rotor Drag</h3>
          <p><code>F<sub>rotor</sub> = &minus;d<sub>1</sub> &middot; v<sub>rel</sub></code>. <em>Analogy:</em> Sideways motion bends spinning propeller disks back slightly like an umbrella catching a breeze even at slow walking speed.</p>
        </div>
        <div class="concept-item">
          <h3>5. Motor Lag &amp; Battery Sag</h3>
          <p><code>&omega;&dot; = (&omega;<sub>cmd</sub> &minus; &omega;) / &tau;<sub>m</sub></code> plus lower max RPM as battery voltage <code>V<sub>bat</sub></code> drops. <em>Analogy:</em> Pressing a car gas pedal takes a beat to spool up, and an empty battery weakens every hill climb.</p>
        </div>
        <div class="concept-item">
          <h3>6. PID Overshoot &amp; Integral Windup</h3>
          <p>Motor lag delays braking so P overshoots past the gate; meanwhile, if thrust hits 100% in a headwind, the I-term keeps piling up huge numbers (<strong>windup</strong>). <em>Analogy:</em> Holding the accelerator floored at a red light and forgetting to let off when it turns green.</p>
        </div>
      </div>

      ${renderStep(
        'Step 0.1 · Build & Verify Core Quadcopter Physics Equations',
        'Create <code>core/aero_physics.py</code> (pure NumPy) computing hover rotor speed <code>&omega;<sub>hover</sub></code>, quadratic + linear rotor drag against 3D wind, asymmetric motor lag, and conditional anti-windup.',
        'Tell AI: "Write core/aero_physics.py in pure NumPy with quadratic_drag(), motor_lag_step(), and pid_anti_windup(). Simulate a 1 m altitude step with and without anti-windup under motor saturation."',
        'With windup protection enabled, a 1 m step settles cleanly below 10% overshoot instead of slamming past 1.3 m.'
      )}

      ${renderCode('Part 0 · Pure-NumPy Quadratic Drag, Motor Lag & Anti-Windup', `import numpy as np

def aero_drag_force(vel, wind, rho=1.225, cd=1.1, area=0.055, d_rotor=0.14):
    v_rel = vel - wind
    speed = float(np.linalg.norm(v_rel))
    return -0.5 * rho * cd * area * speed * v_rel - d_rotor * v_rel

def motor_lag_step(omega, omega_cmd, dt, tau_up=0.025, tau_down=0.045):
    tau = tau_up if omega_cmd >= omega else tau_down
    alpha = dt / (tau + dt)
    return omega + alpha * (omega_cmd - omega)`)}

      ${renderCheckpoint('python3 core/aero_physics.py', 'Prints 4× drag growth when wind doubles (3→6 m/s) and confirms anti-windup cuts overshoot <10%.')}
      ${renderQuestion('Why does doubling a crosswind from 3 m/s to 6 m/s force the quadcopter to tilt much harder than twice the angle?', 'Quadratic drag grows with speed squared (|v_rel|·v_rel), so 2× relative wind produces 4× lateral force that horizontal thrust (T·sinθ) must fight.')}
      ${renderHardMode('Add a voltage-sag multiplier (V_bat / 12.6) to motor max thrust and measure how hover throttle climbs over a flight.')}
    </section>

    <!-- PART 1 -->
    <section class="card" id="gr-part-1">
      <div class="section-head">
        <span class="part-num mono">Part 1</span>
        <h2>Python Simulator &middot; 3-DoF &rarr; 6-DoF Quadcopter With Wind</h2>
      </div>
      <p class="lead">Build your deterministic quadcopter physics engine in pure Python (<strong>zero ROS imports</strong>). Start with a 3-DoF vertical + horizontal plane testbed to verify drag and tilt-thrust coupling, then unlock full <strong>6-DoF rigid-body dynamics</strong> with live position, attitude, and 4-motor command plots.</p>

      ${renderFigure(svgPart1PythonQuadSim(), 'Illustration — Part 1 pure-Python 6-DoF quadrotor trajectory in 4 m/s crosswind alongside live roll attitude and 4 motor speeds.')}

      ${renderStep(
        'Step 1.1 · 6-DoF Rigid-Body + Wind WorldAdapter',
        'Write <code>worlds/python_sim.py</code> with <code>reset()</code>, <code>step(motor_cmd, wind_vec)</code>, and <code>read_sensors()</code> returning noisy <code>/imu/data</code>, <code>/baro/altitude</code>, and synthetic gate camera corners.',
        'Tell AI: "Implement worlds/python_sim.py simulating 6-DoF quadrotor kinematics, X-configuration mixer, quadratic + rotor drag, motor lag, and live Matplotlib 3-panel plots (pos, attitude, motors). Zero ROS imports."',
        'Live plot clearly shows the quad banking ~14° into a 4 m/s crosswind while downwind motors M0/M3 work harder than M1/M2.'
      )}

      <div class="split-two">
        ${renderCapture('Part 1 Matplotlib 6-DoF live plot showing drone path, pitch/roll angle, and 4 motor commands under a wind gust.')}
        <div>
          ${renderCheckpoint('python3 -m worlds.python_sim --wind 4.0 --steps 500', 'Runs >500 Hz headless, saves <code>logs/part1_flight.csv</code>, and shows drift dropping when drag compensation is enabled.')}
          ${renderQuestion('Why build 3-DoF planar dynamics first before 6-DoF quaternion rotation?', 'Planar X–Z flight isolates thrust tilt (T·sinθ) and quadratic drag cleanly without quaternion sign bugs masking tuning errors.')}
        </div>
      </div>
      ${renderHardMode('Add a spatially varying wind gust box between x = 9 m and x = 15 m matching the Gate 3 Canyon Shear zone.')}
    </section>

    <!-- PART 2 -->
    <section class="card" id="gr-part-2">
      <div class="section-head">
        <span class="part-num mono">Part 2</span>
        <h2>ROS 2 Humble Nodes &middot; 5 Nodes, /wind &amp; RViz2 Gate Course</h2>
      </div>
      <p class="lead">Split your Python drone cleanly into five <strong>ROS 2 Humble</strong> nodes under <code>worlds/ros2_nodes/</code>: <code>dynamics_node</code>, <code>state_estimator</code>, <code>pid_controller</code>, <code>wind_node</code>, and <code>gate_judge</code>. Lock every topic and visualize the drone, flight trail, wind arrows, and 5 height-varying gates inside <strong>RViz2</strong>.</p>

      ${renderFigure(svgPart2RvizDroneMock(), 'Illustration — RViz2 scene displaying the X3 drone model, /odom trail Path, /wind MarkerArray arrows, and the 5 colored 3D height gates.')}

      ${renderStep(
        'Step 2.1 · Five ROS 2 Nodes + RViz2 Wind & Gate Launch',
        'Create <code>dynamics_node</code> (250 Hz physics), <code>wind_node</code> (publishes <code>/wind</code> as <code>geometry_msgs/Vector3Stamped</code> + wind <code>MarkerArray</code>), <code>state_estimator</code>, <code>pid_controller</code>, and <code>gate_judge</code>.',
        'Tell AI: "Write 5 ROS 2 Humble rclpy nodes matching contracts/topics.py (/cmd_vel, /cmd_attitude, /imu/data, /odom, /motor_cmd, /wind Vector3Stamped, /gate_status) plus a launch file opening RViz2 with trail Path, wind arrows, and 5 gates."',
        'RViz2 displays the flying quadcopter, glowing flight trail, live red/orange wind arrows rotating with gusts, and gates turning green as passed.'
      )}

      <div class="split-two">
        ${renderCapture('Part 2 RViz2 screenshot showing drone URDF, blue /odom flight trail, orange /wind MarkerArray arrows, and 5 gates.')}
        <div>
          ${renderCheckpoint('ros2 topic echo /wind --once && ros2 topic echo /gate_status --once', '<code>/wind</code> streams <code>geometry_msgs/Vector3Stamped</code> at 50 Hz; <code>/gate_status</code> increments as gates clear.')}
          ${renderQuestion('Why keep wind_node separate from dynamics_node?', 'Separating /wind lets the GUI "Gust" button, scripted turbulence, and RViz2 wind arrows share one clean truth topic.')}
        </div>
      </div>
      ${renderHardMode('Add a camera projection overlay publishing bounding boxes of the next gate seen by /camera/image_raw.')}
    </section>

    <!-- PART 3 -->
    <section class="card" id="gr-part-3">
      <div class="section-head">
        <span class="part-num mono">Part 3</span>
        <h2>Gazebo Fortress &middot; X3 Multicopter, LiftDrag &amp; Wind Table</h2>
      </div>
      <p class="lead">Swap in <strong>Gazebo Fortress</strong> (<code>ign gazebo</code> + <code>ros-humble-ros-gz</code>) using the official <strong>X3 quadrotor</strong> multicopter demo world. Enable verified Fortress motor, velocity control, lift-drag, and wind plugins, then record a controlled step-response experiment across <code>0 / 3 / 6 m/s</code> winds.</p>

      ${renderFigure(svgPart3FortressWind(), 'Illustration — Verified Gazebo Fortress X3 plugins (MulticopterMotorModel, MulticopterVelocityControl, LiftDrag, WindEffects) and 0/3/6 m/s step response curves.')}

      ${renderCode('Part 3 · Verified Gazebo Fortress X3 Multicopter & Wind SDF Snippet', `<!-- 1. Rotor physics (repeat 0..3 with CCW/CW alternating turningDirection) -->
<plugin filename="ignition-gazebo-multicopter-motor-model-system"
        name="ignition::gazebo::systems::MulticopterMotorModel">
  <robotNamespace>X3</robotNamespace><jointName>rotor_0_joint</jointName>
  <linkName>rotor_0</linkName><turningDirection>ccw</turningDirection>
  <timeConstantUp>0.0125</timeConstantUp><timeConstantDown>0.025</timeConstantDown>
  <motorConstant>8.54858e-06</motorConstant><momentConstant>0.016</momentConstant>
</plugin>
<!-- 2. Velocity control + 3. Aerodynamic LiftDrag + 4. WindEffects -->
<plugin filename="ignition-gazebo-multicopter-control-system"
        name="ignition::gazebo::systems::MulticopterVelocityControl"/>
<plugin filename="ignition-gazebo-lift-drag-system"
        name="ignition::gazebo::systems::LiftDrag">
  <air_density>1.2041</air_density><cda>0.04</cda><area>0.055</area><link_name>base_link</link_name>
</plugin>
<plugin filename="ignition-gazebo-wind-effects-system"
        name="ignition::gazebo::systems::WindEffects"/>`)}

      <h3>Gazebo Fortress Step-Response Experiment Table (With &amp; Without Drag, 0 / 3 / 6 m/s Wind)</h3>
      <table class="data-table">
        <thead>
          <tr>
            <th>Run Condition</th>
            <th>Drag Plugin</th>
            <th>Wind Speed</th>
            <th>1 m Step Overshoot</th>
            <th>RMS Tracking Err</th>
            <th>Observed Flight Behavior</th>
          </tr>
        </thead>
        <tbody>
          ${fortressRows}
        </tbody>
      </table>

      <h3>Four Common Gazebo Fortress X3 Failures</h3>
      <table class="data-table">
        <thead><tr><th>Symptom</th><th>Root Cause</th><th>Exact Fix</th></tr></thead>
        <tbody>${fortressBreakRows}</tbody>
      </table>

      ${renderStep(
        'Step 3.1 · Bridge Fortress X3 to Your Exact ROS 2 Contract',
        'Launch the Gazebo Fortress X3 world with our 5 gates, enable <code>/X3/enable</code>, bridge <code>/cmd_vel</code>, <code>/imu/data</code>, <code>/odom</code>, and <code>/motor_cmd</code> via <code>ros_gz_bridge</code>, and fill all four rows of the drag/wind experiment table.',
        'Tell AI: "Write launch/fortress_x3_wind.launch.py spawning X3 with MulticopterMotorModel, MulticopterVelocityControl, LiftDrag, and WindEffects plugins plus ros_gz_bridge to our exact contracts."',
        'With LiftDrag off, X3 coasts sideways like ice in zero gravity; turning LiftDrag + 6 m/s WindEffects on produces realistic wind-induced drift.'
      )}

      <div class="split-two">
        ${renderCapture('Part 3 Gazebo Fortress X3 flying through the 5 colored gates under 6 m/s wind.')}
        <div>
          ${renderCheckpoint('ros2 launch gust_rider fortress_x3_wind.launch.py', 'Bridges X3 telemetry smoothly; logs 0/3/6 m/s step curves for the experiment table.')}
          ${renderQuestion('Why does disabling LiftDrag make a quadcopter dangerously misleading in calm air?', 'Without aerodynamic drag, tilting back to level leaves the quad gliding forever with zero air resistance—giving false confidence in weak braking gains.')}
        </div>
      </div>
      ${renderHardMode('Script automated 3 m/s and 6 m/s gust sweeps in SDF to generate the exact baseline CSV before switching to MuJoCo.')}
    </section>

    <!-- PART 4 -->
    <section class="card" id="gr-part-4">
      <div class="section-head">
        <span class="part-num mono">Part 4</span>
        <h2>MuJoCo &middot; Menagerie Quadrotor With Fluid &amp; Wind Drag</h2>
      </div>
      <p class="lead">Verify your flight controller on a second independent physics engine: load a verified <strong>MuJoCo Menagerie</strong> quadrotor (<code>skydio_x2</code> or <code>bitcraze_crazyflie_2</code>) with MuJoCo's built-in <strong>fluid density, viscosity, and ambient wind vector</strong>, running the exact same controller with zero code changes.</p>

      ${renderFigure(svgPart4MujocoFluid(), 'Illustration — MuJoCo Menagerie quadrotor MJCF fluid/wind model running the identical ROS 2/Python controller at 5,000+ FPS.')}

      ${renderCode('Part 4 · Verified MuJoCo Fluid Drag & Dynamic Wind XML Options', `<mujoco model="gust_rider_x2">
  <option timestep="0.002" density="1.225" viscosity="0.00002" wind="3.0 0.0 0.0"/>
  <!-- At runtime in Python (live gust injection from /wind topic): -->
  <!-- model.opt.wind[:] = [wx_gust, wy_gust, wz_gust] -->
  <worldbody>
    <body name="x2_body" pos="0 0 0.3">
      <geom type="box" size="0.14 0.14 0.03" fluidshape="ellipsoid" fluidcoef="0.5 0.25 1.5 1.0 1.0"/>
    </body>
  </worldbody>
</mujoco>`)}

      <h3>Gazebo Fortress vs. MuJoCo Aerodynamics Comparison</h3>
      <table class="data-table">
        <thead>
          <tr><th>Aspect</th><th>Gazebo Fortress (X3)</th><th>MuJoCo (Menagerie X2 / Crazyflie 2)</th></tr>
        </thead>
        <tbody>${simCompareRows}</tbody>
      </table>

      ${renderStep(
        'Step 4.1 · Cross-Verify Hover & 3 m/s Step Response in MuJoCo',
        'Load <code>skydio_x2</code> (or <code>bitcraze_crazyflie_2</code>) inside <code>worlds/mujoco_env/quad_world.py</code>, set <code>density=1.225</code>, inject live <code>/wind</code> into <code>model.opt.wind</code>, and run your Part 3 step test.',
        'Tell AI: "Write worlds/mujoco_env/quad_world.py wrapping MuJoCo Menagerie skydio_x2 with option density/viscosity/wind so our exact same controller runs through the 5 gates at >5,000 FPS headless."',
        'MuJoCo matches Gazebo hover throttle within ±2% and reproduces the ~10° crosswind tilt and overshoot trend.'
      )}

      <div class="split-two">
        ${renderCapture('Part 4 MuJoCo Menagerie quadrotor clearing Gate 3 with live wind arrow overlay.')}
        <div>
          ${renderCheckpoint('python3 -m worlds.mujoco_env.quad_world --wind 3.0 --verify-compare', 'Prints Gazebo-vs-MuJoCo hover & 1 m step table within tolerance.')}
          ${renderQuestion('Why does setting density="0" inside MuJoCo disable quadratic drag even if wind="5 0 0" is non-zero?', 'Because MuJoCo scales ellipsoid quadratic aerodynamic forces directly by fluid density ρ; zero density makes air massless.')}
        </div>
      </div>
      ${renderHardMode('Add a 1st-order low-pass motor filter on actuator commands inside MuJoCo so its motor lag matches Part 3 X3 exactly.')}
    </section>

    <!-- PART 5 -->
    <section class="card" id="gr-part-5">
      <div class="section-head">
        <span class="part-num mono">Part 5</span>
        <h2>Classical Baseline &middot; Cascaded PID, Wind A* &amp; Step Tuning</h2>
      </div>
      <p class="lead">Build your deterministic engineering baseline: a <strong>4-stage Cascaded PID</strong> (<code>Position &rarr; Velocity &rarr; Attitude &rarr; Body Rate</code>) with conditional anti-windup, hover + quadratic drag feed-forward, and a <strong>3D Wind-Cost Weighted A*</strong> planner dodging obstacles and fierce cross-gusts.</p>

      ${renderFigure(svgPart5CascadedPid(), 'Illustration — 4-loop Cascaded PID block diagram (with anti-windup and drag/NN feed-forward) plus 1.0 m step-response curve meeting the <10% overshoot gate.')}

      <h3>Systematic Inner-to-Outer PID Tuning Table (Never Tune Outside-In!)</h3>
      <table class="data-table">
        <thead>
          <tr>
            <th>Loop Level</th>
            <th>Input Error</th>
            <th>Output Command</th>
            <th>Rate</th>
            <th>How to Tune Systematically</th>
          </tr>
        </thead>
        <tbody>${pidTuneRows}</tbody>
      </table>

      ${renderStep(
        'Step 5.1 · Tune Inner-to-Outer Loops & Fly Steady Gates',
        'Implement <code>core/cascaded_pid.py</code> with anti-windup clamping and drag feed-forward, run a 1.0 m step-response autotest tuning until overshoot is <strong>&lt; 10%</strong>, then couple it to 3D Wind-Cost A* and the Air-Sample Gate FSM.',
        'Tell AI: "Implement 4-loop CascadedPID with conditional anti-windup and quadratic drag feed-forward in core/cascaded_pid.py, plus a 1 m step-response script logging overshoot %, settling time, and RMS tracking error."',
        '1 m step overshoot drops below 10%, and the classical quadcopter clears ≥ 4 / 5 gates in steady 3 m/s wind cleanly.'
      )}

      <div class="split-two">
        ${renderCapture('Part 5 step-response plot proving <10% overshoot + ≥4/5 steady gate flight trace.')}
        <div>
          ${renderCheckpoint('python3 scripts/eval_classical_pid.py --wind steady_3ms', 'Prints 1 m step overshoot &lt; 10%, RMS error, and steady gates ≥ 4 / 5 PASS.')}
          ${renderQuestion('Why MUST you tune the innermost body-rate loop BEFORE touching outer position gains?', 'Outer position commands rely on attitude responding crisply—if the inner rate loop wobbles or lags, high position Kp only amplifies crashes.')}
        </div>
      </div>
      ${renderHardMode('Sweep 6 m/s gusts and log the exact failure points where plain PID clips a gate frame—this creates your Part 6/7 baseline!')}
    </section>

    <!-- PART 6 -->
    <section class="card" id="gr-part-6">
      <div class="section-head">
        <span class="part-num mono">Part 6</span>
        <h2>Residual Aerodynamics Neural Net &middot; Feed-Forward Wind Correction</h2>
      </div>
      <p class="lead">Simple quadratic equations miss wake turbulence, blade flapping, and ground swirl near gates. Train a compact PyTorch <strong>Residual Aerodynamics MLP/TCN</strong> on flight logs to predict <strong>ONLY the unmodeled residual force &amp; torque</strong> (<code>&Delta;F<sub>res</sub>, &Delta;&tau;<sub>res</sub></code>) and feed it directly into your Part 5 controller.</p>

      ${renderFigure(svgPart6ResidualNn(), 'Illustration — Residual Aerodynamics NN pipeline predicting ΔF_res from state + motor commands, cutting force error vs physics-only on unseen wind.')}

      <div class="ruthless-box">
        <strong>CRITICAL RULE — TRAIN ON RESIDUALS + STRICTLY UNSEEN WIND SPLITS:</strong><br/>
        1. Predict <code>F<sub>res</sub> = m&middot;a<sub>imu,world</sub> &minus; F<sub>thrust_model</sub> &minus; F<sub>quad_drag</sub></code>—never predict total gravity+thrust or changing battery weight breaks everything.<br/>
        2. Hold out <strong>completely unseen wind gust &amp; Dryden turbulence profiles</strong> for testing; random frame splits leak the exact gust trajectory and fake 99% accuracy!
      </div>

      ${renderStep(
        'Step 6.1 · Train Residual Force/Torque Net & Plug Into Feed-Forward',
        'Collect 15–20 diverse wind flights, train a spectral-normalized 3-layer MLP mapping <code>[v_body, q_att, &omega;, motor_cmd] &rarr; [&Delta;F_x, &Delta;F_y, &Delta;F_z, &Delta;&tau;_z]</code>, publish on <code>/nn_residual_force</code>, and inject into Part 5 Velocity FF.',
        'Tell AI: "Write ml/train_residual_aero.py predicting ONLY residual aerodynamic force/torque from state + motor_cmd on flight logs, split strictly by unseen wind profile, and plot physics-only vs physics+NN force RMSE."',
        'On unseen wind profiles, physics+NN cuts force prediction RMSE by >40% and trims PID gust tracking error noticeably.'
      )}

      <div class="split-two">
        ${renderCapture('Part 6 plot comparing Physics-Only vs Physics + Residual NN force error on unseen wind gusts.')}
        <div>
          ${renderCheckpoint('python3 ml/train_residual_aero.py --eval-unseen-wind', 'Force RMSE drops sharply below physics-only baseline; PID+NN beats Part 5 plain PID.')}
          ${renderQuestion('Why does injecting the NN prediction as a feed-forward correction keep flight safer than letting a neural net replace the entire PID?', 'If the NN hits a weird outlier, bounded feed-forward leaves the deterministic Cascaded PID stability loop intact to catch the drone.')}
        </div>
      </div>
      ${renderHardMode('Apply Spectral Normalization to linear layers (Lipschitz bound) so NN force output never spikes unbounded outside training wind speeds.')}
    </section>

    <!-- PART 7 -->
    <section class="card" id="gr-part-7">
      <div class="section-head">
        <span class="part-num mono">Part 7</span>
        <h2>RL "Gust Rider" (PPO / SAC) &amp; Safety Shield Clipper</h2>
      </div>
      <p class="lead">Train a <strong>Stable-Baselines3 PPO or SAC</strong> policy outputting collective thrust and desired body rates (<code>[T<sub>coll</sub>, &omega;<sub>x</sub>, &omega;<sub>y</sub>, &omega;<sub>z</sub>]</code>) across a <strong>4-stage wind curriculum</strong> with full Domain Randomization, wrapped inside a hard <strong>Safety Shield</strong>, beating Part 5 PID + NN on gusty courses.</p>

      ${renderFigure(svgPart7RlDroneLoop(), 'Illustration — Gust Rider PPO/SAC RL loop with hard Safety Shield action clipper and 4-stage calm-to-gust curriculum.')}

      <h3>RL Observation &amp; Action Contract</h3>
      <table class="data-table rl-space-table">
        <thead><tr><th>Signal</th><th>Dims</th><th>Units</th><th>Normalization / Role</th></tr></thead>
        <tbody>${rlSpaceRows}</tbody>
      </table>

      <h3>Reward Engineering (Progress &amp; Smoothness Without Reward Hacking)</h3>
      <table class="data-table">
        <thead><tr><th>Reward Term</th><th>Formula</th><th>Weight</th><th>Purpose</th></tr></thead>
        <tbody>${rewardRows}</tbody>
      </table>

      <h3>Domain Randomization Ranges</h3>
      <table class="data-table">
        <thead><tr><th>Parameter</th><th>Nominal</th><th>Randomized Range</th><th>Real-World Transfer Reason</th></tr></thead>
        <tbody>${drRows}</tbody>
      </table>

      <h3>What Breaks in Drone RL Training</h3>
      <table class="data-table">
        <thead><tr><th>Failure Symptom</th><th>Root Cause</th><th>Exact Fix</th></tr></thead>
        <tbody>${rlFailRows}</tbody>
      </table>

      ${renderStep(
        'Step 7.1 · Curriculum RL + Hard Safety Shield Clipper',
        'Wrap your environment in <code>core/safety_shield.py</code> (<code>T &isin; [0.18, 0.92]</code>, <code>|&omega;<sub>xy</sub>| &le; 4.5 rad/s</code>, <code>/estop</code> &amp; tilt recovery), train SB3 PPO/SAC through <code>Hover &rarr; Waypoint &rarr; 5 Gates &rarr; Wind Gusts</code>, and benchmark against Part 5 PID + NN.',
        'Tell AI: "Write rl/train_gust_rider.py using Stable-Baselines3 PPO with our 4-stage curriculum, Domain Randomization (mass, k_T, CdA, motor_lag, wind), and mandatory SafetyShield wrapper. Benchmark against Part 5 PID+NN."',
        'Gust Rider clears ≥ 4/5 steady gates and ≥ 3/5 (typically 4/5) 6 m/s gusty gates while reducing RMS error below Part 5 PID+NN.'
      )}

      <div class="split-two">
        ${renderCapture('Part 7 TensorBoard reward curve across curriculum stages + terminal comparison beating Part 5 PID+NN.')}
        <div>
          ${renderCheckpoint('python3 rl/eval_gust_rider.py --wind unseen_gusts --episodes 20', 'Passes ≥ 4/5 steady and ≥ 3/5 gust gates; beats Part 5 PID+NN RMS tracking error.')}
          ${renderQuestion('Why output collective thrust + body rates [T, p, q, r] instead of 4 raw motor PWMs directly?', 'Outputting thrust + body rates lets the fast 400 Hz rate controller handle motor-lag imbalance cleanly, making sim-to-real transfer dramatically easier.')}
        </div>
      </div>
      ${renderHardMode('Evaluate with and without optional wind/residual force observation inputs to quantify how much Part 6 estimation helps PPO.')}
    </section>

    <!-- PART 8 -->
    <section class="card" id="gr-part-8">
      <div class="section-head">
        <span class="part-num mono">Part 8</span>
        <h2>Visualization &amp; Flight Dashboard &middot; Live Sliders &amp; "Gust" Button</h2>
      </div>
      <p class="lead">Build your ground control cockpit: save a clean <strong>RViz2</strong> view and a <strong>PlotJuggler</strong> layout (position error, attitude, 4 motor commands), then build a <strong>PySide6</strong> dashboard displaying the 3D path, live wind arrow, real-time <strong>PID gain sliders</strong>, motor bars, gate scoreboard, and a working <strong>"Gust"</strong> trigger button.</p>

      ${renderFigure(svgPart8DroneDashboard(), 'Illustration — Custom PySide6 Flight Cockpit with 3D trajectory view, live wind arrow, 4 motor bars, live PID sliders, gate scoreboard, and Gust/E-Stop buttons.')}

      ${renderStep(
        'Step 8.1 · PySide6 Cockpit + Live Parameter Sliders + Gust Trigger',
        'Save <code>config/rviz_gust_rider.rviz</code> and <code>config/plotjuggler_flight.xml</code>, then build <code>ui/flight_dashboard.py</code> using a background <code>QThread</code> for <code>rclpy</code> so PID slider drags update running node parameters smoothly without freezing Qt.',
        'Tell AI: "Build ui/flight_dashboard.py in PySide6 + pyqtgraph with 3D flight trail, rotating wind arrow, live PID gain sliders pushing ROS 2 parameters, 4 motor bars, gate scoreboard, E-STOP, and a Gust button publishing /wind spikes."',
        'Dragging Kp/Kd sliders tightens or loosens hover tracking live; clicking "Gust" injects a +6 m/s lateral burst while motor bars and attitude snap to hold the line.'
      )}

      <div class="split-two">
        ${renderCapture('Part 8 screenshot showing PySide6 cockpit (mid-Gust) alongside PlotJuggler position error, attitude & motor traces.')}
        <div>
          ${renderCheckpoint('ros2 run plotjuggler plotjuggler & python3 ui/flight_dashboard.py', 'PID sliders update live controller gains; "Gust" button triggers visible wind arrow + motor recovery.')}
          ${renderQuestion('Why must rclpy.spin() run inside a QThread worker instead of the Qt main GUI thread?', 'Blocking the Qt event loop stalls slider drags and E-STOP button presses—in flight software a frozen E-STOP button is a hardware hazard.')}
        </div>
      </div>
      ${renderHardMode('Add a 1-click "Export Wind Tunnel CSV" button that logs current wind speed vs RMS error straight into your Portfolio Report folder.')}
    </section>

    <!-- PART 9 -->
    <section class="card" id="gr-part-9">
      <div class="section-head">
        <span class="part-num mono">Part 9</span>
        <h2>Prototype Hardware &middot; SAFETY FIRST Thrust Stand &amp; Netted Rig</h2>
      </div>
      <p class="lead"><strong>Step 1 is NOT free flight.</strong> Build a bolted-down <strong>ESP32 + HX711 Load Cell Thrust Stand</strong> to measure real thrust vs command, motor time constant, and battery voltage sag with zero crash risk. <em>Step 2 (Optional):</em> fly an <strong>Espressif ESP-Drone</strong> (or micro-quad with full prop guards) <strong>strictly inside a closed safety net/cage</strong> with a Raspberry Pi logger.</p>

      ${renderFigure(svgPart9ThrustStandWiring(), 'Illustration — Safety-first Step 1 ESP32 + HX711 thrust stand wiring alongside Step 2 optional netted ESP-Drone enclosure and Raspberry Pi logger.')}

      <h3>Two-Stage Safe Hardware Roadmap</h3>
      <table class="data-table">
        <thead>
          <tr><th>Stage</th><th>Platform</th><th>Sensors &amp; Actuators</th><th>Containment &amp; Safety</th><th>Engineering Goal</th></tr>
        </thead>
        <tbody>${hardwareTierRows}</tbody>
      </table>

      <h3>Bill of Materials (Specs Only &mdash; Verify Local Stock)</h3>
      <table class="data-table">
        <thead>
          <tr><th>Subsystem</th><th>Part Type</th><th>Key Spec</th><th>Interface / Bus</th></tr>
        </thead>
        <tbody>${bomRows}</tbody>
      </table>

      <div class="ruthless-box">
        <strong>MANDATORY LiPo &amp; ROTOR SAFETY RULES + GO / NO-GO CHECKLIST:</strong><br/>
        1. <strong>PROPS OFF FIRST:</strong> Remove all propellers before flashing ESP32/ESP-Drone firmware, calibrating ESCs, or checking spin direction.<br/>
        2. <strong>STEP 1 STAND ONLY + EYE PROTECTION:</strong> Clamp thrust beam rigidly, use a polycarbonate blast shield + 15 A inline fuse + physical cutoff switch, and wear safety glasses.<br/>
        3. <strong>LiPo FIRE &amp; VOLTAGE DISCIPLINE:</strong> Charge only inside a fireproof LiPo bag attended; store at <strong>3.80–3.85 V/cell</strong>; land/cut test at <strong>3.50 V/cell</strong>; discard puffed/damaged packs.<br/>
        4. <strong>GO / NO-GO BEFORE STEP 2:</strong> [ ] Prop guards 360° secure · [ ] Closed net zipped shut · [ ] Hardware kill switch tested · [ ] IMU roll/pitch signs verified on hand tilt · [ ] All bystanders behind net.
      </div>

      ${renderCode('Part 9 · Step 1 ESP32 Thrust Stand Sweep + Step 2 ESP-Drone Repo', `# Step 1: Calibrate HX711 with 500 g reference mass, then sweep PWM 1000 -> 2000 us
python3 scripts/thrust_stand_logger.py \\
  --port /dev/ttyUSB0 --csv logs/thrust_stand_curve.csv

# Step 2 (Optional): Official Espressif ESP-Drone flight controller firmware
git clone --recursive https://github.com/espressif/esp-drone.git
# Configure target (esp32s2 / esp32s3 / esp32) via idf.py set-target before flashing!`)}

      <h3>Sim-vs-Real Gap Table (Measured From Your Thrust Stand)</h3>
      <table class="data-table">
        <thead>
          <tr><th>Measured Metric</th><th>Nominal Sim</th><th>Thrust Stand / Bench</th><th>Physical Cause</th><th>Calibration Fix (Part 10)</th></tr>
        </thead>
        <tbody>${gapRows}</tbody>
      </table>

      ${renderStep(
        'Step 9.1 · Measure k_T, Motor Lag τ_m & Hover Throttle on Thrust Stand',
        'Run automated throttle steps (<code>20% &rarr; 50% &rarr; 80%</code>) and steady sweeps on the clamped thrust stand. Compute real <code>k<sub>T</sub></code>, asymmetric spin-up/down <code>&tau;<sub>m</sub></code>, and voltage-sagged hover throttle, then fill every row of the Sim-vs-Real gap table.',
        'Tell AI: "Write scripts/thrust_stand_logger.py to read ESP32 HX711 grams + INA219 volts/amps, fit thrust_N = k_T * omega^2, extract 63.2% motor step time constant tau_m, and plot measured vs sim thrust curves."',
        'Measured HX711 thrust curve aligns with calibrated sim within tolerance and reveals exact motor spin-up lag + voltage sag.'
      )}

      <div class="split-two">
        ${renderCapture('Part 9 photo of clamped Step 1 thrust stand (with shield) + plotted HX711 thrust & step-lag curve.')}
        <div>
          ${renderCheckpoint('python3 scripts/thrust_stand_logger.py --analyze logs/thrust_stand_curve.csv', 'Outputs measured <code>k_T</code>, <code>τ_up / τ_down</code>, hover throttle %, and Sim-vs-Real gap table.')}
          ${renderQuestion('Why measure motor time constant τ_m and battery sag on a static thrust stand BEFORE ever flying inside a net?', 'An unmeasured 60 ms motor spin-down lag or 10% voltage sag causes wild altitude bounce on maiden hover—fixing it in bench ID saves broken props and crashes.')}
        </div>
      </div>
      ${renderHardMode('Point a box fan sideways at your optional Step 2 netted ESP-Drone while Raspberry Pi logs IMU tilt recovery vs your Part 4/10 simulation.')}
    </section>

    <!-- PART 10 FINALE -->
    <section class="card" id="gr-part-10">
      <div class="section-head">
        <span class="part-num mono">Part 10 &middot; FINALE</span>
        <h2>NVIDIA Isaac Sim 5.1 + Pegasus Simulator &amp; Isaac Lab</h2>
      </div>
      <p class="lead">Finish in <strong>NVIDIA Isaac Sim 5.1</strong> + <strong>Pegasus Simulator v5.1.0</strong> (or custom quad articulation) and <strong>Isaac Lab</strong> (starting from verified built-in task <code>Isaac-Quadcopter-Direct-v0</code>). Calibrate propulsion with Part 9's thrust-stand numbers, add 3D drag + wind gusts, train across <strong>4,096 parallel quads</strong>, evaluate on unseen winds, and run a <strong>MuJoCo sim-to-sim check</strong>.</p>

      ${renderFigure(svgPart10PegasusIsaacScene(), 'Illustration — Pegasus Simulator v5.1.0 + Isaac Sim 5.1 calibrated 5-gate wind course, 4,096-env Isaac-Quadcopter-Direct-v0 RL, and MuJoCo sim2sim check.')}

      <div class="callout-info">
        <strong>Verified Compatibility &amp; Python Isolation:</strong><br/>
        &bull; <strong>Pegasus Compatibility:</strong> Pin matching pairs — <strong>Pegasus Simulator v5.1.0</strong> matches <strong>Isaac Sim 5.1.0</strong> (v4.2.0 matches 4.2.0).<br/>
        &bull; <strong>Isaac Lab Baseline ID:</strong> Built-in Direct workflow task is verified as <code>Isaac-Quadcopter-Direct-v0</code> (<code>DirectRLEnv</code>).<br/>
        &bull; <strong>Shell Isolation:</strong> Keep ROS 2 Humble (Python 3.10) separate from Isaac Sim 5.1 (Python 3.11) and bridge solely via <code>isaacsim.ros2.bridge</code>.
      </div>

      ${renderCode('Part 10 · Calibrated Drag + Pegasus / Isaac-Quadcopter-Direct-v0 Workflow', `# 1. Inject Part 9 calibrated k_T, tau_m, V_sag & 3D wind drag in Isaac Lab step():
v_rel = root_lin_vel_w - wind_vel_w
f_aero = -0.5 * 1.225 * cd_a * torch.norm(v_rel, dim=-1, keepdim=True) * v_rel - d_rotor * v_rel
quad.set_external_force_and_torque(forces=f_aero.unsqueeze(1), torques=torch.zeros_like(f_aero.unsqueeze(1)))

# 2. Train 4096 parallel Gust Rider quads headless from Isaac-Quadcopter-Direct-v0:
./isaaclab.sh -p worlds/isaac_lab/train_gust_rider.py \\
  --task Isaac-Quadcopter-Direct-v0 --num_envs 4096 --headless

# 3. Evaluate on UNSEEN wind gusts, export ONNX, and cross-check in Part 4 MuJoCo:
./isaaclab.sh -p worlds/isaac_lab/eval_unseen_wind.py \\
  --checkpoint logs/gust_rider_best.pt --export-onnx runs/gust_rider.onnx
python3 -m worlds.mujoco_env.sim2sim_check --onnx runs/gust_rider.onnx --wind-sweep 0 3 5 6.5`)}

      <h3>What Usually Breaks in Pegasus / Isaac Lab (And Exact Fixes)</h3>
      <table class="data-table">
        <thead><tr><th>Failure Symptom</th><th>Root Cause</th><th>Exact Fix</th></tr></thead>
        <tbody>${pegasusFailRows}</tbody>
      </table>

      ${renderStep(
        'Step 10.1 · Calibrate Pegasus/Isaac Sim, Train 4096 Quads & Verify MuJoCo',
        'Apply Part 9’s <code>k<sub>T</sub></code>, motor lag <code>&tau;<sub>m</sub></code>, and voltage sag to Pegasus Simulator / Isaac Lab, stream <code>/odom</code>, <code>/wind</code>, and <code>/camera/image_raw</code> into RViz2 via <code>isaacsim.ros2.bridge</code>, train 4,096 parallel quads with Safety Shield + wind DR, evaluate on unseen gusts, and cross-check in Part 4 MuJoCo.',
        'Tell AI: "Extend Isaac-Quadcopter-Direct-v0 in worlds/isaac_lab/train_gust_rider.py with Part 9 motor lag, quadratic+rotor drag, 5-gate wind course, and SafetyShield so runs/gust_rider.onnx passes unseen gusts and Part 4 MuJoCo sim2sim_check."',
        'Gust Rider clears ≥ 4/5 steady and ≥ 3/5 (target 4–5/5) gusty gates on unseen winds in both Isaac Sim and MuJoCo with zero retraining.'
      )}

      <div class="split-two">
        ${renderCapture('Part 10 Pegasus / Isaac Sim 5-gate quadcopter scene bridged live into ROS 2 Humble RViz2.')}
        ${renderCapture('Part 10 Isaac Lab 4,096 parallel wind-gust training grid + MuJoCo sim2sim Wind Tunnel Report output.')}
      </div>

      ${renderCheckpoint('./isaaclab.sh -p worlds/isaac_lab/eval_unseen_wind.py && python3 -m worlds.mujoco_env.sim2sim_check --onnx runs/gust_rider.onnx', 'Unseen steady ≥ 4/5, gusts ≥ 3/5, Part 9 thrust curve match, and MuJoCo sim2sim check PASS.')}
      ${renderQuestion('Why run a final MuJoCo sim-to-sim check AFTER training 4,096 environments in Isaac Lab?', 'PhysX fluid approximations and MuJoCo ellipsoid drag are built independently; passing both engines with zero retraining proves your policy relies on real aerodynamics rather than one solver quirk.')}
      ${renderHardMode('Connect your Part 8 PySide6 "Gust" button straight into Pegasus via isaacsim.ros2.bridge so manual gusts shove the Isaac Sim quad live.')}
    </section>

    <!-- WIND TUNNEL REPORT, TARGETS & RUBRIC -->
    <section class="card expected-card" id="gr-outputs-rubric">
      <div class="section-head">
        <span class="part-num mono">14</span>
        <h2>One-Page "Wind Tunnel Report", Pass Targets &amp; Rubric</h2>
      </div>
      <p class="lead"><strong>Unique Portfolio Deliverable — "Wind Tunnel Report":</strong> Export one clean chart + summary table plotting <strong>Tracking Error vs. Wind Speed (0 &rarr; 6.5 m/s)</strong> for <strong>PID vs. PID + Residual NN vs. RL ("Gust Rider")</strong> alongside your Part 9 Thrust Stand calibration curve. All thresholds below are <strong>targets &mdash; tune proportionally for your airframe</strong>.</p>

      ${renderFigure(svgWindTunnelReportChart(), 'Illustration — One-page Portfolio "Wind Tunnel Report": Tracking error vs wind speed for PID vs PID+NN vs RL alongside Part 9 HX711 thrust-stand fit.')}

      <h3>Wind Tunnel Report Matrix (PID vs. PID+NN vs. RL)</h3>
      <table class="data-table">
        <thead>
          <tr>
            <th>Wind Condition</th>
            <th>Part 5 PID Only</th>
            <th>Part 5+6 PID + Residual NN</th>
            <th>Part 7/10 RL Gust Rider</th>
            <th>Gates Cleared (5 Total)</th>
          </tr>
        </thead>
        <tbody>${windReportRows}</tbody>
      </table>

      <h3>Numeric Pass Criteria (Targets &mdash; Tune for Your Airframe)</h3>
      <div class="scoreboard-grid">
        <div class="score-tile">
          <div class="score-val">&ge; 4 / 5</div>
          <div class="score-lbl">Target: Gates cleared in steady wind (3 m/s)</div>
        </div>
        <div class="score-tile">
          <div class="score-val">&ge; 3 / 5</div>
          <div class="score-lbl">Target: Gates cleared in unseen gusts &amp; turbulence (6+ m/s)</div>
        </div>
        <div class="score-tile">
          <div class="score-val">&lt; 10%</div>
          <div class="score-lbl">Target: 1.0 m step overshoot (plus RMS tracking limit &lt; 0.35 m)</div>
        </div>
        <div class="score-tile">
          <div class="score-val">&minus;40%+ RMSE</div>
          <div class="score-lbl">Target: NN residual cuts unseen-wind force error vs physics-only</div>
        </div>
        <div class="score-tile">
          <div class="score-val">Beats PID+NN</div>
          <div class="score-lbl">Target: RL Gust Rider beats PID+NN across 5–6.5 m/s gust sweeps</div>
        </div>
        <div class="score-tile">
          <div class="score-val">&plusmn;10% Fit</div>
          <div class="score-lbl">Target: Part 9 HX711 thrust-stand curve matches calibrated sim</div>
        </div>
      </div>

      ${renderCode('Sample Verified Wind Tunnel Evaluation Output', `$ python3 -m worlds.mujoco_env.sim2sim_check --onnx runs/gust_rider.onnx --wind-sweep 0 3 5 6.5
[EVAL] Steady Wind (3.0 m/s) : PID 4/5 | PID+NN 5/5 | RL 5/5  [TARGET >= 4/5]
[EVAL] Unseen Gusts (6.5 m/s): PID 2/5 | PID+NN 3/5 | RL 4/5  [TARGET >= 3/5]
[EVAL] 1.0 m Step Overshoot  : 5.4%  [TARGET < 10%]  RMS Err : 0.23 m [TARGET < 0.35 m]
[EVAL] Residual NN Force Err : 0.29 N vs 0.98 N physics-only (-70.4% error)
[EVAL] Part 9 Thrust Stand   : k_T & tau_m fit within 7.8% [TARGET <= 10%]
[EVAL] Wind Tunnel Report    : reports/wind_tunnel_report.pdf exported!`)}

      <h3>Portfolio Deliverables Checklist</h3>
      <ul class="deliv-list">
        <li><strong>One-Page "Wind Tunnel Report" (PDF/PNG):</strong> Tracking error vs. wind speed curve comparing PID vs. PID+NN vs. RL plus Part 9 thrust-stand curve.</li>
        <li><strong>Clean Git Repository:</strong> Locked contracts (<code>/cmd_vel</code>, <code>/cmd_attitude</code>, <code>/imu/data</code>, <code>/odom</code>, <code>/motor_cmd</code>, <code>/wind</code>, <code>/gate_status</code>), zero-ROS <code>core/</code> physics, and all 5 simulators.</li>
        <li><strong>Flight &amp; Cockpit Recordings (MP4/GIF):</strong> RViz2 5-gate flight with rotating wind arrows, Fortress vs. MuJoCo gust comparison, PySide6 live PID sliders + <strong>"Gust"</strong> test, and Pegasus/Isaac Lab 4,096-quad grid.</li>
        <li><strong>Hardware Thrust-Stand Proof:</strong> Photo of clamped ESP32 + HX711 stand (blast shield + fuse) + Sim-vs-Real gap table (+ optional netted ESP-Drone log).</li>
        <li><strong>AI Audit Trail:</strong> Complete <code>PROMPTS.md</code> with real step-response, unseen-wind NN RMSE, and sim2sim terminal logs.</li>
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
    <section class="card resources-card" id="gr-resources-notes">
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
        <li><strong>Moving / Swinging Gate 3:</strong> Oscillate Gate 3 laterally &plusmn;0.8 m inside Gazebo Fortress &amp; Isaac Sim and feed camera-tracked gate velocity into RL observations.</li>
        <li><strong>Adaptive On-Board Wind Estimator:</strong> Use an Extended Kalman Filter (EKF) augmenting Part 2 state estimation to estimate live 3D wind vector <code>/wind_est</code> purely from IMU tilt + motor speeds with zero anemometer.</li>
        <li><strong>Voltage-Sag Aware Horizon Planner:</strong> Adjust Wind-Cost A* airspeed limits dynamically as simulated LiPo battery voltage falls below 11.1 V so the drone still makes Home Pad.</li>
        <li><strong>Stereo / Depth Pylon Dodge:</strong> Upgrade obstacle avoidance from known pylon coordinates to real-time forward depth-image reactive potential fields.</li>
        <li><strong>Dynamic Rotor Failure Recovery:</strong> Drop motor M3 thrust ceiling by 35% mid-flight in MuJoCo and test whether Domain Randomization + Safety Shield lands safely.</li>
      </ol>
    </section>

    <section class="card instructor-card">
      <h3>Notes for the Instructor</h3>
      <ul class="notes-list">
          <li><strong>Series Standard Across Projects 1–4 (1. Mobile Robot &rarr; 2. Drone &rarr; 3. Industrial Arm &rarr; 4. Humanoid):</strong> Like Project 1, Gust Rider fulfills the series mission standard (flying 5 gates, avoiding pylon obstacles via sensors, planning a minimum wind-drag path, and retrieving/relaying an air sample at Gate 4) plus the <em>Any AI Problem &amp; Solution</em> matrix.</li>
          <li><strong>Targets &mdash; Tune for Your Airframe:</strong> Numeric targets (<code>&ge;4/5</code> steady gates, <code>&ge;3/5</code> gust gates, <code>&lt;10%</code> step overshoot, <code>&lt;0.35 m</code> RMS error, and <code>&plusmn;10%</code> thrust-stand match) assume an X3-class ~0.85 kg or Crazyflie/ESP-Drone micro-quad scaled proportionally to gate aperture.</li>
          <li><strong>Strict Safety Gate in Part 9:</strong> Require students to turn in Step 1 ESP32 + HX711 thrust-stand logs with <strong>props balanced &amp; blast shield in place</strong> before signing off optional Step 2 netted ESP-Drone flights. No unverified prices or time estimates appear anywhere in this sheet.</li>
          <li><strong>Pinned Toolchain Verification:</strong> Gazebo Fortress uses <code>ignition-gazebo-multicopter-motor-model-system</code>, <code>ignition-gazebo-multicopter-control-system</code>, <code>ignition-gazebo-lift-drag-system</code>, and <code>ignition-gazebo-wind-effects-system</code>; MuJoCo uses <code>skydio_x2</code> / <code>bitcraze_crazyflie_2</code> + <code>density/viscosity/wind</code>; Isaac Sim 5.1 pairs with <strong>Pegasus Simulator v5.1.0</strong> and <code>Isaac-Quadcopter-Direct-v0</code>.</li>
      </ul>
    </section>
  </div>
  `;
}

export function buildGustRiderStandaloneHtml(): string {
  const css = buildTaskSheetCss({
    topLeft: 'PROJECT 2 · DRONE: GUST RIDER',
    topRight: 'ROS 2 HUMBLE · FORTRESS · MUJOCO · PEGASUS · ISAAC LAB',
    footerLabel: 'Gust Rider — Drone Project 2',
  });
  const body = buildGustRiderBodyHtml({ interactiveReactCheckboxes: false });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Project 2 – Drone: Gust Rider</title>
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
        <span>Project 2 · Drone: Gust Rider</span>
      </div>
      <button type="button" class="standalone-print-btn" onclick="window.print()">Print / Save PDF</button>
    </div>
  </div>
  ${body}
  <div class="screen-footer no-print">Gust Rider — Drone Project 2 · A4 Print-Ready Student Sheet</div>
  <script>
    const STORAGE_KEY = 'drone_gust_rider_checklist_v1';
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
