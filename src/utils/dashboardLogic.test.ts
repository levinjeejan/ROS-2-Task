import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  clampUnit,
  formatCoord3,
  formatPercent,
  formatRtf,
  formatSensorStateLabel,
  formatSigned,
  formatSimTime,
  getSourceBadgeInfo,
  shouldShowPhysicsPanel,
  shouldShowSimTime,
  toSafeJpegDataUrl,
} from './dashboardLogic';
import { computeGroundTruthScore } from '../../server/groundTruth';

describe('dashboardLogic (Tickets 9.1–9.3)', () => {
  it('maps all 4 data source modes to exact badge labels and CSS classes', () => {
    assert.equal(getSourceBadgeInfo('sim').label, 'SIM');
    assert.equal(getSourceBadgeInfo('hardware').label, 'HARDWARE');
    assert.equal(getSourceBadgeInfo('gazebo').label, 'GAZEBO');
    assert.equal(getSourceBadgeInfo('replay-gazebo').label, 'REPLAY OF GAZEBO RUN');
    assert.ok(getSourceBadgeInfo('gazebo').className.includes('source-badge--gazebo'));
    assert.ok(getSourceBadgeInfo('replay-gazebo').className.includes('source-badge--replay-gazebo'));
  });

  it('shows sim time/RTF and physics panel strictly when source is gazebo', () => {
    assert.equal(shouldShowSimTime('gazebo'), true);
    assert.equal(shouldShowSimTime('sim'), false);
    assert.equal(shouldShowSimTime('hardware'), false);
    assert.equal(shouldShowSimTime('replay-gazebo'), false);

    assert.equal(shouldShowPhysicsPanel('gazebo'), true);
    assert.equal(shouldShowPhysicsPanel('sim'), false);
    assert.equal(shouldShowPhysicsPanel('hardware'), false);
    assert.equal(shouldShowPhysicsPanel('replay-gazebo'), false);
  });

  it('formats sim time, RTF, signed numbers without -0.000, 3D coordinates, percentages, and thruster bounds', () => {
    assert.equal(formatSimTime(65.4), '01:05.4');
    assert.equal(formatSimTime(59.96), '01:00.0');
    assert.equal(formatSimTime(-5), '00:00.0');
    assert.equal(formatRtf(0.962), '0.96×');
    assert.equal(formatSigned(-0.0001, 3), '+0.000');
    assert.equal(formatSigned(-0.002, 3), '-0.002');
    assert.equal(formatCoord3({ x: 1.84, y: -0.42, z: 0.91 }), '(+1.84, -0.42, +0.91) m');
    assert.equal(formatPercent(0.8), '80.0%');
    assert.equal(clampUnit(-0.4), 0);
    assert.equal(clampUnit(1.7), 1);
    assert.equal(clampUnit(0.45), 0.45);
    assert.equal(formatSensorStateLabel('NO_FRAME'), 'NO FRAME');
  });

  it('sanitizes base64 JPEG strings including multiline payloads and blocks unsafe schemes', () => {
    assert.equal(toSafeJpegDataUrl('javascript:alert(1)'), null);
    assert.equal(toSafeJpegDataUrl('data:image/svg+xml;base64,PHN2Zz4='), null);
    assert.equal(toSafeJpegDataUrl('short'), null);
    const valid = '/9j/4AAQSkZJRgABAQEASABIAAD/';
    assert.equal(toSafeJpegDataUrl(valid), `data:image/jpeg;base64,${valid}`);
    assert.equal(
      toSafeJpegDataUrl(`/9j/4AAQSkZJRg\nABAQEASABIAAD/`),
      `data:image/jpeg;base64,${valid}`
    );
    assert.equal(
      toSafeJpegDataUrl(`data:image/jpeg;base64,${valid}`),
      `data:image/jpeg;base64,${valid}`
    );
  });
});

describe('server groundTruth scoring', () => {
  it('computes precision, recall, mean 3D error, missed and false positive rows', () => {
    const manifest = [
      { id: 'M-1', panel_id: 'P1', kind: 'crack' as const, position_world: { x: 1, y: 0, z: 0 }, note: 'Crack' },
      { id: 'M-2', panel_id: 'P2', kind: 'hotspot' as const, position_world: { x: 0, y: 2, z: 0 }, note: 'Hot' },
    ];
    const detections = [
      {
        id: 'F-1',
        panel_id: 'P1',
        kind: 'crack' as const,
        severity: 2,
        confidence: 0.9,
        position_world: { x: 1.1, y: 0, z: 0 },
        note: 'Found crack',
        ts: 1,
      },
      {
        id: 'F-2',
        panel_id: 'P9',
        kind: 'dent' as const,
        severity: 1,
        confidence: 0.5,
        position_world: { x: 5, y: 5, z: 5 },
        note: 'False dent',
        ts: 2,
      },
    ];
    const report = computeGroundTruthScore(detections, manifest, 0.25);
    assert.equal(report.matched_count, 1);
    assert.equal(report.missed_count, 1);
    assert.equal(report.false_positive_count, 1);
    assert.equal(report.precision, 0.5);
    assert.equal(report.recall, 0.5);
    assert.equal(report.mean_error_m, 0.1);
    assert.equal(report.rows[0].status, 'missed');
    assert.equal(report.rows[1].status, 'false_positive');
  });
});
