export function svgRoverHeaderMotif(): string {
  return `
    <svg viewBox="0 0 220 136" width="220" height="136" role="img" aria-label="Minimalist line-art illustration of the Slip Hunter 4-wheel skid-steer mobile robot with wheel encoders, IMU, and 2D LiDAR">
      <rect x="2" y="2" width="216" height="132" rx="8" fill="#E4E5E7" stroke="#C8CACD" stroke-width="1"/>
      <text x="12" y="16" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#5A5D62">ILLUSTRATION · SLIP HUNTER-01</text>

      <!-- Checkerboard floor patches beneath wheels -->
      <rect x="20" y="102" width="88" height="7" rx="2" fill="#D5E3EB" stroke="#9EA3A8" stroke-width="0.7"/>
      <rect x="112" y="102" width="88" height="7" rx="2" fill="#DDD2C2" stroke="#9EA3A8" stroke-width="0.7"/>
      <path d="M 38 117 Q 76 123 114 117" fill="none" stroke="#C93B08" stroke-width="1.3" stroke-dasharray="3 2"/>
      <text x="120" y="121" font-family="JetBrains Mono, monospace" font-size="7" fill="#C93B08">κ slip vs μ grip</text>

      <!-- Rear & front wheels -->
      <rect x="46" y="74" width="30" height="28" rx="6" fill="#262626" stroke="#262626" stroke-width="1.5"/>
      <circle cx="61" cy="88" r="6" fill="#EAEBEC" stroke="#9EA3A8" stroke-width="1.2"/>
      <rect x="138" y="74" width="30" height="28" rx="6" fill="#262626" stroke="#262626" stroke-width="1.5"/>
      <circle cx="153" cy="88" r="6" fill="#EAEBEC" stroke="#9EA3A8" stroke-width="1.2"/>

      <!-- Chassis frame -->
      <rect x="50" y="52" width="114" height="28" rx="5" fill="#EAEBEC" stroke="#262626" stroke-width="1.8"/>
      <text x="72" y="69" font-family="JetBrains Mono, monospace" font-size="7" font-weight="700" fill="#262626">IMU + ENC</text>

      <!-- Sensor tower & 2D Lidar puck -->
      <rect x="94" y="36" width="26" height="16" rx="3" fill="#DFE1E4" stroke="#262626" stroke-width="1.5"/>
      <rect x="88" y="27" width="38" height="10" rx="4" fill="#262626"/>
      <line x1="126" y1="32" x2="184" y2="24" stroke="#C93B08" stroke-width="1.2" stroke-dasharray="3 2"/>
      <line x1="126" y1="32" x2="184" y2="40" stroke="#C93B08" stroke-width="1.2" stroke-dasharray="3 2"/>

      <!-- Status LED -->
      <circle cx="148" cy="63" r="4" fill="#F2541B"/>
      <circle cx="148" cy="63" r="6.5" fill="none" stroke="#F2541B" stroke-width="0.9" opacity="0.55"/>
    </svg>
  `;
}

export function svgRoverMindMap(): string {
  return `
    <svg viewBox="0 0 740 270" role="img" aria-label="Mind map illustration of Slip Hunter from friction physics and ROS 2 estimation to RL Gripmaster and Isaac Lab">
      <rect x="1" y="1" width="738" height="268" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · SLIP HUNTER WHOLE-PROJECT MIND MAP</text>

      <g stroke="#9EA3A8" stroke-width="1.6" fill="none">
        <path d="M 370 135 C 280 135, 240 62, 175 62"/>
        <path d="M 370 135 C 280 135, 240 135, 175 135"/>
        <path d="M 370 135 C 280 135, 240 210, 175 210"/>
        <path d="M 370 135 C 460 135, 500 62, 565 62"/>
        <path d="M 370 135 C 460 135, 500 135, 565 135"/>
        <path d="M 370 135 C 460 135, 500 210, 565 210"/>
      </g>

      <rect x="280" y="101" width="180" height="68" rx="10" fill="#262626" stroke="#F2541B" stroke-width="2"/>
      <text x="370" y="125" text-anchor="middle" font-family="Sora, sans-serif" font-size="12" font-weight="700" fill="#EAEBEC">SLIP HUNTER</text>
      <text x="370" y="142" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#F2541B">Encoders + IMU + 2D LiDAR</text>
      <text x="370" y="157" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#9EA3A8">Locked ROS 2 Contract</text>

      <rect x="18" y="34" width="160" height="54" rx="8" fill="#EAEBEC" stroke="#262626" stroke-width="1.3"/>
      <text x="98" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.2" font-weight="700" fill="#262626">1. Checkerboard Sim</text>
      <text x="98" y="70" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="9.2" fill="#5A5D62">Python, Fortress, MuJoCo</text>

      <rect x="18" y="108" width="160" height="54" rx="8" fill="#EAEBEC" stroke="#262626" stroke-width="1.3"/>
      <text x="98" y="128" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.2" font-weight="700" fill="#262626">2. Classical + EKF</text>
      <text x="98" y="144" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="9.2" fill="#5A5D62">robot_localization + A* FSM</text>

      <rect x="18" y="182" width="160" height="54" rx="8" fill="#EAEBEC" stroke="#262626" stroke-width="1.3"/>
      <text x="98" y="202" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.2" font-weight="700" fill="#262626">3. GRU/CNN + Gripmaster</text>
      <text x="98" y="218" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="9.2" fill="#5A5D62">Terrain-Split NN + PPO/SAC</text>

      <rect x="562" y="34" width="160" height="54" rx="8" fill="#EAEBEC" stroke="#262626" stroke-width="1.3"/>
      <text x="642" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.2" font-weight="700" fill="#262626">4. Dashboard &amp; RViz2</text>
      <text x="642" y="70" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="9.2" fill="#5A5D62">Gauges + Inject Ice Patch</text>

      <rect x="562" y="108" width="160" height="54" rx="8" fill="#EAEBEC" stroke="#262626" stroke-width="1.3"/>
      <text x="642" y="128" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.2" font-weight="700" fill="#262626">5. ESP32 + Optical Flow</text>
      <text x="642" y="144" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="9.2" fill="#5A5D62">micro-ROS + Dry Floor ID</text>

      <rect x="562" y="182" width="160" height="54" rx="8" fill="#EDF3DB" stroke="#4D6310" stroke-width="1.6"/>
      <text x="642" y="202" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.2" font-weight="700" fill="#262626">6. Isaac Lab + Slip Report</text>
      <text x="642" y="218" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="9.2" fill="#4D6310">Unseen μ + MuJoCo Check</text>
    </svg>
  `;
}

export function svgRoverDataFlow(): string {
  return `
    <svg viewBox="0 0 740 168" role="img" aria-label="Data-path flowchart illustration using exact Slip Hunter topics">
      <rect x="1" y="1" width="738" height="166" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · CLOSED-LOOP DATA FLOW (IDENTICAL SENSORS ACROSS ALL WORLDS)</text>

      <defs>
        <marker id="rv-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#262626"/>
        </marker>
        <marker id="rv-arr-or" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#C93B08"/>
        </marker>
      </defs>

      <rect x="16" y="42" width="128" height="60" rx="8" fill="#262626" stroke="#F2541B" stroke-width="1.5"/>
      <text x="80" y="64" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#EAEBEC">sim_node / ESP32</text>
      <text x="80" y="80" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#9EA3A8">/wheel_ticks /imu/data</text>
      <text x="80" y="93" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#FF8254">/scan (2D LiDAR)</text>

      <rect x="168" y="42" width="142" height="60" rx="8" fill="#EAEBEC" stroke="#262626" stroke-width="1.3"/>
      <text x="239" y="63" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.2" font-weight="700" fill="#262626">odom + slip_detector</text>
      <text x="239" y="79" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#5A5D62">EKF /odom + GRU/CNN</text>
      <text x="239" y="92" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#C93B08">/slip_estimate /mu_estimate</text>

      <rect x="334" y="42" width="134" height="60" rx="8" fill="#EAEBEC" stroke="#262626" stroke-width="1.3"/>
      <text x="401" y="63" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.2" font-weight="700" fill="#262626">controller / RL</text>
      <text x="401" y="79" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#5A5D62">Weighted A* + FSM</text>
      <text x="401" y="92" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#4D6310">or Gripmaster PPO</text>

      <rect x="492" y="42" width="110" height="60" rx="8" fill="#F6DFD6" stroke="#C93B08" stroke-width="1.5"/>
      <text x="547" y="64" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.2" font-weight="700" fill="#262626">SafetyMux</text>
      <text x="547" y="81" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#C93B08">/estop wins</text>
      <text x="547" y="93" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#5A5D62">+ traction cap</text>

      <rect x="624" y="42" width="100" height="60" rx="8" fill="#EDF3DB" stroke="#4D6310" stroke-width="1.4"/>
      <text x="674" y="63" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.2" font-weight="700" fill="#262626">RViz2 + GUI</text>
      <text x="674" y="79" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#4D6310">2 Paths + Markers</text>
      <text x="674" y="92" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#262626">/inject_ice_patch</text>

      <line x1="144" y1="72" x2="164" y2="72" stroke="#262626" stroke-width="1.6" marker-end="url(#rv-arr)"/>
      <line x1="310" y1="72" x2="330" y2="72" stroke="#262626" stroke-width="1.6" marker-end="url(#rv-arr)"/>
      <line x1="468" y1="72" x2="488" y2="72" stroke="#262626" stroke-width="1.6" marker-end="url(#rv-arr)"/>
      <line x1="602" y1="72" x2="620" y2="72" stroke="#262626" stroke-width="1.6" marker-end="url(#rv-arr)"/>

      <path d="M 547 102 L 547 136 L 80 136 L 80 106" fill="none" stroke="#C93B08" stroke-width="1.7" marker-end="url(#rv-arr-or)"/>
      <text x="315" y="152" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.8" fill="#C93B08">/cmd_vel (geometry_msgs/Twist · clamped to wheel traction limit)</text>
    </svg>
  `;
}

