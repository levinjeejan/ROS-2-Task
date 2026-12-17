import { Check, PanelLeftClose, RotateCcw, X } from 'lucide-react';
import { useState } from 'react';
import type { ChecklistItem, TaskSectionMeta } from '../data/taskTypes';

interface TaskNavigatorProps {
  sections: TaskSectionMeta[];
  checklistItems: ChecklistItem[];
  activeSectionId: string;
  checkedMap: Record<string, boolean>;
  completedCount: number;
  onSelectSection: (sectionId: string) => void;
  onToggleCheck: (itemId: string) => void;
  onResetChecklist: () => void;
  onClose?: () => void;
  isMobileDrawer?: boolean;
}

export function TaskNavigator({
  sections,
  checklistItems,
  activeSectionId,
  checkedMap,
  completedCount,
  onSelectSection,
  onToggleCheck,
  onResetChecklist,
  onClose,
  isMobileDrawer = false,
}: TaskNavigatorProps) {
  const [activeTab, setActiveTab] = useState<'sections' | 'checklist'>('sections');

  const activeIndex = Math.max(
    0,
    sections.findIndex((s) => s.id === activeSectionId)
  );
  const sectionProgressPct = Math.round(((activeIndex + 1) / Math.max(1, sections.length)) * 100);
  const checklistProgressPct = Math.round((completedCount / Math.max(1, checklistItems.length)) * 100);

  return (
    <div className="flex flex-col rounded-[12px] border border-[#C8CACD] bg-[#EAEBEC] p-4 shadow-[0_12px_32px_rgba(38,38,38,0.06)]">
      {/* Header */}
      <div className="mb-3 flex items-start justify-between gap-2">
        <div>
          <h2 className="font-['Sora'] text-[14px] font-bold tracking-tight text-[#262626]">
            Task Navigator
          </h2>
          <p className="mt-0.5 font-['JetBrains_Mono'] text-[11px] text-[#5A5D62]">
            {sections.length} sections · {completedCount}/{checklistItems.length} checks
          </p>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="flex h-7 w-7 items-center justify-center rounded-md border border-[#C8CACD] bg-[#E4E5E7] text-[#262626] transition-colors hover:bg-[#D8DADF] cursor-pointer"
            aria-label={isMobileDrawer ? 'Close navigation drawer' : 'Collapse sidebar'}
            title={isMobileDrawer ? 'Close drawer' : 'Hide sidebar'}
          >
            {isMobileDrawer ? (
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <PanelLeftClose className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      {/* Mode Switcher */}
      <div
        className="mb-3 grid grid-cols-2 gap-1 rounded-[10px] border border-[#C8CACD] bg-[#E4E5E7] p-1"
        role="tablist"
        aria-label="Navigator view"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'sections'}
          onClick={() => setActiveTab('sections')}
          className={`rounded-[7px] px-2 py-1.5 font-['Sora'] text-[11.5px] font-semibold transition-all cursor-pointer ${
            activeTab === 'sections'
              ? 'bg-[#262626] text-[#EAEBEC] shadow-sm'
              : 'text-[#5A5D62] hover:text-[#262626]'
          }`}
        >
          Sections
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'checklist'}
          onClick={() => setActiveTab('checklist')}
          className={`rounded-[7px] px-2 py-1.5 font-['Sora'] text-[11.5px] font-semibold transition-all cursor-pointer ${
            activeTab === 'checklist'
              ? 'bg-[#262626] text-[#EAEBEC] shadow-sm'
              : 'text-[#5A5D62] hover:text-[#262626]'
          }`}
        >
          Checklist ({completedCount}/{checklistItems.length})
        </button>
      </div>

      {/* Progress Row */}
      <div className="mb-3">
        <div className="mb-1.5 flex items-center justify-between text-[11.5px]">
          <span className="font-medium text-[#262626]">
            {activeTab === 'sections'
              ? `Task Guide (${sections.length} Sections)`
              : `Finish Checklist (${checklistItems.length} Items)`}
          </span>
          <span className="font-['JetBrains_Mono'] text-[11px] font-semibold text-[#5A5D62] tabular-nums">
            {activeTab === 'sections'
              ? `${activeIndex + 1}/${sections.length}`
              : `${completedCount}/${checklistItems.length}`}
          </span>
        </div>
        <div className="h-[5px] w-full overflow-hidden rounded-full bg-[#C8CACD]">
          <div
            className="h-full rounded-full bg-[#F2541B] transition-all duration-300"
            style={{
              width: `${activeTab === 'sections' ? sectionProgressPct : checklistProgressPct}%`,
            }}
          />
        </div>
      </div>

      {/* List */}
      {activeTab === 'sections' ? (
        <nav aria-label="Task sections" className="flex flex-col gap-1">
          {sections.map((section) => {
            const isActive = section.id === activeSectionId;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => onSelectSection(section.id)}
                className={`group flex w-full items-start gap-2.5 rounded-[8px] px-2.5 py-2 text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#262626] text-[#EAEBEC] shadow-sm'
                    : 'text-[#262626] hover:bg-[#E4E5E7]'
                }`}
              >
                <span
                  className={`mt-0.5 shrink-0 font-['JetBrains_Mono'] text-[11px] font-bold tabular-nums ${
                    isActive ? 'text-[#F2541B]' : 'text-[#F2541B]'
                  }`}
                >
                  {section.number}
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={`block truncate text-[12px] font-semibold leading-tight ${
                      isActive ? 'text-[#EAEBEC]' : 'text-[#262626]'
                    }`}
                  >
                    {section.title}
                  </span>
                  <span
                    className={`mt-0.5 block truncate font-['JetBrains_Mono'] text-[10px] ${
                      isActive ? 'text-[#9EA3A8]' : 'text-[#5A5D62]'
                    }`}
                  >
                    {section.subtitle}
                  </span>
                </span>
              </button>
            );
          })}
        </nav>
      ) : (
        <div className="flex flex-col gap-1.5" data-testid="sidebar-checklist">
          {checklistItems.map((item, idx) => {
            const checked = Boolean(checkedMap[item.id]);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onToggleCheck(item.id)}
                className={`flex w-full items-start gap-2.5 rounded-[8px] border px-2.5 py-2 text-left transition-colors cursor-pointer ${
                  checked
                    ? 'border-[#BFCF94] bg-[#EDF3E1]'
                    : 'border-[#C8CACD] bg-[#E4E5E7] hover:bg-[#DFE1E4]'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border transition-colors ${
                    checked
                      ? 'border-[#C93B08] bg-[#F2541B] text-white'
                      : 'border-[#9EA3A8] bg-[#EAEBEC]'
                  }`}
                  aria-hidden="true"
                >
                  {checked && <Check className="h-2.5 w-2.5 stroke-[3]" />}
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={`block text-[11.5px] leading-snug ${
                      checked ? 'text-[#5A5D62] line-through' : 'text-[#262626]'
                    }`}
                  >
                    {item.label}
                  </span>
                  <span className="mt-0.5 inline-block font-['JetBrains_Mono'] text-[10px] text-[#5A5D62]">
                    {String(idx + 1).padStart(2, '0')} · {item.partRef}
                  </span>
                </span>
              </button>
            );
          })}

          {completedCount > 0 && (
            <button
              type="button"
              onClick={onResetChecklist}
              className="mt-1 inline-flex items-center justify-center gap-1.5 rounded-[8px] border border-[#C8CACD] bg-[#E4E5E7] px-2.5 py-1.5 text-[11.5px] font-semibold text-[#262626] transition-colors hover:bg-[#D8DADF] cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Reset Checklist</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
