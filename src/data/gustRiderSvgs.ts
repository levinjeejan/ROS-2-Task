export function svgGustHeaderMotif(): string {
  return `
    <svg viewBox="0 0 280 185" width="235" height="155" role="img" aria-label="Minimalist line-art illustration of the Gust Rider quadcopter fighting wind drag with IMU, barometer, and camera">
      <rect x="2" y="2" width="276" height="181" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#5A5D62">ILLUSTRATION · GUST RIDER-02</text>

      <!-- Wind streamlines hitting quad -->
      <path d="M 16 58 Q 42 52 68 58" fill="none" stroke="#F2541B" stroke-width="1.6"/>
      <polygon points="68,58 61,54 62,62" fill="#F2541B"/>
      <path d="M 14 78 Q 44 72 72 78" fill="none" stroke="#F2541B" stroke-width="1.6"/>
      <polygon points="72,78 65,74 66,82" fill="#F2541B"/>
      <text x="16" y="47" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#C93B08">WIND F_drag</text>

      <!-- Tilted Quadcopter against crosswind -->
      <g transform="translate(152 92) rotate(-11)">
        <!-- Arms -->
        <line x1="-54" y1="0" x2="54" y2="0" stroke="#262626" stroke-width="3.2" stroke-linecap="round"/>
        <!-- Body + Camera + Baro -->
        <rect x="-24" y="-9" width="48" height="18" rx="4" fill="#262626"/>
        <rect x="-9" y="9" width="18" height="8" rx="2" fill="#F2541B"/>
        <circle cx="0" cy="0" r="4" fill="#A4C639"/>
        <!-- Rotors & Thrust Arrows -->
        <ellipse cx="-54" cy="-6" rx="24" ry="4" fill="none" stroke="#262626" stroke-width="1.6"/>
        <ellipse cx="54" cy="-6" rx="24" ry="4" fill="none" stroke="#262626" stroke-width="1.6"/>
        <line x1="-54" y1="-8" x2="-54" y2="-36" stroke="#A4C639" stroke-width="2.2"/>
        <polygon points="-54,-40 -58,-32 -50,-32" fill="#A4C639"/>
        <line x1="54" y1="-8" x2="54" y2="-44" stroke="#A4C639" stroke-width="2.5"/>
        <polygon points="54,-48 50,-40 58,-40" fill="#A4C639"/>
      </g>

      <!-- Gravity arrow -->
      <line x1="152" y1="110" x2="152" y2="146" stroke="#5A5D62" stroke-width="1.6" stroke-dasharray="3 2"/>
      <polygon points="152,152 148,144 156,144" fill="#5A5D62"/>
      <text x="160" y="146" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#5A5D62">m·g</text>

      <text x="140" y="171" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#4D6310">T ∝ ω² · IMU + BARO + CAM</text>
    </svg>
  `;
}

export function svgGustMindMap(): string {
  return `
    <svg viewBox="0 0 740 245" role="img" aria-label="Mind map uniting aerodynamic drag and PID physics, ROS 2 Humble, Gazebo X3, MuJoCo, Residual NN, RL Gust Pilot, Thrust Stand, and Pegasus/Isaac Lab">
      <rect x="1" y="1" width="738" height="243" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · GUST RIDER WHOLE-PROJECT MIND MAP</text>

      <!-- Center Hub -->
      <rect x="275" y="92" width="190" height="62" rx="10" fill="#262626" stroke="#F2541B" stroke-width="2"/>
      <text x="370" y="114" text-anchor="middle" font-family="Sora, sans-serif" font-size="13" font-weight="700" fill="#EAEBEC">GUST RIDER</text>
      <text x="370" y="130" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#A4C639">IMU + Baro + Cam</text>
      <text x="370" y="143" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#9EA3A8">Locked ROS 2 Contract</text>

      <!-- Branches Left -->
      <rect x="18" y="34" width="206" height="48" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="121" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">1. Aero &amp; Multi-World Sim</text>
      <text x="121" y="70" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#5A5D62">Python 6-DoF · Fortress X3 · MuJoCo</text>

      <rect x="18" y="99" width="206" height="48" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="121" y="119" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">2. Cascaded PID + Wind A*</text>
      <text x="121" y="135" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#5A5D62">4 Loops + Anti-Windup + &lt;10% Step</text>

      <rect x="18" y="164" width="206" height="48" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="121" y="184" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">3. Residual NN + RL Pilot</text>
      <text x="121" y="200" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#C93B08">Aero ΔF Net + PPO Safety Shield</text>

      <!-- Branches Right -->
      <rect x="516" y="34" width="206" height="48" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="619" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">4. Dashboard &amp; RViz2</text>
      <text x="619" y="70" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#5A5D62">Sliders · Wind Arrows · "Gust" Btn</text>

      <rect x="516" y="99" width="206" height="48" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="619" y="119" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">5. Thrust Stand &amp; Net Cage</text>
      <text x="619" y="135" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#C93B08">ESP32 + HX711 + Optional ESP-Drone</text>

      <rect x="516" y="164" width="206" height="48" rx="8" fill="#EDF3DB" stroke="#4D6310"/>
      <text x="619" y="184" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">6. Pegasus + Isaac Lab</text>
      <text x="619" y="200" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#4D6310">Wind Tunnel Report + MuJoCo Check</text>

      <!-- Connectors -->
      <line x1="224" y1="58" x2="275" y2="108" stroke="#9EA3A8" stroke-width="1.6"/>
      <line x1="224" y1="123" x2="275" y2="123" stroke="#262626" stroke-width="1.8"/>
      <line x1="224" y1="188" x2="275" y2="138" stroke="#F2541B" stroke-width="1.8"/>
      <line x1="465" y1="108" x2="516" y2="58" stroke="#9EA3A8" stroke-width="1.6"/>
      <line x1="465" y1="123" x2="516" y2="123" stroke="#262626" stroke-width="1.8"/>
      <line x1="465" y1="138" x2="516" y2="188" stroke="#4D6310" stroke-width="1.8"/>
    </svg>
  `;
}

