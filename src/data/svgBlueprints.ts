// Pure inline SVG blueprint illustrations for Mobile Robot Task – Obstacle Avoidance.
// Every diagram is explicitly labelled "Illustration" and uses zero external images.

export function svgHeaderRobotMotif(): string {
  return `<svg viewBox="0 0 264 118" width="264" height="118" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Minimalist line-art two-wheel mobile robot with orange LED and sensor waves">
  <defs>
    <linearGradient id="chassisMetal" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#C8CACD"/>
      <stop offset="50%" stop-color="#9EA3A8"/>
      <stop offset="100%" stop-color="#767B82"/>
    </linearGradient>
    <pattern id="hdrGrid" width="12" height="12" patternUnits="userSpaceOnUse">
      <path d="M 12 0 L 0 0 0 12" fill="none" stroke="#C8CACD" stroke-width="0.6"/>
    </pattern>
  </defs>

  <rect x="2" y="2" width="260" height="114" rx="8" fill="url(#hdrGrid)" opacity="0.55" stroke="#C8CACD" stroke-width="1"/>

  <!-- Top-down 2-wheel diff-drive box robot (facing right) -->
  <g transform="translate(28, 22)">
    <!-- Left and right wheels -->
    <rect x="28" y="4" width="34" height="10" rx="3" fill="#262626" stroke="#9EA3A8" stroke-width="1"/>
    <rect x="28" y="60" width="34" height="10" rx="3" fill="#262626" stroke="#9EA3A8" stroke-width="1"/>
    <!-- Rear ball caster -->
    <circle cx="14" cy="37" r="6" fill="#9EA3A8" stroke="#262626" stroke-width="1.2"/>

    <!-- Robot box body -->
    <rect x="16" y="14" width="66" height="46" rx="8" fill="#E4E5E7" stroke="#262626" stroke-width="2"/>
    <rect x="24" y="21" width="50" height="32" rx="4" fill="url(#chassisMetal)" fill-opacity="0.35" stroke="#9EA3A8" stroke-width="1"/>

    <!-- 360 Lidar puck on top -->
    <circle cx="49" cy="37" r="11" fill="#262626" stroke="#9EA3A8" stroke-width="1.3"/>
    <circle cx="49" cy="37" r="4.5" fill="#3A3D42" stroke="#F2541B" stroke-width="1.2"/>

    <!-- Front ultrasonic sensor bar -->
    <rect x="78" y="29" width="7" height="16" rx="2" fill="#262626"/>
    <!-- Small orange status LED -->
    <circle cx="67" cy="25" r="2.6" fill="#F2541B"/>
    <!-- Forward arrow -->
    <polygon points="88,37 82,33 82,41" fill="#F2541B"/>

    <!-- Ultrasonic / lidar sensor wave arcs -->
    <path d="M 96 27 A 18 18 0 0 1 96 47" fill="none" stroke="#F2541B" stroke-width="2" stroke-linecap="round"/>
    <path d="M 106 20 A 28 28 0 0 1 106 54" fill="none" stroke="#F2541B" stroke-width="1.6" stroke-linecap="round" opacity="0.75"/>
    <path d="M 116 13 A 38 38 0 0 1 116 61" fill="none" stroke="#4D6310" stroke-width="1.4" stroke-dasharray="3 2" stroke-linecap="round"/>

    <!-- Target wall segment -->
    <rect x="136" y="10" width="12" height="54" rx="2" fill="#262626" opacity="0.88"/>
    <line x1="136" y1="10" x2="148" y2="64" stroke="#9EA3A8" stroke-width="0.8" opacity="0.4"/>
    <circle cx="136" cy="37" r="3" fill="#F2541B"/>

    <text x="49" y="84" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#4A4D52">tiny_bot · 2W + CASTER</text>
    <text x="142" y="84" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#C93B08">0.50 m</text>
  </g>
</svg>`;
}