export function svgMissionMinPathSample(): string {
  return `
    <svg viewBox="0 0 740 235" role="img" aria-label="Top-down Traction Checkerboard arena map showing ice, sand, tile, and carpet patches, slope, obstacles, minimum-cost route, sample dock, and return base">
      <rect x="1" y="1" width="738" height="233" rx="10" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#9EA3A8">ILLUSTRATION · TRACTION CHECKERBOARD ARENA TOP-DOWN MAP &amp; SAMPLE MISSION</text>

      <!-- Arena Checkerboard Grid (left 468px) -->
      <rect x="18" y="32" width="456" height="184" rx="7" fill="#25282D" stroke="#4D5159"/>

      <!-- Row 1 patches -->
      <rect x="26" y="40" width="110" height="54" rx="3" fill="#32373E" stroke="#4A5058"/>
      <text x="81" y="55" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#9EA3A8">CARPET (μ=0.72)</text>

      <rect x="138" y="40" width="110" height="54" rx="3" fill="#363B42" stroke="#4A5058"/>
      <text x="193" y="55" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#EAEBEC">TILE (μ=0.45)</text>

      <rect x="250" y="40" width="108" height="54" rx="3" fill="#32373E" stroke="#4A5058"/>
      <text x="304" y="55" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#9EA3A8">CARPET (μ=0.72)</text>

      <rect x="360" y="40" width="106" height="54" rx="3" fill="#41372C" stroke="#8C6D46"/>
      <text x="413" y="55" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#E3B983">SLOPE 10° (μ=0.55)</text>

      <!-- Row 2 patches (Center Ice & Sand hazards) -->
      <rect x="26" y="96" width="110" height="56" rx="3" fill="#363B42" stroke="#4A5058"/>
      <text x="81" y="146" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#9EA3A8">TILE (μ=0.45)</text>

      <rect x="138" y="96" width="110" height="56" rx="3" fill="#2A4252" stroke="#62A3C7" stroke-dasharray="3 2"/>
      <text x="193" y="112" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#90D4F7">ICE PATCH</text>
      <text x="193" y="124" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#90D4F7">μ=0.12 · 8.0× cost</text>

      <rect x="250" y="96" width="108" height="56" rx="3" fill="#493928" stroke="#C98A3B" stroke-dasharray="3 2"/>
      <text x="304" y="112" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#F0BA72">LOOSE SAND</text>
      <text x="304" y="124" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#F0BA72">μ=0.35 · 3.2× cost</text>

      <rect x="360" y="96" width="106" height="56" rx="3" fill="#363B42" stroke="#4A5058"/>
      <text x="413" y="146" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#EAEBEC">TILE (μ=0.45)</text>

      <!-- Row 3 patches -->
      <rect x="26" y="154" width="110" height="54" rx="3" fill="#32373E" stroke="#4A5058"/>
      <rect x="138" y="154" width="110" height="54" rx="3" fill="#32373E" stroke="#4A5058"/>
      <text x="193" y="198" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#A4C639">DRY CARPET CORRIDOR</text>
      <rect x="250" y="154" width="108" height="54" rx="3" fill="#363B42" stroke="#4A5058"/>
      <rect x="360" y="154" width="106" height="54" rx="3" fill="#32373E" stroke="#4A5058"/>

      <!-- Obstacles detected by LiDAR -->
      <rect x="98" y="64" width="20" height="20" rx="2" fill="#5A5D62" stroke="#EAEBEC"/>
      <rect x="328" y="160" width="22" height="20" rx="2" fill="#5A5D62" stroke="#EAEBEC"/>
      <text x="108" y="59" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#EAEBEC">OBS</text>

      <!-- Naive shortest line straight through ice (fails) -->
      <line x1="60" y1="126" x2="424" y2="126" stroke="#9EA3A8" stroke-width="1.4" stroke-dasharray="3 3"/>
      <text x="242" y="141" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#D8DADF">Naive straight path: skids off ice!</text>

      <!-- Weighted A* minimum-cost outbound route (upper carpet/tile skirt) -->
      <path d="M 60 126 L 60 54 L 315 54 L 368 88 L 424 122" fill="none" stroke="#A4C639" stroke-width="2.4"/>
      <!-- Return home route along lower dry carpet corridor -->
      <path d="M 424 122 L 408 186 L 106 186 L 60 126" fill="none" stroke="#F2541B" stroke-width="2.2" stroke-dasharray="5 3"/>

      <!-- Base Dock & Sample Target -->
      <circle cx="60" cy="126" r="14" fill="#1B1D20" stroke="#A4C639" stroke-width="2"/>
      <text x="60" y="129" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#A4C639">BASE</text>

      <circle cx="424" cy="122" r="15" fill="#F2541B" stroke="#EAEBEC" stroke-width="1.5"/>
      <text x="424" y="125" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" font-weight="700" fill="#262626">SAMPLE</text>

      <!-- Right Mission FSM & Targets -->
      <rect x="488" y="32" width="234" height="184" rx="7" fill="#25282C" stroke="#3A3D42"/>
      <text x="502" y="52" font-family="Sora, sans-serif" font-size="10.2" font-weight="700" fill="#EAEBEC">Mission FSM (/mission_state)</text>
      <g font-family="JetBrains Mono, monospace" font-size="8.4">
        <text x="502" y="74" fill="#A4C639">1. PLAN_MIN_PATH (A* 1/μ)</text>
        <text x="502" y="94" fill="#EAEBEC">2. AVOID_AND_APPROACH (/scan)</text>
        <text x="502" y="114" fill="#FF8254">3. RETRIEVE_SAMPLE (d≤0.3m)</text>
        <text x="502" y="134" fill="#F2541B">4. RETURN_BASE (dry route)</text>
        <text x="502" y="154" fill="#A4C639">5. MISSION_COMPLETE</text>
        <line x1="502" y1="168" x2="706" y2="168" stroke="#3A3D42"/>
        <text x="502" y="185" fill="#9EA3A8">Waypoints + Sample Goal:</text>
        <text x="502" y="201" fill="#EAEBEC">≥90% unseen pass target</text>
      </g>
    </svg>
  `;
}

export function svgRoverStaircase(): string {
  const steps = [
    { p: 'P0', label: 'Coulomb' },
    { p: 'P1', label: 'Tyre Py' },
    { p: 'P2', label: 'ROS 2' },
    { p: 'P3', label: 'Fortress' },
    { p: 'P4', label: 'MuJoCo' },
    { p: 'P5', label: 'EKF Base' },
    { p: 'P6', label: 'GRU/CNN' },
    { p: 'P7', label: 'Gripmst' },
    { p: 'P8', label: 'Ice GUI' },
    { p: 'P9', label: 'ESP32' },
    { p: 'P10', label: 'Isaac' },
  ];
  const bars = steps
    .map((s, idx) => {
      const x = 18 + idx * 64;
      const h = 24 + idx * 10;
      const y = 160 - h;
      const isFinale = idx === steps.length - 1;
      const fill = isFinale ? '#F2541B' : idx >= 5 ? '#262626' : '#5A5D62';
      return `
        <rect x="${x}" y="${y}" width="54" height="${h}" rx="4" fill="${fill}"/>
        <text x="${x + 27}" y="${y - 6}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="${isFinale ? '#C93B08' : '#262626'}">${s.p}</text>
        <text x="${x + 27}" y="175" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="8.8" font-weight="600" fill="#262626">${s.label}</text>
      `;
    })
    .join('');
  return `
    <svg viewBox="0 0 740 190" role="img" aria-label="Parts 0 to 10 difficulty staircase illustration ending at Isaac Sim">
      <rect x="1" y="1" width="738" height="188" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · PARTS 0–10 SLIP HUNTER PROGRESSION STAIRCASE</text>
      <line x1="16" y1="160" x2="722" y2="160" stroke="#9EA3A8" stroke-width="1.2"/>
      ${bars}
    </svg>
  `;
}

