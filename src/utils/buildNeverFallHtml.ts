import {
  CLASSICAL_BALANCE_METRICS,
  GAZEBO_HUMANOID_BREAKAGES,
  GAZEBO_LEAN_EXPERIMENTS,
  HUMANOID_BOM_PARTS,
  HUMANOID_DOMAIN_RAND,
  HUMANOID_HARDWARE_LADDER,
  HUMANOID_RL_FAILURES,
  HUMANOID_RL_OBS_ACTION,
  HUMANOID_RL_REWARD_TERMS,
  HUMANOID_SIM_COMPARE,
  HUMANOID_SIM_REAL_GAPS,
  ISAAC_HUMANOID_BREAKAGES,
  NEVER_FALL_AI_PLAYBOOK,
  NEVER_FALL_CHECKLIST_ITEMS,
  NEVER_FALL_CONTRACTS,
  NEVER_FALL_PROPERTY_METADATA,
  NEVER_FALL_RESOURCES,
  NEVER_FALL_RUBRIC,
  PUSH_SURVIVAL_MATRIX,
} from '../data/neverFallContent';
import {
  svgNeverFallDataFlow,
  svgNeverFallHeaderMotif,
  svgNeverFallMindMap,
  svgNeverFallStaircase,
  svgPart0LipmCaptureStrategies,
  svgPart10IsaacLabParallel,
  svgPart1BipedSimPlot,
  svgPart2RvizHumanoidMock,
  svgPart3GazeboLeanChart,
  svgPart4MujocoPushTimeline,
  svgPart5FootstepMinRiskPath,
  svgPart6FallPredictorNn,
  svgPart7AcrobatRlLoop,
  svgPart8BalanceDashboard,
  svgPart9MiniHumanoidWiring,
  svgPushSurvivalPolarChart,
  svgTerrainAndSupportMap,
} from '../data/neverFallSvgs';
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

