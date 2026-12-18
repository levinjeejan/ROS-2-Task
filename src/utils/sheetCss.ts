export interface SheetCssOptions {
  topLeft?: string;
  topRight?: string;
  footerLabel?: string;
}

export function buildTaskSheetCss(opts: SheetCssOptions = {}): string {
  const topLeft = opts.topLeft ?? 'MOBILE ROBOT TASK – OBSTACLE AVOIDANCE';
  const topRight = opts.topRight ?? 'ROS 2 HUMBLE · GAZEBO FORTRESS · RVIZ2';
  const footerLabel = opts.footerLabel ?? 'Obstacle Avoidance Task';

  return `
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
  .pdf-export-page .data-table {
    font-size: 11px;
  }
  .pdf-export-page .data-table th,
  .pdf-export-page .data-table td {
    padding: 5.5px 7px;
  }
  .pdf-export-page .data-table td.mono {
    font-size: 8.9px;
    overflow-wrap: break-word;
    word-break: normal;
  }
  .contracts-table {
    table-layout: fixed;
  }
  .contracts-table td {
    overflow-wrap: anywhere;
    word-break: break-word;
  }
  .contracts-table th:nth-child(1) { width: 20%; }
  .contracts-table th:nth-child(2) { width: 19%; }
  .contracts-table th:nth-child(3) { width: 21%; }
  .contracts-table th:nth-child(4) { width: 26%; }
  .contracts-table th:nth-child(5) { width: 14%; }
  .contracts-table td:nth-child(1),
  .contracts-table td:nth-child(2),
  .contracts-table td:nth-child(4) { font-size: 9.6px; word-break: normal; overflow-wrap: break-word; }
  .rl-space-table th:nth-child(3),
  .rl-space-table td:nth-child(3) {
    white-space: nowrap;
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
    margin: 0 4px 3px 0;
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
  .build-strip-4 {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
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
  .kw { color: #FF8254; font-weight: 600; }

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
  .given-badge {
    display: inline-block;
    background: #DFE1E4;
    border: 1px solid #B6BAC0;
    color: #262626;
    font-family: 'JetBrains Mono', monospace;
    font-size: 9.5px;
    font-weight: 700;
    padding: 0 5px;
    border-radius: 3px;
  }
  .turn-badge {
    display: inline-block;
    background: #F6DFD6;
    border: 1px solid #E4A893;
    color: var(--orange-ink);
    font-family: 'JetBrains Mono', monospace;
    font-size: 9.5px;
    font-weight: 700;
    padding: 0 5px;
    border-radius: 3px;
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
  .winner-row td { background: #EDF3DB; font-weight: 600; }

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

  .day-banner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    background: #262626;
    color: #EAEBEC;
    border-radius: 10px;
    padding: 10px 16px;
    font-family: 'Sora', sans-serif;
    font-size: 13px;
    font-weight: 700;
  }
  .day-banner .day-meta {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10.5px;
    font-weight: 500;
    color: #A4C639;
  }

  .time-budget {
    margin-left: auto;
    font-family: 'JetBrains Mono', monospace;
    font-size: 10.5px;
    font-weight: 600;
    color: var(--ink-muted);
    background: var(--bg-inset);
    border: 1px solid var(--border);
    padding: 2px 8px;
    border-radius: 999px;
    white-space: nowrap;
  }

  .palette-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 9px;
    margin: 8px 0;
  }
  .palette-card {
    background: var(--bg-inset);
    border: 1px solid var(--border);
    border-radius: 8px;
    padding: 9px 10px;
    font-size: 11.5px;
  }
  .swatch-row {
    display: flex;
    gap: 4px;
    margin: 6px 0;
  }
  .swatch-chip {
    height: 16px;
    flex: 1;
    border-radius: 3px;
    border: 1px solid rgba(38,38,38,0.18);
  }

  .cutline-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    margin-top: 8px;
  }
  .cutline-must {
    background: #EDF3DB;
    border: 1px solid #B5CA74;
    border-radius: 8px;
    padding: 10px 12px;
  }
  .cutline-stretch {
    background: var(--bg-inset);
    border: 1px dashed var(--border-strong);
    border-radius: 8px;
    padding: 10px 12px;
  }

  .ticket-box {
    background: #F4F5F6;
    border: 1px solid var(--border-strong);
    border-radius: 8px;
    padding: 9px 12px;
    margin: 8px 0;
    font-size: 12px;
  }
  .ticket-box .ticket-label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 10px;
    font-weight: 700;
    color: var(--orange-ink);
    text-transform: uppercase;
    letter-spacing: 0.04em;
    margin-bottom: 3px;
    display: block;
  }
  .ruthless-box {
    background: #F6DFD6;
    border: 1px solid #E4A893;
    border-radius: 8px;
    padding: 9px 12px;
    margin: 8px 0;
    font-size: 12px;
  }

  @media (max-width: 720px) {
    .palette-grid, .cutline-grid { grid-template-columns: 1fr; }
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
      content: "${topLeft}";
      font-family: 'JetBrains Mono', monospace;
      font-size: 7.5pt;
      color: #6B7076;
    }
    @top-right {
      content: "${topRight}";
      font-family: 'JetBrains Mono', monospace;
      font-size: 7.5pt;
      color: #6B7076;
    }
    @bottom-center {
      content: "${footerLabel} · page " counter(page);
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
    .data-table {
      font-size: 11px;
    }
    .data-table th,
    .data-table td {
      padding: 5.5px 7px;
    }
    .data-table td {
      overflow-wrap: break-word;
    }
    .data-table td.mono {
      font-size: 9px;
      overflow-wrap: anywhere;
      word-break: break-word;
    }
  }

  @media (max-width: 720px) {
    .header-top { flex-direction: column; align-items: flex-start; }
    .concept-grid, .split-two, .build-strip, .build-strip-4, .scoreboard-grid { grid-template-columns: 1fr; }
    .prop-table th { width: 115px; }
    .data-table {
      width: 100%;
      table-layout: fixed;
      font-size: 10.5px;
    }
    .data-table th, .data-table td {
      padding: 5px 5px;
    }
    .data-table td {
      overflow-wrap: break-word;
      word-break: normal;
    }
    .contracts-table {
      display: block;
      table-layout: auto;
      overflow-x: auto;
      -webkit-overflow-scrolling: touch;
    }
  }
`;
}

export const TASK_SHEET_CSS = buildTaskSheetCss();