export function svgBigPictureMindMap(): string {
  return `<svg viewBox="0 0 700 268" width="700" height="268" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mind map showing the robot in the center with 5 branches: Sense, Think, Move, Gazebo, and RViz">
  <defs>
    <marker id="mmArrowOrange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#F2541B"/>
    </marker>
    <marker id="mmArrowDark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#4A4D52"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="700" height="268" rx="8" fill="#EAEBEC" stroke="#C8CACD" stroke-width="1"/>
  <rect x="598" y="8" width="88" height="20" rx="4" fill="#E4E5E7" stroke="#C8CACD"/>
  <text x="642" y="21" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600" fill="#5A5D62">Illustration</text>

  <!-- Connector branches from center (350, 143) -->
  <path d="M 272 126 L 195 84" stroke="#F2541B" stroke-width="1.8" marker-end="url(#mmArrowOrange)"/>
  <path d="M 350 104 L 350 74" stroke="#F2541B" stroke-width="1.8" marker-end="url(#mmArrowOrange)"/>
  <path d="M 428 126 L 505 84" stroke="#F2541B" stroke-width="1.8" marker-end="url(#mmArrowOrange)"/>
  <path d="M 272 160 L 195 204" stroke="#4A4D52" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#mmArrowDark)"/>
  <path d="M 428 160 L 505 204" stroke="#4A4D52" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#mmArrowDark)"/>

  <!-- Top flow hint arrows between Sense -> Think -> Move -->
  <path d="M 206 60 L 250 60" stroke="#4D6310" stroke-width="1.5" marker-end="url(#mmArrowDark)"/>
  <path d="M 450 60 L 494 60" stroke="#4D6310" stroke-width="1.5" marker-end="url(#mmArrowDark)"/>

  <!-- Center Node: Robot -->
  <rect x="266" y="106" width="168" height="74" rx="12" fill="#262626" stroke="#F2541B" stroke-width="2"/>
  <circle cx="282" cy="122" r="4" fill="#F2541B"/>
  <text x="350" y="132" text-anchor="middle" font-family="Sora, sans-serif" font-size="13" font-weight="700" fill="#EAEBEC">tiny_bot</text>
  <text x="350" y="149" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="10.5" fill="#C8CACD">2 Wheels + Sensors</text>
  <text x="350" y="166" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" fill="#A4C639">Avoids walls by itself</text>

  <!-- Branch 1: Sense -->
  <rect x="18" y="36" width="186" height="58" rx="9" fill="#F4F5F6" stroke="#9EA3A8" stroke-width="1.3"/>
  <text x="30" y="55" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#262626">1. Sense (Eyes)</text>
  <text x="30" y="71" font-family="Inter Tight, sans-serif" font-size="10" fill="#4A4D52">Ultrasonic + 360° Lidar</text>
  <text x="30" y="85" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#C93B08">/ultrasonic · /scan</text>

  <!-- Branch 2: Think -->
  <rect x="256" y="32" width="188" height="44" rx="9" fill="#F4F5F6" stroke="#9EA3A8" stroke-width="1.3"/>
  <text x="350" y="50" text-anchor="middle" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#262626">2. Think (Brain)</text>
  <text x="350" y="66" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="10" fill="#4A4D52">Simple if-else in Python</text>

  <!-- Branch 3: Move -->
  <rect x="496" y="36" width="186" height="58" rx="9" fill="#F4F5F6" stroke="#9EA3A8" stroke-width="1.3"/>
  <text x="508" y="55" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#262626">3. Move (Wheels)</text>
  <text x="508" y="71" font-family="Inter Tight, sans-serif" font-size="10" fill="#4A4D52">Go forward or turn</text>
  <text x="508" y="85" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#C93B08">/cmd_vel (Twist)</text>

  <!-- Branch 4: Gazebo -->
  <rect x="18" y="190" width="212" height="58" rx="9" fill="#E4E5E7" stroke="#9EA3A8" stroke-width="1.3"/>
  <text x="30" y="209" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#262626">4. Gazebo (Real World)</text>
  <text x="30" y="225" font-family="Inter Tight, sans-serif" font-size="10" fill="#4A4D52">8×8 m walled room + 5 blocks</text>
  <text x="30" y="239" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#4D6310">Physics + gravity + crashes</text>

  <!-- Branch 5: RViz -->
  <rect x="470" y="190" width="212" height="58" rx="9" fill="#E4E5E7" stroke="#9EA3A8" stroke-width="1.3"/>
  <text x="482" y="209" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#262626">5. RViz2 (Robot Eyes)</text>
  <text x="482" y="225" font-family="Inter Tight, sans-serif" font-size="10" fill="#4A4D52">Shows only what robot senses</text>
  <text x="482" y="239" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#C93B08">Orange dots on walls</text>
</svg>`;
}

export function svgSenseThinkLoop(): string {
  return `<svg viewBox="0 0 700 132" width="700" height="132" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Simple 4-step Sense-Think-Move loop flowchart">
  <defs>
    <marker id="lpArrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#262626"/>
    </marker>
    <marker id="lpOrange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#F2541B"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="700" height="132" rx="8" fill="#EAEBEC" stroke="#C8CACD" stroke-width="1"/>
  <rect x="598" y="8" width="88" height="18" rx="4" fill="#E4E5E7" stroke="#C8CACD"/>
  <text x="642" y="20" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600" fill="#5A5D62">Illustration</text>

  <!-- Step 1: Read sensor -->
  <rect x="18" y="34" width="136" height="52" rx="8" fill="#262626"/>
  <text x="86" y="56" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#EAEBEC">1. Read Sensor</text>
  <text x="86" y="73" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#C8CACD">Check wall distance</text>

  <line x1="154" y1="60" x2="188" y2="60" stroke="#262626" stroke-width="1.6" marker-end="url(#lpArrow)"/>

  <!-- Step 2: Decision -->
  <rect x="194" y="30" width="150" height="60" rx="8" fill="#F6DFD6" stroke="#F2541B" stroke-width="1.6"/>
  <text x="269" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#262626">2. Something</text>
  <text x="269" y="69" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#C93B08">close (&lt; 0.5 m)?</text>

  <!-- YES branch -->
  <path d="M 344 46 L 408 34" stroke="#F2541B" stroke-width="1.7" marker-end="url(#lpOrange)"/>
  <text x="376" y="33" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#C93B08">YES</text>
  <rect x="414" y="14" width="152" height="40" rx="7" fill="#F4F5F6" stroke="#F2541B" stroke-width="1.4"/>
  <text x="490" y="32" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">Turn away!</text>
  <text x="490" y="46" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#5A5D62">linear=0, angular=0.7</text>

  <!-- NO branch -->
  <path d="M 344 74 L 408 86" stroke="#4D6310" stroke-width="1.7" marker-end="url(#lpArrow)"/>
  <text x="376" y="94" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#4D6310">NO</text>
  <rect x="414" y="68" width="152" height="40" rx="7" fill="#EDF3DB" stroke="#A4C639" stroke-width="1.4"/>
  <text x="490" y="86" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">Drive straight!</text>
  <text x="490" y="100" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#4D6310">linear=0.25, angular=0</text>

  <!-- Repeat loop back -->
  <path d="M 566 34 L 586 34 L 586 116 L 86 116 L 86 92" fill="none" stroke="#4A4D52" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#lpArrow)"/>
  <path d="M 566 88 L 586 88" fill="none" stroke="#4A4D52" stroke-width="1.4" stroke-dasharray="4 3"/>
  <rect x="266" y="106" width="154" height="18" rx="4" fill="#EAEBEC"/>
  <text x="343" y="118" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600" fill="#4A4D52">Repeat 10 times every second</text>
</svg>`;
}

