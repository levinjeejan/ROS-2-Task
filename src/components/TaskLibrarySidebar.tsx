import { ChevronDown, ChevronUp, FileCode2, FolderClock } from 'lucide-react';
import { useMemo, useState } from 'react';
import { TASK_TOPIC_GROUPS, groupTasksByTopic } from '../data/taskRegistry';
import type { TaskDefinition, TaskId, TaskTopicId } from '../data/taskTypes';

type TopicFilter = 'all' | TaskTopicId;

interface TaskLibrarySidebarProps {
  tasks: TaskDefinition[];
  activeTaskId: TaskId;
  checkedByTask: Record<TaskId, Record<string, boolean>>;
  onSelectTask: (taskId: TaskId) => void;
  onDownloadTaskHtml: (task: TaskDefinition) => void;
}

export function TaskLibrarySidebar({
  tasks,
  activeTaskId,
  checkedByTask,
  onSelectTask,
  onDownloadTaskHtml,
}: TaskLibrarySidebarProps) {
  const [expanded, setExpanded] = useState(true);
  const [topicFilter, setTopicFilter] = useState<TopicFilter>('all');

  const groupedBuckets = useMemo(
    () => groupTasksByTopic(tasks, topicFilter),
    [tasks, topicFilter]
  );

  const tabs: Array<{ id: TopicFilter; label: string }> = [
    { id: 'all', label: 'All' },
    ...TASK_TOPIC_GROUPS.map((g) => ({ id: g.id as TopicFilter, label: g.tabLabel })),
  ];

  return (
    <section
      aria-label="All student task sheets"
      data-testid="previous-tasks-sidebar"
      className="flex flex-col rounded-[12px] border border-[#C8CACD] bg-[#EAEBEC] p-3.5 shadow-[0_12px_32px_rgba(38,38,38,0.06)]"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] bg-[#262626] text-[#F2541B]">
            <FolderClock className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <h2 className="truncate font-['Sora'] text-[13.5px] font-bold tracking-tight text-[#262626]">
              All Task Sheets
            </h2>
            <p className="font-['JetBrains_Mono'] text-[10.5px] text-[#5A5D62]">
              {tasks.length} tasks · {TASK_TOPIC_GROUPS.length} topics
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#C8CACD] bg-[#E4E5E7] text-[#262626] transition-colors hover:bg-[#D8DADF] cursor-pointer"
          aria-expanded={expanded}
          aria-label={expanded ? 'Collapse task list' : 'Expand task list'}
          title={expanded ? 'Hide previous tasks' : 'Show previous tasks'}
        >
          {expanded ? (
            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
          )}
        </button>
      </div>

      {expanded && (
        <>
          {/* ROS Class style segmented topic tabs */}
          <div
            role="tablist"
            aria-label="Filter tasks by course topic"
            className="mt-2.5 grid grid-cols-4 gap-0.5 rounded-[9px] border border-[#C8CACD] bg-[#E4E5E7] p-0.5"
          >
            {tabs.map((tab) => {
              const isSelected = topicFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  data-testid={`topic-tab-${tab.id}`}
                  onClick={() => setTopicFilter(tab.id)}
                  className={`rounded-[7px] px-1 py-1.5 font-['Sora'] text-[10.5px] font-semibold transition-colors cursor-pointer ${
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

          <div className="my-2.5 h-[2px] w-full rounded-full bg-[#F2541B]" aria-hidden="true" />

          <nav aria-label="Switch task sheet" className="flex flex-col gap-3">
            {groupedBuckets.map(({ group, tasks: groupTasks }) => (
              <div key={group.id} data-testid={`topic-group-${group.id}`}>
                {/* Group Heading Row (mirrors levinjeejan-rosclass Paper heading) */}
                <div className="mb-1.5 flex items-baseline justify-between gap-2 px-0.5">
                  <span className="truncate font-['Sora'] text-[11px] font-bold tracking-normal text-[#262626]">
                    {group.title}
                  </span>
                  <span className="shrink-0 font-['JetBrains_Mono'] text-[10px] font-semibold text-[#5A5D62] tabular-nums">
                    {groupTasks.length}/{groupTasks.length}
                  </span>
                </div>

                <div className="flex flex-col gap-1.5">
                  {groupTasks.map((task) => {
                    const isCurrent = task.id === activeTaskId;
                    const taskChecks = checkedByTask[task.id] ?? {};
                    const doneCount = task.checklistItems.filter((item) =>
                      Boolean(taskChecks[item.id])
                    ).length;

                    return (
                      <div
                        key={task.id}
                        className={`group flex items-stretch gap-1 rounded-[8px] border transition-colors ${
                          isCurrent
                            ? 'border-[#262626] bg-[#262626] text-[#EAEBEC] shadow-sm'
                            : 'border-transparent bg-[#E4E5E7] text-[#262626] hover:border-[#C8CACD] hover:bg-[#DFE1E4]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => onSelectTask(task.id)}
                          data-testid={`sidebar-task-${task.id}`}
                          aria-current={isCurrent ? 'page' : undefined}
                          className="flex min-w-0 flex-1 items-start gap-2 px-2.5 py-1.5 text-left cursor-pointer"
                        >
                          <span
                            className={`mt-0.5 shrink-0 font-['JetBrains_Mono'] text-[10.5px] font-bold tabular-nums ${
                              isCurrent ? 'text-[#F2541B]' : 'text-[#C93B08]'
                            }`}
                          >
                            {task.orderNumber}
                          </span>

                          <span className="min-w-0 flex-1">
                            <span
                              className={`block truncate font-['Sora'] text-[11.5px] font-semibold leading-tight ${
                                isCurrent ? 'text-[#EAEBEC]' : 'text-[#262626]'
                              }`}
                            >
                              {task.shortTitle}
                            </span>
                            <span
                              className={`mt-0.5 block truncate font-['JetBrains_Mono'] text-[9.5px] ${
                                isCurrent ? 'text-[#9EA3A8]' : 'text-[#5A5D62]'
                              }`}
                            >
                              {task.courseModuleRef} · {doneCount}/{task.checklistItems.length}
                            </span>
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onDownloadTaskHtml(task)}
                          title={`Download ${task.shortTitle} as standalone HTML`}
                          aria-label={`Download ${task.shortTitle} HTML`}
                          className={`my-1 mr-1 flex w-6 shrink-0 items-center justify-center rounded-[6px] transition-colors cursor-pointer ${
                            isCurrent
                              ? 'text-[#9EA3A8] hover:bg-[#3A3D42] hover:text-[#EAEBEC]'
                              : 'text-[#5A5D62] hover:bg-[#C8CACD]/60 hover:text-[#262626]'
                          }`}
                        >
                          <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>

          {/* Reference Link to ROS Class Curriculum */}
          <a
            href="https://levinjeejan-rosclass.ai.studio"
            target="_blank"
            rel="noreferrer"
            className="mt-3 flex items-center justify-between gap-2 rounded-[7px] border border-[#C8CACD] bg-[#E4E5E7] px-2.5 py-1.5 font-['JetBrains_Mono'] text-[9.5px] font-medium text-[#5A5D62] transition-colors hover:border-[#F2541B] hover:text-[#262626]"
          >
            <span className="truncate">Grouped by ROS Class topics</span>
            <span className="shrink-0 font-semibold text-[#C93B08]">Notes ↗</span>
          </a>
        </>
      )}
    </section>
  );
}
