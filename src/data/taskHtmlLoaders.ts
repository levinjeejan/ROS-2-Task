import type { TaskId } from './taskTypes';

interface TaskHtmlModule {
  buildBodyHtml: (opts?: { interactiveReactCheckboxes?: boolean }) => string;
  buildStandaloneHtml: () => string;
}

const bodyHtmlCache = new Map<string, string>();
const moduleCache = new Map<TaskId, Promise<TaskHtmlModule>>();

async function loadTaskHtmlModule(taskId: TaskId): Promise<TaskHtmlModule> {
  const existing = moduleCache.get(taskId);
  if (existing) return existing;

  const promise = (async (): Promise<TaskHtmlModule> => {
    switch (taskId) {
      case 'obstacle-avoidance': {
        const m = await import('../utils/buildStandaloneHtml');
        return {
          buildBodyHtml: m.buildTaskSheetBodyHtml,
          buildStandaloneHtml: m.buildStandaloneHtmlDocument,
        };
      }
      case 'space-inspector-gazebo': {
        const m = await import('../utils/buildSpaceInspectorGazeboHtml');
        return {
          buildBodyHtml: m.buildSpaceInspectorGazeboBodyHtml,
          buildStandaloneHtml: m.buildSpaceInspectorGazeboStandaloneHtml,
        };
      }
      case 'humanoid-never-fall': {
        const m = await import('../utils/buildNeverFallHtml');
        return {
          buildBodyHtml: m.buildNeverFallBodyHtml,
          buildStandaloneHtml: m.buildNeverFallStandaloneHtml,
        };
      }
      case 'industrial-arm-wear-watcher': {
        const m = await import('../utils/buildWearWatcherHtml');
        return {
          buildBodyHtml: m.buildWearWatcherBodyHtml,
          buildStandaloneHtml: m.buildWearWatcherStandaloneHtml,
        };
      }
      case 'drone-gust-rider': {
        const m = await import('../utils/buildGustRiderHtml');
        return {
          buildBodyHtml: m.buildGustRiderBodyHtml,
          buildStandaloneHtml: m.buildGustRiderStandaloneHtml,
        };
      }
      case 'mobile-rover-isaac': {
        const m = await import('../utils/buildRoverIsaacHtml');
        return {
          buildBodyHtml: m.buildRoverIsaacBodyHtml,
          buildStandaloneHtml: m.buildRoverIsaacStandaloneHtml,
        };
      }
      case 'space-inspector': {
        const m = await import('../utils/buildSpaceInspectorHtml');
        return {
          buildBodyHtml: m.buildSpaceInspectorBodyHtml,
          buildStandaloneHtml: m.buildSpaceInspectorStandaloneHtml,
        };
      }
      case 'e-path-finder': {
        const m = await import('../utils/buildEPathFinderHtml');
        return {
          buildBodyHtml: m.buildEPathFinderBodyHtml,
          buildStandaloneHtml: m.buildEPathFinderStandaloneHtml,
        };
      }
      case 'drone-qr-code': {
        const m = await import('../utils/buildDroneQrHtml');
        return {
          buildBodyHtml: m.buildDroneQrBodyHtml,
          buildStandaloneHtml: m.buildDroneQrStandaloneHtml,
        };
      }
    }
  })();

  moduleCache.set(taskId, promise);
  promise.catch(() => {
    moduleCache.delete(taskId);
  });
  return promise;
}

export async function loadTaskBodyHtml(
  taskId: TaskId,
  opts?: { interactiveReactCheckboxes?: boolean }
): Promise<string> {
  const interactive = opts?.interactiveReactCheckboxes ?? true;
  const cacheKey = `${taskId}:${interactive ? '1' : '0'}`;
  const cached = bodyHtmlCache.get(cacheKey);
  if (cached !== undefined) return cached;

  const mod = await loadTaskHtmlModule(taskId);
  const html = mod.buildBodyHtml({ interactiveReactCheckboxes: interactive });
  bodyHtmlCache.set(cacheKey, html);
  return html;
}

export function getCachedTaskBodyHtml(
  taskId: TaskId,
  opts?: { interactiveReactCheckboxes?: boolean }
): string | null {
  const interactive = opts?.interactiveReactCheckboxes ?? true;
  return bodyHtmlCache.get(`${taskId}:${interactive ? '1' : '0'}`) ?? null;
}

export async function loadTaskStandaloneHtml(taskId: TaskId): Promise<string> {
  const mod = await loadTaskHtmlModule(taskId);
  return mod.buildStandaloneHtml();
}
