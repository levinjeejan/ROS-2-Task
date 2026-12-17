import {
  DRONE_QR_CHECKLIST_ITEMS,
  DRONE_QR_PROPERTY_METADATA,
  DRONE_QR_RESOURCES,
  DRONE_QR_RUBRIC,
} from '../data/droneQrContent';
import { buildTaskSheetCss } from './sheetCss';

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function svgDroneHeaderMotif(): string {
  return `<svg viewBox="0 0 264 118" width="264" height="118" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="X3 quadcopter with downward camera scanning a QR code box">
  <rect x="2" y="2" width="260" height="114" rx="8" fill="#EAEBEC" stroke="#C8CACD"/>
  <!-- Quadcopter -->
  <line x1="92" y1="26" x2="172" y2="46" stroke="#262626" stroke-width="3"/>
  <line x1="172" y1="26" x2="92" y2="46" stroke="#262626" stroke-width="3"/>
  <circle cx="92" cy="26" r="10" fill="none" stroke="#9EA3A8" stroke-width="2"/>
  <circle cx="172" cy="26" r="10" fill="none" stroke="#9EA3A8" stroke-width="2"/>
  <circle cx="92" cy="46" r="10" fill="none" stroke="#9EA3A8" stroke-width="2"/>
  <circle cx="172" cy="46" r="10" fill="none" stroke="#9EA3A8" stroke-width="2"/>
  <rect x="120" y="28" width="24" height="16" rx="4" fill="#262626"/>
  <circle cx="132" cy="36" r="3" fill="#F2541B"/>
  <!-- Camera FOV -->
  <polygon points="132,44 102,94 162,94" fill="#F2541B" fill-opacity="0.16" stroke="#F2541B" stroke-dasharray="4 3"/>
  <!-- QR Box -->
  <rect x="116" y="84" width="32" height="22" rx="3" fill="#F4F5F6" stroke="#262626" stroke-width="1.5"/>
  <rect x="122" y="88" width="6" height="6" fill="#262626"/>
  <rect x="136" y="88" width="6" height="6" fill="#262626"/>
  <rect x="122" y="97" width="6" height="5" fill="#262626"/>
  <text x="188" y="99" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#C93B08">BOX_A1</text>
</svg>`;
}

function svgDroneSearchMindMap(): string {
  return `<svg viewBox="0 0 700 184" width="700" height="184" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Drone QR Code mission loop diagram">
  <rect x="0" y="0" width="700" height="184" rx="8" fill="#EAEBEC" stroke="#C8CACD"/>
  <text x="18" y="23" font-family="Sora, sans-serif" font-size="11.5" font-weight="700" fill="#262626">Warehouse QR Search Loop (3 Boxes: BOX_A1, BOX_B2, BOX_C3)</text>
  <rect x="598" y="8" width="88" height="19" rx="4" fill="#E4E5E7" stroke="#C8CACD"/>
  <text x="642" y="21" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600" fill="#5A5D62">Illustration</text>

  <rect x="20" y="64" width="120" height="54" rx="8" fill="#262626"/>
  <text x="80" y="87" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#EAEBEC">1. Fly Lawn-Mower</text>
  <text x="80" y="103" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#C8CACD">PID hover waypoints</text>

  <line x1="140" y1="91" x2="170" y2="91" stroke="#F2541B" stroke-width="2"/>
  <rect x="170" y="64" width="128" height="54" rx="8" fill="#F4F5F6" stroke="#9EA3A8"/>
  <text x="234" y="87" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">2. Down Camera</text>
  <text x="234" y="103" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#C93B08">cv_bridge → OpenCV</text>

  <line x1="298" y1="91" x2="328" y2="91" stroke="#F2541B" stroke-width="2"/>
  <rect x="328" y="64" width="134" height="54" rx="8" fill="#F6DFD6" stroke="#F2541B" stroke-width="1.4"/>
  <text x="395" y="87" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">3. Decode &amp; Hover</text>
  <text x="395" y="103" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#C93B08">QRCodeDetector</text>

  <line x1="462" y1="91" x2="492" y2="91" stroke="#4D6310" stroke-width="2"/>
  <rect x="492" y="64" width="188" height="54" rx="8" fill="#EDF3DB" stroke="#A4C639" stroke-width="1.4"/>
  <text x="586" y="87" text-anchor="middle" font-family="Sora, sans-serif" font-size="10.5" font-weight="700" fill="#262626">4. Publish &amp; Resume</text>
  <text x="586" y="103" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8" fill="#4D6310">BOX_A1 @ (x, y) → next</text>

  <text x="350" y="156" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#5A5D62">Reuses PID hover node: /X3/gazebo/command/twist · /model/x3/odometry · /X3/enable</text>
</svg>`;
}