export function svgCoreNeverChanges(): string {
  return `
    <svg viewBox="0 0 740 245" role="img" aria-label="Hero architecture diagram illustration: The Core Never Changes; Only The World Changes">
      <rect x="1" y="1" width="738" height="243" rx="10" fill="#222426" stroke="#3A3D42"/>
      <text x="16" y="21" font-family="JetBrains Mono, monospace" font-size="9.5" fill="#9EA3A8">ILLUSTRATION · ARCHITECTURAL INVARIANT (IDENTICAL SENSOR SET IN EVERY WORLD)</text>
      <text x="370" y="42" text-anchor="middle" font-family="Sora, sans-serif" font-size="13.5" font-weight="800" fill="#EAEBEC">THE CORE NEVER CHANGES; ONLY THE WORLD CHANGES</text>

      <rect x="30" y="58" width="680" height="62" rx="8" fill="#2C2F33" stroke="#A4C639" stroke-width="1.6"/>
      <text x="46" y="79" font-family="Sora, sans-serif" font-size="10.8" font-weight="700" fill="#A4C639">FROZEN CORE (odom_node · slip_detector · EKF · GRU/CNN · Gripmaster RL · SafetyMux · GUI)</text>
      <text x="46" y="99" font-family="JetBrains Mono, monospace" font-size="8.8" fill="#E6E8EB">Reads: /wheel_ticks  /imu/data  /scan  /odom   ·   Outputs: /slip_estimate  /mu_estimate  /cmd_vel  /estop</text>

      <rect x="115" y="129" width="510" height="26" rx="5" fill="#F2541B"/>
      <text x="370" y="146" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9.5" font-weight="700" fill="#262626">config/world.yaml → world: python | gazebo | mujoco | esp32 | isaac</text>

      <g font-family="Sora, sans-serif" font-size="10" font-weight="700" text-anchor="middle">
        <rect x="24" y="170" width="130" height="54" rx="7" fill="#32353A" stroke="#9EA3A8"/>
        <text x="89" y="193" fill="#EAEBEC">1. Python Sim</text>
        <text x="89" y="210" font-family="JetBrains Mono, monospace" font-size="8.2" font-weight="400" fill="#9EA3A8">Tyre Model + Map</text>

        <rect x="164" y="170" width="130" height="54" rx="7" fill="#32353A" stroke="#9EA3A8"/>
        <text x="229" y="193" fill="#EAEBEC">2. Gazebo Fort.</text>
        <text x="229" y="210" font-family="JetBrains Mono, monospace" font-size="8.2" font-weight="400" fill="#9EA3A8">DiffDrive + μ SDF</text>

        <rect x="304" y="170" width="130" height="54" rx="7" fill="#32353A" stroke="#9EA3A8"/>
        <text x="369" y="193" fill="#EAEBEC">3. MuJoCo</text>
        <text x="369" y="210" font-family="JetBrains Mono, monospace" font-size="8.2" font-weight="400" fill="#9EA3A8">condim=6 + Gym</text>

        <rect x="444" y="170" width="130" height="54" rx="7" fill="#32353A" stroke="#9EA3A8"/>
        <text x="509" y="193" fill="#EAEBEC">4. ESP32 Rig</text>
        <text x="509" y="210" font-family="JetBrains Mono, monospace" font-size="8.2" font-weight="400" fill="#9EA3A8">micro-ROS + Flow</text>

        <rect x="584" y="170" width="132" height="54" rx="7" fill="#32353A" stroke="#F2541B" stroke-width="1.6"/>
        <text x="650" y="193" fill="#FF8254">5. Isaac Sim 5.1</text>
        <text x="650" y="210" font-family="JetBrains Mono, monospace" font-size="8.2" font-weight="400" fill="#EAEBEC">PhysicsMaterial</text>
      </g>
    </svg>
  `;
}

export function svgPart0SlipPhysics(): string {
  return `
    <svg viewBox="0 0 740 218" role="img" aria-label="Illustration of Part 0 physics: Tyre friction circle, slip-ratio traction curve, and skid-steer yaw scrub">
      <rect x="1" y="1" width="738" height="216" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · PART 0 PHYSICS: TYRE FRICTION CIRCLE &amp; SLIP-RATIO TRACTION CURVE</text>

      <!-- Panel 1: Tyre Friction Circle -->
      <rect x="18" y="32" width="224" height="170" rx="8" fill="#EAEBEC" stroke="#C8CACD"/>
      <text x="130" y="51" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.2" font-weight="700" fill="#262626">1. Tyre Friction Circle</text>
      <circle cx="130" cy="116" r="46" fill="#E4E5E7" stroke="#262626" stroke-width="1.6" stroke-dasharray="4 3"/>
      <circle cx="130" cy="116" r="24" fill="#D5E3EB" stroke="#62A3C7" stroke-width="1.3"/>
      <line x1="74" y1="116" x2="186" y2="116" stroke="#9EA3A8" stroke-width="1"/>
      <line x1="130" y1="62" x2="130" y2="170" stroke="#9EA3A8" stroke-width="1"/>
      <line x1="130" y1="116" x2="158" y2="82" stroke="#F2541B" stroke-width="2.4"/>
      <circle cx="158" cy="82" r="3.5" fill="#F2541B"/>
      <text x="160" y="77" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#C93B08">F_net ≤ μN</text>
      <text x="130" y="182" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#262626">Outer: Carpet (μ=0.72)</text>
      <text x="130" y="194" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#3B6E8C">Inner: Ice (μ=0.12)</text>

      <!-- Panel 2: Slip-Ratio Curve F(κ) -->
      <rect x="256" y="32" width="232" height="170" rx="8" fill="#EAEBEC" stroke="#C8CACD"/>
      <text x="372" y="51" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.2" font-weight="700" fill="#262626">2. Slip-Ratio Curve F(κ)</text>
      <line x1="280" y1="164" x2="472" y2="164" stroke="#262626" stroke-width="1.3"/>
      <line x1="280" y1="68" x2="280" y2="164" stroke="#262626" stroke-width="1.3"/>
      <!-- Peak around kappa ~ 0.15 -->
      <path d="M 280 164 Q 298 76 322 76 Q 368 78 466 108" fill="none" stroke="#F2541B" stroke-width="2.3"/>
      <line x1="316" y1="74" x2="316" y2="164" stroke="#4D6310" stroke-width="1.1" stroke-dasharray="3 2"/>
      <text x="319" y="88" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#4D6310">Peak κ≈0.15</text>
      <text x="414" y="124" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#C93B08">Spin zone</text>
      <text x="414" y="135" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#C93B08">(grip drops!)</text>
      <text x="376" y="180" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#262626">κ = (r·ω - v_x) / max(|r·ω|,|v_x|,ε)</text>
      <text x="376" y="194" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="8.6" fill="#5A5D62">Past peak κ, extra throttle wastes torque.</text>

      <!-- Panel 3: Skid-Steer Scrub & Current/IMU mu ID -->
      <rect x="502" y="32" width="220" height="170" rx="8" fill="#EAEBEC" stroke="#C8CACD"/>
      <text x="612" y="51" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.2" font-weight="700" fill="#262626">3. Scrub &amp; Sensing μ</text>
      <path d="M 522 146 Q 580 142 618 76" fill="none" stroke="#4D6310" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="622" y="80" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#4D6310">Odom belief</text>
      <path d="M 522 146 Q 604 150 676 122" fill="none" stroke="#F2541B" stroke-width="2.3"/>
      <text x="676" y="116" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#C93B08">True skid path</text>
      <text x="514" y="170" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#262626">μ_est ≈ |a_x_imu| / g</text>
      <text x="514" y="184" font-family="Inter Tight, sans-serif" font-size="8.5" fill="#5A5D62">Flat motor current + low IMU a_x</text>
      <text x="514" y="196" font-family="Inter Tight, sans-serif" font-size="8.5" fill="#C93B08">= wheelspin → sensors lie!</text>
    </svg>
  `;
}