export function buildNeverFallBodyHtml(options?: {
  interactiveReactCheckboxes?: boolean;
}): string {
  const interactive = options?.interactiveReactCheckboxes ?? false;

  const propRows = NEVER_FALL_PROPERTY_METADATA.map((item) => {
    if (item.type === 'tags') {
      const tags = item.value.map((t) => `<span class="tag-pill">${esc(t)}</span>`).join(' ');
      return `<tr><th>${esc(item.key)}</th><td>${tags}</td></tr>`;
    }
    if (item.type === 'priority') {
      return `<tr><th>${esc(item.key)}</th><td><span class="prop-priority">${esc(item.value)}</span></td></tr>`;
    }
    return `<tr><th>${esc(item.key)}</th><td>${esc(item.value)}</td></tr>`;
  }).join('\n');

  const checklistHtml = NEVER_FALL_CHECKLIST_ITEMS.map((item) => {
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

  const contractRows = NEVER_FALL_CONTRACTS.map(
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

  const aiPlaybookRows = NEVER_FALL_AI_PLAYBOOK.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.problem)}</td>
        <td>${esc(r.aiOrAlgoSolution)}</td>
        <td>${esc(r.whenToUse)}</td>
        <td>${esc(r.commonPitfallAndFix)}</td>
      </tr>
    `
  ).join('\n');

  const gazeboLeanRows = GAZEBO_LEAN_EXPERIMENTS.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.footSizeCm)}</td>
        <td class="mono">${esc(r.frictionMu)}</td>
        <td class="mono">${esc(r.maxStaticLeanDeg)}</td>
        <td class="mono">${esc(r.comMarginAtLimitCm)}</td>
        <td>${esc(r.observedFailureMode)}</td>
      </tr>
    `
  ).join('\n');

  const gazeboBreakRows = GAZEBO_HUMANOID_BREAKAGES.map(
    (b) => `
      <tr>
        <td class="fw6">${esc(b.symptom)}</td>
        <td>${esc(b.cause)}</td>
        <td>${esc(b.fix)}</td>
      </tr>
    `
  ).join('\n');

  const simCompareRows = HUMANOID_SIM_COMPARE.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.dimension)}</td>
        <td>${esc(r.gazeboFortress)}</td>
        <td>${esc(r.mujoco)}</td>
      </tr>
    `
  ).join('\n');

  const classicalRows = CLASSICAL_BALANCE_METRICS.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.mode)}</td>
        <td class="mono">${esc(r.maxPushSurvivedN)}</td>
        <td class="mono">${esc(r.zmpMarginCm)}</td>
        <td class="mono">${esc(r.walkDistanceM)}</td>
        <td>${esc(r.notes)}</td>
      </tr>
    `
  ).join('\n');

  const rlSpaceRows = HUMANOID_RL_OBS_ACTION.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.signal)}</td>
        <td class="mono">${esc(r.shape)}</td>
        <td class="mono">${esc(r.unit)}</td>
        <td>${esc(r.role)}</td>
      </tr>
    `
  ).join('\n');

  const rlRewardRows = HUMANOID_RL_REWARD_TERMS.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.term)}</td>
        <td class="mono">${esc(r.formula)}</td>
        <td class="mono">${esc(r.weight)}</td>
        <td>${esc(r.purpose)}</td>
      </tr>
    `
  ).join('\n');

  const drRows = HUMANOID_DOMAIN_RAND.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.parameter)}</td>
        <td class="mono">${esc(r.nominal)}</td>
        <td class="mono">${esc(r.randomizedRange)}</td>
        <td>${esc(r.whyItMatters)}</td>
      </tr>
    `
  ).join('\n');

  const rlFailRows = HUMANOID_RL_FAILURES.map(
    (f) => `
      <tr>
        <td class="fw6">${esc(f.symptom)}</td>
        <td>${esc(f.cause)}</td>
        <td>${esc(f.fix)}</td>
      </tr>
    `
  ).join('\n');

  const ladderRows = HUMANOID_HARDWARE_LADDER.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.rung)}</td>
        <td>${esc(r.buildPlatform)}</td>
        <td>${esc(r.sensorsAndActuators)}</td>
        <td>${esc(r.safetyLimit)}</td>
        <td>${esc(r.honestSuccessGoal)}</td>
      </tr>
    `
  ).join('\n');

  const bomRows = HUMANOID_BOM_PARTS.map(
    (b) => `
      <tr>
        <td class="fw6">${esc(b.subsystem)}</td>
        <td>${esc(b.partType)}</td>
        <td>${esc(b.keySpec)}</td>
        <td class="mono">${esc(b.interfaceOrRole)}</td>
      </tr>
    `
  ).join('\n');

  const gapRows = HUMANOID_SIM_REAL_GAPS.map(
    (g) => `
      <tr>
        <td class="fw6">${esc(g.metric)}</td>
        <td class="mono">${esc(g.simValue)}</td>
        <td class="mono">${esc(g.realBenchValue)}</td>
        <td>${esc(g.physicalCause)}</td>
        <td>${esc(g.calibrationFix)}</td>
      </tr>
    `
  ).join('\n');

  const isaacBreakRows = ISAAC_HUMANOID_BREAKAGES.map(
    (b) => `
      <tr>
        <td class="fw6">${esc(b.symptom)}</td>
        <td>${esc(b.cause)}</td>
        <td>${esc(b.fix)}</td>
      </tr>
    `
  ).join('\n');

  const survivalRows = PUSH_SURVIVAL_MATRIX.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.direction)}</td>
        <td class="mono">${esc(r.angleDeg)}</td>
        <td class="mono">${esc(r.baselineMaxN)}</td>
        <td class="mono">${esc(r.rlAcrobatMaxN)}</td>
        <td class="mono fw6">${esc(r.gainPct)}</td>
        <td>${esc(r.dominantRecovery)}</td>
      </tr>
    `
  ).join('\n');

  const rubricRows = NEVER_FALL_RUBRIC.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.criterion)}</td>
        <td>${esc(r.details)}</td>
        <td class="mono pts-cell">${r.points}</td>
      </tr>
    `
  ).join('\n');

  const resourceItems = NEVER_FALL_RESOURCES.map(
    (r) => `
      <li>
        <a href="${esc(r.url)}" target="_blank" rel="noreferrer">${esc(r.title)}</a>
        <span>${esc(r.description)}</span>
      </li>
    `
  ).join('\n');

  return `
  <div class="sheet-doc">
    <!-- COVER -->
    <section id="nf-overview" class="card header-card blueprint-header">
      <span class="screw tl" aria-hidden="true"></span>
      <span class="screw tr" aria-hidden="true"></span>
      <span class="screw bl" aria-hidden="true"></span>
      <span class="screw br" aria-hidden="true"></span>
      <div class="header-top">
        <div class="header-copy">
          <div class="kicker-line">
            <span class="node-dot" aria-hidden="true"></span>
            <span>ADVANCED ROBOTICS SERIES &middot; PROJECT 4 OF 4 &middot; HUMANOID</span>
          </div>
          <h1>Never Fall</h1>
          <p class="subtitle">
            Self-Balancing, Centre of Gravity, Push Survival, Fall Prediction &amp; Isaac Lab RL Finale.
            Every humanoid wants to tip over like a broomstick balanced on one finger. Your job is to shape
            physics, feedback control, a 0.5 s fall predictor, and a curriculum-trained RL policy until a
            <strong>Unitree G1</strong> humanoid stands, walks around obstacles to retrieve a sample capsule,
            and survives random shoves from every direction.
          </p>
        </div>
        <div class="header-svg-wrap">
          ${svgNeverFallHeaderMotif()}
        </div>
      </div>
      <table class="prop-table">
        <tbody>
          ${propRows}
        </tbody>
      </table>
      <div class="callout-info">
        <strong>What Makes Project 4 Different:</strong> Project 1 fought <em>wheel slip</em>, Project 2 tamed
        <em>air drag &amp; wind gusts</em>, and Project 3 slowed <em>joint wear</em>. Project 4 is all about
        <strong>STABILITY and LEARNING under hard dynamics</strong>: teaching a tall machine with two tiny feet
        to keep its Centre of Mass (CoM) inside a moving support polygon&mdash;and honestly acknowledging where
        Gazebo Fortress, standard SB3, and low-cost mini-humanoid hardware hit their real-world limits.
      </div>
    </section>

    <!-- 00 BIG PICTURE -->
    <section id="nf-big-picture" class="card section-card">
      <div class="section-head">
        <span class="sec-num">00</span>
        <div>
          <h2>The Big Picture &amp; Locked Contracts</h2>
          <p>One verified humanoid, identical sensors across every world, flat &rarr; slope &rarr; rough terrain, and 8 locked ROS 2 topics</p>
        </div>
      </div>
      ${renderFigure(
        svgNeverFallMindMap(),
        'Illustration — Whole-project mind map uniting CoM/ZMP physics, ROS 2 Humble, Gazebo Fortress, MuJoCo Unitree G1, LIPM Capture Point, Fall Predictor NN, RL Acrobat, Hardware Ladder, and Isaac Lab.'
      )}
      ${renderFigure(
        svgTerrainAndSupportMap(),
        'Illustration — Side-view world map: flat floor to 10° slope to rough ground, barrier obstacle, sample capsule pad, random torso push tool, and zoomed support polygon rule.'
      )}
      ${renderFigure(
        svgNeverFallDataFlow(),
        'Illustration — Closed-loop architecture shared across Python, Gazebo static lean, MuJoCo Unitree G1, Hardware Ladder, and Isaac Lab.'
      )}
      <h3>Locked Humanoid Asset &amp; Licences (Verified)</h3>
      <p>
        Use the <strong>Unitree G1</strong> (<strong>29-DoF standard</strong> / 23-DoF variant, <strong>BSD-3-Clause</strong> licence)
        from <code>google-deepmind/mujoco_menagerie</code> (<code>unitree_g1</code>) and
        <code>unitreerobotics/unitree_ros2</code> (<code>g1_description</code>). Taller alternative:
        <strong>Unitree H1</strong> (<strong>19-DoF</strong>, <strong>BSD-3-Clause</strong>). Both give at least
        <strong>12 leg/hip/ankle joints + torso</strong>, an <strong>IMU</strong>, <strong>joint encoders</strong>,
        and <strong>foot contact/force sensing</strong>&mdash;identical across every simulator.
      </p>
      <h3>Locked ROS 2 Topic Contract (<code>contracts/topics.py</code>)</h3>
      <div class="table-wrap">
        <table class="data-table contracts-table">
          <thead>
            <tr>
              <th>Topic</th>
              <th>Flow</th>
              <th>Locked Fields</th>
              <th>ROS 2 Type</th>
              <th>Frame &amp; Rate</th>
            </tr>
          </thead>
          <tbody>
            ${contractRows}
          </tbody>
        </table>
      </div>
      ${renderFigure(
        svgNeverFallStaircase(),
        'Illustration — Difficulty staircase from Part 0 broom-stick math up to Part 10 GPU-parallel Isaac Lab humanoid locomotion.'
      )}
    </section>

    <!-- 01 AI GUIDE -->
    <section id="nf-ai-guide" class="card section-card">
      <div class="section-head">
        <span class="sec-num">01</span>
        <div>
          <h2>How to Use AI Like an Engineer</h2>
          <p>Lock joints, units, and push-recovery checks first&mdash;plus the Any-AI Problem &amp; Solution Playbook</p>
        </div>
      </div>
      <div class="split-two align-top">
        <div class="concept-item">
          <h4>Contract-First Prompting Rules</h4>
          <ul>
            <li><strong>Lock joint ordering first:</strong> paste the exact 12+ leg joint names from your MJCF/URDF before asking for any controller or RL wrapper.</li>
            <li><strong>One world, one test:</strong> never ask an AI to write MuJoCo, Gazebo, and Isaac Lab at once. Pass <code>Part 1 &rarr; Part 2 &rarr; Part 4</code> one gate at a time.</li>
            <li><strong>Demand honest physics bounds:</strong> always clamp ankle torque to <code>m &middot; g &middot; foot_half_width</code> and check friction cone <code>|F_t| &le; &mu; F_n</code>.</li>
            <li><strong>Inspect resets &amp; splits:</strong> make the AI prove train/val/test push episodes are disjoint so your fall predictor never cheats.</li>
          </ul>
        </div>
        <div class="concept-item">
          <h4>Standard Mission Rule (All 4 Series Projects)</h4>
          <ul>
            <li><strong>Avoid Obstacles:</strong> dodge barrier hurdles and high-risk drop zones across flat floor, slopes, and rough tiles.</li>
            <li><strong>Minimum-Risk Path:</strong> run Weighted Footstep A* minimizing slip risk, slope angle, and energy cost&mdash;not naive straight-line distance.</li>
            <li><strong>Retrieve Sample &amp; Return:</strong> walk to the Sample Capsule pad, secure/carry the sample payload (added torso mass!), and walk back safely under pushes.</li>
            <li><strong>Verify With Numbers:</strong> compare Classical LIPM+ICP vs. RL Acrobat using the exact same 8-direction push script.</li>
          </ul>
        </div>
      </div>
      <h3>Any-AI Problem &amp; Solution Playbook</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Problem</th>
              <th>AI / Algorithm Solution</th>
              <th>When To Use</th>
              <th>Common Pitfall &amp; Fix</th>
            </tr>
          </thead>
          <tbody>
            ${aiPlaybookRows}
          </tbody>
        </table>
      </div>
      ${renderQuestion(
        'If your AI generates a humanoid controller that works for 10 seconds only when ankle torque is uncapped (1,000 Nm), is it valid?',
        'No. Real feet lift off at m·g·foot_half_width; uncapped ankle torque acts like superglue under the soles.'
      )}
    </section>

    <!-- 02 CHECKLIST -->
    <section id="nf-checklist" class="card checklist-card">
      <div class="section-head">
        <span class="sec-num">02</span>
        <div>
          <h2>Finish Checklist</h2>
          <p>Check off each verified stability milestone as your code passes its gate (saved locally in your browser)</p>
        </div>
        <span id="checklist-counter" class="chk-counter">0 / 12 done</span>
      </div>
      <div class="checklist-grid">
        ${checklistHtml}
      </div>
    </section>

    <!-- PART 0 -->
    <section id="nf-part-0" class="card section-card">
      <div class="section-head">
        <span class="sec-num">Part 0</span>
        <div>
          <h2>Balance Physics Primer (CoM, ZMP &amp; LIPM)</h2>
          <p>Plain broomstick analogies paired with the exact balance equations driving Parts 1&ndash;10</p>
        </div>
      </div>
      <p>
        Hold a broomstick upright on your open palm. Your hand is the <strong>support polygon</strong>; the broom&rsquo;s
        balance point is the <strong>Centre of Mass (CoM)</strong>. When the stick tips right, your hand must slide right
        even faster to get back underneath it. Humanoids play this exact game at 250&ndash;500 Hz using tiny feet.
      </p>
      <div class="concept-grid">
        <div class="concept-item">
          <h4>Linear Inverted Pendulum (LIPM)</h4>
          <p><code>x&#776; = (g / z_c) &middot; (x &minus; p_zmp)</code> &mdash; assuming hips stay near constant height <code>z_c</code>, the natural fall rate is <code>&omega;&#8320; = &radic;(g / z_c)</code>. Taller robots fall more slowly.</p>
        </div>
        <div class="concept-item">
          <h4>Zero-Moment Point (ZMP)</h4>
          <p><code>p_zmp = x &minus; (z_c / g) &middot; x&#776;</code> &mdash; the floor point where tipping torques cancel to zero. If <code>p_zmp</code> stays inside the foot hull, feet stay flat. Hit the edge &rarr; tipping starts.</p>
        </div>
        <div class="concept-item">
          <h4>Instantaneous Capture Point (&xi;)</h4>
          <p><code>&xi; = x + x&#775; / &omega;&#8320;</code> &mdash; where you must plant a foot right now so the robot coasts to a full stop. Think: stepping forward to catch yourself after a trip.</p>
        </div>
        <div class="concept-item">
          <h4>Foot Friction &amp; Cost of Transport</h4>
          <p><code>|F_t| &le; &mu; &middot; F_n | CoT = E / (m&middot;g&middot;d)</code> &mdash; sideways push forces beyond <code>&mu; F_n</code> make feet skate instead of grip. Lower CoT means smoother, energy-smart walking.</p>
        </div>
      </div>
      ${renderFigure(
        svgPart0LipmCaptureStrategies(),
        'Illustration — Part 0 visual guide: constant-height LIPM, Capture Point ξ landing spot, and Ankle vs. Hip vs. Stepping push-recovery strategies.'
      )}
      <div class="concept-item">
        <h4>Three Escalating Push Strategies</h4>
        <ul>
          <li><strong>Ankle strategy (small shove):</strong> keep feet planted; shift pressure (ZMP) toward toe or heel using ankle torque.</li>
          <li><strong>Hip / torso strategy (medium shove):</strong> swing the upper body forward or sideways to borrow angular momentum and tug CoM back over the soles.</li>
          <li><strong>Stepping strategy (large shove):</strong> when <code>&xi;</code> leaves the sole plus hip authority, pick up the swing foot and slam it onto <code>&xi;</code> to build a brand-new support polygon.</li>
        </ul>
      </div>
      ${renderQuestion(
        'A 32 kg humanoid stands still at z_c = 0.72 m (ω₀ ≈ 3.69 rad/s) and gets shoved to ẋ = +0.55 m/s. Where is the capture point ξ relative to the current CoM?',
        'ξ = x + 0.55 / 3.69 ≈ x + 0.149 m — nearly 15 cm ahead, outside a compact 11 cm half-foot! A protective step is mandatory.'
      )}
    </section>

    <!-- PART 1 -->
    <section id="nf-part-1" class="card section-card">
      <div class="section-head">
        <span class="sec-num">Part 1</span>
        <div>
          <h2>Python 2D Inverted-Pendulum Simulator</h2>
          <p>Push it, watch it fall, clamp ankle torque honestly, and tune PD balance with a live CoM/ZMP plot</p>
        </div>
      </div>
      ${renderFigure(
        svgPart1BipedSimPlot(),
        'Illustration — Part 1 pure-Python 2D inverted pendulum comparing uncontrolled collapse against tuned ankle PD with clamped ZMP inside ±foot edge.'
      )}
      ${renderStep(
        'Step 1.1 · Build sim_2d_biped.py',
        'Write a pure NumPy/Matplotlib planar inverted-pendulum sim (mass <code>32 kg</code>, height <code>0.72 m</code>, foot half-width <code>0.11 m</code>). Run twice: first with <code>Kp = Kd = 0</code> (watch it fall), then with tuned ankle PD clamped at <code>&plusmn;m&middot;g&middot;foot_half</code>.',
        'Build a 2D planar biped simulator in Python using Euler/RK4 integration. Plot CoM x(t), ZMP p(t), and horizontal dashed foot edges ±0.11 m. Compare open-loop fall vs. tuned ankle PD under a 0.15 s torso push.',
        'Uncontrolled run hits 0.75 rad tilt (FALL). Tuned ankle PD keeps ZMP pinned inside the dashed lines and settles CoM upright.'
      )}
      ${renderCode(
        'sim_2d_biped.py (core clamped ankle PD loop)',
        `tau_max = m * g * foot_half_width  # ZMP cannot leave the sole!
