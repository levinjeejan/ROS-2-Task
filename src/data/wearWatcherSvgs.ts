export function svgWearHeaderMotif(): string {
  return `
    <svg viewBox="0 0 280 185" width="235" height="155" role="img" aria-label="Minimalist industrial blueprint illustration of the UR5e 6-DoF arm with Robotiq gripper, joint wear indicators, and health gauge">
      <rect x="2" y="2" width="276" height="181" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#5A5D62">ILLUSTRATION · WEAR WATCHER-03</text>

      <!-- Arm Base & J1 -->
      <rect x="44" y="142" width="52" height="14" rx="3" fill="#262626"/>
      <rect x="57" y="124" width="26" height="18" rx="3" fill="#5A5D62"/>
      <!-- J2 Shoulder (highlighted wear ring) -->
      <circle cx="70" cy="122" r="12" fill="#EAEBEC" stroke="#F2541B" stroke-width="2.5"/>
      <circle cx="70" cy="122" r="5" fill="#F2541B"/>
      <text x="34" y="114" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#C93B08">J2</text>

      <!-- Link 1 & J3 Elbow -->
      <line x1="70" y1="122" x2="112" y2="58" stroke="#262626" stroke-width="7" stroke-linecap="round"/>
      <circle cx="112" cy="58" r="9.5" fill="#EAEBEC" stroke="#F2541B" stroke-width="2"/>
      <circle cx="112" cy="58" r="4" fill="#262626"/>
      <text x="98" y="45" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#262626">J3</text>

      <!-- Link 2 & Wrist / Robotiq 2F-85 Gripper -->
      <line x1="112" y1="58" x2="178" y2="74" stroke="#262626" stroke-width="5.5" stroke-linecap="round"/>
      <circle cx="178" cy="74" r="6" fill="#A4C639" stroke="#262626" stroke-width="1.5"/>
      <line x1="178" y1="74" x2="196" y2="90" stroke="#262626" stroke-width="4" stroke-linecap="round"/>
      <!-- 2F-85 Parallel Fingers gripping billet -->
      <path d="M 190 92 L 204 92 M 190 92 L 190 108 M 204 92 L 204 108" fill="none" stroke="#262626" stroke-width="2.2" stroke-linecap="round"/>
      <rect x="193" y="99" width="8" height="10" rx="1.5" fill="#F2541B"/>

      <!-- Reach lever arm callout -->
      <line x1="70" y1="138" x2="197" y2="138" stroke="#5A5D62" stroke-width="1.1" stroke-dasharray="3 2"/>
      <text x="134" y="150" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#5A5D62">r lever · τ = JᵀF</text>

      <!-- Right Mini Health Gauge -->
      <rect x="218" y="38" width="46" height="102" rx="6" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="241" y="52" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#5A5D62">HEALTH</text>
      <rect x="232" y="60" width="18" height="58" rx="3" fill="#D8DADF" stroke="#9EA3A8"/>
      <rect x="234" y="76" width="14" height="40" rx="2" fill="#A4C639"/>
      <text x="241" y="131" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#4D6310">0.84</text>

      <text x="140" y="172" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#4D6310">UR5e + 2F-85 · ENCODER + TORQUE</text>
    </svg>
  `;
}

export function svgWearMindMap(): string {
  return `
    <svg viewBox="0 0 740 245" role="img" aria-label="Mind map uniting joint wear tribology, ROS 2 Humble, Gazebo ur_simulation_gz, MuJoCo ur5e, Jerk-Limited Layout Optimizer, RUL Net, RL Gentle Hands, 4-DoF Endurance Rig, and Isaac Sim + Lab">
      <rect x="1" y="1" width="738" height="243" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · WEAR WATCHER WHOLE-PROJECT MIND MAP</text>

      <rect x="275" y="92" width="190" height="62" rx="10" fill="#262626" stroke="#F2541B" stroke-width="2"/>
      <text x="370" y="114" text-anchor="middle" font-family="Sora, sans-serif" font-size="13" font-weight="700" fill="#EAEBEC">WEAR WATCHER</text>
      <text x="370" y="130" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#A4C639">UR5e + 2F-85 Gripper</text>
      <text x="370" y="143" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#9EA3A8">Locked ROS 2 Contract</text>

      <rect x="18" y="34" width="206" height="48" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="121" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">1. Wear &amp; Multi-World Sim</text>
      <text x="121" y="70" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#5A5D62">10k Python · Fortress · MuJoCo</text>

      <rect x="18" y="99" width="206" height="48" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="121" y="119" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">2. S-Curve + Layout Opt</text>
      <text x="121" y="135" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#5A5D62">MoveIt 2 + Min-Torque Cell</text>

      <rect x="18" y="164" width="206" height="48" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="121" y="184" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">3. RUL Net + Gentle Hands</text>
      <text x="121" y="200" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#C93B08">LSTM Health + Adaptive α RL</text>

      <rect x="516" y="34" width="206" height="48" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="619" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">4. Drag Cockpit &amp; Gauges</text>
      <text x="619" y="70" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#5A5D62">Move Stations · J1..J6 Slider</text>

      <rect x="516" y="99" width="206" height="48" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="619" y="119" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">5. 4-DoF Endurance Rig</text>
      <text x="619" y="135" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#C93B08">INA219 + Temp + Drift Cam</text>

      <rect x="516" y="164" width="206" height="48" rx="8" fill="#EDF3DB" stroke="#4D6310"/>
      <text x="619" y="184" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">6. Isaac Sim + Lab Finale</text>
      <text x="619" y="200" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#4D6310">Maintenance Plan + MuJoCo</text>

      <line x1="224" y1="58" x2="275" y2="108" stroke="#9EA3A8" stroke-width="1.6"/>
      <line x1="224" y1="123" x2="275" y2="123" stroke="#262626" stroke-width="1.8"/>
      <line x1="224" y1="188" x2="275" y2="138" stroke="#F2541B" stroke-width="1.8"/>
      <line x1="465" y1="108" x2="516" y2="58" stroke="#9EA3A8" stroke-width="1.6"/>
      <line x1="465" y1="123" x2="516" y2="123" stroke="#262626" stroke-width="1.8"/>
      <line x1="465" y1="138" x2="516" y2="188" stroke="#4D6310" stroke-width="1.8"/>
    </svg>
  `;
}

