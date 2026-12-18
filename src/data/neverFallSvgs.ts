export function svgNeverFallHeaderMotif(): string {
  return `
    <svg viewBox="0 0 280 185" width="235" height="155" role="img" aria-label="Minimalist blueprint illustration of a balancing humanoid robot with CoM dot, support polygon, ZMP marker, and torso push arrow">
      <rect x="2" y="2" width="276" height="181" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#5A5D62">ILLUSTRATION · NEVER FALL-04</text>

      <!-- Floor & Support Polygon -->
      <line x1="28" y1="146" x2="252" y2="146" stroke="#9EA3A8" stroke-width="1.5"/>
      <rect x="92" y="142" width="96" height="8" rx="3" fill="#A4C639" fill-opacity="0.35" stroke="#4D6310" stroke-width="1.3"/>
      <text x="140" y="160" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#4D6310">SUPPORT POLYGON</text>

      <!-- Simplified Humanoid (slight lean recovering push) -->
      <circle cx="144" cy="46" r="10" fill="#262626"/>
      <rect x="128" y="59" width="30" height="36" rx="5" fill="#262626"/>
      <!-- CoM marker inside torso -->
      <circle cx="143" cy="79" r="5.5" fill="#F2541B" stroke="#EAEBEC" stroke-width="1.4"/>
      <text x="163" y="81" font-family="JetBrains Mono, monospace" font-size="7.2" font-weight="700" fill="#C93B08">CoM</text>

      <!-- Arms -->
      <line x1="128" y1="65" x2="104" y2="86" stroke="#5A5D62" stroke-width="4.5" stroke-linecap="round"/>
      <line x1="158" y1="65" x2="188" y2="54" stroke="#5A5D62" stroke-width="4.5" stroke-linecap="round"/>

      <!-- Legs -->
      <line x1="135" y1="95" x2="122" y2="119" stroke="#262626" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="122" y1="119" x2="116" y2="142" stroke="#262626" stroke-width="5" stroke-linecap="round"/>
      <line x1="151" y1="95" x2="156" y2="119" stroke="#262626" stroke-width="5.5" stroke-linecap="round"/>
      <line x1="156" y1="119" x2="162" y2="142" stroke="#262626" stroke-width="5" stroke-linecap="round"/>
      <!-- Feet -->
      <rect x="104" y="138" width="24" height="6" rx="2" fill="#262626"/>
      <rect x="150" y="138" width="24" height="6" rx="2" fill="#262626"/>

      <!-- CoM projection & ZMP dot -->
      <line x1="143" y1="84" x2="143" y2="142" stroke="#F2541B" stroke-width="1.2" stroke-dasharray="3 2"/>
      <circle cx="151" cy="144" r="3.5" fill="#4D6310" stroke="#EAEBEC" stroke-width="1"/>
      <text x="192" y="136" font-family="JetBrains Mono, monospace" font-size="7" fill="#4D6310">ZMP</text>

      <!-- Push Arrow -->
      <line x1="48" y1="74" x2="116" y2="74" stroke="#F2541B" stroke-width="2.6"/>
      <polygon points="122,74 113,69 113,79" fill="#F2541B"/>
      <text x="48" y="65" font-family="JetBrains Mono, monospace" font-size="7.4" font-weight="700" fill="#C93B08">PUSH F</text>

      <text x="140" y="174" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#5A5D62">UNITREE G1 · IMU + ENCODERS + FOOT FORCE</text>
    </svg>
  `;
}

export function svgNeverFallMindMap(): string {
  return `
    <svg viewBox="0 0 740 245" role="img" aria-label="Mind map uniting CoM and ZMP physics, ROS 2 Humble, Gazebo Fortress, MuJoCo Unitree G1, LIPM Capture Point, Fall Predictor NN, RL Acrobat, Hardware Ladder, and Isaac Lab">
      <rect x="1" y="1" width="738" height="243" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · NEVER FALL WHOLE-PROJECT MIND MAP</text>

      <rect x="275" y="92" width="190" height="62" rx="10" fill="#262626" stroke="#F2541B" stroke-width="2"/>
      <text x="370" y="114" text-anchor="middle" font-family="Sora, sans-serif" font-size="13" font-weight="700" fill="#EAEBEC">NEVER FALL</text>
      <text x="370" y="130" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#A4C639">Unitree G1 (BSD-3)</text>
      <text x="370" y="143" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#9EA3A8">Locked ROS 2 Contract</text>

      <rect x="18" y="34" width="206" height="48" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="121" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">1. Balance &amp; Multi-World</text>
      <text x="121" y="70" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#5A5D62">2D Py · GZ Lean · MuJoCo G1</text>

      <rect x="18" y="99" width="206" height="48" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="121" y="119" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">2. LIPM + Capture Point</text>
      <text x="121" y="135" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#5A5D62">Ankle / Hip / Step + A* Path</text>

      <rect x="18" y="164" width="206" height="48" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="121" y="184" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">3. Fall NN + RL Acrobat</text>
      <text x="121" y="200" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#C93B08">0.5 s Alarm + Curriculum PPO</text>

      <rect x="516" y="34" width="206" height="48" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="619" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">4. Push Cockpit &amp; RViz2</text>
      <text x="619" y="70" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#5A5D62">Polygon · Fall Gauge · Push</text>

      <rect x="516" y="99" width="206" height="48" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="619" y="119" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">5. 3-Rung Hardware Ladder</text>
      <text x="619" y="135" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#C93B08">CoM → Plate → Harnessed G1-mini</text>

      <rect x="516" y="164" width="206" height="48" rx="8" fill="#EDF3DB" stroke="#4D6310"/>
      <text x="619" y="184" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">6. Isaac Lab Finale</text>
      <text x="619" y="200" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#4D6310">Survival Chart + MuJoCo Check</text>

      <line x1="224" y1="58" x2="275" y2="108" stroke="#9EA3A8" stroke-width="1.6"/>
      <line x1="224" y1="123" x2="275" y2="123" stroke="#262626" stroke-width="1.8"/>
      <line x1="224" y1="188" x2="275" y2="138" stroke="#F2541B" stroke-width="1.8"/>
      <line x1="465" y1="108" x2="516" y2="58" stroke="#9EA3A8" stroke-width="1.6"/>
      <line x1="465" y1="123" x2="516" y2="123" stroke="#262626" stroke-width="1.8"/>
      <line x1="465" y1="138" x2="516" y2="188" stroke="#4D6310" stroke-width="1.8"/>
    </svg>
  `;
}