export function svgSystemArchitecture(): string {
  return `<svg viewBox="0 0 700 220" width="700" height="220" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="System architecture diagram showing Gazebo, ros_gz_bridge, Python avoider node, and RViz2">
  <defs>
    <marker id="sysDark" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#262626"/>
    </marker>
    <marker id="sysOrange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#F2541B"/>
    </marker>
  </defs>

  <rect x="0" y="0" width="700" height="220" rx="8" fill="#EAEBEC" stroke="#C8CACD" stroke-width="1"/>
  <rect x="598" y="10" width="88" height="20" rx="4" fill="#E4E5E7" stroke="#C8CACD"/>
  <text x="642" y="23" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600" fill="#5A5D62">Illustration</text>

  <!-- Gazebo Fortress Box -->
  <rect x="18" y="34" width="174" height="154" rx="10" fill="#F4F5F6" stroke="#9EA3A8" stroke-width="1.5"/>
  <text x="105" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#262626">Gazebo Fortress</text>
  <text x="105" y="68" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#5A5D62">arena_obstacle.sdf</text>

  <rect x="30" y="78" width="150" height="28" rx="5" fill="#E4E5E7" stroke="#C8CACD"/>
  <text x="105" y="95" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="9.5" font-weight="600" fill="#262626">Front + 360° Sensors</text>

  <rect x="30" y="112" width="150" height="28" rx="5" fill="#E4E5E7" stroke="#C8CACD"/>
  <text x="105" y="129" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="9.5" font-weight="600" fill="#262626">Odom + TF (Pose_V)</text>

  <rect x="30" y="146" width="150" height="30" rx="5" fill="#262626"/>
  <text x="105" y="165" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="9.5" font-weight="600" fill="#EAEBEC">DiffDrive Wheels</text>

  <!-- ros_gz_bridge Box -->
  <rect x="262" y="42" width="150" height="138" rx="10" fill="#262626" stroke="#F2541B" stroke-width="1.5"/>
  <text x="337" y="64" text-anchor="middle" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#EAEBEC">ros_gz_bridge</text>
  <text x="337" y="79" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#9EA3A8">parameter_bridge</text>
  <line x1="278" y1="90" x2="396" y2="90" stroke="#4A4D52" stroke-width="1"/>
  <text x="337" y="109" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#C8CACD">[ GZ → ROS 2</text>
  <text x="337" y="123" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="9" fill="#9EA3A8">LaserScan · Odom · TF</text>
  <line x1="278" y1="134" x2="396" y2="134" stroke="#4A4D52" stroke-width="1"/>
  <text x="337" y="152" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#F2541B">] ROS 2 → GZ</text>
  <text x="337" y="166" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="9" fill="#9EA3A8">Twist velocity cmds</text>

  <!-- Python Avoider Node -->
  <rect x="498" y="34" width="184" height="74" rx="10" fill="#F4F5F6" stroke="#F2541B" stroke-width="1.5"/>
  <circle cx="513" cy="50" r="4" fill="#F2541B"/>
  <text x="596" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#262626">Your Python Node</text>
  <text x="590" y="72" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#4A4D52">ultrasonic_avoider.py</text>
  <text x="590" y="88" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#4A4D52">or lidar_avoider.py</text>

  <!-- RViz2 Box -->
  <rect x="498" y="128" width="184" height="62" rx="10" fill="#E4E5E7" stroke="#9EA3A8" stroke-width="1.4"/>
  <circle cx="513" cy="145" r="4" fill="#A4C639" stroke="#4D6310" stroke-width="1"/>
  <text x="594" y="149" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#262626">RViz2 Viewer</text>
  <text x="590" y="166" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="9.5" fill="#4A4D52">LaserScan dots + TF tree</text>
  <text x="590" y="180" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#4D6310">Fixed Frame: odom</text>

  <!-- Arrows Gazebo <-> Bridge -->
  <line x1="192" y1="92" x2="256" y2="92" stroke="#262626" stroke-width="1.6" marker-end="url(#sysDark)"/>
  <line x1="192" y1="126" x2="256" y2="126" stroke="#262626" stroke-width="1.6" marker-end="url(#sysDark)"/>
  <line x1="262" y1="162" x2="198" y2="162" stroke="#F2541B" stroke-width="1.8" marker-end="url(#sysOrange)"/>
  <text x="227" y="155" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="600" fill="#C93B08">/cmd_vel</text>

  <!-- Arrows Bridge -> Python Node & Node -> Bridge -->
  <path d="M 412 68 L 492 68" stroke="#262626" stroke-width="1.6" marker-end="url(#sysDark)"/>
  <text x="454" y="61" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#262626">/scan, /ultrasonic</text>

  <path d="M 498 92 L 418 92" stroke="#F2541B" stroke-width="1.8" marker-end="url(#sysOrange)"/>
  <text x="456" y="106" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="600" fill="#C93B08">/cmd_vel</text>

  <!-- Arrow Bridge -> RViz2 -->
  <path d="M 412 152 L 492 152" stroke="#262626" stroke-width="1.6" marker-end="url(#sysDark)"/>
  <text x="454" y="144" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#4A4D52">/scan + /tf</text>
</svg>`;
}