export function svgPart1PythonSim(): string {
  return `
    <svg viewBox="0 0 740 198" role="img" aria-label="Illustration of Part 1 Python tyre-model simulator showing wheel-odometry path vs true path on checkerboard patches">
      <rect x="1" y="1" width="738" height="196" rx="10" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#9EA3A8">ILLUSTRATION · PART 1 PYTHON TYRE MODEL + ODOM-VS-TRUTH DRIFT PLOT (ZERO ROS)</text>

      <!-- Arena + Paths -->
      <rect x="20" y="32" width="445" height="148" rx="6" fill="#22252A" stroke="#3A3D42"/>
      <rect x="115" y="48" width="110" height="116" rx="3" fill="#283F4E" stroke="#62A3C7" stroke-dasharray="4 3"/>
      <text x="170" y="64" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#90D4F7">ICE (μ = 0.12)</text>
      <rect x="235" y="48" width="110" height="116" rx="3" fill="#443525" stroke="#C98A3B" stroke-dasharray="4 3"/>
      <text x="290" y="64" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#F0BA72">SAND (μ = 0.35)</text>

      <!-- Wheel Odom Believed Path -->
      <path d="M 46 138 Q 165 130 270 96 T 424 72" fill="none" stroke="#A4C639" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="364" y="64" font-family="JetBrains Mono, monospace" font-size="8" fill="#A4C639">Wheel Odom Path</text>

      <!-- True Physical Path -->
      <path d="M 46 138 Q 185 144 300 132 T 428 118" fill="none" stroke="#F2541B" stroke-width="2.4"/>
      <text x="372" y="136" font-family="JetBrains Mono, monospace" font-size="8" fill="#FF8254">True Path</text>

      <line x1="424" y1="72" x2="428" y2="118" stroke="#EAEBEC" stroke-width="1.2" stroke-dasharray="2 2"/>
      <text x="415" y="99" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="8" fill="#EAEBEC">Drift Δ=0.84m</text>

      <!-- Telemetry Pane -->
      <rect x="480" y="32" width="242" height="148" rx="6" fill="#26292E" stroke="#3A3D42"/>
      <text x="494" y="53" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#EAEBEC">Part 1 Live Telemetry</text>
      <text x="494" y="75" font-family="JetBrains Mono, monospace" font-size="8.8" fill="#A4C639">tyre_model: slip_curve</text>
      <text x="494" y="94" font-family="JetBrains Mono, monospace" font-size="8.8" fill="#E6E8EB">v_wheel: 1.25 | v_true: 0.42</text>
      <text x="494" y="113" font-family="JetBrains Mono, monospace" font-size="8.8" fill="#FF8254">κ_slip: +0.66 (ICE SPIN)</text>
      <text x="494" y="132" font-family="JetBrains Mono, monospace" font-size="8.8" fill="#90D4F7">μ_patch: 0.12 (Ice-like)</text>
      <text x="494" y="156" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#9EA3A8">No rclpy imported in core/</text>
    </svg>
  `;
}

export function svgPart2RvizMock(): string {
  return `
    <svg viewBox="0 0 740 225" role="img" aria-label="Dark-panel RViz2 illustration showing two Path displays (odom vs ground truth) and floor slip heat-marker">
      <rect x="1" y="1" width="738" height="223" rx="10" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#9EA3A8">ILLUSTRATION · PART 2 RVIZ2 VIEWPORT: TWO PATHS (ODOM VS TRUTH) + FLOOR SLIP HEAT-MARKER</text>

      <!-- Displays Tree -->
      <rect x="16" y="30" width="222" height="178" rx="6" fill="#25282C" stroke="#3A3D42"/>
      <text x="28" y="48" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#EAEBEC">RViz2 Displays</text>
      <g font-family="JetBrains Mono, monospace" font-size="8.4">
        <text x="28" y="68" fill="#A4C639">☑ Grid + TF (odom→base_link)</text>
        <text x="28" y="86" fill="#A4C639">☑ RobotModel (4-wheel)</text>
        <text x="28" y="104" fill="#90D4F7">☑ Path 1: /path_odom (cyan)</text>
        <text x="28" y="122" fill="#A4C639">☑ Path 2: /path_truth (lime)</text>
        <text x="28" y="140" fill="#FF8254">☑ MarkerArray (/slip_markers)</text>
        <text x="28" y="158" fill="#EAEBEC">☑ LaserScan (/scan)</text>
        <text x="28" y="178" fill="#9EA3A8">Nodes: sim_node, odom_node,</text>
        <text x="28" y="192" fill="#9EA3A8">  slip_detector, controller</text>
      </g>

      <!-- 3D Viewport Mock -->
      <rect x="250" y="30" width="474" height="178" rx="6" fill="#141618" stroke="#3A3D42"/>
      <g stroke="#2C3036" stroke-width="1">
        <line x1="276" y1="188" x2="700" y2="188"/>
        <line x1="308" y1="152" x2="668" y2="152"/>
        <line x1="340" y1="116" x2="636" y2="116"/>
        <line x1="372" y1="80" x2="604" y2="80"/>
        <line x1="488" y1="62" x2="310" y2="196"/>
        <line x1="488" y1="62" x2="488" y2="196"/>
        <line x1="488" y1="62" x2="666" y2="196"/>
      </g>

      <!-- Floor slip heat-markers (green -> amber -> red/orange tiles on floor) -->
      <rect x="336" y="160" width="38" height="14" rx="2" fill="#4D6310" opacity="0.75"/>
      <rect x="382" y="150" width="42" height="14" rx="2" fill="#C98A3B" opacity="0.8"/>
      <rect x="432" y="138" width="46" height="16" rx="2" fill="#F2541B" opacity="0.85"/>
      <text x="455" y="172" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#FF8254">Floor Slip Heat-Marker (κ high)</text>

      <!-- Dual Paths: /path_odom vs /path_truth -->
      <path d="M 326 174 Q 422 146 530 100 T 625 78" fill="none" stroke="#90D4F7" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="615" y="68" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="8" fill="#90D4F7">/path_odom</text>

      <path d="M 326 174 Q 436 164 522 132 T 618 108" fill="none" stroke="#A4C639" stroke-width="2.5"/>
      <text x="625" y="112" font-family="JetBrains Mono, monospace" font-size="8" fill="#A4C639">/path_truth</text>

      <!-- Robot + LiDAR rays -->
      <ellipse cx="520" cy="132" rx="68" ry="22" fill="none" stroke="#EAEBEC" stroke-width="1" stroke-dasharray="2 3"/>
      <rect x="506" y="123" width="28" height="18" rx="3" fill="#EAEBEC" stroke="#F2541B" stroke-width="1.5"/>
      <text x="538" y="144" font-family="JetBrains Mono, monospace" font-size="8" fill="#EAEBEC">base_link</text>
    </svg>
  `;
}

export function svgPart3GazeboKnobs(): string {
  return `
    <svg viewBox="0 0 740 190" role="img" aria-label="Gazebo Fortress DiffDrive SDF patch friction mu and mu2 plus ros_gz_bridge illustration">
      <rect x="1" y="1" width="738" height="188" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · PART 3 GAZEBO FORTRESS: DIFFDRIVE + PER-PATCH SDF &lt;mu&gt;/&lt;mu2&gt;</text>

      <rect x="20" y="34" width="234" height="138" rx="8" fill="#262626"/>
      <text x="137" y="55" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.8" font-weight="700" fill="#EAEBEC">Fortress SDF Checkerboard</text>
      <text x="34" y="77" font-family="JetBrains Mono, monospace" font-size="8.4" fill="#A4C639">ignition-gazebo-diff-drive-system</text>
      <text x="34" y="96" font-family="JetBrains Mono, monospace" font-size="8.4" fill="#90D4F7">• Ice tile:   &lt;mu&gt;0.12&lt;/mu&gt;</text>
      <text x="34" y="114" font-family="JetBrains Mono, monospace" font-size="8.4" fill="#F0BA72">• Sand tile:  &lt;mu&gt;0.35 &lt;mu2&gt;0.30</text>
      <text x="34" y="132" font-family="JetBrains Mono, monospace" font-size="8.4" fill="#EAEBEC">• Tile/Carpet: μ=0.45 / μ=0.72</text>
      <text x="34" y="150" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#FF8254">• Step &lt;max_step_size&gt;=0.002s</text>

      <rect x="278" y="64" width="184" height="76" rx="8" fill="#F6DFD6" stroke="#C93B08" stroke-width="1.5"/>
      <text x="370" y="89" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#262626">ros_gz_bridge</text>
      <text x="370" y="107" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.4" fill="#C93B08">/cmd_vel /odom /imu/data</text>
      <text x="370" y="123" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#5A5D62">/scan + /odom_truth</text>

      <rect x="486" y="34" width="234" height="138" rx="8" fill="#EAEBEC" stroke="#262626" stroke-width="1.4"/>
      <text x="603" y="55" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.8" font-weight="700" fill="#262626">Same 3×3 m Path Drift Lab</text>
      <text x="500" y="79" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#4D6310">Carpet (0.72):  0.11 m drift</text>
      <text x="500" y="99" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#262626">Tile   (0.45):  0.34 m drift</text>
      <text x="500" y="119" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#C93B08">Sand   (0.35):  0.62 m drift</text>
      <text x="500" y="139" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#C93B08">Ice    (0.12):  1.48 m+ skid</text>

      <line x1="254" y1="102" x2="278" y2="102" stroke="#262626" stroke-width="1.8"/>
      <line x1="462" y1="102" x2="486" y2="102" stroke="#262626" stroke-width="1.8"/>
    </svg>
  `;
}