export function svgCellLayoutAndReachMap(): string {
  return `
    <svg viewBox="0 0 740 295" role="img" aria-label="Top-down movable Robot Cell layout map paired with the UR5e reachability and manipulability annulus heatmap">
      <rect x="1" y="1" width="738" height="293" rx="10" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#9EA3A8">ILLUSTRATION · RECONFIGURABLE ROBOT CELL MAP + REACHABILITY / MANIPULABILITY HEATMAP</text>

      <!-- LEFT: TOP-DOWN MOVABLE ROBOT CELL -->
      <rect x="16" y="28" width="372" height="252" rx="7" fill="#23262A" stroke="#3A3D42"/>
      <text x="26" y="44" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#EAEBEC">TOP-DOWN CELL LAYOUT (MOVABLE STATIONS + FIXTURE PYLONS)</text>

      <!-- Workspace reach rings centered at (202, 162) -->
      <circle cx="202" cy="162" r="105" fill="none" stroke="#4A4E55" stroke-dasharray="4 3"/>
      <circle cx="202" cy="162" r="72" fill="#A4C639" fill-opacity="0.09" stroke="#A4C639" stroke-width="1.2" stroke-dasharray="3 2"/>
      <circle cx="202" cy="162" r="38" fill="#F2541B" fill-opacity="0.10" stroke="#F2541B" stroke-width="1" stroke-dasharray="3 2"/>
      <text x="202" y="68" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#9EA3A8">MAX REACH r=0.85 m</text>
      <text x="202" y="102" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#A4C639">SWEET SPOT r=0.42–0.58 m</text>

      <!-- Safety Pylon Obstacles -->
      <circle cx="136" cy="134" r="10" fill="#5A5D62" stroke="#EAEBEC"/>
      <text x="136" y="137" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.8" fill="#EAEBEC">PYL1</text>
      <circle cx="268" cy="196" r="10" fill="#5A5D62" stroke="#EAEBEC"/>
      <text x="268" y="199" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.8" fill="#EAEBEC">PYL2</text>

      <!-- Default (Stretched) stations in dim dashed red/orange -->
      <rect x="64" y="218" width="44" height="22" rx="3" fill="none" stroke="#FF8254" stroke-dasharray="3 2"/>
      <text x="86" y="232" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.5" fill="#FF8254">OLD PL-A</text>
      <rect x="292" y="84" width="44" height="22" rx="3" fill="none" stroke="#FF8254" stroke-dasharray="3 2"/>
      <text x="314" y="98" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.5" fill="#FF8254">OLD CONV</text>

      <!-- Optimized Stations inside green sweet-spot arc -->
      <rect x="242" y="104" width="54" height="22" rx="4" fill="#2E3C49" stroke="#90D4F7"/>
      <text x="269" y="118" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#90D4F7">CONVEYOR</text>

      <rect x="248" y="148" width="50" height="22" rx="4" fill="#2E3C49" stroke="#90D4F7"/>
      <text x="273" y="162" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#90D4F7">PICK BIN</text>

      <rect x="172" y="216" width="60" height="22" rx="4" fill="#3B241E" stroke="#F2541B"/>
      <text x="202" y="230" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#FF8254">INSPECT</text>

      <rect x="116" y="184" width="48" height="22" rx="4" fill="#2A3A1E" stroke="#A4C639"/>
      <text x="140" y="198" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#A4C639">PLACE A</text>

      <rect x="120" y="102" width="48" height="22" rx="4" fill="#2A3A1E" stroke="#A4C639"/>
      <text x="144" y="116" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#A4C639">PLACE B</text>

      <!-- Compact Optimized Cycle Arc -->
      <path d="M 244 118 Q 252 142 248 158 Q 232 212 204 215 Q 162 214 146 196 Q 154 148 148 124" fill="none" stroke="#A4C639" stroke-width="2" stroke-dasharray="4 3"/>

      <!-- UR5e Center Base -->
      <circle cx="202" cy="162" r="14" fill="#EAEBEC" stroke="#F2541B" stroke-width="2"/>
      <text x="202" y="165" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" font-weight="700" fill="#1B1D20">UR5e</text>

      <text x="202" y="268" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#9EA3A8">Dash: Old High-Torque Positions · Solid: Optimized Min-Wear Arc</text>

      <!-- RIGHT: REACHABILITY / MANIPULABILITY HEATMAP -->
      <rect x="402" y="28" width="322" height="252" rx="7" fill="#23262A" stroke="#3A3D42"/>
      <text x="412" y="44" font-family="JetBrains Mono, monospace" font-size="8.2" fill="#EAEBEC">MANIPULABILITY w = √det(JJᵀ) &amp; J2 TORQUE MAP</text>

      <!-- Radial Heatmap Slices -->
      <circle cx="563" cy="148" r="92" fill="#3B241E" stroke="#F2541B" stroke-width="1"/>
      <circle cx="563" cy="148" r="70" fill="#2A3A1E" stroke="#A4C639" stroke-width="1.5"/>
      <circle cx="563" cy="148" r="36" fill="#3B241E" stroke="#F2541B" stroke-width="1"/>
      <circle cx="563" cy="148" r="14" fill="#1B1D20" stroke="#9EA3A8"/>
      <text x="563" y="151" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#EAEBEC">BASE</text>

      <!-- Labels on rings -->
      <text x="563" y="70" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#FF8254">OUTER OVERHANG: High τ_J2 (+45% wear)</text>
      <text x="563" y="96" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" font-weight="700" fill="#A4C639">SWEET BAND w ≥ 0.08 · LOW TORQUE</text>
      <text x="563" y="128" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.8" fill="#FF8254">SINGULAR CORE</text>

      <!-- Legend bar -->
      <rect x="424" y="254" width="12" height="10" rx="2" fill="#A4C639"/>
      <text x="441" y="262" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#EAEBEC">Optimal Cell Zone</text>
      <rect x="565" y="254" width="12" height="10" rx="2" fill="#F2541B"/>
      <text x="582" y="262" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#EAEBEC">Singularity / High-Torque</text>
    </svg>
  `;
}

export function svgWearDataFlow(): string {
  return `
    <svg viewBox="0 0 740 165" role="img" aria-label="Closed-loop ROS 2 data flow between UR5e simulation or 4-DoF bench arm, wear_monitor, RUL Net, Gentle Hands RL, Safety Guard, and PySide6 Drag Cockpit">
      <rect x="1" y="1" width="738" height="163" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="18" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · LOCKED CLOSED-LOOP LIFECYCLE ARCHITECTURE</text>

      <rect x="16" y="40" width="132" height="58" rx="8" fill="#EAEBEC" stroke="#262626" stroke-width="1.5"/>
      <text x="82" y="61" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#262626">arm_driver</text>
      <text x="82" y="75" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#5A5D62">Py / GZ / MuJoCo /</text>
      <text x="82" y="87" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#5A5D62">Isaac / 4-DoF Rig</text>

      <rect x="182" y="40" width="144" height="58" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="254" y="61" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#262626">wear_monitor</text>
      <text x="254" y="75" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#5A5D62">/joint_torque →</text>
      <text x="254" y="87" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#C93B08">RUL Net → /wear_state</text>

      <rect x="360" y="40" width="154" height="58" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="437" y="61" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#262626">task_planner / RL</text>
      <text x="437" y="75" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#5A5D62">MoveIt + Layout Opt</text>
      <text x="437" y="87" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#4D6310">Gentle Hands α ∈ [.25,1]</text>

      <rect x="548" y="40" width="174" height="58" rx="8" fill="#FBE8E1" stroke="#F2541B" stroke-width="1.6"/>
      <text x="635" y="61" text-anchor="middle" font-family="Sora, sans-serif" font-size="9.5" font-weight="700" fill="#C93B08">Safety Guard &amp; /estop</text>
      <text x="635" y="75" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#262626">Clamps τ, θ̇ &amp; Thermal</text>
      <text x="635" y="87" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#5A5D62">Pub /joint_commands</text>

      <line x1="148" y1="69" x2="177" y2="69" stroke="#262626" stroke-width="1.8"/>
      <polygon points="182,69 175,65 175,73" fill="#262626"/>
      <line x1="326" y1="69" x2="355" y2="69" stroke="#262626" stroke-width="1.8"/>
      <polygon points="360,69 353,65 353,73" fill="#262626"/>
      <line x1="514" y1="69" x2="543" y2="69" stroke="#F2541B" stroke-width="1.8"/>
      <polygon points="548,69 541,65 541,73" fill="#F2541B"/>

      <path d="M 635 98 L 635 130 L 82 130 L 82 103" fill="none" stroke="#F2541B" stroke-width="1.8"/>
      <polygon points="82,98 78,105 86,105" fill="#F2541B"/>
      <text x="370" y="124" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#C93B08">/joint_commands + speed_scale α · · · cell_manager &amp; PySide6 Drag Cockpit (/cell_layout)</text>
      <text x="370" y="149" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#5A5D62">Identical contract across Python 10k-Cycle Sim · Gazebo Fortress · MuJoCo · 4-DoF Bench · Isaac Sim</text>
    </svg>
  `;
}

