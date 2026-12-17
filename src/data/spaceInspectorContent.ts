import type {
  ChecklistItem,
  PropertyMetadataItem,
  ResourceLink,
  RubricRow,
  TaskSectionMeta,
  TroubleshootingRow,
} from './taskTypes';

export interface TopicContractRow {
  topic: string;
  direction: string;
  fields: string;
  ros2Type: string;
}

export interface FreeAiProviderRow {
  provider: string;
  bestFor: string;
  friction: string;
  rateNote: string;
  url: string;
  needsVerifyTag?: boolean;
}

export interface PalettePreset {
  name: string;
  vibe: string;
  bg: string;
  panel: string;
  accent: string;
  alert: string;
}

export const SPACE_INSPECTOR_PROPERTY_METADATA: PropertyMetadataItem[] = [
  { key: 'Priority', value: 'High (Portfolio Flagship)', type: 'priority' },
  {
    key: 'Field',
    value: ['Python', 'AI/ML', 'Computer Vision', 'Robotics', 'Web'],
    type: 'tags',
  },
  { key: 'Estimated time', value: '2 days, AI-assisted', type: 'text' },
  { key: 'Difficulty', value: 'Advanced, made friendly', type: 'text' },
];

export const SPACE_INSPECTOR_SECTIONS: TaskSectionMeta[] = [
  { id: 'si-overview', number: '00', title: 'Cover & Big Picture', subtitle: 'Problem, mind map & data flow', navLabel: 'Big Picture' },
  { id: 'si-how-we-work', number: '01', title: 'How We Work (Team)', subtitle: 'You + Claude + AI Studio', navLabel: 'Workflow' },
  { id: 'si-checklist', number: '02', title: 'Finish Checklist (10)', subtitle: 'Synced completion tracker' },
  { id: 'si-task-0', number: '03', title: 'Task 0 · Colab & AI Router', subtitle: '200 synthetic panels & 9 free APIs', navLabel: 'Task 0' },
  { id: 'si-phase-1', number: '04', title: 'Phase 1 · Rules & Contracts', subtitle: 'Repo tree, topics & .env.example' },
  { id: 'si-phase-2', number: '05', title: 'Phase 2 · Bus & SensorSource', subtitle: 'SimSource vs HardwareSource' },
  { id: 'si-phase-3', number: '06', title: 'Phase 3 · Fake 2D World', subtitle: 'Spacecraft map & 3 cameras', navLabel: 'World' },
  { id: 'si-phase-4', number: '07', title: 'Phase 4 · The Eyes (Vision)', subtitle: 'OpenCV + YOLO + Gemini score' },
  { id: 'si-phase-5', number: '08', title: 'Phase 5 · Mission Brain', subtitle: 'State machine, log & replay' },
  { id: 'si-phase-6', number: '09', title: 'Phase 6 · API & Dashboard', subtitle: 'FastAPI SSE, palettes & admin', navLabel: 'Face' },
  { id: 'si-phase-7', number: '10', title: 'Phase 7 · Report & Graphs', subtitle: '4 charts & AI plain-English note' },
  { id: 'si-phase-8', number: '11', title: 'Phase 8 · Ship & Vercel', subtitle: 'AI Studio Cloud Run & Vercel' },
  { id: 'si-hardware-ros', number: '12', title: 'Hardware & ROS 2 Map', subtitle: 'ESP32 wiring & Humble bridge', navLabel: 'ROS 2' },
  { id: 'si-outputs', number: '13', title: 'Outputs & Troubleshoot', subtitle: 'Logs, 9 fixes & rubric', navLabel: 'Outputs' },
  { id: 'si-interview', number: '14', title: 'Interview, Cut Line & Notes', subtitle: '2-min pitch, must-ship & fixes' },
];