export function svgGustWindCourseMap(): string {
  return `
    <svg viewBox="0 0 740 315" role="img" aria-label="Top-down and side-view outdoor 5-gate course map showing gate heights, wind gusts, obstacles, minimum-drag trajectory, and air-sample recovery">
      <rect x="1" y="1" width="738" height="313" rx="10" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#9EA3A8">ILLUSTRATION · 5-GATE WIND COURSE MAP (TOP-DOWN X–Y VIEW + ELEVATION SIDE-VIEW X–Z)</text>

      <!-- TOP-DOWN X-Y MAP -->
      <rect x="16" y="28" width="465" height="156" rx="7" fill="#23262A" stroke="#3A3D42"/>
      <text x="26" y="43" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#EAEBEC">TOP-DOWN VIEW (X–Y, 22×10 m)</text>

      <!-- Wind shear zones -->
      <rect x="200" y="50" width="90" height="122" rx="4" fill="#3B241E" stroke="#F2541B" stroke-dasharray="3 2"/>
      <text x="245" y="64" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#FF8254">6.0 m/s GUST</text>
      <path d="M 225 76 L 225 110 M 245 76 L 245 110 M 265 76 L 265 110" stroke="#F2541B" stroke-width="1.4"/>
      <polygon points="225,115 221,108 229,108" fill="#F2541B"/>
      <polygon points="245,115 241,108 249,108" fill="#F2541B"/>
      <polygon points="265,115 261,108 269,108" fill="#F2541B"/>

      <!-- Obstacle Pylons -->
      <circle cx="155" cy="96" r="10" fill="#5A5D62" stroke="#EAEBEC"/>
      <text x="155" y="99" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#EAEBEC">OBS</text>
      <circle cx="348" cy="118" r="10" fill="#5A5D62" stroke="#EAEBEC"/>
      <text x="348" y="121" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#EAEBEC">OBS</text>

      <!-- Min-wind cost path (green) -->
      <path d="M 46 112 C 88 112, 114 70, 185 68 C 250 66, 300 132, 340 136 C 378 140, 410 92, 434 92 C 390 156, 260 162, 180 152 L 46 118" fill="none" stroke="#A4C639" stroke-width="2.2" stroke-dasharray="5 3"/>

      <!-- Gates & Pads -->
      <rect x="34" y="102" width="22" height="22" rx="4" fill="#A4C639"/>
      <text x="45" y="116" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" font-weight="700" fill="#1B1D20">PAD</text>

      <rect x="108" y="98" width="12" height="28" rx="2" fill="#90D4F7"/>
      <text x="114" y="92" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#90D4F7">G1</text>

      <rect x="182" y="54" width="12" height="28" rx="2" fill="#90D4F7"/>
      <text x="188" y="50" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#90D4F7">G2</text>

      <rect x="294" y="122" width="12" height="28" rx="2" fill="#FF8254"/>
      <text x="300" y="162" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#FF8254">G3</text>

      <rect x="428" y="78" width="12" height="28" rx="2" fill="#90D4F7"/>
      <circle cx="452" cy="92" r="8" fill="#F2541B"/>
      <text x="452" y="95" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.8" font-weight="700" fill="#EAEBEC">AIR</text>
      <text x="434" y="72" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#90D4F7">G4+Pod</text>

      <rect x="220" y="144" width="12" height="24" rx="2" fill="#A4C639"/>
      <text x="226" y="179" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#A4C639">G5 (Return)</text>

      <!-- SIDE-VIEW X-Z PROFILE -->
      <rect x="16" y="194" width="465" height="106" rx="7" fill="#23262A" stroke="#3A3D42"/>
      <text x="26" y="209" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#EAEBEC">SIDE-VIEW HEIGHT PROFILE (X–Z, 0 m → 4.0 m ALTITUDE)</text>
      <line x1="34" y1="282" x2="466" y2="282" stroke="#5A5D62" stroke-width="1.4"/>

      <!-- Altitude Bars / Gates -->
      <line x1="114" y1="282" x2="114" y2="254" stroke="#5A5D62" stroke-width="1.5"/>
      <rect x="108" y="242" width="12" height="16" fill="none" stroke="#90D4F7" stroke-width="2"/>
      <text x="114" y="237" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#90D4F7">1.5m</text>

      <line x1="188" y1="282" x2="188" y2="226" stroke="#5A5D62" stroke-width="1.5"/>
      <rect x="182" y="214" width="12" height="16" fill="none" stroke="#90D4F7" stroke-width="2"/>
      <text x="188" y="210" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#90D4F7">3.2m</text>

      <line x1="300" y1="282" x2="300" y2="240" stroke="#5A5D62" stroke-width="1.5"/>
      <rect x="294" y="228" width="12" height="16" fill="none" stroke="#FF8254" stroke-width="2"/>
      <text x="300" y="223" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#FF8254">2.4m</text>

      <line x1="434" y1="282" x2="434" y2="262" stroke="#5A5D62" stroke-width="1.5"/>
      <rect x="428" y="250" width="12" height="16" fill="none" stroke="#90D4F7" stroke-width="2"/>
      <text x="434" y="245" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#90D4F7">1.2m</text>

      <!-- Flight arc in side view -->
      <path d="M 45 280 Q 82 252 114 250 Q 150 220 188 222 Q 245 232 300 236 Q 370 256 434 258" fill="none" stroke="#A4C639" stroke-width="2"/>

      <!-- Right Mission FSM Panel -->
      <rect x="494" y="28" width="232" height="272" rx="8" fill="#2A2D32" stroke="#45484D"/>
      <text x="510" y="49" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#EAEBEC">Mission FSM (/gate_status)</text>
      <text x="510" y="72" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#A4C639">1. TAKEOFF_HOVER (z ≥ 1.1m)</text>
      <text x="510" y="92" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#E6E8EB">2. WIND_COST_A* (avoid gusts)</text>
      <text x="510" y="112" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#90D4F7">3. FLY_GATES 1→4 (/camera)</text>
      <text x="510" y="132" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#FF8254">4. RETRIEVE_AIR_SAMPLE</text>
      <text x="510" y="152" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#E6E8EB">5. GATE 5 → RETURN_PAD</text>
      <text x="510" y="172" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#A4C639">6. LAND_COMPLETE</text>

      <line x1="510" y1="190" x2="710" y2="190" stroke="#45484D"/>
      <text x="510" y="210" font-family="Sora, sans-serif" font-size="9.8" font-weight="700" fill="#EAEBEC">Pass Targets (Tune to Rig)</text>
      <text x="510" y="230" font-family="JetBrains Mono, monospace" font-size="8.1" fill="#A4C639">• Steady Wind: ≥ 4 / 5 gates</text>
      <text x="510" y="248" font-family="JetBrains Mono, monospace" font-size="8.1" fill="#FF8254">• Gusty Wind : ≥ 3 / 5 gates</text>
      <text x="510" y="266" font-family="JetBrains Mono, monospace" font-size="8.1" fill="#90D4F7">• 1m Step Overshoot: &lt; 10%</text>
      <text x="510" y="284" font-family="JetBrains Mono, monospace" font-size="8.1" fill="#E6E8EB">• Obstacle clearance &gt; 0.85 m</text>
    </svg>
  `;
}

export function svgGustDataFlow(): string {
  return `
    <svg viewBox="0 0 740 165" role="img" aria-label="Closed-loop ROS 2 data flow between dynamics_node, state_estimator, controller/RL, SafetyShield, wind_node, gate_judge, and RViz2">
      <rect x="1" y="1" width="738" height="163" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · CLOSED-LOOP DATA FLOW (IDENTICAL SENSORS ACROSS EVERY WORLD)</text>

      <rect x="16" y="34" width="128" height="72" rx="7" fill="#262626"/>
      <text x="80" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#EAEBEC">dynamics / Rig</text>
      <text x="80" y="71" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#A4C639">/imu/data /baro</text>
      <text x="80" y="86" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#90D4F7">/camera/image_raw</text>
      <text x="80" y="99" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#9EA3A8">+ /wind_node</text>

      <rect x="164" y="34" width="132" height="72" rx="7" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="230" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">estimator + NN</text>
      <text x="230" y="72" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#4D6310">/odom (6-DoF)</text>
      <text x="230" y="88" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#C93B08">/nn_residual_force</text>

      <rect x="316" y="34" width="138" height="72" rx="7" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="385" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">PID / RL Pilot</text>
      <text x="385" y="72" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#262626">Cascaded 4-Loop</text>
      <text x="385" y="88" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#4D6310">or PPO/SAC Policy</text>

      <rect x="474" y="34" width="114" height="72" rx="7" fill="#262626" stroke="#F2541B" stroke-width="1.5"/>
      <text x="531" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#EAEBEC">SafetyShield</text>
      <text x="531" y="72" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#FF8254">/estop wins</text>
      <text x="531" y="88" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#E6E8EB">clip T &amp; ω_max</text>

      <rect x="608" y="34" width="116" height="72" rx="7" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="666" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">RViz2 + GUI</text>
      <text x="666" y="72" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#262626">Wind Arrows + Path</text>
      <text x="666" y="88" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#C93B08">/gate_status + Gust</text>

      <line x1="144" y1="70" x2="164" y2="70" stroke="#262626" stroke-width="1.8"/>
      <line x1="296" y1="70" x2="316" y2="70" stroke="#262626" stroke-width="1.8"/>
      <line x1="454" y1="70" x2="474" y2="70" stroke="#262626" stroke-width="1.8"/>
      <line x1="588" y1="70" x2="608" y2="70" stroke="#262626" stroke-width="1.8"/>

      <path d="M 531 106 L 531 134 L 80 134 L 80 106" fill="none" stroke="#F2541B" stroke-width="1.8"/>
      <polygon points="80,106 76,113 84,113" fill="#F2541B"/>
      <rect x="200" y="122" width="215" height="22" rx="4" fill="#EAEBEC" stroke="#F2541B"/>
      <text x="307" y="137" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="600" fill="#C93B08">/motor_cmd &amp; /cmd_attitude</text>
    </svg>
  `;
}