export function svgPart4MujocoArch(): string {
  return `
    <svg viewBox="0 0 740 190" role="img" aria-label="Part 4 MuJoCo condim=6 contact architecture and Gazebo vs MuJoCo drift comparison bars">
      <rect x="1" y="1" width="738" height="188" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · PART 4 MUJOCO CONTACT (condim=6) VS GAZEBO FORTRESS DRIFT COMPARISON</text>

      <!-- Left: MJCF Wheel Contact -->
      <rect x="18" y="34" width="228" height="140" rx="8" fill="#262626" stroke="#F2541B" stroke-width="1.6"/>
      <text x="132" y="56" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#EAEBEC">MJCF Wheel Contact</text>
      <text x="32" y="78" font-family="JetBrains Mono, monospace" font-size="8.6" fill="#FF8254">condim="6" (full 3D contact):</text>
      <text x="32" y="96" font-family="JetBrains Mono, monospace" font-size="8.4" fill="#EAEBEC">1. sliding  μ_slide (grip)</text>
      <text x="32" y="114" font-family="JetBrains Mono, monospace" font-size="8.4" fill="#EAEBEC">2. torsional μ_spin (scrub)</text>
      <text x="32" y="132" font-family="JetBrains Mono, monospace" font-size="8.4" fill="#EAEBEC">3. rolling   μ_roll (drag)</text>
      <text x="32" y="156" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#A4C639">Elliptic cone · 500×–2000× FPS</text>

      <!-- Right: Drift Comparison Bars -->
      <rect x="262" y="34" width="460" height="140" rx="8" fill="#EAEBEC" stroke="#262626" stroke-width="1.3"/>
      <text x="278" y="55" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">Same Controller 3×3 m Path Drift: Gazebo vs MuJoCo</text>

      <!-- Sand -->
      <text x="278" y="80" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#262626">Sand (μ=0.35)</text>
      <rect x="380" y="69" width="124" height="10" rx="2" fill="#5A5D62"/>
      <text x="510" y="78" font-family="JetBrains Mono, monospace" font-size="8" fill="#262626">Gazebo: 0.62 m</text>
      <rect x="380" y="82" width="116" height="10" rx="2" fill="#F2541B"/>
      <text x="502" y="91" font-family="JetBrains Mono, monospace" font-size="8" fill="#C93B08">MuJoCo: 0.58 m</text>

      <!-- Ice -->
      <text x="278" y="114" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#262626">Ice (μ=0.12)</text>
      <rect x="380" y="103" width="248" height="10" rx="2" fill="#5A5D62"/>
      <text x="634" y="112" font-family="JetBrains Mono, monospace" font-size="8" fill="#262626">1.48 m</text>
      <rect x="380" y="116" width="234" height="10" rx="2" fill="#F2541B"/>
      <text x="620" y="125" font-family="JetBrains Mono, monospace" font-size="8" fill="#C93B08">1.39 m</text>

      <text x="278" y="156" font-family="Inter Tight, sans-serif" font-size="9.2" fill="#5A5D62">MuJoCo elliptic cone models smooth diagonal skid-steer scrub &amp; feeds Part 6–7 fast.</text>
    </svg>
  `;
}

export function svgPart5EkfBaseline(): string {
  return `
    <svg viewBox="0 0 740 175" role="img" aria-label="Part 5 Classical Baseline illustration: robot_localization EKF fusing /odom and /imu/data with traction-aware limiter and Weighted A* FSM">
      <rect x="1" y="1" width="738" height="173" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · PART 5 CLASSICAL BASELINE: robot_localization EKF + TRACTION LIMITER + A* FSM</text>

      <rect x="18" y="38" width="165" height="52" rx="7" fill="#EAEBEC" stroke="#262626"/>
      <text x="100.5" y="59" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.8" font-weight="700" fill="#262626">odometry0: /odom</text>
      <text x="100.5" y="76" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#C93B08">Wheel R↑ when κ &gt; 0.2</text>

      <rect x="18" y="102" width="165" height="52" rx="7" fill="#EAEBEC" stroke="#262626"/>
      <text x="100.5" y="123" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.8" font-weight="700" fill="#262626">imu0: /imu/data</text>
      <text x="100.5" y="140" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#4D6310">Trusts yaw, gyro &amp; a_x</text>

      <rect x="220" y="44" width="236" height="104" rx="8" fill="#262626" stroke="#F2541B" stroke-width="1.5"/>
      <text x="338" y="67" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.6" font-weight="700" fill="#EAEBEC">robot_localization (ekf_node)</text>
      <text x="338" y="86" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.6" fill="#FF8254">ekf_filter_node · two_d_mode: true</text>
      <text x="338" y="106" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="9.2" fill="#EAEBEC">Downweights slipping wheel ticks</text>
      <text x="338" y="126" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.8" fill="#A4C639">Lap target: &lt; 0.30 m vs truth</text>

      <rect x="492" y="44" width="230" height="104" rx="8" fill="#EDF3DB" stroke="#4D6310" stroke-width="1.4"/>
      <text x="607" y="67" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">Weighted A* + Traction Cap</text>
      <text x="607" y="88" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.6" fill="#4D6310">|a_cmd| ≤ 0.85 · μ_est · g</text>
      <text x="607" y="108" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="9.2" fill="#262626">Detours ice/sand, docks gently</text>
      <text x="607" y="128" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.4" fill="#262626">Logs path error &amp; max κ</text>

      <line x1="183" y1="64" x2="220" y2="82" stroke="#262626" stroke-width="1.5"/>
      <line x1="183" y1="128" x2="220" y2="108" stroke="#262626" stroke-width="1.5"/>
      <line x1="456" y1="96" x2="492" y2="96" stroke="#262626" stroke-width="1.8"/>
    </svg>
  `;
}