export function svgTerrainAndSupportMap(): string {
  return `
    <svg viewBox="0 0 740 245" role="img" aria-label="Side-view diagram of flat floor, slopes, rough ground, obstacle barriers, sample retrieval capsule, and humanoid support polygon with CoM and ZMP">
      <rect x="1" y="1" width="738" height="243" rx="10" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#9EA3A8">ILLUSTRATION · SIDE-VIEW SUPPORT POLYGON + TERRAIN COURSE (FLAT → SLOPE → ROUGH + OBSTACLES + SAMPLE)</text>

      <!-- Terrain profile -->
      <path d="M 20 186 L 230 186 L 365 148 L 435 148 L 455 156 L 478 144 L 502 162 L 525 142 L 552 158 L 585 150 L 720 150 L 720 226 L 20 226 Z" fill="#2A2E34" stroke="#9EA3A8" stroke-width="1.6"/>
      <text x="115" y="208" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#A4C639">FLAT FLOOR (μ=0.90)</text>
      <text x="305" y="198" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#90D4F7">SLOPE 10° (μ=0.55)</text>
      <text x="515" y="198" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#FF8254">ROUGH GROUND (±4 cm)</text>
      <text x="656" y="198" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#A4C639">SAMPLE PAD</text>

      <!-- Obstacle hurdle block -->
      <rect x="394" y="128" width="22" height="20" rx="2" fill="#5A5D62" stroke="#EAEBEC"/>
      <text x="405" y="121" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#EAEBEC">OBS</text>

      <!-- Sample Capsule -->
      <rect x="650" y="130" width="16" height="20" rx="4" fill="#A4C639" stroke="#1B1D20"/>
      <text x="658" y="121" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#A4C639">SAMPLE</text>

      <!-- Humanoid on Flat Floor + zoomed Support Polygon inset -->
      <circle cx="115" cy="86" r="9" fill="#EAEBEC"/>
      <rect x="103" y="97" width="24" height="32" rx="4" fill="#90D4F7"/>
      <circle cx="115" cy="113" r="4.5" fill="#F2541B"/>
      <line x1="109" y1="129" x2="104" y2="180" stroke="#EAEBEC" stroke-width="4"/>
      <line x1="121" y1="129" x2="128" y2="180" stroke="#EAEBEC" stroke-width="4"/>
      <rect x="92" y="179" width="24" height="6" rx="2" fill="#A4C639"/>
      <rect x="118" y="179" width="24" height="6" rx="2" fill="#A4C639"/>
      <!-- CoM projection & ZMP -->
      <line x1="115" y1="118" x2="115" y2="182" stroke="#F2541B" stroke-width="1.4" stroke-dasharray="3 2"/>
      <circle cx="122" cy="182" r="3" fill="#FFFFFF" stroke="#F2541B"/>
      <text x="148" y="116" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#FF8254">CoM (x, z_c)</text>
      <text x="150" y="176" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#A4C639">ZMP inside sole = SAFE</text>

      <!-- Push tool vector -->
      <line x1="34" y1="108" x2="94" y2="108" stroke="#F2541B" stroke-width="2.6"/>
      <polygon points="100,108 91,103 91,113" fill="#F2541B"/>
      <text x="34" y="99" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#FF8254">RANDOM PUSH</text>

      <!-- Mission arc -->
      <path d="M 135 80 C 260 54, 480 42, 650 116" fill="none" stroke="#A4C639" stroke-width="1.8" stroke-dasharray="5 3"/>
      <text x="415" y="54" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#A4C639">Walk → Dodge Barrier → Retrieve Sample → Survive Pushes → Return</text>

      <!-- Corner Warning Rule -->
      <rect x="26" y="34" width="230" height="22" rx="4" fill="#3B241E" stroke="#F2541B"/>
      <text x="141" y="48" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#FF8254">ZMP leaves support polygon → TIP / FALL</text>
    </svg>
  `;
}

export function svgNeverFallDataFlow(): string {
  return `
    <svg viewBox="0 0 740 165" role="img" aria-label="Closed-loop ROS 2 data flow between robot_state_node, com_zmp_estimator, fall_monitor NN, balance_controller or RL Acrobat, push_node, and RViz2/GUI">
      <rect x="1" y="1" width="738" height="163" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="18" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · LOCKED CLOSED-LOOP BALANCE ARCHITECTURE (8 ROS 2 TOPICS)</text>

      <rect x="16" y="40" width="140" height="58" rx="8" fill="#EAEBEC" stroke="#262626" stroke-width="1.5"/>
      <text x="86" y="61" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#262626">robot_state_node</text>
      <text x="86" y="75" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#5A5D62">/joint_states /imu/data</text>
      <text x="86" y="87" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#5A5D62">/foot_contact (250–500 Hz)</text>

      <rect x="184" y="40" width="154" height="58" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="261" y="61" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#262626">com_zmp_estimator</text>
      <text x="261" y="75" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#4D6310">/com · /zmp</text>
      <text x="261" y="87" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#5A5D62">/support_polygon</text>

      <rect x="366" y="40" width="166" height="58" rx="8" fill="#FBE8E1" stroke="#F2541B" stroke-width="1.6"/>
      <text x="449" y="61" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#C93B08">balance_controller / RL</text>
      <text x="449" y="75" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#262626">LIPM+ICP OR Acrobat PPO</text>
      <text x="449" y="87" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#5A5D62">PD Δq targets (Ankle/Hip/Step)</text>

      <rect x="560" y="40" width="164" height="58" rx="8" fill="#EAEBEC" stroke="#262626"/>
      <text x="642" y="61" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#262626">fall_monitor + NN</text>
      <text x="642" y="75" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#C93B08">p_fall(0.5 s) → /fall_alarm</text>
      <text x="642" y="87" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#5A5D62">Triggers crouch / wide step</text>

      <line x1="156" y1="69" x2="179" y2="69" stroke="#262626" stroke-width="1.8"/>
      <polygon points="184,69 177,65 177,73" fill="#262626"/>
      <line x1="338" y1="69" x2="361" y2="69" stroke="#262626" stroke-width="1.8"/>
      <polygon points="366,69 359,65 359,73" fill="#262626"/>
      <line x1="532" y1="69" x2="555" y2="69" stroke="#F2541B" stroke-width="1.8"/>
      <polygon points="560,69 553,65 553,73" fill="#F2541B"/>

      <path d="M 449 98 L 449 128 L 86 128 L 86 103" fill="none" stroke="#F2541B" stroke-width="1.8"/>
      <polygon points="86,98 82,105 90,105" fill="#F2541B"/>
      <text x="370" y="123" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#C93B08">PD joint targets → Sim / Harness  ·  push_node (/push) &amp; RViz2 / PySide6 GUI subscribe to all topics</text>
      <text x="370" y="149" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#5A5D62">Python 2D · Gazebo Static Lean · MuJoCo Unitree G1 · Hardware Ladder · Isaac Lab</text>
    </svg>
  `;
}

