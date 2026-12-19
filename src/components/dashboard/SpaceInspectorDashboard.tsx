import { ArrowLeft, CameraOff, Lock, MapPin, ShieldCheck } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import type {
  CameraFeedKey,
  DataSourceMode,
  FindingEvent,
  FrameEvent,
  PhysicsEvent,
  SensorChipState,
  StatusEvent,
} from '../../data/dashboardTypes';
import {
  formatCoord3,
  formatRtf,
  formatSensorStateLabel,
  formatSimTime,
  getSourceBadgeInfo,
  sensorStateToneClass,
  shouldShowPhysicsPanel,
  shouldShowSimTime,
  toSafeJpegDataUrl,
} from '../../utils/dashboardLogic';
import { loadDashboardPrefs, saveDashboardPrefs } from '../../utils/appState';
import { AdminDrawer } from './AdminDrawer';
import { PhysicsPanel } from './PhysicsPanel';

interface SpaceInspectorDashboardProps {
  onBackToSheets: () => void;
}

const CAMERA_TABS: readonly { key: CameraFeedKey; label: string; eventName: string }[] = [
  { key: 'rgb', label: 'RGB', eventName: 'frame_rgb' },
  { key: 'thermal', label: 'Thermal', eventName: 'frame_thermal' },
  { key: 'depth', label: 'Depth', eventName: 'frame_depth' },
];

const SOURCE_OPTIONS: readonly { value: DataSourceMode; label: string }[] = [
  { value: 'gazebo', label: 'Gazebo' },
  { value: 'sim', label: 'Sim' },
  { value: 'hardware', label: 'Hardware' },
  { value: 'replay-gazebo', label: 'Replay' },
];

const SEVERITY_LABELS: Record<number, { label: string; className: string }> = {
  3: { label: 'High', className: 'text-rose-300 border-rose-500/40 bg-rose-500/10' },
  2: { label: 'Medium', className: 'text-amber-300 border-amber-500/40 bg-amber-500/10' },
  1: { label: 'Low', className: 'text-slate-300 border-slate-600 bg-slate-800/70' },
};

