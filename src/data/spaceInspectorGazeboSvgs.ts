// Inline blueprint SVG diagrams for "Space Inspector – Task 2: The Gazebo Digital Twin"
// Every diagram uses the matte-grey / charcoal / orange blueprint palette and is labelled "ILLUSTRATION".

const MONO = "'JetBrains Mono', ui-monospace, monospace";
const SANS = "'Sora', 'Inter Tight', sans-serif";

export function svgSiGzHeaderMotif(): string {
  return `
  <svg width="210" height="132" viewBox="0 0 210 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Minimalist blueprint line-art of an inspector robot beside a satellite with solar panels and orange status LED">
    <rect x="1" y="1" width="208" height="130" rx="8" fill="#E4E5E7" stroke="#C8CACD"/>
    <text x="10" y="16" font-family="${MONO}" font-size="6.8" fill="#5A5D62" letter-spacing="0.06em">ILLUSTRATION · DIGITAL TWIN</text>
    <!-- Faint orbit arc -->
    <path d="M18,108 Q105,22 194,96" fill="none" stroke="#C8CACD" stroke-width="1" stroke-dasharray="3 3"/>
    <!-- Satellite left wing -->
    <rect x="92" y="54" width="38" height="22" rx="1.5" fill="#F4F5F6" stroke="#262626" stroke-width="1.2"/>
    <line x1="104.6" y1="54" x2="104.6" y2="76" stroke="#9EA3A8" stroke-width="0.8"/>
    <line x1="117.3" y1="54" x2="117.3" y2="76" stroke="#9EA3A8" stroke-width="0.8"/>
    <line x1="92" y1="65" x2="130" y2="65" stroke="#9EA3A8" stroke-width="0.8"/>
    <!-- Satellite right wing -->
    <rect x="158" y="54" width="38" height="22" rx="1.5" fill="#F4F5F6" stroke="#262626" stroke-width="1.2"/>
    <line x1="170.6" y1="54" x2="170.6" y2="76" stroke="#9EA3A8" stroke-width="0.8"/>
    <line x1="183.3" y1="54" x2="183.3" y2="76" stroke="#9EA3A8" stroke-width="0.8"/>
    <line x1="158" y1="65" x2="196" y2="65" stroke="#9EA3A8" stroke-width="0.8"/>
    <!-- Satellite bus -->
    <rect x="130" y="48" width="28" height="34" rx="2.5" fill="#262626" stroke="#262626" stroke-width="1.2"/>
    <rect x="135" y="54" width="18" height="10" rx="1" fill="#3A3D42"/>
    <!-- Dish antenna -->
    <line x1="144" y1="48" x2="144" y2="39" stroke="#262626" stroke-width="1.3"/>
    <path d="M133,34 Q144,44 155,34" fill="none" stroke="#262626" stroke-width="1.4"/>
    <circle cx="144" cy="34" r="1.8" fill="#F2541B"/>
    <!-- Hot spot crack glow -->
    <circle cx="111" cy="60" r="3.2" fill="#F2541B" opacity="0.9"/>
    <circle cx="111" cy="60" r="6" fill="none" stroke="#F2541B" stroke-width="0.9" stroke-dasharray="2 2"/>
    <!-- Inspector free-flyer robot -->
    <g transform="translate(36,46)">
      <!-- FOV cone -->
      <polygon points="34,19 72,7 72,31" fill="#F2541B" opacity="0.12"/>
      <line x1="34" y1="19" x2="72" y2="7" stroke="#F2541B" stroke-width="0.8" stroke-dasharray="2 2"/>
      <line x1="34" y1="19" x2="72" y2="31" stroke="#F2541B" stroke-width="0.8" stroke-dasharray="2 2"/>
      <!-- Body cube -->
      <rect x="4" y="5" width="30" height="28" rx="5" fill="#F4F5F6" stroke="#262626" stroke-width="1.5"/>
      <!-- Camera lens -->
      <circle cx="29" cy="19" r="5" fill="#262626"/>
      <circle cx="29" cy="19" r="2.2" fill="#9EA3A8"/>
      <!-- Status LED -->
      <circle cx="11" cy="11" r="2.6" fill="#F2541B"/>
      <!-- Thruster nozzles -->
      <rect x="-1" y="10" width="5" height="6" rx="1" fill="#9EA3A8" stroke="#262626" stroke-width="0.8"/>
      <rect x="-1" y="22" width="5" height="6" rx="1" fill="#9EA3A8" stroke="#262626" stroke-width="0.8"/>
      <line x1="-2" y1="13" x2="-9" y2="13" stroke="#F2541B" stroke-width="1.3" stroke-linecap="round"/>
      <line x1="-2" y1="25" x2="-7" y2="25" stroke="#F2541B" stroke-width="1.1" stroke-linecap="round"/>
      <!-- Range ray bottom -->
      <rect x="13" y="33" width="12" height="3" fill="#262626"/>
    </g>
    <text x="105" y="121" text-anchor="middle" font-family="${MONO}" font-size="7" fill="#5A5D62">GRAVITY 0 0 0 · FORTRESS + HUMBLE + RVIZ2</text>
  </svg>`;
}

export function svgSiGzMindMap(): string {
  return `
  <svg viewBox="0 0 700 225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Whole-project mind map for Space Inspector Task 2 Gazebo Digital Twin">
    <rect x="1" y="1" width="698" height="223" rx="8" fill="#F4F5F6" stroke="#C8CACD"/>
    <text x="14" y="18" font-family="${MONO}" font-size="8.2" font-weight="600" fill="#5A5D62">ILLUSTRATION · 01 WHOLE-PROJECT MIND MAP (PARTS 0–10)</text>
    <!-- Lines -->
    <g stroke="#9EA3A8" stroke-width="1.4" fill="none">
      <path d="M275,112 C230,112 225,58 175,58"/>
      <path d="M275,112 C225,112 225,112 175,112"/>
      <path d="M275,112 C230,112 225,168 175,168"/>
      <path d="M425,112 C470,112 475,58 525,58"/>
      <path d="M425,112 C475,112 475,112 525,112"/>
      <path d="M425,112 C470,112 475,168 525,168"/>
    </g>
    <!-- Center hub -->
    <rect x="275" y="82" width="150" height="60" rx="10" fill="#262626"/>
    <circle cx="290" cy="96" r="3.5" fill="#F2541B"/>
    <text x="350" y="106" text-anchor="middle" font-family="${SANS}" font-size="11.5" font-weight="800" fill="#EAEBEC">SPACE INSPECTOR</text>
    <text x="350" y="122" text-anchor="middle" font-family="${MONO}" font-size="8" fill="#F2541B">TASK 2 · DIGITAL TWIN</text>
    <text x="350" y="134" text-anchor="middle" font-family="${MONO}" font-size="7" fill="#9EA3A8">Same core · Real physics</text>
    <!-- Left nodes -->
    <g>
      <rect x="24" y="34" width="152" height="46" rx="7" fill="#EAEBEC" stroke="#262626" stroke-width="1.2"/>
      <text x="100" y="53" text-anchor="middle" font-family="${SANS}" font-size="9.5" font-weight="700" fill="#262626">1. World &amp; Robot SDF</text>
      <text x="100" y="68" text-anchor="middle" font-family="${MONO}" font-size="7.5" fill="#5A5D62">Zero-g · sun · manifest</text>

      <rect x="24" y="90" width="152" height="46" rx="7" fill="#EAEBEC" stroke="#262626" stroke-width="1.2"/>
      <text x="100" y="109" text-anchor="middle" font-family="${SANS}" font-size="9.5" font-weight="700" fill="#262626">2. Bridge &amp; Sensors</text>
      <text x="100" y="124" text-anchor="middle" font-family="${MONO}" font-size="7.5" fill="#5A5D62">ros_gz · Kelvin · Rad/Comms</text>

      <rect x="24" y="146" width="152" height="46" rx="7" fill="#EAEBEC" stroke="#262626" stroke-width="1.2"/>
      <text x="100" y="165" text-anchor="middle" font-family="${SANS}" font-size="9.5" font-weight="700" fill="#262626">3. Thrusters &amp; Safety</text>
      <text x="100" y="180" text-anchor="middle" font-family="${MONO}" font-size="7.5" fill="#5A5D62">PID · wrench · E-stop gate</text>
    </g>
    <!-- Right nodes -->
    <g>
      <rect x="524" y="34" width="152" height="46" rx="7" fill="#EAEBEC" stroke="#262626" stroke-width="1.2"/>
      <text x="600" y="53" text-anchor="middle" font-family="${SANS}" font-size="9.5" font-weight="700" fill="#262626">4. Vision &amp; 3D Project</text>
      <text x="600" y="68" text-anchor="middle" font-family="${MONO}" font-size="7.5" fill="#5A5D62">RGB+Therm+Depth → world XYZ</text>

      <rect x="524" y="90" width="152" height="46" rx="7" fill="#EAEBEC" stroke="#262626" stroke-width="1.2"/>
      <text x="600" y="109" text-anchor="middle" font-family="${SANS}" font-size="9.5" font-weight="700" fill="#262626">5. RViz2 &amp; PlotJuggler</text>
      <text x="600" y="124" text-anchor="middle" font-family="${MONO}" font-size="7.5" fill="#5A5D62">3 Images · PC2 · Markers</text>

      <rect x="524" y="146" width="152" height="46" rx="7" fill="#EAEBEC" stroke="#262626" stroke-width="1.2"/>
      <text x="600" y="165" text-anchor="middle" font-family="${SANS}" font-size="9.5" font-weight="700" fill="#262626">6. Dashboard &amp; Replay</text>
      <text x="600" y="180" text-anchor="middle" font-family="${MONO}" font-size="7.5" fill="#5A5D62">SOURCE=gazebo · rosbag2</text>
    </g>
    <text x="350" y="211" text-anchor="middle" font-family="${MONO}" font-size="7.5" fill="#5A5D62">Staircase: Part 0 Primer → Part 1–4 Twin &amp; Bridge → Part 5–7 Physics &amp; Vision → Part 8–10 RViz2, Dashboard &amp; Proof</text>
  </svg>`;
}

