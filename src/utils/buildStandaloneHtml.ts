import {
  CHECKLIST_ITEMS,
  FREE_RESOURCES,
  GRADING_RUBRIC,
  INSTRUCTOR_NOTES,
  PROPERTY_METADATA,
  TROUBLESHOOTING_ROWS,
  ULTRASONIC_VS_LIDAR_ROWS,
} from '../data/taskContent';
import {
  svgArenaTopDownMap,
  svgBigPictureMindMap,
  svgHeaderRobotMotif,
  svgLidarSlicesRing,
  svgMockRvizScreenshot,
  svgMockTerminalEcho,
  svgPhase1FlowAndPath,
  svgPhase2FlowAndPath,
  svgSenseThinkLoop,
  svgSystemArchitecture,
  svgUltrasonicCone,
} from '../data/svgBlueprints';

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function renderCodeBlock(code: string, langLabel: string, extraHtml?: string): string {
  return `<div class="code-shell">
  <div class="code-head">
    <span class="code-dots"><i></i><i></i><i></i></span>
    <span class="code-lang">${escapeHtml(langLabel)}</span>
  </div>
  <pre><code>${extraHtml ?? escapeHtml(code)}</code></pre>
</div>`;
}

export function buildTaskSheetBodyHtml(_options?: { interactiveReactCheckboxes?: boolean }): string {
  const propertyRows = PROPERTY_METADATA.map((row) => {
    let valHtml = '';
    if (row.type === 'priority') {
      valHtml = `<span class="prop-priority">${escapeHtml(row.value)}</span>`;
    } else if (row.type === 'tags' && Array.isArray(row.value)) {
      valHtml = row.value.map((t) => `<span class="tag-pill">${escapeHtml(t)}</span>`).join(' ');
    } else {
      valHtml = escapeHtml(String(row.value));
    }
    return `<tr><th>${escapeHtml(row.key)}</th><td>${valHtml}</td></tr>`;
  }).join('\n');

  const checklistRows = CHECKLIST_ITEMS.map((item) => {
    return `<label class="chk-row" for="chk-${item.id}">
      <input type="checkbox" id="chk-${item.id}" data-checklist-id="${item.id}" />
      <span class="chk-box" aria-hidden="true"></span>
      <span class="chk-text">${escapeHtml(item.label)}</span>
      <span class="chk-ref">${escapeHtml(item.partRef)}</span>
    </label>`;
  }).join('\n');

  const setupAptCode = `sudo apt update
sudo apt install -y \\
  ros-humble-ros-gz \\
  ros-humble-rviz2 \\
  ros-humble-teleop-twist-keyboard \\
  ros-humble-plotjuggler-ros \\
  python3-colcon-common-extensions

# Expected output near the end:
# Setting up ros-humble-ros-gz (...) ...`;

  const createPkgCode = `mkdir -p ~/ros2_ws/src
cd ~/ros2_ws/src
ros2 pkg create --build-type ament_python obstacle_avoider \\
  --dependencies rclpy sensor_msgs geometry_msgs
mkdir -p ~/ros2_ws/src/obstacle_avoider/worlds
cd ~/ros2_ws && colcon build --packages-select obstacle_avoider

# Expected output:
# Summary: 1 package finished [1.20s]`;

  const arenaWorldSdfHighlighted = `${escapeHtml(`<?xml version="1.0"?>
<sdf version="1.8">
  <world name="obstacle_arena">
    <physics name="1ms" type="ignored">
      <max_step_size>0.004</max_step_size>
      <real_time_factor>1.0</real_time_factor>
    </physics>

    <!-- Required Fortress systems -->
    <plugin filename="ignition-gazebo-physics-system" name="ignition::gazebo::systems::Physics"/>
    <plugin filename="ignition-gazebo-user-commands-system" name="ignition::gazebo::systems::UserCommands"/>
    <plugin filename="ignition-gazebo-scene-broadcaster-system" name="ignition::gazebo::systems::SceneBroadcaster"/>
    <plugin filename="ignition-gazebo-sensors-system" name="ignition::gazebo::systems::Sensors">
      <render_engine>ogre2</render_engine> <!-- VM fallback: change ogre2 to ogre -->
    </plugin>

    <light type="directional" name="sun">
      <cast_shadows>true</cast_shadows>
      <pose>0 0 10 0 0 0</pose>
      <diffuse>0.85 0.85 0.85 1</diffuse>
      <direction>-0.4 0.2 -0.9</direction>
    </light>

    <!-- Floor + 8m x 8m Arena Walls -->
    <model name="arena_walls">
      <static>true</static>
      <link name="floor_and_walls">
        <collision name="floor_col"><geometry><plane><normal>0 0 1</normal><size>20 20</size></plane></geometry></collision>
        <visual name="floor_vis">
          <geometry><plane><normal>0 0 1</normal><size>20 20</size></plane></geometry>
          <material><ambient>0.72 0.73 0.75 1</ambient><diffuse>0.72 0.73 0.75 1</diffuse></material>
        </visual>
        <collision name="w_n"><pose>0 4.0 0.4 0 0 0</pose><geometry><box><size>8.2 0.2 0.8</size></box></geometry></collision>
        <visual name="w_nv"><pose>0 4.0 0.4 0 0 0</pose><geometry><box><size>8.2 0.2 0.8</size></box></geometry></visual>
        <collision name="w_s"><pose>0 -4.0 0.4 0 0 0</pose><geometry><box><size>8.2 0.2 0.8</size></box></geometry></collision>
        <visual name="w_sv"><pose>0 -4.0 0.4 0 0 0</pose><geometry><box><size>8.2 0.2 0.8</size></box></geometry></visual>
        <collision name="w_e"><pose>4.0 0 0.4 0 0 0</pose><geometry><box><size>0.2 8.0 0.8</size></box></geometry></collision>
        <visual name="w_ev"><pose>4.0 0 0.4 0 0 0</pose><geometry><box><size>0.2 8.0 0.8</size></box></geometry></visual>
        <collision name="w_w"><pose>-4.0 0 0.4 0 0 0</pose><geometry><box><size>0.2 8.0 0.8</size></box></geometry></collision>
        <visual name="w_wv"><pose>-4.0 0 0.4 0 0 0</pose><geometry><box><size>0.2 8.0 0.8</size></box></geometry></visual>
      </link>
    </model>

    <!-- 5 Arena Obstacles (2 cylinders + 3 boxes) -->
    <model name="pillar_ne"><static>true</static><pose>1.6 1.4 0.4 0 0 0</pose>
      <link name="l"><collision name="c"><geometry><cylinder><radius>0.35</radius><length>0.8</length></cylinder></geometry></collision>
      <visual name="v"><geometry><cylinder><radius>0.35</radius><length>0.8</length></cylinder></geometry></visual></link></model>
    <model name="crate_nw"><static>true</static><pose>-1.7 1.5 0.4 0 0 0</pose>
      <link name="l"><collision name="c"><geometry><box><size>0.8 0.8 0.8</size></box></geometry></collision>
      <visual name="v"><geometry><box><size>0.8 0.8 0.8</size></box></geometry></visual></link></model>
    <model name="crate_se"><static>true</static><pose>1.8 -1.6 0.4 0 0 0</pose>
      <link name="l"><collision name="c"><geometry><box><size>0.9 0.7 0.8</size></box></geometry></collision>
      <visual name="v"><geometry><box><size>0.9 0.7 0.8</size></box></geometry></visual></link></model>
    <model name="pillar_sw"><static>true</static><pose>-1.6 -1.5 0.4 0 0 0</pose>
      <link name="l"><collision name="c"><geometry><cylinder><radius>0.35</radius><length>0.8</length></cylinder></geometry></collision>
      <visual name="v"><geometry><cylinder><radius>0.35</radius><length>0.8</length></cylinder></geometry></visual></link></model>
    <model name="crate_north"><static>true</static><pose>0.0 2.6 0.4 0 0 0</pose>
      <link name="l"><collision name="c"><geometry><box><size>1.0 0.6 0.8</size></box></geometry></collision>
      <visual name="v"><geometry><box><size>1.0 0.6 0.8</size></box></geometry></visual></link></model>

    <!-- GIVEN: tiny_bot (2 wheels + caster + ultrasonic cone + 360 lidar) -->
    <model name="tiny_bot">
      <pose>0 0 0.08 0 0 0</pose>
      <link name="base_link">
        <inertial><mass>2.5</mass><inertia><ixx>0.04</ixx><iyy>0.05</iyy><izz>0.06</izz></inertia></inertial>
        <collision name="body_c"><geometry><box><size>0.36 0.28 0.12</size></box></geometry></collision>
        <visual name="body_v"><geometry><box><size>0.36 0.28 0.12</size></box></geometry>
          <material><ambient>0.18 0.19 0.21 1</ambient><diffuse>0.18 0.19 0.21 1</diffuse></material>
        </visual>
        <collision name="caster_c"><pose>-0.14 0 -0.055 0 0 0</pose><geometry><sphere><radius>0.025</radius></sphere></geometry></collision>
        <visual name="caster_v"><pose>-0.14 0 -0.055 0 0 0</pose><geometry><sphere><radius>0.025</radius></sphere></geometry></visual>

        <!-- Narrow-cone gpu_lidar pretending to be an Ultrasonic sensor -->
        <sensor name="front_ultrasonic" type="gpu_lidar">
          <pose>0.19 0 0.02 0 0 0</pose>
          <ignition_frame_id>ultrasonic_link</ignition_frame_id>`)} <span class="verify-tag">verify</span>${escapeHtml(`
          <topic>/ultrasonic</topic>
          <update_rate>10</update_rate>
          <lidar>
            <scan><horizontal><samples>5</samples><min_angle>-0.13</min_angle><max_angle>0.13</max_angle></horizontal></scan>
            <range><min>0.08</min><max>4.0</max><resolution>0.01</resolution></range>
          </lidar>
        </sensor>

        <!-- 360-degree Lidar on top of tiny_bot -->
        <sensor name="lidar_360" type="gpu_lidar">
          <pose>0 0 0.11 0 0 0</pose>
          <ignition_frame_id>lidar_link</ignition_frame_id>`)} <span class="verify-tag">verify</span>${escapeHtml(`
          <topic>/scan</topic>
          <update_rate>10</update_rate>
          <lidar>
            <scan><horizontal><samples>360</samples><min_angle>-3.14159</min_angle><max_angle>3.14159</max_angle></horizontal></scan>
            <range><min>0.12</min><max>8.0</max><resolution>0.01</resolution></range>
          </lidar>
        </sensor>
      </link>

      <link name="left_wheel"><pose>0.04 0.17 -0.02 -1.5708 0 0</pose>
        <inertial><mass>0.3</mass><inertia><ixx>0.001</ixx><iyy>0.001</iyy><izz>0.001</izz></inertia></inertial>
        <collision name="c"><geometry><cylinder><radius>0.06</radius><length>0.04</length></cylinder></geometry></collision>
        <visual name="v"><geometry><cylinder><radius>0.06</radius><length>0.04</length></cylinder></geometry></visual>
      </link>
      <link name="right_wheel"><pose>0.04 -0.17 -0.02 -1.5708 0 0</pose>
        <inertial><mass>0.3</mass><inertia><ixx>0.001</ixx><iyy>0.001</iyy><izz>0.001</izz></inertia></inertial>
        <collision name="c"><geometry><cylinder><radius>0.06</radius><length>0.04</length></cylinder></geometry></collision>
        <visual name="v"><geometry><cylinder><radius>0.06</radius><length>0.04</length></cylinder></geometry></visual>
      </link>

      <joint name="left_wheel_joint" type="revolute"><parent>base_link</parent><child>left_wheel</child><axis><xyz>0 0 1</xyz></axis></joint>
      <joint name="right_wheel_joint" type="revolute"><parent>base_link</parent><child>right_wheel</child><axis><xyz>0 0 1</xyz></axis></joint>

      <plugin filename="ignition-gazebo-diff-drive-system" name="ignition::gazebo::systems::DiffDrive">
        <left_joint>left_wheel_joint</left_joint>
        <right_joint>right_wheel_joint</right_joint>
        <wheel_separation>0.34</wheel_separation>
        <wheel_radius>0.06</wheel_radius>
        <odom_publish_frequency>30</odom_publish_frequency>
        <topic>/cmd_vel</topic>
        <odom_topic>/odom</odom_topic>
        <tf_topic>/tf</tf_topic>
        <frame_id>odom</frame_id>
        <child_frame_id>base_link</child_frame_id>
      </plugin>
    </model>
  </world>
</sdf>`)}`;

  const runArenaBridgeCode = `# Terminal 1 — Start Gazebo Fortress with the arena world
# (If running in a VM/Docker with no GPU, uncomment the next line:)
# export LIBGL_ALWAYS_SOFTWARE=1
ign gazebo -r ~/ros2_ws/src/obstacle_avoider/worlds/arena_obstacle.sdf

# Terminal 2 — Connect Gazebo and ROS 2 with ros_gz_bridge
source /opt/ros/humble/setup.bash
ros2 run ros_gz_bridge parameter_bridge \\
  "/cmd_vel@geometry_msgs/msg/Twist]ignition.msgs.Twist" \\
  "/odom@nav_msgs/msg/Odometry[ignition.msgs.Odometry" \\
  "/tf@tf2_msgs/msg/TFMessage[ignition.msgs.Pose_V" \\
  "/scan@sensor_msgs/msg/LaserScan[ignition.msgs.LaserScan" \\
  "/ultrasonic@sensor_msgs/msg/LaserScan[ignition.msgs.LaserScan" \\
  "/clock@rosgraph_msgs/msg/Clock[ignition.msgs.Clock"`;

  const tfAndTeleopCode = `# Terminal 3 — Link lidar & ultrasonic frames to base_link for RViz2
ros2 run tf2_ros static_transform_publisher --z 0.11 --frame-id base_link --child-frame-id lidar_link &
ros2 run tf2_ros static_transform_publisher --x 0.19 --z 0.02 --frame-id base_link --child-frame-id ultrasonic_link &

# Check topics & drive manually with keyboard (press i=forward, j=left, l=right, k=stop)
ros2 topic list
ros2 run teleop_twist_keyboard teleop_twist_keyboard

# Expected ros2 topic list lines:
# /cmd_vel   /odom   /scan   /tf   /tf_static   /ultrasonic`;

  const rvizStepsCode = `source /opt/ros/humble/setup.bash
rviz2

# Inside the RViz2 window:
# 1. Global Options -> Fixed Frame -> type: odom  (or base_link if testing sensors alone)
# 2. Click Add (+) -> By topic -> /scan -> LaserScan -> OK
# 3. Expand LaserScan -> Size (m): 0.05 -> Color: 242; 84; 27 (bright orange)
# 4. Click Add (+) -> TF (shows odom and base_link arrows)
# 5. Optional: Add /ultrasonic as a second LaserScan in green!`;

  const ultrasonicNodeCode = `import math
import rclpy
from rclpy.node import Node
from sensor_msgs.msg import LaserScan
from geometry_msgs.msg import Twist

class UltrasonicAvoider(Node):
    def __init__(self):
        super().__init__('ultrasonic_avoider')
        self.cmd_pub = self.create_publisher(Twist, '/cmd_vel', 10)
        self.create_subscription(LaserScan, '/ultrasonic', self.scan_cb, 10)

    def scan_cb(self, msg: LaserScan):
        # Keep only real distances (ignore inf / NaN when nothing is close)
        valid = [d for d in msg.ranges if math.isfinite(d) and 0.08 <= d <= 4.0]
        front_dist = min(valid) if valid else 4.0

        cmd = Twist()
        # YOUR TURN: Fill in the if-else rule below!
        # Goal: If front_dist < 0.5, stop forward motion and turn (angular.z = 0.7).
        #       Otherwise, drive straight ahead (linear.x = 0.25, angular.z = 0.0).
        if front_dist < 0.5:
            cmd.linear.x = 0.0
            cmd.angular.z = 0.0   # <-- YOUR TURN: change 0.0 to 0.7
        else:
            cmd.linear.x = 0.0    # <-- YOUR TURN: change 0.0 to 0.25
            cmd.angular.z = 0.0

        self.get_logger().info(f"Front={front_dist:.2f} m -> lin={cmd.linear.x:.2f}, ang={cmd.angular.z:.2f}")
        self.cmd_pub.publish(cmd)

def main():
    rclpy.init()
    rclpy.spin(UltrasonicAvoider())
    rclpy.shutdown()`;

  const buildPhase1Code = `# First press Ctrl+C in teleop_twist_keyboard so nobody fights for /cmd_vel!
# Add to ~/ros2_ws/src/obstacle_avoider/setup.py -> entry_points['console_scripts']:
#   'ultrasonic_avoider = obstacle_avoider.ultrasonic_avoider:main',
#   'lidar_avoider = obstacle_avoider.lidar_avoider:main',

cd ~/ros2_ws && colcon build --packages-select obstacle_avoider
source install/setup.bash
ros2 run obstacle_avoider ultrasonic_avoider

# Expected output:
# [INFO] [ultrasonic_avoider]: Front=1.84 m -> lin=0.25, ang=0.00
# [INFO] [ultrasonic_avoider]: Front=0.47 m -> lin=0.00, ang=0.70`;

  const lidarNodeCode = `import math
import rclpy
from rclpy.node import Node
from sensor_msgs.msg import LaserScan
from geometry_msgs.msg import Twist

def clean_min(slice_vals, max_r=8.0):
    good = [d for d in slice_vals if math.isfinite(d) and 0.12 <= d <= max_r]
    return min(good) if good else max_r

class LidarAvoider(Node):
    def __init__(self):
        super().__init__('lidar_avoider')
        self.cmd_pub = self.create_publisher(Twist, '/cmd_vel', 10)
        self.create_subscription(LaserScan, '/scan', self.scan_cb, 10)

    def scan_cb(self, msg: LaserScan):
        # For 360 rays (-pi to +pi): index 180 is straight ahead (0 deg)!
        right_min = clean_min(msg.ranges[90:150])   # -90 deg to -30 deg
        front_min = clean_min(msg.ranges[150:210])  # -30 deg to +30 deg
        left_min = clean_min(msg.ranges[210:270])   # +30 deg to +90 deg

        cmd = Twist()
        # YOUR TURN: Complete the smart 3-slice steering rule!
        if front_min >= 0.6:
            cmd.linear.x = 0.25
            cmd.angular.z = 0.0
        elif left_min >= right_min:
            cmd.linear.x = 0.0    # <-- YOUR TURN: turn LEFT (+0.7) toward wider left gap
            cmd.angular.z = 0.0
        else:
            cmd.linear.x = 0.0    # <-- YOUR TURN: turn RIGHT (-0.7) toward wider right gap
            cmd.angular.z = 0.0

        self.get_logger().info(f"L={left_min:.2f} F={front_min:.2f} R={right_min:.2f}")
        self.cmd_pub.publish(cmd)

def main():
    rclpy.init()
    rclpy.spin(LidarAvoider())
    rclpy.shutdown()`;

  const runPhase2Code = `cd ~/ros2_ws && colcon build --packages-select obstacle_avoider
source install/setup.bash
ros2 run obstacle_avoider lidar_avoider

# Expected output:
# [INFO] [lidar_avoider]: L=2.10 F=1.42 R=1.85
# [INFO] [lidar_avoider]: L=2.35 F=0.46 R=0.72`;

  const comparisonRows = ULTRASONIC_VS_LIDAR_ROWS.map(
    (r) => `<tr>
      <td class="fw6">${escapeHtml(r.feature)}</td>
      <td>${escapeHtml(r.ultrasonic)}</td>
      <td>${escapeHtml(r.lidar)}</td>
    </tr>`
  ).join('\n');

  const troubleRows = TROUBLESHOOTING_ROWS.map(
    (r) => `<tr>
      <td class="fw6">${escapeHtml(r.symptom)}</td>
      <td>${escapeHtml(r.cause)}</td>
      <td>${escapeHtml(r.fix)}</td>
    </tr>`
  ).join('\n');

  const rubricRows = GRADING_RUBRIC.map(
    (r) => `<tr>
      <td class="fw6">${escapeHtml(r.criterion)}</td>
      <td>${escapeHtml(r.details)}</td>
      <td class="mono num fw6">${r.points}</td>
    </tr>`
  ).join('\n');

  const resourceItems = FREE_RESOURCES.map(
    (res) => `<li>
      <a href="${escapeHtml(res.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(res.title)}</a>
      <span class="res-desc"> — ${escapeHtml(res.description)}</span>
    </li>`
  ).join('\n');

  const instructorNotesItems = INSTRUCTOR_NOTES.map(
    (note) => `<li>${escapeHtml(note)}</li>`
  ).join('\n');

  return `<article class="sheet-doc">
  <!-- HEADER BLOCK -->
  <header id="section-overview" class="card header-card blueprint-header">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <span class="screw bl" aria-hidden="true"></span>
    <span class="screw br" aria-hidden="true"></span>

    <div class="header-top">
      <div class="header-copy">
        <div class="kicker-line">
          <span class="node-dot" aria-hidden="true"></span>
          <span>BEGINNER MISSION · ROS 2 HUMBLE · GAZEBO FORTRESS · RVIZ2</span>
        </div>
        <h1>Mobile Robot Task – Obstacle Avoidance (Ultrasonic → Lidar)</h1>
        <p class="subtitle">
          Teach a tiny two-wheel robot to explore an arena without crashing! First use a single front cone sensor, then upgrade to a 360° laser eye.
        </p>
      </div>
      <div class="header-svg-wrap">
        ${svgHeaderRobotMotif()}
      </div>
    </div>

    <table class="prop-table" aria-label="Task properties">
      <tbody>
        ${propertyRows}
      </tbody>
    </table>
  </header>

  <!-- A. THE BIG PICTURE -->
  <section id="section-big-picture" class="card mindmap-card" aria-labelledby="big-picture-title">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot lime" aria-hidden="true"></span>
      <h2 id="big-picture-title">The Big Picture: How the Robot Stays Safe</h2>
    </div>
    <p class="lead">
      Every smart robot repeats three simple steps: look around, make a quick choice, and steer its wheels.
    </p>
    <figure class="svg-figure">
      ${svgBigPictureMindMap()}
      <figcaption>Figure 1 · Mind map of the 5 parts working together: Sense, Think, Move, Gazebo, and RViz2.</figcaption>
    </figure>
    <figure class="svg-figure">
      ${svgSenseThinkLoop()}
      <figcaption>Figure 2 · The Sense → Think → Move loop repeated 10 times every second.</figcaption>
    </figure>
    <div class="build-strip">
      <div class="build-pill"><strong>1 World:</strong> <code>arena_obstacle.sdf</code> (8×8 m walled room + 5 blocks)</div>
      <div class="build-pill"><strong>1 Robot:</strong> <code>tiny_bot</code> (2 wheels, caster, ultrasonic + 360° lidar)</div>
      <div class="build-pill"><strong>2 Tiny Nodes:</strong> <code>ultrasonic_avoider.py</code> &amp; <code>lidar_avoider.py</code></div>
    </div>
  </section>

  <!-- B. FINISH CHECKLIST -->
  <section id="section-checklist" class="card checklist-card" aria-labelledby="checklist-title">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot lime" aria-hidden="true"></span>
      <h2 id="checklist-title">Finish Checklist</h2>
      <span class="checklist-counter mono" id="checklist-counter">0 / 7 done</span>
    </div>
    <div class="checklist-list">
      ${checklistRows}
    </div>
  </section>

  <!-- C. PART 0 – IDEAS IN 5 MINUTES -->
  <section id="section-part-0" class="card concept-card" aria-labelledby="part-0">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <span class="part-num mono">00</span>
      <h2 id="part-0">Part 0 – Ideas in 5 Minutes</h2>
    </div>
    <p class="lead">
      No scary math! Learn five simple words using everyday pictures before we type our first command.
    </p>
    <div class="concept-grid">
      <div class="concept-item">
        <h3>1. Topic = Radio channel</h3>
        <p>Nodes tune into named channels like <code>/scan</code> or <code>/cmd_vel</code> to send and read messages.</p>
      </div>
      <div class="concept-item">
        <h3>2. Sensor = Robot&apos;s eyes</h3>
        <p>Lidar is like a bat shouting light pulses and timing how fast echoes bounce back.</p>
      </div>
      <div class="concept-item">
        <h3>3. LaserScan = List of distances</h3>
        <p>A message holding meters to the nearest wall in each direction: <code>[3.2, 1.9, 0.45, ...]</code>.</p>
      </div>
      <div class="concept-item">
        <h3>4. Twist = Gas + steering wheel</h3>
        <p>A driving note on <code>/cmd_vel</code> with two speeds: go straight (<code>linear.x</code>) and spin (<code>angular.z</code>).</p>
      </div>
    </div>
    <div class="callout-info">
      <strong>5. Gazebo vs RViz2:</strong> <strong>Gazebo</strong> is the real simulated room with gravity and walls. <strong>RViz2</strong> is the robot&apos;s own glasses showing only the dots its sensors detect!
    </div>
    <figure class="svg-figure">
      ${svgSystemArchitecture()}
      <figcaption>Figure 3 · System architecture: Gazebo talks through ros_gz_bridge to your node and RViz2.</figcaption>
    </figure>
  </section>

  <!-- D. PART 1 – SETUP -->
  <section id="section-part-1" class="card" aria-labelledby="part-1">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <span class="part-num mono">01</span>
      <h2 id="part-1">Part 1 – Setup Tools &amp; Workspace</h2>
    </div>
    <p>Install the ROS 2 Humble bridge, RViz2 viewer, and keyboard driver on <strong>Ubuntu 22.04</strong>:</p>
    ${renderCodeBlock(setupAptCode, 'bash · ubuntu 22.04 + ros 2 humble')}
    <p>Create your new Python package called <code>obstacle_avoider</code> and test building it once:</p>
    ${renderCodeBlock(createPkgCode, 'bash · create & build package')}
  </section>

  <!-- E. PART 2 – OPEN THE WORLD AND DRIVE BY KEYBOARD -->
  <section id="section-part-2" class="card" aria-labelledby="part-2">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <span class="part-num mono">02</span>
      <h2 id="part-2">Part 2 – Open the World &amp; Drive by Keyboard</h2>
    </div>
    <p>Save this full arena and robot file at <code>~/ros2_ws/src/obstacle_avoider/worlds/arena_obstacle.sdf</code>. Everything inside is ready for you!</p>
    ${renderCodeBlock('', 'xml · worlds/arena_obstacle.sdf (GIVEN)', arenaWorldSdfHighlighted)}
    <p class="micro-note">
      <span class="verify-tag">verify</span> If a VM or older Fortress release ignores <code>&lt;ignition_frame_id&gt;</code>, check the header with <code>ros2 topic echo /scan --once | head</code>.
    </p>

    <div class="split-two align-top">
      <figure class="svg-figure">
        ${svgArenaTopDownMap()}
        <figcaption>Figure 4 · Top-down arena map showing walls, 5 obstacles, and tiny_bot at (0, 0).</figcaption>
      </figure>
      <div class="capture-slot">
        <span class="cam-glyph" aria-hidden="true">📷</span>
        <strong>Put your own screenshot here</strong>
        <span>Snap a photo of Gazebo Fortress showing <code>tiny_bot</code> inside the walled arena.</span>
      </div>
    </div>

    <p>Open Gazebo Fortress, start the bridge, connect static transforms, and drive with your keyboard:</p>
    ${renderCodeBlock(runArenaBridgeCode, 'bash · terminal 1 & 2 (gazebo + ros_gz_bridge)')}
    ${renderCodeBlock(tfAndTeleopCode, 'bash · terminal 3 (tf + teleop keyboard)')}

    <div class="callout-question">
      <span class="q-icon" aria-hidden="true">🤔</span>
      <div>
        <strong>Quick puzzle:</strong> Run <code>ros2 topic echo /scan --once</code> and drive straight toward a wall with <code>i</code>. Which numbers inside <code>ranges</code> get smaller as you get closer?
      </div>
    </div>
  </section>

  <!-- F. PART 3 – SEE THROUGH THE ROBOT'S EYES IN RVIZ2 -->
  <section id="section-part-3" class="card" aria-labelledby="part-3">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <span class="part-num mono">03</span>
      <h2 id="part-3">Part 3 – See Through the Robot&apos;s Eyes in RViz2</h2>
    </div>
    <p>Keep Gazebo and the bridge running. Open <strong>RViz2</strong> in Terminal 4 so you can see the walls turn into bright orange laser dots:</p>
    ${renderCodeBlock(rvizStepsCode, 'bash · terminal 4 (rviz2 setup)')}
    <div class="split-two align-top">
      <figure class="svg-figure">
        ${svgMockRvizScreenshot()}
        <figcaption>Figure 5 · Mock RViz2 view with Fixed Frame = odom and orange /scan dots on walls.</figcaption>
      </figure>
      <div class="capture-slot">
        <span class="cam-glyph" aria-hidden="true">📷</span>
        <strong>Put your own screenshot here</strong>
        <span>Snap RViz2 showing orange <code>/scan</code> wall dots and the <code>odom → base_link</code> arrow.</span>
      </div>
    </div>
  </section>

  <!-- G. PART 4 – PHASE 1: ULTRASONIC AVOIDER -->
  <section id="section-part-4" class="card" aria-labelledby="part-4">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <span class="part-num mono">04</span>
      <h2 id="part-4">Part 4 – Phase 1: Ultrasonic Avoider</h2>
    </div>
    <div class="callout-info">
      <strong>Honest note — We pretend a laser is an ultrasonic sensor!</strong> Gazebo Fortress has no built-in ultrasonic tag, so we aimed a tiny 5-beam narrow-cone <code>gpu_lidar</code> straight ahead on <code>/ultrasonic</code>.
    </div>

    <div class="split-two">
      <figure class="svg-figure">
        ${svgUltrasonicCone()}
        <figcaption>Figure 6 · Front ~15° ultrasonic cone checking for walls closer than 0.5 m.</figcaption>
      </figure>
      <figure class="svg-figure">
        ${svgPhase1FlowAndPath()}
        <figcaption>Figure 7 · Expected Phase 1 path: drive straight until &lt; 0.5 m, turn left, keep going.</figcaption>
      </figure>
    </div>

    <p>Save this file at <code>~/ros2_ws/src/obstacle_avoider/obstacle_avoider/ultrasonic_avoider.py</code> and finish the <strong>YOUR TURN</strong> lines:</p>
    ${renderCodeBlock(ultrasonicNodeCode, 'python · obstacle_avoider/ultrasonic_avoider.py')}
    ${renderCodeBlock(buildPhase1Code, 'bash · build & run phase 1')}
  </section>

  <!-- H. PART 5 – PHASE 2: LIDAR AVOIDER -->
  <section id="section-part-5" class="card" aria-labelledby="part-5">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <span class="part-num mono">05</span>
      <h2 id="part-5">Part 5 – Phase 2: 360° Lidar Avoider</h2>
    </div>
    <p>Phase 1 always turns left blindly. Now use the 360° <code>/scan</code> ring split into <strong>Left</strong>, <strong>Front</strong>, and <strong>Right</strong> slices so the robot steers toward the wider gap!</p>

    <div class="split-two">
      <figure class="svg-figure">
        ${svgLidarSlicesRing()}
        <figcaption>Figure 8 · 360° Lidar ring: index 180 is straight ahead, Right is [90..150], Left is [210..270].</figcaption>
      </figure>
      <figure class="svg-figure">
        ${svgPhase2FlowAndPath()}
        <figcaption>Figure 9 · Phase 2 flowchart and smart path choosing the wider corridor.</figcaption>
      </figure>
    </div>

    <p>Save this file at <code>~/ros2_ws/src/obstacle_avoider/obstacle_avoider/lidar_avoider.py</code> and complete the <strong>YOUR TURN</strong> lines:</p>
    ${renderCodeBlock(lidarNodeCode, 'python · obstacle_avoider/lidar_avoider.py')}
    ${renderCodeBlock(runPhase2Code, 'bash · build & run phase 2')}

    <h3>Ultrasonic vs 360° Lidar</h3>
    <table class="data-table">
      <thead>
        <tr>
          <th style="width: 26%;">Feature</th>
          <th style="width: 37%;">Phase 1 · Ultrasonic Cone</th>
          <th style="width: 37%;">Phase 2 · 360° Lidar</th>
        </tr>
      </thead>
      <tbody>
        ${comparisonRows}
      </tbody>
    </table>
  </section>

  <!-- I. PART 6 – TEST AND FIX -->
  <section id="section-part-6" class="card" aria-labelledby="part-6">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <span class="part-num mono">06</span>
      <h2 id="part-6">Part 6 – Test, Tune &amp; Quick Fixes</h2>
    </div>
    <ul class="tips-list">
      <li><strong>Restart clean between runs:</strong> Run <code>pkill -f "ign gazebo"</code> before reopening the arena so old copies don&apos;t fight.</li>
      <li><strong>Start gentle:</strong> Keep forward speed at <code>0.25 m/s</code>, turn speed at <code>0.7 rad/s</code>, and stop threshold around <code>0.5–0.6 m</code>.</li>
      <li><strong>VM / Docker graphics note:</strong> If <code>/scan</code> stays empty, run <code>export LIBGL_ALWAYS_SOFTWARE=1</code> or switch <code>ogre2</code> to <code>ogre</code>.</li>
    </ul>

    <table class="data-table trouble-table">
      <thead>
        <tr>
          <th style="width: 28%;">What happened</th>
          <th style="width: 34%;">Why it happened</th>
          <th style="width: 38%;">Easy fix</th>
        </tr>
      </thead>
      <tbody>
        ${troubleRows}
      </tbody>
    </table>
  </section>

  <!-- J. EXPECTED OUTPUTS & DEFINITION OF DONE -->
  <section id="section-expected" class="card expected-card" aria-labelledby="expected-title">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot lime" aria-hidden="true"></span>
      <h2 id="expected-title">Expected Outputs &amp; Definition of Done</h2>
    </div>

    <figure class="svg-figure">
      ${svgMockTerminalEcho()}
      <figcaption>Figure 10 · Example output from ros2 topic echo /cmd_vel --once and lidar_avoider.</figcaption>
    </figure>

    <div class="expected-stack">
      <div class="scoreboard-grid">
        <div class="score-tile">
          <div class="score-val mono">60 s</div>
          <div class="score-lbl">Drives a full minute with zero wall crashes</div>
        </div>
        <div class="score-tile">
          <div class="score-val mono">≥ 0.2 m</div>
          <div class="score-lbl">Keeps safe breathing room from every obstacle</div>
        </div>
        <div class="score-tile">
          <div class="score-val mono">&lt; 5 s</div>
          <div class="score-lbl">Never gets stuck wobbling in a corner</div>
        </div>
      </div>

      <div class="success-box">
        <h3>Definition of Done</h3>
        <p class="done-copy">
          Your task is complete when <strong>tiny_bot</strong> drives around the Gazebo arena for 60 seconds without hitting any wall or obstacle, shows live orange laser scans in RViz2, and runs both your ultrasonic and 3-slice lidar nodes cleanly.
        </p>
      </div>
    </div>
  </section>

  <!-- K & L. DELIVERABLES + GRADING RUBRIC -->
  <section id="section-deliverables" class="card deliverables-card" aria-labelledby="deliverables-title">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <h2 id="deliverables-title">What to Hand In (Deliverables)</h2>
    </div>
    <ol class="deliv-list">
      <li><strong>Screen recording:</strong> Gazebo and RViz2 side by side for both Phase 1 (Ultrasonic) and Phase 2 (Lidar).</li>
      <li><strong>RViz2 screenshot:</strong> Clear picture showing orange <code>/scan</code> dots around the arena walls and obstacles.</li>
      <li><strong>Both Python files:</strong> Your finished <code>ultrasonic_avoider.py</code> and <code>lidar_avoider.py</code> with your tuned thresholds.</li>
      <li><strong>3-sentence reflection:</strong> Three short sentences explaining what worked, what failed, and how Lidar improved steering.</li>
      <li><strong>Short LinkedIn post:</strong> 3–4 friendly sentences sharing your demo video and what you learned about ROS 2 sensors.</li>
    </ol>
    <div class="split-two">
      <div class="capture-slot">
        <span class="cam-glyph" aria-hidden="true">📷</span>
        <strong>Put your own screenshot here</strong>
        <span>Gazebo + RViz2 side-by-side frame from your Phase 1 ultrasonic test.</span>
      </div>
      <div class="capture-slot">
        <span class="cam-glyph" aria-hidden="true">📷</span>
        <strong>Put your own screenshot here</strong>
        <span>Gazebo + RViz2 side-by-side frame from your Phase 2 3-slice lidar test.</span>
      </div>
    </div>
  </section>

  <section class="card rubric-card" aria-labelledby="rubric-title">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <h2 id="rubric-title">Grading Rubric (100 Points)</h2>
    </div>
    <table class="data-table rubric-table">
      <thead>
        <tr>
          <th style="width: 28%;">Part</th>
          <th style="width: 60%;">How to get full points</th>
          <th style="width: 12%;">Pts</th>
        </tr>
      </thead>
      <tbody>
        ${rubricRows}
        <tr class="total-row">
          <td colspan="2" class="fw6">Total Score</td>
          <td class="mono num fw6">100</td>
        </tr>
      </tbody>
    </table>
  </section>

  <!-- M & N. FREE RESOURCES & OPTIONAL CHALLENGES -->
  <section id="section-resources" class="card resources-card" aria-labelledby="resources-title">
    <span class="screw tl" aria-hidden="true"></span>
    <span class="screw tr" aria-hidden="true"></span>
    <div class="split-two align-top">
      <div>
        <div class="section-head">
          <span class="node-dot" aria-hidden="true"></span>
          <h2 id="resources-title">Free Helpful Links</h2>
        </div>
        <ul class="res-list">
          ${resourceItems}
        </ul>
      </div>
      <div>
        <div class="section-head">
          <span class="node-dot lime" aria-hidden="true"></span>
          <h2>Optional Challenges (Level Up!)</h2>
        </div>
        <ul class="adv-list">
          <li><strong>Wall following:</strong> Keep the right-side distance locked near <code>0.7 m</code> to hug every wall smoothly.</li>
          <li><strong>Goal seeking:</strong> Read <code>/odom</code> and steer toward <code>(3.0, 3.0)</code> while still dodging obstacles.</li>
          <li><strong>SLAM Toolbox map:</strong> Install <code>ros-humble-slam-toolbox</code> and build a 2D map of the arena.</li>
          <li><strong>Nav2 navigation:</strong> Send click-to-go waypoints in RViz2 using the ROS 2 Nav2 stack.</li>
          <li><strong>Add a camera:</strong> Mount a Gazebo <code>camera</code> sensor on the front of <code>tiny_bot</code> and view it in <code>rqt_image_view</code>.</li>
        </ul>
      </div>
    </div>
  </section>

  <!-- O. NOTES FOR THE INSTRUCTOR -->
  <section class="card instructor-card" aria-labelledby="instructor-title">
    <div class="section-head">
      <span class="node-dot" aria-hidden="true"></span>
      <h2 id="instructor-title">Notes for the Instructor (Design Fixes Applied)</h2>
    </div>
    <ul class="notes-list">
      ${instructorNotesItems}
    </ul>
  </section>
</article>`;
}