export function svgWearStaircase(): string {
  const steps = [
    { p: 'P0', label: 'Tribology', h: 36, fill: '#9EA3A8' },
    { p: 'P1', label: '10k Sim', h: 45, fill: '#9EA3A8' },
    { p: 'P2', label: 'ROS 2', h: 55, fill: '#9EA3A8' },
    { p: 'P3', label: 'Fortress', h: 65, fill: '#5A5D62' },
    { p: 'P4', label: 'MuJoCo', h: 75, fill: '#5A5D62' },
    { p: 'P5', label: 'Cell Opt', h: 86, fill: '#262626' },
    { p: 'P6', label: 'RUL Net', h: 98, fill: '#262626' },
    { p: 'P7', label: 'Gentle RL', h: 110, fill: '#F2541B' },
    { p: 'P8', label: 'GUI', h: 120, fill: '#F2541B' },
    { p: 'P9', label: '4DoF Rig', h: 130, fill: '#C93B08' },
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
    <svg viewBox="0 0 740 190" role="img" aria-label="Difficulty progression staircase from Part 0 Tribology and Kinematics to Part 10 Isaac Sim and Isaac Lab">
      <rect x="1" y="1" width="738" height="188" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="18" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · DIFFICULTY PROGRESSION STAIRCASE (PART 0 TO PART 10 FINALE)</text>
      ${bars}
    </svg>
  `;
}

export function svgPart0FrictionWearChain(): string {
  return `
    <svg viewBox="0 0 740 218" role="img" aria-label="Three Part 0 diagrams: Stribeck friction curve, Archard wear and Miner damage growth, and 6-DoF lever torque diagram">
      <rect x="1" y="1" width="738" height="216" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="18" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · PART 0 TRIBOLOGY, MINER'S WEAR RULE &amp; TORQUE LEVER ARM</text>

      <!-- Panel 1: Stribeck -->
      <rect x="14" y="28" width="228" height="176" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="128" y="44" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">1. Stribeck + Viscous Friction</text>
      <line x1="40" y1="164" x2="222" y2="164" stroke="#5A5D62" stroke-width="1.2"/>
      <line x1="40" y1="62" x2="40" y2="164" stroke="#5A5D62" stroke-width="1.2"/>
      <text x="132" y="178" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#5A5D62">Joint Speed |q̇| (rad/s)</text>
      <text x="48" y="68" font-family="JetBrains Mono, monospace" font-size="7" fill="#C93B08">τ_static</text>
      <path d="M 40 72 C 54 74, 62 126, 95 128 C 138 130, 178 106, 218 82" fill="none" stroke="#F2541B" stroke-width="2.4"/>
      <line x1="40" y1="130" x2="218" y2="130" stroke="#9EA3A8" stroke-width="1" stroke-dasharray="3 2"/>
      <text x="165" y="142" font-family="JetBrains Mono, monospace" font-size="7" fill="#5A5D62">Coulomb</text>
      <text x="168" y="79" font-family="JetBrains Mono, monospace" font-size="7" fill="#C93B08">+ Viscous</text>

      <!-- Panel 2: Miner's Rule / Archard Wear -->
      <rect x="256" y="28" width="228" height="176" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="370" y="44" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">2. Archard Wear &amp; Miner D</text>
      <line x1="282" y1="164" x2="466" y2="164" stroke="#5A5D62" stroke-width="1.2"/>
      <line x1="282" y1="62" x2="282" y2="164" stroke="#5A5D62" stroke-width="1.2"/>
      <text x="374" y="178" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#5A5D62">Cycles N (0 → 25,000)</text>
      <line x1="282" y1="82" x2="466" y2="82" stroke="#C93B08" stroke-width="1.2" stroke-dasharray="4 3"/>
      <text x="342" y="77" font-family="JetBrains Mono, monospace" font-size="7" fill="#C93B08">Service Threshold D = 1.0</text>
      <path d="M 282 162 Q 350 150, 415 104 T 456 66" fill="none" stroke="#C93B08" stroke-width="2.2"/>
      <path d="M 282 162 Q 368 154, 464 114" fill="none" stroke="#4D6310" stroke-width="2.2"/>
      <text x="386" y="106" font-family="JetBrains Mono, monospace" font-size="7" fill="#C93B08">Baseline</text>
      <text x="415" y="136" font-family="JetBrains Mono, monospace" font-size="7" fill="#4D6310">Gentle α</text>

      <!-- Panel 3: Torque Lever Arm & Layout -->
      <rect x="498" y="28" width="228" height="176" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="612" y="44" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">3. Reach Lever → J2 Torque</text>
      <rect x="520" y="144" width="30" height="14" rx="2" fill="#262626"/>
      <circle cx="535" cy="142" r="7" fill="#F2541B"/>
      <line x1="535" y1="142" x2="585" y2="92" stroke="#262626" stroke-width="4" stroke-linecap="round"/>
      <line x1="585" y1="92" x2="688" y2="112" stroke="#5A5D62" stroke-width="3.2" stroke-linecap="round"/>
      <rect x="684" y="112" width="12" height="12" fill="#F2541B"/>
      <line x1="690" y1="124" x2="690" y2="152" stroke="#C93B08" stroke-width="1.8"/>
      <polygon points="690,156 686,149 694,149" fill="#C93B08"/>
      <text x="692" y="144" font-family="JetBrains Mono, monospace" font-size="7" fill="#C93B08">m·g</text>
      <line x1="535" y1="164" x2="690" y2="164" stroke="#262626" stroke-width="1.2"/>
      <text x="612" y="177" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#262626">Larger r → τ_J2 = r × m·g</text>
      <text x="612" y="191" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#4D6310">Closer station = cooler gear!</text>
    </svg>
  `;
}

export function svgPart1PythonWearSim(): string {
  return `
    <svg viewBox="0 0 740 210" role="img" aria-label="Part 1 pure-Python UR5e kinematics simulator with Fast-Forward 10,000 Cycles button and live tip drift plot">
      <rect x="1" y="1" width="738" height="208" rx="10" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#9EA3A8">ILLUSTRATION · PART 1 PYTHON SIM + "FAST-FORWARD 10,000 CYCLES" DRIFT PLOT</text>

      <!-- Left: 6-DoF Wireframe + FF Button -->
      <rect x="16" y="28" width="290" height="168" rx="7" fill="#23262A" stroke="#3A3D42"/>
      <text x="26" y="44" font-family="JetBrains Mono, monospace" font-size="8" fill="#EAEBEC">PURE-PYTHON UR5e FK / IK</text>
      <rect x="40" y="140" width="40" height="10" rx="2" fill="#9EA3A8"/>
      <line x1="60" y1="140" x2="96" y2="82" stroke="#90D4F7" stroke-width="4" stroke-linecap="round"/>
      <line x1="96" y1="82" x2="176" y2="96" stroke="#A4C639" stroke-width="3.5" stroke-linecap="round"/>
      <circle cx="96" cy="82" r="5" fill="#F2541B"/>
      <circle cx="176" cy="96" r="4" fill="#F2541B"/>
      <circle cx="176" cy="108" r="10" fill="none" stroke="#FF8254" stroke-dasharray="2 2"/>
      <text x="206" y="102" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#FF8254">Drift Δ=2.8 mm</text>
      <text x="206" y="114" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#9EA3A8">(Backlash play)</text>

      <!-- Button Mock -->
      <rect x="28" y="160" width="166" height="24" rx="5" fill="#F2541B"/>
      <text x="111" y="175" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#FFFFFF">FAST-FORWARD 10,000 CYCLES</text>
      <text x="248" y="175" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#A4C639">N = 20,000</text>

      <!-- Right: Live Drift + Friction Plot -->
      <rect x="320" y="28" width="404" height="168" rx="7" fill="#23262A" stroke="#3A3D42"/>
      <text x="332" y="44" font-family="JetBrains Mono, monospace" font-size="8" fill="#EAEBEC">LIVE ACCURACY DRIFT (MM) &amp; FRICTION SCALE VS. CYCLES</text>
      <line x1="358" y1="162" x2="698" y2="162" stroke="#5A5D62" stroke-width="1"/>
      <line x1="358" y1="58" x2="358" y2="162" stroke="#5A5D62" stroke-width="1"/>

      <!-- Placement Tolerance Threshold -->
      <line x1="358" y1="114" x2="698" y2="114" stroke="#A4C639" stroke-width="1" stroke-dasharray="4 3"/>
      <text x="454" y="109" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#A4C639">Socket Tolerance (1.5 mm)</text>

      <!-- Drift Curve -->
      <path d="M 358 158 L 440 148 L 520 132 L 600 105 L 690 70" fill="none" stroke="#FF8254" stroke-width="2.4"/>
      <!-- Friction Curve -->
      <path d="M 358 154 L 440 140 L 520 120 L 600 94 L 690 60" fill="none" stroke="#90D4F7" stroke-width="2" stroke-dasharray="5 3"/>

      <text x="366" y="177" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#9EA3A8">0</text>
      <text x="520" y="177" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#9EA3A8">10,000 cycles</text>
      <text x="665" y="177" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#9EA3A8">25,000</text>
      <text x="632" y="88" font-family="JetBrains Mono, monospace" font-size="7" fill="#FF8254">Tip Drift</text>
      <text x="612" y="64" font-family="JetBrains Mono, monospace" font-size="7" fill="#90D4F7">Friction μ</text>
    </svg>
  `;
}

export function svgPart2RvizCellMock(): string {
  return `
    <svg viewBox="0 0 740 198" role="img" aria-label="RViz2 scene showing UR5e RobotModel, workspace reachability heatmap MarkerArray, and movable station markers">
      <rect x="1" y="1" width="738" height="196" rx="10" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#9EA3A8">ILLUSTRATION · PART 2 RViz2 CELL SCENE (ROBOTMODEL + WORKSPACE HEATMAP MARKERARRAY)</text>

      <!-- Left Displays Tree -->
      <rect x="16" y="28" width="192" height="156" rx="6" fill="#23262A" stroke="#3A3D42"/>
      <text x="26" y="45" font-family="JetBrains Mono, monospace" font-size="8" fill="#EAEBEC">RViz2 Displays</text>
      <text x="26" y="64" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#A4C639">[x] RobotModel (UR5e)</text>
      <text x="26" y="80" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#A4C639">[x] TF (base → tool0)</text>
      <text x="26" y="96" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#90D4F7">[x] /reach_heatmap</text>
      <text x="26" y="112" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#FF8254">[x] /cell_layout (5x)</text>
      <text x="26" y="128" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#EAEBEC">[x] Trajectory /planned</text>
      <text x="26" y="148" font-family="JetBrains Mono, monospace" font-size="7.3" fill="#9EA3A8">Cycles: 12,480</text>
      <text x="26" y="164" font-family="JetBrains Mono, monospace" font-size="7.3" fill="#A4C639">Health: 0.78 · /estop OFF</text>

      <!-- Right 3D Grid Viewport -->
      <rect x="220" y="28" width="504" height="156" rx="6" fill="#23262A" stroke="#3A3D42"/>
      <!-- Perspective Floor Grid -->
      <path d="M 240 166 L 700 166 M 270 138 L 670 138 M 300 112 L 640 112" stroke="#34383E" stroke-width="1"/>
      <path d="M 270 170 L 350 100 M 472 170 L 472 100 M 670 170 L 590 100" stroke="#34383E" stroke-width="1"/>

      <!-- Workspace Torus & Heatmap Dots -->
      <ellipse cx="472" cy="142" rx="145" ry="34" fill="#A4C639" fill-opacity="0.12" stroke="#A4C639" stroke-dasharray="4 2"/>
      <ellipse cx="472" cy="142" rx="188" ry="44" fill="none" stroke="#FF8254" stroke-dasharray="3 3"/>

      <!-- Station Markers -->
      <rect x="570" y="122" width="44" height="16" rx="3" fill="#2E3C49" stroke="#90D4F7"/>
      <text x="592" y="133" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#90D4F7">CONV</text>
      <rect x="546" y="148" width="42" height="16" rx="3" fill="#2E3C49" stroke="#90D4F7"/>
      <text x="567" y="159" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#90D4F7">BIN</text>
      <rect x="342" y="138" width="44" height="16" rx="3" fill="#2A3A1E" stroke="#A4C639"/>
      <text x="364" y="149" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#A4C639">PL-A</text>
      <rect x="352" y="114" width="44" height="16" rx="3" fill="#2A3A1E" stroke="#A4C639"/>
      <text x="374" y="125" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#A4C639">PL-B</text>

      <!-- UR5e Stick Representation -->
      <rect x="462" y="134" width="20" height="12" rx="2" fill="#EAEBEC"/>
      <line x1="472" y1="134" x2="498" y2="76" stroke="#90D4F7" stroke-width="5" stroke-linecap="round"/>
      <line x1="498" y1="76" x2="554" y2="96" stroke="#EAEBEC" stroke-width="4" stroke-linecap="round"/>
      <circle cx="498" cy="76" r="5" fill="#F2541B"/>
      <path d="M 554 96 Q 480 62 368 136" fill="none" stroke="#FF8254" stroke-width="1.8" stroke-dasharray="4 2"/>
      <text x="458" y="60" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#FF8254">Planned S-Curve Arc</text>
    </svg>
  `;
}

export function svgPart3GazeboArm(): string {
  return `
    <svg viewBox="0 0 740 198" role="img" aria-label="Gazebo Fortress UR5e cell with gz_ros2_control, MoveIt 2, and friction vs tip drift chart">
      <rect x="1" y="1" width="738" height="196" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="18" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · PART 3 GAZEBO FORTRESS (ur_simulation_gz + gz_ros2_control + MOVEIT 2)</text>

      <!-- Left: Control Stack -->
      <rect x="16" y="30" width="328" height="152" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="28" y="48" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">ROS 2 Humble Bridge Stack</text>
      <rect x="28" y="58" width="304" height="26" rx="5" fill="#262626"/>
      <text x="180" y="74" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#EAEBEC">MoveIt 2 (ur_sim_moveit.launch.py ur_type:=ur5e)</text>
      <rect x="28" y="92" width="304" height="26" rx="5" fill="#5A5D62"/>
      <text x="180" y="108" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#FFFFFF">ros2_controllers (joint_trajectory_controller)</text>
      <rect x="28" y="126" width="304" height="26" rx="5" fill="#F2541B"/>
      <text x="180" y="142" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#FFFFFF">ros-humble-gz-ros2-control (Fortress SDF)</text>
      <text x="180" y="170" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#4D6310">+ Inject Friction &amp; Backlash Sweep</text>

      <!-- Right: Friction/Backlash Sweep Bar Chart -->
      <rect x="358" y="30" width="366" height="152" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="372" y="48" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">Measured Tip Drift Under Wear Sweep</text>
      <line x1="382" y1="152" x2="704" y2="152" stroke="#5A5D62" stroke-width="1"/>
      <rect x="398" y="138" width="54" height="14" rx="2" fill="#A4C639"/>
      <text x="425" y="133" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#4D6310">0.4 mm</text>
      <text x="425" y="166" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#5A5D62">1.0x Old</text>

      <rect x="472" y="141" width="54" height="11" rx="2" fill="#4D6310"/>
      <text x="499" y="136" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#4D6310">0.3 mm</text>
      <text x="499" y="166" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#5A5D62">1.0x Opt</text>

      <rect x="546" y="112" width="54" height="40" rx="2" fill="#F2541B"/>
      <text x="573" y="106" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#C93B08">1.7 mm</text>
      <text x="573" y="166" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#5A5D62">1.8x Wear</text>

      <rect x="620" y="72" width="54" height="80" rx="2" fill="#C93B08"/>
      <text x="647" y="66" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" font-weight="700" fill="#C93B08">4.4 mm</text>
      <text x="647" y="166" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#5A5D62">2.6x High</text>
    </svg>
  `;
}

export function svgPart4MujocoArm(): string {
  return `
    <svg viewBox="0 0 740 176" role="img" aria-label="MuJoCo Menagerie universal_robots_ur5e plus robotiq_2f85 attached via MjSpec.attach and bridged with mujoco_ros2_control">
      <rect x="1" y="1" width="738" height="174" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="18" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · PART 4 MUJOCO MENAGERIE (UR5e + ROBOTIQ 2F-85 + mujoco_ros2_control)</text>

      <rect x="18" y="34" width="212" height="122" rx="8" fill="#EAEBEC" stroke="#262626" stroke-width="1.4"/>
      <text x="124" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">Menagerie MJCF</text>
      <text x="124" y="72" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#5A5D62">universal_robots_ur5e/ur5e.xml</text>
      <text x="124" y="88" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#C93B08">+ MjSpec.attach(2f85.xml)</text>
      <text x="124" y="108" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#262626">damping + frictionloss</text>
      <text x="124" y="124" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#4D6310">2,000–6,000+ FPS Headless</text>

      <line x1="230" y1="95" x2="264" y2="95" stroke="#262626" stroke-width="2"/>
      <polygon points="269,95 261,91 261,99" fill="#262626"/>

      <rect x="269" y="34" width="202" height="122" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="370" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">mujoco_ros2_control</text>
      <text x="370" y="72" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#5A5D62">(humble branch)</text>
      <text x="370" y="92" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#262626">/joint_states (250 Hz)</text>
      <text x="370" y="108" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#262626">/joint_commands</text>
      <text x="370" y="126" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#C93B08">/joint_torque &amp; actuatorfrc</text>

      <line x1="471" y1="95" x2="505" y2="95" stroke="#4D6310" stroke-width="2"/>
      <polygon points="510,95 502,91 502,99" fill="#4D6310"/>

      <rect x="510" y="34" width="212" height="122" rx="8" fill="#EDF3DB" stroke="#4D6310"/>
      <text x="616" y="54" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">Cross-Engine Parity</text>
      <text x="616" y="74" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#4D6310">J2 Peak τ Δ &lt; 3%</text>
      <text x="616" y="92" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#262626">Matches Fortress Cycle Time</text>
      <text x="616" y="110" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#262626">Feeds Part 6 RUL Data Gen</text>
      <text x="616" y="128" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#262626">Feeds Part 7 Gentle RL</text>
    </svg>
  `;
}

export function svgPart5JerkAndLayoutOpt(): string {
  return `
    <svg viewBox="0 0 740 206" role="img" aria-label="Jerk-limited S-curve torque reduction versus trapezoidal profile alongside Default versus Optimized Cell Layout comparison">
      <rect x="1" y="1" width="738" height="204" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="18" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · PART 5 JERK-LIMITED S-CURVE + CELL LAYOUT OPTIMIZER BENCHMARK</text>

      <!-- Left: Jerk-limited vs Step Acceleration -->
      <rect x="16" y="28" width="346" height="164" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="189" y="46" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">Acceleration &amp; Gear Shock (S-Curve vs. Step)</text>
      <line x1="40" y1="158" x2="340" y2="158" stroke="#5A5D62" stroke-width="1"/>
      <line x1="40" y1="64" x2="40" y2="158" stroke="#5A5D62" stroke-width="1"/>
      <!-- Unsmoothed Trapezoidal Step Jump -->
      <polyline points="48,158 50,74 148,74 150,158 232,158 234,74 328,74 330,158" fill="none" stroke="#F2541B" stroke-width="1.8" stroke-dasharray="4 2"/>
      <!-- Smooth Jerk-limited S-curve -->
      <path d="M 48 158 C 68 158, 72 96, 98 96 L 136 96 C 158 96, 162 158, 186 158 L 222 158 C 242 158, 246 96, 272 96 L 308 96 C 324 96, 326 158, 336 158" fill="none" stroke="#4D6310" stroke-width="2.4"/>
      <text x="115" y="70" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#C93B08">Step Jump (∞ Jerk Spike)</text>
      <text x="190" y="176" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#4D6310">S-Curve Bounded da/dt (-28% Shock)</text>

      <!-- Right: Layout Optimizer Gains -->
      <rect x="378" y="28" width="346" height="164" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="551" y="46" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">Cell Layout Optimizer Gains (Part 5)</text>

      <text x="392" y="78" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#262626">Cycle Time</text>
      <rect x="480" y="67" width="180" height="12" rx="2" fill="#9EA3A8"/>
      <rect x="480" y="82" width="142" height="12" rx="2" fill="#A4C639"/>
      <text x="668" y="77" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#5A5D62">4.10s</text>
      <text x="630" y="92" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#4D6310">3.25s (-21%)</text>

      <text x="392" y="118" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#262626">Peak τ_J2</text>
      <rect x="480" y="107" width="196" height="12" rx="2" fill="#F2541B"/>
      <rect x="480" y="122" width="126" height="12" rx="2" fill="#A4C639"/>
      <text x="684" y="117" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#C93B08">45.2Nm</text>
      <text x="614" y="132" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#4D6310">28.9Nm (-36%)</text>

      <text x="392" y="158" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#262626">Energy/Cyc</text>
      <rect x="480" y="147" width="170" height="12" rx="2" fill="#5A5D62"/>
      <rect x="480" y="162" width="100" height="12" rx="2" fill="#A4C639"/>
      <text x="658" y="157" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#5A5D62">184 J</text>
      <text x="588" y="172" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#4D6310">108 J (-41%)</text>
    </svg>
  `;
}

export function svgPart6RulNetwork(): string {
  return `
    <svg viewBox="0 0 740 198" role="img" aria-label="RUL LSTM or 1D-CNN predicting health index and remaining cycles on strictly unseen arm IDs">
      <rect x="1" y="1" width="738" height="196" rx="10" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#9EA3A8">ILLUSTRATION · PART 6 PREDICTIVE MAINTENANCE RUL NET (UNSEEN ARM SPLIT)</text>

      <!-- Left Pipeline -->
      <rect x="16" y="30" width="332" height="154" rx="7" fill="#23262A" stroke="#3A3D42"/>
      <text x="28" y="47" font-family="JetBrains Mono, monospace" font-size="8" fill="#EAEBEC">SLIDING WINDOW → LSTM / 1D-CNN</text>
      <rect x="28" y="60" width="94" height="72" rx="5" fill="#2E3C49" stroke="#90D4F7"/>
      <text x="75" y="79" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#90D4F7">Window [T=64]</text>
      <text x="75" y="94" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#EAEBEC">Torque τ[1..6]</text>
      <text x="75" y="107" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#EAEBEC">Current I[1..6]</text>
      <text x="75" y="120" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#EAEBEC">Vib RMS[1..6]</text>

      <line x1="122" y1="96" x2="144" y2="96" stroke="#EAEBEC" stroke-width="1.6"/>
      <polygon points="149,96 142,92 142,100" fill="#EAEBEC"/>

      <rect x="149" y="66" width="84" height="60" rx="5" fill="#3B241E" stroke="#F2541B"/>
      <text x="191" y="91" text-anchor="middle" font-family="Sora, sans-serif" font-size="9" font-weight="700" fill="#FF8254">1D-CNN</text>
      <text x="191" y="107" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#EAEBEC">/ LSTM</text>

      <line x1="233" y1="96" x2="254" y2="96" stroke="#A4C639" stroke-width="1.6"/>
      <polygon points="259,96 252,92 252,100" fill="#A4C639"/>

      <rect x="259" y="66" width="76" height="60" rx="5" fill="#2A3A1E" stroke="#A4C639"/>
      <text x="297" y="88" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#A4C639">health_idx</text>
      <text x="297" y="103" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#EAEBEC">0.0 → 1.0</text>
      <text x="297" y="117" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#90D4F7">RUL cycles</text>
      <text x="182" y="168" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.3" fill="#FF8254">RULE: Split strictly by arm_id (zero window leakage)</text>

      <!-- Right Plot: Predicted vs True RUL -->
      <rect x="364" y="30" width="360" height="154" rx="7" fill="#23262A" stroke="#3A3D42"/>
      <text x="376" y="47" font-family="JetBrains Mono, monospace" font-size="8" fill="#EAEBEC">UNSEEN ARM TEST: PREDICTED VS. TRUE RUL</text>
      <line x1="398" y1="158" x2="698" y2="158" stroke="#5A5D62" stroke-width="1"/>
      <line x1="398" y1="58" x2="398" y2="158" stroke="#5A5D62" stroke-width="1"/>
      <line x1="406" y1="68" x2="684" y2="152" stroke="#90D4F7" stroke-width="2"/>
      <path d="M 406 72 L 460 88 L 520 100 L 580 124 L 640 135 L 684 150" fill="none" stroke="#A4C639" stroke-width="2.2" stroke-dasharray="4 2"/>
      <text x="534" y="76" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#90D4F7">True Remaining Cycles</text>
      <text x="534" y="92" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#A4C639">Predicted RUL (MAE ~650 cyc)</text>
      <text x="548" y="174" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#9EA3A8">Unseen Arm #9 Degradation Run</text>
    </svg>
  `;
}

export function svgPart7GentleHandsRl(): string {
  return `
    <svg viewBox="0 0 740 206" role="img" aria-label="RL Gentle Hands policy loop outputting adaptive speed scaling alpha paired with Throughput versus Wear Pareto frontier">
      <rect x="1" y="1" width="738" height="204" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="18" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · PART 7 "GENTLE HANDS" RL ADAPTIVE SPEED α &amp; WEAR-THROUGHPUT FRONTIER</text>

      <!-- Left: Policy Loop -->
      <rect x="16" y="30" width="352" height="162" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="192" y="48" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">SAC / PPO Policy + Safety Guard</text>
      <rect x="28" y="60" width="144" height="58" rx="6" fill="#262626"/>
      <text x="100" y="78" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#EAEBEC">Obs [q, q̇, obj, tgt,</text>
      <text x="100" y="92" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" fill="#A4C639">Part 6 health_index]</text>
      <text x="100" y="106" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#9EA3A8">+ Wear w_1..w_6</text>

      <line x1="172" y1="89" x2="196" y2="89" stroke="#F2541B" stroke-width="2"/>
      <polygon points="201,89 194,85 194,93" fill="#F2541B"/>

      <rect x="201" y="60" width="154" height="58" rx="6" fill="#FBE8E1" stroke="#F2541B"/>
      <text x="278" y="78" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.6" font-weight="700" fill="#C93B08">Act: Δq + Speed α</text>
      <text x="278" y="93" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#262626">α ∈ [0.25, 1.0]</text>
      <text x="278" y="107" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#5A5D62">Safety τ/Temp Clamp</text>

      <text x="192" y="142" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#4D6310">Fast in free air (α≈0.95) · Gentle at grasp/hot J2 (α≈0.42)</text>
      <text x="192" y="160" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#5A5D62">R = +task +throughput −τ² −jerk −Δwear −collision</text>

      <!-- Right: Pareto Curve -->
      <rect x="384" y="30" width="340" height="162" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="554" y="48" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">Wear vs. Throughput Tradeoff</text>
      <line x1="418" y1="158" x2="700" y2="158" stroke="#5A5D62" stroke-width="1"/>
      <line x1="418" y1="62" x2="418" y2="158" stroke="#5A5D62" stroke-width="1"/>
      <!-- Fixed Speed Curve (worse wear) -->
      <path d="M 434 140 Q 560 120 676 68" fill="none" stroke="#F2541B" stroke-width="2" stroke-dasharray="4 3"/>
      <!-- Gentle Hands RL Frontier (lower wear for same throughput) -->
      <path d="M 434 148 Q 570 142 678 102" fill="none" stroke="#4D6310" stroke-width="2.5"/>
      <circle cx="596" cy="126" r="4.5" fill="#A4C639" stroke="#262626"/>
      <text x="556" y="76" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#C93B08">Fixed Speed α=1.0</text>
      <text x="530" y="145" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#4D6310">Gentle Hands (-42% wear)</text>
      <text x="558" y="176" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#5A5D62">Throughput (Parts / Min) →</text>
    </svg>
  `;
}

export function svgPart8WearDashboard(): string {
  return `
    <svg viewBox="0 0 740 226" role="img" aria-label="PySide6 Cockpit displaying interactive drag-and-drop cell layout editor, J1 to J6 wear gauges, health index, and Throughput versus Wear slider">
      <rect x="1" y="1" width="738" height="224" rx="10" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#9EA3A8">ILLUSTRATION · PART 8 PYSIDE6 COCKPIT (DRAG CELL EDITOR + J1–J6 WEAR GAUGES + SLIDER)</text>

      <!-- Left: Interactive Drag Cell Canvas -->
      <rect x="16" y="30" width="240" height="182" rx="7" fill="#23262A" stroke="#3A3D42"/>
      <text x="26" y="46" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#EAEBEC">DRAG STATIONS (PUBLISH /cell_layout)</text>
      <circle cx="136" cy="122" r="64" fill="#A4C639" fill-opacity="0.08" stroke="#A4C639" stroke-dasharray="3 2"/>
      <circle cx="136" cy="122" r="10" fill="#EAEBEC"/>
      <rect x="168" y="76" width="44" height="16" rx="3" fill="#2E3C49" stroke="#90D4F7"/>
      <text x="190" y="87" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.8" fill="#90D4F7">CONV ✥</text>
      <rect x="168" y="138" width="44" height="16" rx="3" fill="#2E3C49" stroke="#90D4F7"/>
      <text x="190" y="149" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.8" fill="#90D4F7">BIN ✥</text>
      <rect x="64" y="138" width="44" height="16" rx="3" fill="#2A3A1E" stroke="#A4C639"/>
      <text x="86" y="149" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.8" fill="#A4C639">PL-A ✥</text>
      <rect x="64" y="76" width="44" height="16" rx="3" fill="#2A3A1E" stroke="#A4C639"/>
      <text x="86" y="87" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.8" fill="#A4C639">PL-B ✥</text>
      <text x="136" y="201" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#A4C639">Live Peak J2: 24.6 Nm (Safe)</text>

      <!-- Middle: Per-Joint Wear Gauges J1..J6 -->
      <rect x="268" y="30" width="244" height="182" rx="7" fill="#23262A" stroke="#3A3D42"/>
      <text x="278" y="46" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#EAEBEC">PER-JOINT WEAR &amp; HEALTH INDEX</text>
      <text x="278" y="68" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#EAEBEC">J1</text>
      <rect x="302" y="60" width="160" height="10" rx="2" fill="#34383E"/><rect x="302" y="60" width="46" height="10" rx="2" fill="#A4C639"/>
      <text x="470" y="68" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#A4C639">18%</text>

      <text x="278" y="88" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#FF8254">J2</text>
      <rect x="302" y="80" width="160" height="10" rx="2" fill="#34383E"/><rect x="302" y="80" width="112" height="10" rx="2" fill="#F2541B"/>
      <text x="470" y="88" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#FF8254">68%!</text>

      <text x="278" y="108" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#EAEBEC">J3</text>
      <rect x="302" y="100" width="160" height="10" rx="2" fill="#34383E"/><rect x="302" y="100" width="78" height="10" rx="2" fill="#90D4F7"/>
      <text x="470" y="108" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#90D4F7">42%</text>

      <text x="278" y="128" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#EAEBEC">J4</text>
      <rect x="302" y="120" width="160" height="10" rx="2" fill="#34383E"/><rect x="302" y="120" width="32" height="10" rx="2" fill="#A4C639"/>
      <text x="470" y="128" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#A4C639">14%</text>

      <text x="278" y="148" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#EAEBEC">J5</text>
      <rect x="302" y="140" width="160" height="10" rx="2" fill="#34383E"/><rect x="302" y="140" width="24" height="10" rx="2" fill="#A4C639"/>
      <text x="470" y="148" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#A4C639">11%</text>

      <text x="278" y="168" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#EAEBEC">J6</text>
      <rect x="302" y="160" width="160" height="10" rx="2" fill="#34383E"/><rect x="302" y="160" width="22" height="10" rx="2" fill="#A4C639"/>
      <text x="470" y="168" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#A4C639">9%</text>

      <text x="390" y="198" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.8" font-weight="700" fill="#A4C639">HEALTH: 0.78 · RUL: 9,420 CYCLES</text>

      <!-- Right: Slider, Maintenance Timeline & E-STOP -->
      <rect x="524" y="30" width="200" height="182" rx="7" fill="#23262A" stroke="#3A3D42"/>
      <text x="534" y="46" font-family="JetBrains Mono, monospace" font-size="7.8" fill="#EAEBEC">PRIORITY &amp; SAFETY</text>
      <text x="534" y="68" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#9EA3A8">Wear Save ◄───●───► Speed</text>
      <line x1="536" y1="84" x2="710" y2="84" stroke="#5A5D62" stroke-width="3"/>
      <circle cx="604" cy="84" r="7" fill="#A4C639" stroke="#1B1D20" stroke-width="1.5"/>
      <text x="624" y="106" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#90D4F7">α_cap = 0.68 · Gentle Mode</text>
      <text x="536" y="128" font-family="JetBrains Mono, monospace" font-size="7.1" fill="#EAEBEC">Next Service: J2 @ 21.8k cyc</text>
      <text x="536" y="143" font-family="JetBrains Mono, monospace" font-size="7.1" fill="#9EA3A8">Drift: 0.58 mm (PASS)</text>

      <rect x="536" y="164" width="174" height="34" rx="6" fill="#C93B08"/>
      <text x="623" y="185" text-anchor="middle" font-family="Sora, sans-serif" font-size="11" font-weight="800" fill="#FFFFFF">E-STOP (/estop)</text>
    </svg>
  `;
}

export function svgPart9ServoEndurance(): string {
  return `
    <svg viewBox="0 0 740 210" role="img" aria-label="4-DoF desktop servo arm endurance rig wiring alongside Sim versus Real drift and temperature log">
      <rect x="1" y="1" width="738" height="208" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="18" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · PART 9 4-DoF ENDURANCE BENCH + SIM-VS-REAL DRIFT LOG</text>

      <!-- Left: Hardware Block Diagram -->
      <rect x="16" y="30" width="352" height="164" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="192" y="48" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">4-DoF Servo Rig + Safety Circuit</text>

      <rect x="28" y="62" width="102" height="44" rx="5" fill="#262626"/>
      <text x="79" y="81" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#EAEBEC">ESP32 / Pi</text>
      <text x="79" y="96" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#A4C639">UART / PWM + USB</text>

      <rect x="150" y="62" width="104" height="44" rx="5" fill="#FBE8E1" stroke="#F2541B"/>
      <text x="202" y="81" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" font-weight="700" fill="#C93B08">INA219 + Temp</text>
      <text x="202" y="96" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#262626">I2C Amps + °C</text>

      <rect x="272" y="62" width="84" height="44" rx="5" fill="#2E3C49"/>
      <text x="314" y="81" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#90D4F7">Overhead</text>
      <text x="314" y="96" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7" fill="#EAEBEC">ArUco Cam</text>

      <rect x="28" y="122" width="194" height="28" rx="5" fill="#5A5D62"/>
      <text x="125" y="140" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#FFFFFF">6–7.4V PSU → Fuse → Hard E-STOP</text>
      <rect x="234" y="122" width="122" height="28" rx="5" fill="#262626"/>
      <text x="295" y="140" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#A4C639">4-DoF Metal Arm</text>

      <text x="192" y="176" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#C93B08">Auto Stall Cutoff &gt; 3.5 A or Temp &gt; 65 °C</text>

      <!-- Right: Endurance Sim vs Real Drift -->
      <rect x="384" y="30" width="340" height="164" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="554" y="48" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">Endurance Test: Drift &amp; Temp Growth</text>
      <line x1="416" y1="158" x2="704" y2="158" stroke="#5A5D62" stroke-width="1"/>
      <line x1="416" y1="64" x2="416" y2="158" stroke="#5A5D62" stroke-width="1"/>
      <path d="M 416 154 Q 540 144 700 118" fill="none" stroke="#4D6310" stroke-width="2" stroke-dasharray="4 2"/>
      <path d="M 416 154 Q 540 124 700 76" fill="none" stroke="#C93B08" stroke-width="2.4"/>
      <text x="545" y="88" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#C93B08">Real Bench Drift (+1.9mm)</text>
      <text x="545" y="146" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#4D6310">Nominal Sim (+0.8mm)</text>
      <text x="560" y="176" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#5A5D62">Endurance Cycles (0 → 2,000+)</text>
    </svg>
  `;
}

export function svgPart10IsaacCellScene(): string {
  return `
    <svg viewBox="0 0 740 186" role="img" aria-label="NVIDIA Isaac Sim UR5e cell bridged with isaac_moveit, parallel Isaac Lab Gentle Hands training, and MuJoCo sim2sim check">
      <rect x="1" y="1" width="738" height="184" rx="10" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="14" y="19" font-family="JetBrains Mono, monospace" font-size="9" fill="#9EA3A8">ILLUSTRATION · PART 10 FINALE: ISAAC SIM + MOVEIT 2 BRIDGE + ISAAC LAB + MUJOCO CHECK</text>

      <rect x="16" y="32" width="232" height="136" rx="7" fill="#23262A" stroke="#90D4F7"/>
      <text x="132" y="50" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#90D4F7">Isaac Sim UR5e Cell</text>
      <text x="132" y="70" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#EAEBEC">isaacsim.ros2.control</text>
      <text x="132" y="86" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#A4C639">isaac_moveit.launch.py</text>
      <text x="132" y="106" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#9EA3A8">Part 9 Friction/Backlash</text>
      <text x="132" y="122" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#9EA3A8">Multi-Station / Dual-Arm</text>
      <text x="132" y="144" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#FF8254">Live /joint_states → RViz2</text>

      <line x1="248" y1="100" x2="274" y2="100" stroke="#A4C639" stroke-width="2"/>
      <polygon points="279,100 272,96 272,104" fill="#A4C639"/>

      <rect x="279" y="32" width="232" height="136" rx="7" fill="#23262A" stroke="#A4C639"/>
      <text x="395" y="50" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#A4C639">Isaac Lab Parallel RL</text>
      <text x="395" y="70" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.3" fill="#EAEBEC">Isaac-Reach-UR10-v0 /</text>
      <text x="395" y="86" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.3" fill="#EAEBEC">Isaac-Lift-Cube-Franka-v0</text>
      <text x="395" y="106" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#90D4F7">Adapted to UR5e + Wear</text>
      <text x="395" y="124" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#9EA3A8">2,048–4,096 Parallel Envs</text>
      <text x="395" y="144" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#A4C639">Export gentle_hands.onnx</text>

      <line x1="511" y1="100" x2="537" y2="100" stroke="#F2541B" stroke-width="2"/>
      <polygon points="542,100 535,96 535,104" fill="#F2541B"/>

      <rect x="542" y="32" width="182" height="136" rx="7" fill="#2A3A1E" stroke="#A4C639"/>
      <text x="633" y="50" text-anchor="middle" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#EAEBEC">MuJoCo Cross-Check</text>
      <text x="633" y="74" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.4" fill="#A4C639">sim2sim_check PASS</text>
      <text x="633" y="94" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#EAEBEC">Unseen Payload: ≥95%</text>
      <text x="633" y="114" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#EAEBEC">Zero Retraining Needed</text>
      <text x="633" y="140" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#90D4F7">→ Maintenance Plan PDF</text>
    </svg>
  `;
}

export function svgMaintenancePlanChart(): string {
  const joints = [
    { j: 'J1', base: 74, rl: 118, bTxt: '18.5k', rTxt: '29.4k' },
    { j: 'J2', base: 48, rl: 88, bTxt: '12.0k', rTxt: '21.8k' },
    { j: 'J3', base: 60, rl: 102, bTxt: '15.2k', rTxt: '25.6k' },
    { j: 'J4', base: 112, rl: 164, bTxt: '28.0k', rTxt: '41.0k' },
    { j: 'J5', base: 130, rl: 184, bTxt: '32.5k', rTxt: '46.2k' },
    { j: 'J6', base: 152, rl: 214, bTxt: '38.0k', rTxt: '54.0k' },
  ];
  const rows = joints
    .map((item, idx) => {
      const y = 62 + idx * 24;
      return `
        <text x="26" y="${y + 9}" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" fill="#262626">${item.j}</text>
        <rect x="54" y="${y}" width="${item.base}" height="7" rx="2" fill="#F2541B"/>
        <rect x="54" y="${y + 9}" width="${item.rl}" height="7" rx="2" fill="#4D6310"/>
        <text x="${60 + item.base}" y="${y + 7}" font-family="JetBrains Mono, monospace" font-size="7" fill="#C93B08">${item.bTxt}</text>
        <text x="${60 + item.rl}" y="${y + 16}" font-family="JetBrains Mono, monospace" font-size="7" fill="#4D6310">${item.rTxt}</text>
      `;
    })
    .join('');

  return `
    <svg viewBox="0 0 740 226" role="img" aria-label="One-page Maintenance Plan portfolio chart showing J1 to J6 service intervals under Baseline versus RL Gentle Hands alongside Optimized Cell Layout">
      <rect x="1" y="1" width="738" height="224" rx="10" fill="#E4E5E7" stroke="#C8CACD"/>
      <text x="14" y="18" font-family="JetBrains Mono, monospace" font-size="9" fill="#5A5D62">ILLUSTRATION · UNIQUE DELIVERABLE: ONE-PAGE "MAINTENANCE PLAN" (SERVICE CYCLES + OPT CELL)</text>

      <!-- Left: J1..J6 Service Timeline -->
      <rect x="16" y="30" width="416" height="182" rx="8" fill="#EAEBEC" stroke="#9EA3A8"/>
      <text x="26" y="48" font-family="Sora, sans-serif" font-size="10" font-weight="700" fill="#262626">Cycles Until Mandatory Service (Baseline vs. RL)</text>
      <rect x="276" y="38" width="10" height="8" rx="1" fill="#F2541B"/>
      <text x="290" y="45" font-family="JetBrains Mono, monospace" font-size="7" fill="#C93B08">Baseline</text>
      <rect x="338" y="38" width="10" height="8" rx="1" fill="#4D6310"/>
      <text x="352" y="45" font-family="JetBrains Mono, monospace" font-size="7" fill="#4D6310">Gentle Hands</text>
      ${rows}

      <!-- Right: Final Optimized Cell Blueprint -->
      <rect x="448" y="30" width="276" height="182" rx="8" fill="#1B1D20" stroke="#3A3D42"/>
      <text x="458" y="48" font-family="JetBrains Mono, monospace" font-size="8" fill="#EAEBEC">FINAL OPTIMIZED CELL LAYOUT</text>
      <circle cx="586" cy="126" r="56" fill="#A4C639" fill-opacity="0.10" stroke="#A4C639" stroke-dasharray="3 2"/>
      <circle cx="586" cy="126" r="10" fill="#EAEBEC"/>
      <text x="586" y="129" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.8" font-weight="700" fill="#1B1D20">UR5e</text>
      <rect x="614" y="84" width="44" height="15" rx="3" fill="#2E3C49" stroke="#90D4F7"/>
      <text x="636" y="94" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.5" fill="#90D4F7">CONV</text>
      <rect x="618" y="124" width="42" height="15" rx="3" fill="#2E3C49" stroke="#90D4F7"/>
      <text x="639" y="134" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.5" fill="#90D4F7">BIN</text>
      <rect x="560" y="166" width="52" height="15" rx="3" fill="#3B241E" stroke="#F2541B"/>
      <text x="586" y="176" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.5" fill="#FF8254">INSP</text>
      <rect x="514" y="124" width="42" height="15" rx="3" fill="#2A3A1E" stroke="#A4C639"/>
      <text x="535" y="134" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.5" fill="#A4C639">PL-A</text>
      <rect x="518" y="84" width="42" height="15" rx="3" fill="#2A3A1E" stroke="#A4C639"/>
      <text x="539" y="94" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="6.5" fill="#A4C639">PL-B</text>
      <text x="586" y="200" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="7.2" fill="#A4C639">+81.7% J2 Service Life · −36% Peak τ</text>
    </svg>
  `;
}