export function svgSiGzDataFlow(): string {
  return `
  <svg viewBox="0 0 700 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="End-to-end data path from Gazebo Fortress through ros_gz_bridge and ROS 2 nodes into Ros2Source, Task 1 bus, and dashboard">
    <rect x="1" y="1" width="698" height="130" rx="8" fill="#F4F5F6" stroke="#C8CACD"/>
    <text x="14" y="18" font-family="${MONO}" font-size="8.2" font-weight="600" fill="#5A5D62">ILLUSTRATION · 02 DATA-PATH FLOWCHART (SENSOR STREAM + COMMAND LOOP)</text>
    <g font-family="${SANS}" text-anchor="middle">
      <rect x="18" y="38" width="96" height="46" rx="6" fill="#262626"/>
      <text x="66" y="57" font-size="9.5" font-weight="700" fill="#EAEBEC">Gazebo</text>
      <text x="66" y="72" font-family="${MONO}" font-size="7" fill="#A4C639">Fortress · 0-g</text>

      <rect x="136" y="38" width="96" height="46" rx="6" fill="#EAEBEC" stroke="#F2541B" stroke-width="1.5"/>
      <text x="184" y="57" font-size="9.5" font-weight="700" fill="#262626">ros_gz_bridge</text>
      <text x="184" y="72" font-family="${MONO}" font-size="7" fill="#C93B08">YAML translator</text>

      <rect x="254" y="38" width="106" height="46" rx="6" fill="#EAEBEC" stroke="#262626" stroke-width="1.2"/>
      <text x="307" y="57" font-size="9.5" font-weight="700" fill="#262626">ROS 2 Nodes</text>
      <text x="307" y="72" font-family="${MONO}" font-size="7" fill="#5A5D62">Rad · Vision · PID</text>

      <rect x="382" y="38" width="96" height="46" rx="6" fill="#EAEBEC" stroke="#F2541B" stroke-width="1.5"/>
      <text x="430" y="57" font-size="9.5" font-weight="700" fill="#262626">Ros2Source</text>
      <text x="430" y="72" font-family="${MONO}" font-size="7" fill="#C93B08">SOURCE=gazebo</text>

      <rect x="500" y="38" width="84" height="46" rx="6" fill="#262626"/>
      <text x="542" y="57" font-size="9.5" font-weight="700" fill="#EAEBEC">Task 1 Bus</text>
      <text x="542" y="72" font-family="${MONO}" font-size="7" fill="#9EA3A8">Unchanged!</text>

      <rect x="606" y="38" width="76" height="46" rx="6" fill="#EAEBEC" stroke="#262626" stroke-width="1.2"/>
      <text x="644" y="57" font-size="9.5" font-weight="700" fill="#262626">Dashboard</text>
      <text x="644" y="72" font-family="${MONO}" font-size="7" fill="#5A5D62">SSE + Replay</text>
    </g>
    <!-- Forward arrows -->
    <g stroke="#262626" stroke-width="1.5" fill="none">
      <path d="M114,61 L134,61"/><path d="M232,61 L252,61"/><path d="M360,61 L380,61"/><path d="M478,61 L498,61"/><path d="M584,61 L604,61"/>
    </g>
    <g fill="#262626">
      <polygon points="136,61 130,57 130,65"/><polygon points="254,61 248,57 248,65"/><polygon points="382,61 376,57 376,65"/><polygon points="500,61 494,57 494,65"/><polygon points="606,61 600,57 600,65"/>
    </g>
    <!-- Return command loop -->
    <path d="M644,84 L644,106 L184,106 L184,86" fill="none" stroke="#F2541B" stroke-width="1.4" stroke-dasharray="4 3"/>
    <path d="M184,106 L66,106 L66,86" fill="none" stroke="#F2541B" stroke-width="1.4" stroke-dasharray="4 3"/>
    <polygon points="66,84 62,90 70,90" fill="#F2541B"/>
    <rect x="240" y="96" width="290" height="17" rx="4" fill="#F4F5F6"/>
    <text x="385" y="108" text-anchor="middle" font-family="${MONO}" font-size="7.2" font-weight="600" fill="#C93B08">Admin /mission/command → safety_gate → ApplyLinkWrench</text>
    <text x="350" y="123" text-anchor="middle" font-family="${MONO}" font-size="7" fill="#5A5D62">Also tapping ROS 2 topics: RViz2 · PlotJuggler · ros2 bag record</text>
  </svg>`;
}