export function svgArenaTopDownMap(): string {
  return `<svg viewBox="0 0 340 272" width="340" height="272" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Top-down map of the 8 by 8 meter walled Gazebo arena with 5 obstacles and tiny_bot at the center">
  <defs>
    <pattern id="arenaGrid" width="25" height="25" patternUnits="userSpaceOnUse">
      <path d="M 25 0 L 0 0 0 25" fill="none" stroke="#D1D3D6" stroke-width="0.7"/>
    </pattern>
  </defs>

  <rect x="0" y="0" width="340" height="272" rx="8" fill="#EAEBEC" stroke="#C8CACD" stroke-width="1"/>
  <text x="14" y="20" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#262626">Top-Down Arena Map (8 m × 8 m)</text>
  <rect x="256" y="7" width="72" height="17" rx="4" fill="#E4E5E7" stroke="#C8CACD"/>
  <text x="292" y="18.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="600" fill="#5A5D62">Illustration</text>

  <!-- 8m x 8m Arena scaled: 25px = 1m => 200x200 box at (38, 40) -->
  <!-- Center (0,0) = (138, 140). +x right, +y up -->
  <rect x="38" y="40" width="200" height="200" fill="url(#arenaGrid)" stroke="#262626" stroke-width="4.5"/>

  <!-- Axis ticks -->
  <text x="38" y="255" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#5A5D62">-4m</text>
  <text x="138" y="255" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#5A5D62">0m</text>
  <text x="238" y="255" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#5A5D62">+4m</text>
  <text x="28" y="46" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="8" fill="#5A5D62">+4</text>
  <text x="28" y="143" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="8" fill="#5A5D62">0</text>
  <text x="28" y="241" text-anchor="end" font-family="JetBrains Mono, monospace" font-size="8" fill="#5A5D62">-4</text>

  <!-- 5 Obstacles -->
  <!-- 1. pillar_ne (1.6, 1.4) -> (178, 105) r=8.75 -->
  <circle cx="178" cy="105" r="9.5" fill="#9EA3A8" stroke="#262626" stroke-width="1.4"/>
  <!-- 2. crate_nw (-1.7, 1.5) -> (95.5, 102.5) 20x20 -->
  <rect x="85" y="92" width="20" height="20" rx="2" fill="#9EA3A8" stroke="#262626" stroke-width="1.4"/>
  <!-- 3. crate_se (1.8, -1.6) -> (183, 180) 22x17 -->
  <rect x="172" y="171" width="22" height="18" rx="2" fill="#9EA3A8" stroke="#262626" stroke-width="1.4"/>
  <!-- 4. pillar_sw (-1.6, -1.5) -> (98, 177.5) r=8.75 -->
  <circle cx="98" cy="177" r="9.5" fill="#9EA3A8" stroke="#262626" stroke-width="1.4"/>
  <!-- 5. crate_north (0.0, 2.6) -> (138, 75) 25x15 -->
  <rect x="125" y="67" width="26" height="16" rx="2" fill="#9EA3A8" stroke="#262626" stroke-width="1.4"/>

  <!-- Spawned Robot tiny_bot at (0,0) = (138, 140) -->
  <circle cx="138" cy="140" r="22" fill="none" stroke="#F2541B" stroke-width="1" stroke-dasharray="3 2"/>
  <rect x="129" y="133" width="18" height="14" rx="3" fill="#262626"/>
  <polygon points="151,140 146,137 146,143" fill="#F2541B"/>
  <text x="138" y="174" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#C93B08">tiny_bot (0, 0)</text>

  <!-- Legend -->
  <g transform="translate(248, 52)">
    <rect x="0" y="0" width="80" height="114" rx="6" fill="#E4E5E7" stroke="#C8CACD"/>
    <text x="8" y="16" font-family="Sora, sans-serif" font-size="9" font-weight="700" fill="#262626">Legend</text>
    <rect x="8" y="26" width="14" height="4" fill="#262626"/>
    <text x="27" y="31" font-family="Inter Tight, sans-serif" font-size="8.5" fill="#4A4D52">Arena wall</text>
    <rect x="9" y="42" width="12" height="10" rx="1.5" fill="#9EA3A8" stroke="#262626"/>
    <text x="27" y="51" font-family="Inter Tight, sans-serif" font-size="8.5" fill="#4A4D52">3 Boxes</text>
    <circle cx="15" cy="67" r="5.5" fill="#9EA3A8" stroke="#262626"/>
    <text x="27" y="70" font-family="Inter Tight, sans-serif" font-size="8.5" fill="#4A4D52">2 Pillars</text>
    <rect x="9" y="81" width="12" height="9" rx="2" fill="#262626"/>
    <text x="27" y="89" font-family="Inter Tight, sans-serif" font-size="8.5" fill="#4A4D52">Robot</text>
    <text x="8" y="105" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#C93B08">Spawn clear</text>
  </g>
</svg>`;
}