export function svgGustStaircase(): string {
  const steps = [
    { label: 'P0', sub: 'Drag/PID', h: 34, dark: false },
    { label: 'P1', sub: '6-DoF Py', h: 44, dark: false },
    { label: 'P2', sub: 'ROS 2', h: 54, dark: false },
    { label: 'P3', sub: 'Fortress', h: 64, dark: false },
    { label: 'P4', sub: 'MuJoCo', h: 74, dark: false },
    { label: 'P5', sub: 'Casc.PID', h: 84, dark: true },
    { label: 'P6', sub: 'Aero NN', h: 94, dark: true },
    { label: 'P7', sub: 'RL Pilot', h: 104, dark: true },
    { label: 'P8', sub: 'Gust GUI', h: 114, dark: false },
    { label: 'P9', sub: 'Stand/Net', h: 124, dark: false },
    { label: 'P10', sub: 'Pegasus', h: 136, dark: true, orange: true },
  ];
  const base = 174;
  const cols = steps
    .map((s, idx) => {
      const x = 18 + idx * 64;
      const y = base - s.h;
      const fill = s.orange ? '#F2541B' : s.dark ? '#262626' : '#EAEBEC';
      const stroke = s.orange ? '#C93B08' : s.dark ? '#262626' : '#9EA3A8';
      const textFill = s.orange || s.dark ? '#EAEBEC' : '#262626';
      return `
        <rect x="${x}" y="${y}" width="56" height="${s.h}" rx="5" fill="${fill}" stroke="${stroke}"/>
        <text x="${x + 28}" y="${y + 13}" text-anchor="middle" font-family="Sora, sans-serif" font-size="8.6" font-weight="700" fill="${textFill}">${s.label}</text>
        <text x="${x + 28}" y="${base - 6}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.9" fill="${textFill}">${s.sub}</text>
      `;
    })
    .join('');
  return `
    <svg viewBox="0 0 740 190" role="img" aria-label="Parts 0 to 10 difficulty staircase ending at Pegasus Simulator and Isaac Lab">
      <rect x="1" y="1" width="738" height="188" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · PARTS 0–10 GUST RIDER PROGRESSION STAIRCASE</text>
      ${cols}
    </svg>
  `;
}

export function svgPart0QuadForcesAndDrag(): string {
  return `
    <svg viewBox="0 0 740 232" role="img" aria-label="Quadcopter free-body force diagram, quadratic vs linear drag curve, and asymmetric motor lag curve">
      <rect x="1" y="1" width="738" height="230" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · PART 0 AERODYNAMICS: QUAD FORCE DIAGRAM, DRAG CURVE &amp; MOTOR LAG</text>

      <!-- Left: Force Diagram of Quadcopter -->
      <rect x="16" y="32" width="224" height="184" rx="8" fill="#EAEBEC" stroke="#C8CACD"/>
      <text x="128" y="49" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#262626">1. Quadcopter Free-Body Forces</text>

      <!-- Quad frame tilted slightly to fight wind -->
      <g transform="translate(128 118) rotate(-14)">
        <line x1="-52" y1="0" x2="52" y2="0" stroke="#262626" stroke-width="3"/>
        <rect x="-20" y="-7" width="40" height="14" rx="3" fill="#262626"/>
        <line x1="-52" y1="0" x2="-52" y2="-40" stroke="#4D6310" stroke-width="2"/>
        <polygon points="-52,-44 -56,-36 -48,-36" fill="#4D6310"/>
        <line x1="52" y1="0" x2="52" y2="-48" stroke="#4D6310" stroke-width="2.2"/>
        <polygon points="52,-52 48,-44 56,-44" fill="#4D6310"/>
        <text x="-52" y="-48" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#4D6310">T_L=kω²</text>
        <text x="52" y="-56" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#4D6310">T_R=kω²</text>
      </g>
      <!-- Wind & Drag Force -->
      <line x1="28" y1="118" x2="72" y2="118" stroke="#F2541B" stroke-width="2"/>
      <polygon points="78,118 70,114 70,122" fill="#F2541B"/>
      <text x="26" y="108" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#C93B08">F_drag</text>
      <!-- Gravity -->
      <line x1="128" y1="128" x2="128" y2="174" stroke="#5A5D62" stroke-width="2"/>
      <polygon points="128,180 124,172 132,172" fill="#5A5D62"/>
      <text x="136" y="168" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#262626">m·g</text>
      <text x="128" y="204" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#5A5D62">Hover: 4·k_T·ω² = m·g</text>

      <!-- Middle: Quadratic vs Linear Drag Curve -->
      <rect x="254" y="32" width="234" height="184" rx="8" fill="#EAEBEC" stroke="#C8CACD"/>
      <text x="371" y="49" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#262626">2. Air Drag Curve (|v_rel|)</text>
      <line x1="282" y1="176" x2="466" y2="176" stroke="#5A5D62" stroke-width="1.2"/>
      <line x1="282" y1="64" x2="282" y2="176" stroke="#5A5D62" stroke-width="1.2"/>
      <!-- Linear rotor drag -->
      <line x1="282" y1="176" x2="462" y2="126" stroke="#3B6E8C" stroke-width="1.8" stroke-dasharray="4 3"/>
      <text x="415" y="121" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#1F465E">Linear Rotor</text>
      <!-- Quadratic drag -->
      <path d="M 282 176 Q 368 168 462 72" fill="none" stroke="#F2541B" stroke-width="2.4"/>
      <text x="364" y="88" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#C93B08">Quadratic ½ρCdAv²</text>
      <text x="374" y="191" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#262626">Relative Airspeed |v - w| (m/s)</text>
      <text x="374" y="205" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#5A5D62">2× faster wind = 4× drag force!</text>

      <!-- Right: Motor Lag & Battery Sag -->
      <rect x="502" y="32" width="222" height="184" rx="8" fill="#EAEBEC" stroke="#C8CACD"/>
      <text x="613" y="49" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#262626">3. Motor Lag &amp; Battery Sag</text>
      <line x1="526" y1="176" x2="704" y2="176" stroke="#5A5D62" stroke-width="1.2"/>
      <line x1="526" y1="64" x2="526" y2="176" stroke="#5A5D62" stroke-width="1.2"/>
      <!-- Ideal Step -->
      <polyline points="526,162 558,162 558,82 642,82 642,162 700,162" fill="none" stroke="#9EA3A8" stroke-width="1.5" stroke-dasharray="3 2"/>
      <!-- Actual Lagged RPM -->
      <path d="M 526 162 L 558 162 Q 568 92 612 84 L 642 84 Q 656 146 700 158" fill="none" stroke="#4D6310" stroke-width="2.2"/>
      <text x="585" y="75" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#4D6310">τ_up &lt; τ_down</text>
      <text x="613" y="191" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#C93B08">V_bat sag cuts max ω &amp; thrust</text>
      <text x="613" y="205" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#5A5D62">PID I-windup rises while lagged</text>
    </svg>
  `;
}

