import {
  DEFAULT_TASK_ID,
  TASK_CATALOG,
  TASK_TOPIC_GROUPS,
  groupTasksByTopic,
  type GroupedTasksBucket,
} from './taskCatalog';
import type { TaskDefinition, TaskId } from './taskTypes';
import { buildDroneQrBodyHtml, buildDroneQrStandaloneHtml } from '../utils/buildDroneQrHtml';
import {
  buildEPathFinderBodyHtml,
  buildEPathFinderStandaloneHtml,
} from '../utils/buildEPathFinderHtml';
import {
  buildGustRiderBodyHtml,
  buildGustRiderStandaloneHtml,
} from '../utils/buildGustRiderHtml';
import {
  buildNeverFallBodyHtml,
  buildNeverFallStandaloneHtml,
} from '../utils/buildNeverFallHtml';
import {
  buildRoverIsaacBodyHtml,
  buildRoverIsaacStandaloneHtml,
} from '../utils/buildRoverIsaacHtml';
import {
  buildSpaceInspectorBodyHtml,
  buildSpaceInspectorStandaloneHtml,
} from '../utils/buildSpaceInspectorHtml';
import {
  buildSpaceInspectorGazeboBodyHtml,
  buildSpaceInspectorGazeboStandaloneHtml,
} from '../utils/buildSpaceInspectorGazeboHtml';
import {
  buildStandaloneHtmlDocument as buildObstacleAvoidanceStandaloneHtml,
  buildTaskSheetBodyHtml as buildObstacleAvoidanceBodyHtml,
} from '../utils/buildStandaloneHtml';
import {
  buildWearWatcherBodyHtml,
  buildWearWatcherStandaloneHtml,
} from '../utils/buildWearWatcherHtml';

const SYNC_BUILDERS: Record<
  TaskId,
  Pick<TaskDefinition, 'buildBodyHtml' | 'buildStandaloneHtml'>
> = {
  'space-inspector-gazebo': {
    buildBodyHtml: buildSpaceInspectorGazeboBodyHtml,
    buildStandaloneHtml: buildSpaceInspectorGazeboStandaloneHtml,
  },
  'humanoid-never-fall': {
    buildBodyHtml: buildNeverFallBodyHtml,
    buildStandaloneHtml: buildNeverFallStandaloneHtml,
  },
  'industrial-arm-wear-watcher': {
    buildBodyHtml: buildWearWatcherBodyHtml,
    buildStandaloneHtml: buildWearWatcherStandaloneHtml,
  },
  'drone-gust-rider': {
    buildBodyHtml: buildGustRiderBodyHtml,
    buildStandaloneHtml: buildGustRiderStandaloneHtml,
  },
  'mobile-rover-isaac': {
    buildBodyHtml: buildRoverIsaacBodyHtml,
    buildStandaloneHtml: buildRoverIsaacStandaloneHtml,
  },
  'space-inspector': {
    buildBodyHtml: buildSpaceInspectorBodyHtml,
    buildStandaloneHtml: buildSpaceInspectorStandaloneHtml,
  },
  'e-path-finder': {
    buildBodyHtml: buildEPathFinderBodyHtml,
    buildStandaloneHtml: buildEPathFinderStandaloneHtml,
  },
  'obstacle-avoidance': {
    buildBodyHtml: buildObstacleAvoidanceBodyHtml,
    buildStandaloneHtml: buildObstacleAvoidanceStandaloneHtml,
  },
  'drone-qr-code': {
    buildBodyHtml: buildDroneQrBodyHtml,
    buildStandaloneHtml: buildDroneQrStandaloneHtml,
  },
};

export { DEFAULT_TASK_ID, TASK_TOPIC_GROUPS, groupTasksByTopic };
export type { GroupedTasksBucket };

export const TASKS_REGISTRY: TaskDefinition[] = TASK_CATALOG.map((meta) => ({
  ...meta,
  ...SYNC_BUILDERS[meta.id],
}));

export function getTaskById(id: TaskId): TaskDefinition {
  return (
    TASKS_REGISTRY.find((t) => t.id === id) ??
    TASKS_REGISTRY.find((t) => t.id === DEFAULT_TASK_ID) ??
    TASKS_REGISTRY[0]
  );
}