export function svgMockRvizScreenshot(): string {
  return `<svg viewBox="0 0 420 250" width="420" height="250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mock RViz2 window showing Fixed Frame odom, grid, robot TF frame, and orange LaserScan dots">
  <rect x="0" y="0" width="420" height="250" rx="8" fill="#222426" stroke="#4A4D52" stroke-width="1"/>
  <!-- Window bar -->
  <rect x="0" y="0" width="420" height="24" rx="8" fill="#2D3033"/>
  <rect x="0" y="14" width="420" height="10" fill="#2D3033"/>
  <circle cx="13" cy="12" r="3.5" fill="#F2541B"/>
  <circle cx="25" cy="12" r="3.5" fill="#9EA3A8"/>
  <circle cx="37" cy="12" r="3.5" fill="#A4C639"/>
  <text x="50" y="15" font-family="JetBrains Mono, monospace" font-size="9" fill="#E6E8EB">RViz2 — /scan + /tf</text>
  <rect x="336" y="4" width="74" height="15" rx="3" fill="#35383D" stroke="#6B7076"/>
  <text x="373" y="14" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="600" fill="#EAEBEC">Illustration</text>

  <!-- Left Displays Panel -->
  <rect x="8" y="30" width="136" height="212" rx="4" fill="#2B2E31" stroke="#3F4348"/>
  <text x="16" y="46" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#EAEBEC">Displays</text>
  <line x1="14" y1="52" x2="136" y2="52" stroke="#3F4348"/>
  <text x="16" y="66" font-family="JetBrains Mono, monospace" font-size="8" fill="#9EA3A8">Global Options</text>
  <text x="20" y="80" font-family="JetBrains Mono, monospace" font-size="8" fill="#A4C639">Fixed Frame: odom</text>
  <text x="16" y="100" font-family="JetBrains Mono, monospace" font-size="8" fill="#E6E8EB">☑ Grid (1 m cells)</text>
  <text x="16" y="118" font-family="JetBrains Mono, monospace" font-size="8" fill="#E6E8EB">☑ TF (odom, base)</text>
  <rect x="14" y="128" width="124" height="36" rx="3" fill="#383B3F" stroke="#F2541B" stroke-width="0.9"/>
  <text x="20" y="142" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#F2541B">☑ LaserScan</text>
  <text x="24" y="155" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#E6E8EB">Topic: /scan · 0.05m</text>
  <text x="16" y="182" font-family="JetBrains Mono, monospace" font-size="8" fill="#C8CACD">☑ LaserScan 2</text>
  <text x="24" y="195" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#9EA3A8">Topic: /ultrasonic</text>
  <text x="16" y="226" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#A4C639">Status: OK</text>

  <!-- Right 3D Viewport -->
  <rect x="152" y="30" width="260" height="212" rx="4" fill="#181A1C" stroke="#3F4348"/>
  <!-- Perspective floor grid -->
  <g stroke="#2E3237" stroke-width="0.8">
    <line x1="164" y1="70" x2="400" y2="70"/>
    <line x1="164" y1="100" x2="400" y2="100"/>
    <line x1="164" y1="130" x2="400" y2="130"/>
    <line x1="164" y1="160" x2="400" y2="160"/>
    <line x1="164" y1="190" x2="400" y2="190"/>
    <line x1="195" y1="45" x2="195" y2="230"/>
    <line x1="235" y1="45" x2="235" y2="230"/>
    <line x1="275" y1="45" x2="275" y2="230"/>
    <line x1="315" y1="45" x2="315" y2="230"/>
    <line x1="355" y1="45" x2="355" y2="230"/>
  </g>

  <!-- Robot + TF axes at center (282, 136) -->
  <rect x="272" y="128" width="20" height="16" rx="3" fill="#9EA3A8" stroke="#EAEBEC"/>
  <line x1="282" y1="136" x2="306" y2="136" stroke="#F2541B" stroke-width="2"/>
  <line x1="282" y1="136" x2="282" y2="114" stroke="#A4C639" stroke-width="2"/>
  <text x="282" y="156" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#C8CACD">base_link</text>

  <!-- Orange LaserScan points outlining arena walls & obstacles -->
  <g fill="#F2541B">
    <!-- Top wall dots -->
    <circle cx="182" cy="56" r="2.2"/><circle cx="198" cy="56" r="2.2"/><circle cx="214" cy="56" r="2.2"/><circle cx="230" cy="56" r="2.2"/>
    <circle cx="246" cy="56" r="2.2"/><circle cx="262" cy="56" r="2.2"/><circle cx="304" cy="56" r="2.2"/><circle cx="320" cy="56" r="2.2"/>
    <circle cx="336" cy="56" r="2.2"/><circle cx="352" cy="56" r="2.2"/><circle cx="368" cy="56" r="2.2"/><circle cx="384" cy="56" r="2.2"/>
    <!-- Right wall dots -->
    <circle cx="386" cy="72" r="2.2"/><circle cx="386" cy="88" r="2.2"/><circle cx="386" cy="104" r="2.2"/><circle cx="386" cy="120" r="2.2"/>
    <circle cx="386" cy="152" r="2.2"/><circle cx="386" cy="168" r="2.2"/><circle cx="386" cy="184" r="2.2"/><circle cx="386" cy="200" r="2.2"/>
    <!-- Bottom & left wall dots -->
    <circle cx="182" cy="212" r="2.2"/><circle cx="204" cy="212" r="2.2"/><circle cx="226" cy="212" r="2.2"/><circle cx="248" cy="212" r="2.2"/>
    <circle cx="270" cy="212" r="2.2"/><circle cx="332" cy="212" r="2.2"/><circle cx="354" cy="212" r="2.2"/><circle cx="376" cy="212" r="2.2"/>
    <circle cx="180" cy="74" r="2.2"/><circle cx="180" cy="92" r="2.2"/><circle cx="180" cy="110" r="2.2"/><circle cx="180" cy="164" r="2.2"/>
    <circle cx="180" cy="184" r="2.2"/><circle cx="180" cy="202" r="2.2"/>
    <!-- Obstacle hit clusters -->
    <circle cx="228" cy="102" r="2.5"/><circle cx="235" cy="102" r="2.5"/><circle cx="242" cy="102" r="2.5"/><circle cx="242" cy="108" r="2.5"/>
    <circle cx="328" cy="104" r="2.5"/><circle cx="334" cy="98" r="2.5"/><circle cx="340" cy="104" r="2.5"/>
    <circle cx="332" cy="168" r="2.5"/><circle cx="339" cy="168" r="2.5"/><circle cx="332" cy="175" r="2.5"/>
    <circle cx="274" cy="78" r="2.5"/><circle cx="282" cy="78" r="2.5"/><circle cx="290" cy="78" r="2.5"/>
  </g>
  <text x="162" y="236" font-family="JetBrains Mono, monospace" font-size="8" fill="#F2541B">● /scan rays hitting walls &amp; boxes</text>
</svg>`;
}