export function svgPart1PythonQuadSim(): string {
  return `
    <svg viewBox="0 0 740 198" role="img" aria-label="Part 1 pure-Python 6-DoF quadrotor simulator live plot of position, attitude, and 4 motor speeds under wind gusts">
      <rect x="1" y="1" width="738" height="196" rx="10" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#9EA3A8">ILLUSTRATION · PART 1 PURE-PYTHON 6-DoF SIM: POSITION DRIFT, ATTITUDE &amp; MOTOR COMMANDS</text>

      <!-- Left: 3D/Planar Wind Trajectory -->
      <rect x="16" y="30" width="338" height="152" rx="7" fill="#23262A" stroke="#3A3D42"/>
      <text x="26" y="45" font-family="JetBrains Mono, monospace" font-size="8" fill="#EAEBEC">6-DoF Waypoint Path in 4 m/s Crosswind</text>
      <line x1="34" y1="108" x2="334" y2="108" stroke="#45484D" stroke-dasharray="4 3"/>
      <!-- Ideal path -->
      <line x1="48" y1="148" x2="320" y2="66" stroke="#9EA3A8" stroke-width="1.4" stroke-dasharray="4 3"/>
      <!-- Actual wind-blown drift without FF -->
      <path d="M 48 148 Q 160 156 260 120 Q 305 100 326 84" fill="none" stroke="#F2541B" stroke-width="2.2"/>
      <!-- Drag-compensated path -->
      <path d="M 48 148 Q 180 112 320 66" fill="none" stroke="#A4C639" stroke-width="2.2"/>
      <text x="236" y="148" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#FF8254">No drag FF (drifts downwind)</text>
      <text x="150" y="75" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#A4C639">With tilt+drag FF</text>

      <!-- Right: Motor Speeds & Pitch Angle -->
      <rect x="368" y="30" width="356" height="152" rx="7" fill="#23262A" stroke="#3A3D42"/>
      <text x="380" y="45" font-family="JetBrains Mono, monospace" font-size="8" fill="#EAEBEC">Live Attitude &amp; 4-Motor Commands (m0..m3)</text>
      <polyline points="384,116 440,116 448,88 530,96 610,96 704,96" fill="none" stroke="#90D4F7" stroke-width="1.8"/>
      <text x="456" y="80" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#90D4F7">Roll φ banks into crosswind (-14°)</text>
      <!-- Motor bars -->
      <rect x="394" y="138" width="58" height="24" rx="3" fill="#2C3035"/>
      <rect x="394" y="138" width="46" height="24" rx="3" fill="#A4C639"/>
      <text x="423" y="153" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#1B1D20">M0: 78%</text>

      <rect x="466" y="138" width="58" height="24" rx="3" fill="#2C3035"/>
      <rect x="466" y="138" width="34" height="24" rx="3" fill="#90D4F7"/>
      <text x="495" y="153" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#1B1D20">M1: 58%</text>

      <rect x="538" y="138" width="58" height="24" rx="3" fill="#2C3035"/>
      <rect x="538" y="138" width="35" height="24" rx="3" fill="#90D4F7"/>
      <text x="567" y="153" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#1B1D20">M2: 59%</text>

      <rect x="610" y="138" width="58" height="24" rx="3" fill="#2C3035"/>
      <rect x="610" y="138" width="48" height="24" rx="3" fill="#F2541B"/>
      <text x="639" y="153" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#EAEBEC">M3: 81%</text>
    </svg>
  `;
}

export function svgPart2RvizDroneMock(): string {
  return `
    <svg viewBox="0 0 740 212" role="img" aria-label="RViz2 viewport showing quadcopter URDF model, flight trail Path, wind arrow MarkerArray, and 5 color-coded gates">
      <rect x="1" y="1" width="738" height="210" rx="10" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#9EA3A8">ILLUSTRATION · PART 2 RViz2 MOCK: DRONE MODEL + TRAIL /odom + WIND ARROWS (/wind) + 5 GATES</text>

      <!-- Left Displays panel -->
      <rect x="14" y="30" width="166" height="168" rx="6" fill="#23262A" stroke="#3A3D42"/>
      <text x="24" y="48" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#EAEBEC">Displays (odom)</text>
      <text x="24" y="69" font-family="JetBrains Mono, monospace" font-size="8" fill="#A4C639">☑ RobotModel (X3)</text>
      <text x="24" y="87" font-family="JetBrains Mono, monospace" font-size="8" fill="#90D4F7">☑ Path /drone_trail</text>
      <text x="24" y="105" font-family="JetBrains Mono, monospace" font-size="8" fill="#FF8254">☑ MarkerArray /wind</text>
      <text x="24" y="123" font-family="JetBrains Mono, monospace" font-size="8" fill="#EAEBEC">☑ MarkerArray /gates</text>
      <text x="24" y="141" font-family="JetBrains Mono, monospace" font-size="8" fill="#9EA3A8">☑ Camera /image_raw</text>
      <text x="24" y="164" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#A4C639">Fixed Frame: map</text>
      <text x="24" y="179" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#FF8254">Gate 3: 6.0 m/s gust</text>

      <!-- 3D Perspective Viewport -->
      <rect x="190" y="30" width="536" height="168" rx="6" fill="#1F2429" stroke="#3A3D42"/>
      <!-- Grid lines -->
      <line x1="210" y1="168" x2="706" y2="168" stroke="#32383F"/>
      <line x1="250" y1="138" x2="680" y2="138" stroke="#2B3036"/>
      <line x1="290" y1="112" x2="650" y2="112" stroke="#2B3036"/>

      <!-- 3D Gates -->
      <rect x="260" y="102" width="38" height="44" fill="none" stroke="#A4C639" stroke-width="2.5"/>
      <text x="279" y="96" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#A4C639">G1 OK</text>

      <rect x="370" y="66" width="38" height="44" fill="none" stroke="#90D4F7" stroke-width="2.5"/>
      <text x="389" y="60" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#90D4F7">G2 (3.2m)</text>

      <rect x="498" y="84" width="38" height="44" fill="none" stroke="#FF8254" stroke-width="2.5"/>
      <text x="517" y="78" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#FF8254">G3 NEXT</text>

      <rect x="628" y="108" width="38" height="44" fill="none" stroke="#9EA3A8" stroke-width="2"/>
      <text x="647" y="102" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#9EA3A8">G4+Pod</text>

      <!-- Drone Path -->
      <path d="M 218 156 Q 260 128 279 124 Q 332 94 389 88 Q 438 92 456 98" fill="none" stroke="#90D4F7" stroke-width="2.5"/>
      <!-- Drone Icon -->
      <circle cx="456" cy="98" r="7" fill="#EAEBEC" stroke="#F2541B" stroke-width="2"/>

      <!-- Wind MarkerArray Arrows -->
      <line x1="472" y1="54" x2="520" y2="54" stroke="#F2541B" stroke-width="2.2"/>
      <polygon points="526,54 518,50 518,58" fill="#F2541B"/>
      <line x1="482" y1="154" x2="538" y2="154" stroke="#F2541B" stroke-width="2.2"/>
      <polygon points="544,154 536,150 536,158" fill="#F2541B"/>
      <text x="552" y="158" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#FF8254">MarkerArray: Wind 5.8 m/s</text>
    </svg>
  `;
}