export function svgNeverFallStaircase(): string {
  const steps = [
    { p: 'P0', label: 'LIPM', h: 36, fill: '#9EA3A8' },
    { p: 'P1', label: '2D Sim', h: 45, fill: '#9EA3A8' },
    { p: 'P2', label: 'ROS 2', h: 55, fill: '#9EA3A8' },
    { p: 'P3', label: 'Fortress', h: 65, fill: '#5A5D62' },
    { p: 'P4', label: 'MuJoCo', h: 75, fill: '#5A5D62' },
    { p: 'P5', label: 'ICP Walk', h: 86, fill: '#262626' },
    { p: 'P6', label: 'Fall NN', h: 98, fill: '#262626' },
    { p: 'P7', label: 'Acrobat', h: 110, fill: '#F2541B' },
    { p: 'P8', label: 'GUI', h: 120, fill: '#F2541B' },
    { p: 'P9', label: 'Ladder', h: 130, fill: '#C93B08' },
    { p: 'P10', label: 'Isaac Lab', h: 140, fill: '#A4C639' },
  ];
  const base = 172;
  const bars = steps
    .map((s, idx) => {
      const x = 18 + idx * 65;
      const y = base - s.h;
      const textFill = s.p === 'P10' ? '#1B1D20' : '#FFFFFF';
      return `
        <rect x="${x}" y="${y}" width="57" height="${s.h}" rx="5" fill="${s.fill}"/>
        <text x="${x + 28.5}" y="${y + 15}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="${textFill}">${s.p}</text>
        <text x="${x + 28.5}" y="${y + 28}" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="8.2" font-weight="600" fill="${textFill}">${s.label}</text>
      `;
    })
    .join('');

  return `
    <svg viewBox="0 0 740 190" role="img" aria-label="Difficulty progression staircase from Part 0 Balance Physics to Part 10 Isaac Lab Humanoid Finale">
      <rect x="1" y="1" width="738" height="188" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="18" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · DIFFICULTY PROGRESSION STAIRCASE (PART 0 TO PART 10 FINALE)</text>
      ${bars}
    </svg>
  `;
}

export function svgPart0LipmCaptureStrategies(): string {
  return `
    <svg viewBox="0 0 740 228" role="img" aria-label="Part 0 diagrams: LIPM inverted pendulum model, Capture Point picture, and Ankle versus Hip versus Stepping strategy strip">
      <rect x="1" y="1" width="738" height="226" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="18" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · PART 0 LIPM, CAPTURE POINT (ξ) &amp; ANKLE / HIP / STEP STRATEGY STRIP</text>

      <!-- Panel 1: LIPM -->
      <rect x="14" y="28" width="212" height="184" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="120" y="45" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">1. LIPM (Constant z_c)</text>
      <line x1="36" y1="162" x2="204" y2="162" stroke="#5A5D62" stroke-width="1.4"/>
      <line x1="60" y1="84" x2="184" y2="84" stroke="#9EA3A8" stroke-dasharray="3 2"/>
      <text x="48" y="87" font-family="JetBrains Mono, monospace" font-size="7" fill="#5A5D62">z_c</text>
      <line x1="94" y1="162" x2="140" y2="84" stroke="#262626" stroke-width="3"/>
      <circle cx="140" cy="84" r="9" fill="#F2541B"/>
      <circle cx="94" cy="162" r="4" fill="#4D6310"/>
      <text x="140" y="68" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#C93B08">m (x, z_c)</text>
      <text x="94" y="177" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#4D6310">p_zmp</text>
      <text x="120" y="196" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#262626">p_zmp = x − (z_c/g)·ẍ</text>

      <!-- Panel 2: Capture Point -->
      <rect x="238" y="28" width="212" height="184" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="344" y="45" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">2. Capture Point ξ</text>
      <line x1="258" y1="162" x2="430" y2="162" stroke="#5A5D62" stroke-width="1.4"/>
      <rect x="278" y="158" width="46" height="8" rx="2" fill="#A4C639" fill-opacity="0.45" stroke="#4D6310"/>
      <circle cx="302" cy="96" r="8" fill="#262626"/>
      <line x1="302" y1="96" x2="364" y2="96" stroke="#F2541B" stroke-width="2"/>
      <polygon points="370,96 362,92 362,100" fill="#F2541B"/>
      <text x="336" y="88" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#C93B08">ẋ / ω₀</text>
      <line x1="372" y1="96" x2="372" y2="158" stroke="#F2541B" stroke-dasharray="3 2"/>
      <circle cx="372" cy="162" r="5" fill="#F2541B"/>
      <text x="382" y="177" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" font-weight="700" fill="#C93B08">Step here!</text>
      <text x="344" y="196" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#262626">ξ = x + ẋ / √(g/z_c)</text>

      <!-- Panel 3: Strategy Strip -->
      <rect x="462" y="28" width="264" height="184" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="594" y="45" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">3. Ankle → Hip → Step Strip</text>

      <!-- Small: Ankle -->
      <rect x="476" y="60" width="72" height="128" rx="5" fill="#EDF3DB" stroke="#4D6310"/>
      <line x1="512" y1="158" x2="514" y2="98" stroke="#262626" stroke-width="3"/>
      <circle cx="514" cy="92" r="6" fill="#4D6310"/>
      <text x="512" y="176" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" font-weight="700" fill="#4D6310">ANKLE</text>
      <text x="512" y="74" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.5" fill="#4D6310">Small Push</text>

      <!-- Medium: Hip -->
      <rect x="558" y="60" width="72" height="128" rx="5" fill="#EAEBEC" stroke="#F2541B"/>
      <line x1="594" y1="158" x2="588" y2="124" stroke="#262626" stroke-width="3"/>
      <line x1="588" y1="124" x2="610" y2="98" stroke="#F2541B" stroke-width="3"/>
      <circle cx="612" cy="92" r="6" fill="#F2541B"/>
      <text x="594" y="176" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" font-weight="700" fill="#C93B08">HIP</text>
      <text x="594" y="74" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.5" fill="#C93B08">Medium Push</text>

      <!-- Large: Step -->
      <rect x="640" y="60" width="72" height="128" rx="5" fill="#FBE8E1" stroke="#C93B08"/>
      <line x1="664" y1="158" x2="674" y2="120" stroke="#262626" stroke-width="3"/>
      <line x1="674" y1="120" x2="698" y2="158" stroke="#C93B08" stroke-width="3"/>
      <line x1="674" y1="120" x2="682" y2="94" stroke="#262626" stroke-width="3"/>
      <circle cx="684" cy="88" r="6" fill="#C93B08"/>
      <text x="676" y="176" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" font-weight="700" fill="#C93B08">STEP</text>
      <text x="676" y="74" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.5" fill="#C93B08">Large Push</text>
    </svg>
  `;
}