tau_grav = m * g * h * np.sin(theta)
tau_push = (push_force_n if t0 <= t <= t1 else 0.0) * h
tau_pd = -(kp * theta + kd * omega)
tau_ankle = np.clip(tau_pd, -tau_max, tau_max)
alpha = (tau_grav + tau_push + tau_ankle) / (m * h * h)
omega += alpha * dt
theta += omega * dt`
      )}
      ${renderCheckpoint(
        'python3 part1_sim/sim_2d_biped.py --push-n 35',
        'Prints <code>OPEN_LOOP fell=True</code> and <code>ANKLE_PD fell=False max_zmp&lt;=0.110 m</code> while saving the live comparison plot.'
      )}
      ${renderHardMode('Add a finite-state step trigger: whenever |ξ| > foot_half_width, shift the pivot foot onto ξ with a 0.25 s swing delay and watch max survivable push triple.')}
      ${renderCapture('Screenshot of your Matplotlib 2D biped CoM, clamped ZMP, and dashed foot-edge support limits.')}
    </section>

    <!-- PART 2 -->
    <section id="nf-part-2" class="card section-card">
      <div class="section-head">
        <span class="sec-num">Part 2</span>
        <div>
          <h2>ROS 2 Humble &middot; 5 Nodes &amp; RViz2 Polygon</h2>
          <p>Wire the locked 8-topic contract and visualize live CoM, ZMP, support polygon, and torso push vectors</p>
        </div>
      </div>
      ${renderFigure(
        svgPart2RvizHumanoidMock(),
        'Illustration — RViz2 balance view displaying Unitree G1 URDF, orange /com sphere, blue /zmp disc, green /support_polygon hull, and live /push wrench arrow.'
      )}
      ${renderStep(
        'Step 2.1 · Create the 5 ROS 2 Humble Nodes',
        'Organize package <code>never_fall_ros</code> with exactly five nodes: <code>robot_state_node</code>, <code>com_zmp_estimator</code>, <code>balance_controller</code>, <code>push_node</code>, and <code>fall_monitor</code>. Every node imports topic strings from <code>contracts/topics.py</code>.',
        'Generate a ROS 2 Humble Python package never_fall_ros with those 5 nodes matching our locked 8 topics (/joint_states, /imu/data, /foot_contact, /com, /zmp, /support_polygon, /push, /fall_alarm) plus an RViz2 Marker publisher.',
        '<code>ros2 topic list</code> shows all 8 locked topics, and RViz2 renders the green convex-hull polygon beneath the feet alongside the moving CoM, ZMP, and push arrow.'
      )}
      ${renderCode(
        'terminal · build, launch & inject a test push',
        `colcon build --packages-select never_fall_ros