export function svgPart3FortressWind(): string {
  return `
    <svg viewBox="0 0 740 198" role="img" aria-label="Gazebo Fortress X3 quadrotor plugins and 0 vs 3 vs 6 m/s step response comparison">
      <rect x="1" y="1" width="738" height="196" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · PART 3 GAZEBO FORTRESS X3 PLUGINS &amp; WIND STEP-RESPONSE KNOBS</text>

      <!-- Left: Plugin Stack -->
      <rect x="16" y="32" width="332" height="150" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="28" y="51" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">Verified Fortress X3 SDF Plugins</text>
      <rect x="28" y="61" width="308" height="24" rx="4" fill="#262626"/>
      <text x="36" y="77" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#A4C639">ignition-gazebo-multicopter-motor-model-system</text>
      <rect x="28" y="91" width="308" height="24" rx="4" fill="#262626"/>
      <text x="36" y="107" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#90D4F7">ignition-gazebo-multicopter-control-system</text>
      <rect x="28" y="121" width="308" height="24" rx="4" fill="#F6DFD6" stroke="#F2541B"/>
      <text x="36" y="137" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#C93B08">ignition-gazebo-lift-drag-system (air density)</text>
      <rect x="28" y="151" width="308" height="24" rx="4" fill="#F6DFD6" stroke="#F2541B"/>
      <text x="36" y="167" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#C93B08">ignition-gazebo-wind-effects-system (gusts)</text>

      <!-- Right: 0 vs 3 vs 6 m/s curves -->
      <rect x="364" y="32" width="360" height="150" rx="8" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="378" y="50" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#EAEBEC">1 m Step Response Across Wind Speeds</text>
      <line x1="394" y1="86" x2="704" y2="86" stroke="#5A5D62" stroke-dasharray="4 3"/>
      <text x="372" y="89" font-family="JetBrains Mono, monospace" font-size="7" fill="#9EA3A8">1m</text>
      <line x1="394" y1="158" x2="704" y2="158" stroke="#5A5D62"/>

      <!-- 0 m/s -->
      <path d="M 394 158 Q 436 88 470 84 Q 520 86 700 86" fill="none" stroke="#A4C639" stroke-width="2"/>
      <!-- 3 m/s -->
      <path d="M 394 158 Q 442 74 484 78 Q 532 90 700 86" fill="none" stroke="#90D4F7" stroke-width="2"/>
      <!-- 6 m/s -->
      <path d="M 394 158 Q 448 56 498 62 Q 542 108 594 82 Q 640 94 700 89" fill="none" stroke="#F2541B" stroke-width="2.2"/>

      <text x="530" y="64" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#FF8254">6 m/s gust (24% overshoot)</text>
      <text x="530" y="138" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#90D4F7">3 m/s steady (9.4% — &lt;10% PASS)</text>
      <text x="530" y="151" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#A4C639">0 m/s drag ON (6.8% clean)</text>
    </svg>
  `;
}

export function svgPart4MujocoFluid(): string {
  return `
    <svg viewBox="0 0 740 164" role="img" aria-label="MuJoCo Menagerie quadrotor MJCF fluid drag and wind architecture vs Gazebo Fortress">
      <rect x="1" y="1" width="738" height="162" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · PART 4 MUJOCO FLUID/WIND MODEL &amp; SAME CONTROLLER CROSS-CHECK</text>

      <rect x="18" y="34" width="224" height="112" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="130" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">Same Brain (ROS 2 / Python)</text>
      <text x="130" y="74" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#4D6310">Exact same Cascaded PID</text>
      <text x="130" y="91" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#262626">/wind → data.opt.wind</text>
      <text x="130" y="108" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#262626">/motor_cmd → data.ctrl[0..3]</text>
      <text x="130" y="128" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#C93B08">0 controller edits needed</text>

      <rect x="272" y="34" width="218" height="112" rx="8" fill="#262626" stroke="#A4C639" stroke-width="1.5"/>
      <text x="381" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#EAEBEC">MuJoCo Menagerie Drone</text>
      <text x="381" y="73" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#A4C639">skydio_x2 / crazyflie_2</text>
      <text x="381" y="91" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#E6E8EB">density="1.2" viscosity="2e-5"</text>
      <text x="381" y="108" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#90D4F7">wind="wx wy wz" + fluidcoef</text>
      <text x="381" y="128" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#FF8254">5,000+ FPS headless physics</text>

      <rect x="520" y="34" width="204" height="112" rx="8" fill="#EDF3DB" stroke="#4D6310"/>
      <text x="622" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">Gazebo vs MuJoCo Check</text>
      <text x="622" y="76" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#262626">Hover throttle: ±2% match</text>
      <text x="622" y="95" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#262626">3 m/s cross-tilt: ~10°</text>
      <text x="622" y="114" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#4D6310">Same step overshoot &lt;10%</text>
      <text x="622" y="132" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#5A5D62">Ready for Part 6 &amp; RL sims</text>

      <line x1="242" y1="90" x2="272" y2="90" stroke="#262626" stroke-width="1.8"/>
      <line x1="490" y1="90" x2="520" y2="90" stroke="#4D6310" stroke-width="1.8"/>
    </svg>
  `;
}

export function svgPart5CascadedPid(): string {
  return `
    <svg viewBox="0 0 740 250" role="img" aria-label="Cascaded 4-loop PID block diagram with anti-windup and drag feed-forward, plus tuned step response curve under 10 percent overshoot">
      <rect x="1" y="1" width="738" height="248" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · PART 5 CASCADED PID ARCHITECTURE (4 LOOPS + ANTI-WINDUP + FF) &amp; STEP RESPONSE</text>

      <!-- Top Row: 4 Cascaded Loops -->
      <rect x="16" y="34" width="122" height="58" rx="7" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="77" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#262626">1. Position PID</text>
      <text x="77" y="70" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#5A5D62">p_ref - p_odom</text>
      <text x="77" y="83" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#4D6310">→ v_des (20–50Hz)</text>

      <rect x="158" y="34" width="136" height="58" rx="7" fill="#EAEBEC" stroke="#F2541B" stroke-width="1.4"/>
      <text x="226" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#262626">2. Velocity + FF</text>
      <text x="226" y="70" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#C93B08">+mg + Drag/NN FF</text>
      <text x="226" y="83" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#262626">→ φ,θ_des, T (100Hz)</text>

      <rect x="314" y="34" width="122" height="58" rx="7" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="375" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#262626">3. Attitude P/D</text>
      <text x="375" y="70" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#5A5D62">q_des - q_imu</text>
      <text x="375" y="83" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#4D6310">→ ω_cmd (200Hz)</text>

      <rect x="456" y="34" width="136" height="58" rx="7" fill="#262626" stroke="#A4C639" stroke-width="1.5"/>
      <text x="524" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#EAEBEC">4. Rate + Windup</text>
      <text x="524" y="70" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#A4C639">ω_cmd - ω_gyro</text>
      <text x="524" y="83" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#FF8254">Clamp I (400Hz)</text>

      <rect x="612" y="34" width="112" height="58" rx="7" fill="#262626"/>
      <text x="668" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#EAEBEC">Mixer → X3</text>
      <text x="668" y="70" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#90D4F7">/motor_cmd[0..3]</text>
      <text x="668" y="83" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#9EA3A8">saturates 0..1</text>

      <line x1="138" y1="63" x2="158" y2="63" stroke="#262626" stroke-width="1.8"/>
      <line x1="294" y1="63" x2="314" y2="63" stroke="#262626" stroke-width="1.8"/>
      <line x1="436" y1="63" x2="456" y2="63" stroke="#262626" stroke-width="1.8"/>
      <line x1="592" y1="63" x2="612" y2="63" stroke="#262626" stroke-width="1.8"/>

      <!-- Bottom: Tuned Step Response Plot (<10% Overshoot) -->
      <rect x="16" y="106" width="708" height="128" rx="8" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="28" y="124" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#EAEBEC">1.0 m Step-Response Tuning Target (&lt; 10% Overshoot Gate)</text>
      <line x1="56" y1="154" x2="490" y2="154" stroke="#90D4F7" stroke-dasharray="4 3"/>
      <text x="24" y="157" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#90D4F7">1.0m</text>
      <line x1="56" y1="142" x2="490" y2="142" stroke="#F2541B" stroke-dasharray="3 2"/>
      <text x="24" y="145" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#FF8254">1.1m</text>
      <line x1="56" y1="214" x2="490" y2="214" stroke="#5A5D62"/>

      <!-- Bad untuned -->
      <path d="M 56 214 Q 108 118 148 128 Q 184 188 222 140 Q 262 164 316 154 L 486 154" fill="none" stroke="#F2541B" stroke-width="1.8" stroke-dasharray="4 2"/>
      <!-- Well tuned -->
      <path d="M 56 214 Q 112 146 158 149 Q 204 155 486 154" fill="none" stroke="#A4C639" stroke-width="2.4"/>

      <!-- Legend / Tuning note -->
      <text x="514" y="146" font-family="JetBrains Mono, monospace" font-size="8" fill="#FF8254">-- Untuned PID (29% wobble)</text>
      <text x="514" y="166" font-family="JetBrains Mono, monospace" font-size="8" fill="#A4C639">— Tuned + Anti-Windup (5.2% PASS)</text>
      <text x="514" y="188" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#90D4F7">Rule: Tune Inner Rate FIRST,</text>
      <text x="514" y="203" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#90D4F7">Outer Position LAST!</text>
    </svg>
  `;
}

