import { ArrowRight, CheckCircle2, FileCode2, FolderClock, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { TASK_TOPIC_GROUPS, groupTasksByTopic } from '../data/taskRegistry';
import type { TaskDefinition, TaskId, TaskTopicId } from '../data/taskTypes';

type TopicFilter = 'all' | TaskTopicId;

interface PreviousTasksModalProps {
  isOpen: boolean;
  tasks: TaskDefinition[];
  activeTaskId: TaskId;
  onSelectTask: (taskId: TaskId) => void;
  onDownloadTaskHtml: (task: TaskDefinition) => void;
  onClose: () => void;
}

export function PreviousTasksModal({
  isOpen,
  tasks,
  activeTaskId,
  onSelectTask,
  onDownloadTaskHtml,
  onClose,
}: PreviousTasksModalProps) {
  const [topicFilter, setTopicFilter] = useState<TopicFilter>('all');

  const groupedBuckets = useMemo(
    () => groupTasksByTopic(tasks, topicFilter),
    [tasks, topicFilter]
  );

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const tabs: Array<{ id: TopicFilter; label: string }> = [
    { id: 'all', label: `All (${tasks.length})` },
    ...TASK_TOPIC_GROUPS.map((g) => ({
      id: g.id as TopicFilter,
      label: `${g.tabLabel} (${tasks.filter((t) => t.topicId === g.id).length})`,
    })),
  ];

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="previous-tasks-heading"
    >
      <div
        className="fixed inset-0 bg-[#262626]/45 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-[12px] border border-[#C8CACD] bg-[#EAEBEC] shadow-2xl">
        {/* Header */}
        <div className="border-b border-[#C8CACD] bg-[#E4E5E7] px-5 py-3.5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-[8px] bg-[#262626] text-[#F2541B]">
                <FolderClock className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <h2
                  id="previous-tasks-heading"
                  className="font-['Sora'] text-[15px] font-bold text-[#262626]"
                >
                  All Student Task Sheets ({tasks.length})
                </h2>
                <p className="font-['JetBrains_Mono'] text-[11px] text-[#5A5D62]">
                  Grouped by ROS Class topic · {TASK_TOPIC_GROUPS.length} tracks
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 items-center justify-center rounded-[8px] border border-[#C8CACD] bg-[#EAEBEC] text-[#262626] transition-colors hover:bg-[#D8DADF] cursor-pointer"
              aria-label="Close previous tasks dialog"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div
            role="tablist"
            aria-label="Filter modal tasks by topic"
            className="mt-3 grid grid-cols-4 gap-1 rounded-[9px] border border-[#C8CACD] bg-[#EAEBEC] p-0.5"
          >
            {tabs.map((tab) => {
              const isSelected = topicFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setTopicFilter(tab.id)}
                  className={`rounded-[7px] px-2 py-1.5 font-['Sora'] text-[11px] font-semibold transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-[#262626] text-[#EAEBEC] shadow-sm'
                      : 'text-[#5A5D62] hover:bg-[#D8DADF]/70 hover:text-[#262626]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grouped Task List */}
        <div className="max-h-[66vh] space-y-5 overflow-y-auto p-5">
          {groupedBuckets.map(({ group, tasks: groupTasks }) => (
            <div key={group.id}>
              <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-[#F2541B] pb-1.5">
                <div>
                  <h3 className="font-['Sora'] text-[13px] font-bold text-[#262626]">
                    {group.title}
                  </h3>
                  <p className="font-['JetBrains_Mono'] text-[10.5px] text-[#5A5D62]">
                    {group.moduleRef} · {group.subtitle}
                  </p>
                </div>
                <span className="font-['JetBrains_Mono'] text-[10.5px] font-semibold text-[#C93B08]">
                  {groupTasks.length} {groupTasks.length === 1 ? 'task' : 'tasks'}
                </span>
              </div>

              <div className="space-y-2.5">
                {groupTasks.map((task) => {
                  const isCurrent = task.id === activeTaskId;
                  return (
                    <div
                      key={task.id}
                      className={`rounded-[10px] border p-3.5 transition-colors ${
                        isCurrent
                          ? 'border-[#F2541B] bg-[#F6ECE8]'
                          : 'border-[#C8CACD] bg-[#F4F5F6] hover:border-[#9EA3A8]'
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2 font-['JetBrains_Mono'] text-[10.5px] text-[#5A5D62]">
                            <span className="rounded bg-[#262626] px-1.5 py-0.5 font-bold text-[#EAEBEC]">
                              #{task.orderNumber}
                            </span>
                            <span className="font-semibold text-[#C93B08]">
                              {task.courseModuleRef}
                            </span>
                            <span className="hidden text-[#9EA3A8] sm:inline" aria-hidden="true">·</span>
                            <span className="w-full sm:w-auto">{task.categoryLabel}</span>
                          </div>
                          <h4 className="mt-1.5 font-['Sora'] text-[13.5px] font-bold text-[#262626]">
                            {task.title}
                          </h4>
                        </div>

                        {isCurrent && (
                          <span className="inline-flex items-center gap-1 rounded-[6px] bg-[#262626] px-2 py-1 font-['JetBrains_Mono'] text-[10.5px] font-semibold text-[#A4C639]">
                            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                            Active
                          </span>
                        )}
                      </div>

                      <p className="mt-1.5 text-[12px] leading-relaxed text-[#4A4D52]">
                        {task.summary}
                      </p>

                      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3">
                        <span className="font-['JetBrains_Mono'] text-[10px] text-[#5A5D62]">
                          {task.tags.join(' · ')}
                        </span>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onDownloadTaskHtml(task)}
                            className="inline-flex items-center gap-1.5 rounded-[8px] border border-[#C8CACD] bg-[#E4E5E7] px-2.5 py-1.5 font-['Sora'] text-[11.5px] font-semibold text-[#262626] transition-colors hover:bg-[#D8DADF] cursor-pointer"
                          >
                            <FileCode2 className="h-3.5 w-3.5 text-[#5A5D62]" aria-hidden="true" />
                            <span>HTML</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              onSelectTask(task.id);
                              onClose();
                            }}
                            className={`inline-flex items-center gap-1.5 rounded-[8px] px-3 py-1.5 font-['Sora'] text-[11.5px] font-semibold transition-colors cursor-pointer ${
                              isCurrent
                                ? 'bg-[#262626] text-[#EAEBEC] hover:bg-[#3A3D42]'
                                : 'bg-[#F2541B] text-[#EAEBEC] hover:bg-[#FF5500]'
                            }`}
                          >
                            <span>{isCurrent ? 'Stay on Task' : 'Open Task'}</span>
                            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