export const SPACE_INSPECTOR_CHECKLIST_ITEMS: ChecklistItem[] = [
  { id: 'si-chk-colab', label: 'Colab notebook trains panel detector and saves best.pt weights', partRef: 'Task 0' },
  { id: 'si-chk-contracts', label: 'Folder tree, 13 topic contracts, PROJECT_STATE.md, and .env.example approved', partRef: 'Phase 1' },
  { id: 'si-chk-bus', label: 'Python bus + SimSource streams IMU, battery, range, radiation, comms, and health', partRef: 'Phase 2' },
  { id: 'si-chk-cameras', label: '2D spacecraft generates RGB, thermal, and depth views with planted damage', partRef: 'Phase 3' },
  { id: 'si-chk-vision', label: 'OpenCV + YOLO + AI Router rate damage by severity and hit ≥85% detection', partRef: 'Phase 4' },
  { id: 'si-chk-brain', label: 'Mission state machine flies waypoints, logs commands, and saves replay file', partRef: 'Phase 5' },
  { id: 'si-chk-ui', label: 'Dashboard shows live/replay view, palette switch, and FastAPI SSE stream', partRef: 'Phase 6' },
  { id: 'si-chk-report', label: 'Admin-only Report page draws 4 graphs + AI summary and exports clean PDF', partRef: 'Phase 7' },
  { id: 'si-chk-public', label: 'Public link works in a private window (read-only view, replay fallback if offline)', partRef: 'Phase 8' },
  { id: 'si-chk-admin', label: 'Admin passcode works from env var, unlocks controls, and logs to audit trail', partRef: 'Phase 8' },
];

export const SPACE_INSPECTOR_TOPICS: TopicContractRow[] = [
  { topic: '/inspector/rgb/image_raw', direction: 'Sensor → Bus → Vision/UI', fields: 'ts, frame_id, width, height, bgr_bytes', ros2Type: 'sensor_msgs/msg/Image' },
  { topic: '/inspector/thermal/image_raw', direction: 'Sensor → Bus → Vision/UI', fields: 'ts, frame_id, width, height, temp_c_grid', ros2Type: 'sensor_msgs/msg/Image' },
  { topic: '/inspector/depth/image_raw', direction: 'Sensor → Bus → Vision/UI', fields: 'ts, frame_id, width, height, depth_m_grid', ros2Type: 'sensor_msgs/msg/Image' },
  { topic: '/inspector/imu', direction: 'Sensor → Bus → Brain/UI', fields: 'ts, roll, pitch, yaw, gyro[3], accel[3]', ros2Type: 'sensor_msgs/msg/Imu' },
  { topic: '/inspector/battery', direction: 'Sensor → Bus → Brain/UI', fields: 'ts, pct, voltage, current_a, temp_c', ros2Type: 'sensor_msgs/msg/BatteryState' },
  { topic: '/inspector/odom', direction: 'World → Bus → Brain/UI', fields: 'ts, x, y, yaw_rad, vx, vy, wz', ros2Type: 'nav_msgs/msg/Odometry' },
  { topic: '/inspector/range', direction: 'Sensor → Bus → Brain/UI', fields: 'ts, min_m, max_m, distance_m', ros2Type: 'sensor_msgs/msg/Range' },
  { topic: '/inspector/radiation', direction: 'Sensor → Bus → Brain/UI', fields: 'ts, uSv_per_hr, alert_level', ros2Type: 'std_msgs/msg/Float32' },
  { topic: '/inspector/comms', direction: 'Sensor → Bus → UI', fields: 'ts, rssi_dbm, packet_loss_pct, link_ok', ros2Type: 'diagnostic_msgs/msg/DiagnosticStatus' },
  { topic: '/inspector/health', direction: 'Monitor → Bus → UI', fields: 'ts, sensors: {name: online|degraded|offline}', ros2Type: 'diagnostic_msgs/msg/DiagnosticArray' },
  { topic: '/inspector/findings', direction: 'Vision → Bus → Brain/UI', fields: 'id, panel_id, kind, severity, conf, box, note', ros2Type: 'diagnostic_msgs/msg/DiagnosticArray' },
  { topic: '/mission/command', direction: 'Admin API → Bus → Brain', fields: 'cmd, actor, waypoint_idx, ts', ros2Type: 'std_msgs/msg/String' },
  { topic: '/inspector/cmd_vel', direction: 'Brain/Manual → Bus → World', fields: 'vx, vy, wz', ros2Type: 'geometry_msgs/msg/Twist' },
];