export function svgPart1BipedSimPlot(): string {
  return `
    <svg viewBox="0 0 740 198" role="img" aria-label="Part 1 pure-Python 2D inverted pendulum simulation comparing uncontrolled fall versus tuned ankle PD recovery with live CoM and ZMP bounds">
      <rect x="1" y="1" width="738" height="196" rx="10" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#9EA3A8">ILLUSTRATION · PART 1 PYTHON 2D INVERTED PENDULUM (NO CONTROLLER VS. ANKLE PD)</text>

      <!-- Left: 2D Pendulum Frame -->
      <rect x="16" y="30" width="248" height="154" rx="7" fill="#23262A" stroke="#3A3D42"/>
      <line x1="40" y1="158" x2="240" y2="158" stroke="#9EA3A8" stroke-width="1.5"/>
      <rect x="92" y="154" width="96" height="6" rx="2" fill="#A4C639" fill-opacity="0.4" stroke="#A4C639"/>
      <!-- Fallen dashed pose -->
      <line x1="140" y1="154" x2="210" y2="96" stroke="#FF8254" stroke-width="2.5" stroke-dasharray="4 3"/>
      <circle cx="212" cy="94" r="6" fill="none" stroke="#FF8254" stroke-dasharray="2 2"/>
      <!-- Recovered upright pose -->
      <line x1="140" y1="154" x2="148" y2="70" stroke="#A4C639" stroke-width="3.5"/>
      <circle cx="148" cy="68" r="7" fill="#A4C639"/>
      <text x="205" y="76" font-family="JetBrains Mono, monospace" font-size="7" fill="#FF8254">PD=0: FALL</text>
      <text x="72" y="76" font-family="JetBrains Mono, monospace" font-size="7" fill="#A4C639">PD ON: OK</text>

      <!-- Right: Live CoM & ZMP trace -->
      <rect x="280" y="30" width="444" height="154" rx="7" fill="#23262A" stroke="#3A3D42"/>
      <line x1="316" y1="154" x2="700" y2="154" stroke="#5A5D62" stroke-width="1"/>
      <line x1="316" y1="54" x2="316" y2="154" stroke="#5A5D62" stroke-width="1"/>
      <!-- Support Limit lines -->
      <line x1="316" y1="74" x2="700" y2="74" stroke="#F2541B" stroke-width="1.2" stroke-dasharray="4 3"/>
      <line x1="316" y1="138" x2="700" y2="138" stroke="#F2541B" stroke-width="1.2" stroke-dasharray="4 3"/>
      <text x="642" y="68" font-family="JetBrains Mono, monospace" font-size="7" fill="#FF8254">+foot edge</text>
      <text x="642" y="149" font-family="JetBrains Mono, monospace" font-size="7" fill="#FF8254">−foot edge</text>
      <!-- ZMP curve clamped inside -->
      <path d="M 316 106 L 380 106 L 402 76 L 460 76 L 510 112 L 580 104 L 700 106" fill="none" stroke="#90D4F7" stroke-width="2.2"/>
      <!-- Uncontrolled CoM leaving limit -->
      <path d="M 316 106 L 380 106 L 420 82 L 456 54" fill="none" stroke="#FF8254" stroke-width="2" stroke-dasharray="4 2"/>
      <!-- Controlled CoM settling -->
      <path d="M 316 106 L 380 106 L 426 88 L 490 102 L 560 106 L 700 106" fill="none" stroke="#A4C639" stroke-width="2.2"/>
      <text x="392" y="172" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#90D4F7">ZMP (clamped)</text>
      <text x="502" y="172" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#A4C639">CoM PD</text>
      <text x="590" y="172" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#FF8254">CoM Open-Loop</text>
    </svg>
  `;
}

export function svgPart2RvizHumanoidMock(): string {
  return `
    <svg viewBox="0 0 740 198" role="img" aria-label="RViz2 scene showing Unitree G1 humanoid model, CoM marker, ZMP marker, support polygon, and torso push arrow">
      <rect x="1" y="1" width="738" height="196" rx="10" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#9EA3A8">ILLUSTRATION · PART 2 RViz2 HUMANOID VIEW (/com, /zmp, /support_polygon, /push ARROW)</text>

      <rect x="16" y="28" width="196" height="156" rx="6" fill="#23262A" stroke="#3A3D42"/>
      <text x="26" y="45" font-family="JetBrains Mono, monospace" font-size="8" fill="#EAEBEC">RViz2 Displays</text>
      <text x="26" y="64" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#A4C639">[x] RobotModel (G1)</text>
      <text x="26" y="80" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#FF8254">[x] /com (Sphere)</text>
      <text x="26" y="96" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#90D4F7">[x] /zmp (Disc)</text>
      <text x="26" y="112" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#A4C639">[x] /support_polygon</text>
      <text x="26" y="128" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#FF8254">[x] /push (Arrow)</text>
      <text x="26" y="148" font-family="JetBrains Mono, monospace" font-size="7.3" fill="#9EA3A8">/fall_alarm: FALSE</text>
      <text x="26" y="164" font-family="JetBrains Mono, monospace" font-size="7.3" fill="#A4C639">ZMP Margin: +3.8 cm</text>

      <rect x="224" y="28" width="500" height="156" rx="6" fill="#23262A" stroke="#3A3D42"/>
      <path d="M 244 166 L 704 166 M 274 140 L 674 140 M 304 114 L 644 114" stroke="#34383E" stroke-width="1"/>
      <!-- Support Polygon on ground -->
      <polygon points="434,154 514,154 526,136 422,136" fill="#A4C639" fill-opacity="0.28" stroke="#A4C639" stroke-width="1.8"/>
      <!-- Stick G1 -->
      <circle cx="474" cy="60" r="8" fill="#EAEBEC"/>
      <rect x="462" y="70" width="24" height="32" rx="4" fill="#90D4F7"/>
      <circle cx="474" cy="86" r="5" fill="#F2541B"/>
      <line x1="468" y1="102" x2="454" y2="146" stroke="#EAEBEC" stroke-width="4"/>
      <line x1="480" y1="102" x2="494" y2="146" stroke="#EAEBEC" stroke-width="4"/>
      <!-- ZMP Dot -->
      <circle cx="486" cy="146" r="4" fill="#90D4F7" stroke="#1B1D20"/>
      <!-- Push Arrow -->
      <line x1="364" y1="86" x2="448" y2="86" stroke="#F2541B" stroke-width="3"/>
      <polygon points="456,86 444,80 444,92" fill="#F2541B"/>
      <text x="364" y="76" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#FF8254">/push 95 N (+X)</text>
      <text x="536" y="148" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#A4C639">Support Polygon</text>
      <text x="502" y="90" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#FF8254">/com</text>
    </svg>
  `;
}