export function svgUltrasonicCone(): string {
  return `<svg viewBox="0 0 330 185" width="330" height="185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Phase 1 ultrasonic narrow cone sensing a wall within 0.5 meters">
  <rect x="0" y="0" width="330" height="185" rx="8" fill="#EAEBEC" stroke="#C8CACD"/>
  <text x="14" y="20" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#262626">Phase 1 · Ultrasonic Cone (~15°)</text>
  <rect x="246" y="7" width="72" height="17" rx="4" fill="#E4E5E7" stroke="#C8CACD"/>
  <text x="282" y="18.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="600" fill="#5A5D62">Illustration</text>

  <!-- Robot on left -->
  <rect x="24" y="74" width="50" height="36" rx="6" fill="#262626"/>
  <rect x="28" y="64" width="24" height="8" rx="2" fill="#4A4D52"/>
  <rect x="28" y="112" width="24" height="8" rx="2" fill="#4A4D52"/>
  <rect x="72" y="84" width="7" height="16" rx="2" fill="#F2541B"/>
  <text x="49" y="136" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#262626">tiny_bot</text>

  <!-- 15 deg narrow cone & 5 rays -->
  <polygon points="79,92 246,60 246,124" fill="#F2541B" fill-opacity="0.14" stroke="#F2541B" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="79" y1="92" x2="246" y2="70" stroke="#F2541B" stroke-width="1" opacity="0.6"/>
  <line x1="79" y1="92" x2="246" y2="92" stroke="#F2541B" stroke-width="1.4"/>
  <line x1="79" y1="92" x2="246" y2="114" stroke="#F2541B" stroke-width="1" opacity="0.6"/>

  <!-- 0.5 m threshold arc -->
  <path d="M 162 56 A 84 84 0 0 1 162 128" fill="none" stroke="#4D6310" stroke-width="1.6" stroke-dasharray="3 2"/>
  <text x="162" y="48" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#4D6310">0.50 m stop line</text>

  <!-- Wall / box -->
  <rect x="246" y="48" width="24" height="88" rx="3" fill="#9EA3A8" stroke="#262626" stroke-width="1.5"/>
  <circle cx="246" cy="92" r="3.5" fill="#F2541B"/>
  <text x="280" y="96" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">Wall</text>
  <text x="165" y="166" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#C93B08">min(valid) &lt; 0.5 m → STOP &amp; TURN!</text>
</svg>`;
}