source install/setup.bash
ros2 launch never_fall_ros balance_rviz.launch.py
ros2 topic pub --once /push geometry_msgs/msg/WrenchStamped \\
  "{header: {frame_id: torso_link}, wrench: {force: {x: 95.0, y: 0.0, z: 0.0}}}"`
      )}
      ${renderCheckpoint(
        'ros2 topic hz /com /zmp',
        'Both publish smoothly at <code>250 Hz</code>; injecting <code>95 N</code> moves the RViz2 arrow and shifts <code>/zmp</code> toward the toe edge in real time.'
      )}
      ${renderQuestion(
        'Why should com_zmp_estimator publish /support_polygon at 50 Hz while /imu/data and /joint_states run at 250–500 Hz?',
        'Fast inner PD balance loops need fresh IMU/encoder velocity every 2–4 ms, while drawing the convex-hull polygon for RViz2/GUI at 50 Hz saves bandwidth cleanly.'
      )}
      ${renderCapture('Screenshot of RViz2 showing the humanoid, /support_polygon hull, /com sphere, /zmp disc, and /push arrow.')}
    </section>

    <!-- PART 3 -->
    <section id="nf-part-3" class="card section-card">
      <div class="section-head">
        <span class="sec-num">Part 3</span>
        <div>
          <h2>Gazebo Fortress &middot; Static Balance &amp; Lean Table</h2>
          <p>Validate URDF kinematics, ros2_control, and foot-friction lean limits&mdash;with an honest warning about bipeds in Gazebo</p>
        </div>
      </div>
      <div class="ruthless-box">
        <strong>Honest Warning &mdash; Gazebo Fortress Biped Walking Is Finicky:</strong> Classic Gazebo Fortress
        (ODE/Ignition contact solver) struggles with high-impact heel-strike walking on humanoids. Do <em>not</em>
        burn effort chasing full Gazebo biped walking. Use Fortress for <strong>static standing, slow weight shifts,
        URDF/TF verification, and <code>ros2_control</code> wiring</strong>&mdash;then switch to <strong>MuJoCo (Part 4)</strong>
        for fast, realistic dynamic push tests and walking.
      </div>
      ${renderFigure(
        svgPart3GazeboLeanChart(),
        'Illustration — Static lean-angle test results in Gazebo Fortress comparing compact vs. wide feet on slick tile (μ=0.40) vs. rubber mat (μ=0.90).'
      )}
      <h3>Lean-Angle Experiment Table (Foot Size &times; Friction &mu;)</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Foot Sole Size</th>
              <th>Floor Friction &mu;</th>
              <th>Max Static Lean</th>
              <th>CoM Margin at Limit</th>
              <th>Observed Failure Mode</th>
            </tr>
          </thead>
          <tbody>
            ${gazeboLeanRows}
          </tbody>
        </table>
      </div>
      <h3>4 Common Gazebo Fortress Humanoid Breakages</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Symptom</th>
              <th>Likely Cause</th>
              <th>Fix</th>
            </tr>
          </thead>
          <tbody>
            ${gazeboBreakRows}
          </tbody>
        </table>
      </div>
      ${renderCheckpoint(
        'ros2 control list_controllers',
        'Shows <code>joint_state_broadcaster</code> and <code>position_controller</code> both <code>active</code> holding the G1 upright during slow &plusmn;3&deg; weight shift.'
      )}
      ${renderCapture('Screenshot of Unitree G1 standing cleanly inside Gazebo Fortress with completed lean-angle measurements.')}
    </section>

    <!-- PART 4 -->
    <section id="nf-part-4" class="card section-card">
      <div class="section-head">
        <span class="sec-num">Part 4</span>
        <div>
          <h2>MuJoCo &middot; Unitree G1 &amp; <code>mujoco_ros2_control</code></h2>
          <p>Upgrade to MuJoCo&rsquo;s smooth soft-contact solver for repeatable 8-direction torso push sweeps</p>
        </div>
      </div>
      ${renderFigure(
        svgPart4MujocoPushTimeline(),
        'Illustration — Push-recovery timeline inside MuJoCo Unitree G1: impulse at 0.00 s, NN warning at 0.08 s, ankle/hip surge, protective catch step onto ξ, and settled double stance.'
      )}
      ${renderStep(
        'Step 4.1 · Connect MuJoCo Menagerie Unitree G1 to ROS 2 Humble',
        'Load the verified <code>unitree_g1</code> MJCF model (<strong>BSD-3-Clause</strong>) via <code>moveit/mujoco_ros2_control</code> (<code>humble</code> branch) or upstream <code>ros-controls/mujoco_ros2_control</code> (<code>MujocoSystemInterface</code>). Run automated push sweeps via <code>data.xfrc_applied[torso_id, :3]</code> across all 8 compass angles.',
        'Create a MuJoCo ROS 2 Humble launch setup using mujoco_ros2_control for Menagerie unitree_g1. Publish all 8 locked topics and write a push_sweep.py script that logs max survived force N (0.15 s pulse) per angle.',
        'Unitree G1 absorbs small shoves without floor tunneling and outputs a reproducible CSV matching your Gazebo static lean angle within 1°.'
      )}
      ${renderCode(
        'terminal · clone verified humble bridge & run sweep',
        `git clone -b humble \\
  https://github.com/moveit/mujoco_ros2_control.git src/mujoco_ros2_control