export const TASK_SHEET_CSS = `
  :root {
    --bg-canvas: #D8DADF;
    --bg-card: #EAEBEC;
    --bg-inset: #E4E5E7;
    --ink: #262626;
    --ink-muted: #5A5D62;
    --border: #C8CACD;
    --border-strong: #9EA3A8;
    --orange: #F2541B;
    --orange-ink: #C93B08;
    --silver: #9EA3A8;
    --lime: #A4C639;
    --lime-ink: #4D6310;
    --code-bg: #222426;
    --code-fg: #E6E8EB;
  }

  * { box-sizing: border-box; }

  html { scroll-behavior: smooth; }

  html, body {
    margin: 0;
    padding: 0;
    background: var(--bg-canvas);
    color: var(--ink);
    font-family: 'Inter Tight', -apple-system, BlinkMacSystemFont, sans-serif;
    font-size: 13.5px;
    line-height: 1.5;
    -webkit-font-smoothing: antialiased;
  }

  .mono, code, pre {
    font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
    font-variant-numeric: tabular-nums;
  }

  .num { font-variant-numeric: tabular-nums; text-align: right; }
  .fw6 { font-weight: 600; }

  .sheet-doc {
    width: 100%;
    max-width: 210mm;
    margin: 0 auto;
    padding: 16px 0 32px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    overflow-x: clip;
  }

  body.standalone-sheet .sheet-doc {
    padding: 18px 14px 32px;
  }

  .card {
    position: relative;
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: 12px;
    padding: 18px 20px;
    min-width: 0;
    scroll-margin-top: 78px;
    box-shadow: 0 12px 32px rgba(38, 38, 38, 0.06);
  }

  .pdf-export-page {
    width: 794px;
    height: 1123px;
    background: #EAEBEC;
    color: #262626;
    padding: 36px 42px 34px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    box-sizing: border-box;
    font-family: 'Inter Tight', -apple-system, BlinkMacSystemFont, sans-serif;
  }
  .pdf-export-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid #C8CACD;
    padding-bottom: 8px;
    margin-bottom: 12px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 9.5px;
    color: #5A5D62;
  }
  .pdf-export-head strong { color: #262626; font-weight: 700; }
  .pdf-export-body {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    gap: 10px;
    overflow: hidden;
  }
  .pdf-export-page .card {
    background: #F4F5F6;
    box-shadow: none;
    padding: 12px 15px;
    border-radius: 10px;
  }
  .pdf-export-page .blueprint-header {
    background-color: #EFF0F2;
  }
  .pdf-export-page code {
    border: none;
    border-radius: 0;
    padding: 0 1px;
    background: transparent;
    font-weight: 600;
    color: #1F2124;
  }
  .pdf-export-page .code-shell pre code {
    background: transparent;
    font-weight: 400;
    color: var(--code-fg);
    padding: 0;
  }
  .pdf-export-page .callout-question > div {
    min-width: 0;
    flex: 1;
  }
  .pdf-export-page .code-shell pre {
    white-space: pre-wrap;
    word-break: break-word;
    font-size: 9.2px;
    line-height: 1.32;
    padding: 8px 11px;
  }
  .pdf-export-foot {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-top: 1px solid #C8CACD;
    padding-top: 8px;
    margin-top: 10px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 9.5px;
    color: #5A5D62;
  }
  .pdf-export-foot .page-num { color: #262626; font-weight: 600; }

  .header-card,
  .checklist-card,
  .mindmap-card,
  .concept-card,
  .expected-card,
  .deliverables-card,
  .rubric-card,
  .resources-card,
  .instructor-card,
  .code-group {
    page-break-inside: avoid;
    break-inside: avoid;
  }

  .screw {
    position: absolute;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: radial-gradient(circle at 35% 35%, #D7D9DC 0%, #9EA3A8 70%, #7C8187 100%);
    border: 0.5px solid #8A8F95;
    pointer-events: none;
  }
  .screw.tl { top: 8px; left: 8px; }
  .screw.tr { top: 8px; right: 8px; }
  .screw.bl { bottom: 8px; left: 8px; }
  .screw.br { bottom: 8px; right: 8px; }

  .blueprint-header {
    background-color: #ECEDEF;
    background-image:
      linear-gradient(to right, rgba(158, 163, 168, 0.16) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(158, 163, 168, 0.16) 1px, transparent 1px);
    background-size: 18px 18px;
    border-top: 3px solid var(--orange);
  }

  .header-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 18px;
    margin-bottom: 14px;
  }

  .header-copy { flex: 1; min-width: 0; }

  .kicker-line {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 9.5px;
    font-weight: 600;
    letter-spacing: 0.03em;
    color: var(--ink-muted);
    margin-bottom: 6px;
  }

  h1 {
    margin: 0 0 6px;
    font-family: 'Sora', sans-serif;
    font-size: 22.5px;
    line-height: 1.15;
    font-weight: 800;
    color: var(--ink);
    letter-spacing: -0.02em;
    text-wrap: balance;
  }

  h2 {
    margin: 0;
    font-family: 'Sora', sans-serif;
    font-size: 15px;
    line-height: 1.25;
    font-weight: 700;
    color: var(--ink);
  }

  h3 {
    margin: 0 0 5px;
    font-family: 'Sora', sans-serif;
    font-size: 12.5px;
    font-weight: 700;
    color: var(--ink);
  }

  .subtitle {
    margin: 0;
    color: var(--ink-muted);
    font-size: 13px;
    max-width: 56ch;
  }

  .header-svg-wrap {
    flex-shrink: 0;
    max-width: 100%;
    background: rgba(241, 242, 244, 0.85);
    border-radius: 8px;
  }
  .header-svg-wrap svg {
    max-width: 100%;
    height: auto;
    display: block;
  }

  .prop-table {
    width: 100%;
    border-collapse: collapse;
    background: var(--bg-card);
    border: 1px solid var(--border);
    border-radius: 8px;
    overflow: hidden;
    font-size: 12.5px;
  }
  .prop-table th, .prop-table td {
    padding: 6px 10px;
    border-bottom: 1px solid var(--border);
    text-align: left;
  }
  .prop-table tr:last-child th, .prop-table tr:last-child td { border-bottom: none; }
  .prop-table th {
    width: 155px;
    color: var(--ink-muted);
    font-weight: 500;
    background: var(--bg-inset);
    border-right: 1px solid var(--border);
  }

  .prop-priority {
    display: inline-block;
    padding: 1px 8px;
    border-radius: 999px;
    background: #F6DFD6;
    color: var(--orange-ink);
    border: 1px solid #E4A893;
    font-size: 11px;
    font-weight: 600;
  }
  .tag-pill {
    display: inline-block;
    padding: 1px 8px;
    border-radius: 999px;
    background: var(--bg-inset);
    border: 1px solid var(--border);
    color: var(--ink);
    font-size: 11px;
    font-weight: 500;
    margin-right: 4px;
  }

  .section-head {
    display: flex;
    align-items: center;
    gap: 9px;
    margin-bottom: 11px;
    padding-bottom: 8px;
    border-bottom: 1px solid var(--border);
  }

  .node-dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: var(--orange);
    flex-shrink: 0;
  }
  .node-dot.lime { background: var(--lime); border: 1px solid var(--lime-ink); }

  .part-num {
    font-size: 11px;
    font-weight: 600;
    color: #EAEBEC;
    background: var(--ink);
    padding: 1px 6px;
    border-radius: 4px;
  }

  .checklist-counter {
    margin-left: auto;
    font-size: 11.5px;
    font-weight: 600;
    color: var(--lime-ink);
    background: #EDF3DB;
    border: 1px solid #C2D685;
    padding: 2px 8px;
    border-radius: 999px;
  }

  .checklist-list { display: flex; flex-direction: column; gap: 6px; }
  .chk-row {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 6px 10px;
    background: var(--bg-inset);
    border: 1px solid var(--border);
    border-radius: 7px;
    cursor: pointer;
    transition: border-color 140ms ease, background 140ms ease;
  }
  .chk-row:hover { border-color: var(--border-strong); background: #E9EAEC; }
  .chk-row input {
    position: absolute;
    opacity: 0;
    width: 1px;
    height: 1px;
    pointer-events: none;
  }
  .chk-box {
    width: 16px;
    height: 16px;
    border-radius: 4px;
    border: 1.5px solid var(--border-strong);
    background: #EAEBEC;
    flex-shrink: 0;
    position: relative;
  }
  .chk-row input:checked + .chk-box {
    background: var(--orange);
    border-color: var(--orange-ink);
  }
  .chk-row input:checked + .chk-box::after {
    content: "";
    position: absolute;
    left: 4px;
    top: 1px;
    width: 5px;
    height: 9px;
    border: solid #F1F2F4;
    border-width: 0 2px 2px 0;
    transform: rotate(42deg);
  }
  .chk-row input:checked ~ .chk-text {
    text-decoration: line-through;
    color: var(--ink-muted);
  }
  .chk-text { flex: 1; font-size: 12.8px; }
  .chk-ref {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10.5px;
    color: var(--ink-muted);
    background: var(--bg-card);
    border: 1px solid var(--border);
    padding: 1px 6px;
    border-radius: 4px;
    flex-shrink: 0;
  }

  p { margin: 0 0 9px; }
  p:last-child { margin-bottom: 0; }
  .lead { font-size: 13.5px; color: var(--ink); }

  code {
    background: var(--bg-inset);
    border: 1px solid var(--border);
    padding: 0 4px;
    border-radius: 4px;
    font-size: 11.8px;
    color: #1F2124;
  }

  .build-strip {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
    margin-top: 8px;
  }
  .build-pill {
    background: var(--bg-inset);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 8px 10px;
    font-size: 12px;
    line-height: 1.4;
  }

  .concept-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
    margin: 10px 0 12px;
  }
  .concept-item {
    background: var(--bg-inset);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 10px 12px;
  }
  .concept-item p { margin: 0; font-size: 12.5px; color: var(--ink-muted); }

  .svg-figure {
    margin: 10px 0;
    page-break-inside: avoid;
    break-inside: avoid;
  }
  .svg-figure svg {
    width: 100%;
    height: auto;
    display: block;
    border-radius: 8px;
  }
  .svg-figure figcaption {
    margin-top: 5px;
    font-family: 'JetBrains Mono', monospace;
    font-size: 10.5px;
    color: var(--ink-muted);
  }

  .code-shell {
    border-radius: 9px;
    overflow: hidden;
    border: 1px solid #3A3D42;
    background: var(--code-bg);
    margin: 8px 0 10px;
  }
  .code-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #2C2F33;
    border-bottom: 1px solid #3C4046;
    padding: 5px 10px;
  }
  .code-dots { display: inline-flex; gap: 5px; }
  .code-dots i {
    display: inline-block;
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #5C6168;
  }
  .code-dots i:first-child { background: var(--orange); }
  .code-lang {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    color: #B4B8BE;
  }
  .code-shell pre {
    margin: 0;
    padding: 10px 13px;
    overflow-x: auto;
    color: var(--code-fg);
    font-size: 11px;
    line-height: 1.45;
    tab-size: 4;
  }
  .code-shell pre code {
    background: transparent;
    border: none;
    padding: 0;
    color: inherit;
    font-size: inherit;
  }

  .verify-tag {
    display: inline-block;
    background: var(--orange);
    color: #F4F5F6;
    font-family: 'JetBrains Mono', monospace;
    font-size: 9.5px;
    font-weight: 700;
    padding: 0 5px;
    border-radius: 3px;
    text-transform: uppercase;
    letter-spacing: 0.04em;
    vertical-align: middle;
  }

  .split-two {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    margin: 8px 0;
    align-items: stretch;
  }
  .split-two.align-top { align-items: start; }

  .callout-info {
    background: var(--bg-inset);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 10px 12px;
    font-size: 12.5px;
    margin: 8px 0;
  }
  .callout-question {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    background: #F6ECE8;
    border: 1px solid #E4A893;
    border-radius: 8px;
    padding: 10px 12px;
    margin: 10px 0 2px;
    font-size: 12.5px;
  }
  .q-icon { font-size: 17px; line-height: 1.2; flex-shrink: 0; }

  .capture-slot {
    border: 1.5px dashed var(--border-strong);
    background: var(--bg-inset);
    border-radius: 8px;
    padding: 16px 14px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 5px;
    min-height: 148px;
    color: var(--ink-muted);
    font-size: 12px;
    page-break-inside: avoid;
    break-inside: avoid;
  }
  .capture-slot strong { color: var(--ink); font-size: 12.5px; }
  .cam-glyph { font-size: 20px; }

  .tips-list, .deliv-list, .res-list, .adv-list, .notes-list {
    margin: 6px 0 8px;
    padding-left: 18px;
  }
  .tips-list li, .deliv-list li, .res-list li, .adv-list li, .notes-list li {
    margin-bottom: 5px;
    font-size: 12.8px;
  }

  .data-table {
    width: 100%;
    border-collapse: collapse;
    background: var(--bg-inset);
    border: 1px solid var(--border);
    border-radius: 8px;
    overflow: hidden;
    margin: 8px 0 4px;
    font-size: 12.2px;
  }
  .data-table th, .data-table td {
    padding: 7px 9px;
    border-bottom: 1px solid var(--border);
    border-right: 1px solid var(--border);
    text-align: left;
    vertical-align: top;
  }
  .data-table th:last-child, .data-table td:last-child { border-right: none; }
  .data-table tr:last-child td { border-bottom: none; }
  .data-table thead th {
    background: #DFE1E4;
    font-family: 'Sora', sans-serif;
    font-size: 11.5px;
    font-weight: 700;
    color: var(--ink);
  }
  .total-row td { background: #DFE1E4; }

  .expected-stack { display: flex; flex-direction: column; gap: 10px; margin-top: 8px; }
  .scoreboard-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
  }
  .score-tile {
    background: var(--bg-inset);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 10px 12px;
    text-align: center;
  }
  .score-val {
    font-size: 18px;
    font-weight: 700;
    color: var(--orange-ink);
    margin-bottom: 3px;
  }
  .score-lbl { font-size: 11.8px; color: var(--ink-muted); }

  .success-box {
    background: #EDF3DB;
    border: 1px solid #B5CA74;
    border-radius: 8px;
    padding: 11px 14px;
  }
  .done-copy { margin: 0; font-size: 12.8px; color: #262626; }

  .res-list a {
    color: var(--orange-ink);
    font-weight: 600;
    text-decoration: none;
    border-bottom: 1px solid rgba(201, 59, 8, 0.35);
  }
  .res-list a:hover { border-bottom-color: var(--orange-ink); }
  .res-desc { color: var(--ink-muted); }

  .micro-note { font-size: 11.5px; color: var(--ink-muted); margin-top: 4px; }

  .instructor-card {
    background: #E8E9EC;
    border-style: dashed;
  }

  .standalone-bar {
    position: sticky;
    top: 0;
    z-index: 30;
    background: rgba(228, 229, 231, 0.95);
    border-bottom: 1px solid var(--border);
    backdrop-filter: blur(6px);
  }
  .standalone-bar-inner {
    max-width: 210mm;
    margin: 0 auto;
    padding: 10px 14px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
  }
  .standalone-brand {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    font-family: 'Sora', sans-serif;
    font-size: 12.5px;
    font-weight: 700;
    color: var(--ink);
  }
  .standalone-print-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    background: var(--ink);
    color: #F1F2F4;
    border: none;
    border-radius: 8px;
    padding: 7px 12px;
    font-family: 'Inter Tight', sans-serif;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
  }
  .standalone-print-btn:hover { background: #383A3E; }

  .screen-footer {
    text-align: center;
    font-family: 'JetBrains Mono', monospace;
    font-size: 11px;
    color: var(--ink-muted);
    padding: 8px 0 22px;
  }

  @page {
    size: A4 portrait;
    margin: 13mm 12mm 16mm 12mm;
    @top-left {
      content: "MOBILE ROBOT TASK – OBSTACLE AVOIDANCE";
      font-family: 'JetBrains Mono', monospace;
      font-size: 7.5pt;
      color: #6B7076;
    }
    @top-right {
      content: "ROS 2 HUMBLE · GAZEBO FORTRESS · RVIZ2";
      font-family: 'JetBrains Mono', monospace;
      font-size: 7.5pt;
      color: #6B7076;
    }
    @bottom-center {
      content: "Obstacle Avoidance Task · page " counter(page);
      font-family: 'JetBrains Mono', monospace;
      font-size: 8.5pt;
      color: #4A4D52;
    }
  }

  @media print {
    html, body {
      background: #FFFFFF !important;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }
    .no-print, .screen-footer {
      display: none !important;
    }
    .sheet-doc {
      max-width: none;
      padding: 0;
      gap: 11px;
    }
    .card {
      background: #F7F8F9 !important;
      border: 1px solid #C8CACD !important;
      box-shadow: none !important;
      padding: 13px 15px;
    }
    .blueprint-header {
      background-color: #F2F3F5 !important;
    }
    .code-shell pre {
      white-space: pre-wrap;
      word-break: break-word;
      font-size: 9.2px;
      line-height: 1.32;
      padding: 8px 11px;
    }
  }

  @media (max-width: 720px) {
    .header-top { flex-direction: column; align-items: flex-start; }
    .concept-grid, .split-two, .build-strip, .scoreboard-grid { grid-template-columns: 1fr; }
    .prop-table th { width: 115px; }
    .data-table { display: block; overflow-x: auto; }
  }
`;