export function svgPhase1FlowAndPath(): string {
  return `<svg viewBox="0 0 340 185" width="340" height="185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Expected Phase 1 bounce path inside the arena">
  <defs>
    <marker id="p1Arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#F2541B"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="340" height="185" rx="8" fill="#EAEBEC" stroke="#C8CACD"/>
  <text x="14" y="20" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#262626">Expected Path · Phase 1 (Bump &amp; Turn)</text>
  <rect x="256" y="7" width="72" height="17" rx="4" fill="#E4E5E7" stroke="#C8CACD"/>
  <text x="292" y="18.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="600" fill="#5A5D62">Illustration</text>

  <!-- Mini arena -->
  <rect x="24" y="34" width="292" height="122" rx="4" fill="#F4F5F6" stroke="#262626" stroke-width="2.5"/>
  <rect x="112" y="54" width="32" height="24" rx="2" fill="#9EA3A8" stroke="#262626"/>
  <circle cx="232" cy="112" r="14" fill="#9EA3A8" stroke="#262626"/>

  <!-- Path: straight until <0.5m, turn in place, straight again -->
  <path d="M 52 104 L 194 104" fill="none" stroke="#F2541B" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#p1Arrow)"/>
  <circle cx="198" cy="104" r="5" fill="#F2541B"/>
  <path d="M 198 104 L 170 66" fill="none" stroke="#F2541B" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#p1Arrow)"/>
  <circle cx="168" cy="63" r="5" fill="#F2541B"/>
  <path d="M 168 63 L 84 128" fill="none" stroke="#4D6310" stroke-width="2" marker-end="url(#p1Arrow)"/>

  <text x="198" y="122" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#C93B08">turn left</text>
  <text x="170" y="172" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="9.5" fill="#4A4D52">Drives straight until &lt; 0.5 m, turns in place, keeps going!</text>
</svg>`;
}

export function svgLidarSlicesRing(): string {
  return `<svg viewBox="0 0 340 225" width="340" height="225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="360 degree Lidar ring split into Left, Front, and Right slices showing index 180 is straight ahead">
  <rect x="0" y="0" width="340" height="225" rx="8" fill="#EAEBEC" stroke="#C8CACD"/>
  <text x="14" y="20" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#262626">360° Lidar Slices (index 180 = Front!)</text>
  <rect x="256" y="7" width="72" height="17" rx="4" fill="#E4E5E7" stroke="#C8CACD"/>
  <text x="292" y="18.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="600" fill="#5A5D62">Illustration</text>

  <!-- Center (170, 126), r = 64 -->
  <!-- Full outer ring (Back sector muted) -->
  <circle cx="170" cy="126" r="64" fill="#E4E5E7" stroke="#9EA3A8" stroke-width="1.2" stroke-dasharray="3 3"/>

  <!-- Left Slice (+30° to +90°, top-left arc facing up = forward) -->
  <path d="M 170 126 L 106 126 A 64 64 0 0 1 138 70.6 Z" fill="#A4C639" fill-opacity="0.28" stroke="#4D6310" stroke-width="1.5"/>
  <!-- Front Slice (-30° to +30°, straight UP) -->
  <path d="M 170 126 L 138 70.6 A 64 64 0 0 1 202 70.6 Z" fill="#F2541B" fill-opacity="0.24" stroke="#F2541B" stroke-width="1.8"/>
  <!-- Right Slice (-90° to -30°, top-right) -->
  <path d="M 170 126 L 202 70.6 A 64 64 0 0 1 234 126 Z" fill="#9EA3A8" fill-opacity="0.32" stroke="#4A4D52" stroke-width="1.5"/>

  <!-- Robot at center facing UP -->
  <rect x="158" y="114" width="24" height="24" rx="4" fill="#262626"/>
  <polygon points="170,105 165,113 175,113" fill="#F2541B"/>

  <!-- Slice labels cleanly outside outer ring -->
  <text x="170" y="51" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#C93B08">FRONT [150..210]</text>
  <text x="58" y="92" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#4D6310">LEFT [210..270]</text>
  <text x="282" y="92" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#262626">RIGHT [90..150]</text>
  <text x="170" y="176" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#5A5D62">BACK (idx 0 / 359, -π / +π)</text>

  <text x="170" y="212" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="9.5" fill="#262626">If FRONT &lt; 0.6 m: pick LEFT if left_min &gt; right_min!</text>
</svg>`;
}