export function svgPart3GazeboLeanChart(): string {
  return `
    <svg viewBox="0 0 740 190" role="img" aria-label="Gazebo Fortress static balance lean angle experiment chart across foot sizes and floor friction coefficients">
      <rect x="1" y="1" width="738" height="188" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="18" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · PART 3 GAZEBO FORTRESS STATIC LEAN LIMITS (FOOT SIZE × FRICTION μ)</text>

      <line x1="64" y1="146" x2="700" y2="146" stroke="#5A5D62" stroke-width="1.2"/>
      <rect x="110" y="106" width="90" height="40" rx="4" fill="#9EA3A8"/>
      <text x="155" y="100" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#262626">4.1° (slip)</text>
      <text x="155" y="164" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#5A5D62">16×7 · μ=0.4</text>

      <rect x="255" y="79" width="90" height="67" rx="4" fill="#F2541B"/>
      <text x="300" y="73" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#C93B08">6.8° (tip)</text>
      <text x="300" y="164" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#5A5D62">16×7 · μ=0.9</text>

      <rect x="400" y="73" width="90" height="73" rx="4" fill="#5A5D62"/>
      <text x="445" y="67" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#262626">7.4° (skid)</text>
      <text x="445" y="164" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#5A5D62">24×10 · μ=0.4</text>

      <rect x="545" y="42" width="90" height="104" rx="4" fill="#4D6310"/>
      <text x="590" y="36" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#4D6310">10.6° (max)</text>
      <text x="590" y="164" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#5A5D62">24×10 · μ=0.9</text>
    </svg>
  `;
}

export function svgPart4MujocoPushTimeline(): string {
  return `
    <svg viewBox="0 0 740 166" role="img" aria-label="Push recovery timeline showing impulse, Fall Predictor warning, ankle torque ramp, hip strategy, protective step, and upright settle">
      <rect x="1" y="1" width="738" height="164" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="18" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · PUSH-RECOVERY TIMELINE (0.00 s → 1.40 s IN MUJOCO UNITREE G1)</text>

      <line x1="36" y1="90" x2="704" y2="90" stroke="#262626" stroke-width="2.4"/>

      <!-- Nodes along timeline -->
      <circle cx="68" cy="90" r="8" fill="#F2541B"/>
      <text x="68" y="68" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" font-weight="700" fill="#C93B08">0.00 s</text>
      <text x="68" y="114" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="8" font-weight="600" fill="#262626">Push Impulse</text>
      <text x="68" y="128" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.8" fill="#5A5D62">135 N · 0.15 s</text>

      <circle cx="196" cy="90" r="8" fill="#262626"/>
      <text x="196" y="68" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" font-weight="700" fill="#262626">0.08 s</text>
      <text x="196" y="114" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="8" font-weight="600" fill="#262626">NN Alarm</text>
      <text x="196" y="128" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.8" fill="#C93B08">p_fall &gt; 0.7</text>

      <circle cx="326" cy="90" r="8" fill="#5A5D62"/>
      <text x="326" y="68" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" font-weight="700" fill="#262626">0.18 s</text>
      <text x="326" y="114" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="8" font-weight="600" fill="#262626">Ankle + Hip</text>
      <text x="326" y="128" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.8" fill="#5A5D62">CoP → toe edge</text>

      <circle cx="468" cy="90" r="8" fill="#F2541B"/>
      <text x="468" y="68" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" font-weight="700" fill="#C93B08">0.42 s</text>
      <text x="468" y="114" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="8" font-weight="600" fill="#262626">Catch Step ξ</text>
      <text x="468" y="128" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.8" fill="#5A5D62">Foot lands ICP</text>

      <circle cx="628" cy="90" r="8" fill="#4D6310"/>
      <text x="628" y="68" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" font-weight="700" fill="#4D6310">1.40 s</text>
      <text x="628" y="114" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="8" font-weight="600" fill="#4D6310">Double Stance</text>
      <text x="628" y="128" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.8" fill="#4D6310">ZMP centered OK</text>

      <text x="370" y="150" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#5A5D62">Early 0.5 s NN alert buys ~300 ms reaction margin before ankle torque saturates</text>
    </svg>
  `;
}

export function svgPart5FootstepMinRiskPath(): string {
  return `
    <svg viewBox="0 0 740 182" role="img" aria-label="Top-down minimum-risk footstep planner route avoiding barrier obstacles and slick slopes to retrieve a sample capsule">
      <rect x="1" y="1" width="738" height="180" rx="10" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="14" y="18" font-family="JetBrains Mono, monospace" font-size="9" fill="#9EA3A8">ILLUSTRATION · PART 5 WEIGHTED FOOTSTEP A* (AVOID OBSTACLES + SLIP ZONES → SAMPLE RETRIEVAL)</text>

      <!-- Hazard & Slope Zones -->
      <rect x="260" y="42" width="142" height="58" rx="6" fill="#3B241E" stroke="#F2541B" stroke-dasharray="3 2"/>
      <text x="331" y="75" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#FF8254">HIGH-SLIP SLOPE (μ=0.4)</text>

      <rect x="310" y="112" width="44" height="36" rx="4" fill="#5A5D62" stroke="#EAEBEC"/>
      <text x="332" y="133" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#EAEBEC">OBS</text>

      <!-- Start & Sample Goal -->
      <rect x="44" y="88" width="54" height="28" rx="5" fill="#2E3C49" stroke="#90D4F7"/>
      <text x="71" y="106" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#90D4F7">START</text>

      <rect x="636" y="78" width="66" height="30" rx="5" fill="#2A3A1E" stroke="#A4C639"/>
      <text x="669" y="97" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#A4C639">SAMPLE</text>

      <!-- Direct risky path (dashed red) -->
      <line x1="98" y1="100" x2="636" y2="92" stroke="#FF8254" stroke-width="1.6" stroke-dasharray="4 3"/>
      <text x="456" y="66" font-family="JetBrains Mono, monospace" font-size="7" fill="#FF8254">Shortest path = slip risk!</text>

      <!-- Safe Min-Risk Footstep Route (solid green) -->
      <path d="M 98 106 Q 210 156 320 158 Q 480 158 636 100" fill="none" stroke="#A4C639" stroke-width="2.6"/>
      <text x="480" y="148" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#A4C639">Weighted A* Min-Risk Footstep Path (L/R alternating soles)</text>
    </svg>
  `;
}