export function svgPart6SlipNnPipeline(): string {
  return `
    <svg viewBox="0 0 740 205" role="img" aria-label="Part 6 GRU or 1D-CNN slip and terrain classifier pipeline with terrain-split confusion matrix">
      <rect x="1" y="1" width="738" height="203" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · PART 6 GRU / 1D-CNN SLIP &amp; TERRAIN CLASSIFIER + TERRAIN-SPLIT CONFUSION MATRIX</text>

      <!-- Left: Sliding Window + GRU/1D-CNN -->
      <rect x="16" y="34" width="152" height="122" rx="8" fill="#EAEBEC" stroke="#262626"/>
      <text x="92" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">20-Step Window</text>
      <text x="26" y="76" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#5A5D62">• wheel_vel (L, R)</text>
      <text x="26" y="94" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#5A5D62">• cmd_vel (v, ω)</text>
      <text x="26" y="112" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#5A5D62">• IMU accel_xy, gyro_z</text>
      <text x="26" y="130" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#5A5D62">• motor current proxy</text>
      <text x="26" y="146" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#C93B08">Split by TERRAIN!</text>

      <rect x="184" y="42" width="136" height="106" rx="8" fill="#262626" stroke="#F2541B" stroke-width="1.5"/>
      <text x="252" y="66" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#EAEBEC">GRU / 1D-CNN</text>
      <text x="252" y="86" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#FF8254">Conv1d(8→32) or</text>
      <text x="252" y="100" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#FF8254">GRU(8→64) + Head</text>
      <text x="252" y="124" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#A4C639">1. Slip? (Yes / No)</text>
      <text x="252" y="138" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#A4C639">2. μ class (4 tiles)</text>

      <!-- Right: 4x4 Confusion Matrix Preview -->
      <rect x="338" y="34" width="384" height="152" rx="8" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="352" y="54" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#EAEBEC">Held-Out Terrain Confusion Matrix (Target ≥ 90% Acc)</text>

      <g font-family="JetBrains Mono, monospace" font-size="7.8" text-anchor="middle">
        <text x="458" y="72" fill="#9EA3A8">Ice</text>
        <text x="518" y="72" fill="#9EA3A8">Sand</text>
        <text x="578" y="72" fill="#9EA3A8">Tile</text>
        <text x="638" y="72" fill="#9EA3A8">Carpet</text>

        <text x="396" y="92" text-anchor="end" fill="#9EA3A8">True Ice</text>
        <rect x="432" y="79" width="52" height="18" rx="2" fill="#4D6310"/><text x="458" y="92" fill="#EAEBEC">94%</text>
        <rect x="492" y="79" width="52" height="18" rx="2" fill="#2A2E33"/><text x="518" y="92" fill="#9EA3A8">4%</text>
        <rect x="552" y="79" width="52" height="18" rx="2" fill="#2A2E33"/><text x="578" y="92" fill="#9EA3A8">2%</text>
        <rect x="612" y="79" width="52" height="18" rx="2" fill="#2A2E33"/><text x="638" y="92" fill="#9EA3A8">0%</text>

        <text x="396" y="114" text-anchor="end" fill="#9EA3A8">True Sand</text>
        <rect x="432" y="101" width="52" height="18" rx="2" fill="#2A2E33"/><text x="458" y="114" fill="#9EA3A8">3%</text>
        <rect x="492" y="101" width="52" height="18" rx="2" fill="#4D6310"/><text x="518" y="114" fill="#EAEBEC">91%</text>
        <rect x="552" y="101" width="52" height="18" rx="2" fill="#2A2E33"/><text x="578" y="114" fill="#9EA3A8">5%</text>
        <rect x="612" y="101" width="52" height="18" rx="2" fill="#2A2E33"/><text x="638" y="114" fill="#9EA3A8">1%</text>

        <text x="396" y="136" text-anchor="end" fill="#9EA3A8">True Tile</text>
        <rect x="432" y="123" width="52" height="18" rx="2" fill="#2A2E33"/><text x="458" y="136" fill="#9EA3A8">1%</text>
        <rect x="492" y="123" width="52" height="18" rx="2" fill="#2A2E33"/><text x="518" y="136" fill="#9EA3A8">5%</text>
        <rect x="552" y="123" width="52" height="18" rx="2" fill="#4D6310"/><text x="578" y="136" fill="#EAEBEC">90%</text>
        <rect x="612" y="123" width="52" height="18" rx="2" fill="#2A2E33"/><text x="638" y="136" fill="#9EA3A8">4%</text>

        <text x="396" y="158" text-anchor="end" fill="#9EA3A8">True Carpet</text>
        <rect x="432" y="145" width="52" height="18" rx="2" fill="#2A2E33"/><text x="458" y="158" fill="#9EA3A8">0%</text>
        <rect x="492" y="145" width="52" height="18" rx="2" fill="#2A2E33"/><text x="518" y="158" fill="#9EA3A8">1%</text>
        <rect x="552" y="145" width="52" height="18" rx="2" fill="#2A2E33"/><text x="578" y="158" fill="#9EA3A8">3%</text>
        <rect x="612" y="145" width="52" height="18" rx="2" fill="#4D6310"/><text x="638" y="158" fill="#EAEBEC">96%</text>
      </g>
      <text x="530" y="177" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.3" fill="#FF8254">Never random-split frames! Leakage fakes 99% val then fails new floors.</text>

      <line x1="168" y1="95" x2="184" y2="95" stroke="#262626" stroke-width="1.6"/>
      <line x1="320" y1="95" x2="338" y2="95" stroke="#262626" stroke-width="1.6"/>
    </svg>
  `;
}

export function svgPart7RlLoopAndCurves(): string {
  return `
    <svg viewBox="0 0 740 235" role="img" aria-label="Part 7 Gripmaster RL agent-action-world-reward loop using Part 6 slip estimate and TensorBoard learning curves">
      <rect x="1" y="1" width="738" height="233" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · PART 7 "GRIPMASTER" RL LOOP (WITH SLIP ESTIMATE) + TENSORBOARD CURVES</text>

      <rect x="18" y="34" width="338" height="186" rx="8" fill="#EAEBEC" stroke="#C8CACD"/>
      <text x="32" y="54" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">Gripmaster (SB3 PPO / SAC)</text>

      <rect x="116" y="66" width="142" height="36" rx="7" fill="#262626" stroke="#F2541B" stroke-width="1.5"/>
      <text x="187" y="88" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.2" font-weight="700" fill="#EAEBEC">Gripmaster Policy</text>

      <rect x="116" y="164" width="142" height="42" rx="7" fill="#262626"/>
      <text x="187" y="182" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#EAEBEC">Checkerboard + DR</text>
      <text x="187" y="197" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#9EA3A8">Single μ → Random → Slopes</text>

      <path d="M 258 84 L 316 84 L 316 186 L 262 186" fill="none" stroke="#C93B08" stroke-width="1.8"/>
      <text x="308" y="130" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="8.4" font-weight="700" fill="#C93B08">action (L, R)</text>
      <text x="308" y="143" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#5A5D62">-energy -jerk</text>

      <path d="M 116 186 L 44 186 L 44 84 L 112 84" fill="none" stroke="#4D6310" stroke-width="1.8"/>
      <text x="50" y="122" font-family="JetBrains Mono, monospace" font-size="8.2" font-weight="700" fill="#4D6310">obs[32]</text>
      <text x="50" y="136" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#4D6310">+ κ_hat, μ_hat</text>
      <text x="50" y="150" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#C93B08">+ reward</text>

      <!-- Right: Expected TensorBoard Curves -->
      <rect x="372" y="34" width="350" height="186" rx="8" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="386" y="54" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#EAEBEC">Expected Curriculum Curves (Stages 1→3)</text>

      <line x1="406" y1="186" x2="704" y2="186" stroke="#5A5D62" stroke-width="1.2"/>
      <line x1="406" y1="70" x2="406" y2="186" stroke="#5A5D62" stroke-width="1.2"/>
      <text x="555" y="203" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.4" fill="#9EA3A8">Timesteps: Single μ → Patch DR → Slopes+Noise</text>

      <line x1="406" y1="126" x2="704" y2="126" stroke="#9EA3A8" stroke-width="1.2" stroke-dasharray="4 3"/>
      <text x="700" y="121" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="8" fill="#9EA3A8">Part 5 EKF Baseline</text>

      <path d="M 406 176 Q 470 166 515 138 T 610 100 T 702 84" fill="none" stroke="#A4C639" stroke-width="2.2"/>
      <text x="698" y="79" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#A4C639">Gripmaster ep_rew_mean</text>

      <path d="M 406 96 Q 480 112 545 144 T 702 170" fill="none" stroke="#FF8254" stroke-width="1.8"/>
      <text x="698" y="165" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#FF8254">mean slip κ ↓ (beats Part 5)</text>
    </svg>
  `;
}

