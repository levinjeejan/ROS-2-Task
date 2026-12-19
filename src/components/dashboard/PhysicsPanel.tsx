import { ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import type { PhysicsEvent } from '../../data/dashboardTypes';
import { clampUnit, formatSigned } from '../../utils/dashboardLogic';

interface PhysicsPanelProps {
  physics: PhysicsEvent | null;
  expanded?: boolean;
  onToggleExpanded?: (nextExpanded: boolean) => void;
}

const THRUSTER_LABELS = ['T1 +X', 'T2 -X', 'T3 +Y', 'T4 -Y', 'T5 +Z', 'T6 -Z'] as const;

export function PhysicsPanel({
  physics,
  expanded: controlledExpanded,
  onToggleExpanded,
}: PhysicsPanelProps) {
  const [internalExpanded, setInternalExpanded] = useState(true);
  const expanded = controlledExpanded ?? internalExpanded;

  const handleToggle = () => {
    const next = !expanded;
    if (onToggleExpanded) {
      onToggleExpanded(next);
    } else {
      setInternalExpanded(next);
    }
  };

  const linear = physics?.linear_velocity ?? { x: 0, y: 0, z: 0 };
  const angular = physics?.angular_velocity ?? { x: 0, y: 0, z: 0 };
  const thrusters = physics?.thrusters ?? [0, 0, 0, 0, 0, 0];
  const deltaV = physics?.delta_v_used ?? 0;
  const hMag = physics?.angular_momentum_mag ?? 0;

  return (
    <section
      aria-label="Physics telemetry"
      data-testid="physics-panel"
      className="rounded-lg border border-slate-800 bg-[#0F141E]"
    >
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={expanded}
        aria-controls="physics-panel-body"
        className="flex w-full items-center justify-between px-4 py-3 text-left transition-colors hover:bg-slate-800/40 cursor-pointer"
      >
        <div className="flex items-center gap-3">
          <h2 className="font-['Sora'] text-sm font-semibold text-slate-100">Physics</h2>
          <span className="text-xs text-slate-400">
            Zero-gravity body dynamics &amp; thruster activity
          </span>
        </div>
        <span className="flex items-center gap-1.5 text-xs font-medium text-slate-400 whitespace-nowrap shrink-0">
          <span>{expanded ? 'Collapse' : 'Expand'}</span>
          {expanded ? (
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          )}
        </span>
      </button>

      {expanded && (
        <div
          id="physics-panel-body"
          className="border-t border-slate-800 px-4 py-4 space-y-4"
        >
          {!physics && (
            <p className="text-xs text-slate-400">
              Waiting for first physics event from Gazebo stream...
            </p>
          )}

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {/* Linear velocity */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-medium text-slate-400">
                Linear velocity (m/s)
              </div>
              <div className="grid grid-cols-3 gap-2 font-mono text-xs tabular-nums">
                <div>
                  <span className="text-slate-500">x </span>
                  <span className="text-slate-100">{formatSigned(linear.x, 3)}</span>
                </div>
                <div>
                  <span className="text-slate-500">y </span>
                  <span className="text-slate-100">{formatSigned(linear.y, 3)}</span>
                </div>
                <div>
                  <span className="text-slate-500">z </span>
                  <span className="text-slate-100">{formatSigned(linear.z, 3)}</span>
                </div>
              </div>
            </div>

            {/* Angular velocity */}
            <div className="space-y-1.5">
              <div className="text-[11px] font-medium text-slate-400">
                Angular velocity (rad/s)
              </div>
              <div className="grid grid-cols-3 gap-2 font-mono text-xs tabular-nums">
                <div>
                  <span className="text-slate-500">x </span>
                  <span className="text-slate-100">{formatSigned(angular.x, 3)}</span>
                </div>
                <div>
                  <span className="text-slate-500">y </span>
                  <span className="text-slate-100">{formatSigned(angular.y, 3)}</span>
                </div>
                <div>
                  <span className="text-slate-500">z </span>
                  <span className="text-slate-100">{formatSigned(angular.z, 3)}</span>
                </div>
              </div>
            </div>

            {/* Delta-v used */}
            <div className="space-y-1">
              <div className="text-[11px] font-medium text-slate-400">
                Delta-v used
              </div>
              <div className="flex items-baseline gap-1.5 font-mono tabular-nums">
                <span className="text-lg font-semibold text-cyan-300" data-testid="physics-deltav">
                  {deltaV.toFixed(3)}
                </span>
                <span className="text-xs text-slate-400">m/s</span>
              </div>
            </div>

            {/* Angular momentum magnitude */}
            <div className="space-y-1">
              <div className="text-[11px] font-medium text-slate-400">
                Angular momentum |H|
              </div>
              <div className="flex items-baseline gap-1.5 font-mono tabular-nums">
                <span className="text-lg font-semibold text-slate-100" data-testid="physics-momentum">
                  {hMag.toFixed(4)}
                </span>
                <span className="text-xs text-slate-400">kg·m²/s</span>
              </div>
            </div>
          </div>

          {/* 6 thruster bars (0–1) */}
          <div className="space-y-2 border-t border-slate-800/80 pt-3.5">
            <div className="flex items-center justify-between text-[11px] font-medium text-slate-400">
              <span>Thruster activity (0.00 – 1.00)</span>
              <span className="font-mono text-slate-500">6 channels</span>
            </div>
            <div className="grid grid-cols-2 gap-x-5 gap-y-2.5 sm:grid-cols-3 lg:grid-cols-6">
              {THRUSTER_LABELS.map((label, idx) => {
                const value = clampUnit(thrusters[idx] ?? 0);
                const pct = Math.round(value * 100);
                return (
                  <div key={label} className="space-y-1">
                    <div className="flex items-center justify-between font-mono text-[11px] tabular-nums">
                      <span className="text-slate-400">{label}</span>
                      <span className="text-slate-200">{value.toFixed(2)}</span>
                    </div>
                    <div
                      className="h-2 w-full overflow-hidden rounded-sm bg-slate-800"
                      role="progressbar"
                      aria-label={`Thruster ${label} activity`}
                      aria-valuemin={0}
                      aria-valuemax={1}
                      aria-valuenow={value}
                    >
                      <div
                        className="h-full bg-cyan-400 transition-transform duration-150 ease-out origin-left"
                        style={{ transform: `scaleX(${Math.max(0, Math.min(1, pct / 100))})` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