colcon build --packages-select mujoco_ros2_control
python3 part4_mujoco/push_sweep.py --model unitree_g1/scene.xml --pulse-s 0.15`
      )}
      <h3>Gazebo Fortress vs. MuJoCo Comparison</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Dimension</th>
              <th>Gazebo Fortress</th>
              <th>MuJoCo (unitree_g1 / h1)</th>
            </tr>
          </thead>
          <tbody>
            ${simCompareRows}
          </tbody>
        </table>
      </div>
      ${renderCheckpoint(
        'python3 part4_mujoco/push_sweep.py --compare-gazebo',
        'Prints static lean parity <code>|GZ - MJ| &le; 1.0&deg;</code> and writes <code>push_sweep_baseline.csv</code> at <code>&ge; 1,000 FPS</code> headless.'
      )}
      ${renderCapture('Screenshot of Unitree G1 standing and absorbing a torso push inside MuJoCo viewer.')}
    </section>

    <!-- PART 5 -->
    <section id="nf-part-5" class="card section-card">
      <div class="section-head">
        <span class="sec-num">Part 5</span>
        <div>
          <h2>Classical &middot; LIPM, Capture Point &amp; Walking Mission</h2>
          <p>Deterministic ankle/hip/step push recovery plus Weighted Footstep A* dodging obstacles to retrieve a sample</p>
        </div>
      </div>
      ${renderFigure(
        svgPart5FootstepMinRiskPath(),
        'Illustration — Top-down Weighted Footstep A* avoiding both the barrier obstacle and high-slip slope to retrieve the sample capsule safely.'
      )}
      ${renderStep(
        'Step 5.1 · Build Strategy Switcher + Min-Risk Footstep Planner',
        'Combine <code>selectBalanceStrategy()</code> (<code>ankle &rarr; hip &rarr; step</code> driven by Capture Point <code>&xi;</code>) with a Weighted A* footstep planner that treats barrier obstacles as infinite cost and penalizes slick/sloped tiles. After picking up the sample capsule, raise payload mass in your CoM calculation and walk back to start.',
        'Implement a deterministic LIPM + Capture Point controller switching ankle PD, torso hip-momentum, and protective catch stepping onto ξ. Pair it with Weighted Footstep A* planning alternating L/R soles around obstacles and slick slopes.',
        'The robot dodges the barrier &amp; slick slope, retrieves the sample, and survives noticeably larger shoves when stepping mode activates.'
      )}
      <h3>Baseline Performance Benchmark (<em>Targets &mdash; Tune for Your Model</em>)</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Controller Mode</th>
              <th>Max Push Survived</th>
              <th>ZMP Margin</th>
              <th>Walk Distance</th>
              <th>Physical Takeaway</th>
            </tr>
          </thead>
          <tbody>
            ${classicalRows}
          </tbody>
        </table>
      </div>
      ${renderCheckpoint(
        'python3 part5_classical/eval_lipm_mission.py',
        'Completes sample pickup &amp; return obstacle-free; prints baseline table (Ankle <code>42 N</code> &rarr; Hip <code>78 N</code> &rarr; Step <code>135 N</code>).'
      )}
      ${renderHardMode('Add an online friction estimator comparing expected foot shear torque vs. IMU slip acceleration; automatically widen stance and shorten stride on μ < 0.5 patches.')}
    </section>

    <!-- PART 6 -->
    <section id="nf-part-6" class="card section-card">
      <div class="section-head">
        <span class="sec-num">Part 6</span>
        <div>
          <h2>Fall Predictor Neural Net (0.5 s Horizon)</h2>
          <p>Spot an unrecoverable fall 500 ms early&mdash;plus its direction&mdash;to trigger protective wider stance, crouch, or pre-step</p>
        </div>
      </div>
      ${renderFigure(
        svgPart6FallPredictorNn(),
        'Illustration — Compact 1D-CNN / GRU reading a 0.5 s sensor window (IMU + leg joints + foot contact) to predict p_fall(0.5 s) and direction (F/B/L/R).'
      )}
      ${renderStep(
        'Step 6.1 · Train on Disjoint Push Episodes (Zero Leakage)',
        'Record MuJoCo episodes across random pushes, slopes, and payloads. Label each timestep <code>y=1</code> if a fall happens within the next <code>0.5 s</code>, plus class <code>dir &isin; {F, B, L, R}</code>. Split strictly by <strong>episode ID</strong> (never random frame shuffle!) so no push run leaks between train and test.',
        'Train a compact PyTorch 1D-CNN (or GRU) over a 25-step @ 50 Hz window of [g_b, ω_b, q, q̇, foot_contact]. Output p_fall(next 0.5 s) and direction logits. Measure recall, false-alarm rate, and single-CPU inference latency ms.',
        'Test recall meets target <strong>&ge; 90%</strong> (<em>target &mdash; tune</em>) with low false-alarm rate and inference latency <code>&lt; 3 ms</code> so <code>/fall_alarm</code> fires cleanly before the hips drop.'
      )}
      ${renderCheckpoint(
        'python3 part6_nn/eval_fall_predictor.py --split test',
        'Confirms <code>disjoint_episodes=PASS</code>, prints confusion matrix + <code>recall &ge; 0.90</code>, false-alarm rate, and CPU latency ms.'
      )}
      ${renderQuestion(
        'Why does randomly shuffling individual frames give a fake 99% accuracy score on a fall predictor?',
        'Neighboring frames 20 ms apart look almost identical; shuffling leaks the exact test push into training. Split strictly by whole push-episode ID.'
      )}
    </section>

    <!-- PART 7 -->
    <section id="nf-part-7" class="card section-card">
      <div class="section-head">
        <span class="sec-num">Part 7</span>
        <div>
          <h2>RL &ldquo;Acrobat&rdquo; (SB3 PPO/SAC) &amp; Honest Fragility Guide</h2>
          <p>Shape rewards and climb a 5-stage curriculum&mdash;with frank notes on where standard SB3 stalls on humanoids</p>
        </div>
      </div>
      <div class="ruthless-box">
        <strong>Honest Warning &mdash; Standard SB3 on 29-DoF Humanoids From Scratch:</strong> Single-machine CPU
        Stable-Baselines3 (PPO/SAC) is slow and notoriously fragile when asked to teach a full 29-DoF humanoid to
        walk from scratch. Make it succeed by (1) locking upper-body joints to <strong>12 leg DoFs</strong> first,
        (2) outputting <strong>low-gain PD position offsets (&Delta;q)</strong> around a bent-knee pose, (3) climbing
        the 5-stage curriculum below, and (4) stepping up to <strong>Isaac Lab + <code>rsl_rl</code> (Part 10)</strong>
        for thousands of parallel GPU environments!
      </div>
      ${renderFigure(
        svgPart7AcrobatRlLoop(),
        'Illustration — RL Acrobat training loop showing the 5-stage curriculum ribbon, PD delta target actions, inner 250–500 Hz PD loop, and domain randomization.'
      )}
      <h3>Observation &amp; Action Space</h3>
      <div class="table-wrap">
        <table class="data-table rl-space-table">
          <thead>
            <tr>
              <th>Signal</th>
              <th>Shape</th>
              <th>Unit</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            ${rlSpaceRows}
          </tbody>
        </table>
      </div>
      <h3>Reward Shaping Terms (Kills Kneeling Hacks)</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Term</th>
              <th>Formula</th>
              <th>Weight</th>
              <th>Purpose</th>
            </tr>
          </thead>
          <tbody>
            ${rlRewardRows}
          </tbody>
        </table>
      </div>
      <h3>Domain Randomization Ranges</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Parameter</th>
              <th>Nominal</th>
              <th>Randomized Range</th>
              <th>Why It Matters</th>
            </tr>
          </thead>
          <tbody>
            ${drRows}
          </tbody>
        </table>
      </div>
      <h3>Common Humanoid RL Failures &amp; Fixes</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Symptom</th>
              <th>Likely Cause</th>
              <th>Fix</th>
            </tr>
          </thead>
          <tbody>
            ${rlFailRows}
          </tbody>
        </table>
      </div>
      ${renderCheckpoint(
        'python3 part7_rl/eval_acrobat.py --vs-classical',
        'Logs RL Acrobat beating the Part 5 LIPM baseline on max push force survived or rough-terrain completion (<em>target &mdash; tune</em>).'
      )}
    </section>

    <!-- PART 8 -->
    <section id="nf-part-8" class="card section-card">
      <div class="section-head">
        <span class="sec-num">Part 8</span>
        <div>
          <h2>PySide6 Balance Cockpit &amp; Push Button</h2>
          <p>Live RViz2/PlotJuggler companion with support polygon view, push-force slider, fall gauge, torques &amp; policy toggle</p>
        </div>
      </div>
      ${renderFigure(
        svgPart8BalanceDashboard(),
        'Illustration — PySide6 balance cockpit showing live green support polygon with CoM/ZMP dots, 0.5 s fall probability gauge, leg torque bars, Classical vs. RL selector, and big Push button.'
      )}
      ${renderStep(
        'Step 8.1 · Build the Live Balance & Push Cockpit',
        'Pair RViz2 + PlotJuggler layouts with a clean PySide6 operator panel subscribing directly to your locked ROS 2 topics. Include: (1) live top-down support polygon + CoM + ZMP view, (2) Force/Direction slider + <strong>PUSH ROBOT (/push)</strong> button, (3) Part 6 <code>p_fall(0.5 s)</code> gauge, (4) hip/knee/ankle torque bars, and (5) instant <strong>Classical vs. RL Acrobat</strong> toggle.',
        'Build a PySide6 app connected via rclpy QTimer (never blocking the Qt thread) displaying the convex-hull support polygon, CoM/ZMP dots, fall-probability gauge, leg torque bars, policy switcher, and a /push wrench trigger button.',
        'Clicking PUSH sends a real /push WrenchStamped, spikes p_fall, turns torque bars amber near saturation, and shows the controller recovering smoothly.'
      )}
      ${renderCheckpoint(
        'python3 part8_gui/balance_cockpit.py',
        'Updates at <code>&ge; 30 Hz</code> with live polygon/CoM/ZMP dots; toggling Classical &harr; RL changes push-recovery behavior without restarting the sim.'
      )}
      ${renderCapture('Screenshot of your running PySide6 cockpit right after firing a 135 N torso push.')}
    </section>

    <!-- PART 9 -->
    <section id="nf-part-9" class="card section-card">
      <div class="section-head">
        <span class="sec-num">Part 9</span>
        <div>
          <h2>Prototype Hardware Ladder &amp; Safety Harness</h2>
          <p>Honest real-world progression from an ESP32 CoM trainer to a harnessed 12&ndash;17 servo mini humanoid</p>
        </div>
      </div>
      <div class="ruthless-box">
        <strong>Honest Hardware Disclaimer &mdash; Rung 3 Walking Is NOT Guaranteed:</strong> Low-cost hobby bus servos
        have backlash, heating, and voltage droop. On Rung 3 (12&ndash;17 servo mini humanoid), <strong>real free walking
        is NOT guaranteed</strong>&mdash;full credit goes to <strong>solid standing balance + recovering gentle pushes</strong>
        inside a mandatory overhead bungee safety harness with a hardwired DC E-stop!
      </div>
      ${renderFigure(
        svgPart9MiniHumanoidWiring(),
        'Illustration — 3-Rung hardware wiring blocks (ESP32/Pi 5, BNO085 IMU, HX711/FSR foot force, fuse/E-stop, overhead harness) beside measured Sim-vs-Real gentle push tilt curve.'
      )}
      <h3>3-Rung Balance Hardware Ladder</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Rung</th>
              <th>Platform</th>
              <th>Sensors &amp; Actuators</th>
              <th>Mandatory Safety Limit</th>
              <th>Honest Success Goal</th>
            </tr>
          </thead>
          <tbody>
            ${ladderRows}
          </tbody>
        </table>
      </div>
      <h3>Subsystem Spec Table (No Unverified Prices)</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Subsystem</th>
              <th>Recommended Part Type</th>
              <th>Key Spec</th>
              <th>Interface / Role</th>
            </tr>
          </thead>
          <tbody>
            ${bomRows}
          </tbody>
        </table>
      </div>
      <h3>Sim-vs-Real Gap Calibration Table</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Measured Metric</th>
              <th>Sim Value</th>
              <th>Real Bench Value</th>
              <th>Physical Cause</th>
              <th>Calibration Fix (Feed to Part 10)</th>
            </tr>
          </thead>
          <tbody>
            ${gapRows}
          </tbody>
        </table>
      </div>
      ${renderCheckpoint(
        'python3 part9_hw/log_bench_push.py --tare-imu',
        'Logs real CoM tilt + measured HX711/FSR ZMP against gentle spring-scale nudges and exports <code>hw_calibration.json</code> for Part 10.'
      )}
      ${renderCapture('Photo of your Rung 1 / Rung 2 / Rung 3 bench setup showing the fuse, E-stop, or overhead safety harness.')}
    </section>

    <!-- PART 10 -->
    <section id="nf-part-10" class="card section-card">
      <div class="section-head">
        <span class="sec-num">Part 10</span>
        <div>
          <h2>FINALE &middot; NVIDIA Isaac Sim + Isaac Lab</h2>
          <p>Scale Unitree G1 / H1 across thousands of parallel rough-terrain envs, export ONNX, and pass MuJoCo sim2sim_check</p>
        </div>
      </div>
      ${renderFigure(
        svgPart10IsaacLabParallel(),
        'Illustration — Isaac Lab parallel Unitree G1/H1 environments using verified task IDs and rsl_rl/skrl/sb3, exporting acrobat_g1.onnx for MuJoCo sim2sim verification.'
      )}
      ${renderStep(
        'Step 10.1 · Train & Evaluate Verified G1 / H1 Isaac Lab Tasks',
        'Load your Part 9 <code>hw_calibration.json</code> (CoM offset, latency, motor strength &amp; friction DR) into verified built-in Isaac Lab humanoid tasks: <code>Isaac-Velocity-Rough-G1-v0</code>, <code>Isaac-Velocity-Flat-G1-v0</code>, or <code>Isaac-Velocity-Rough-H1-v0</code>. Recommended RL runner for massive GPU parallel G1/H1 envs: <strong><code>rsl_rl</code></strong> (also supports <code>skrl</code>, <code>rl_games</code>, and <code>sb3</code> for smaller demos).',
        'Configure an Isaac Lab runner command for Isaac-Velocity-Rough-G1-v0 with rsl_rl, inject random pushes + friction/mass/latency DR from hw_calibration.json, evaluate on unseen rough terrain seeds, export acrobat_g1.onnx + joint manifest JSON, and run MuJoCo sim2sim_check.',
        'Policy tracks commanded velocity over unseen rough terrain &amp; pushes in Isaac Lab, exports ONNX + joint manifest, and stands/walks cleanly inside MuJoCo <code>sim2sim_check</code>.'
      )}
      ${renderCode(
        'terminal · verified Isaac Lab G1 / H1 commands (wrapped)',
        `# Recommended: rsl_rl on thousands of parallel GPU G1 envs
