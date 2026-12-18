import {
  Activity,
  ChevronLeft,
  ChevronRight,
  Download,
  FileCode2,
  FolderClock,
  Loader2,
  Maximize2,
  Minimize2,
  PanelLeftOpen,
  Printer,
  X,
} from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PreviousTasksModal } from './components/PreviousTasksModal';
import { TaskLibrarySidebar } from './components/TaskLibrarySidebar';
import { TaskNavigator } from './components/TaskNavigator';
import { SpaceInspectorDashboard } from './components/dashboard/SpaceInspectorDashboard';
import { DEFAULT_TASK_ID, TASKS_REGISTRY, getTaskById } from './data/taskRegistry';
import type { TaskDefinition, TaskId } from './data/taskTypes';
import { exportTaskSheetToPdf } from './utils/exportPdf';
import { buildTaskSheetCss } from './utils/sheetCss';

function loadInitialTaskId(): TaskId {
  try {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get('task');
    if (requested && TASKS_REGISTRY.some((t) => t.id === requested)) {
      return requested as TaskId;
    }
  } catch {
    // ignore URL errors
  }
  return DEFAULT_TASK_ID;
}

function loadAllChecklists(): Record<TaskId, Record<string, boolean>> {
  const initial = {} as Record<TaskId, Record<string, boolean>>;
  for (const task of TASKS_REGISTRY) {
    try {
      const raw = localStorage.getItem(task.storageKey);
      initial[task.id] = raw ? (JSON.parse(raw) as Record<string, boolean>) : {};
    } catch {
      initial[task.id] = {};
    }
  }
  return initial;
}

function loadInitialViewMode(): 'sheets' | 'dashboard' {
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get('view') === 'dashboard' ? 'dashboard' : 'sheets';
  } catch {
    return 'sheets';
  }
}