export function svgPart6ResidualNn(): string {
  return `
    <svg viewBox="0 0 740 205" role="img" aria-label="Residual aerodynamics neural network pipeline predicting ΔF and Δτ from state and motor commands, reducing error vs physics-only on unseen wind">
      <rect x="1" y="1" width="738" height="203" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · PART 6 RESIDUAL AERODYNAMICS NN: STATE + MOTORS → ΔF_res ON UNSEEN WIND</text>

      <!-- Left: NN pipeline -->
      <rect x="16" y="34" width="136" height="106" rx="7" fill="#262626"/>
      <text x="84" y="53" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#EAEBEC">Inputs (t-k..t)</text>
      <text x="84" y="72" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#90D4F7">v_body (vx,vy,vz)</text>
      <text x="84" y="88" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#A4C639">q_att, ω_gyro</text>
      <text x="84" y="104" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#FF8254">motor_cmd[0..3]</text>
      <text x="84" y="122" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#9EA3A8">No raw wind label!</text>

      <rect x="172" y="42" width="122" height="90" rx="7" fill="#EAEBEC" stroke="#F2541B" stroke-width="1.5"/>
      <text x="233" y="64" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.8" font-weight="700" fill="#262626">Residual MLP</text>
      <text x="233" y="82" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#5A5D62">3×64 ReLU / SN</text>
      <text x="233" y="98" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#C93B08">Outputs ΔF_res</text>
      <text x="233" y="114" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#4D6310">/nn_residual_force</text>

      <line x1="152" y1="87" x2="172" y2="87" stroke="#262626" stroke-width="1.8"/>

      <!-- Warning bar -->
      <rect x="16" y="150" width="278" height="38" rx="6" fill="#F6DFD6" stroke="#C93B08"/>
      <text x="155" y="166" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" font-weight="700" fill="#C93B08">Train ONLY on residual: F_true - F_quad_model</text>
      <text x="155" y="180" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.3" fill="#262626">Test on UNSEEN wind trajectories (no leakage!)</text>

      <!-- Right: Physics-only vs Physics+NN error plot -->
      <rect x="314" y="34" width="410" height="154" rx="8" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="328" y="52" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#EAEBEC">Unseen Wind Force Prediction Error (N)</text>
      <line x1="344" y1="156" x2="704" y2="156" stroke="#5A5D62"/>
      <line x1="344" y1="68" x2="344" y2="156" stroke="#5A5D62"/>

      <!-- Physics only error rising in turbulence -->
      <polyline points="348,142 408,130 468,94 528,82 588,92 648,74 696,86" fill="none" stroke="#F2541B" stroke-width="2.2"/>
      <!-- Physics + NN residual -->
      <polyline points="348,148 408,144 468,132 528,128 588,134 648,126 696,130" fill="none" stroke="#A4C639" stroke-width="2.4"/>

      <text x="515" y="74" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#FF8254">Physics-only Drag (0.98 N RMSE)</text>
      <text x="515" y="146" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#A4C639">Physics + Residual NN (0.29 N RMSE)</text>
      <text x="524" y="176" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#90D4F7">Unseen Gust Profile Time (s) → Feed-Forward cuts drift by ~55%</text>
    </svg>
  `;
}

export function svgPart7RlDroneLoop(): string {
  return `
    <svg viewBox="0 0 740 205" role="img" aria-label="Gust Rider RL agent-environment loop with Safety Shield action clipper and 4-stage gust curriculum">
      <rect x="1" y="1" width="738" height="203" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · PART 7 RL "GUST RIDER" LOOP + SAFETY SHIELD + 4-STAGE CURRICULUM</text>

      <!-- Policy -->
      <rect x="16" y="34" width="196" height="90" rx="8" fill="#262626" stroke="#A4C639" stroke-width="1.5"/>
      <text x="114" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.2" font-weight="700" fill="#EAEBEC">SB3 PPO / SAC Policy</text>
      <text x="114" y="72" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#A4C639">Obs: e_p, v, g_b, ω, a_prev, F_res</text>
      <text x="114" y="89" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#90D4F7">Outputs: [T_coll, ω_x, ω_y, ω_z]</text>
      <text x="114" y="106" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#9EA3A8">Beats Part 5 PID+NN baseline</text>

      <!-- Safety Shield -->
      <rect x="242" y="34" width="152" height="90" rx="8" fill="#F6DFD6" stroke="#F2541B" stroke-width="1.6"/>
      <text x="318" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#C93B08">Safety Shield</text>
      <text x="318" y="73" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#262626">T ∈ [0.18, 0.92]</text>
      <text x="318" y="89" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#262626">|ω_xy| ≤ 4.5 rad/s</text>
      <text x="318" y="106" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#C93B08">/estop + |tilt| &gt; 66° guard</text>

      <!-- Quad Environment -->
      <rect x="424" y="34" width="300" height="90" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="574" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">Quadrotor Sim + Wind DR</text>
      <text x="574" y="73" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#4D6310">m, k_T (sag), C_d·A, τ_m, 0–7.5 m/s Wind</text>
      <text x="574" y="90" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#262626">+Gate Pass + Progress − Err − Δa² − Crash</text>
      <text x="574" y="107" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#C93B08">≥3/5 Gust Gates · ≥4/5 Steady Gates</text>

      <line x1="212" y1="79" x2="242" y2="79" stroke="#262626" stroke-width="1.8"/>
      <line x1="394" y1="79" x2="424" y2="79" stroke="#F2541B" stroke-width="1.8"/>

      <!-- 4-Stage Curriculum bar -->
      <rect x="16" y="140" width="708" height="48" rx="7" fill="#1B1D20"/>
      <text x="28" y="158" font-family="JetBrains Mono, monospace" font-size="8.2" font-weight="700" fill="#EAEBEC">CURRICULUM:</text>
      <text x="116" y="158" font-family="JetBrains Mono, monospace" font-size="8" fill="#A4C639">1. Calm Hover</text>
      <text x="220" y="158" font-family="JetBrains Mono, monospace" font-size="8" fill="#90D4F7">→ 2. 3D Waypoints</text>
      <text x="348" y="158" font-family="JetBrains Mono, monospace" font-size="8" fill="#EAEBEC">→ 3. 5-Gate Calm</text>
      <text x="480" y="158" font-family="JetBrains Mono, monospace" font-size="8" fill="#FF8254">→ 4. Wind Gusts + Turbulence</text>
      <text x="28" y="176" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#9EA3A8">Never start on 6 m/s gusts at Step 0 — curriculum prevents flip-crash collapse.</text>
    </svg>
  `;
}