export const FREE_AI_API_PROVIDERS: FreeAiProviderRow[] = [
  {
    provider: 'Google AI Studio (Gemini)',
    bestFor: 'Vision + text second opinion, mission report summary',
    friction: 'Personal Gmail login; free-tier prompts may train models (never send secrets/PII!)',
    rateNote: 'Check official pricing page',
    url: 'https://ai.google.dev/gemini-api/docs/pricing',
  },
  {
    provider: 'Groq',
    bestFor: 'Super-fast open Llama/Gemma JSON helpers',
    friction: 'Email/GitHub login; no credit card for free dev tier',
    rateNote: 'Check official limits page',
    url: 'https://console.groq.com/docs/rate-limits',
  },
  {
    provider: 'OpenRouter (:free)',
    bestFor: 'One OpenAI-style key routing to many :free models',
    friction: 'Account sign-in; check each free model host privacy rule',
    rateNote: 'Check official limits page',
    url: 'https://openrouter.ai/docs/api-reference/limits',
  },
  {
    provider: 'Mistral La Plateforme',
    bestFor: 'Experiment tier text + vision checks',
    friction: 'Phone verification on Experiment tier; check data opt-out settings',
    rateNote: 'Check quickstart & pricing page',
    url: 'https://docs.mistral.ai/getting-started/quickstart/',
    needsVerifyTag: true,
  },
  {
    provider: 'NVIDIA NIM',
    bestFor: 'Accelerated vision & Llama test playground',
    friction: 'NVIDIA Developer account login; free trial credits',
    rateNote: 'Check NIM portal quotas',
    url: 'https://build.nvidia.com/',
  },
  {
    provider: 'Hugging Face Inference',
    bestFor: 'Serverless testing of open vision classifiers',
    friction: 'HF account + token; models may cold-start',
    rateNote: 'Check inference pricing page',
    url: 'https://huggingface.co/docs/api-inference/index',
  },
  {
    provider: 'Cloudflare Workers AI',
    bestFor: 'Fast lightweight JSON formatting at the edge',
    friction: 'Cloudflare account; free daily neuron allotment',
    rateNote: 'Check Workers AI pricing page',
    url: 'https://developers.cloudflare.com/workers-ai/platform/pricing/',
  },
  {
    provider: 'Cerebras Inference',
    bestFor: 'High-speed open text reasoning fallback',
    friction: 'Email/OAuth login; free developer tier',
    rateNote: 'Check Cerebras docs page',
    url: 'https://inference-docs.cerebras.ai/',
  },
  {
    provider: 'GitHub Models',
    bestFor: 'Quick prototyping with a GitHub PAT token',
    friction: 'GitHub account only; low rate limits for testing',
    rateNote: 'Check GitHub Models docs',
    url: 'https://docs.github.com/en/github-models',
  },
];

export const DASHBOARD_PALETTES: PalettePreset[] = [
  {
    name: '1. Orbital Blueprint (Light)',
    vibe: 'Crisp matte grey hardware sheet + bright orange alert LEDs',
    bg: '#E4E5E7',
    panel: '#F4F5F6',
    accent: '#F2541B',
    alert: '#C93B08',
  },
  {
    name: '2. Mission Control (Dark)',
    vibe: 'Deep night console + cyan telemetry + ember warning',
    bg: '#0F141B',
    panel: '#18202B',
    accent: '#38BDF8',
    alert: '#F97316',
  },
  {
    name: '3. Astrobee Flight Deck',
    vibe: 'Graphite spacecraft hull + volt lime healthy + amber hazard',
    bg: '#16181C',
    panel: '#22262C',
    accent: '#A4C639',
    alert: '#F2541B',
  },
];

export const SPACE_INSPECTOR_TROUBLESHOOTING: TroubleshootingRow[] = [
  {
    symptom: 'AI Studio app opens to a blank white page',
    cause: 'A React syntax error or missing env var crashed on boot before rendering.',
    fix: 'Open Browser DevTools Console (F12), copy the red error, and paste it straight back to Claude for a patch ticket.',
  },
  {
    symptom: 'HTTP 429 "Too Many Requests" stops AI inspection',
    cause: 'Your free tier hit its requests-per-minute or daily limit.',
    fix: 'Route calls through ai_router.py so it sleeps 2s and falls back cleanly from Provider A → B → C.',
  },
  {
    symptom: 'YOLO finds 0 defects on synthetic panels',
    cause: 'Too few epochs, wrong label coordinates, or normalized box numbers outside 0..1.',
    fix: 'Draw YOLO labels back onto 10 training images to inspect boxes visually, then train 30+ epochs with imgsz=320.',
  },
  {
    symptom: 'Admin passcode is rejected even when typed right',
    cause: 'ADMIN_PASSCODE env var was not set in Cloud Run/Vercel, or trailing whitespace slipped into .env.',
    fix: 'Strip spaces in Python (os.getenv("ADMIN_PASSCODE", "").strip()) and verify the secret in your deploy panel.',
  },
  {
    symptom: 'Live SSE feed stops updating after 60 seconds',
    cause: 'Idle proxy timeout or response buffering (Nginx/Cloudflare/serverless duration cap).',
    fix: 'Send an SSE heartbeat comment (": ping\\n\\n") every 10s, set X-Accel-Buffering: no, and use EventSource auto-reconnect.',
  },
  {
    symptom: 'Live deployed link shows "Offline" when laptop sleeps',
    cause: 'Public Cloud Run/Vercel frontend cannot reach localhost:8000 on your closed laptop.',
    fix: 'Fall back automatically to bundled mission_replay.json ("Replay Mode" badge) whenever BACKEND_URL is unreachable.',
  },
  {
    symptom: 'Thermal hotspot shows normal grey in OpenCV check',
    cause: 'Thermal array was clipped to uint8 wrong or checked Blue channel instead of scaled °C.',
    fix: 'Keep raw float °C array (20°C–110°C) in ThermalMsg and threshold > 65°C before applying a colormap for display.',
  },
  {
    symptom: 'Hardware build is fine alone, crashes when all 3 sensors plug in',
    cause: 'Wrong voltage (5V into 3.3V ESP32/MLX90640) or duplicate I2C address without pull-up stability.',
    fix: 'Power everything from clean 3.3V, keep wires < 15 cm, and run an I2C scanner expecting 0x29, 0x33, and 0x68.',
  },
  {
    symptom: 'Gemini returns prose instead of clean JSON findings',
    cause: 'Free-form prompt didn’t force a JSON schema.',
    fix: 'Ask for raw JSON keys (label, confidence, reason) and wrap json.loads() in a try/except fallback using OpenCV + YOLO.',
  },
];