export function SpaceInspectorDashboard({ onBackToSheets }: SpaceInspectorDashboardProps) {
  const [status, setStatus] = useState<StatusEvent | null>(null);
  const [connectionState, setConnectionState] = useState<'connecting' | 'live' | 'error'>(
    'connecting'
  );
  const [activeFeed, setActiveFeed] = useState<CameraFeedKey>(
    () => loadDashboardPrefs().activeFeed
  );
  const [physicsExpanded, setPhysicsExpanded] = useState<boolean>(
    () => loadDashboardPrefs().physicsExpanded
  );
  const [frames, setFrames] = useState<Partial<Record<CameraFeedKey, FrameEvent>>>({});
  const [physics, setPhysics] = useState<PhysicsEvent | null>(null);
  const [findingsMap, setFindingsMap] = useState<Record<string, FindingEvent>>({});
  const [signalEnabled, setSignalEnabled] = useState(true);
  const [mockBusy, setMockBusy] = useState(false);

  const [adminOpen, setAdminOpen] = useState(false);
  // Bearer token lives exclusively in React state (never localStorage/sessionStorage).
  const [adminToken, setAdminToken] = useState<string | null>(null);

  const handleSelectFeed = useCallback((feed: CameraFeedKey) => {
    setActiveFeed(feed);
    saveDashboardPrefs({ activeFeed: feed });
  }, []);

  const handleTogglePhysicsExpanded = useCallback((nextExpanded: boolean) => {
    setPhysicsExpanded(nextExpanded);
    saveDashboardPrefs({ physicsExpanded: nextExpanded });
  }, []);

  useEffect(() => {
    const source = new EventSource('/api/stream');

    const parseJson = <T,>(raw: string): T | null => {
      try {
        return JSON.parse(raw) as T;
      } catch {
        return null;
      }
    };

    source.onopen = () => {
      setConnectionState('live');
    };

    source.onerror = () => {
      setConnectionState('error');
    };

    source.addEventListener('status', (evt) => {
      const payload = parseJson<StatusEvent>((evt as MessageEvent<string>).data);
      if (!payload) return;
      setStatus(payload);
      setConnectionState('live');
      if (payload.source !== 'gazebo') {
        setPhysics(null);
      }
      const isDown = (s: SensorChipState) => s === 'NO_FRAME' || s === 'OFFLINE';
      setFrames((prev) => {
        const next = { ...prev };
        let changed = false;
        (['rgb', 'thermal', 'depth'] as const).forEach((ch) => {
          if (isDown(payload.sensors[ch]) && next[ch] !== undefined) {
            delete next[ch];
            changed = true;
          }
        });
        return changed ? next : prev;
      });
      const anyCamOnline =
        !isDown(payload.sensors.rgb) ||
        !isDown(payload.sensors.thermal) ||
        !isDown(payload.sensors.depth);
      setSignalEnabled(anyCamOnline);
    });

    source.addEventListener('frame_rgb', (evt) => {
      const payload = parseJson<FrameEvent>((evt as MessageEvent<string>).data);
      if (payload) setFrames((prev) => ({ ...prev, rgb: payload }));
    });

    source.addEventListener('frame_thermal', (evt) => {
      const payload = parseJson<FrameEvent>((evt as MessageEvent<string>).data);
      if (payload) setFrames((prev) => ({ ...prev, thermal: payload }));
    });

    source.addEventListener('frame_depth', (evt) => {
      const payload = parseJson<FrameEvent>((evt as MessageEvent<string>).data);
      if (payload) setFrames((prev) => ({ ...prev, depth: payload }));
    });

    source.addEventListener('physics', (evt) => {
      const payload = parseJson<PhysicsEvent>((evt as MessageEvent<string>).data);
      if (payload) setPhysics(payload);
    });

    source.addEventListener('finding', (evt) => {
      const payload = parseJson<FindingEvent>((evt as MessageEvent<string>).data);
      if (payload && payload.id) {
        setFindingsMap((prev) => ({ ...prev, [payload.id]: payload }));
      }
    });

    return () => {
      source.close();
    };
  }, []);

  const handleMockControl = useCallback(
    async (opts: { source?: DataSourceMode; framesEnabled?: boolean }) => {
      setMockBusy(true);
      try {
        const res = await fetch('/api/mock/control', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(opts),
        });
        if (!res.ok) return;
        if (opts.framesEnabled === false) {
          setFrames({});
          setSignalEnabled(false);
        } else if (opts.framesEnabled === true) {
          setSignalEnabled(true);
        }
        if (opts.source && opts.source !== 'gazebo') {
          setPhysics(null);
        }
      } finally {
        setMockBusy(false);
      }
    },
    []
  );

  const currentSource: DataSourceMode | null = status?.source ?? null;
  const badgeInfo = useMemo(
    () =>
      currentSource
        ? getSourceBadgeInfo(currentSource)
        : {
            label: 'CONNECTING',
            className: 'source-badge source-badge--sim',
            description: 'Waiting for status event',
          },
    [currentSource]
  );
  const showSimMeta = currentSource !== null && shouldShowSimTime(currentSource);
  const showPhysics = currentSource !== null && shouldShowPhysicsPanel(currentSource);

  const activeFrame = frames[activeFeed];
  const activeFrameUrl = toSafeJpegDataUrl(activeFrame?.jpeg);
  const activeSensorState: SensorChipState =
    status?.sensors?.[activeFeed] ?? (activeFrameUrl ? 'ONLINE' : 'NO_FRAME');

  const findings = useMemo(
    () =>
      Object.values(findingsMap).sort((a, b) => b.ts - a.ts),
    [findingsMap]
  );

  const sensorRows: readonly { key: keyof StatusEvent['sensors']; label: string }[] = [
    { key: 'rgb', label: 'RGB' },
    { key: 'thermal', label: 'Thermal' },
    { key: 'depth', label: 'Depth' },
    { key: 'imu', label: 'IMU' },
    { key: 'range', label: 'Range' },
    { key: 'comms', label: 'Comms' },
  ];

  return (
    <div className="dashboard-shell min-h-screen bg-[#07090E] text-slate-100">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-800 bg-[#07090E]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={onBackToSheets}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-800 bg-[#0F141E] px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-slate-100 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Task Sheets</span>
            </button>

            <h1 className="truncate font-['Sora'] text-sm font-bold tracking-tight text-slate-100 sm:text-base whitespace-nowrap shrink-0">
              Space Inspector
            </h1>

            {/* Ticket 9.1: CSS-variable source pill badge */}
            <span
              className={badgeInfo.className}
              data-testid="source-badge"
              title={badgeInfo.description}
            >
              {badgeInfo.label}
            </span>

            {/* Ticket 9.1: sim_time and rtf next to badge strictly when source === gazebo */}
            {showSimMeta && status && (
              <div
                data-testid="sim-time-readout"
                className="hidden md:flex items-center gap-3 font-mono text-xs tabular-nums text-slate-300 whitespace-nowrap shrink-0"
              >
                <span>
                  <span className="text-slate-500">SIM </span>
                  <span className="text-cyan-300">{formatSimTime(status.sim_time)}</span>
                </span>
                <span aria-hidden="true" className="text-slate-700">
                  ·
                </span>
                <span>
                  <span className="text-slate-500">RTF </span>
                  <span className="text-slate-100">{formatRtf(status.rtf)}</span>
                </span>
              </div>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setAdminOpen(true)}
              data-testid="open-admin-drawer-btn"
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-[#0F141E] px-3 py-1.5 text-xs font-semibold text-slate-100 transition-colors hover:border-cyan-500/50 hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {adminToken ? (
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
              ) : (
                <Lock className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              )}
              <span>Admin</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mock SSE Stream Controls Ribbon (for switching modes during verification) */}
      <div className="border-b border-slate-800/80 bg-[#0B0E17]">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-2 sm:px-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span className="font-medium text-slate-300">Mock stream</span>
            <span aria-hidden="true">·</span>
            <span>
              {connectionState === 'live'
                ? 'Connected'
                : connectionState === 'error'
                  ? 'Reconnecting'
                  : 'Connecting'}
            </span>
            {showSimMeta && status && (
              <span className="md:hidden font-mono text-[11px] tabular-nums text-cyan-300">
                · {formatSimTime(status.sim_time)} · {formatRtf(status.rtf)}
              </span>
            )}
            {status?.mission_state && (
              <span className="inline-flex items-center gap-2 whitespace-nowrap">
                <span aria-hidden="true">·</span>
                <span className="font-mono text-[11px] text-slate-300">
                  {status.mission_state}
                </span>
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              role="group"
              aria-label="Switch telemetry source"
              className="inline-flex items-center rounded-md border border-slate-800 bg-[#07090E] p-0.5"
            >
              {SOURCE_OPTIONS.map((opt) => {
                const active = currentSource === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    disabled={mockBusy}
                    onClick={() => void handleMockControl({ source: opt.value })}
                    className={`rounded px-2.5 py-1 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-cyan-500/20 text-cyan-200'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              disabled={mockBusy}
              onClick={() => void handleMockControl({ framesEnabled: !signalEnabled })}
              data-testid="toggle-signal-btn"
              className="rounded-md border border-slate-700 bg-[#0F141E] px-2.5 py-1 text-[11px] font-medium text-slate-200 transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {signalEnabled ? 'Simulate no signal' : 'Restore camera frames'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Split Console */}
      <main className="mx-auto grid max-w-[1440px] grid-cols-1 gap-5 px-4 py-5 sm:px-6 lg:grid-cols-12">
        {/* Left/Primary Viewport Column (Camera + Physics) */}
        <div className="space-y-5 lg:col-span-8">
          {/* Ticket 9.1: Camera Panel with RGB | Thermal | Depth tabs */}
          <section
            aria-label="Camera feeds"
            className="overflow-hidden rounded-lg border border-slate-800 bg-[#0F141E]"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 px-4 py-2.5">
              <div
                role="tablist"
                aria-label="Camera feed tabs"
                className="inline-flex items-center gap-1 rounded-md border border-slate-800 bg-[#07090E] p-0.5"
              >
                {CAMERA_TABS.map((tab) => {
                  const selected = activeFeed === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => handleSelectFeed(tab.key)}
                      className={`rounded px-3 py-1 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        selected
                          ? 'bg-cyan-500 text-slate-950'
                          : 'text-slate-400 hover:text-slate-100'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
                <span>{activeFrame?.frame_id ?? CAMERA_TABS.find((t) => t.key === activeFeed)?.eventName}</span>
                <span
                  className={`rounded border px-1.5 py-0.5 text-[10px] font-semibold ${sensorStateToneClass(activeSensorState)}`}
                  data-testid="active-sensor-state"
                >
                  {formatSensorStateLabel(activeSensorState)}
                </span>
              </div>
            </div>

            {/* Viewport */}
            <div className="relative aspect-[4/3] w-full bg-[#05070B] lg:aspect-auto lg:h-[440px]">
              {activeFrameUrl ? (
                <img
                  src={activeFrameUrl}
                  alt={`${activeFeed.toUpperCase()} inspection camera feed`}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div
                  data-testid="no-signal-state"
                  className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center"
                >
                  <CameraOff className="h-8 w-8 text-slate-600" aria-hidden="true" />
                  <div className="space-y-1">
                    <div className="font-['Sora'] text-base font-semibold text-slate-200">
                      No signal
                    </div>
                    <p className="text-xs text-slate-400">
                      Waiting for <span className="font-mono">{CAMERA_TABS.find((t) => t.key === activeFeed)?.eventName}</span> frame.
                    </p>
                  </div>
                  <span
                    className={`rounded border px-2 py-1 font-mono text-[11px] font-semibold ${sensorStateToneClass(activeSensorState)}`}
                  >
                    Sensor state: {formatSensorStateLabel(activeSensorState)}
                  </span>
                </div>
              )}

              {activeFrameUrl && activeFrame && (
                <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 via-black/40 to-transparent px-4 py-2.5 font-mono text-[11px] text-slate-200 tabular-nums">
                  <span>
                    {activeFrame.width} × {activeFrame.height}
                  </span>
                  <span>
                    {new Date(activeFrame.ts).toISOString().slice(11, 19)} UTC
                  </span>
                </div>
              )}
            </div>

            {/* Sensor health strip */}
            <div className="grid grid-cols-3 gap-px border-t border-slate-800 bg-slate-800 sm:grid-cols-6">
              {sensorRows.map((row) => {
                const state = status?.sensors?.[row.key] ?? 'OFFLINE';
                return (
                  <div
                    key={row.key}
                    className="flex flex-col gap-0.5 bg-[#0F141E] px-3 py-2 font-mono text-[11px]"
                  >
                    <span className="text-slate-400">{row.label}</span>
                    <span
                      className={
                        state === 'ONLINE'
                          ? 'font-semibold text-emerald-400'
                          : state === 'DEGRADED' || state === 'NO_FRAME'
                            ? 'font-semibold text-amber-300'
                            : 'font-semibold text-rose-300'
                      }
                    >
                      {formatSensorStateLabel(state)}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Ticket 9.2: Physics Panel — hidden whenever source is NOT gazebo */}
          {showPhysics && (
            <PhysicsPanel
              physics={physics}
              expanded={physicsExpanded}
              onToggleExpanded={handleTogglePhysicsExpanded}
            />
          )}
        </div>

        {/* Right Column: Findings with 3D world position (Ticket 9.3) */}
        <section
          aria-label="Detected findings"
          className="flex flex-col rounded-lg border border-slate-800 bg-[#0F141E] lg:col-span-4"
        >
          <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
            <h2 className="font-['Sora'] text-sm font-semibold text-slate-100">
              Findings
            </h2>
            <span className="font-mono text-xs text-slate-400 tabular-nums">
              {findings.length} logged
            </span>
          </div>

          <div className="flex-1 divide-y divide-slate-800/80 overflow-y-auto lg:max-h-[706px]">
            {findings.length === 0 ? (
              <div className="px-4 py-10 text-center text-xs text-slate-400">
                No defect findings received yet.
              </div>
            ) : (
              findings.map((finding) => {
                const sev = SEVERITY_LABELS[finding.severity] ?? SEVERITY_LABELS[1];
                return (
                  <article
                    key={finding.id}
                    data-testid="finding-card"
                    className="px-4 py-3.5 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 text-xs">
                        <span className="font-mono font-semibold text-slate-100">
                          {finding.id}
                        </span>
                        <span className="text-slate-600" aria-hidden="true">
                          ·
                        </span>
                        <span className="capitalize font-medium text-cyan-300">
                          {finding.kind}
                        </span>
                      </div>
                      <span
                        className={`rounded border px-1.5 py-0.5 font-mono text-[10px] font-semibold ${sev.className}`}
                      >
                        {sev.label}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-slate-400 tabular-nums">
                      <span>{finding.panel_id}</span>
                      <span>{(finding.confidence * 100).toFixed(0)}% conf</span>
                    </div>

                    <div className="flex items-center gap-1.5 rounded border border-slate-800 bg-[#07090E] px-2.5 py-1.5 font-mono text-[11px] text-slate-200 tabular-nums">
                      <MapPin
                        className="h-3.5 w-3.5 shrink-0 text-cyan-400"
                        aria-hidden="true"
                      />
                      <span className="text-slate-400">World</span>
                      <span data-testid="finding-position">
                        {formatCoord3(finding.position_world, 2)}
                      </span>
                    </div>

                    <p className="text-xs leading-relaxed text-slate-400">
                      {finding.note}
                    </p>
                  </article>
                );
              })
            )}
          </div>
        </section>
      </main>

      {/* Ticket 9.3: Admin Drawer */}
      <AdminDrawer
        isOpen={adminOpen}
        onClose={() => setAdminOpen(false)}
        adminToken={adminToken}
        onTokenChange={setAdminToken}
      />
    </div>
  );
}