export function svgPart8DroneDashboard(): string {
  return `
    <svg viewBox="0 0 740 220" role="img" aria-label="PySide6 flight control dashboard with 3D trajectory, wind vector dial, live PID sliders, 4 motor bars, gate scoreboard, and Gust button">
      <rect x="1" y="1" width="738" height="218" rx="10" fill="#D8DADF" stroke="#9EA3A8"/>
      <rect x="1" y="1" width="738" height="26" rx="10" fill="#262626"/>
      <text x="16" y="18" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#EAEBEC">ILLUSTRATION · PART 8 FLIGHT DASHBOARD (PySide6 + 3D Path + Live PID + Gust)</text>

      <!-- Left: 3D Path + Gates -->
      <rect x="14" y="38" width="248" height="168" rx="7" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="24" y="54" font-family="JetBrains Mono, monospace" font-size="8" fill="#EAEBEC">3D Flight Trail + Gate Course</text>
      <rect x="54" y="106" width="22" height="28" fill="none" stroke="#A4C639" stroke-width="2"/>
      <rect x="116" y="78" width="22" height="28" fill="none" stroke="#A4C639" stroke-width="2"/>
      <rect x="184" y="96" width="22" height="28" fill="none" stroke="#FF8254" stroke-width="2"/>
      <path d="M 32 146 Q 74 114 127 92 Q 162 104 195 110" fill="none" stroke="#90D4F7" stroke-width="2.2"/>
      <circle cx="195" cy="110" r="5" fill="#F2541B"/>
      <text x="24" y="193" font-family="JetBrains Mono, monospace" font-size="8" fill="#A4C639">Gates: 3 / 5 · Sample: Armed</text>

      <!-- Center: Live Wind Arrow + Motor Bars -->
      <rect x="274" y="38" width="212" height="168" rx="7" fill="#EAEBEC" stroke="#C8CACD"/>
      <text x="286" y="55" font-family="Sora, sans-serif" font-size="9.2" font-weight="700" fill="#262626">Live Wind &amp; 4 Motor Bars</text>
      <circle cx="332" cy="96" r="28" fill="#E4E5E7" stroke="#9EA3A8"/>
      <line x1="312" y1="96" x2="348" y2="86" stroke="#F2541B" stroke-width="2.5"/>
      <polygon points="354,84 345,82 347,90" fill="#F2541B"/>
      <text x="372" y="91" font-family="JetBrains Mono, monospace" font-size="8.2" font-weight="700" fill="#C93B08">WIND: 5.4 m/s</text>
      <text x="372" y="106" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#262626">Gust active (2.0s)</text>

      <!-- Motor bars -->
      <rect x="288" y="140" width="38" height="48" rx="3" fill="#262626"/>
      <rect x="288" y="156" width="38" height="32" rx="3" fill="#A4C639"/>
      <text x="307" y="198" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#262626">M0 67%</text>

      <rect x="334" y="140" width="38" height="48" rx="3" fill="#262626"/>
      <rect x="334" y="152" width="38" height="36" rx="3" fill="#90D4F7"/>
      <text x="353" y="198" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#262626">M1 75%</text>

      <rect x="380" y="140" width="38" height="48" rx="3" fill="#262626"/>
      <rect x="380" y="160" width="38" height="28" rx="3" fill="#90D4F7"/>
      <text x="399" y="198" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#262626">M2 58%</text>

      <rect x="426" y="140" width="38" height="48" rx="3" fill="#262626"/>
      <rect x="426" y="148" width="38" height="40" rx="3" fill="#F2541B"/>
      <text x="445" y="198" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#262626">M3 83%</text>

      <!-- Right: Live PID Sliders + Gust & E-Stop Buttons -->
      <rect x="498" y="38" width="228" height="168" rx="7" fill="#EAEBEC" stroke="#C8CACD"/>
      <text x="510" y="55" font-family="Sora, sans-serif" font-size="9.2" font-weight="700" fill="#262626">Live PID Gains &amp; Controls</text>

      <text x="510" y="75" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#262626">Kp_pos: 1.85</text>
      <line x1="588" y1="72" x2="712" y2="72" stroke="#C8CACD" stroke-width="4"/>
      <circle cx="662" cy="72" r="5" fill="#F2541B"/>

      <text x="510" y="96" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#262626">Kd_vel: 0.42</text>
      <line x1="588" y1="93" x2="712" y2="93" stroke="#C8CACD" stroke-width="4"/>
      <circle cx="642" cy="93" r="5" fill="#262626"/>

      <text x="510" y="117" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#262626">Ki_anti: 0.18</text>
      <line x1="588" y1="114" x2="712" y2="114" stroke="#C8CACD" stroke-width="4"/>
      <circle cx="618" cy="114" r="5" fill="#4D6310"/>

      <rect x="510" y="132" width="102" height="28" rx="6" fill="#3B6E8C"/>
      <text x="561" y="150" text-anchor="middle" font-family="Sora, sans-serif" font-size="8.6" font-weight="700" fill="#EAEBEC">GUST (+6 m/s)</text>

      <rect x="620" y="132" width="96" height="28" rx="6" fill="#C93B08"/>
      <text x="668" y="150" text-anchor="middle" font-family="Sora, sans-serif" font-size="8.6" font-weight="700" fill="#EAEBEC">E-STOP CUT</text>

      <text x="510" y="182" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#5A5D62">PlotJuggler: err, att, motor_cmd</text>
      <text x="510" y="195" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#4D6310">Sliders publish live ROS 2 params</text>
    </svg>
  `;
}

export function svgPart9ThrustStandWiring(): string {
  return `
    <svg viewBox="0 0 740 226" role="img" aria-label="Safety-first Step 1 Thrust Stand wiring diagram (ESP32, HX711 load cell, ESC, brushless motor, INA219, 15A fuse) and Step 2 netted ESP-Drone cage">
      <rect x="1" y="1" width="738" height="224" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · PART 9 SAFETY FIRST: STEP 1 THRUST STAND WIRING + STEP 2 NETTED CAGE</text>

      <!-- Step 1 Thrust Stand Blocks -->
      <rect x="16" y="34" width="138" height="62" rx="7" fill="#262626" stroke="#F2541B" stroke-width="1.5"/>
      <text x="85" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.8" font-weight="700" fill="#EAEBEC">LiPo + 15 A Fuse</text>
      <text x="85" y="71" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#FF8254">Kill Switch + Cutoff</text>
      <text x="85" y="85" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#9EA3A8">Blast Shield Mounted</text>

      <rect x="176" y="34" width="146" height="62" rx="7" fill="#EAEBEC" stroke="#262626" stroke-width="1.4"/>
      <text x="249" y="53" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.6" font-weight="700" fill="#262626">20A ESC + Motor</text>
      <text x="249" y="70" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#C93B08">Clamped on Beam</text>
      <text x="249" y="85" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#5A5D62">INA219 V_bat &amp; Amps</text>

      <rect x="176" y="108" width="146" height="58" rx="7" fill="#D5E3EB" stroke="#3B6E8C" stroke-width="1.3"/>
      <text x="249" y="127" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#1F465E">5 kg Load Cell</text>
      <text x="249" y="143" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#1F465E">+ HX711 24-bit Amp</text>
      <text x="249" y="157" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#262626">Calibrated w/ 500 g</text>

      <rect x="352" y="34" width="170" height="132" rx="8" fill="#262626" stroke="#A4C639" stroke-width="1.5"/>
      <text x="437" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.2" font-weight="700" fill="#EAEBEC">ESP32-S3 (Stand)</text>
      <text x="437" y="72" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#A4C639">PWM/DShot → ESC</text>
      <text x="437" y="90" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#90D4F7">DOUT/SCK ← HX711</text>
      <text x="437" y="108" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#E6E8EB">I²C ← INA219 V/I</text>
      <text x="437" y="126" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#FF8254">Logs k_T, τ_m, V_sag</text>
      <text x="437" y="146" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#9EA3A8">Step 1: NO FREE FLIGHT</text>

      <rect x="548" y="34" width="176" height="132" rx="8" fill="#EDF3DB" stroke="#4D6310" stroke-width="1.4"/>
      <text x="636" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.8" font-weight="700" fill="#262626">Step 2 (Optional) Cage</text>
      <text x="636" y="74" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#4D6310">espressif/esp-drone</text>
      <text x="636" y="92" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#262626">+ 360° Prop Guards</text>
      <text x="636" y="110" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#C93B08">CLOSED NET ONLY!</text>
      <text x="636" y="128" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#262626">Raspberry Pi Logger</text>
      <text x="636" y="146" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#5A5D62">Safety glasses + LiPo bag</text>

      <line x1="154" y1="65" x2="176" y2="65" stroke="#C93B08" stroke-width="2"/>
      <line x1="322" y1="65" x2="352" y2="65" stroke="#262626" stroke-width="1.6"/>
      <line x1="322" y1="137" x2="352" y2="137" stroke="#3B6E8C" stroke-width="1.6"/>
      <line x1="522" y1="95" x2="548" y2="95" stroke="#4D6310" stroke-width="1.6" stroke-dasharray="4 3"/>

      <!-- Common Star GND & Safety Strip -->
      <rect x="16" y="182" width="708" height="26" rx="5" fill="#262626"/>
      <text x="370" y="199" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.6" font-weight="700" fill="#EAEBEC">PROPS OFF FOR FLASH/PWM CHECK · COMMON GND · LiPo STORAGE 3.8V/CELL · STOP AT 3.5V/CELL</text>
    </svg>
  `;
}

