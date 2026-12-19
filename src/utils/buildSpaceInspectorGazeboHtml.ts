import {
  SPACE_INSPECTOR_GZ_BRIDGE_TABLE,
  SPACE_INSPECTOR_GZ_CHECKLIST_ITEMS,
  SPACE_INSPECTOR_GZ_CONTRACTS,
  SPACE_INSPECTOR_GZ_CUSTOM_MSGS,
  SPACE_INSPECTOR_GZ_EXPECTED_TARGETS,
  SPACE_INSPECTOR_GZ_PHYSICS_EXPERIMENTS,
  SPACE_INSPECTOR_GZ_PROPERTY_METADATA,
  SPACE_INSPECTOR_GZ_RESOURCES,
  SPACE_INSPECTOR_GZ_RUBRIC,
  SPACE_INSPECTOR_GZ_SCORE_SAMPLE,
  SPACE_INSPECTOR_GZ_SENSORS_TABLE,
  SPACE_INSPECTOR_GZ_TEMPERATURES,
  SPACE_INSPECTOR_GZ_TROUBLESHOOTING,
} from '../data/spaceInspectorGazeboContent';
import {
  svgSiGzBridgeArrows,
  svgSiGzContractGraphic,
  svgSiGzCoreSwap,
  svgSiGzDataFlow,
  svgSiGzHeaderMotif,
  svgSiGzMindMap,
  svgSiGzMockDashboard,
  svgSiGzMockRviz2,
  svgSiGzPackageTree,
  svgSiGzPinholeProjection,
  svgSiGzReplayFlow,
  svgSiGzRobotLayout,
  svgSiGzSafetyGate,
  svgSiGzSatelliteWorld,
  svgSiGzTfTree,
  svgSiGzThermalPipeline,
  svgSiGzThrusterFrames,
} from '../data/spaceInspectorGazeboSvgs';
import { buildTaskSheetCss } from './sheetCss';