export function svgSiGzCoreSwap(): string {
  return `
  <svg viewBox="0 0 700 148" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Task 1 versus Task 2 core-independence plug-in diagram showing SimSource, HardwareSource, and new Ros2Source">
    <rect x="1" y="1" width="698" height="146" rx="8" fill="#F4F5F6" stroke="#C8CACD"/>
    <text x="14" y="18" font-family="${MONO}" font-size="8.2" font-weight="600" fill="#5A5D62">ILLUSTRATION · 03 SAME CORE, NEW WORLD (TASK 1 VS TASK 2 PLUG-IN SWAP)</text>
    <!-- 3 sources -->
    <g font-family="${MONO}" text-anchor="middle">
      <rect x="24" y="34" width="146" height="28" rx="5" fill="#E4E5E7" stroke="#9EA3A8"/>
      <text x="97" y="51" font-size="8.2" fill="#5A5D62">SOURCE=sim · SimSource</text>
      <rect x="24" y="68" width="146" height="28" rx="5" fill="#E4E5E7" stroke="#9EA3A8"/>
      <text x="97" y="85" font-size="8.2" fill="#5A5D62">SOURCE=hw · HardwareSource</text>
      <rect x="24" y="102" width="146" height="32" rx="5" fill="#262626" stroke="#F2541B" stroke-width="1.8"/>
      <text x="97" y="116" font-size="8.4" font-weight="700" fill="#F2541B">NEW · SOURCE=gazebo</text>
      <text x="97" y="127" font-size="7.2" fill="#EAEBEC">Ros2Source (rclpy thread)</text>
    </g>
    <!-- Merge arrows -->
    <g stroke="#9EA3A8" stroke-width="1.3" fill="none">
      <path d="M170,48 L224,82"/><path d="M170,82 L224,82"/>
    </g>
    <path d="M170,118 L224,82" stroke="#F2541B" stroke-width="2" fill="none"/>
    <!-- Contract wall -->
    <rect x="224" y="34" width="14" height="100" rx="3" fill="#F2541B"/>
    <text x="231" y="86" transform="rotate(-90 231 86)" text-anchor="middle" font-family="${MONO}" font-size="7.2" font-weight="700" fill="#FFFFFF">LOCKED CONTRACT</text>
    <!-- Unchanged Task 1 Core -->
    <rect x="262" y="34" width="414" height="100" rx="8" fill="#EAEBEC" stroke="#262626" stroke-width="1.4" stroke-dasharray="5 3"/>
    <text x="469" y="51" text-anchor="middle" font-family="${SANS}" font-size="9.5" font-weight="700" fill="#262626">TASK 1 CORE — ZERO REWRITES REQUIRED</text>
    <g font-family="${SANS}" text-anchor="middle" font-size="8.5" font-weight="600">
      <rect x="278" y="64" width="84" height="32" rx="5" fill="#F4F5F6" stroke="#C8CACD"/>
      <text x="320" y="83" fill="#262626">Topic Bus</text>
      <rect x="378" y="64" width="84" height="32" rx="5" fill="#F4F5F6" stroke="#C8CACD"/>
      <text x="420" y="83" fill="#262626">Vision + AI</text>
      <rect x="478" y="64" width="84" height="32" rx="5" fill="#F4F5F6" stroke="#C8CACD"/>
      <text x="520" y="83" fill="#262626">Mission FSM</text>
      <rect x="578" y="64" width="84" height="32" rx="5" fill="#F4F5F6" stroke="#C8CACD"/>
      <text x="620" y="83" fill="#262626">FastAPI + UI</text>
    </g>
    <text x="469" y="117" text-anchor="middle" font-family="${MONO}" font-size="6.9" fill="#5A5D62">One config flag (SOURCE=gazebo) swaps fake 2D arrays for live ROS 2 topics.</text>
    <line x1="238" y1="82" x2="262" y2="82" stroke="#262626" stroke-width="1.6"/>
  </svg>`;
}

export function svgSiGzPackageTree(): string {
  return `
  <svg viewBox="0 0 700 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ROS 2 colcon workspace folder tree showing all 8 packages and Task 1 core directory">
    <rect x="1" y="1" width="698" height="183" rx="8" fill="#222426" stroke="#262626"/>
    <text x="14" y="18" font-family="${MONO}" font-size="8.2" font-weight="600" fill="#A4C639">ILLUSTRATION · 04 COLCON WORKSPACE PACKAGE TREE (~/inspector_ws/src/)</text>
    <g font-family="${MONO}" font-size="8.6">
      <text x="20" y="40" fill="#F2541B" font-weight="700">~/inspector_ws/src/</text>
      <text x="34" y="57" fill="#E6E8EB">├── inspector_interfaces/   <tspan fill="#9EA3A8"># ament_cmake: Radiation.msg, CommsLink.msg, Finding.msg, MissionCmd.msg</tspan></text>
      <text x="34" y="73" fill="#E6E8EB">├── inspector_description/  <tspan fill="#9EA3A8"># robot SDF/URDF, meshes, textures, inspector.rviz</tspan></text>
      <text x="34" y="89" fill="#E6E8EB">├── inspector_gazebo/       <tspan fill="#9EA3A8"># worlds/, world_gen.py, damage_manifest.yaml, bridge.yaml</tspan></text>
      <text x="34" y="105" fill="#E6E8EB">├── inspector_sensors/      <tspan fill="#9EA3A8"># radiation_node, comms_node, health_monitor, colorizers</tspan></text>
      <text x="34" y="121" fill="#E6E8EB">├── inspector_control/      <tspan fill="#9EA3A8"># pid_node, thruster_allocator, safety_gate, wrench_fallback</tspan></text>
      <text x="34" y="137" fill="#E6E8EB">├── inspector_mission/      <tspan fill="#9EA3A8"># mission_manager (FSM), waypoints.yaml, manifest_scorer.py</tspan></text>
      <text x="34" y="153" fill="#E6E8EB">├── inspector_vision/       <tspan fill="#9EA3A8"># detector_node (time-sync), projector_3d, auto_labeler.py</tspan></text>
      <text x="34" y="169" fill="#E6E8EB">├── inspector_bringup/      <tspan fill="#9EA3A8"># launch/twin.launch.py, params/*.yaml</tspan></text>
      <text x="480" y="40" fill="#A4C639" font-weight="700">Task 1 Reuse (same repo):</text>
      <text x="480" y="57" fill="#E6E8EB">core/sources/ros2_source.py</text>
    </g>
  </svg>`;
}

export function svgSiGzContractGraphic(): string {
  return `
  <svg viewBox="0 0 700 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Contract channel grouping showing sensors, custom messages, control, and time topics">
    <rect x="1" y="1" width="698" height="118" rx="8" fill="#F4F5F6" stroke="#C8CACD"/>
    <text x="14" y="18" font-family="${MONO}" font-size="8.2" font-weight="600" fill="#5A5D62">ILLUSTRATION · 05 LOCKED TOPIC CONTRACT FAMILIES (RADIO CHANNELS)</text>
    <g font-family="${MONO}">
      <rect x="16" y="30" width="160" height="74" rx="6" fill="#EAEBEC" stroke="#262626" stroke-width="1.2"/>
      <text x="26" y="46" font-family="${SANS}" font-size="9" font-weight="700" fill="#C93B08">Cameras (Best Effort)</text>
      <text x="26" y="61" font-size="7.4" fill="#262626">/rgb/image_raw (rgb8)</text>
      <text x="26" y="74" font-size="7.4" fill="#262626">/thermal/image_raw (mono16)</text>
      <text x="26" y="87" font-size="7.4" fill="#262626">/depth/image_raw + /points</text>

      <rect x="188" y="30" width="154" height="74" rx="6" fill="#EAEBEC" stroke="#262626" stroke-width="1.2"/>
      <text x="198" y="46" font-family="${SANS}" font-size="9" font-weight="700" fill="#262626">State &amp; Chassis</text>
      <text x="198" y="61" font-size="7.4" fill="#262626">/inspector/imu (50 Hz)</text>
      <text x="198" y="74" font-size="7.4" fill="#262626">/inspector/odom (30 Hz)</text>
      <text x="198" y="87" font-size="7.4" fill="#262626">/battery · /range (10 Hz)</text>

      <rect x="354" y="30" width="162" height="74" rx="6" fill="#EAEBEC" stroke="#262626" stroke-width="1.2"/>
      <text x="364" y="46" font-family="${SANS}" font-size="9" font-weight="700" fill="#262626">Custom .msg Nodes</text>
      <text x="364" y="61" font-size="7.4" fill="#262626">/inspector/radiation</text>
      <text x="364" y="74" font-size="7.4" fill="#262626">/inspector/comms · /health</text>
      <text x="364" y="87" font-size="7.4" fill="#262626">/findings · /mission/command</text>

      <rect x="528" y="30" width="156" height="74" rx="6" fill="#262626"/>
      <text x="538" y="46" font-family="${SANS}" font-size="9" font-weight="700" fill="#F2541B">Control, Safety &amp; Time</text>
      <text x="538" y="61" font-size="7.4" fill="#EAEBEC">/cmd_vel → /thruster_cmd</text>
      <text x="538" y="74" font-size="7.4" fill="#A4C639">/estop (transient_local)</text>
      <text x="538" y="87" font-size="7.4" fill="#9EA3A8">/clock · /tf · /tf_static</text>
    </g>
  </svg>`;
}

