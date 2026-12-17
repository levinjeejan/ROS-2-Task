import type {
  ChecklistItem,
  PropertyMetadataItem,
  ResourceLink,
  RubricRow,
  TaskSectionMeta,
} from './taskTypes';

export const DRONE_QR_PROPERTY_METADATA: PropertyMetadataItem[] = [
  { key: 'Priority', value: 'High (Vision & Autonomy)', type: 'priority' },
  { key: 'Field', value: ['ROS2', 'Simulation', 'Computer Vision'], type: 'tags' },
  { key: 'Estimated time', value: '2–3 hours', type: 'text' },
  { key: 'Difficulty', value: 'Intermediate', type: 'text' },
];

export const DRONE_QR_SECTIONS: TaskSectionMeta[] = [
  { id: 'section-overview', number: '00', title: 'Overview & Big Picture', subtitle: 'Search mission & checklist', navLabel: 'Big Picture' },
  { id: 'section-part-0', number: '01', title: 'Part 0 · Camera & QR Concepts', subtitle: 'cv_bridge & QRCodeDetector', navLabel: 'Concepts' },
  { id: 'section-part-1', number: '02', title: 'Part 1 · World & Camera Bridge', subtitle: 'Gazebo X3 & ros_gz_image', navLabel: 'Bridge' },
  { id: 'section-part-2', number: '03', title: 'Part 2 · QR Search Node', subtitle: 'Hover, decode & publish', navLabel: 'QR Node' },
  { id: 'section-deliverables', number: '04', title: 'Deliverables & Rubric', subtitle: '3 boxes found & 100 pts', navLabel: 'Outputs' },
];

export const DRONE_QR_CHECKLIST_ITEMS: ChecklistItem[] = [
  { id: 'qr-world', label: 'Warehouse yard opens with X3 drone, downward camera, and 3 QR boxes', partRef: 'Part 1' },
  { id: 'qr-image', label: 'Camera topic appears in ROS 2 via ros_gz_image / ros_gz_bridge', partRef: 'Part 1' },
  { id: 'qr-decode', label: 'Node converts Image with cv_bridge and decodes BOX_A1 / B2 / C3', partRef: 'Part 2' },
  { id: 'qr-hover', label: 'Drone hovers over detected box using PID (/X3/gazebo/command/twist)', partRef: 'Part 2' },
  { id: 'qr-publish', label: 'Node publishes box ID + (x, y) world pose and resumes search', partRef: 'Part 2' },
  { id: 'qr-all-3', label: 'All 3 boxes detected and logged cleanly without duplicates', partRef: 'Outputs' },
  { id: 'qr-submit', label: 'Demo video, terminal log, and Python node packaged for hand-in', partRef: 'Submit' },
];

export const DRONE_QR_RUBRIC: RubricRow[] = [
  { criterion: '1. X3 World & Camera Feed', details: 'Warehouse yard loads with 3 QR boxes and downward camera streams images.', points: 25 },
  { criterion: '2. QR Decoding Node', details: 'cv_bridge + cv2.QRCodeDetector reads all 3 box codes reliably.', points: 30 },
  { criterion: '3. Hover, Publish & Resume', details: 'Hovers over box, publishes box ID + location, then continues search.', points: 30 },
  { criterion: '4. Deliverables & Clean Log', details: 'Full terminal printout, video, and clean code submitted.', points: 15 },
];

export const DRONE_QR_RESOURCES: ResourceLink[] = [
  {
    title: 'ros_gz_bridge & ros_gz_image (Humble)',
    description: 'Official bridge connecting Gazebo Fortress topics and images to ROS 2 Humble.',
    url: 'https://github.com/gazebosim/ros_gz/tree/humble',
  },
  {
    title: 'OpenCV QRCodeDetector Docs',
    description: 'Official OpenCV Python reference for detectAndDecode().',
    url: 'https://docs.opencv.org/4.x/de/dc3/classcv_1_1QRCodeDetector.html',
  },
  {
    title: 'ROS 2 Humble cv_bridge Tutorial',
    description: 'Converting sensor_msgs/Image messages into OpenCV BGR arrays.',
    url: 'https://docs.ros.org/en/humble/Tutorials.html',
  },
];