export function svgPart8PlotJugglerAndGui(): string {
  return `
    <svg viewBox="0 0 740 240" role="img" aria-label="Part 8 illustration of PlotJuggler traces and custom PySide6 Slip Hunter dashboard with arena map, slip gauge, mu gauge, error plot, and Inject Ice Patch button">
      <rect x="1" y="1" width="738" height="238" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · PART 8 PLOTJUGGLER + CUSTOM PYSIDE6 DASHBOARD ("INJECT ICE PATCH")</text>

      <!-- Left: PlotJuggler Mock -->
      <rect x="16" y="34" width="320" height="190" rx="8" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="28" y="54" font-family="Sora, sans-serif" font-size="10.2" font-weight="700" fill="#EAEBEC">PlotJuggler (ros-humble-plotjuggler-ros)</text>
      <rect x="28" y="64" width="296" height="68" rx="4" fill="#25282C" stroke="#3A3D42"/>
      <path d="M 36 116 L 92 80 L 185 80 L 235 106 L 314 84" fill="none" stroke="#A4C639" stroke-width="1.8"/>
      <path d="M 36 118 L 106 94 L 185 98 L 235 114 L 314 88" fill="none" stroke="#F2541B" stroke-width="1.8"/>
      <text x="36" y="76" font-family="JetBrains Mono, monospace" font-size="8" fill="#A4C639">/odom vx vs /odom_truth vx</text>

      <rect x="28" y="140" width="296" height="72" rx="4" fill="#25282C" stroke="#3A3D42"/>
      <line x1="36" y1="176" x2="314" y2="176" stroke="#9EA3A8" stroke-dasharray="3 3"/>
      <path d="M 36 198 L 125 196 L 155 156 L 212 158 L 240 196 L 314 194" fill="none" stroke="#FF8254" stroke-width="2"/>
      <text x="36" y="153" font-family="JetBrains Mono, monospace" font-size="8" fill="#FF8254">/slip_estimate spike + /mu_estimate drop</text>

      <!-- Right: Custom PySide6 Dashboard -->
      <rect x="350" y="34" width="374" height="190" rx="8" fill="#EAEBEC" stroke="#262626" stroke-width="1.5"/>
      <rect x="350" y="34" width="374" height="26" rx="8" fill="#262626"/>
      <text x="364" y="51" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#EAEBEC">Slip Hunter Dashboard · MuJoCo</text>
      <rect x="646" y="39" width="66" height="16" rx="4" fill="#F2541B"/>
      <text x="679" y="50" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" font-weight="700" fill="#262626">E-STOP</text>

      <!-- Controls strip incl. Inject Ice Patch button -->
      <rect x="362" y="67" width="124" height="22" rx="4" fill="#D5E3EB" stroke="#3B6E8C" stroke-width="1.3"/>
      <text x="424" y="81" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" font-weight="700" fill="#1F465E">❄ Inject Ice Patch</text>
      <rect x="494" y="67" width="110" height="22" rx="4" fill="#DFE1E4" stroke="#9EA3A8"/>
      <text x="549" y="81" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#262626">Gripmaster ▾</text>
      <rect x="612" y="67" width="100" height="22" rx="4" fill="#EDF3DB" stroke="#4D6310"/>
      <text x="662" y="81" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#4D6310">50.0 Hz OK</text>

      <!-- Checkerboard Arena Map -->
      <rect x="362" y="96" width="174" height="118" rx="5" fill="#1B1D20"/>
      <rect x="410" y="128" width="52" height="36" rx="2" fill="#2A4252" stroke="#90D4F7" stroke-dasharray="3 2"/>
      <path d="M 378 196 Q 430 184 468 150 T 520 118" fill="none" stroke="#A4C639" stroke-width="2"/>
      <text x="372" y="110" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#9EA3A8">Arena Map + Injected Ice</text>

      <!-- Live Slip Gauge, Mu Gauge & Odom-vs-Truth Error Plot -->
      <rect x="544" y="96" width="168" height="118" rx="5" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="554" y="112" font-family="JetBrains Mono, monospace" font-size="8.2" font-weight="700" fill="#C93B08">Slip Gauge κ: 0.24</text>
      <rect x="554" y="117" width="146" height="7" rx="3" fill="#C8CACD"/>
      <rect x="554" y="117" width="64" height="7" rx="3" fill="#F2541B"/>

      <text x="554" y="138" font-family="JetBrains Mono, monospace" font-size="8.2" font-weight="700" fill="#4D6310">Grip Gauge μ: 0.34</text>
      <rect x="554" y="143" width="146" height="7" rx="3" fill="#C8CACD"/>
      <rect x="554" y="143" width="52" height="7" rx="3" fill="#4D6310"/>

      <text x="554" y="166" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#262626">Odom vs Truth Err (m):</text>
      <rect x="554" y="172" width="146" height="34" rx="3" fill="#1B1D20"/>
      <path d="M 560 198 L 598 194 L 632 182 L 668 188 L 694 186" fill="none" stroke="#90D4F7" stroke-width="1.6"/>
      <text x="562" y="182" font-family="JetBrains Mono, monospace" font-size="7" fill="#A4C639">EKF err: 0.14 m</text>
    </svg>
  `;
}

export function svgPart9HardwareWiring(): string {
  return `
    <svg viewBox="0 0 740 235" role="img" aria-label="Part 9 safe hardware wiring illustration for ESP32-S3, motors/encoders, IMU, optional optical flow over VSPI, Raspberry Pi, and dry test surfaces">
      <rect x="1" y="1" width="738" height="233" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · PART 9 PROTOTYPE WIRING: ESP32 + OPTIONAL OPTICAL FLOW + DRY TEST PROTOCOL</text>

      <!-- Battery + Fuse + E-Stop -->
      <rect x="16" y="36" width="136" height="62" rx="7" fill="#262626" stroke="#F2541B" stroke-width="1.5"/>
      <text x="84" y="56" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.2" font-weight="700" fill="#EAEBEC">3S LiPo (11.1–12.6V)</text>
      <text x="84" y="73" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#FF8254">15 A Fuse → Latching</text>
      <text x="84" y="86" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#FF8254">Hardware E-Stop</text>

      <!-- ADC Divider -->
      <rect x="16" y="110" width="136" height="62" rx="7" fill="#F6DFD6" stroke="#C93B08" stroke-width="1.3"/>
      <text x="84" y="129" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.6" font-weight="700" fill="#262626">ADC Voltage Divider</text>
      <text x="84" y="145" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#C93B08">33kΩ top + 10kΩ bot</text>
      <text x="84" y="160" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#262626">12.6 V → 2.93 V (&lt;3.3 V)</text>

      <!-- Motors + Optional Optical Flow -->
      <rect x="182" y="36" width="174" height="68" rx="7" fill="#EAEBEC" stroke="#262626" stroke-width="1.4"/>
      <text x="269" y="55" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.2" font-weight="700" fill="#262626">H-Bridge + DC Motors</text>
      <text x="269" y="72" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#5A5D62">2×/4× Geared 12V Motors</text>
      <text x="269" y="89" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#4D6310">Quadrature Encoders (3.3V)</text>

      <rect x="182" y="114" width="174" height="58" rx="7" fill="#D5E3EB" stroke="#3B6E8C" stroke-width="1.3"/>
      <text x="269" y="133" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.6" font-weight="700" fill="#1F465E">Optional Optical Flow</text>
      <text x="269" y="149" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#1F465E">PAA5100JE (15–35mm) / PMW3901</text>
      <text x="269" y="163" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#262626">VSPI ground-truth speed check</text>

      <!-- ESP32-S3 micro-ROS -->
      <rect x="386" y="36" width="170" height="136" rx="8" fill="#262626" stroke="#A4C639" stroke-width="1.5"/>
      <text x="471" y="57" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.8" font-weight="700" fill="#EAEBEC">ESP32-S3 (3.3 V)</text>
      <text x="471" y="74" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#A4C639">micro-ROS ESP-IDF 22.x</text>
      <text x="471" y="93" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#E6E8EB">• PCNT /wheel_ticks</text>
      <text x="471" y="110" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#E6E8EB">• I²C /imu/data</text>
      <text x="471" y="127" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#90D4F7">• VSPI Optical Flow</text>
      <text x="471" y="144" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#FF8254">• 200 ms Watchdog</text>

      <!-- Laptop / Pi ROS 2 Humble -->
      <rect x="586" y="36" width="138" height="136" rx="8" fill="#EDF3DB" stroke="#4D6310" stroke-width="1.4"/>
      <text x="655" y="57" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.2" font-weight="700" fill="#262626">Laptop / Pi 4 (Tier 1–3)</text>
      <text x="655" y="76" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#4D6310">micro-ros-agent</text>
      <text x="655" y="94" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#262626">ROS 2 Humble EKF</text>
      <text x="655" y="112" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#262626">2D LiDAR /scan</text>
      <text x="655" y="130" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#262626">Test Floors ONLY:</text>
      <text x="655" y="146" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#C93B08">Tile·Carpet·Plastic</text>
      <text x="655" y="160" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#C93B08">(NO liquids!)</text>

      <!-- Common GND Bus -->
      <rect x="16" y="190" width="708" height="24" rx="5" fill="#262626"/>
      <text x="370" y="206" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" fill="#EAEBEC">COMMON STAR GROUND (GND) — Battery -, Motor Driver, ESP32, IMU, Optical Flow &amp; ADC Divider</text>

      <line x1="152" y1="62" x2="182" y2="62" stroke="#C93B08" stroke-width="2"/>
      <path d="M 84 172 L 84 181 L 371 181 L 371 157 L 386 157" fill="none" stroke="#C93B08" stroke-width="1.3" stroke-dasharray="3 2"/>
      <line x1="356" y1="70" x2="386" y2="70" stroke="#262626" stroke-width="1.6"/>
      <line x1="356" y1="138" x2="386" y2="138" stroke="#3B6E8C" stroke-width="1.6"/>
      <line x1="556" y1="88" x2="586" y2="88" stroke="#4D6310" stroke-width="1.8"/>
    </svg>
  `;
}