export function buildStandaloneHtmlDocument(): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Mobile Robot Task – Obstacle Avoidance (Ultrasonic → Lidar)</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Sora:wght@600;700;800&display=swap" rel="stylesheet" />
  <style>${TASK_SHEET_CSS}</style>
</head>
<body class="standalone-sheet">
  <div class="standalone-bar no-print">
    <div class="standalone-bar-inner">
      <span class="standalone-brand">
        <span class="node-dot" aria-hidden="true"></span>
        <span>Mobile Robot Task – Obstacle Avoidance · Print View</span>
      </span>
      <button type="button" class="standalone-print-btn" onclick="window.print()">
        Print / Save as PDF
      </button>
    </div>
  </div>
  ${buildTaskSheetBodyHtml({ interactiveReactCheckboxes: false })}
  <footer class="screen-footer">Obstacle Avoidance Task · A4 Print-Ready Student Sheet</footer>
  <script>
    (function () {
      var KEY = 'obstacle_avoidance_checklist_v1';
      var saved = {};
      try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) {}
      var inputs = document.querySelectorAll('input[data-checklist-id]');
      var counter = document.getElementById('checklist-counter');
      function updateCounter() {
        var done = 0;
        inputs.forEach(function (el) { if (el.checked) done++; });
        if (counter) counter.textContent = done + ' / ' + inputs.length + ' done';
      }
      inputs.forEach(function (el) {
        var id = el.getAttribute('data-checklist-id');
        if (saved[id]) el.checked = true;
        el.addEventListener('change', function () {
          saved[id] = el.checked;
          try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
          updateCounter();
        });
      });
      updateCounter();
    })();
  </script>
</body>
</html>`;
}
