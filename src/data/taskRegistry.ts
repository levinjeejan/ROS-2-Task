import {
  DRONE_QR_CHECKLIST_ITEMS,
  DRONE_QR_SECTIONS,
} from './droneQrContent';
import {
  E_PATH_CHECKLIST_ITEMS,
  E_PATH_SECTIONS,
} from './ePathFinderContent';
import {
  SPACE_INSPECTOR_CHECKLIST_ITEMS,
  SPACE_INSPECTOR_SECTIONS,
} from './spaceInspectorContent';
import {
  CHECKLIST_ITEMS as OBSTACLE_CHECKLIST_ITEMS,
  TASK_SECTIONS as OBSTACLE_SECTIONS,
} from './taskContent';
import type { TaskDefinition, TaskId } from './taskTypes';
import { buildDroneQrBodyHtml, buildDroneQrStandaloneHtml } from '../utils/buildDroneQrHtml';
import {
  buildEPathFinderBodyHtml,
  buildEPathFinderStandaloneHtml,
} from '../utils/buildEPathFinderHtml';
import {
  buildSpaceInspectorBodyHtml,
  buildSpaceInspectorStandaloneHtml,
} from '../utils/buildSpaceInspectorHtml';
import {
  buildStandaloneHtmlDocument as buildObstacleAvoidanceStandaloneHtml,
  buildTaskSheetBodyHtml as buildObstacleAvoidanceBodyHtml,
} from '../utils/buildStandaloneHtml';

export const DEFAULT_TASK_ID: TaskId = 'space-inspector';

export const TASKS_REGISTRY: TaskDefinition[] = [
  {
    id: 'space-inspector',
    orderNumber: '04',
    title: 'Space Inspector – Build a Robot That Checks Spaceships',
    shortTitle: 'Space Inspector – AI Robotics',
    categoryLabel: 'Current Task · Python + AI + Robotics Portfolio',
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