export const SPACE_INSPECTOR_RUBRIC: RubricRow[] = [
  { criterion: 'Task 0 & Phase 1 · Prep, Contracts & Workflow', details: 'Colab model trained + saved; repo tree, 13 topic contracts, PROJECT_STATE.md, and .env.example clean.', points: 15 },
  { criterion: 'Phases 2–3 · Bus, SensorSource & 2D Fake World', details: 'Pluggable SimSource feeds bus; 2D spacecraft draws 3 synchronized camera views (RGB, Thermal, Depth).', points: 20 },
  { criterion: 'Phases 4–5 · AI Eyes & Mission Brain', details: 'OpenCV + YOLO + AI Router detect ≥85% damage, compute severity, complete waypoints, log audit actions.', points: 25 },
  { criterion: 'Phases 6–7 · Dashboard, Auth & 4-Graph Report', details: 'Live/Replay SSE UI, palette picker, env-var Admin passcode, and Admin-only Report with 4 charts + AI summary.', points: 25 },
  { criterion: 'Phase 8 · Shipped Link, Hardware/ROS Map & Pitch', details: 'Public link works in Private Window, 2-min pitch ready, README + architecture + deliverables complete.', points: 15 },
];

export const SPACE_INSPECTOR_RESOURCES: ResourceLink[] = [
  {
    title: 'Google AI Studio Deployment Docs',
    description: 'Official Publish → Cloud Run steps, Starter Tier rules, and personal Gmail vs Workspace eligibility.',
    url: 'https://ai.google.dev/gemini-api/docs/aistudio-deploying',
  },
  {
    title: 'Gemini API Pricing & Free Tier Docs',
    description: 'Official current free-tier rate limits and privacy/training terms.',
    url: 'https://ai.google.dev/gemini-api/docs/pricing',
  },
  {
    title: 'Live Free LLM API Tracker (cheahjs)',
    description: 'Community-updated list of free AI API quotas across Gemini, Groq, OpenRouter, Mistral, NIM, Cerebras, and GitHub Models.',
    url: 'https://github.com/cheahjs/free-llm-api-resources',
  },
  {
    title: 'Ultralytics YOLO Training Docs',
    description: 'Verified Colab !pip install ultralytics and yolo detect train commands.',
    url: 'https://docs.ultralytics.com/modes/train/',
  },
  {
    title: 'FastAPI Server-Sent Events (SSE) Docs',
    description: 'Official EventSourceResponse & StreamingResponse patterns for live Python streams.',
    url: 'https://fastapi.tiangolo.com/tutorial/server-sent-events/',
  },
  {
    title: 'Vercel Functions Streaming & WebSockets',
    description: 'Explains SSE support and Public Beta WebSocket duration limits on Vercel.',
    url: 'https://vercel.com/docs/functions/streaming-functions',
  },
  {
    title: 'ROS 2 Humble sensor_msgs & Gazebo Fortress Bridge',
    description: 'Official ROS 2 Humble message contracts (Image, Imu, BatteryState, Range) and ros_gz bridge.',
    url: 'https://docs.ros.org/en/humble/p/sensor_msgs/',
  },
  {
    title: 'NVIDIA Isaac Sim ROS 2 Bridge Docs',
    description: 'Shows current Humble & Jazzy ROS 2 bridge setup for the next course module.',
    url: 'https://docs.isaacsim.omniverse.nvidia.com/',
  },
];

