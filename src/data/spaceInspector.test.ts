import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DASHBOARD_PALETTES,
  FREE_AI_API_PROVIDERS,
  SPACE_INSPECTOR_CHECKLIST_ITEMS,
  SPACE_INSPECTOR_PROPERTY_METADATA,
  SPACE_INSPECTOR_RUBRIC,
  SPACE_INSPECTOR_SECTIONS,
  SPACE_INSPECTOR_TOPICS,
  SPACE_INSPECTOR_TROUBLESHOOTING,
  computeSeverityScore,
  routeAiProviders,
} from './spaceInspectorContent';
import { buildSpaceInspectorStandaloneHtml } from '../utils/buildSpaceInspectorHtml';

test('Space Inspector metadata, checklist, topics, palettes, and 100-pt rubric match requirements', () => {
  assert.equal(SPACE_INSPECTOR_PROPERTY_METADATA.length, 4);
  assert.deepEqual(
    SPACE_INSPECTOR_PROPERTY_METADATA.map((p) => p.key),
    ['Priority', 'Field', 'Estimated time', 'Difficulty']
  );

  assert.equal(SPACE_INSPECTOR_CHECKLIST_ITEMS.length, 10);
  const lastTwo = SPACE_INSPECTOR_CHECKLIST_ITEMS.slice(-2).map((c) => c.label.toLowerCase());
  assert.ok(lastTwo[0].includes('public link'));
  assert.ok(lastTwo[1].includes('admin passcode'));

  assert.equal(SPACE_INSPECTOR_TOPICS.length, 13);
  assert.ok(FREE_AI_API_PROVIDERS.length >= 6);
  assert.equal(DASHBOARD_PALETTES.length, 3);
  assert.ok(SPACE_INSPECTOR_TROUBLESHOOTING.length >= 8);

  const totalPts = SPACE_INSPECTOR_RUBRIC.reduce((sum, r) => sum + r.points, 0);
  assert.equal(totalPts, 100);
});

test('computeSeverityScore ranks critical thermal/thruster defects strictly above benign hull marks', () => {
  const hotspot = computeSeverityScore({
    areaRatio: 0.14,
    peakTempC: 88.4,
    depthMm: 2.0,
    criticalZoneWeight: 2.0,
  });
  const scratch = computeSeverityScore({
    areaRatio: 0.02,
    peakTempC: 24.0,
    depthMm: 0.5,
    criticalZoneWeight: 1.0,
  });

  assert.ok(hotspot.score > scratch.score);
  assert.equal(hotspot.label, 'CRITICAL');
  assert.equal(scratch.label, 'LOW');
});

test('routeAiProviders fails over smoothly from HTTP 429 rate-limited provider to working backup', () => {
  const result = routeAiProviders([
    { name: 'gemini', fn: () => ({ status: 429 }) },
    { name: 'groq', fn: () => ({ status: 503 }) },
    { name: 'openrouter', fn: () => ({ status: 200, data: 'hotspot confirmed' }) },
  ]);

  assert.equal(result.providerUsed, 'openrouter');
  assert.equal(result.data, 'hotspot confirmed');
});

test('Space Inspector standalone HTML passes print rules, inline SVG count, section anchors, and security checks', () => {
  const html = buildSpaceInspectorStandaloneHtml();
  assert.ok(html.includes('@page'));
  assert.ok(html.includes('@media print'));
  assert.ok(html.includes('page-break-inside: avoid'));
  assert.ok(html.includes('Space Inspector · page '));
  assert.equal(html.includes('<img'), false, 'HTML must contain zero external <img> tags');

  const svgMatches = html.match(/<svg\b/g) ?? [];
  assert.ok(svgMatches.length >= 15, `expected at least 15 inline SVGs, got ${svgMatches.length}`);
  const illustrationMatches = html.match(/Illustration/g) ?? [];
  assert.ok(illustrationMatches.length >= 15);

  // Required docs & tech checks
  assert.ok(html.includes('ros-humble-ros-gz'));
  assert.ok(html.includes('ign gazebo'));
  assert.ok(html.includes('Isaac Sim'));
  assert.ok(html.includes('https://ai.google.dev/gemini-api/docs/aistudio-deploying'));
  assert.ok(html.includes('https://github.com/cheahjs/free-llm-api-resources'));

  // Excluded metadata fields
  assert.equal(html.includes('Assigned to'), false);
  assert.equal(html.includes('Start–End Date'), false);
  assert.equal(html.includes('>Status<'), false);

  for (const section of SPACE_INSPECTOR_SECTIONS) {
    assert.ok(html.includes(`id="${section.id}"`), `missing section anchor ${section.id}`);
  }
});
