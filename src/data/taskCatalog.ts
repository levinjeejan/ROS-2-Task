import {
  DRONE_QR_CHECKLIST_ITEMS,
  DRONE_QR_SECTIONS,
} from './droneQrContent';
import {
  E_PATH_CHECKLIST_ITEMS,
  E_PATH_SECTIONS,
} from './ePathFinderContent';
import {
  GUST_RIDER_CHECKLIST_ITEMS,
  GUST_RIDER_SECTIONS,
} from './gustRiderContent';
import {
  NEVER_FALL_CHECKLIST_ITEMS,
  NEVER_FALL_SECTIONS,
} from './neverFallContent';
import {
  ROVER_CHECKLIST_ITEMS,
  ROVER_SECTIONS,
} from './roverIsaacContent';
import {
  SPACE_INSPECTOR_CHECKLIST_ITEMS,
  SPACE_INSPECTOR_SECTIONS,
} from './spaceInspectorContent';
import {
  SPACE_INSPECTOR_GZ_CHECKLIST_ITEMS,
  SPACE_INSPECTOR_GZ_SECTIONS,
} from './spaceInspectorGazeboContent';
import {
  CHECKLIST_ITEMS as OBSTACLE_CHECKLIST_ITEMS,
  TASK_SECTIONS as OBSTACLE_SECTIONS,
} from './taskContent';
import {
  WEAR_WATCHER_CHECKLIST_ITEMS,
  WEAR_WATCHER_SECTIONS,
} from './wearWatcherContent';
import type { TaskId, TaskMeta, TaskTopicGroup, TaskTopicId } from './taskTypes';

/**
 * Default landing task for a brand-new user with no URL params or saved page.
 * Mobile Robot – Obstacle Avoidance (#02) is the only pure Beginner sheet in the library.
 */
export const DEFAULT_TASK_ID: TaskId = 'obstacle-avoidance';

export const TASK_TOPIC_GROUPS: TaskTopicGroup[] = [
  {
    id: 'paper-1-python',
    tabLabel: 'Python',
    title: 'Paper 1 · Python & AI',
    subtitle: 'Path search, vision AI & APIs',
    moduleRef: 'P1 · M1–M7',
  },
  {
    id: 'paper-2-ros2',
    tabLabel: 'ROS 2',
    title: 'Paper 2 · ROS 2 Basics',
    subtitle: 'Sim, sensors & vision nodes',
    moduleRef: 'P2 · M2, M4, M6 & M8',
  },
  {
    id: 'advanced-isaac-series',
    tabLabel: 'Series',
    title: 'Advanced · Isaac Lab Series',
    subtitle: 'Physics, RL & sim2real (1–4)',
    moduleRef: 'P2 · M4, M5, M6 & M8',
  },
];

