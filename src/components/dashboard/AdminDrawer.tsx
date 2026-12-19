import { Lock, LogOut, RefreshCw, ShieldCheck, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import type {
  AdminScoreReport,
  AdminSessionStatus,
  ScoreRowStatus,
} from '../../data/dashboardTypes';
import { formatCoord3, formatPercent } from '../../utils/dashboardLogic';

async function safeReadJson<T>(res: Response): Promise<T | null> {
  try {
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

interface AdminDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  adminToken: string | null;
  onTokenChange: (token: string | null) => void;
}

type DrawerTab = 'overview' | 'ground-truth';

const STATUS_BADGE: Record<ScoreRowStatus, { label: string; className: string }> = {
  missed: {
    label: 'MISSED',
    className: 'text-rose-300 border-rose-500/40 bg-rose-500/10',
  },
  false_positive: {
    label: 'FALSE POSITIVE',
    className: 'text-amber-300 border-amber-500/40 bg-amber-500/10',
  },
  matched: {
    label: 'MATCHED',
    className: 'text-emerald-300 border-emerald-500/40 bg-emerald-500/10',
  },
};

export function AdminDrawer({
  isOpen,
  onClose,
  adminToken,
  onTokenChange,
}: AdminDrawerProps) {
  const [activeTab, setActiveTab] = useState<DrawerTab>('ground-truth');
  const [session, setSession] = useState<AdminSessionStatus | null>(null);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [authBusy, setAuthBusy] = useState(false);

  const [score, setScore] = useState<AdminScoreReport | null>(null);
  const [scoreError, setScoreError] = useState<string | null>(null);
  const [scoreLoading, setScoreLoading] = useState(false);
  const [showAllRows, setShowAllRows] = useState(false);
  const lastAutoFetchedTokenRef = useRef<string | null>(null);

  const fetchSession = useCallback(async () => {
    try {
      const res = await fetch('/api/admin/session', {
        headers: adminToken ? { Authorization: `Bearer ${adminToken}` } : {},
      });
      if (!res.ok) return;
      const data = await safeReadJson<AdminSessionStatus>(res);
      if (!data) return;
      setSession(data);
      if (adminToken && !data.authenticated) {
        onTokenChange(null);
      }
    } catch {
      // keep existing state on network hiccup
    }
  }, [adminToken, onTokenChange]);

  const fetchScore = useCallback(async (token: string | null) => {
    if (!token) {
      setScore(null);
      return;
    }
    setScoreLoading(true);
    setScoreError(null);
    try {
      const res = await fetch('/api/admin/score', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.status === 401) {
        setScore(null);
        setScoreError('Admin sign-in required.');
        onTokenChange(null);
        return;
      }
      if (!res.ok) {
        setScoreError('Could not load ground-truth score.');
        return;
      }
      const data = await safeReadJson<AdminScoreReport>(res);
      if (!data) {
        setScoreError('Invalid score response from server.');
        return;
      }
      setScore(data);
    } catch {
      setScoreError('Network error while requesting score.');
    } finally {
      setScoreLoading(false);
    }
  }, [onTokenChange]);

  useEffect(() => {
    if (!isOpen) {
      lastAutoFetchedTokenRef.current = null;
      return;
    }
    void fetchSession();
    if (adminToken && lastAutoFetchedTokenRef.current !== adminToken) {
      lastAutoFetchedTokenRef.current = adminToken;
      void fetchScore(adminToken);
    }
  }, [isOpen, adminToken, fetchSession, fetchScore]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const needsSetup = session !== null && !session.configured && !session.claimed;

  const handleSetupSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (passcodeInput.trim().length < 6) {
      setAuthError('Choose a passcode with at least 6 characters.');
      return;
    }
    if (passcodeInput !== confirmPasscode) {
      setAuthError('Passcodes do not match.');
      return;
    }
    setAuthBusy(true);
    try {
      const res = await fetch('/api/admin/setup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcodeInput }),
      });
      const data = await safeReadJson<{ token?: string; error?: string }>(res);
      if (!res.ok || !data?.token) {
        setAuthError(data?.error ?? 'Could not configure admin passcode.');
        return;
      }
      setPasscodeInput('');
      setConfirmPasscode('');
      lastAutoFetchedTokenRef.current = data.token;
      onTokenChange(data.token);
      setSession({ configured: false, claimed: true, authenticated: true });
      await fetchScore(data.token);
    } catch {
      setAuthError('Network error during setup.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLoginSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    if (!passcodeInput.trim()) {
      setAuthError('Enter the admin passcode.');
      return;
    }
    setAuthBusy(true);
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode: passcodeInput }),
      });
      const data = await safeReadJson<{ token?: string; error?: string }>(res);
      if (!res.ok || !data?.token) {
        setAuthError(data?.error ?? 'Invalid passcode.');
        return;
      }
      setPasscodeInput('');
      lastAutoFetchedTokenRef.current = data.token;
      onTokenChange(data.token);
      setSession((prev) =>
        prev
          ? { ...prev, authenticated: true }
          : { configured: true, claimed: false, authenticated: true }
      );
      await fetchScore(data.token);
    } catch {
      setAuthError('Network error during sign-in.');
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = async () => {
    try {
      if (adminToken) {
        await fetch('/api/admin/logout', {
          method: 'POST',
          headers: { Authorization: `Bearer ${adminToken}` },
        });
      }
    } finally {
      lastAutoFetchedTokenRef.current = null;
      onTokenChange(null);
      setScore(null);
      setScoreError(null);
      setAuthError(null);
      setPasscodeInput('');
      setConfirmPasscode('');
      setShowAllRows(false);
      void fetchSession();
    }
  };

  if (!isOpen) return null;

  const visibleRows =
    score?.rows.filter((row) => showAllRows || row.status !== 'matched') ?? [];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Admin drawer"
    >
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-[1px]"
        onClick={onClose}
      />
      <aside className="relative z-10 flex h-full w-full max-w-[600px] flex-col border-l border-slate-800 bg-[#0B0E17] text-slate-100 shadow-2xl">
        {/* Drawer header */}
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <div className="flex items-center gap-2.5">
            {adminToken ? (
              <ShieldCheck className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            ) : (
              <Lock className="h-4 w-4 text-slate-400" aria-hidden="true" />
            )}
            <h2 className="font-['Sora'] text-base font-semibold text-slate-100">
              Admin Controls
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close admin drawer"
            className="rounded-md p-1.5 text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer tabs */}
        <div
          role="tablist"
          aria-label="Admin sections"
          className="flex items-center gap-1 border-b border-slate-800 px-5 pt-2"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'overview'}
            onClick={() => setActiveTab('overview')}
            className={`border-b-2 px-3 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'overview'
                ? 'border-cyan-400 text-cyan-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Overview
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'ground-truth'}
            onClick={() => setActiveTab('ground-truth')}
            className={`border-b-2 px-3 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'ground-truth'
                ? 'border-cyan-400 text-cyan-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Ground truth
          </button>
        </div>

        {/* Drawer body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 space-y-5">
          {activeTab === 'overview' && (
            <div className="space-y-4">
              <div className="rounded-lg border border-slate-800 bg-[#0F141E] p-4 space-y-2">
                <div className="text-xs font-semibold text-slate-200">
                  Access boundary
                </div>
                <p className="text-xs leading-relaxed text-slate-400">
                  Ground-truth defect coordinates stay strictly on the server and are never sent to public viewers or browser storage. Session tokens remain in memory only and clear on reload or sign-out.
                </p>
              </div>
              <div className="rounded-lg border border-slate-800 bg-[#0F141E] p-4 space-y-2 font-mono text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Server passcode</span>
                  <span className="text-slate-200">
                    {session?.configured
                      ? 'Configured via env'
                      : session?.claimed
                        ? 'Claimed for session'
                        : 'Not set yet'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Admin status</span>
                  <span className={adminToken ? 'text-emerald-400' : 'text-slate-300'}>
                    {adminToken ? 'Signed in' : 'Signed out'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Scoring endpoint</span>
                  <span className="text-slate-200">GET /api/admin/score</span>
                </div>
              </div>
              {adminToken && (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="inline-flex items-center gap-2 rounded-md border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:bg-slate-800 cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Sign out</span>
                </button>
              )}
            </div>
          )}

          {activeTab === 'ground-truth' && (
            <>
              {!adminToken ? (
                <div className="rounded-lg border border-slate-800 bg-[#0F141E] p-5 space-y-4">
                  <div className="space-y-1">
                    <h3 className="font-['Sora'] text-sm font-semibold text-slate-100">
                      {needsSetup ? 'Set initial admin passcode' : 'Admin sign-in required'}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-400">
                      {needsSetup
                        ? 'ADMIN_PASSCODE is not configured in the server environment yet. Set a passcode now to unlock the Ground truth tab for this server run.'
                        : 'Enter the server-side admin passcode to call GET /api/admin/score and inspect missed or false findings.'}
                    </p>
                  </div>

                  <form
                    onSubmit={needsSetup ? handleSetupSubmit : handleLoginSubmit}
                    className="space-y-3"
                  >
                    <div className="space-y-1.5">
                      <label
                        htmlFor="admin-passcode-input"
                        className="block text-xs font-medium text-slate-300"
                      >
                        {needsSetup ? 'New passcode (min 6 characters)' : 'Passcode'}
                      </label>
                      <input
                        id="admin-passcode-input"
                        type="password"
                        autoComplete={needsSetup ? 'new-password' : 'current-password'}
                        value={passcodeInput}
                        onChange={(e) => setPasscodeInput(e.target.value)}
                        className="w-full rounded-md border border-slate-700 bg-[#07090E] px-3 py-2 font-mono text-sm text-slate-100 outline-none focus:border-cyan-400"
                      />
                    </div>

                    {needsSetup && (
                      <div className="space-y-1.5">
                        <label
                          htmlFor="admin-passcode-confirm"
                          className="block text-xs font-medium text-slate-300"
                        >
                          Confirm passcode
                        </label>
                        <input
                          id="admin-passcode-confirm"
                          type="password"
                          autoComplete="new-password"
                          value={confirmPasscode}
                          onChange={(e) => setConfirmPasscode(e.target.value)}
                          className="w-full rounded-md border border-slate-700 bg-[#07090E] px-3 py-2 font-mono text-sm text-slate-100 outline-none focus:border-cyan-400"
                        />
                      </div>
                    )}

                    {authError && (
                      <p role="alert" className="text-xs text-rose-300">
                        {authError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={authBusy}
                      className="inline-flex items-center justify-center rounded-md bg-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-cyan-400 disabled:opacity-60 cursor-pointer"
                    >
                      {authBusy
                        ? 'Checking...'
                        : needsSetup
                          ? 'Set passcode & unlock'
                          : 'Sign in'}
                    </button>
                  </form>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-xs text-slate-400">
                      Evaluated against server-only manifest (match threshold{' '}
                      <span className="font-mono text-slate-200">
                        {score ? `${score.match_threshold_m.toFixed(2)} m` : '0.25 m'}
                      </span>
                      )
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => void fetchScore(adminToken)}
                        disabled={scoreLoading}
                        className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800 cursor-pointer"
                      >
                        <RefreshCw
                          className={`h-3.5 w-3.5 ${scoreLoading ? 'animate-spin' : ''}`}
                          aria-hidden="true"
                        />
                        <span>Refresh</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="inline-flex items-center gap-1.5 rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800 cursor-pointer"
                      >
                        <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Sign out</span>
                      </button>
                    </div>
                  </div>

                  {scoreError && (
                    <div
                      role="alert"
                      className="rounded-md border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-200"
                    >
                      {scoreError}
                    </div>
                  )}

                  {scoreLoading && !score && (
                    <p className="text-xs text-slate-400">Loading score...</p>
                  )}

                  {score && (
                    <>
                      {/* Primary KPI strip */}
                      <div className="grid grid-cols-3 gap-3">
                        <div className="rounded-lg border border-slate-800 bg-[#0F141E] p-3.5">
                          <div className="text-[11px] font-medium text-slate-400">
                            Precision
                          </div>
                          <div
                            className="mt-1 font-mono text-2xl font-semibold text-cyan-300 tabular-nums"
                            data-testid="score-precision"
                          >
                            {formatPercent(score.precision)}
                          </div>
                          <div className="mt-0.5 font-mono text-[11px] text-slate-500 tabular-nums">
                            {score.matched_count}/{score.total_detected} detections
                          </div>
                        </div>

                        <div className="rounded-lg border border-slate-800 bg-[#0F141E] p-3.5">
                          <div className="text-[11px] font-medium text-slate-400">
                            Recall
                          </div>
                          <div
                            className="mt-1 font-mono text-2xl font-semibold text-emerald-300 tabular-nums"
                            data-testid="score-recall"
                          >
                            {formatPercent(score.recall)}
                          </div>
                          <div className="mt-0.5 font-mono text-[11px] text-slate-500 tabular-nums">
                            {score.matched_count}/{score.total_planted} planted
                          </div>
                        </div>

                        <div className="rounded-lg border border-slate-800 bg-[#0F141E] p-3.5">
                          <div className="text-[11px] font-medium text-slate-400">
                            Mean 3D error
                          </div>
                          <div
                            className="mt-1 font-mono text-2xl font-semibold text-slate-100 tabular-nums"
                            data-testid="score-mean-error"
                          >
                            {score.mean_error_m.toFixed(3)}
                            <span className="ml-1 text-xs font-normal text-slate-400">
                              m
                            </span>
                          </div>
                          <div className="mt-0.5 font-mono text-[11px] text-slate-500 tabular-nums">
                            {score.missed_count} missed · {score.false_positive_count} false
                          </div>
                        </div>
                      </div>

                      {/* Table header toggle */}
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-xs font-semibold text-slate-200">
                          {showAllRows
                            ? `All findings (${score.rows.length})`
                            : `Missed & false findings (${score.missed_count + score.false_positive_count})`}
                        </h3>
                        <button
                          type="button"
                          onClick={() => setShowAllRows((prev) => !prev)}
                          className="text-xs font-medium text-cyan-300 hover:text-cyan-200 cursor-pointer"
                        >
                          {showAllRows ? 'Show missed & false only' : 'Show all rows'}
                        </button>
                      </div>

                      {/* Ground-truth comparison table */}
                      <div className="overflow-x-auto rounded-lg border border-slate-800 bg-[#0F141E]">
                        <table className="w-full text-left text-xs">
                          <thead className="border-b border-slate-800 text-[11px] text-slate-400">
                            <tr>
                              <th className="px-3 py-2.5 font-medium">Status</th>
                              <th className="px-3 py-2.5 font-medium">ID / Panel</th>
                              <th className="px-3 py-2.5 font-medium">Kind</th>
                              <th className="px-3 py-2.5 font-medium">World XYZ</th>
                              <th className="px-3 py-2.5 font-medium text-right">Error</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-800/80 font-mono tabular-nums">
                            {visibleRows.length === 0 ? (
                              <tr>
                                <td
                                  colSpan={5}
                                  className="px-3 py-6 text-center font-sans text-xs text-slate-400"
                                >
                                  No missed or false findings.
                                </td>
                              </tr>
                            ) : (
                              visibleRows.map((row) => {
                                const badge = STATUS_BADGE[row.status];
                                const pos =
                                  row.true_position_world ?? row.detected_position_world;
                                return (
                                  <tr key={`${row.status}-${row.id}`}>
                                    <td className="px-3 py-2.5 whitespace-nowrap">
                                      <span
                                        className={`inline-block rounded border px-1.5 py-0.5 text-[10px] font-semibold ${badge.className}`}
                                      >
                                        {badge.label}
                                      </span>
                                    </td>
                                    <td className="px-3 py-2.5">
                                      <div className="text-slate-100">{row.id}</div>
                                      <div className="text-[10px] text-slate-500">
                                        {row.panel_id}
                                      </div>
                                    </td>
                                    <td className="px-3 py-2.5 text-slate-300">
                                      {row.kind}
                                    </td>
                                    <td className="px-3 py-2.5 text-[11px] text-slate-300 whitespace-nowrap">
                                      {pos ? formatCoord3(pos, 2) : '—'}
                                    </td>
                                    <td className="px-3 py-2.5 text-right text-slate-200 whitespace-nowrap">
                                      {row.error_m !== null
                                        ? `${row.error_m.toFixed(3)} m`
                                        : '—'}
                                    </td>
                                  </tr>
                                );
                              })
                            )}
                          </tbody>
                        </table>
                      </div>
                    </>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </aside>
    </div>
  );
}