export function svgSiGzSatelliteWorld(): string {
  return `
  <svg viewBox="0 0 700 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="3D-style overview diagram of the zero-g satellite world with sun direction, shadow side, planted cracks, dents, hot spots, radiation sources, and comms relay">
    <rect x="1" y="1" width="698" height="218" rx="8" fill="#1C2026" stroke="#262626"/>
    <text x="14" y="18" font-family="${MONO}" font-size="8.2" font-weight="600" fill="#9EA3A8">ILLUSTRATION · 06 SATELLITE DIGITAL TWIN WORLD (GRAVITY 0 0 0 · HARD SUN + DEEP SHADOW)</text>
    <!-- Sun rays -->
    <g transform="translate(52,60)">
      <circle cx="0" cy="0" r="16" fill="#FBBF24"/>
      <text x="0" y="30" text-anchor="middle" font-family="${MONO}" font-size="7.2" fill="#FBBF24">HARD SUN</text>
      <line x1="22" y1="-4" x2="105" y2="10" stroke="#FBBF24" stroke-width="1.2" stroke-dasharray="4 3"/>
      <line x1="22" y1="8" x2="112" y2="26" stroke="#FBBF24" stroke-width="1.2" stroke-dasharray="4 3"/>
    </g>
    <!-- Shadow cone behind satellite -->
    <polygon points="392,76 588,52 588,168 392,144" fill="#0B0D10" opacity="0.72"/>
    <text x="515" y="158" text-anchor="middle" font-family="${MONO}" font-size="7.2" fill="#6B7280">DEEP SHADOW (RGB blind · Thermal sees 255–410 K)</text>
    <!-- Satellite solar wings -->
    <polygon points="150,92 288,76 288,128 150,144" fill="#1F3A52" stroke="#60A5FA" stroke-width="1.2"/>
    <polygon points="412,76 544,92 544,144 412,128" fill="#16222E" stroke="#475569" stroke-width="1.2"/>
    <!-- Truss -->
    <line x1="288" y1="102" x2="412" y2="102" stroke="#9EA3A8" stroke-width="3"/>
    <!-- Satellite Bus -->
    <rect x="304" y="68" width="92" height="78" rx="4" fill="#3A3F47" stroke="#E5E7EB" stroke-width="1.3"/>
    <rect x="312" y="76" width="38" height="62" fill="#6B7280" opacity="0.5"/>
    <text x="350" y="110" text-anchor="middle" font-family="${MONO}" font-size="7.6" fill="#E5E7EB">SAT BUS</text>
    <!-- Dish antenna -->
    <path d="M332,58 Q350,70 368,58" fill="none" stroke="#E5E7EB" stroke-width="2"/>
    <circle cx="350" cy="52" r="3" fill="#F2541B"/>
    <!-- Planted damages -->
    <circle cx="215" cy="108" r="7" fill="#F2541B" opacity="0.85"/>
    <text x="215" y="196" text-anchor="middle" font-family="${MONO}" font-size="7" fill="#F2541B">DMG-01 HOT SPOT (395 K)</text>
    <line x1="215" y1="115" x2="215" y2="185" stroke="#F2541B" stroke-width="0.9" stroke-dasharray="2 2"/>

    <path d="M250,90 L262,102 L256,112" fill="none" stroke="#FBBF24" stroke-width="2"/>
    <text x="242" y="45" text-anchor="middle" font-family="${MONO}" font-size="7" fill="#FBBF24">DMG-02 CRACK (texture)</text>
    <line x1="248" y1="50" x2="253" y2="87" stroke="#FBBF24" stroke-width="0.9" stroke-dasharray="2 2"/>

    <circle cx="372" cy="96" r="6" fill="none" stroke="#38BDF8" stroke-width="2"/>
    <text x="415" y="54" text-anchor="middle" font-family="${MONO}" font-size="7" fill="#38BDF8">DMG-03 DENT (mesh · Depth)</text>
    <line x1="376" y1="92" x2="400" y2="58" stroke="#38BDF8" stroke-width="0.9"/>

    <!-- Radiation marker -->
    <circle cx="468" cy="116" r="14" fill="none" stroke="#A4C639" stroke-width="1" stroke-dasharray="3 2"/>
    <circle cx="468" cy="116" r="3.5" fill="#A4C639"/>
    <text x="468" y="182" text-anchor="middle" font-family="${MONO}" font-size="7" fill="#A4C639">RAD SOURCE MARKER</text>
    <!-- Comms relay -->
    <g transform="translate(625,70)">
      <rect x="-12" y="-12" width="24" height="24" rx="4" fill="#262626" stroke="#38BDF8"/>
      <text x="0" y="25" text-anchor="middle" font-family="${MONO}" font-size="7" fill="#38BDF8">COMMS RELAY</text>
    </g>
    <!-- Inspector waypoint ring -->
    <ellipse cx="350" cy="118" rx="225" ry="64" fill="none" stroke="#F2541B" stroke-width="1" stroke-dasharray="5 4" opacity="0.7"/>
    <rect x="135" y="166" width="26" height="20" rx="4" fill="#EAEBEC" stroke="#F2541B" stroke-width="1.4"/>
    <circle cx="155" cy="176" r="2.8" fill="#262626"/>
    <text x="148" y="202" text-anchor="middle" font-family="${MONO}" font-size="7" fill="#EAEBEC">INSPECTOR (orbit)</text>
  </svg>`;
}