function esc(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function verifyBadge(): string {
  return '<span class="tag-pill" style="border-color:#F2541B;color:#C93B08;background:#F6ECE8;font-size:8.5px;padding:1px 5px;margin-left:4px;">verify</span>';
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

function sectionHead(num: string, title: string, subtitle: string): string {
  return `
    <div class="section-head">
      <span class="sec-num">${esc(num)}</span>
      <div>
        <h2>${esc(title)}</h2>
        <p>${esc(subtitle)}</p>
      </div>
    </div>
  `;
}

export function buildSpaceInspectorGazeboBodyHtml(opts?: {
  interactiveReactCheckboxes?: boolean;
}): string {
  const interactive = Boolean(opts?.interactiveReactCheckboxes);

  const metadataRows = SPACE_INSPECTOR_GZ_PROPERTY_METADATA.map((item) => {
    if (item.type === 'tags') {
      const tagsHtml = item.value.map((t) => `<span class="tag-pill">${esc(t)}</span>`).join(' ');
      return `<tr><th>${esc(item.key)}</th><td>${tagsHtml}</td></tr>`;
    }
    if (item.type === 'priority') {
      return `<tr><th>${esc(item.key)}</th><td><span class="prop-priority">${esc(item.value)}</span></td></tr>`;
    }
    return `<tr><th>${esc(item.key)}</th><td>${esc(item.value)}</td></tr>`;
  }).join('');

  const checklistHtml = SPACE_INSPECTOR_GZ_CHECKLIST_ITEMS.map((item) => {
    const attrs = interactive
      ? `type="checkbox" id="${esc(item.id)}" data-checklist-id="${esc(item.id)}"`
      : `type="checkbox" id="${esc(item.id)}"`;
    return `
      <label class="chk-row">
        <input ${attrs} />
        <span class="chk-box" aria-hidden="true"></span>
        <span class="chk-text">${esc(item.label)}</span>
        <span class="chk-ref">${esc(item.partRef)}</span>
      </label>
    `;
  }).join('');

  const contractRows = SPACE_INSPECTOR_GZ_CONTRACTS.map(
    (r) => `
      <tr>
        <td class="mono">${esc(r.topic)}</td>
        <td class="mono">${esc(r.ros2Type)}</td>
        <td>${esc(r.origin)}</td>
        <td>${esc(r.qosNote)}</td>
        <td class="mono">${esc(r.rate)}</td>
      </tr>
    `
  ).join('');

  const customMsgRows = SPACE_INSPECTOR_GZ_CUSTOM_MSGS.map(
    (m) => `
      <tr>
        <td class="mono fw6">${esc(m.msgFile)}</td>
        <td class="mono">${esc(m.task1Json)}</td>
        <td class="mono">${esc(m.rosFields)}</td>
        <td class="mono">${esc(m.topic)}</td>
      </tr>
    `
  ).join('');

  const tempRows = SPACE_INSPECTOR_GZ_TEMPERATURES.map(
    (t) => `
      <tr>
        <td class="fw6">${esc(t.surface)}</td>
        <td class="mono">${esc(t.kelvin)}</td>
        <td class="mono">${esc(t.celsius)}</td>
        <td>${esc(t.gazeboSetup)}</td>
        <td>${esc(t.appearance)}</td>
      </tr>
    `
  ).join('');

  const sensorSpecRows = SPACE_INSPECTOR_GZ_SENSORS_TABLE.map(
    (s) => `
      <tr>
        <td class="fw6">${esc(s.sensor)}</td>
        <td class="mono">${esc(s.gazeboType)}</td>
        <td>${esc(s.fovOrSpec)}</td>
        <td class="mono">${esc(s.resolution)}</td>
        <td class="mono">${esc(s.rate)}</td>
        <td class="mono">${esc(s.topic)}</td>
      </tr>
    `
  ).join('');

  const bridgeRows = SPACE_INSPECTOR_GZ_BRIDGE_TABLE.map(
    (b) => `
      <tr>
        <td class="mono">${esc(b.rosTopic)}</td>
        <td class="mono">${esc(b.rosType)}</td>
        <td class="mono" style="text-align:center;color:#C93B08;font-weight:700;">${esc(b.direction)}</td>
        <td class="mono">${esc(b.ignTopic)}<br/><span style="color:#5A5D62;font-size:8.6px;">${esc(b.ignType)}</span></td>
        <td>${esc(b.note)}${b.needsVerify ? verifyBadge() : ''}</td>
      </tr>
    `
  ).join('');

  const expRows = SPACE_INSPECTOR_GZ_PHYSICS_EXPERIMENTS.map(
    (e) => `
      <tr>
        <td class="mono fw6">${e.id}</td>
        <td class="fw6">${esc(e.title)}</td>
        <td>${esc(e.setup)}</td>
        <td>${esc(e.prediction)}</td>
        <td class="mono">${esc(e.measuredPlaceholder)}</td>
        <td>${esc(e.lesson)}</td>
      </tr>
    `
  ).join('');

  const targetRows = SPACE_INSPECTOR_GZ_EXPECTED_TARGETS.map(
    (t) => `
      <tr>
        <td class="fw6">${esc(t.metric)}</td>
        <td class="mono">${esc(t.target)}</td>
        <td class="mono">${esc(t.howToCheck)}</td>
      </tr>
    `
  ).join('');

  const scoreRows = SPACE_INSPECTOR_GZ_SCORE_SAMPLE.map(
    (r) => `
      <tr>
        <td class="mono fw6">${esc(r.id)}</td>
        <td>${esc(r.type)}</td>
        <td class="mono">${esc(r.trueXyz)}</td>
        <td class="mono">${esc(r.foundXyz)}</td>
        <td class="mono">${esc(r.errorM)}</td>
        <td class="fw6" style="color:${r.status === 'MATCH' ? '#4D6310' : r.status === 'MISS' ? '#C93B08' : '#7C2D12'};">${esc(r.status)}</td>
      </tr>
    `
  ).join('');

  const troubleshootRows = SPACE_INSPECTOR_GZ_TROUBLESHOOTING.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.symptom)}</td>
        <td>${esc(r.cause)}</td>
        <td>${esc(r.fix)}</td>
      </tr>
    `
  ).join('');

  const rubricTotal = SPACE_INSPECTOR_GZ_RUBRIC.reduce((sum, r) => sum + r.points, 0);
  const rubricRows = SPACE_INSPECTOR_GZ_RUBRIC.map(
    (r) => `
      <tr>
        <td class="fw6">${esc(r.criterion)}</td>
        <td>${esc(r.details)}</td>
        <td class="num mono fw6">${r.points}</td>
      </tr>
    `
  ).join('');

  const resourceItems = SPACE_INSPECTOR_GZ_RESOURCES.map(
    (r) => `
      <li>
        <a href="${esc(r.url)}" target="_blank" rel="noreferrer">${esc(r.title)}</a>
        — ${esc(r.description)}
      </li>
    `
  ).join('');

  return `
  <!-- COVER -->
  <section id="sigz-cover" class="card header-card blueprint-header">
    <span class="screw tl"></span><span class="screw tr"></span><span class="screw bl"></span><span class="screw br"></span>
    <div class="header-top">
      <div class="header-copy">
        <div class="kicker-line">
          <span class="node-dot" aria-hidden="true"></span>
          <span>SPACE INSPECTOR SERIES &middot; TASK 2 OF 2 &middot; DIGITAL TWIN</span>
        </div>
        <h1>Space Inspector – Task 2: The Gazebo Digital Twin</h1>
        <p class="subtitle">
          Replace the fake 2D world from Task 1 with a real zero-gravity physics world in <strong>Gazebo Fortress</strong>, bridge every sensor into <strong>ROS 2 Humble</strong>, visualize RGB, thermal and depth feeds in <strong>RViz2</strong>, and drive the <strong>exact same dashboard</strong> through a new <code>Ros2Source</code> plug-in.
        </p>
      </div>
      <div class="header-svg-wrap">${svgSiGzHeaderMotif()}</div>
    </div>

    <table class="prop-table">
      <tbody>${metadataRows}</tbody>
    </table>

    <div class="callout-info" style="margin-top:12px;">
      <strong>What a Digital Twin Is (Plain Words):</strong> A digital twin is a video-game copy of a real spacecraft that obeys real physics. When you fire a thruster, the robot really drifts, spins, bounces off a solar panel, and drains battery. Everything downstream of <code>SensorSource</code> from Task 1 stays untouched.
    </div>
  </section>

  <!-- 00 BIG PICTURE -->
  <section id="sigz-big-picture" class="card mindmap-card">
    ${sectionHead('00', 'Big Picture & Same Core, New World', 'Mind map, end-to-end data path & Task 1 → Task 2 adapter swap')}
    ${renderFigure(svgSiGzMindMap(), 'Illustration — Whole-project mind map linking Gazebo Fortress physics, ros_gz_bridge, custom sensors, vision projection, RViz2, and the unchanged Task 1 dashboard.')}
    ${renderFigure(svgSiGzDataFlow(), 'Illustration — End-to-end sensor stream (solid charcoal) and Admin command return loop (dashed orange).')}
    ${renderFigure(svgSiGzCoreSwap(), 'Illustration — Core-independence rule: changing SOURCE=sim to SOURCE=gazebo swaps only the input plug-in.')}

    <div class="concept-grid" style="margin-top:10px;">
      <div class="concept-item">
        <strong>What changes on the dashboard</strong>
        <p><strong>1.</strong> Badge switches to <code>GAZEBO</code><br/><strong>2.</strong> Sim clock &amp; real-time factor (RTF)<br/><strong>3.</strong> Live rendered RGB / Thermal / Depth tabs</p>
      </div>
      <div class="concept-item">
        <strong>New telemetry &amp; truth checks</strong>
        <p><strong>4.</strong> Physics panel (velocity, thrust, Δv, L)<br/><strong>5.</strong> Findings carry true 3D world XYZ<br/><strong>6.</strong> Admin-only score vs <code>damage_manifest.yaml</code></p>
      </div>
      <div class="concept-item">
        <strong>Everything else stays identical</strong>
        <p>Topic names, mission FSM states, FastAPI SSE routes, palette switcher, Admin passcode flow, and private-window Replay mode.</p>
      </div>
    </div>
  </section>

  <!-- 01 HOW WE WORK -->
  <section id="sigz-how-we-work" class="card concept-card">
    ${sectionHead('01', 'How We Work & Ruthless Review Gate', 'Engineer → Project Manager → AI Studio tickets + any AI for ROS/Gazebo code')}
    <div class="split-two align-top">
      <div class="concept-item">
        <strong>Your Team Roles</strong>
        <ul>
          <li><strong>You (Engineer):</strong> Run Gazebo, check <code>ros2 topic hz</code>, capture RViz2 screenshots, and sign off every gate.</li>
          <li><strong>PM Reviewer (Any AI):</strong> Reviews contracts, writes sharp fix tickets, refuses hand-waving.</li>
          <li><strong>AI Studio (Dashboard Tickets):</strong> Use the instructor ticket pack (<em>Task 2 Dashboard Ticket Pack</em>) only for the <code>GAZEBO</code> badge, Physics panel &amp; admin score card.</li>
          <li><strong>Any AI (ROS 2 / Gazebo Code):</strong> Generate SDF, bridge YAML, and nodes — then <em>test before trust</em>.</li>
        </ul>
      </div>
      <div class="concept-item">
        <strong>Log Every Prompt (<code>PROMPTS.md</code>)</strong>
        <p>Record your prompt, what AI gave back, what broke, and the exact command that proved the fix. Before moving past any Part, pass the <strong>explain-your-code gate</strong>: answer in plain English why each file works.</p>
        <div class="callout-warn" style="margin-top:8px;margin-bottom:0;">
          <strong>Ruthless Review Example:</strong> <em>&ldquo;REJECT — your robot pushed sideways because you sent body-frame force straight to <code>ApplyLinkWrench</code>. Add quaternion rotation <code>R(q)</code>, re-run Experiment 3, and paste the plot.&rdquo;</em>
        </div>
      </div>
    </div>
  </section>

  <!-- 02 CHECKLIST -->
  <section id="sigz-checklist" class="card checklist-card">
    ${sectionHead('02', 'Finish Checklist (12 Milestones)', 'Track progress from colcon build to side-by-side digital twin proof')}
    <div class="checklist-grid">${checklistHtml}</div>
  </section>

  <!-- PART 0 -->
  <section id="sigz-part-0" class="card concept-card">
    ${sectionHead('Part 0', 'What Changes & the Physics of Space', 'Task 1 vs Task 2 diff, everyday analogies & zero-gravity sun/shadow primer')}
    ${renderFigure(svgSiGzCoreSwap(), 'Illustration — Only the sensor adapter changes when upgrading from Task 1 (SimSource) to Task 2 (Ros2Source).')}

    <div class="concept-grid">
      <div class="concept-item">
        <strong>Radio Channels (Topics)</strong>
        <p>A topic is a radio channel. Gazebo talks on Ignition channels; ROS 2 talks on ROS channels. A <strong>bridge</strong> is a translator sitting between them.</p>
      </div>
      <div class="concept-item">
        <strong>Family Tree (TF) &amp; Wrench</strong>
        <p><strong>TF</strong> is a family tree of coordinate frames linking <code>world</code> to every lens. A <strong>wrench</strong> is a push (force N) plus a twist (torque N·m).</p>
      </div>
      <div class="concept-item">
        <strong>Two Pictures of Space</strong>
        <p><strong>Gazebo</strong> is the real world (physics + shadows). <strong>RViz2</strong> is the robot&rsquo;s own picture built strictly from what its sensors report.</p>
      </div>
    </div>

    ${renderStep(
      'Step 0.1 · Lock the Humble + Fortress Environment',
      'Confirm Ubuntu 22.04, ROS 2 Humble, and Gazebo Fortress binaries (<code>ign gazebo</code>, never <code>gz sim</code> or classic <code>gazebo_ros_pkgs</code>). Create a Python virtualenv with <code>--system-site-packages</code> so <code>rclpy</code> and FastAPI/YOLO share one interpreter without breaking Humble&rsquo;s NumPy 1.x bindings.',
      'Give me the exact Ubuntu 22.04 commands to install ros-humble-ros-gz, create a Python 3.10 venv using --system-site-packages with numpy<2, and verify ign gazebo --versions without touching classic Gazebo.',
      '<code>ign gazebo --versions</code> reports Fortress 6.x and <code>python3 -c "import rclpy, fastapi"</code> exits cleanly with code 0.'
    )}
    ${renderCode('bash · Fortress + Humble check & safe venv', `
sudo apt update && sudo apt install -y ros-humble-ros-gz python3-venv python3-colcon-common-extensions
source /opt/ros/humble/setup.bash
ign gazebo --versions   # Expect Gazebo Fortress 6.x (NOT Garden/Harmonic!)
python3 -m venv --system-site-packages .venv
source .venv/bin/activate
pip install "numpy<2" fastapi uvicorn pydantic trimesh opencv-python-headless
python3 -c "import rclpy, cv2, fastapi; print('OK:', cv2.__version__)"
`)}
    ${renderCheckpoint('ign gazebo --versions && ros2 pkg list | grep ros_gz', 'Prints Fortress 6.x plus <code>ros_gz_bridge</code>, <code>ros_gz_image</code>, and <code>ros_gz_sim</code>.')}
    ${renderQuestion('Why does running pip install numpy inside a normal venv break ROS 2 Humble cv_bridge?', 'Humble apt binaries were compiled against NumPy 1.x C headers; NumPy 2.x triggers an ABI crash and an isolated venv hides /opt/ros/humble rclpy.')}
    ${renderHardMode('Document every installed apt version and check Fortress LTS EOL status (May 2027) on gazebosim.org inside your repo README.')}
  </section>

  <!-- PART 1 -->
  <section id="sigz-part-1" class="card concept-card">
    ${sectionHead('Part 1', 'Workspace, Packages & Locked Contracts', '8-package colcon tree & translating Task 1 JSON schemas into .msg files')}
    ${renderFigure(svgSiGzPackageTree(), 'Illustration — Required 8-package ROS 2 Humble colcon workspace tree alongside the reused Task 1 core.')}
    ${renderFigure(svgSiGzContractGraphic(), 'Illustration — Locked topic families grouped by QoS profile and sensor role.')}

    <h3>Task 1 JSON &rarr; <code>inspector_interfaces</code> (.msg Mapping)</h3>
    <table class="data-table contracts-table">
      <thead><tr><th>File</th><th>Task 1 JSON Schema</th><th>ROS 2 .msg Fields</th><th>Topic</th></tr></thead>
      <tbody>${customMsgRows}</tbody>
    </table>

    <h3>Full Locked Topic Contract (All Task 1 Names Preserved)</h3>
    <table class="data-table contracts-table">
      <thead><tr><th>Topic Name</th><th>ROS 2 Type</th><th>Origin</th><th>QoS</th><th>Rate</th></tr></thead>
      <tbody>${contractRows}</tbody>
    </table>

    ${renderStep(
      'Step 1.1 · Scaffold inspector_interfaces & Build Workspace',
      'Create the <code>ament_cmake</code> package <code>inspector_interfaces</code> with the 4 custom <code>.msg</code> files above, plus the 7 remaining packages shown in Diagram 04.',
      'Generate CMakeLists.txt and package.xml for ROS 2 Humble ament_cmake package inspector_interfaces building Radiation.msg, CommsLink.msg, Finding.msg, and MissionCmd.msg with std_msgs and geometry_msgs.',
      'All 8 packages build via <code>colcon build --symlink-install</code> with zero warnings and <code>ros2 interface list</code> shows your 4 messages.'
    )}
    ${renderCheckpoint('colcon build --symlink-install && source install/setup.bash && ros2 interface show inspector_interfaces/msg/Finding', 'Prints every field including <code>geometry_msgs/Point position_world</code>.')}
    ${renderQuestion('Why must /inspector/estop use transient_local durability while camera topics use best_effort?', 'If a thruster node restarts after E-stop was pressed, transient_local immediately delivers the latched stop message; cameras prefer fresh frames over retransmitting stale images.')}
    ${renderHardMode('Add a unit test in inspector_interfaces that round-trips every Task 1 JSON payload through the ROS 2 message type with zero lost fields.')}
  </section>

  <!-- PART 2 -->
  <section id="sigz-part-2" class="card concept-card">
    ${sectionHead('Part 2', 'Build the Spacecraft World', 'Zero-gravity SDF generator, hard directional sun, planted damage & ground-truth manifest')}
    ${renderFigure(svgSiGzSatelliteWorld(), 'Illustration — Zero-g satellite digital twin showing sunlit side, deep shadow, planted crack/dent/hotspot damage, radiation marker, and comms relay.')}

    <h3>Kelvin Temperature Plan (Thermal System Plugin)</h3>
    <table class="data-table">
      <thead><tr><th>Surface</th><th>Kelvin</th><th>Celsius</th><th>Gazebo Fortress Setup</th><th>Thermal Color</th></tr></thead>
      <tbody>${tempRows}</tbody>
    </table>

    ${renderStep(
      'Step 2.1 · Write world_gen.py + damage_manifest.yaml',
      'Write a deterministic Python generator using <code>numpy</code> + <code>trimesh</code> + Task 1 OpenCV crack textures. It outputs <code>space_world.sdf</code> (gravity <code>0 0 0</code>, one directional sun, minimal ambient light), dent meshes, heat-signature PNGs, and <code>damage_manifest.yaml</code> storing exact ground-truth poses.',
      'Write a Python script world_gen.py for Gazebo Fortress SDF 1.8 that creates a zero-gravity satellite world with Sensors (ogre2), ApplyLinkWrench, one bright directional sun, near-zero ambient light, a crack texture, a trimesh dent panel, a thermal heat_signature hotspot (255–410 K), and writes damage_manifest.yaml.',
      'Opening the world in <code>ign gazebo -r space_world.sdf</code> shows stark lit/shadow contrast on the satellite and a clean YAML manifest with ≥5 planted defects.'
    )}
    ${renderCode('xml · Key Fortress world plugins & thermal visual', `
<gravity>0 0 0</gravity>
<plugin filename="libignition-gazebo-sensors-system.so" name="ignition::gazebo::systems::Sensors">
  <render_engine>ogre2</render_engine>
</plugin>
<plugin filename="ignition-gazebo-apply-link-wrench-system" name="ignition::gazebo::systems::ApplyLinkWrench"/>
<!-- On a solar panel visual with variable hotspot PNG: -->
<plugin filename="ignition-gazebo-thermal-system" name="ignition::gazebo::systems::Thermal">
  <heat_signature>materials/textures/panel_hotspot.png</heat_signature>
  <min_temp>255.0</min_temp>
  <max_temp>410.0</max_temp>
</plugin>
`)}
    ${renderCheckpoint('python3 src/inspector_gazebo/scripts/world_gen.py --seed 42 && ign gazebo -r src/inspector_gazebo/worlds/space_world.sdf', 'Satellite floats stationary with crisp shadows and zero drift.')}
    ${renderQuestion('Why does the RGB camera go blind behind the satellite while the thermal camera still spots the hotspot?', 'RGB depends on reflected sun photons; thermal renders emitted infrared temperature from each object (255–410 K) independently of sunlight.')}
    ${renderHardMode('Parameterize world_gen.py with --num-defects and --sun-angle to produce 3 unseen test worlds for evaluating vision generalization.')}
    ${renderCapture('Gazebo Fortress viewport showing the sunlit side vs deep shadow side of your generated satellite.')}
  </section>

  <!-- PART 3 -->
  <section id="sigz-part-3" class="card concept-card">
    ${sectionHead('Part 3', 'Build the Inspector Robot', 'Mass, inertia, 5 native Gazebo sensors, matching URDF & TF family tree')}
    ${renderFigure(svgSiGzRobotLayout(), 'Illustration — Free-flyer inspector chassis showing sensor placement, thruster nozzles, and REP-103 axes.')}
    ${renderFigure(svgSiGzTfTree(), 'Illustration — Complete TF2 frame tree uniting world, odom, base_link, sensor links, and Z-forward optical frames.')}

    <h3>Robot Inertia &amp; Sensor Budget (Tuned for Near Real-Time)</h3>
    <table class="data-table">
      <thead><tr><th>Sensor / Link</th><th>Gazebo Type / Plugin</th><th>FOV / Spec</th><th>Resolution</th><th>Rate</th><th>ROS 2 Topic</th></tr></thead>
      <tbody>${sensorSpecRows}</tbody>
    </table>

    ${renderStep(
      'Step 3.1 · Author inspector.sdf & Mirror inspector.urdf',
      'Build <code>inspector.sdf</code> with box inertia (12.0 kg), <code>camera</code>, <code>thermal</code> (L16 + <code>ThermalSensor</code> plugin), <code>depth_camera</code>, <code>imu</code> (with Gaussian noise), 1×1 <code>gpu_lidar</code> for range, <code>LinearBatteryPlugin</code>, <code>OdometryPublisher</code> (<code>dimensions=3</code>), and <code>PosePublisher</code>. Write a clean matching URDF with identical link names for RViz2.',
      'Write a Gazebo Fortress SDF model for a 12 kg free-flyer space inspector with RGB, thermal (mono16, min 240 K max 450 K, res 0.01), depth_camera, noisy IMU, 1x1 gpu_lidar range ray, LinearBatteryPlugin, and 3D OdometryPublisher. Include exact matching link names for a separate RViz2 URDF.',
      'Spawned robot floats calmly in zero-g, publishes Ignition topics verified by <code>ign topic -l</code>, and passes <code>check_urdf</code>.'
    )}
    ${renderCheckpoint('ign topic -l | grep inspector && check_urdf src/inspector_description/urdf/inspector.urdf', 'Lists all camera/IMU/odom/battery topics and prints <code>Successfully Parsed XML</code>.')}
    ${renderQuestion('Why do we keep both an SDF for Gazebo and a hand-written URDF for RViz2 RobotModel?', 'Gazebo Fortress uses native SDF tags for thermal/depth/battery plugins, while robot_state_publisher and RViz2 read standard URDF links with identical names to draw the TF tree cleanly.')}
    ${renderHardMode('Add realistic solar-wing reflection noise and off-center mass offset (0.04 m) so pure translational pushes induce subtle spin torque.')}
  </section>

  <!-- PART 4 -->
  <section id="sigz-part-4" class="card concept-card">
    ${sectionHead('Part 4', 'Bridge Gazebo to ROS 2 & First RViz2 Look', 'YAML bridge config, [ ] @ direction rules, /clock, use_sim_time & optical frames')}
    ${renderFigure(svgSiGzBridgeArrows(), 'Illustration — Direction symbols for ros_gz_bridge: [ Gazebo→ROS, ] ROS→Gazebo, @ two-way.')}

    <h3>Verified Bridge Mapping Table (<code>bridge.yaml</code>)</h3>
    <table class="data-table contracts-table">
      <thead><tr><th>ROS 2 Topic</th><th>ROS Type</th><th>Dir</th><th>Gazebo Topic / Type</th><th>Notes</th></tr></thead>
      <tbody>${bridgeRows}</tbody>
    </table>

    <div class="callout-warn">
      <strong>Honest Humble Wrench Note:</strong> <code>EntityWrench</code> support landed in <code>ros_gz</code> Humble via backport #573 (<code>&ge; 0.244.16</code>). If your locked apt install lacks it, launch our tiny <code>wrench_fallback.py</code> helper node that listens to <code>/inspector/thruster_cmd</code> and forwards forces via Gazebo Transport Python bindings (<code>ignition.transport11</code>) or <code>ign topic -t /world/space_world/wrench</code>.
    </div>

    ${renderStep(
      'Step 4.1 · Configure bridge.yaml, Static Optical TFs & /clock',
      'Create <code>bridge.yaml</code> translating all sensor topics using <code>GZ_TO_ROS</code>, plus <code>/clock</code>. Launch <code>static_transform_publisher</code> nodes with <code>rpy=(-1.5708, 0, -1.5708)</code> for all 3 optical frames. <strong>Important:</strong> in Humble, <code>override_frame_id</code> applies <em>globally</em> to every header-bearing message on one <code>parameter_bridge</code> node — run a dedicated per-camera bridge node when overriding optical frames (never put a single global <code>override_frame_id</code> on your shared multi-sensor bridge!).',
      'Create a ROS 2 Humble ros_gz_bridge YAML config mapping /clock, RGB, thermal, depth, PointCloud2, CameraInfo, IMU, LinearBatteryPlugin state, 3D Odometry, Pose_V->TF, and LaserScan. Launch separate parameter_bridge instances when setting override_frame_id per camera optical frame, with use_sim_time=True and 3 optical static transforms.',
      '<code>ros2 topic hz /inspector/rgb/image_raw</code> tracks ~15 Hz, IMU/odom keep their own frames, and RViz2 renders upright camera feeds with Fixed Frame set to <code>world</code>.'
    )}
    ${renderCode('yaml · bridge.yaml excerpt (Gazebo Fortress + Humble)', `
- ros_topic_name: "/clock"
  gz_topic_name: "/clock"
  ros_type_name: "rosgraph_msgs/msg/Clock"
  gz_type_name: "ignition.msgs.Clock"
  direction: "GZ_TO_ROS"
- ros_topic_name: "/inspector/thermal/image_raw"
  gz_topic_name: "/inspector/thermal/image_raw"
  ros_type_name: "sensor_msgs/msg/Image"
  gz_type_name: "ignition.msgs.Image"
  direction: "GZ_TO_ROS"
- ros_topic_name: "/world/space_world/wrench"
  gz_topic_name: "/world/space_world/wrench"
  ros_type_name: "ros_gz_interfaces/msg/EntityWrench"
  gz_type_name: "ignition.msgs.EntityWrench"
  direction: "ROS_TO_GZ"   # Verify apt version >= 0.244.16; else use wrench_fallback.py
`)}
    ${renderCheckpoint('ros2 run tf2_tools view_frames && ros2 topic hz /inspector/imu', 'Produces complete PDF frame tree (world → odom → base_link → optical) and ~50 Hz IMU.')}
    ${renderQuestion('Why does setting use_sim_time:=true matter when launching nodes alongside Gazebo?', 'Without /clock sync, ros2 nodes mix real wall-clock timestamps with sim-time sensor headers, breaking tf2 lookups and message_filters synchronization.')}
    ${renderHardMode('Compare CPU usage and latency between parameter_bridge and ros_gz_image (lazy:=true, qos:=sensor_data) with all 3 cameras active.')}
  </section>

  <!-- PART 5 -->
  <section id="sigz-part-5" class="card concept-card">
    ${sectionHead('Part 5', 'Sensors Gazebo Does Not Have & Colorizers', 'Radiation, comms-link, temperature probes, health monitor & Kelvin/depth colormap nodes')}
    ${renderFigure(svgSiGzThermalPipeline(), 'Illustration — Exact thermal (mono16 → Kelvin → INFERNO rgb8) and depth (32FC1 → mask finite → TURBO rgb8) colorizer pipelines.')}

    <div class="callout-info">
      <strong>Honest Limits to State in Your Repo:</strong> Gazebo Fortress has <em>no native</em> radiation, comms-link, or contact temperature-probe sensors. You build them honestly as ROS 2 nodes reading TF poses and thermal imagery. Also note: thermal cameras cannot see through blocking objects and quantize to <code>resolution</code>.
    </div>

    ${renderStep(
      'Step 5.1 · Build Custom Nodes in inspector_sensors',
      'Implement 5 clean nodes: <code>radiation_node</code> (inverse-square dose from source poses + noise), <code>comms_node</code> (free-space loss + satellite line-of-sight dropout), <code>temp_probe_node</code> (samples hot-spot center temperature from thermal raw), <code>health_monitor</code> (rate watchdog marking online/degraded/offline), and the two colorizers (<code>thermal_colorizer</code>, <code>depth_colorizer</code>).',
      'Write ROS 2 Humble rclpy nodes thermal_colorizer (mono16 * 0.01 -> Kelvin -> Inferno rgb8 on /inspector/thermal/image_color), depth_colorizer (mask inf/NaN -> Turbo), radiation_node, comms_node (ray-box occlusion check), and health_monitor.',
      'Thermal image glows orange/white on DMG-01 hot spot, radiation spikes near the green marker, and comms drops cleanly behind the satellite bus.'
    )}
    ${renderCheckpoint('ros2 topic echo /inspector/radiation --once && ros2 topic echo /inspector/health --once', 'Shows numeric <code>usv_per_hr</code> + alert level and every sensor marked <code>online</code>.')}
    ${renderQuestion('Why must depth_colorizer mask out inf and NaN before normalizing?', 'Empty deep space returns inf/NaN; computing min/max over non-finite values turns the entire depth image blank or solid black.')}
    ${renderHardMode('Inject a simulated 5-second camera freeze in health_monitor test mode and confirm the dashboard flips that sensor badge to degraded → offline automatically.')}
    ${renderCapture('Colorized thermal (Inferno) showing a bright hot spot next to the depth (Turbo) image masking deep space cleanly.')}
  </section>

  <!-- PART 6 -->
  <section id="sigz-part-6" class="card concept-card">
    ${sectionHead('Part 6', 'Move with Real Physics & Safety Gate', 'Two control levels, world-frame wrench rotation, latched E-stop & 9-lab experiment table')}
    ${renderFigure(svgSiGzThrusterFrames(), 'Illustration — PID → Allocator/Clamp → Quaternion Rotation R(q) → Gazebo ApplyLinkWrench.')}
    ${renderFigure(svgSiGzSafetyGate(), 'Illustration — Safety gate priority mux ensuring latched transient_local E-stop always wins.')}

    ${renderStep(
      'Step 6.1 · Two-Stage Control + safety_gate Priority Mux',
      'First verify movement with a simple kinematic velocity controller (<code>/inspector/cmd_vel</code>). Then switch to real thrusters: PID computes desired body force &amp; torque, clamps to ±10 N, passes through <code>safety_gate</code> (P0 latched E-stop &gt; P1 Manual &gt; P2 PID &gt; P3 Mission), rotates by quaternion <code>R(q)</code> into world frame, and sends <code>EntityWrench</code>.',
      'Write ROS 2 Humble nodes pid_controller, safety_gate (priority mux with transient_local Bool /inspector/estop), and wrench_bridge_node rotating body-frame force by IMU quaternion q before publishing ApplyLinkWrench to /world/space_world/wrench.',
      'Commanding yaw 90° and +X drives straight along the nose (not sideways), and publishing <code>/inspector/estop true</code> immediately drops thrust to 0 N and fires retro-brake.'
    )}

    <h3>9-Experiment Physics Log (Fill In Your Measured Values)</h3>
    <table class="data-table">
      <thead><tr><th>#</th><th>Experiment</th><th>Setup</th><th>Physics Prediction</th><th>Measured</th><th>Key Lesson</th></tr></thead>
      <tbody>${expRows}</tbody>
    </table>

    ${renderCheckpoint('ros2 topic pub --once /inspector/estop std_msgs/msg/Bool "{data: true}"', 'Robot zeros forward thrust immediately and halts within ≤ 0.25 m target (tune for mass &amp; thrust limit).')}
    ${renderQuestion('Why does a PID controller tuned in air oscillate endlessly in zero-gravity space?', 'Space has zero air drag (no free damping); without a strong derivative (Kd) term firing opposite brake thrust, momentum carries you past the target forever.')}
    ${renderHardMode('Add 3 orthogonal reaction wheels conserving angular momentum L = I·ω; spin around the intermediate inertia axis (Dzhanibekov flip!) and test Clohessy–Wiltshire orbital drift as a disturbance force.')}
  </section>

  <!-- PART 7 -->
  <section id="sigz-part-7" class="card concept-card">
    ${sectionHead('Part 7', 'Mission Brain & Time-Synced Vision', 'FSM route, message_filters sync, pinhole 3D projection, domain gap & manifest scoring')}
    ${renderFigure(svgSiGzPinholeProjection(), 'Illustration — Back-projecting a 2D pixel detection (u,v) + depth Z through CameraInfo K and tf2 into 3D world coordinates.')}

    ${renderStep(
      'Step 7.1 · Sync 3 Cameras, Reuse Task 1 Vision & Score vs Manifest',
      'Reuse your Task 1 OpenCV, Colab YOLO, Gemini second-opinion, and AI Router detectors inside <code>detector_node</code>. Synchronize RGB, thermal, and depth with <code>message_filters.ApproximateTimeSynchronizer</code>. Project detections into world XYZ using <code>CameraInfo</code> + <code>tf2</code>, publish <code>/inspector/findings</code> + RViz2 <code>MarkerArray</code>, and score against <code>damage_manifest.yaml</code>.',
      'Write a ROS 2 Humble detector_node using ApproximateTimeSynchronizer on rgb, thermal, depth, and depth camera_info, calling my Task 1 detector, projecting box centers to world frame via tf2, publishing Finding + MarkerArray, and a manifest_scorer.py script computing recall, false-alarm rate, and mean 3D error.',
      '<code>manifest_scorer.py</code> prints matched IDs, misses, false alarms, and mean 3D error in metres.'
    )}

    <div class="callout-warn">
      <strong>Mind the Domain Gap:</strong> A YOLO model trained on Task 1 synthetic 2D panels will score worse on Gazebo Ogre2 renders due to harsh directional sun shadows, lens perspective, and crisp specular highlights. Measure the drop honestly before fine-tuning!
    </div>

    ${renderCheckpoint('python3 src/inspector_mission/scripts/manifest_scorer.py --findings run.json --manifest damage_manifest.yaml', 'Outputs recall, false-alarm rate, and mean 3D error table.')}
    ${renderQuestion('Why can a finding have a perfect 2D bounding box yet still land 1.5 m off in 3D world space?', 'A single background pixel hitting the panel edge leaks depth from behind the satellite, or an outdated optical TF frame flips X/Y/Z axes.')}
    ${renderHardMode('Build auto_labeler.py projecting damage_manifest.yaml 3D boxes into camera frames to create Gazebo YOLO labels automatically, fine-tune in Colab, and plot before/after mAP.')}
  </section>

  <!-- PART 8 -->
  <section id="sigz-part-8" class="card concept-card">
    ${sectionHead('Part 8', 'RViz2 Mission-Control Layout & PlotJuggler', 'Dark charcoal saved .rviz layout, Best Effort sensor QoS & live physics plotting')}
    ${renderFigure(svgSiGzMockRviz2(), 'Illustration — Mock dark-panel RViz2 layout with orange highlights showing all required displays and 3 camera thumbnails.')}

    <div class="split-two align-top">
      <div class="concept-item">
        <strong>Required RViz2 Displays (<code>inspector.rviz</code>)</strong>
        <ul>
          <li>Fixed Frame: <code>world</code></li>
          <li><code>TF</code> + <code>RobotModel</code> (URDF matching SDF links)</li>
          <li>3× <code>Image</code>: RGB, thermal colormap, depth colormap</li>
          <li><code>PointCloud2</code> (Reliability: <strong>Best Effort</strong>!)</li>
          <li><code>Path</code>, <code>Odometry</code>, <code>Range</code> cone</li>
          <li><code>MarkerArray</code>: waypoints, findings (by severity), radiation spheres</li>
        </ul>
      </div>
      <div class="concept-item">
        <strong>PlotJuggler Telemetry Layout</strong>
        <ul>
          <li>IMU angular velocity &amp; linear acceleration</li>
          <li>Thruster commanded wrench (Fx, Fy, Fz) &amp; clamp hits</li>
          <li>Battery voltage sag &amp; state of charge (%)</li>
          <li>Cumulative Δv integral (<code>∫|F|/m dt</code>)</li>
          <li>Compare gentle vs aggressive PID side by side</li>
        </ul>
      </div>
    </div>

    ${renderStep(
      'Step 8.1 · Save inspector.rviz & Launch PlotJuggler',
      'Configure every display above in RViz2, verify every Image &amp; PointCloud2 uses <code>Best Effort</code> reliability to match Gazebo sensor QoS, and save to <code>inspector_description/rviz/inspector.rviz</code>. Open PlotJuggler on the same topics.',
      'Give me a ROS 2 Humble Python launch snippet that starts rviz2 -d inspector.rviz and plotjuggler with use_sim_time=True alongside my robot_state_publisher.',
      'Launching the display file restores every panel automatically with zero red QoS warnings.'
    )}
    ${renderCheckpoint('ros2 launch inspector_bringup viz.launch.py', 'Opens RViz2 with live satellite point cloud, 3 camera panes, findings markers, and PlotJuggler.')}
    ${renderQuestion('Why does PointCloud2 stay silently blank in RViz2 even when ros2 topic hz shows 10 Hz?', 'RViz2 defaults to Reliable QoS while Gazebo sensor bridges publish Best Effort; mismatched reliability drops every single message silently.')}
    ${renderHardMode('Add an interactive RViz2 marker button to publish a manual waypoint override straight into /mission/command.')}
    ${renderCapture('Full RViz2 mission-control screenshot showing RGB, Thermal, Depth, PointCloud2, Path, and Findings MarkerArray.')}
    ${renderCapture('PlotJuggler screenshot comparing IMU, thrust forces, battery voltage, and cumulative delta-v.')}
  </section>

  <!-- PART 9 -->
  <section id="sigz-part-9" class="card concept-card">
    ${sectionHead('Part 9', 'Feed the Same Dashboard (SOURCE=gazebo)', 'Ros2Source background thread, new panels, admin round-trip & public replay recording')}
    ${renderFigure(svgSiGzMockDashboard(), 'Illustration — Same Task 1 dashboard fed live by Gazebo via Ros2Source, showing GAZEBO badge, RTF, Physics panel, and admin score.')}
    ${renderFigure(svgSiGzReplayFlow(), 'Illustration — Honest public deployment: record ros2 bag → convert to Task 1 JSON+JPEG replay bundle.')}

    ${renderStep(
      'Step 9.1 · Add core/sources/ros2_source.py & Flip One Flag',
      'Build <code>Ros2Source</code> spawning a daemon <code>rclpy</code> executor thread that subscribes to all ROS 2 sensor topics, JPEG-encodes camera feeds for SSE, relays Admin REST commands back onto <code>/mission/command</code>, and publishes straight into the unchanged Task 1 bus. Flip <code>SOURCE=gazebo</code> in <code>.env</code>.',
      'Implement core/sources/ros2_source.py matching my Task 1 SensorSource abstract interface using a background rclpy MultiThreadedExecutor thread, JPEG-encoding RGB/thermal/depth frames, and exposing Physics stats (velocity, active thrust, delta-v, angular momentum).',
      'Opening the Task 1 dashboard displays the orange <code>GAZEBO</code> badge, live RTF, real rendered feeds, and Admin Pause/E-stop commands hit Gazebo instantly.'
    )}
    ${renderCode('env · One config line swaps the entire world', `
# Task 1 fake 2D world:    SOURCE=sim
# Task 2 Gazebo twin:      SOURCE=gazebo
# Future ESP32/Pi hardware: SOURCE=hardware
SOURCE=gazebo
ADMIN_PASSCODE=<set-in-env-never-commit>
`)}
    <div class="callout-warn">
      <strong>Public Link Honesty &amp; Security:</strong> Your cloud link cannot reach a laptop&rsquo;s Gazebo. Record a full run with <code>ros2 bag record</code>, convert it into the Task 1 replay format, and label it clearly <strong>REPLAY OF GAZEBO RUN</strong>. If you test an optional temporary tunnel for live demos, keep <code>ADMIN_PASSCODE</code> strictly server-side and never expose the Gazebo machine without auth.
    </div>
    ${renderCheckpoint('ros2 bag record -o gazebo_run /inspector/rgb/image_raw /inspector/thermal/image_color /inspector/depth/image_raw /inspector/odom /inspector/imu /inspector/battery /inspector/findings /inspector/thruster_cmd /clock', 'Writes clean SQLite3 <code>.db3</code> bag plus replay bundle verified in an Incognito browser window.')}
    ${renderQuestion('Why must Ros2Source never block the FastAPI asyncio event loop directly?', 'Calling rclpy.spin() on the main web thread freezes HTTP/SSE responses; running rclpy in a dedicated daemon thread with thread-safe queues keeps streams smooth.')}
    ${renderHardMode('Apply the optional live tunnel stretch safely behind a reverse proxy with rate limiting, server-side session cookies, and instant kill-switch.')}
  </section>

  <!-- PART 10 -->
  <section id="sigz-part-10" class="card concept-card">
    ${sectionHead('Part 10', 'Prove It, Record & Look Ahead', 'Side-by-side demo video, validation narrative, LinkedIn post & next steps')}
    ${renderStep(
      'Step 10.1 · Capture Side-by-Side Proof & Interview Pitch',
      'Record one clean side-by-side video showing <strong>Gazebo Fortress</strong> (real 3D world), <strong>RViz2</strong> (robot&rsquo;s view), and the <strong>Dashboard</strong> (<code>GAZEBO</code> badge + Physics panel) during a full lap including a shadow pass and an E-stop stop test. Write your README, LinkedIn post, and one-page interview story: <em>&ldquo;How I Validated a Digital Twin.&rdquo;</em>',
      'Help me structure a concise README section and 1-page interview note explaining how I checked contract parity, physics experiments, manifest 3D error, and domain gap between Task 1 and Task 2 Gazebo.',
      'Complete repo with demo video, ros2 bag, filled physics table, score table, <code>PROMPTS.md</code>, and verified private-window replay link.'
    )}
    ${renderCheckpoint('ros2 bag info gazebo_run', 'Confirms message counts across cameras, IMU, odom, findings, thrusters, and <code>/clock</code>.')}
    ${renderQuestion('What is the single strongest proof that your digital twin is not just a pretty animation?', 'Matching numerical physics predictions (F=ma, Newton 1, E-stop distance, Δv) alongside ground-truth 3D defect scoring against damage_manifest.yaml.')}
    ${renderHardMode('Plan the two next-step upgrades: (a) swap in a real ESP32/Pi <code>HardwareSource</code> via micro-ROS, and (b) port the SDF satellite &amp; robot USD into NVIDIA Isaac Sim.')}
    ${renderCapture('Side-by-side frame from your demo video showing Gazebo Fortress + RViz2 + Dashboard running together.')}
  </section>

  <!-- 14 EXPECTED OUTPUTS -->
  <section id="sigz-outputs" class="card expected-card">
    ${sectionHead('14', 'Expected Outputs & Pass Targets', 'Numeric targets labelled "tune for your machine" + example terminal output & score table')}
    <table class="data-table">
      <thead><tr><th>Metric</th><th>Target (<em>tune for your machine</em>)</th><th>How to Verify</th></tr></thead>
      <tbody>${targetRows}</tbody>
    </table>

    ${renderCode('terminal · Example ros2 topic hz & scorer output', `
$ ros2 topic hz /inspector/rgb/image_raw
average rate: 14.92 (min: 0.062s max: 0.071s)
$ ros2 topic hz /inspector/thermal/image_raw
average rate: 9.98  (min: 0.097s max: 0.104s)
$ python3 manifest_scorer.py --strict
Planted: 5 | Matched: 4 (80.0%) | False Alarms: 1
Mean 3D Error: 0.10 m | Status: PASS (shadow miss noted)
`)}
    <h3>Example Score Table (vs <code>damage_manifest.yaml</code>)</h3>
    <table class="data-table">
      <thead><tr><th>ID</th><th>Type</th><th>True XYZ</th><th>Found XYZ</th><th>Err (m)</th><th>Result</th></tr></thead>
      <tbody>${scoreRows}</tbody>
    </table>
  </section>

  <!-- 15 TROUBLESHOOTING -->
  <section id="sigz-troubleshoot" class="card concept-card">
    ${sectionHead('15', 'Troubleshooting (12 Verified Fixes)', 'Quick remedies for thermal, depth, TF, bridge, wrench, RTF & Python env clashes')}
    <table class="data-table">
      <thead><tr><th>Symptom</th><th>Likely Cause</th><th>Fix</th></tr></thead>
      <tbody>${troubleshootRows}</tbody>
    </table>
  </section>

  <!-- 16 DELIVERABLES & RUBRIC -->
  <section id="sigz-rubric" class="card rubric-card">
    ${sectionHead('16', 'Deliverables & 100-Point Grading Rubric', 'Exact evidence required for full Task 2 sign-off')}
    <div class="concept-item" style="margin-bottom:12px;">
      <strong>Required Deliverables</strong>
      <ul>
        <li>Complete Git repo with 8 ROS 2 packages + <code>core/sources/ros2_source.py</code> + clean <code>README.md</code></li>
        <li>Side-by-side screen recording: Gazebo Fortress + RViz2 + Dashboard (with shadow pass &amp; E-stop test)</li>
        <li>Three RViz2 screenshots (3D overview + PointCloud2, Thermal/Depth closeup, Markers + TF tree)</li>
        <li><code>ros2 bag</code> archive + working private-window web replay labelled <code>REPLAY OF GAZEBO RUN</code></li>
        <li>Filled 9-experiment physics table + <code>damage_manifest.yaml</code> score table + <code>PROMPTS.md</code> log + LinkedIn post</li>
      </ul>
    </div>
    <table class="data-table">
      <thead><tr><th>Criterion</th><th>Evidence Required</th><th class="num">Pts</th></tr></thead>
      <tbody>
        ${rubricRows}
        <tr><td colspan="2" class="fw6" style="text-align:right;">Total Score</td><td class="num mono fw6">${rubricTotal}</td></tr>
      </tbody>
    </table>
  </section>

  <!-- 17 RESOURCES, HARD MODE & INSTRUCTOR NOTES -->
  <section id="sigz-resources" class="card resources-card">
    ${sectionHead('17', 'Verified Resources, Hard Mode & Instructor Notes', 'Official Humble/Fortress links, stretch challenges, assumptions & support notice')}
    <ul class="res-list">${resourceItems}</ul>

    <h3>Hard-Mode Stretch Challenges</h3>
    <ul>
      <li><strong>Reaction Wheels &amp; Dzhanibekov Flip:</strong> conserve angular momentum across 3 wheels and watch an intermediate-axis spin flip live.</li>
      <li><strong>Orbital Relative Motion:</strong> add Clohessy–Wiltshire Hill&rsquo;s equations drift as a continuous gentle disturbance force.</li>
      <li><strong>Multi-Robot Inspection:</strong> namespace two free-flyers (<code>/inspector_1</code>, <code>/inspector_2</code>) sharing one satellite world and avoiding collisions.</li>
      <li><strong>Auto-Labelling Pipeline:</strong> project <code>damage_manifest.yaml</code> into Gazebo cameras to fine-tune YOLO in Colab and show before/after accuracy.</li>
      <li><strong>Isaac Sim Port &amp; micro-ROS ESP32:</strong> port the satellite USD into Isaac Sim or plug in a physical ESP32 <code>HardwareSource</code>.</li>
    </ul>

    <div class="callout-info" style="margin-top:12px;">
      <strong>Notes for the Instructor &middot; Assumptions, Fixes &amp; Support Status:</strong>
      <ul style="margin:6px 0 0;padding-left:18px;">
        <li><strong>Check Support Status:</strong> Official Gazebo Releases page lists <strong>Gazebo Fortress (LTS)</strong> as supported from September 2021 until <strong>May 2027 EOL</strong> (<code>gazebosim.org/docs/latest/releases.html</code>). Always check that page before starting a new cohort.</li>
        <li><strong>Exact Fortress Naming Verified:</strong> Commands strictly use <code>ign gazebo</code> / <code>ign topic</code>, packages use <code>ros-humble-ros-gz</code>, and plugins use <code>ignition-gazebo-*</code> / <code>ignition::gazebo::systems::*</code>. Classic <code>gazebo_ros_pkgs</code> and Garden/Harmonic <code>gz</code> names are excluded.</li>
        <li><strong>Flaw Fixed (<code>EntityWrench</code> in Humble):</strong> Older locked apt installs of <code>ros_gz</code> Humble predate backport #573 (<code>&ge; 0.244.16</code>). Both the YAML bridge entry (flagged <em>verify</em>) and a safe <code>wrench_fallback.py</code> helper are documented so students are never blocked.</li>
        <li><strong>Assumptions:</strong> Task 1 contracts (<code>/inspector/*</code>, <code>/mission/command</code>, SSE format, <code>ADMIN_PASSCODE</code>) remain unchanged; students bring an Ubuntu 22.04 machine (native or GPU VM) with ROS 2 Humble. Note that <code>override_frame_id</code> in Humble acts globally on header-bearing sensor messages — test per-bridge behavior if upgrading.</li>
      </ul>
    </div>
  </section>
  `;
}

export function buildSpaceInspectorGazeboStandaloneHtml(): string {
  const css = buildTaskSheetCss({
    topLeft: 'SPACE INSPECTOR – TASK 2: THE GAZEBO DIGITAL TWIN',
    topRight: 'ROS 2 HUMBLE · GAZEBO FORTRESS · RVIZ2',
    footerLabel: 'Space Inspector Task 2',
  });
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Space Inspector – Task 2: The Gazebo Digital Twin</title>
  <meta name="description" content="Advanced print-ready student task sheet for building a zero-gravity Gazebo Fortress digital twin bridged into ROS 2 Humble, RViz2, and the Space Inspector dashboard." />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Sora:wght@600;700;800&display=swap" rel="stylesheet" />
  <style>${css}</style>
</head>
<body class="standalone-sheet">
  <main class="sheet-doc">
    ${buildSpaceInspectorGazeboBodyHtml({ interactiveReactCheckboxes: false })}
    <footer style="text-align:center;font-family:'JetBrains Mono',monospace;font-size:10px;color:#5A5D62;padding-top:8px;border-top:1px solid #C8CACD;">
      Space Inspector Task 2 · A4 Print-Ready Student Sheet
    </footer>
  </main>
</body>
</html>`;
}
