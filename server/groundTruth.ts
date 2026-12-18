export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export type DefectKind = 'crack' | 'dent' | 'hotspot';

export interface ManifestEntry {
  id: string;
  panel_id: string;
  kind: DefectKind;
  position_world: Vec3;
  note: string;
}

export interface DetectedFindingInput {
  id: string;
  panel_id: string;
  kind: DefectKind;
  severity: number;
  confidence: number;
  position_world: Vec3;
  note: string;
  ts: number;
}

export type ScoreRowStatus = 'matched' | 'missed' | 'false_positive';

export interface GroundTruthScoreRow {
  status: ScoreRowStatus;
  id: string;
  panel_id: string;
  kind: DefectKind;
  true_position_world: Vec3 | null;
  detected_position_world: Vec3 | null;
  error_m: number | null;
  note: string;
}

export interface GroundTruthScoreResponse {
  precision: number;
  recall: number;
  mean_error_m: number;
  match_threshold_m: number;
  total_planted: number;
  total_detected: number;
  matched_count: number;
  missed_count: number;
  false_positive_count: number;
  rows: GroundTruthScoreRow[];
  evaluated_at: string;
}

/**
 * Server-only damage manifest (analogous to damage_manifest.yaml).
 * NEVER import this file from client code under src/.
 */
const DAMAGE_MANIFEST: readonly ManifestEntry[] = [
  {
    id: 'DMG-01',
    panel_id: 'HULL-FWD-A',
    kind: 'crack',
    position_world: { x: 1.84, y: -0.42, z: 0.91 },
    note: 'Fatigue hairline crack across central bus seam',
  },
  {
    id: 'DMG-02',
    panel_id: 'HULL-FWD-A',
    kind: 'dent',
    position_world: { x: 1.92, y: -0.18, z: 0.78 },
    note: 'Micrometeoroid crater dent on aluminum plate',
  },
  {
    id: 'DMG-03',
    panel_id: 'SOLAR-STBD-1',
    kind: 'hotspot',
    position_world: { x: 0.62, y: 2.15, z: 0.24 },
    note: 'Thermal runaway cell junction (+118 C)',
  },
  {
    id: 'DMG-04',
    panel_id: 'HULL-AFT-B',
    kind: 'crack',
    position_world: { x: -1.65, y: 0.34, z: -0.52 },
    note: 'Mounting flange stress fracture near truss lug',
  },
  {
    id: 'DMG-05',
    panel_id: 'TRUSS-PORT-2',
    kind: 'hotspot',
    position_world: { x: -0.48, y: -1.96, z: 0.41 },
    note: 'High-resistance wiring harness short (+104 C)',
  },
  {
    id: 'DMG-06',
    panel_id: 'DISH-RIM-N',
    kind: 'dent',
    position_world: { x: 0.14, y: 0.88, z: 1.46 },
    note: 'Impact ding along high-gain parabolic edge',
  },
];

/**
 * Compute precision, recall, mean 3D error, and per-item matched/missed/false_positive rows.
 * Used exclusively by the authenticated GET /api/admin/score route.
 */
export function computeGroundTruthScore(
  findings: readonly DetectedFindingInput[],
  manifest: readonly ManifestEntry[] = DAMAGE_MANIFEST,
  matchThresholdM = 0.25
): GroundTruthScoreResponse {
  const matchedManifestIds = new Set<string>();
  const matchedErrors: number[] = [];
  const rows: GroundTruthScoreRow[] = [];

  for (const det of findings) {
    let bestEntry: ManifestEntry | null = null;
    let bestDist = Number.POSITIVE_INFINITY;

    for (const entry of manifest) {
      if (matchedManifestIds.has(entry.id) || entry.kind !== det.kind) continue;
      const dist = Math.hypot(
        det.position_world.x - entry.position_world.x,
        det.position_world.y - entry.position_world.y,
        det.position_world.z - entry.position_world.z
      );
      if (dist <= matchThresholdM && dist < bestDist) {
        bestDist = dist;
        bestEntry = entry;
      }
    }

    if (bestEntry) {
      matchedManifestIds.add(bestEntry.id);
      const roundedDist = Number(bestDist.toFixed(3));
      matchedErrors.push(roundedDist);
      rows.push({
        status: 'matched',
        id: `${det.id} → ${bestEntry.id}`,
        panel_id: bestEntry.panel_id,
        kind: bestEntry.kind,
        true_position_world: bestEntry.position_world,
        detected_position_world: det.position_world,
        error_m: roundedDist,
        note: bestEntry.note,
      });
    } else {
      rows.push({
        status: 'false_positive',
        id: det.id,
        panel_id: det.panel_id,
        kind: det.kind,
        true_position_world: null,
        detected_position_world: det.position_world,
        error_m: null,
        note: det.note,
      });
    }
  }

  for (const entry of manifest) {
    if (!matchedManifestIds.has(entry.id)) {
      rows.push({
        status: 'missed',
        id: entry.id,
        panel_id: entry.panel_id,
        kind: entry.kind,
        true_position_world: entry.position_world,
        detected_position_world: null,
        error_m: null,
        note: entry.note,
      });
    }
  }

  const matchedCount = matchedManifestIds.size;
  const falsePositiveCount = rows.filter((r) => r.status === 'false_positive').length;
  const missedCount = rows.filter((r) => r.status === 'missed').length;
  const precision =
    findings.length === 0 ? 1 : Number((matchedCount / findings.length).toFixed(3));
  const recall =
    manifest.length === 0 ? 1 : Number((matchedCount / manifest.length).toFixed(3));
  const meanErrorM =
    matchedErrors.length === 0
      ? 0
      : Number((matchedErrors.reduce((sum, v) => sum + v, 0) / matchedErrors.length).toFixed(3));

  // Surface missed and false positives first for rapid admin review.
  const statusOrder: Record<ScoreRowStatus, number> = {
    missed: 0,
    false_positive: 1,
    matched: 2,
  };
  rows.sort((a, b) => statusOrder[a.status] - statusOrder[b.status]);

  return {
    precision,
    recall,
    mean_error_m: meanErrorM,
    match_threshold_m: matchThresholdM,
    total_planted: manifest.length,
    total_detected: findings.length,
    matched_count: matchedCount,
    missed_count: missedCount,
    false_positive_count: falsePositiveCount,
    rows,
    evaluated_at: new Date().toISOString(),
  };
}