export function svgSiGzTfTree(): string {
  return `
  <svg viewBox="0 0 700 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="TF2 coordinate frame tree from world through odom and base_link to sensor links and Z-forward optical frames">
    <rect x="1" y="1" width="698" height="183" rx="8" fill="#F4F5F6" stroke="#C8CACD"/>
    <text x="14" y="18" font-family="${MONO}" font-size="8.2" font-weight="600" fill="#5A5D62">ILLUSTRATION · 07 TF2 FAMILY TREE (WORLD → ODOM → BASE_LINK → OPTICAL FRAMES)</text>
    <g font-family="${MONO}" font-size="7.6" text-anchor="middle">
      <rect x="305" y="28" width="90" height="22" rx="4" fill="#262626"/><text x="350" y="42" fill="#EAEBEC">world</text>
      <line x1="350" y1="50" x2="350" y2="62" stroke="#262626" stroke-width="1.3"/>
      <rect x="295" y="62" width="110" height="22" rx="4" fill="#EAEBEC" stroke="#262626"/><text x="350" y="76" fill="#262626">odom (3D)</text>
      <line x1="350" y1="84" x2="350" y2="96" stroke="#262626" stroke-width="1.3"/>
      <rect x="285" y="96" width="130" height="22" rx="4" fill="#EAEBEC" stroke="#F2541B" stroke-width="1.5"/><text x="350" y="110" fill="#262626" font-weight="700">base_link</text>
      <!-- branches -->
      <path d="M350,118 L350,126 M72,126 L628,126 M72,126 L72,134 M206,126 L206,134 M340,126 L340,134 M478,126 L478,134 M628,126 L628,134" fill="none" stroke="#9EA3A8" stroke-width="1.2"/>

      <rect x="18" y="134" width="108" height="20" rx="3" fill="#EAEBEC" stroke="#9EA3A8"/><text x="72" y="147" fill="#262626">rgb_link</text>
      <rect x="152" y="134" width="108" height="20" rx="3" fill="#EAEBEC" stroke="#9EA3A8"/><text x="206" y="147" fill="#262626">thermal_link</text>
      <rect x="286" y="134" width="108" height="20" rx="3" fill="#EAEBEC" stroke="#9EA3A8"/><text x="340" y="147" fill="#262626">depth_link</text>
      <rect x="430" y="134" width="96" height="20" rx="3" fill="#EAEBEC" stroke="#9EA3A8"/><text x="478" y="147" fill="#262626">imu_link</text>
      <rect x="576" y="134" width="104" height="20" rx="3" fill="#EAEBEC" stroke="#9EA3A8"/><text x="628" y="147" fill="#262626">range_link</text>

      <!-- optical frames -->
      <line x1="72" y1="154" x2="72" y2="160" stroke="#F2541B" stroke-width="1.1"/>
      <line x1="206" y1="154" x2="206" y2="160" stroke="#F2541B" stroke-width="1.1"/>
      <line x1="340" y1="154" x2="340" y2="160" stroke="#F2541B" stroke-width="1.1"/>
      <rect x="14" y="160" width="116" height="17" rx="3" fill="#262626"/><text x="72" y="171.5" font-size="6.9" fill="#F2541B">rgb_optical_frame</text>
      <rect x="148" y="160" width="116" height="17" rx="3" fill="#262626"/><text x="206" y="171.5" font-size="6.9" fill="#F2541B">thermal_optical_frame</text>
      <rect x="282" y="160" width="116" height="17" rx="3" fill="#262626"/><text x="340" y="171.5" font-size="6.9" fill="#F2541B">depth_optical_frame</text>
      <text x="554" y="171" font-size="7" fill="#5A5D62">rpy = (−π/2, 0, −π/2) → Z-forward</text>
    </g>
  </svg>`;
}

export function svgSiGzRobotLayout(): string {
  return `
  <svg viewBox="0 0 700 170" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Inspector free-flyer robot sensor layout diagram with mass, cameras, IMU, range lidar, and thrusters">
    <rect x="1" y="1" width="698" height="168" rx="8" fill="#F4F5F6" stroke="#C8CACD"/>
    <text x="14" y="18" font-family="${MONO}" font-size="8.2" font-weight="600" fill="#5A5D62">ILLUSTRATION · 08 FREE-FLYER INSPECTOR LAYOUT (MASS 12.0 kg · 0.45 × 0.45 × 0.40 m)</text>
    <!-- Body cube -->
    <rect x="275" y="42" width="150" height="96" rx="12" fill="#EAEBEC" stroke="#262626" stroke-width="2"/>
    <circle cx="350" cy="90" r="14" fill="#262626"/>
    <text x="350" y="93" text-anchor="middle" font-family="${MONO}" font-size="7" fill="#A4C639">IMU</text>
    <!-- Front camera bank (right side = +X forward) -->
    <rect x="425" y="52" width="12" height="18" rx="2" fill="#262626"/><text x="530" y="64" font-family="${MONO}" font-size="7.6" fill="#262626">RGB 640×480 @ 15 Hz</text><line x1="437" y1="61" x2="522" y2="61" stroke="#9EA3A8"/>
    <rect x="425" y="76" width="12" height="18" rx="2" fill="#F2541B"/><text x="530" y="88" font-family="${MONO}" font-size="7.6" fill="#C93B08">Thermal 320×240 @ 10 Hz</text><line x1="437" y1="85" x2="522" y2="85" stroke="#F2541B"/>
    <rect x="425" y="100" width="12" height="18" rx="2" fill="#38BDF8"/><text x="530" y="112" font-family="${MONO}" font-size="7.6" fill="#262626">Depth 320×240 @ 10 Hz</text><line x1="437" y1="109" x2="522" y2="109" stroke="#9EA3A8"/>
    <rect x="425" y="124" width="10" height="8" rx="1" fill="#A4C639"/><text x="530" y="132" font-family="${MONO}" font-size="7.6" fill="#4D6310">Range (1×1 gpu_lidar)</text><line x1="435" y1="128" x2="522" y2="128" stroke="#9EA3A8"/>
    <!-- Left labels -->
    <text x="195" y="60" text-anchor="end" font-family="${MONO}" font-size="7.6" fill="#262626">LinearBatteryPlugin (24 V)</text><line x1="202" y1="57" x2="275" y2="66" stroke="#9EA3A8"/>
    <text x="195" y="88" text-anchor="end" font-family="${MONO}" font-size="7.6" fill="#262626">8× Thruster nozzles (±10 N)</text><line x1="202" y1="85" x2="269" y2="85" stroke="#F2541B"/>
    <text x="195" y="116" text-anchor="end" font-family="${MONO}" font-size="7.6" fill="#5A5D62">Custom ROS nodes: Rad, Comms</text><line x1="202" y1="113" x2="275" y2="113" stroke="#9EA3A8" stroke-dasharray="3 2"/>
    <rect x="265" y="54" width="10" height="12" rx="1" fill="#9EA3A8" stroke="#262626"/><rect x="265" y="114" width="10" height="12" rx="1" fill="#9EA3A8" stroke="#262626"/>
    <text x="350" y="155" text-anchor="middle" font-family="${MONO}" font-size="7.2" fill="#5A5D62">+X Forward · +Y Left · +Z Up (REP-103) · Ixx=0.36 · Iyy=0.36 · Izz=0.41 kg·m²</text>
  </svg>`;
}

export function svgSiGzBridgeArrows(): string {
  return `
  <svg viewBox="0 0 700 116" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bridge direction symbols explanation showing left bracket, right bracket, and at symbol">
    <rect x="1" y="1" width="698" height="114" rx="8" fill="#F4F5F6" stroke="#C8CACD"/>
    <text x="14" y="18" font-family="${MONO}" font-size="8.2" font-weight="600" fill="#5A5D62">ILLUSTRATION · 09 ROS_GZ_BRIDGE DIRECTION SYMBOLS ([ · ] · @)</text>
    <g font-family="${SANS}" text-anchor="middle">
      <rect x="24" y="34" width="204" height="66" rx="7" fill="#EAEBEC" stroke="#262626"/>
      <text x="126" y="57" font-family="${MONO}" font-size="14" font-weight="800" fill="#F2541B">ROS [ IGN</text>
      <text x="126" y="74" font-size="9" font-weight="700" fill="#262626">Gazebo → ROS 2 (GZ_TO_ROS)</text>
      <text x="126" y="88" font-family="${MONO}" font-size="7.1" fill="#5A5D62">Cameras, IMU, Depth, /clock, /tf</text>

      <rect x="248" y="34" width="204" height="66" rx="7" fill="#EAEBEC" stroke="#262626"/>
      <text x="350" y="57" font-family="${MONO}" font-size="14" font-weight="800" fill="#C93B08">ROS ] IGN</text>
      <text x="350" y="74" font-size="9" font-weight="700" fill="#262626">ROS 2 → Gazebo (ROS_TO_GZ)</text>
      <text x="350" y="88" font-family="${MONO}" font-size="7.1" fill="#5A5D62">Thruster wrench / commands</text>

      <rect x="472" y="34" width="204" height="66" rx="7" fill="#262626"/>
      <text x="574" y="57" font-family="${MONO}" font-size="14" font-weight="800" fill="#A4C639">ROS @ IGN</text>
      <text x="574" y="74" font-size="9" font-weight="700" fill="#EAEBEC">Two-Way (BIDIRECTIONAL)</text>
      <text x="574" y="88" font-family="${MONO}" font-size="7.1" fill="#9EA3A8">Use sparingly (echo loop risk)</text>
    </g>
  </svg>`;
}