export const TASK_CATALOG: TaskMeta[] = [
  {
    id: 'space-inspector-gazebo',
    orderNumber: '09',
    topicId: 'paper-2-ros2',
    courseModuleRef: 'P2 · M4, M6 & M8 · Twin',
    title: 'Space Inspector – Task 2: The Gazebo Digital Twin',
    shortTitle: 'Space Inspector – Gazebo Twin',
    categoryLabel: 'Task #09 · ROS 2 Humble + Gazebo Fortress Digital Twin',
    summary:
      'Replace Task 1’s fake 2D world with a zero-gravity Gazebo Fortress digital twin, bridge RGB/thermal/depth/IMU/battery/odom/range into ROS 2 Humble, run 9 physics labs & E-stop gate, visualize in RViz2 + PlotJuggler, and drive the exact same dashboard via Ros2Source (SOURCE=gazebo).',
    tags: ['ROS 2 Humble', 'Gazebo Fortress', 'RViz2', 'Physics', 'Digital Twin'],
    pdfHeaderTitle: 'SPACE INSPECTOR – TASK 2: THE GAZEBO DIGITAL TWIN',
    pdfHeaderMeta: 'ROS 2 HUMBLE · GAZEBO FORTRESS · RVIZ2',
    footerLabel: 'Space Inspector Task 2',
    pdfFilename: 'Space_Inspector_Task_2_Gazebo_Digital_Twin.pdf',
    htmlFilename: 'space-inspector-gazebo-task.html',
    storageKey: 'space_inspector_gazebo_checklist_v1',
    sections: SPACE_INSPECTOR_GZ_SECTIONS,
    checklistItems: SPACE_INSPECTOR_GZ_CHECKLIST_ITEMS,
  },
  {
    id: 'humanoid-never-fall',
    orderNumber: '08',
    topicId: 'advanced-isaac-series',
    courseModuleRef: 'P2 · M4 & M8 · Humanoid',
    title: 'Project 4 · Humanoid: "Never Fall" (Balance, RL & Isaac Lab)',
    shortTitle: 'Humanoid – Never Fall',
    categoryLabel: 'Previous Task #08 · Advanced Series Project 4 of 4',
    summary:
      'Master stability & learning under hard dynamics: CoM/ZMP/LIPM & capture point, Unitree G1 (BSD-3-Clause) across Python 2D sim, ROS 2 Humble, Gazebo Fortress static lean, MuJoCo push sweeps, 0.5 s Fall Predictor NN, RL Acrobat, 3-rung harnessed hardware ladder, and Isaac Lab finale.',
    tags: ['ROS 2 Humble', 'Unitree G1', 'MuJoCo', 'RL Acrobat', 'Isaac Lab'],
    pdfHeaderTitle: 'PROJECT 4 · HUMANOID: NEVER FALL',
    pdfHeaderMeta: 'ROS 2 HUMBLE · UNITREE G1 · MUJOCO · ISAAC LAB',
    footerLabel: 'Never Fall — Humanoid Project 4',
    pdfFilename: 'Project_4_Humanoid_Never_Fall.pdf',
    htmlFilename: 'humanoid-never-fall-task.html',
    storageKey: 'humanoid_never_fall_checklist_v1',
    sections: NEVER_FALL_SECTIONS,
    checklistItems: NEVER_FALL_CHECKLIST_ITEMS,
  },
  {
    id: 'industrial-arm-wear-watcher',
    orderNumber: '07',
    topicId: 'advanced-isaac-series',
    courseModuleRef: 'P2 · M5 · Manipulators',
    title: 'Project 3 · Industrial Arm: "Wear Watcher" (Wear, Layout Opt, RL & Isaac Lab)',
    shortTitle: 'Arm – Wear Watcher',
    categoryLabel: 'Previous Task #07 · Advanced Series Project 3 of 4',
    summary:
      'Master lifecycle & cell optimisation: Stribeck friction, Archard wear, backlash drift (10k-cycle Python sim), UR5e + 2F-85 in Gazebo Fortress (gz_ros2_control) & MuJoCo, S-curve + Cell Layout Optimizer, RUL LSTM/1D-CNN, RL Gentle Hands, 4-DoF endurance bench, and Isaac Sim + Lab finale.',
    tags: ['ROS 2 Humble', 'UR5e + 2F-85', 'MuJoCo', 'Gentle RL', 'Isaac Lab'],
    pdfHeaderTitle: 'PROJECT 3 · INDUSTRIAL ARM: WEAR WATCHER',
    pdfHeaderMeta: 'ROS 2 HUMBLE · UR5e · FORTRESS · MUJOCO · ISAAC LAB',
    footerLabel: 'Wear Watcher — Industrial Arm Project 3',
    pdfFilename: 'Project_3_Industrial_Arm_Wear_Watcher.pdf',
    htmlFilename: 'industrial-arm-wear-watcher-task.html',
    storageKey: 'industrial_arm_wear_watcher_checklist_v1',
    sections: WEAR_WATCHER_SECTIONS,
    checklistItems: WEAR_WATCHER_CHECKLIST_ITEMS,
  },
  {
    id: 'drone-gust-rider',
    orderNumber: '06',
    topicId: 'advanced-isaac-series',
    courseModuleRef: 'P2 · M4 & M6 · Aerial',
    title: 'Project 2 · Drone: "Gust Rider" (Drag, PID, RL & Pegasus/Isaac Sim)',
    shortTitle: 'Drone – Gust Rider',
    categoryLabel: 'Previous Task #06 · Advanced Series Project 2 of 4',
    summary:
      'Master control under disturbance: quadratic air drag, wind gusts, motor lag, and cascaded PID (<10% step overshoot) through a 5-gate 3D course across Python 6-DoF, ROS 2 Humble, Gazebo Fortress X3, MuJoCo, Residual NN, RL + Safety Shield, Thrust Stand, and Pegasus + Isaac Lab.',
    tags: ['ROS 2 Humble', 'Fortress X3', 'MuJoCo', 'RL Shield', 'Pegasus + Isaac Lab'],
    pdfHeaderTitle: 'PROJECT 2 · DRONE: GUST RIDER',
    pdfHeaderMeta: 'ROS 2 HUMBLE · FORTRESS · MUJOCO · PEGASUS · ISAAC LAB',
    footerLabel: 'Gust Rider — Drone Project 2',
    pdfFilename: 'Project_2_Drone_Gust_Rider.pdf',
    htmlFilename: 'drone-gust-rider-task.html',
    storageKey: 'drone_gust_rider_checklist_v1',
    sections: GUST_RIDER_SECTIONS,
    checklistItems: GUST_RIDER_CHECKLIST_ITEMS,
  },
  {
    id: 'mobile-rover-isaac',
    orderNumber: '05',
    topicId: 'advanced-isaac-series',
    courseModuleRef: 'P2 · M8 · Mobile Nav',
    title: 'Project 1 · Mobile Robot: "Slip Hunter" (Friction, RL & Isaac Sim)',
    shortTitle: 'Mobile Robot – Slip Hunter',
    categoryLabel: 'Previous Task #05 · Advanced Series Project 1 of 4',
    summary:
      'Solve friction & wheel slip (F ≤ μN, slip ratio κ) across a Traction Checkerboard arena with encoders + IMU + 2D LiDAR across Python, ROS 2 Humble, Gazebo Fortress, MuJoCo, GRU/1D-CNN, RL Gripmaster, ESP32, and Isaac Sim 5.1 + Isaac Lab 2.3.',
    tags: ['ROS 2 Humble', 'Fortress', 'MuJoCo', 'Gripmaster RL', 'Isaac Lab'],
    pdfHeaderTitle: 'PROJECT 1 · MOBILE ROBOT: SLIP HUNTER',
    pdfHeaderMeta: 'ROS 2 HUMBLE · FORTRESS · MUJOCO · GRIPMASTER · ISAAC LAB',
    footerLabel: 'Slip Hunter — Mobile Robot Project 1',
    pdfFilename: 'Project_1_Mobile_Robot_Slip_Hunter.pdf',
    htmlFilename: 'mobile-rover-isaac-task.html',
    storageKey: 'mobile_rover_isaac_checklist_v1',
    sections: ROVER_SECTIONS,
    checklistItems: ROVER_CHECKLIST_ITEMS,
  },
  {
    id: 'space-inspector',
    orderNumber: '04',
    topicId: 'paper-1-python',
    courseModuleRef: 'P1 · M5–M7 + AI',
    title: 'Space Inspector – Build a Robot That Checks Spaceships',
    shortTitle: 'Space Inspector – AI Robotics',
    categoryLabel: 'Previous Task #04 · Python + AI + Robotics Portfolio',
    summary:
      'Build a free-flying satellite inspector with 3 simulated cameras, OpenCV + Colab YOLO + Gemini Vision router, FastAPI SSE dashboard, Admin overrides, and a ROS 2 Humble bridge map.',
    tags: ['Python 3.10+', 'AI/ML', 'Computer Vision', 'FastAPI SSE', 'Web'],
    pdfHeaderTitle: 'SPACE INSPECTOR – PYTHON ROBOTICS + AI PROJECT',
    pdfHeaderMeta: 'PYTHON 3.10+ · FASTAPI · OPENCV · YOLO · AI STUDIO',
    footerLabel: 'Space Inspector',
    pdfFilename: 'Space_Inspector_Python_Robotics_Project.pdf',
    htmlFilename: 'space-inspector-task.html',
    storageKey: 'space_inspector_checklist_v1',
    sections: SPACE_INSPECTOR_SECTIONS,
    checklistItems: SPACE_INSPECTOR_CHECKLIST_ITEMS,
  },
  {
    id: 'e-path-finder',
    orderNumber: '03',
    topicId: 'paper-1-python',
    courseModuleRef: 'P1 · M1–M4, M7',
    title: 'E Path Finder (Efficient Path Finder) – Python Project',
    shortTitle: 'E Path Finder – Python Project',
    categoryLabel: 'Previous Task #03 · Pure Python + Pygame',
    summary:
      'Spawn 5 explorers on a 20×15 terrain grid, compare path costs around mud, and drive the winning route with live battery and simulated IMU data.',
    tags: ['Python 3.10+', 'Pygame', 'Algorithms', 'BFS / Dijkstra / A*'],
    pdfHeaderTitle: 'E PATH FINDER – PYTHON PROJECT',
    pdfHeaderMeta: 'PYTHON 3.10+ · PYGAME · ALGORITHMS',
    footerLabel: 'E Path Finder',
    pdfFilename: 'E_Path_Finder_Python_Project.pdf',
    htmlFilename: 'e-path-finder-task.html',
    storageKey: 'e_path_finder_checklist_v1',
    sections: E_PATH_SECTIONS,
    checklistItems: E_PATH_CHECKLIST_ITEMS,
  },
  {
    id: 'obstacle-avoidance',
    orderNumber: '02',
    topicId: 'paper-2-ros2',
    courseModuleRef: 'P2 · M4 & M8 · Sensors',
    title: 'Mobile Robot Task – Obstacle Avoidance (Ultrasonic → Lidar)',
    shortTitle: 'Mobile Robot – Obstacle Avoidance',
    categoryLabel: 'Start Here · Beginner · ROS 2 Humble + Gazebo Fortress',
    summary:
      'Build an 8×8 m walled Gazebo Fortress arena for tiny_bot, visualize /scan dots in RViz2, and upgrade from front cone sensing to 3-slice 360° Lidar steering.',
    tags: ['ROS 2 Humble', 'Gazebo Fortress', 'RViz2', 'Sensors'],
    pdfHeaderTitle: 'MOBILE ROBOT TASK – OBSTACLE AVOIDANCE',
    pdfHeaderMeta: 'ROS 2 HUMBLE · GAZEBO FORTRESS · RVIZ2',
    footerLabel: 'Obstacle Avoidance Task',
    pdfFilename: 'Mobile_Robot_Task_Obstacle_Avoidance.pdf',
    htmlFilename: 'obstacle-avoidance-task.html',
    storageKey: 'obstacle_avoidance_checklist_v1',
    sections: OBSTACLE_SECTIONS,
    checklistItems: OBSTACLE_CHECKLIST_ITEMS,
  },
  {
    id: 'drone-qr-code',
    orderNumber: '01',
    topicId: 'paper-2-ros2',
    courseModuleRef: 'P2 · M2 & M6 · Vision',
    title: 'Drone Simulation Task – QR Code',
    shortTitle: 'Drone Simulation – QR Code',
    categoryLabel: 'Previous Task #01 · ROS 2 Humble + OpenCV',
    summary:
      'Fly the Gazebo Fortress X3 quadcopter over a warehouse yard, decode QR codes on 3 boxes with cv_bridge + OpenCV, publish pose reports, and resume search.',
    tags: ['ROS 2 Humble', 'Gazebo Fortress', 'OpenCV', 'QR Detection'],
    pdfHeaderTitle: 'DRONE SIMULATION TASK – QR CODE',
    pdfHeaderMeta: 'ROS 2 HUMBLE · GAZEBO FORTRESS · OPENCV',
    footerLabel: 'Drone Simulation Task – QR Code',
    pdfFilename: 'Drone_Simulation_Task_QR_Code.pdf',
    htmlFilename: 'drone-qr-code-task.html',
    storageKey: 'drone_qr_code_checklist_v1',
    sections: DRONE_QR_SECTIONS,
    checklistItems: DRONE_QR_CHECKLIST_ITEMS,
  },
];