export function svgPart6FallPredictorNn(): string {
  return `
    <svg viewBox="0 0 740 176" role="img" aria-label="Fall predictor neural network pipeline outputting probability of fall in next 0.5 seconds and fall direction">
      <rect x="1" y="1" width="738" height="174" rx="10" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="14" y="18" font-family="JetBrains Mono, monospace" font-size="9" fill="#9EA3A8">ILLUSTRATION · PART 6 FALL PREDICTOR NN (0.5 s HORIZON + DIRECTION + LATENCY CHECK)</text>

      <rect x="18" y="34" width="166" height="114" rx="7" fill="#23262A" stroke="#90D4F7"/>
      <text x="101" y="54" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#90D4F7">WINDOW [T=25 @ 50 Hz]</text>
      <text x="101" y="76" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#EAEBEC">IMU (g_b + ω_b)</text>
      <text x="101" y="94" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#EAEBEC">Joint q, q̇ (legs)</text>
      <text x="101" y="112" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#EAEBEC">Foot Contact L/R</text>
      <text x="101" y="132" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.8" fill="#9EA3A8">0.5 s history slice</text>

      <line x1="184" y1="91" x2="218" y2="91" stroke="#EAEBEC" stroke-width="2"/>
      <polygon points="223,91 216,87 216,95" fill="#EAEBEC"/>

      <rect x="223" y="42" width="138" height="98" rx="7" fill="#3B241E" stroke="#F2541B"/>
      <text x="292" y="78" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#FF8254">1D-CNN</text>
      <text x="292" y="96" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#EAEBEC">or Compact GRU</text>
      <text x="292" y="118" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#A4C639">Latency: ~1.8 ms</text>

      <line x1="361" y1="91" x2="395" y2="91" stroke="#A4C639" stroke-width="2"/>
      <polygon points="400,91 393,87 393,95" fill="#A4C639"/>

      <rect x="400" y="34" width="154" height="114" rx="7" fill="#2A3A1E" stroke="#A4C639"/>
      <text x="477" y="56" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#A4C639">HEAD 1 + HEAD 2</text>
      <text x="477" y="80" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#EAEBEC">p_fall (next 0.5 s)</text>
      <text x="477" y="98" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#90D4F7">dir (F / B / L / R)</text>
      <text x="477" y="122" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#A4C639">Target Recall ≥ 90%</text>

      <line x1="554" y1="91" x2="582" y2="91" stroke="#F2541B" stroke-width="2"/>
      <polygon points="587,91 580,87 580,95" fill="#F2541B"/>

      <rect x="587" y="42" width="135" height="98" rx="7" fill="#23262A" stroke="#FF8254"/>
      <text x="654" y="72" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#FF8254">PROTECT</text>
      <text x="654" y="90" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#EAEBEC">Wider stance</text>
      <text x="654" y="106" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#EAEBEC">Pre-step / Crouch</text>
      <text x="654" y="124" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.8" fill="#9EA3A8">/fall_alarm → GUI</text>
    </svg>
  `;
}

export function svgPart7AcrobatRlLoop(): string {
  return `
    <svg viewBox="0 0 740 184" role="img" aria-label="RL Acrobat policy training loop with 5-stage curriculum, PD position offset actions, and domain randomization">
      <rect x="1" y="1" width="738" height="182" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="18" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · PART 7 RL "ACROBAT" LOOP (5-STAGE CURRICULUM + PD TARGET OFFSETS + DR)</text>

      <!-- Curriculum ribbon -->
      <rect x="16" y="30" width="128" height="28" rx="5" fill="#9EA3A8"/><text x="80" y="47" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" font-weight="700" fill="#FFFFFF">1. Stand</text>
      <rect x="160" y="30" width="128" height="28" rx="5" fill="#5A5D62"/><text x="224" y="47" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" font-weight="700" fill="#FFFFFF">2. Survive Push</text>
      <rect x="304" y="30" width="128" height="28" rx="5" fill="#262626"/><text x="368" y="47" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" font-weight="700" fill="#FFFFFF">3. Catch Step</text>
      <rect x="448" y="30" width="128" height="28" rx="5" fill="#F2541B"/><text x="512" y="47" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" font-weight="700" fill="#FFFFFF">4. Walk v_cmd</text>
      <rect x="592" y="30" width="132" height="28" rx="5" fill="#4D6310"/><text x="658" y="47" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" font-weight="700" fill="#FFFFFF">5. Rough Ground</text>

      <!-- RL Loop boxes -->
      <rect x="16" y="74" width="218" height="74" rx="8" fill="#EAEBEC" stroke="#262626" stroke-width="1.4"/>
      <text x="125" y="96" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#262626">Obs (50 Hz)</text>
      <text x="125" y="114" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#5A5D62">q−q₀, q̇, g_b, ω_b, v_cmd</text>
      <text x="125" y="130" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#5A5D62">prev_action, foot_contact</text>

      <line x1="234" y1="111" x2="262" y2="111" stroke="#F2541B" stroke-width="2"/>
      <polygon points="267,111 260,107 260,115" fill="#F2541B"/>

      <rect x="267" y="74" width="204" height="74" rx="8" fill="#FBE8E1" stroke="#F2541B" stroke-width="1.5"/>
      <text x="369" y="96" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#C93B08">PPO / SAC Actor</text>
      <text x="369" y="114" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#262626">Δq PD position offsets</text>
      <text x="369" y="130" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#5A5D62">q_tgt = q_def + scale·a_t</text>

      <line x1="471" y1="111" x2="499" y2="111" stroke="#4D6310" stroke-width="2"/>
      <polygon points="504,111 497,107 497,115" fill="#4D6310"/>

      <rect x="504" y="74" width="220" height="74" rx="8" fill="#EDF3DB" stroke="#4D6310"/>
      <text x="614" y="96" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#4D6310">MuJoCo / Isaac Lab + DR</text>
      <text x="614" y="114" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#262626">μ, mass, Kp, push, latency</text>
      <text x="614" y="130" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#4D6310">250–500 Hz inner PD loop</text>

      <text x="370" y="168" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#5A5D62">R = +upright +vel_track +z_com −energy −action_rate −foot_slip −fall</text>
    </svg>
  `;
}