export function svgSiGzThermalPipeline(): string {
  return `
  <svg viewBox="0 0 700 112" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Thermal image pipeline converting mono16 raw values to Kelvin, Celsius, and Inferno colormap">
    <rect x="1" y="1" width="698" height="110" rx="8" fill="#F4F5F6" stroke="#C8CACD"/>
    <text x="14" y="18" font-family="${MONO}" font-size="8.2" font-weight="600" fill="#5A5D62">ILLUSTRATION · 10 THERMAL &amp; DEPTH COLORIZER PIPELINE (MONO16 → KELVIN → RGB8)</text>
    <defs>
      <linearGradient id="infernoBar" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0%" stop-color="#1E1036"/><stop offset="40%" stop-color="#9A2B5B"/><stop offset="75%" stop-color="#F2541B"/><stop offset="100%" stop-color="#FEF3C7"/>
      </linearGradient>
    </defs>
    <g font-family="${MONO}" text-anchor="middle">
      <rect x="20" y="34" width="138" height="44" rx="6" fill="#262626"/><text x="89" y="53" font-size="8.4" fill="#EAEBEC">mono16 raw</text><text x="89" y="67" font-size="7" fill="#9EA3A8">e.g. 39500 (L16)</text>
      <path d="M158,56 L186,56" stroke="#262626" stroke-width="1.5"/><polygon points="188,56 182,52 182,60" fill="#262626"/>
      <rect x="188" y="34" width="144" height="44" rx="6" fill="#EAEBEC" stroke="#F2541B" stroke-width="1.4"/><text x="260" y="53" font-size="8.4" fill="#262626">× resolution (0.01)</text><text x="260" y="67" font-size="7" fill="#C93B08">395.0 K (121.85 °C)</text>
      <path d="M332,56 L360,56" stroke="#262626" stroke-width="1.5"/><polygon points="362,56 356,52 356,60" fill="#262626"/>
      <rect x="362" y="34" width="146" height="44" rx="6" fill="#EAEBEC" stroke="#262626"/><text x="435" y="53" font-size="8.4" fill="#262626">Normalize [240..420]</text><text x="435" y="67" font-size="7" fill="#5A5D62">cv2.COLORMAP_INFERNO</text>
      <path d="M508,56 L536,56" stroke="#262626" stroke-width="1.5"/><polygon points="538,56 532,52 532,60" fill="#262626"/>
      <rect x="538" y="34" width="142" height="44" rx="6" fill="url(#infernoBar)" stroke="#262626"/><text x="609" y="59" font-size="8.2" font-weight="700" fill="#FFFFFF">image_color (rgb8)</text>
    </g>
    <text x="350" y="98" text-anchor="middle" font-family="${MONO}" font-size="7.1" fill="#5A5D62">Depth pipeline: 32FC1 (metres) → mask np.isfinite(d) &amp; [0.2..12.0 m] → COLORMAP_TURBO → /inspector/depth/image_color</text>
  </svg>`;
}

export function svgSiGzThrusterFrames(): string {
  return `
  <svg viewBox="0 0 700 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Body frame thrust force rotated by quaternion q into world frame for Gazebo ApplyLinkWrench">
    <rect x="1" y="1" width="698" height="130" rx="8" fill="#F4F5F6" stroke="#C8CACD"/>
    <text x="14" y="18" font-family="${MONO}" font-size="8.2" font-weight="600" fill="#5A5D62">ILLUSTRATION · 11 THRUSTER ALLOCATION &amp; BODY → WORLD FRAME ROTATION</text>
    <g font-family="${MONO}" text-anchor="middle">
      <rect x="20" y="42" width="128" height="48" rx="6" fill="#EAEBEC" stroke="#262626"/><text x="84" y="62" font-size="8.5" font-weight="700" fill="#262626">PID Controller</text><text x="84" y="76" font-size="7" fill="#5A5D62">F_body, τ_body</text>
      <path d="M148,66 L176,66" stroke="#262626" stroke-width="1.5"/><polygon points="178,66 172,62 172,70" fill="#262626"/>
      <rect x="178" y="42" width="136" height="48" rx="6" fill="#EAEBEC" stroke="#262626"/><text x="246" y="62" font-size="8.5" font-weight="700" fill="#262626">Allocator + Clamp</text><text x="246" y="76" font-size="7" fill="#5A5D62">±10 N · min 0.05 N·s</text>
      <path d="M314,66 L342,66" stroke="#262626" stroke-width="1.5"/><polygon points="344,66 338,62 338,70" fill="#262626"/>
      <rect x="344" y="42" width="144" height="48" rx="6" fill="#262626" stroke="#F2541B" stroke-width="1.6"/><text x="416" y="62" font-size="8.4" font-weight="700" fill="#F2541B">Rotate by q (IMU)</text><text x="416" y="76" font-size="7" fill="#EAEBEC">F_world = R(q) · F_body</text>
      <path d="M488,66 L516,66" stroke="#F2541B" stroke-width="1.6"/><polygon points="518,66 512,62 512,70" fill="#F2541B"/>
      <rect x="518" y="42" width="162" height="48" rx="6" fill="#EAEBEC" stroke="#F2541B" stroke-width="1.5"/><text x="599" y="62" font-size="8.5" font-weight="700" fill="#262626">ApplyLinkWrench</text><text x="599" y="76" font-size="7" fill="#C93B08">World-frame force!</text>
    </g>
    <text x="350" y="114" text-anchor="middle" font-family="${MONO}" font-size="7.2" fill="#C93B08">Trap: forgetting R(q) pushes sideways (+X world) whenever the robot yaws 90° — Experiment 3 proves it live!</text>
  </svg>`;
}

export function svgSiGzPinholeProjection(): string {
  return `
  <svg viewBox="0 0 700 132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pinhole camera projection diagram converting pixel u,v and depth Z into 3D world point via CameraInfo and tf2">
    <rect x="1" y="1" width="698" height="130" rx="8" fill="#F4F5F6" stroke="#C8CACD"/>
    <text x="14" y="18" font-family="${MONO}" font-size="8.2" font-weight="600" fill="#5A5D62">ILLUSTRATION · 12 PINHOLE PROJECTION (PIXEL u,v + DEPTH Z → 3D WORLD COORDINATE)</text>
    <!-- Optical center -->
    <circle cx="96" cy="70" r="4.5" fill="#262626"/>
    <text x="96" y="92" text-anchor="middle" font-family="${MONO}" font-size="7.2" fill="#262626">Optical Origin</text>
    <!-- Image plane -->
    <line x1="184" y1="34" x2="184" y2="106" stroke="#F2541B" stroke-width="2.2"/>
    <text x="184" y="119" text-anchor="middle" font-family="${MONO}" font-size="7" fill="#C93B08">Image (u, v)</text>
    <!-- Ray to 3D point -->
    <line x1="96" y1="70" x2="365" y2="46" stroke="#262626" stroke-width="1.3" stroke-dasharray="4 2"/>
    <circle cx="184" cy="62" r="3.5" fill="#F2541B"/>
    <circle cx="365" cy="46" r="6" fill="#F2541B"/>
    <text x="365" y="36" text-anchor="middle" font-family="${MONO}" font-size="7.4" font-weight="700" fill="#262626">Hot Spot (X, Y, Z)</text>
    <!-- Formula box -->
    <rect x="430" y="30" width="250" height="84" rx="7" fill="#262626"/>
    <g font-family="${MONO}" font-size="8" fill="#EAEBEC">
      <text x="444" y="50" fill="#A4C639">Step 1 · Back-project (CameraInfo K):</text>
      <text x="444" y="65">X_cam = (u - cx) · Z / fx</text>
      <text x="444" y="79">Y_cam = (v - cy) · Z / fy,  Z_cam = Z</text>
      <text x="444" y="98" fill="#F2541B">Step 2 · tf2 → P_world = T_w_opt · P_cam</text>
    </g>
    <line x1="96" y1="70" x2="395" y2="70" stroke="#9EA3A8" stroke-width="1"/>
    <text x="275" y="83" text-anchor="middle" font-family="${MONO}" font-size="7" fill="#5A5D62">depth Z (32FC1 metres)</text>
  </svg>`;
}

