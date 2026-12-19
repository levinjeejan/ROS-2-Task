import type { CameraFeedKey } from '../data/dashboardTypes';
import type { TaskId } from '../data/taskTypes';

export type AppViewMode = 'sheets' | 'dashboard';

export interface SavedAppState {
  viewMode: AppViewMode;
  activeTaskId: TaskId;
  activeSectionId: string | null;
  scrollY: number;
  sidebarOpen: boolean;
}

export interface DashboardUiPrefs {
  activeFeed: CameraFeedKey;
  physicsExpanded: boolean;
}

export const APP_STATE_STORAGE_KEY = 'ros_class_active_page_v1';
export const DASHBOARD_PREFS_STORAGE_KEY = 'space_inspector_dash_prefs_v1';

const VALID_FEEDS: ReadonlySet<string> = new Set<CameraFeedKey>(['rgb', 'thermal', 'depth']);

function isValidFeed(value: unknown): value is CameraFeedKey {
  return typeof value === 'string' && VALID_FEEDS.has(value);
}

function isFiniteNonNegative(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value) && value >= 0;
}

function parseSavedAppState(
  raw: string | null,
  validTaskIds: ReadonlySet<string>
): Partial<SavedAppState> | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    const out: Partial<SavedAppState> = {};
    if (parsed.viewMode === 'sheets' || parsed.viewMode === 'dashboard') {
      out.viewMode = parsed.viewMode;
    }
    if (typeof parsed.activeTaskId === 'string' && validTaskIds.has(parsed.activeTaskId)) {
      out.activeTaskId = parsed.activeTaskId as TaskId;
    }
    if (typeof parsed.activeSectionId === 'string' && parsed.activeSectionId.length > 0) {
      out.activeSectionId = parsed.activeSectionId;
    }
    if (isFiniteNonNegative(parsed.scrollY)) {
      out.scrollY = Math.round(parsed.scrollY);
    }
    if (typeof parsed.sidebarOpen === 'boolean') {
      out.sidebarOpen = parsed.sidebarOpen;
    }
    return out;
  } catch {
    return null;
  }
}

export interface ResolveInitialStateInput {
  search: string;
  hash: string;
  savedRaw: string | null;
  validTaskIds: readonly TaskId[];
  defaultTaskId: TaskId;
}

/**
 * Resolves which page, task, section, and scroll position to open on load.
 * Explicit URL query params (?view=, ?task=) and #hash always override saved localStorage.
 * Brand-new visitors with neither land on the default beginner task.
 */
export function resolveInitialAppState({
  search,
  hash,
  savedRaw,
  validTaskIds,
  defaultTaskId,
}: ResolveInitialStateInput): SavedAppState {
  const idSet = new Set<string>(validTaskIds);
  const saved = parseSavedAppState(savedRaw, idSet);
  const params = new URLSearchParams(search);

  const viewParam = params.get('view');
  const taskParam = params.get('task');
  const hashSection = hash.startsWith('#') ? hash.slice(1).trim() : hash.trim();

  let viewMode: AppViewMode = saved?.viewMode ?? 'sheets';
  if (viewParam === 'dashboard') {
    viewMode = 'dashboard';
  } else if (viewParam === 'sheets') {
    viewMode = 'sheets';
  }

  let activeTaskId: TaskId = saved?.activeTaskId ?? defaultTaskId;
  let taskOverriddenByUrl = false;
  if (taskParam && idSet.has(taskParam)) {
    activeTaskId = taskParam as TaskId;
    taskOverriddenByUrl = true;
    // If a URL explicitly asks for a task without ?view=dashboard, open the sheet view.
    if (viewParam !== 'dashboard') {
      viewMode = 'sheets';
    }
  }

  const sameTaskAsSaved = saved?.activeTaskId === activeTaskId;
  const activeSectionId =
    hashSection.length > 0
      ? hashSection
      : taskOverriddenByUrl && !sameTaskAsSaved
        ? null
        : (saved?.activeSectionId ?? null);

  const scrollY =
    hashSection.length > 0 || (taskOverriddenByUrl && !sameTaskAsSaved)
      ? 0
      : sameTaskAsSaved && isFiniteNonNegative(saved?.scrollY)
        ? saved.scrollY
        : 0;

  return {
    viewMode,
    activeTaskId,
    activeSectionId,
    scrollY,
    sidebarOpen: saved?.sidebarOpen ?? true,
  };
}

export function readSavedAppStateRaw(): string | null {
  try {
    return window.localStorage.getItem(APP_STATE_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function saveAppState(state: SavedAppState): void {
  try {
    window.localStorage.setItem(
      APP_STATE_STORAGE_KEY,
      JSON.stringify({
        viewMode: state.viewMode,
        activeTaskId: state.activeTaskId,
        activeSectionId: state.activeSectionId,
        scrollY: Math.max(0, Math.round(state.scrollY)),
        sidebarOpen: Boolean(state.sidebarOpen),
      })
    );
  } catch {
    // ignore quota / restricted storage errors
  }
}

export function loadDashboardPrefs(): DashboardUiPrefs {
  try {
    const raw = window.localStorage.getItem(DASHBOARD_PREFS_STORAGE_KEY);
    if (!raw) return { activeFeed: 'rgb', physicsExpanded: true };
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    return {
      activeFeed: isValidFeed(parsed.activeFeed) ? parsed.activeFeed : 'rgb',
      physicsExpanded:
        typeof parsed.physicsExpanded === 'boolean' ? parsed.physicsExpanded : true,
    };
  } catch {
    return { activeFeed: 'rgb', physicsExpanded: true };
  }
}

export function saveDashboardPrefs(prefs: Partial<DashboardUiPrefs>): void {
  try {
    const current = loadDashboardPrefs();
    const next: DashboardUiPrefs = {
      activeFeed: isValidFeed(prefs.activeFeed) ? prefs.activeFeed : current.activeFeed,
      physicsExpanded:
        typeof prefs.physicsExpanded === 'boolean'
          ? prefs.physicsExpanded
          : current.physicsExpanded,
    };
    window.localStorage.setItem(DASHBOARD_PREFS_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // ignore quota / restricted storage errors
  }
}