export function svgSlipReportChart(): string {
  return `
    <svg viewBox="0 0 740 220" role="img" aria-label="Portfolio Slip Report comparison chart showing odometry error per terrain for Baseline vs EKF vs Gripmaster RL alongside Sim-vs-Real gap">
      <rect x="1" y="1" width="738" height="218" rx="10" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#9EA3A8">ILLUSTRATION · ONE-PAGE PORTFOLIO "SLIP REPORT": ODOMETRY ERROR PER TERRAIN (BASELINE VS EKF VS RL)</text>

      <!-- Legend -->
      <rect x="26" y="32" width="12" height="10" rx="2" fill="#9EA3A8"/>
      <text x="44" y="41" font-family="JetBrains Mono, monospace" font-size="8.4" fill="#EAEBEC">Baseline Raw Odom</text>
      <rect x="176" y="32" width="12" height="10" rx="2" fill="#90D4F7"/>
      <text x="194" y="41" font-family="JetBrains Mono, monospace" font-size="8.4" fill="#90D4F7">EKF (robot_localization)</text>
      <rect x="358" y="32" width="12" height="10" rx="2" fill="#A4C639"/>
      <text x="376" y="41" font-family="JetBrains Mono, monospace" font-size="8.4" fill="#A4C639">Gripmaster RL (PPO + NN μ)</text>
      <line x1="560" y1="37" x2="585" y2="37" stroke="#F2541B" stroke-width="1.5" stroke-dasharray="4 3"/>
      <text x="592" y="41" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#FF8254">0.30 m EKF Gate</text>

      <!-- Chart Axes -->
      <line x1="58" y1="176" x2="480" y2="176" stroke="#5A5D62" stroke-width="1.3"/>
      <line x1="58" y1="60" x2="58" y2="176" stroke="#5A5D62" stroke-width="1.3"/>
      <!-- 0.30 m Gate Line -->
      <line x1="58" y1="154" x2="480" y2="154" stroke="#F2541B" stroke-width="1.2" stroke-dasharray="4 3"/>
      <text x="52" y="157" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#FF8254">0.30m</text>
      <text x="52" y="72" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#9EA3A8">1.6m</text>

      <!-- Carpet -->
      <rect x="82" y="166" width="18" height="10" fill="#9EA3A8"/>
      <rect x="103" y="170" width="18" height="6" fill="#90D4F7"/>
      <rect x="124" y="172" width="18" height="4" fill="#A4C639"/>
      <text x="112" y="192" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#EAEBEC">Carpet (0.72)</text>

      <!-- Polished Tile -->
      <rect x="186" y="142" width="18" height="34" fill="#9EA3A8"/>
      <rect x="207" y="164" width="18" height="12" fill="#90D4F7"/>
      <rect x="228" y="168" width="18" height="8" fill="#A4C639"/>
      <text x="216" y="192" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#EAEBEC">Tile (0.45)</text>

      <!-- Loose Sand -->
      <rect x="290" y="118" width="18" height="58" fill="#9EA3A8"/>
      <rect x="311" y="160" width="18" height="16" fill="#90D4F7"/>
      <rect x="332" y="166" width="18" height="10" fill="#A4C639"/>
      <text x="320" y="192" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#F0BA72">Sand (0.35)</text>

      <!-- Ice Patch -->
      <rect x="394" y="64" width="18" height="112" fill="#9EA3A8"/>
      <rect x="415" y="156" width="18" height="20" fill="#90D4F7"/>
      <rect x="436" y="165" width="18" height="11" fill="#A4C639"/>
      <text x="424" y="192" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#90D4F7">Ice (0.12)</text>

      <!-- Right: Sim-vs-Real Calibration Box -->
      <rect x="500" y="56" width="222" height="146" rx="7" fill="#25282C" stroke="#3A3D42"/>
      <text x="514" y="76" font-family="Sora, sans-serif" font-size="10.2" font-weight="700" fill="#EAEBEC">Part 9 Sim-vs-Real Check</text>
      <text x="514" y="96" font-family="JetBrains Mono, monospace" font-size="8" fill="#90D4F7">Plastic sheet μ: 0.12 → 0.19</text>
      <text x="514" y="114" font-family="JetBrains Mono, monospace" font-size="8" fill="#FF8254">Control lag: +28 ms buffered</text>
      <text x="514" y="132" font-family="JetBrains Mono, monospace" font-size="8" fill="#A4C639">Gripmaster cuts mean κ -64%</text>
      <text x="514" y="154" font-family="Inter Tight, sans-serif" font-size="8.8" fill="#EAEBEC">Targets (tune for your robot):</text>
      <text x="514" y="170" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#A4C639">≥90% unseen goals · &lt;0.30 m EKF</text>
      <text x="514" y="185" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#A4C639">≥90% GRU/CNN terrain acc</text>
    </svg>
  `;
}

export function svgPart10IsaacFinale(): string {
  return `
    <svg viewBox="0 0 740 230" role="img" aria-label="Part 10 NVIDIA Isaac Sim 5.1 traction checkerboard scene, Isaac Lab 2.3 Gripmaster training on unseen mu, and MuJoCo sim-to-sim verification">
      <rect x="1" y="1" width="738" height="228" rx="10" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#9EA3A8">ILLUSTRATION · PART 10 FINALE: ISAAC SIM 5.1 CHECKERBOARD + ISAAC LAB 2.3 GRIPMASTER ↔ HUMBLE</text>

      <!-- Left: Isaac Sim + PhysicsMaterial Checkerboard -->
      <rect x="18" y="34" width="222" height="134" rx="8" fill="#25282C" stroke="#A4C639" stroke-width="1.5"/>
      <text x="129" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#A4C639">1. Isaac Sim 5.1 (Python 3.11)</text>
      <text x="30" y="74" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#EAEBEC">• UsdPhysics.MaterialAPI</text>
      <text x="30" y="91" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#90D4F7">  static/dynamic μ patches</text>
      <text x="30" y="109" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#EAEBEC">• Calibrated from Part 9 CSV</text>
      <text x="30" y="127" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#EAEBEC">• RTX 2D LiDAR + IMU</text>
      <text x="30" y="145" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#FF8254">• isaacsim.ros2.bridge → RViz2</text>

      <!-- Middle: Isaac Lab 2048 Parallel Envs -->
      <rect x="260" y="34" width="232" height="134" rx="8" fill="#25282C" stroke="#F2541B" stroke-width="1.6"/>
      <text x="376" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#FF8254">2. Isaac Lab 2.3 (2048 Envs)</text>
      <g fill="#363A40" stroke="#9EA3A8" stroke-width="0.7">
        <rect x="282" y="66" width="26" height="18"/><rect x="314" y="66" width="26" height="18"/><rect x="346" y="66" width="26" height="18"/><rect x="378" y="66" width="26" height="18"/><rect x="410" y="66" width="26" height="18"/><rect x="442" y="66" width="26" height="18"/>
        <rect x="282" y="90" width="26" height="18"/><rect x="314" y="90" width="26" height="18"/><rect x="346" y="90" width="26" height="18"/><rect x="378" y="90" width="26" height="18"/><rect x="410" y="90" width="26" height="18"/><rect x="442" y="90" width="26" height="18"/>
      </g>
      <text x="376" y="128" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#EAEBEC">Gripmaster + Friction DR [0.1,1.0]</text>
      <text x="376" y="146" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#A4C639">Tested on unseen μ=0.18, 0.55</text>

      <!-- Right: Sim-to-Sim Back in MuJoCo -->
      <rect x="512" y="34" width="210" height="134" rx="8" fill="#25282C" stroke="#9EA3A8" stroke-width="1.4"/>
      <text x="617" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#EAEBEC">3. Sim-to-Sim MuJoCo Check</text>
      <text x="524" y="76" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#E6E8EB">• Export gripmaster.onnx</text>
      <text x="524" y="94" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#E6E8EB">• Replay inside Part 4</text>
      <text x="524" y="112" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#FF8254">  MuJoCo (zero retraining)</text>
      <text x="524" y="130" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#A4C639">• Unseen course ≥90% target</text>
      <text x="524" y="148" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#9EA3A8">• Generates Slip Report</text>

      <rect x="18" y="182" width="704" height="32" rx="6" fill="#2C2F33" stroke="#F2541B"/>
      <text x="370" y="202" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.0" fill="#FF8254">ISOLATION RULE: Keep ROS 2 Humble (Python 3.10) &amp; Isaac Sim 5.1 (Python 3.11; 6.x=3.12) in separate shells · ≥32 GB RAM · ≥16 GB RTX</text>

      <line x1="240" y1="100" x2="260" y2="100" stroke="#A4C639" stroke-width="1.8"/>
      <line x1="492" y1="100" x2="512" y2="100" stroke="#F2541B" stroke-width="1.8"/>
    </svg>
  `;
}
