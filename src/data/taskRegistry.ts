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
  ROVER_CHECKLIST_ITEMS,
  ROVER_SECTIONS,
} from './roverIsaacContent';
import {
  SPACE_INSPECTOR_CHECKLIST_ITEMS,
  SPACE_INSPECTOR_SECTIONS,
} from './spaceInspectorContent';
import {
  CHECKLIST_ITEMS as OBSTACLE_CHECKLIST_ITEMS,
  TASK_SECTIONS as OBSTACLE_SECTIONS,
} from './taskContent';
import {
  WEAR_WATCHER_CHECKLIST_ITEMS,
  WEAR_WATCHER_SECTIONS,
} from './wearWatcherContent';
import type { TaskDefinition, TaskId } from './taskTypes';
import { buildDroneQrBodyHtml, buildDroneQrStandaloneHtml } from '../utils/buildDroneQrHtml';
import {
  buildEPathFinderBodyHtml,
  buildEPathFinderStandaloneHtml,
} from '../utils/buildEPathFinderHtml';
import {
  buildGustRiderBodyHtml,
  buildGustRiderStandaloneHtml,
} from '../utils/buildGustRiderHtml';
import {
  buildRoverIsaacBodyHtml,
  buildRoverIsaacStandaloneHtml,
} from '../utils/buildRoverIsaacHtml';
import {
  buildSpaceInspectorBodyHtml,
  buildSpaceInspectorStandaloneHtml,
} from '../utils/buildSpaceInspectorHtml';
import {
  buildStandaloneHtmlDocument as buildObstacleAvoidanceStandaloneHtml,
  buildTaskSheetBodyHtml as buildObstacleAvoidanceBodyHtml,
} from '../utils/buildStandaloneHtml';
import {
  buildWearWatcherBodyHtml,
  buildWearWatcherStandaloneHtml,
} from '../utils/buildWearWatcherHtml';

export const DEFAULT_TASK_ID: TaskId = 'industrial-arm-wear-watcher';

export const TASKS_REGISTRY: TaskDefinition[] = [
  {
    id: 'industrial-arm-wear-watcher',
    orderNumber: '07',
    title: 'Project 3 · Industrial Arm: "Wear Watcher" (Wear, Layout Opt, RL & Isaac Lab)',
    shortTitle: 'Arm – Wear Watcher',
    categoryLabel: 'Current Task · Advanced Series Project 3 of 4',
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
    buildBodyHtml: buildWearWatcherBodyHtml,
    buildStandaloneHtml: buildWearWatcherStandaloneHtml,
  },
  {
    id: 'drone-gust-rider',
    orderNumber: '06',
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
    buildBodyHtml: buildGustRiderBodyHtml,
    buildStandaloneHtml: buildGustRiderStandaloneHtml,
  },
  {
    id: 'mobile-rover-isaac',
    orderNumber: '05',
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
    buildBodyHtml: buildRoverIsaacBodyHtml,
    buildStandaloneHtml: buildRoverIsaacStandaloneHtml,
  },
  {
    id: 'space-inspector',
    orderNumber: '04',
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
    buildBodyHtml: buildSpaceInspectorBodyHtml,
    buildStandaloneHtml: buildSpaceInspectorStandaloneHtml,
  },
  {
    id: 'e-path-finder',
    orderNumber: '03',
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
    buildBodyHtml: buildEPathFinderBodyHtml,
    buildStandaloneHtml: buildEPathFinderStandaloneHtml,
  },
  {
    id: 'obstacle-avoidance',
    orderNumber: '02',
    title: 'Mobile Robot Task – Obstacle Avoidance (Ultrasonic → Lidar)',
    shortTitle: 'Mobile Robot – Obstacle Avoidance',
    categoryLabel: 'Previous Task #02 · ROS 2 Humble + Gazebo Fortress',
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
    buildBodyHtml: buildObstacleAvoidanceBodyHtml,
    buildStandaloneHtml: buildObstacleAvoidanceStandaloneHtml,
  },
  {
    id: 'drone-qr-code',
    orderNumber: '01',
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
    buildBodyHtml: buildDroneQrBodyHtml,
    buildStandaloneHtml: buildDroneQrStandaloneHtml,
  },
];

export function getTaskById(id: TaskId): TaskDefinition {
  return TASKS_REGISTRY.find((t) => t.id === id) ?? TASKS_REGISTRY[0];
}