./isaaclab.sh -p scripts/reinforcement_learning/rsl_rl/train.py \\
  --task Isaac-Velocity-Rough-G1-v0 --num_envs 2048 --headless

# Alternatives: flat G1 or taller 19-DoF H1 (also supports skrl / rl_games / sb3)
./isaaclab.sh -p scripts/reinforcement_learning/rsl_rl/play.py \\
  --task Isaac-Velocity-Flat-G1-v0 --num_envs 16

# Verify cross-engine parity back in MuJoCo Menagerie unitree_g1
python3 part10_isaac/sim2sim_check.py \\
  --onnx logs/acrobat_g1.onnx --manifest logs/joint_manifest.json`
      )}
      <h3>4 Common Isaac Lab Humanoid Breakages</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Symptom</th>
              <th>Likely Cause</th>
              <th>Fix</th>
            </tr>
          </thead>
          <tbody>
            ${isaacBreakRows}
          </tbody>
        </table>
      </div>
      ${renderCheckpoint(
        'python3 part10_isaac/sim2sim_check.py --strict',
        'Confirms matching joint order, <code>q_default</code>, and push survival within tolerance across Isaac Lab and MuJoCo (<em>target &mdash; tune</em>).'
      )}
      ${renderCapture('Screenshot of your Unitree G1 / H1 policy walking rough terrain inside Isaac Sim / Isaac Lab.')}
    </section>

    <!-- 14 OUTPUTS & RUBRIC -->
    <section id="nf-outputs-rubric" class="card section-card">
      <div class="section-head">
        <span class="sec-num">14</span>
        <div>
          <h2>Survival Chart, Pass Targets &amp; Rubric</h2>
          <p>Unique Portfolio Deliverable: &ldquo;Push Test Video + Survival Chart&rdquo; &amp; 100-Point Assessment</p>
        </div>
      </div>
      ${renderFigure(
        svgPushSurvivalPolarChart(),
        'Illustration — Unique Deliverable: Push Test Survival Chart comparing max push force (N, 0.15 s pulse) survived across 8 compass directions for Baseline LIPM+ICP vs. RL Acrobat.'
      )}
      <h3>8-Direction Push Survival Matrix (<em>Targets &mdash; Tune for Your Humanoid &amp; Pulse</em>)</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Direction</th>
              <th>Angle</th>
              <th>Baseline LIPM+ICP</th>
              <th>RL Acrobat</th>
              <th>Gain</th>
              <th>Dominant Recovery Motion</th>
            </tr>
          </thead>
          <tbody>
            ${survivalRows}
          </tbody>
        </table>
      </div>
      <div class="scoreboard-grid">
        <div class="score-tile">
          <div class="score-val">144&ndash;188 N</div>
          <div class="score-lbl">Target: Push force survived (0.15 s pulse, 8 directions)</div>
        </div>
        <div class="score-tile">
          <div class="score-val">&ge; 90%</div>
          <div class="score-lbl">Target: Fall predictor recall on disjoint episodes</div>
        </div>
        <div class="score-tile">
          <div class="score-val">20+ m</div>
          <div class="score-lbl">Target: Rough-terrain walk + sample carry distance</div>
        </div>
        <div class="score-tile">
          <div class="score-val">+51% Gain</div>
          <div class="score-lbl">Target: RL Acrobat push survival vs. LIPM baseline</div>
        </div>
        <div class="score-tile">
          <div class="score-val">&lt; 3 ms</div>
          <div class="score-lbl">Target: Single-CPU fall-predictor inference latency</div>
        </div>
        <div class="score-tile">
          <div class="score-val">&le; 15% Drift</div>
          <div class="score-lbl">Target: Isaac Lab &harr; MuJoCo sim2sim parity tolerance</div>
        </div>
      </div>
      <p class="micro-note"><strong>Note:</strong> All numeric pass thresholds above are <em>targets &mdash; tune</em> to your exact humanoid model (G1 vs. H1), foot size, friction range, and push pulse width.</p>
      <h3>Required Deliverables</h3>
      <ul class="deliv-list">
        <li><strong>Push Test Video + Survival Chart (PDF/PNG):</strong> side-by-side clip of 135 N +X shove, weakest heel push (&minus;X, 180&deg;), and rough slope sample carry alongside the 8-direction polar Survival Chart.</li>
        <li><strong>Complete Codebase + Locked Contracts:</strong> <code>part1_sim</code> &rarr; <code>part10_isaac</code> sharing <code>contracts/topics.py</code> and <code>joint_manifest.json</code>.</li>
        <li><strong>Gazebo Lean Table + MuJoCo Parity Log:</strong> CSV + plot confirming foot size &times; friction effects and honest Gazebo limits.</li>
        <li><strong>Fall Predictor Disjoint Report:</strong> precision/recall (&ge; 90% target), false-alarm rate, and CPU inference latency ms.</li>
        <li><strong>Hardware Ladder Safety Log &amp; Calibration JSON:</strong> photo of fuse/E-stop/harness + measured Sim-vs-Real gap table.</li>
      </ul>
      <h3>100-Point Assessment Rubric</h3>
      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Criterion</th>
              <th>Evidence Required</th>
              <th>Pts</th>
            </tr>
          </thead>
          <tbody>
            ${rubricRows}
            <tr class="total-row">
              <td colspan="2" class="fw6">Total Score</td>
              <td class="mono pts-cell fw6">100</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- 15 RESOURCES & INSTRUCTOR NOTES -->
    <section id="nf-resources-notes" class="card resources-card">
      <div class="section-head">
        <span class="sec-num">15</span>
        <div>
          <h2>Free Verified Resources &amp; Optional Challenges</h2>
          <p>Official BSD-3-Clause humanoid assets, ROS 2 bridges, Isaac Lab documentation &amp; stretch ideas</p>
        </div>
      </div>
      <ul class="res-list">
        ${resourceItems}
      </ul>
      <h3>Optional Stretch Challenges</h3>
      <ol class="tight-list">
        <li><strong>Get-Up Recovery Policy:</strong> train a second RL Acrobat skill in MuJoCo/Isaac Lab to stand back up after a full knock-down fall.</li>
        <li><strong>Stair &amp; Curb Climb:</strong> extend the Part 5 footstep planner and Part 10 heightfield curriculum to climb 12 cm curbs while carrying the sample.</li>
        <li><strong>Online CoM Payload Estimator:</strong> detect sudden +2 kg sample pickup inside the IMU/torque stream and shift LIPM mass parameters live.</li>
      </ol>
    </section>

    <section class="card instructor-card">
      <h3>Notes for the Instructor</h3>
      <ul class="notes-list">
        <li><strong>Series Finale (Projects 1&ndash;4):</strong> Complete progression across 1. Mobile Robot (<em>Slip Hunter</em>) &rarr; 2. Drone (<em>Gust Rider</em>) &rarr; 3. Industrial Arm (<em>Wear Watcher</em>) &rarr; 4. Humanoid (<em>Never Fall</em>). Every project shares the obstacle-avoidance + minimum-risk/energy path + sample retrieval + Any-AI Playbook structure.</li>
        <li><strong>Verified Assets &amp; Licences:</strong> Unitree G1 (29-DoF standard / 23-DoF variant) and Unitree H1 (19-DoF) are verified under <strong>BSD-3-Clause</strong> in MuJoCo Menagerie and <code>unitree_ros2</code>. ROS 2 Humble bridge uses <code>moveit/mujoco_ros2_control</code> (<code>humble</code> branch) / upstream <code>ros-controls/mujoco_ros2_control</code>.</li>
        <li><strong>Honesty Gates:</strong> Expect students to document why Gazebo Fortress stays static-lean only, why standard single-CPU SB3 struggles on 29-DoF humanoids without locking upper body / switching to <code>rsl_rl</code>, and why Rung 3 mini-humanoid hardware scores on harnessed standing + gentle push recovery rather than free walking.</li>
        <li><strong>Verified Isaac Lab Configs &amp; Safety:</strong> Confirm built-in task IDs <code>Isaac-Velocity-Rough-G1-v0</code>, <code>Isaac-Velocity-Flat-G1-v0</code>, and <code>Isaac-Velocity-Rough-H1-v0</code>. Require physical inspection of fuses, E-stops, and overhead bungee harnesses before powering Rung 3 hardware.</li>
      </ul>
    </section>
  </div>
  `;
}

export function buildNeverFallStandaloneHtml(): string {
  const css = buildTaskSheetCss({
    topLeft: 'PROJECT 4 · HUMANOID: NEVER FALL',
    topRight: 'ROS 2 HUMBLE · UNITREE G1 · MUJOCO · ISAAC LAB',
    footerLabel: 'Never Fall — Humanoid Project 4',
  });
  const body = buildNeverFallBodyHtml({ interactiveReactCheckboxes: false });

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Project 4 – Humanoid: Never Fall</title>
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
        <span>Project 4 · Humanoid: Never Fall</span>
      </div>
      <button type="button" class="standalone-print-btn" onclick="window.print()">Print / Save PDF</button>
    </div>
  </div>
  ${body}
  <div class="screen-footer no-print">Never Fall — Humanoid Project 4 · A4 Print-Ready Student Sheet</div>
  <script>
    const STORAGE_KEY = 'humanoid_never_fall_checklist_v1';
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