export default function App() {
  const [viewMode, setViewMode] = useState<'sheets' | 'dashboard'>(loadInitialViewMode);
  const [activeTaskId, setActiveTaskId] = useState<TaskId>(loadInitialTaskId);
  const activeTask = useMemo(() => getTaskById(activeTaskId), [activeTaskId]);

  const [checkedByTask, setCheckedByTask] =
    useState<Record<TaskId, Record<string, boolean>>>(loadAllChecklists);
  const [activeSectionId, setActiveSectionId] = useState<string>(
    () => getTaskById(loadInitialTaskId()).sections[0].id
  );
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [previousTasksOpen, setPreviousTasksOpen] = useState(false);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [exportProgress, setExportProgress] = useState('');
  const [exportError, setExportError] = useState<string | null>(null);

  const sheetContainerRef = useRef<HTMLDivElement>(null);

  const checkedMap = checkedByTask[activeTask.id] ?? {};

  const sheetCss = useMemo(
    () =>
      buildTaskSheetCss({
        topLeft: activeTask.pdfHeaderTitle,
        topRight: activeTask.pdfHeaderMeta,
        footerLabel: activeTask.footerLabel,
      }),
    [activeTask]
  );

  const bodyHtml = useMemo(
    () => activeTask.buildBodyHtml({ interactiveReactCheckboxes: true }),
    [activeTask]
  );

  const topNavSections = useMemo(
    () => activeTask.sections.filter((s) => Boolean(s.navLabel)),
    [activeTask]
  );

  const completedCount = useMemo(
    () => activeTask.checklistItems.filter((item) => Boolean(checkedMap[item.id])).length,
    [activeTask, checkedMap]
  );

  const activeIndex = useMemo(() => {
    const idx = activeTask.sections.findIndex((s) => s.id === activeSectionId);
    return idx >= 0 ? idx : 0;
  }, [activeTask, activeSectionId]);

  const activeSection = activeTask.sections[activeIndex];

  useEffect(() => {
    document.title =
      viewMode === 'dashboard'
        ? 'Space Inspector – Live Dashboard'
        : activeTask.title;
  }, [activeTask, viewMode]);

  const handleSetViewMode = useCallback((nextMode: 'sheets' | 'dashboard') => {
    setViewMode(nextMode);
    try {
      const url = new URL(window.location.href);
      if (nextMode === 'dashboard') {
        url.searchParams.set('view', 'dashboard');
      } else {
        url.searchParams.delete('view');
      }
      window.history.replaceState({}, '', url.toString());
    } catch {
      // ignore history errors
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const persistChecklistForTask = useCallback(
    (task: TaskDefinition, next: Record<string, boolean>) => {
      try {
        localStorage.setItem(task.storageKey, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
    },
    []
  );

  const handleToggleCheck = useCallback(
    (id: string, forcedValue?: boolean) => {
      setCheckedByTask((prev) => {
        const currentForTask = prev[activeTask.id] ?? {};
        const nextVal = forcedValue !== undefined ? forcedValue : !currentForTask[id];
        const nextForTask = { ...currentForTask, [id]: nextVal };
        persistChecklistForTask(activeTask, nextForTask);
        return { ...prev, [activeTask.id]: nextForTask };
      });
    },
    [activeTask, persistChecklistForTask]
  );

  const handleResetChecklist = useCallback(() => {
    setCheckedByTask((prev) => ({ ...prev, [activeTask.id]: {} }));
    try {
      localStorage.removeItem(activeTask.storageKey);
    } catch {
      // ignore
    }
  }, [activeTask]);

  const handleSelectTask = useCallback((nextId: TaskId) => {
    const nextTask = getTaskById(nextId);
    setActiveTaskId(nextId);
    setActiveSectionId(nextTask.sections[0].id);
    setDrawerOpen(false);
    setExportError(null);
    try {
      const url = new URL(window.location.href);
      if (nextId === DEFAULT_TASK_ID) {
        url.searchParams.delete('task');
      } else {
        url.searchParams.set('task', nextId);
      }
      window.history.replaceState({}, '', url.toString());
    } catch {
      // ignore history errors
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Sync interactive checklist inputs inside the rendered sheet DOM
  useEffect(() => {
    const root = sheetContainerRef.current;
    if (!root) return;
    const inputs = root.querySelectorAll<HTMLInputElement>('input[data-checklist-id]');
    const onChange = (e: Event) => {
      const target = e.currentTarget as HTMLInputElement;
      const id = target.getAttribute('data-checklist-id');
      if (!id) return;
      handleToggleCheck(id, target.checked);
    };

    inputs.forEach((input) => {
      const id = input.getAttribute('data-checklist-id') ?? '';
      input.checked = Boolean(checkedMap[id]);
      input.addEventListener('change', onChange);
    });

    const counterEl = document.getElementById('checklist-counter');
    if (counterEl) {
      counterEl.textContent = `${completedCount} / ${activeTask.checklistItems.length} done`;
    }

    return () => {
      inputs.forEach((input) => input.removeEventListener('change', onChange));
    };
  }, [activeTask, bodyHtml, checkedMap, completedCount, handleToggleCheck]);

  // Scroll-spy for active section highlight
  useEffect(() => {
    const handleScroll = () => {
      const offset = 120;
      let currentId = activeTask.sections[0].id;
      for (const section of activeTask.sections) {
        const el = document.getElementById(section.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          currentId = section.id;
        }
      }
      setActiveSectionId(currentId);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeTask]);

  const scrollToSection = useCallback((sectionId: string) => {
    setActiveSectionId(sectionId);
    setDrawerOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handlePrevSection = () => {
    if (activeIndex > 0) {
      scrollToSection(activeTask.sections[activeIndex - 1].id);
    }
  };

  const handleNextSection = () => {
    if (activeIndex < activeTask.sections.length - 1) {
      scrollToSection(activeTask.sections[activeIndex + 1].id);
    }
  };

  const handleToggleFullScreen = () => {
    setIsFullScreen((prev) => !prev);
  };

  const handleExportPdf = async () => {
    if (isExportingPdf || !sheetContainerRef.current) return;
    setExportError(null);
    setIsExportingPdf(true);
    setExportProgress('Preparing...');
    try {
      await exportTaskSheetToPdf({
        sourceElement: sheetContainerRef.current,
        filename: activeTask.pdfFilename,
        headerTitle: activeTask.pdfHeaderTitle,
        headerMeta: activeTask.pdfHeaderMeta,
        footerLabel: activeTask.footerLabel,
        onProgress: (label) => setExportProgress(label),
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Could not build PDF';
      setExportError(msg);
    } finally {
      setIsExportingPdf(false);
      setExportProgress('');
    }
  };

  const handlePrint = () => {
    try {
      window.print();
    } catch {
      // ignore if browser blocks direct print inside sandboxed frame
    }
  };

  const handleDownloadTaskHtml = (taskToDownload: TaskDefinition = activeTask) => {
    const html = taskToDownload.buildStandaloneHtml();
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = taskToDownload.htmlFilename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  if (viewMode === 'dashboard') {
    return (
      <SpaceInspectorDashboard onBackToSheets={() => handleSetViewMode('sheets')} />
    );
  }

  return (
    <div className="min-h-screen bg-[#D8DADF] text-[#262626]">
      <style>{sheetCss}</style>

      {/* Top Sticky App Header (3-zone layout) */}
      <header
        className="no-print sticky top-0 z-30 border-b border-[#C8CACD] bg-[#EAEBEC]/95 backdrop-blur-sm"
        aria-label="Task sheet navigation and export"
      >
        <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6">
          {/* Left: Brand Title */}
          <button
            type="button"
            onClick={() => scrollToSection(activeTask.sections[0].id)}
            className="flex min-w-0 items-center gap-2.5 text-left cursor-pointer"
          >
            <span
              className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-[#F2541B]"
              aria-hidden="true"
            />
            <span className="truncate font-['Sora'] text-[14px] font-bold tracking-tight text-[#262626]">
              {activeTask.shortTitle}
            </span>
          </button>

          {/* Center: Quick Section Links */}
          <nav
            aria-label="Quick section links"
            className="hidden items-center gap-5 lg:flex"
          >
            {topNavSections.map((section) => {
              const isActive = section.id === activeSectionId;
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => scrollToSection(section.id)}
                  className={`text-[13px] transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'font-semibold text-[#262626]'
                      : 'font-medium text-[#5A5D62] hover:text-[#262626]'
                  }`}
                >
                  {section.navLabel}
                </button>
              );
            })}
          </nav>

          {/* Right: Full Screen + Orange Export PDF */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              type="button"
              onClick={handleToggleFullScreen}
              className="inline-flex items-center gap-1.5 rounded-[9px] border border-[#C8CACD] bg-[#E4E5E7] px-3 py-1.5 font-['Sora'] text-[12px] font-semibold text-[#262626] transition-colors hover:bg-[#D8DADF] whitespace-nowrap cursor-pointer"
              aria-pressed={isFullScreen}
              aria-label={isFullScreen ? 'Exit full screen' : 'Full screen'}
            >
              {isFullScreen ? (
                <Minimize2 className="h-3.5 w-3.5 text-[#F2541B]" aria-hidden="true" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5 text-[#F2541B]" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {isFullScreen ? 'Exit Full Screen' : 'Full Screen'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleExportPdf}
              disabled={isExportingPdf}
              data-testid="export-pdf-btn"
              className="inline-flex items-center gap-1.5 rounded-[9px] bg-[#F2541B] px-3.5 py-1.5 font-['Sora'] text-[12px] font-semibold text-[#EAEBEC] shadow-sm transition-colors hover:bg-[#FF5500] disabled:opacity-75 whitespace-nowrap cursor-pointer"
            >
              {isExportingPdf ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{isExportingPdf ? exportProgress || 'Exporting...' : 'Export PDF'}</span>
            </button>
          </div>
        </div>

        {exportError && (
          <div className="border-t border-[#E4A893] bg-[#F6DFD6] px-4 py-2 text-xs text-[#262626]">
            <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-2">
              <span>PDF export failed: {exportError}</span>
              <button
                type="button"
                onClick={() => setExportError(null)}
                className="rounded p-1 hover:bg-[#E4A893]/40 cursor-pointer"
                aria-label="Dismiss PDF export error"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Previous Tasks Modal */}
      <PreviousTasksModal
        isOpen={previousTasksOpen}
        tasks={TASKS_REGISTRY}
        activeTaskId={activeTask.id}
        onSelectTask={handleSelectTask}
        onDownloadTaskHtml={handleDownloadTaskHtml}
        onClose={() => setPreviousTasksOpen(false)}
      />

      {/* Mobile / Tablet Slide-Over Drawer */}
      {drawerOpen && (
        <div
          className="no-print fixed inset-0 z-40 flex xl:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Task navigator drawer"
        >
          <div
            className="fixed inset-0 bg-[#262626]/40 backdrop-blur-[1px]"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative z-10 flex h-full w-[300px] max-w-[85vw] flex-col gap-3.5 overflow-y-auto bg-[#D8DADF] p-4 shadow-2xl">
            <TaskLibrarySidebar
              tasks={TASKS_REGISTRY}
              activeTaskId={activeTask.id}
              checkedByTask={checkedByTask}
              onSelectTask={handleSelectTask}
              onDownloadTaskHtml={handleDownloadTaskHtml}
            />
            <TaskNavigator
              sections={activeTask.sections}
              checklistItems={activeTask.checklistItems}
              activeSectionId={activeSectionId}
              checkedMap={checkedMap}
              completedCount={completedCount}
              onSelectSection={scrollToSection}
              onToggleCheck={(id) => handleToggleCheck(id)}
              onResetChecklist={handleResetChecklist}
              onClose={() => setDrawerOpen(false)}
              isMobileDrawer
            />
          </div>
        </div>
      )}

      {/* Workspace Shell */}
      <div className="mx-auto flex max-w-[1360px] items-start justify-center gap-7 px-3 sm:px-6">
        {/* Desktop Sticky Sidebar */}
        {sidebarOpen && !isFullScreen && (
          <aside
            className="no-print sticky top-14 hidden max-h-[calc(100vh-3.75rem)] w-[280px] shrink-0 overflow-y-auto pt-5 pb-8 xl:block"
            aria-label="Task library and section navigator"
          >
            <div className="flex flex-col gap-3.5">
              <TaskLibrarySidebar
                tasks={TASKS_REGISTRY}
                activeTaskId={activeTask.id}
                checkedByTask={checkedByTask}
                onSelectTask={handleSelectTask}
                onDownloadTaskHtml={handleDownloadTaskHtml}
              />
              <TaskNavigator
                sections={activeTask.sections}
                checklistItems={activeTask.checklistItems}
                activeSectionId={activeSectionId}
                checkedMap={checkedMap}
                completedCount={completedCount}
                onSelectSection={scrollToSection}
                onToggleCheck={(id) => handleToggleCheck(id)}
                onResetChecklist={handleResetChecklist}
                onClose={() => setSidebarOpen(false)}
              />
            </div>
          </aside>
        )}

        {/* Sheet Column */}
        <div className="w-full max-w-[210mm] min-w-0 pt-5">
          {/* Context & Action Sub-Bar */}
          <div className="no-print mb-1 flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex min-w-0 flex-wrap items-center gap-2.5">
              {(!sidebarOpen || isFullScreen) && (
                <button
                  type="button"
                  onClick={() => {
                    if (isFullScreen) setIsFullScreen(false);
                    setSidebarOpen(true);
                  }}
                  className="hidden xl:inline-flex items-center gap-1.5 rounded-[9px] border border-[#C8CACD] bg-[#EAEBEC] px-2.5 py-1.5 text-[12px] font-semibold text-[#262626] transition-colors hover:bg-[#E4E5E7] cursor-pointer"
                  aria-label="Show task navigator sidebar"
                >
                  <PanelLeftOpen className="h-3.5 w-3.5 text-[#F2541B]" aria-hidden="true" />
                  <span>Navigator</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="inline-flex xl:hidden items-center gap-1.5 rounded-[9px] border border-[#C8CACD] bg-[#EAEBEC] px-2.5 py-1.5 text-[12px] font-semibold text-[#262626] transition-colors hover:bg-[#E4E5E7] cursor-pointer"
                aria-label="Open tasks and section navigator"
              >
                <PanelLeftOpen className="h-3.5 w-3.5 text-[#F2541B]" aria-hidden="true" />
                <span>Tasks &amp; Sections</span>
              </button>

              {/* Section Stepper Pill */}
              <div className="inline-flex items-center rounded-[9px] border border-[#C8CACD] bg-[#EAEBEC] p-0.5">
                <button
                  type="button"
                  onClick={handlePrevSection}
                  disabled={activeIndex === 0}
                  className="flex h-7 w-7 items-center justify-center rounded-[7px] text-[#262626] transition-colors hover:bg-[#E4E5E7] disabled:opacity-35 cursor-pointer disabled:cursor-default"
                  aria-label="Previous section"
                >
                  <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <span className="px-2 font-['JetBrains_Mono'] text-[11px] font-semibold text-[#262626] tabular-nums">
                  {activeSection.number} · {activeTask.sections.length}
                </span>
                <button
                  type="button"
                  onClick={handleNextSection}
                  disabled={activeIndex === activeTask.sections.length - 1}
                  className="flex h-7 w-7 items-center justify-center rounded-[7px] text-[#262626] transition-colors hover:bg-[#E4E5E7] disabled:opacity-35 cursor-pointer disabled:cursor-default"
                  aria-label="Next section"
                >
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>

              <span className="truncate font-['Sora'] text-[12.5px] font-bold text-[#262626]">
                {activeSection.title}
              </span>
              <span
                className="hidden sm:inline font-['JetBrains_Mono'] text-[11.5px] text-[#5A5D62] tabular-nums"
                data-testid="toolbar-progress"
              >
                · {completedCount}/{activeTask.checklistItems.length} checks
              </span>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleSetViewMode('dashboard')}
                data-testid="open-live-dashboard-btn"
                className="inline-flex items-center gap-1.5 rounded-[9px] border border-[#0891B2] bg-[#0B0E17] px-3 py-1.5 font-['Sora'] text-[12px] font-semibold text-[#67E8F9] transition-colors hover:bg-[#111827] whitespace-nowrap cursor-pointer"
              >
                <Activity className="h-3.5 w-3.5 text-[#22D3EE]" aria-hidden="true" />
                <span>Live Dashboard</span>
              </button>

              <button
                type="button"
                onClick={() => setPreviousTasksOpen(true)}
                data-testid="previous-tasks-btn"
                className="inline-flex items-center gap-1.5 rounded-[9px] border border-[#262626] bg-[#262626] px-3 py-1.5 font-['Sora'] text-[12px] font-semibold text-[#EAEBEC] transition-colors hover:bg-[#3A3D42] whitespace-nowrap cursor-pointer"
              >
                <FolderClock className="h-3.5 w-3.5 text-[#F2541B]" aria-hidden="true" />
                <span>Previous Tasks ({TASKS_REGISTRY.length})</span>
              </button>

              <button
                type="button"
                onClick={() => handleDownloadTaskHtml(activeTask)}
                className="inline-flex items-center gap-1.5 rounded-[9px] border border-[#C8CACD] bg-[#EAEBEC] px-3 py-1.5 font-['Sora'] text-[12px] font-semibold text-[#262626] transition-colors hover:bg-[#E4E5E7] whitespace-nowrap cursor-pointer"
              >
                <FileCode2 className="h-3.5 w-3.5 text-[#5A5D62]" aria-hidden="true" />
                <span>HTML</span>
              </button>

              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 rounded-[9px] border border-[#C8CACD] bg-[#EAEBEC] px-3 py-1.5 font-['Sora'] text-[12px] font-semibold text-[#262626] transition-colors hover:bg-[#E4E5E7] whitespace-nowrap cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5 text-[#5A5D62]" aria-hidden="true" />
                <span>Print</span>
              </button>
            </div>
          </div>

          {/* Task Sheet */}
          <main ref={sheetContainerRef}>
            <div dangerouslySetInnerHTML={{ __html: bodyHtml }} />
          </main>

          <footer className="screen-footer">
            {activeTask.footerLabel} · A4 Print-Ready Student Sheet
          </footer>
        </div>
      </div>
    </div>
  );
}