export function getTaskMetaById(id: TaskId): TaskMeta {
  return (
    TASK_CATALOG.find((t) => t.id === id) ??
    TASK_CATALOG.find((t) => t.id === DEFAULT_TASK_ID) ??
    TASK_CATALOG[0]
  );
}

export interface GroupedTasksBucket<T extends { topicId: TaskTopicId; orderNumber: string } = TaskMeta> {
  group: TaskTopicGroup;
  tasks: T[];
}

/**
 * Pure helper grouping tasks by ROS Class curriculum topic (Paper 1 Python,
 * Paper 2 ROS 2 Basics, and Advanced Isaac Lab Series).
 */
export function groupTasksByTopic<T extends { topicId: TaskTopicId; orderNumber: string }>(
  tasks: T[],
  filter: 'all' | TaskTopicId = 'all'
): GroupedTasksBucket<T>[] {
  const activeGroups =
    filter === 'all'
      ? TASK_TOPIC_GROUPS
      : TASK_TOPIC_GROUPS.filter((g) => g.id === filter);

  return activeGroups
    .map((group) => ({
      group,
      tasks: tasks
        .filter((t) => t.topicId === group.id)
        .sort((a, b) => Number(a.orderNumber) - Number(b.orderNumber)),
    }))
    .filter((bucket) => bucket.tasks.length > 0);
}
