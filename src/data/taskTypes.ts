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
  | 'industrial-arm-wear-watcher'
  | 'drone-gust-rider'
  | 'mobile-rover-isaac'
  | 'space-inspector'
  | 'e-path-finder'
  | 'obstacle-avoidance'
  | 'drone-qr-code';

export interface TaskDefinition {
  id: TaskId;
  orderNumber: string;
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