export function svgSiGzMockRviz2(): string {
  return `
  <svg viewBox="0 0 700 220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mock RViz2 dark mission-control layout showing Displays panel, 3D satellite point cloud with markers, and RGB, thermal, and depth camera thumbnails">
    <rect x="1" y="1" width="698" height="218" rx="8" fill="#1E2024" stroke="#262626"/>
    <text x="14" y="17" font-family="${MONO}" font-size="8" font-weight="600" fill="#9EA3A8">ILLUSTRATION · 13 MOCK RVIZ2 LAYOUT (FIXED FRAME: world · BEST EFFORT SENSOR QOS)</text>
    <!-- Left Displays panel -->
    <rect x="14" y="26" width="150" height="178" rx="5" fill="#2A2D33" stroke="#3F444C"/>
    <text x="24" y="42" font-family="${MONO}" font-size="7.6" font-weight="700" fill="#F2541B">Displays (inspector.rviz)</text>
    <g font-family="${MONO}" font-size="7.1" fill="#E6E8EB">
      <text x="24" y="59">☑ Fixed Frame: world</text>
      <text x="24" y="73">☑ TF (axes 0.3m)</text>
      <text x="24" y="87">☑ RobotModel (URDF)</text>
      <text x="24" y="101">☑ PointCloud2 (Best Eff.)</text>
      <text x="24" y="115">☑ Path (trajectory)</text>
      <text x="24" y="129">☑ Odometry (covar.)</text>
      <text x="24" y="143">☑ Range (cone)</text>
      <text x="24" y="157" fill="#A4C639">☑ MarkerArray (Findings)</text>
      <text x="24" y="171" fill="#38BDF8">☑ MarkerArray (Rad)</text>
      <text x="24" y="185">☑ 3× Image displays</text>
    </g>
    <!-- Center 3D viewport -->
    <rect x="174" y="26" width="332" height="178" rx="5" fill="#15171A" stroke="#3F444C"/>
    <!-- Grid lines -->
    <path d="M190,175 L490,175 M220,150 L460,150 M260,126 L420,126 M210,192 L290,126 M340,192 L340,126 M470,192 L390,126" stroke="#2D3138" stroke-width="0.9"/>
    <!-- Trajectory arc -->
    <path d="M230,152 Q335,54 452,130" fill="none" stroke="#A4C639" stroke-width="1.8" stroke-dasharray="4 3"/>
    <!-- PointCloud satellite -->
    <rect x="308" y="84" width="66" height="44" rx="2" fill="#38BDF8" opacity="0.22" stroke="#38BDF8" stroke-dasharray="2 2"/>
    <circle cx="320" cy="96" r="4" fill="#F2541B"/><circle cx="362" cy="108" r="3.5" fill="#FBBF24"/>
    <circle cx="404" cy="116" r="14" fill="#A4C639" opacity="0.16" stroke="#A4C639" stroke-dasharray="2 2"/>
    <rect x="240" y="128" width="18" height="14" rx="2" fill="#EAEBEC" stroke="#F2541B"/>
    <text x="340" y="42" text-anchor="middle" font-family="${MONO}" font-size="7.2" fill="#9EA3A8">3D Viewport · TF + PC2 + Findings + Rad Spheres</text>
    <!-- Right 3 Image panels -->
    <g font-family="${MONO}" font-size="6.9">
      <rect x="516" y="26" width="170" height="54" rx="4" fill="#2A2D33" stroke="#3F444C"/>
      <text x="524" y="38" fill="#E6E8EB">RGB (rgb8 · 15 Hz)</text>
      <rect x="526" y="44" width="150" height="28" rx="2" fill="#0F1114"/>
      <rect x="556" y="51" width="90" height="14" fill="#4B5563"/>

      <rect x="516" y="88" width="170" height="54" rx="4" fill="#2A2D33" stroke="#F2541B"/>
      <text x="524" y="100" fill="#F2541B">Thermal (INFERNO · 10 Hz)</text>
      <rect x="526" y="106" width="150" height="28" rx="2" fill="#1E1036"/>
      <circle cx="585" cy="120" r="8" fill="#F2541B"/><circle cx="585" cy="120" r="3.5" fill="#FEF3C7"/>

      <rect x="516" y="150" width="170" height="54" rx="4" fill="#2A2D33" stroke="#38BDF8"/>
      <text x="524" y="162" fill="#38BDF8">Depth (TURBO · 10 Hz)</text>
      <rect x="526" y="168" width="150" height="28" rx="2" fill="#1D2B44"/>
      <rect x="554" y="175" width="92" height="14" fill="#22D3EE" opacity="0.7"/>
    </g>
  </svg>`;
}