export function svgPart8BalanceDashboard(): string {
  return `
    <svg viewBox="0 0 740 220" role="img" aria-label="PySide6 balance cockpit displaying live support polygon CoM ZMP view, Push force button, fall-probability gauge, joint torque bars, and Classical versus RL selector">
      <rect x="1" y="1" width="738" height="218" rx="10" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#9EA3A8">ILLUSTRATION · PART 8 PYSIDE6 BALANCE COCKPIT (LIVE POLYGON + PUSH + FALL GAUGE + POLICY)</text>

      <!-- Left: Support Polygon Live View -->
      <rect x="16" y="30" width="238" height="176" rx="7" fill="#23262A" stroke="#3A3D42"/>
      <text x="26" y="46" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#EAEBEC">SUPPORT POLYGON · CoM · ZMP</text>
      <rect x="64" y="72" width="38" height="92" rx="4" fill="#2A3A1E" stroke="#A4C639" stroke-width="1.5"/>
      <rect x="168" y="72" width="38" height="92" rx="4" fill="#2A3A1E" stroke="#A4C639" stroke-width="1.5"/>
      <polygon points="64,72 206,72 206,164 64,164" fill="#A4C639" fill-opacity="0.10" stroke="#A4C639" stroke-dasharray="3 2"/>
      <circle cx="144" cy="112" r="7" fill="#F2541B"/>
      <text x="144" y="100" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#FF8254">CoM</text>
      <circle cx="158" cy="126" r="5" fill="#90D4F7"/>
      <text x="168" y="138" font-family="JetBrains Mono, monospace" font-size="7" fill="#90D4F7">ZMP</text>
      <text x="135" y="192" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#A4C639">Margin: +4.8 cm (SAFE)</text>

      <!-- Middle: Torque Bars & Fall Gauge -->
      <rect x="268" y="30" width="244" height="176" rx="7" fill="#23262A" stroke="#3A3D42"/>
      <text x="278" y="46" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#EAEBEC">FALL PROBABILITY &amp; LEG TORQUES</text>
      <text x="280" y="64" font-family="JetBrains Mono, monospace" font-size="7.8" font-weight="700" fill="#A4C639">p_fall (0.5 s): 24% · LOW RISK</text>
      <rect x="280" y="70" width="218" height="12" rx="4" fill="#34383E"/>
      <rect x="280" y="70" width="54" height="12" rx="4" fill="#A4C639"/>

      <text x="280" y="106" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#EAEBEC">L_Hip</text>
      <rect x="326" y="98" width="160" height="9" rx="2" fill="#34383E"/><rect x="326" y="98" width="92" height="9" rx="2" fill="#90D4F7"/>
      <text x="280" y="128" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#EAEBEC">L_Knee</text>
      <rect x="326" y="120" width="160" height="9" rx="2" fill="#34383E"/><rect x="326" y="120" width="118" height="9" rx="2" fill="#F2541B"/>
      <text x="280" y="150" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#EAEBEC">L_Ank</text>
      <rect x="326" y="142" width="160" height="9" rx="2" fill="#34383E"/><rect x="326" y="142" width="108" height="9" rx="2" fill="#A4C639"/>
      <text x="280" y="172" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#EAEBEC">R_Ank</text>
      <rect x="326" y="164" width="160" height="9" rx="2" fill="#34383E"/><rect x="326" y="164" width="84" height="9" rx="2" fill="#A4C639"/>

      <!-- Right: Policy Selector & Push Button -->
      <rect x="524" y="30" width="200" height="176" rx="7" fill="#23262A" stroke="#3A3D42"/>
      <text x="534" y="46" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#EAEBEC">CONTROLLER &amp; PUSH TOOL</text>
      <rect x="536" y="60" width="84" height="26" rx="4" fill="#34383E" stroke="#9EA3A8"/>
      <text x="578" y="76" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#9EA3A8">Classical</text>
      <rect x="626" y="60" width="84" height="26" rx="4" fill="#2A3A1E" stroke="#A4C639"/>
      <text x="668" y="76" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" font-weight="700" fill="#A4C639">RL Acrobat</text>

      <text x="536" y="112" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#EAEBEC">Force: 135 N · Dir: 0° (+X)</text>
      <line x1="536" y1="126" x2="710" y2="126" stroke="#5A5D62" stroke-width="3"/>
      <circle cx="634" cy="126" r="6" fill="#F2541B"/>

      <rect x="536" y="150" width="174" height="36" rx="6" fill="#F2541B"/>
      <text x="623" y="172" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="800" fill="#FFFFFF">PUSH ROBOT (/push)</text>
    </svg>
  `;
}

export function svgPart9MiniHumanoidWiring(): string {
  return `
    <svg viewBox="0 0 740 206" role="img" aria-label="Part 9 mini-humanoid wiring blocks on overhead safety harness alongside Sim versus Real push-response chart">
      <rect x="1" y="1" width="738" height="204" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="18" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · PART 9 MINI-HUMANOID WIRING BLOCKS + HARNESS &amp; SIM-VS-REAL CHART</text>

      <!-- Wiring blocks -->
      <rect x="16" y="30" width="360" height="162" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="196" y="48" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">3-Rung Wiring + Overhead Safety Harness</text>

      <rect x="28" y="62" width="102" height="44" rx="5" fill="#262626"/>
      <text x="79" y="81" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#EAEBEC">ESP32 / Pi 5</text>
      <text x="79" y="96" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.8" fill="#A4C639">I2C + 1 Mbps UART</text>

      <rect x="146" y="62" width="104" height="44" rx="5" fill="#2E3C49"/>
      <text x="198" y="81" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#90D4F7">BNO085 IMU</text>
      <text x="198" y="96" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.8" fill="#EAEBEC">Torso @ ≥200 Hz</text>

      <rect x="266" y="62" width="98" height="44" rx="5" fill="#EDF3DB" stroke="#4D6310"/>
      <text x="315" y="81" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#4D6310">HX711 / FSR</text>
      <text x="315" y="96" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.8" fill="#262626">Foot CoP / ZMP</text>

      <rect x="28" y="122" width="194" height="28" rx="5" fill="#C93B08"/>
      <text x="125" y="140" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" font-weight="700" fill="#FFFFFF">PSU → 8A Fuse → Hard E-STOP</text>
      <rect x="234" y="122" width="130" height="28" rx="5" fill="#262626"/>
      <text x="299" y="140" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#A4C639">12–17 Bus Servos</text>
      <text x="196" y="176" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#C93B08">MANDATORY OVERHEAD BUNGEE HARNESS (Rung 3)</text>

      <!-- Sim-vs-Real Chart -->
      <rect x="392" y="30" width="332" height="162" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="558" y="48" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">Sim vs. Real Gentle Push Tilt</text>
      <line x1="422" y1="156" x2="704" y2="156" stroke="#5A5D62" stroke-width="1"/>
      <line x1="422" y1="62" x2="422" y2="156" stroke="#5A5D62" stroke-width="1"/>
      <path d="M 426 150 Q 480 96 540 124 T 700 148" fill="none" stroke="#4D6310" stroke-width="2.2" stroke-dasharray="4 2"/>
      <path d="M 426 150 Q 496 74 568 118 T 700 142" fill="none" stroke="#C93B08" stroke-width="2.4"/>
      <text x="560" y="84" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#C93B08">Real Rig (+28 ms delay)</text>
      <text x="558" y="138" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#4D6310">Calibrated Sim</text>
      <text x="563" y="176" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#5A5D62">Time After Gentle Nudge (0 → 1.2 s)</text>
    </svg>
  `;
}