export const SPACE_INSPECTOR_CHALLENGES: string[] = [
  '3D Digital Twin: Launch a Gazebo Fortress (ros-humble-ros-gz) or Isaac Sim satellite model via Phase 9’s bridge.',
  'Real Hardware Pod: Build the ESP32 + MLX90640 + MPU-6050 pod and swap SOURCE=hardware without changing dashboard code.',
  'Multi-Robot Fleet: Give every bus topic a robot namespace (/bot_1/..., /bot_2/...) so two inspectors split panels.',
  'Voice Mission Alerts: Use browser Web Speech API when a CRITICAL severity finding arrives.',
  'Vercel Hybrid Deploy: Host the Next.js/React frontend on Vercel calling your Cloud Run Python SSE backend.',
  'Zero-Label Anomaly Check: Train an autoencoder on clean panels so unseen scratch shapes still trigger flags.',
];

export const SPACE_INSPECTOR_INSTRUCTOR_NOTES: string[] = [
  'Starter Tier vs Workspace: Google AI Studio Starter Tier (free Cloud Run hosting without billing) does not work with Google Workspace / school accounts; students must use a personal Gmail or link a paid Cloud project. Recent docs list up to 10 Starter Tier apps (check ai.google.dev/gemini-api/docs/aistudio-deploying for latest cap).',
  'Vercel Reality Check: Rather than fragile WebSockets (which are in Public Beta on Vercel with 300s Hobby / 800–1800s Pro duration caps), the backend streams telemetry over HTTP Server-Sent Events (SSE) + POST commands with native EventSource auto-reconnect.',
  'Public Link Guarantee: Because students deploy a web dashboard to AI Studio while their Python robot core often runs locally during demos, the UI auto-detects unreachable BACKEND_URL and switches cleanly to a labelled "Replay Mode" playing recorded mission JSON.',
  'Passcode Safety: Every code snippet reads ADMIN_PASSCODE strictly from environment variables via os.getenv() and never embeds a literal passcode anywhere in the sheet or HTML.',
  'Zero Invented Rate Limits: Free-tier RPM/RPD caps shift monthly across all 9 providers, so the sheet points to each official pricing/limits URL plus cheahjs/free-llm-api-resources rather than printing stale numbers.',
  'ROS 2 Strict Isolation: No ROS 2 installation is needed in Task 0 or Phases 1–8; ROS 2 Humble, Ubuntu 22.04, Gazebo Fortress (ign gazebo / ros-humble-ros-gz), and Isaac Sim (Humble/Jazzy bridge) appear strictly in the "How this becomes ROS 2" transition map.',
];

// Pure testable logic helpers matching the Python core equations
export function computeSeverityScore(params: {
  areaRatio: number; // 0..1 of panel box
  peakTempC: number; // thermal °C (ambient ~22)
  depthMm: number;   // dent depth in mm
  criticalZoneWeight: number; // 1.0 hull, 1.5 solar, 2.0 radiator/thruster
}): { score: number; label: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' } {
  const sizeNorm = Math.min(1, Math.max(0.05, params.areaRatio * 6));
  const heatNorm = Math.min(1, Math.max(0.1, (params.peakTempC - 25) / 75));
  const depthNorm = Math.min(1, Math.max(0.1, params.depthMm / 12));
  const maxSensorHazard = Math.max(heatNorm, depthNorm);
  const blended = 0.35 * sizeNorm + 0.35 * maxSensorHazard + 0.15 * heatNorm + 0.15 * depthNorm;
  const raw = 25 * blended * params.criticalZoneWeight;
  const score = Number(Math.min(100, Math.max(1, raw * 2.2)).toFixed(1));
  const label = score >= 80 ? 'CRITICAL' : score >= 55 ? 'HIGH' : score >= 30 ? 'MEDIUM' : 'LOW';
  return { score, label };
}

export function routeAiProviders<T>(
  providers: Array<{ name: string; fn: () => { status: number; data?: T } }>
): { providerUsed: string; data: T } {
  for (const p of providers) {
    const res = p.fn();
    if (res.status === 200 && res.data !== undefined) {
      return { providerUsed: p.name, data: res.data };
    }
    if (res.status === 429 || res.status >= 500) {
      continue;
    }
  }
  throw new Error('All AI providers hit rate limits or failed');
}