export function svgWindTunnelReportChart(): string {
  return `
    <svg viewBox="0 0 740 222" role="img" aria-label="One-page Wind Tunnel Report comparing tracking error vs wind speed for PID, PID+NN, and RL alongside thrust stand sim-vs-real calibration">
      <rect x="1" y="1" width="738" height="220" rx="10" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#9EA3A8">ILLUSTRATION · ONE-PAGE "WIND TUNNEL REPORT": TRACKING ERROR VS WIND SPEED &amp; THRUST STAND FIT</text>

      <!-- Left: Error vs Wind Speed -->
      <text x="26" y="42" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#EAEBEC">Tracking Error (m) vs Wind Speed (0 → 6.5 m/s)</text>
      <line x1="54" y1="178" x2="430" y2="178" stroke="#5A5D62" stroke-width="1.3"/>
      <line x1="54" y1="58" x2="54" y2="178" stroke="#5A5D62" stroke-width="1.3"/>

      <!-- PID curve (high error in gusts) -->
      <polyline points="58,166 168,148 294,108 416,66" fill="none" stroke="#9EA3A8" stroke-width="2.2"/>
      <!-- PID+NN curve -->
      <polyline points="58,168 168,158 294,140 416,122" fill="none" stroke="#90D4F7" stroke-width="2.4"/>
      <!-- RL Gust Rider curve -->
      <polyline points="58,168 168,162 294,154 416,144" fill="none" stroke="#A4C639" stroke-width="2.6"/>

      <text x="294" y="76" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#9EA3A8">PID Only (0.94 m @ 6.5m/s)</text>
      <text x="260" y="118" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#90D4F7">PID + Residual NN (0.43 m)</text>
      <text x="255" y="166" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#A4C639">RL Gust Rider (0.23 m · PASS)</text>

      <text x="58" y="194" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#9EA3A8">0 m/s</text>
      <text x="168" y="194" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#9EA3A8">3 m/s</text>
      <text x="294" y="194" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#9EA3A8">5 m/s</text>
      <text x="398" y="194" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#FF8254">6.5 m/s</text>

      <!-- Right: Thrust Stand Sim vs Real Curve -->
      <rect x="456" y="34" width="268" height="172" rx="8" fill="#23262A" stroke="#3A3D42"/>
      <text x="470" y="54" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#EAEBEC">Part 9 Thrust Stand vs Isaac Sim</text>
      <line x1="484" y1="158" x2="704" y2="158" stroke="#5A5D62"/>
      <line x1="484" y1="70" x2="484" y2="158" stroke="#5A5D62"/>
      <path d="M 484 158 Q 590 144 698 76" fill="none" stroke="#90D4F7" stroke-width="1.8" stroke-dasharray="4 3"/>
      <path d="M 484 158 Q 588 146 698 92" fill="none" stroke="#F2541B" stroke-width="2.2"/>
      <text x="546" y="84" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#90D4F7">Ideal k_T·ω²</text>
      <text x="562" y="114" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#FF8254">HX711 Real (V_sag)</text>
      <text x="470" y="180" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#A4C639">Calibrated fit within ±8% tolerance</text>
      <text x="470" y="195" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#E6E8EB">Hover: 49% fresh → 58% sagged</text>
    </svg>
  `;
}

export function svgPart10PegasusIsaacScene(): string {
  return `
    <svg viewBox="0 0 740 198" role="img" aria-label="Isaac Sim 5.1 with Pegasus Simulator multirotor, Isaac Lab 4096 parallel quadcopter gust environments, and MuJoCo sim-to-sim verification">
      <rect x="1" y="1" width="738" height="196" rx="10" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#9EA3A8">ILLUSTRATION · PART 10 FINALE: PEGASUS SIMULATOR v5.1 + ISAAC-QUADCOPTER-DIRECT-V0 + MUJOCO CHECK</text>

      <!-- Block 1: Isaac Sim + Pegasus -->
      <rect x="16" y="34" width="222" height="106" rx="8" fill="#23262A" stroke="#A4C639" stroke-width="1.5"/>
      <text x="127" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#EAEBEC">1. Pegasus + Isaac Sim 5.1</text>
      <text x="127" y="72" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#90D4F7">Pegasus Simulator v5.1.0</text>
      <text x="127" y="88" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#E6E8EB">+ Part 9 k_T, τ_m, V_sag</text>
      <text x="127" y="104" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#E6E8EB">+ Custom 3D Wind + 5 Gates</text>
      <text x="127" y="122" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#FF8254">isaacsim.ros2.bridge → RViz2</text>

      <!-- Block 2: Isaac Lab 4096 envs -->
      <rect x="260" y="34" width="222" height="106" rx="8" fill="#23262A" stroke="#F2541B" stroke-width="1.5"/>
      <text x="371" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#EAEBEC">2. Isaac Lab (4096 Quads)</text>
      <text x="371" y="72" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#FF8254">Isaac-Quadcopter-Direct-v0</text>
      <text x="371" y="88" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#E6E8EB">Gust DR [0..7.5 m/s] + τ_m</text>
      <text x="371" y="104" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#A4C639">Safety Shield inside step()</text>
      <text x="371" y="122" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#90D4F7">Eval on unseen gust field</text>

      <!-- Block 3: MuJoCo Sim2Sim -->
      <rect x="504" y="34" width="220" height="106" rx="8" fill="#23262A" stroke="#9EA3A8" stroke-width="1.4"/>
      <text x="614" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#EAEBEC">3. MuJoCo Sim2Sim Check</text>
      <text x="614" y="72" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#E6E8EB">Export gust_rider.onnx</text>
      <text x="614" y="88" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#FF8254">Replay in Part 4 fluid wind</text>
      <text x="614" y="104" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#A4C639">≥4/5 steady · ≥3/5 gusts</text>
      <text x="614" y="122" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#9EA3A8">Outputs Wind Tunnel Report</text>

      <line x1="238" y1="87" x2="260" y2="87" stroke="#A4C639" stroke-width="1.8"/>
      <line x1="482" y1="87" x2="504" y2="87" stroke="#F2541B" stroke-width="1.8"/>

      <rect x="16" y="152" width="708" height="30" rx="6" fill="#2D221E" stroke="#F2541B"/>
      <text x="370" y="171" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" font-weight="700" fill="#FF8254">ISOLATION RULE: Keep ROS 2 Humble (Py 3.10) &amp; Isaac Sim 5.1 (Py 3.11) separate — RTX GPU ≥16 GB VRAM recommended</text>
    </svg>
  `;
}