export function svgPart10IsaacLabParallel(): string {
  const dots = Array.from({ length: 18 }, (_, i) => {
    const col = i % 6;
    const row = Math.floor(i / 6);
    const x = 44 + col * 36;
    const y = 70 + row * 28;
    const color = (i % 5 === 0) ? '#F2541B' : '#A4C639';
    return `<rect x="${x}" y="${y}" width="26" height="18" rx="3" fill="${color}" fill-opacity="0.28" stroke="${color}"/>`;
  }).join('');

  return `
    <svg viewBox="0 0 740 184" role="img" aria-label="Isaac Lab parallel humanoid environments training Unitree G1 across rough terrain with rsl_rl, skrl, or SB3 followed by MuJoCo sim2sim check">
      <rect x="1" y="1" width="738" height="182" rx="10" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#9EA3A8">ILLUSTRATION · PART 10 ISAAC LAB PARALLEL HUMANOID ENVS (G1 / H1) + MUJOCO SIM2SIM CHECK</text>

      <rect x="16" y="32" width="256" height="136" rx="7" fill="#23262A" stroke="#A4C639"/>
      <text x="144" y="50" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#A4C639">4,096 Parallel G1 / H1 Envs</text>
      ${dots}
      <text x="144" y="158" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#9EA3A8">Flat · Slopes · Rough · Random Pushes</text>

      <line x1="272" y1="100" x2="298" y2="100" stroke="#A4C639" stroke-width="2"/>
      <polygon points="303,100 296,96 296,104" fill="#A4C639"/>

      <rect x="303" y="32" width="224" height="136" rx="7" fill="#23262A" stroke="#90D4F7"/>
      <text x="415" y="50" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#90D4F7">Verified Tasks &amp; RL Libs</text>
      <text x="415" y="72" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.1" fill="#EAEBEC">Isaac-Velocity-Rough-G1-v0</text>
      <text x="415" y="88" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.1" fill="#EAEBEC">Isaac-Velocity-Flat-G1-v0</text>
      <text x="415" y="104" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.1" fill="#EAEBEC">Isaac-Velocity-Rough-H1-v0</text>
      <text x="415" y="128" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#A4C639">rsl_rl (best) · skrl · sb3</text>
      <text x="415" y="148" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#FF8254">Export acrobat_g1.onnx</text>

      <line x1="527" y1="100" x2="553" y2="100" stroke="#F2541B" stroke-width="2"/>
      <polygon points="558,100 551,96 551,104" fill="#F2541B"/>

      <rect x="558" y="32" width="166" height="136" rx="7" fill="#2A3A1E" stroke="#A4C639"/>
      <text x="641" y="52" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#EAEBEC">MuJoCo Parity</text>
      <text x="641" y="78" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#A4C639">sim2sim_check PASS</text>
      <text x="641" y="98" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.1" fill="#EAEBEC">Unseen Rough Terrain</text>
      <text x="641" y="116" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.1" fill="#EAEBEC">8-Dir Push Sweep</text>
      <text x="641" y="142" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.1" fill="#90D4F7">→ Survival Chart PDF</text>
    </svg>
  `;
}

export function svgPushSurvivalPolarChart(): string {
  // 8 compass directions centered at (215, 126), max radius = 84 px == 200 N
  const cx = 215;
  const cy = 126;
  const maxR = 84;
  const angles = [0, 45, 90, 135, 180, 225, 270, 315];
  const baseVals = [132, 118, 104, 96, 92, 98, 106, 120];
  const rlVals = [188, 174, 162, 148, 144, 150, 164, 176];
  const labels = ['0° +X', '45°', '90° +Y', '135°', '180° −X', '225°', '270° −Y', '315°'];

  const toPt = (val: number, deg: number) => {
    const r = (val / 200) * maxR;
    const rad = ((deg - 90) * Math.PI) / 180;
    return `${(cx + r * Math.cos(rad)).toFixed(1)},${(cy + r * Math.sin(rad)).toFixed(1)}`;
  };
  const basePoly = baseVals.map((v, i) => toPt(v, angles[i])).join(' ');
  const rlPoly = rlVals.map((v, i) => toPt(v, angles[i])).join(' ');

  const spokes = angles
    .map((deg, i) => {
      const rad = ((deg - 90) * Math.PI) / 180;
      const x2 = cx + maxR * Math.cos(rad);
      const y2 = cy + maxR * Math.sin(rad);
      const lx = cx + (maxR + 18) * Math.cos(rad);
      const ly = cy + (maxR + 14) * Math.sin(rad) + 3;
      return `<line x1="${cx}" y1="${cy}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="#C8CACD" stroke-width="1"/>
              <text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.8" fill="#5A5D62">${labels[i]}</text>`;
    })
    .join('');

  return `
    <svg viewBox="0 0 740 242" role="img" aria-label="Unique Portfolio Deliverable: Push Test Survival Chart comparing max push force in Newtons survived across 8 directions for Baseline LIPM versus RL Acrobat">
      <rect x="1" y="1" width="738" height="240" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="18" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · UNIQUE DELIVERABLE: "PUSH TEST VIDEO + SURVIVAL CHART" (MAX PUSH N VS. DIRECTION)</text>

      <!-- Radar Polar Chart -->
      <rect x="18" y="30" width="394" height="196" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <circle cx="${cx}" cy="${cy}" r="84" fill="none" stroke="#C8CACD" stroke-dasharray="3 2"/>
      <circle cx="${cx}" cy="${cy}" r="56" fill="none" stroke="#C8CACD" stroke-dasharray="3 2"/>
      <circle cx="${cx}" cy="${cy}" r="28" fill="none" stroke="#C8CACD" stroke-dasharray="3 2"/>
      ${spokes}
      <polygon points="${rlPoly}" fill="#A4C639" fill-opacity="0.32" stroke="#4D6310" stroke-width="2.2"/>
      <polygon points="${basePoly}" fill="#F2541B" fill-opacity="0.28" stroke="#C93B08" stroke-width="2"/>
      <text x="215" y="48" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.6" fill="#5A5D62">200 N</text>

      <!-- Right Summary Legend & Video Storyboard -->
      <rect x="428" y="30" width="296" height="196" rx="8" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="442" y="52" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#EAEBEC">Survival Summary (0.15 s Pulse)</text>
      <rect x="442" y="66" width="14" height="10" rx="2" fill="#F2541B"/>
      <text x="464" y="75" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#FF8254">Baseline LIPM+ICP: 92–132 N</text>
      <rect x="442" y="88" width="14" height="10" rx="2" fill="#A4C639"/>
      <text x="464" y="97" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#A4C639">RL Acrobat Policy: 144–188 N</text>

      <text x="442" y="128" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#90D4F7">Push Test Video Checklist:</text>
      <text x="442" y="146" font-family="JetBrains Mono, monospace" font-size="7.1" fill="#EAEBEC">1. Side-by-side 135 N +X shove</text>
      <text x="442" y="162" font-family="JetBrains Mono, monospace" font-size="7.1" fill="#EAEBEC">2. Weakest heel push (−X, 180°)</text>
      <text x="442" y="178" font-family="JetBrains Mono, monospace" font-size="7.1" fill="#EAEBEC">3. Rough slope + sample carry</text>
      <text x="442" y="206" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#A4C639">Average Survival Gain: +51% Push Force</text>
    </svg>
  `;
}