export function svgPhase2FlowAndPath(): string {
  return `<svg viewBox="0 0 340 225" width="340" height="225" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Phase 2 flowchart and smart steering path toward the open side">
  <defs>
    <marker id="p2Arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#4D6310"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="340" height="225" rx="8" fill="#EAEBEC" stroke="#C8CACD"/>
  <text x="14" y="20" font-family="Sora, sans-serif" font-size="11" font-weight="700" fill="#262626">Phase 2 · Smart Steering Decision</text>
  <rect x="256" y="7" width="72" height="17" rx="4" fill="#E4E5E7" stroke="#C8CACD"/>
  <text x="292" y="18.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="600" fill="#5A5D62">Illustration</text>

  <!-- Mini Flowchart on top half -->
  <rect x="18" y="34" width="96" height="32" rx="6" fill="#262626"/>
  <text x="66" y="53" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#EAEBEC">front &lt; 0.6?</text>

  <line x1="114" y1="50" x2="138" y2="50" stroke="#4D6310" stroke-width="1.5" marker-end="url(#p2Arrow)"/>
  <rect x="144" y="34" width="84" height="32" rx="6" fill="#F6DFD6" stroke="#F2541B"/>
  <text x="186" y="48" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#C93B08">left &gt; right?</text>
  <text x="186" y="60" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#4A4D52">compare slices</text>

  <line x1="228" y1="42" x2="248" y2="42" stroke="#4D6310" stroke-width="1.4" marker-end="url(#p2Arrow)"/>
  <rect x="252" y="30" width="72" height="20" rx="4" fill="#EDF3DB" stroke="#A4C639"/>
  <text x="288" y="43" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#4D6310">YES: Left</text>

  <line x1="228" y1="58" x2="248" y2="58" stroke="#262626" stroke-width="1.4" marker-end="url(#p2Arrow)"/>
  <rect x="252" y="54" width="72" height="20" rx="4" fill="#F4F5F6" stroke="#9EA3A8"/>
  <text x="288" y="67" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#262626">NO: Right</text>

  <!-- Expected Smart Path on bottom half -->
  <rect x="22" y="86" width="296" height="114" rx="5" fill="#F4F5F6" stroke="#262626" stroke-width="2"/>
  <rect x="150" y="96" width="38" height="36" rx="2" fill="#9EA3A8" stroke="#262626"/>
  <rect x="150" y="158" width="38" height="30" rx="2" fill="#9EA3A8" stroke="#262626"/>
  <text x="250" y="114" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#4D6310">Open room (2.4 m)</text>
  <text x="106" y="184" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#C93B08">Tight gap</text>

  <!-- Smart green curve choosing the wide open right/top corridor -->
  <path d="M 48 142 C 95 142, 118 142, 134 140 C 166 138, 198 144, 290 124" fill="none" stroke="#4D6310" stroke-width="2.4" marker-end="url(#p2Arrow)"/>
  <circle cx="48" cy="142" r="5" fill="#262626"/>
  <text x="170" y="214" text-anchor="middle" font-family="Inter Tight, sans-serif" font-size="9.5" fill="#4A4D52">Expected path: smoothly picks the wider hallway!</text>
</svg>`;
}

export function svgMockTerminalEcho(): string {
  return `<svg viewBox="0 0 680 182" width="680" height="182" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mock terminal showing ros2 topic echo /cmd_vel and obstacle avoider output">
  <rect x="0" y="0" width="680" height="182" rx="8" fill="#222426" stroke="#3A3D42" stroke-width="1"/>
  <rect x="0" y="0" width="680" height="24" rx="8" fill="#2D3033"/>
  <rect x="0" y="14" width="680" height="10" fill="#2D3033"/>
  <circle cx="14" cy="12" r="4" fill="#F2541B"/>
  <circle cx="28" cy="12" r="4" fill="#9EA3A8"/>
  <circle cx="42" cy="12" r="4" fill="#A4C639"/>
  <text x="58" y="15" font-family="JetBrains Mono, monospace" font-size="9" fill="#C8CACD">student@ubuntu:~/ros2_ws$ ros2 topic echo /cmd_vel --once</text>
  <rect x="582" y="4.5" width="86" height="15" rx="3" fill="#35383D" stroke="#6B7076"/>
  <text x="625" y="15" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="600" fill="#EAEBEC">Illustration</text>

  <g font-family="JetBrains Mono, monospace" font-size="9.8">
    <text x="16" y="44" fill="#A4C639">$ ros2 topic echo /cmd_vel --once</text>
    <text x="16" y="61" fill="#E6E8EB">linear:  {x: 0.0, y: 0.0, z: 0.0}</text>
    <text x="16" y="77" fill="#F2541B">angular: {x: 0.0, y: 0.0, z: 0.7}   # Turning left away from wall!</text>
    <text x="16" y="94" fill="#6B7076">---</text>
    <text x="16" y="112" fill="#E6E8EB">[INFO] [lidar_avoider]: Front=1.42 m (L=2.10, R=1.85) -&gt; GO FORWARD (0.25 m/s)</text>
    <text x="16" y="129" fill="#F2541B">[INFO] [lidar_avoider]: Front=0.46 m (L=2.35, R=0.72) -&gt; TURN LEFT (+0.70 rad/s)</text>
    <text x="16" y="146" fill="#A4C639">[INFO] [lidar_avoider]: Clear again! Front=1.95 m -&gt; GO FORWARD (0.25 m/s)</text>
    <text x="16" y="166" fill="#C8CACD">student@ubuntu:~/ros2_ws$ ▌</text>
  </g>
</svg>`;
}