export function buildDroneQrBodyHtml(options?: { interactiveReactCheckboxes?: boolean }): string {
  const _interactive = options?.interactiveReactCheckboxes ?? false;
  const propertyRows = DRONE_QR_PROPERTY_METADATA.map((item) => {
    if (item.type === 'priority') {
      return `<tr><th scope="row">${escapeHtml(item.key)}</th><td><span class="prop-priority">${escapeHtml(item.value)}</span></td></tr>`;
    }
    if (item.type === 'tags') {
      return `<tr><th scope="row">${escapeHtml(item.key)}</th><td>${item.value.map((t) => `<span class="tag-pill">${escapeHtml(t)}</span>`).join('')}</td></tr>`;
    }
    return `<tr><th scope="row">${escapeHtml(item.key)}</th><td>${escapeHtml(item.value)}</td></tr>`;
  }).join('\n');

  const checklistRows = DRONE_QR_CHECKLIST_ITEMS.map(
    (item) => `<label class="chk-row">
      <input type="checkbox" data-checklist-id="${escapeHtml(item.id)}" />
      <span class="chk-box" aria-hidden="true"></span>
      <span class="chk-text">${escapeHtml(item.label)}</span>
      <span class="chk-ref">${escapeHtml(item.partRef)}</span>
    </label>`
  ).join('\n');

  const rubricRows = DRONE_QR_RUBRIC.map(
    (r) => `<tr><td class="fw6">${escapeHtml(r.criterion)}</td><td>${escapeHtml(r.details)}</td><td class="mono num fw6">${r.points}</td></tr>`
  ).join('\n');

  const resourceItems = DRONE_QR_RESOURCES.map(
    (res) => `<li><a href="${escapeHtml(res.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(res.title)}</a> <span class="res-desc">— ${escapeHtml(res.description)}</span></li>`
  ).join('\n');

  return `<article class="sheet-doc">
  <header id="section-overview" class="card header-card blueprint-header">
    <span class="screw tl" aria-hidden="true"></span><span class="screw tr" aria-hidden="true"></span>
    <span class="screw bl" aria-hidden="true"></span><span class="screw br" aria-hidden="true"></span>
    <div class="header-top">
      <div class="header-copy">
        <div class="kicker-line">
          <span class="node-dot" aria-hidden="true"></span>
          <span>ARCHIVED TASK #01 · ROS 2 HUMBLE · GAZEBO FORTRESS · OPENCV</span>
        </div>
        <h1>Drone Simulation Task – QR Code</h1>
        <p class="subtitle">
          Fly the Gazebo Fortress X3 quadcopter over a warehouse yard, read QR codes on 3 boxes with a downward camera, and publish each box ID and location.
        </p>
      </div>
      <div class="header-svg-wrap">${svgDroneHeaderMotif()}</div>
    </div>
    <table class="prop-table" aria-label="Task properties"><tbody>${propertyRows}</tbody></table>
  </header>

  <section class="card mindmap-card" aria-labelledby="qr-big-pic">
    <div class="section-head"><span class="node-dot lime" aria-hidden="true"></span><h2 id="qr-big-pic">The Big Picture: Search, Hover, Decode, Resume</h2></div>
    <figure class="svg-figure">${svgDroneSearchMindMap()}<figcaption>Figure 1 · Drone QR Code search flow built on top of the PID hover controller.</figcaption></figure>
  </section>

  <section id="section-checklist" class="card checklist-card" aria-labelledby="qr-chk">
    <div class="section-head"><span class="node-dot lime" aria-hidden="true"></span><h2 id="qr-chk">Finish Checklist</h2><span class="checklist-counter mono" id="checklist-counter">0 / 7 done</span></div>
    <div class="checklist-list">${checklistRows}</div>
  </section>

  <section id="section-part-0" class="card" aria-labelledby="qr-p0">
    <div class="section-head"><span class="node-dot" aria-hidden="true"></span><span class="part-num mono">00</span><h2 id="qr-p0">Part 0 – Camera &amp; QR Concepts</h2></div>
    <div class="concept-grid">
      <div class="concept-item"><h3>1. Image Topic</h3><p>Downward camera publishes <code>sensor_msgs/Image</code> frames on <code>/x3/camera/image</code>.</p></div>
      <div class="concept-item"><h3>2. cv_bridge</h3><p>Translates ROS 2 <code>Image</code> messages into OpenCV NumPy BGR arrays.</p></div>
      <div class="concept-item"><h3>3. cv2.QRCodeDetector</h3><p>Finds square finder corners and decodes text like <code>BOX_A1</code> in one call.</p></div>
      <div class="concept-item"><h3>4. World Position</h3><p>Combines camera center detection with <code>/model/x3/odometry</code> to log box coordinates.</p></div>
    </div>
  </section>

  <section id="section-part-1" class="card" aria-labelledby="qr-p1">
    <div class="section-head"><span class="node-dot" aria-hidden="true"></span><span class="part-num mono">01</span><h2 id="qr-p1">Part 1 – Bridge X3 Camera &amp; Control Topics</h2></div>
    <div class="code-shell"><div class="code-head"><span class="code-dots"><i></i><i></i><i></i></span><span class="code-lang">bash · ros_gz_bridge + ros_gz_image</span></div>
    <pre><code>sudo apt install -y ros-humble-ros-gz ros-humble-cv-bridge python3-opencv
ros2 run ros_gz_bridge parameter_bridge \\
  "/X3/gazebo/command/twist@geometry_msgs/msg/Twist]ignition.msgs.Twist" \\
  "/model/x3/odometry@nav_msgs/msg/Odometry[ignition.msgs.Odometry" \\
  "/X3/enable@std_msgs/msg/Bool]ignition.msgs.Boolean"
ros2 run ros_gz_image image_bridge /x3/camera/image</code></pre></div>
  </section>

  <section id="section-part-2" class="card" aria-labelledby="qr-p2">
    <div class="section-head"><span class="node-dot" aria-hidden="true"></span><span class="part-num mono">02</span><h2 id="qr-p2">Part 2 – QR Detector &amp; Search Node</h2></div>
    <div class="code-shell"><div class="code-head"><span class="code-dots"><i></i><i></i><i></i></span><span class="code-lang">python · qr_scanner_node.py</span></div>
    <pre><code>from cv_bridge import CvBridge
import cv2
# Inside image_cb(self, msg):
frame = self.bridge.imgmsg_to_cv2(msg, desired_encoding="bgr8")
data, bbox, _ = self.detector.detectAndDecode(frame)
if data and data not in self.found_boxes:
    self.found_boxes.add(data)
    self.report_pub.publish(String(data=f"{data} found at x={self.x:.2f}, y={self.y:.2f}"))</code></pre></div>
  </section>

  <section id="section-deliverables" class="card rubric-card" aria-labelledby="qr-rubric">
    <div class="section-head"><span class="node-dot" aria-hidden="true"></span><h2 id="qr-rubric">Grading Rubric (100 Points) &amp; Links</h2></div>
    <table class="data-table">
      <thead><tr><th>Part</th><th>How to get full points</th><th class="num">Pts</th></tr></thead>
      <tbody>${rubricRows}<tr class="total-row"><td colspan="2" class="fw6">Total Score</td><td class="mono num fw6">100</td></tr></tbody>
    </table>
    <ul class="res-list" style="margin-top: 10px;">${resourceItems}</ul>
  </section>
</article>`;
}

export function buildDroneQrStandaloneHtml(): string {
  const css = buildTaskSheetCss({
    topLeft: 'DRONE SIMULATION TASK – QR CODE',
    topRight: 'ROS 2 HUMBLE · GAZEBO FORTRESS · OPENCV',
    footerLabel: 'Drone Simulation Task – QR Code',
  });
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Drone Simulation Task – QR Code</title>
  <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Sora:wght@600;700;800&display=swap" rel="stylesheet" />
  <style>${css}</style>
</head>
<body class="standalone-sheet">
  <div class="standalone-bar no-print">
    <div class="standalone-bar-inner">
      <span class="standalone-brand"><span class="node-dot" aria-hidden="true"></span><span>Drone Simulation Task – QR Code · Print View</span></span>
      <button type="button" class="standalone-print-btn" onclick="window.print()">Print / Save as PDF</button>
    </div>
  </div>
  ${buildDroneQrBodyHtml({ interactiveReactCheckboxes: false })}
  <footer class="screen-footer">Drone Simulation Task – QR Code · A4 Print-Ready Student Sheet</footer>
</body>
</html>`;
}
