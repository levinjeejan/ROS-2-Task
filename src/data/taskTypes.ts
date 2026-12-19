export type PropertyMetadataItem =
  | { key: string; value: string; type: 'text' | 'priority' }
  | { key: string; value: string[]; type: 'tags' };

export interface TaskSectionMeta {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  navLabel?: string;
}

export interface ChecklistItem {
  id: string;
  label: string;
  partRef: string;
}

export interface TroubleshootingRow {
  symptom: string;
  cause: string;
  fix: string;
}

export interface RubricRow {
  criterion: string;
  details: string;
  points: number;
}

export interface ResourceLink {
  title: string;
  description: string;
  url: string;
}

export type TaskId =
  | 'space-inspector-gazebo'
  | 'humanoid-never-fall'
  | 'industrial-arm-wear-watcher'
  | 'drone-gust-rider'
  | 'mobile-rover-isaac'
  | 'space-inspector'
  | 'e-path-finder'
  | 'obstacle-avoidance'
  | 'drone-qr-code';

export type TaskTopicId =
  | 'paper-1-python'
  | 'paper-2-ros2'
  | 'advanced-isaac-series';

export interface TaskTopicGroup {
  id: TaskTopicId;
  tabLabel: string;
  title: string;
  subtitle: string;
  moduleRef: string;
}

export interface TaskDefinition {
  id: TaskId;
  orderNumber: string;
  topicId: TaskTopicId;
  courseModuleRef: string;
  title: string;
  shortTitle: string;
  categoryLabel: string;
  summary: string;
  tags: string[];
  pdfHeaderTitle: string;
  pdfHeaderMeta: string;
  footerLabel: string;
  pdfFilename: string;
  htmlFilename: string;
  storageKey: string;
  sections: TaskSectionMeta[];
  checklistItems: ChecklistItem[];
  buildBodyHtml: (opts?: { interactiveReactCheckboxes?: boolean }) => string;
  buildStandaloneHtml: () => string;
}

export type TaskMeta = Omit<TaskDefinition, 'buildBodyHtml' | 'buildStandaloneHtml'>;