export function svgSiGzMockDashboard(): string {
  return `
  <svg viewBox="0 0 700 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mock Space Inspector dashboard fed from Gazebo showing GAZEBO source badge, RTF, Physics panel, and admin ground-truth score">
    <rect x="1" y="1" width="698" height="183" rx="8" fill="#14181F" stroke="#262626"/>
    <!-- Top bar -->
    <rect x="12" y="12" width="676" height="28" rx="5" fill="#1E242E" stroke="#334155"/>
    <text x="24" y="29" font-family="${SANS}" font-size="9.5" font-weight="700" fill="#F8FAFC">Space Inspector Dashboard</text>
    <rect x="182" y="18" width="66" height="16" rx="4" fill="#F2541B"/>
    <text x="215" y="29" text-anchor="middle" font-family="${MONO}" font-size="7.5" font-weight="700" fill="#FFFFFF">GAZEBO</text>
    <text x="415" y="29" font-family="${MONO}" font-size="7.4" fill="#A4C639">SIM TIME 00:48.2 · RTF 0.84</text>
    <rect x="614" y="18" width="64" height="16" rx="4" fill="#991B1B"/><text x="646" y="29" text-anchor="middle" font-family="${MONO}" font-size="7.2" font-weight="700" fill="#FFFFFF">E-STOP</text>
    <!-- Camera feed card -->
    <rect x="12" y="50" width="320" height="106" rx="6" fill="#1E242E" stroke="#334155"/>
    <text x="22" y="65" font-family="${MONO}" font-size="7.4" fill="#94A3B8">Camera Tabs: [RGB]  [<tspan fill="#F2541B">Thermal</tspan>]  [Depth]</text>
    <rect x="22" y="72" width="300" height="74" rx="4" fill="#1E1036"/>
    <circle cx="155" cy="108" r="18" fill="#F2541B" opacity="0.85"/><circle cx="155" cy="108" r="7" fill="#FEF3C7"/>
    <rect x="132" y="85" width="46" height="46" fill="none" stroke="#A4C639" stroke-width="1.3"/>
    <text x="155" y="81" text-anchor="middle" font-family="${MONO}" font-size="6.8" fill="#A4C639">DMG-01 · 395 K · conf 0.91</text>
    <!-- Physics panel -->
    <rect x="344" y="50" width="170" height="106" rx="6" fill="#1E242E" stroke="#334155"/>
    <text x="356" y="65" font-family="${SANS}" font-size="8.6" font-weight="700" fill="#F2541B">Physics Panel</text>
    <g font-family="${MONO}" font-size="7.4" fill="#E2E8F0">
      <text x="356" y="84">Velocity:  0.18 m/s</text>
      <text x="356" y="100">Thrusters: 3.4 N active</text>
      <text x="356" y="116">Delta-v:   1.42 m/s</text>
      <text x="356" y="132">Ang. Mom:  0.04 N·m·s</text>
      <text x="356" y="147" fill="#A4C639">Battery:   86% (23.4 V)</text>
    </g>
    <!-- Admin Ground-Truth Score card -->
    <rect x="526" y="50" width="162" height="106" rx="6" fill="#1E242E" stroke="#F2541B"/>
    <text x="538" y="65" font-family="${SANS}" font-size="8.6" font-weight="700" fill="#F8FAFC">Manifest Score (Admin)</text>
    <g font-family="${MONO}" font-size="7.4" fill="#E2E8F0">
      <text x="538" y="84">Recall:     <tspan fill="#A4C639">4 / 5 (80%)</tspan></text>
      <text x="538" y="100">False Alrm: 1 (20% → tune)</text>
      <text x="538" y="116">Mean 3D Er: 0.10 m</text>
      <text x="538" y="136" fill="#94A3B8">World XYZ verified vs</text>
      <text x="538" y="147" fill="#94A3B8">damage_manifest.yaml</text>
    </g>
    <text x="350" y="172" text-anchor="middle" font-family="${MONO}" font-size="7.2" fill="#9EA3A8">ILLUSTRATION · 14 MOCK DASHBOARD WITH SOURCE=GAZEBO BADGE, PHYSICS PANEL &amp; ADMIN SCORE</text>
  </svg>`;
}

export function svgSiGzSafetyGate(): string {
  return `
  <svg viewBox="0 0 700 120" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Safety gate priority mux showing latched E-stop always overriding manual, PID, and mission commands">
    <rect x="1" y="1" width="698" height="118" rx="8" fill="#F4F5F6" stroke="#C8CACD"/>
    <text x="14" y="18" font-family="${MONO}" font-size="8.2" font-weight="600" fill="#5A5D62">ILLUSTRATION · 15 SAFETY GATE PRIORITY MUX (E-STOP ALWAYS WINS)</text>
    <g font-family="${MONO}" font-size="7.6" text-anchor="middle">
      <rect x="20" y="28" width="166" height="19" rx="4" fill="#262626" stroke="#F2541B" stroke-width="1.5"/><text x="103" y="40" fill="#F2541B" font-weight="700">P0 · /inspector/estop (latched)</text>
      <rect x="20" y="51" width="166" height="19" rx="4" fill="#EAEBEC" stroke="#262626"/><text x="103" y="63" fill="#262626">P1 · Manual Override</text>
      <rect x="20" y="74" width="166" height="19" rx="4" fill="#EAEBEC" stroke="#9EA3A8"/><text x="103" y="86" fill="#262626">P2 · PID Station-Keep</text>
      <rect x="20" y="96" width="166" height="17" rx="4" fill="#EAEBEC" stroke="#C8CACD"/><text x="103" y="107" fill="#5A5D62">P3 · Mission FSM</text>
    </g>
    <path d="M186,37 L292,68 M186,60 L292,68 M186,83 L292,68 M186,104 L292,68" fill="none" stroke="#9EA3A8" stroke-width="1.3"/>
    <rect x="292" y="40" width="174" height="56" rx="8" fill="#262626"/>
    <text x="379" y="63" text-anchor="middle" font-family="${SANS}" font-size="10" font-weight="700" fill="#EAEBEC">safety_gate node</text>
    <text x="379" y="79" text-anchor="middle" font-family="${MONO}" font-size="7.1" fill="#A4C639">transient_local QoS latch</text>
    <path d="M466,68 L510,68" stroke="#F2541B" stroke-width="2"/><polygon points="512,68 506,64 506,72" fill="#F2541B"/>
    <rect x="512" y="44" width="168" height="48" rx="7" fill="#EAEBEC" stroke="#F2541B" stroke-width="1.4"/>
    <text x="596" y="64" text-anchor="middle" font-family="${MONO}" font-size="8" font-weight="700" fill="#262626">/inspector/thruster_cmd</text>
    <text x="596" y="79" text-anchor="middle" font-family="${MONO}" font-size="7" fill="#C93B08">0 N on E-stop · clamped ±10 N</text>
  </svg>`;
}

export function svgSiGzReplayFlow(): string {
  return `
  <svg viewBox="0 0 700 108" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Replay recording flow from live Gazebo run to rosbag2 and public web replay bundle">
    <rect x="1" y="1" width="698" height="106" rx="8" fill="#F4F5F6" stroke="#C8CACD"/>
    <text x="14" y="18" font-family="${MONO}" font-size="8.2" font-weight="600" fill="#5A5D62">ILLUSTRATION · 16 RECORD &amp; PUBLIC REPLAY FLOW (NO EXPOSED LAPTOP NEEDED)</text>
    <g font-family="${MONO}" text-anchor="middle" font-size="7.6">
      <rect x="20" y="34" width="136" height="44" rx="6" fill="#262626"/><text x="88" y="53" fill="#EAEBEC">Live Gazebo Run</text><text x="88" y="67" font-size="6.9" fill="#A4C639">Laptop · Ubuntu 22.04</text>
      <path d="M156,56 L186,56" stroke="#262626" stroke-width="1.5"/><polygon points="188,56 182,52 182,60" fill="#262626"/>
      <rect x="188" y="34" width="136" height="44" rx="6" fill="#EAEBEC" stroke="#262626"/><text x="256" y="53" fill="#262626">ros2 bag record</text><text x="256" y="67" font-size="6.9" fill="#5A5D62">SQLite3 .db3 + meta</text>
      <path d="M324,56 L354,56" stroke="#262626" stroke-width="1.5"/><polygon points="356,56 350,52 350,60" fill="#262626"/>
      <rect x="356" y="34" width="144" height="44" rx="6" fill="#EAEBEC" stroke="#F2541B" stroke-width="1.4"/><text x="428" y="53" fill="#262626">bag_to_replay.py</text><text x="428" y="67" font-size="6.9" fill="#C93B08">JSON + JPEG frames</text>
      <path d="M500,56 L530,56" stroke="#F2541B" stroke-width="1.5"/><polygon points="532,56 526,52 526,60" fill="#F2541B"/>
      <rect x="532" y="34" width="148" height="44" rx="6" fill="#262626"/><text x="606" y="53" fill="#F2541B" font-weight="700">Public Web Link</text><text x="606" y="67" font-size="6.9" fill="#EAEBEC">REPLAY OF GAZEBO RUN</text>
    </g>
    <text x="350" y="96" text-anchor="middle" font-family="${MONO}" font-size="7" fill="#5A5D62">Honest limit: public cloud cannot reach localhost Gazebo — replay guarantees anyone can verify your run privately.</text>
  </svg>`;
}
