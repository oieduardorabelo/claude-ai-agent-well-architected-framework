import { useRef, useState, useEffect } from 'react';
import {
  ArrowRight,
  Download,
  FileText,
  FolderOpen,
  Printer,
  RotateCcw,
  Save,
  ChevronDown,
  SlidersHorizontal,
} from 'lucide-react';
import { DiscoveryState, OverallStats } from '../utils/risk';

interface TopBarProps {
  state: DiscoveryState;
  stats: OverallStats;
  savedAt: string;
  onSetScreen: (screen: DiscoveryState['screen']) => void;
  onStartDiscovery: () => void;
  onOpenSessionDetails: () => void;
  onExportMarkdown: () => void;
  onExportJson: () => void;
  onImportJson: (file: File) => void;
  onReset: () => void;
}

export function TopBar({
  state,
  stats,
  savedAt,
  onSetScreen,
  onStartDiscovery,
  onOpenSessionDetails,
  onExportMarkdown,
  onExportJson,
  onImportJson,
  onReset,
}: TopBarProps) {
  const [exportOpen, setExportOpen] = useState(false);
  const exportRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (exportRef.current && !exportRef.current.contains(e.target as Node)) {
        setExportOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const inDiscoveryFlow = state.screen === 'discovery' || state.screen === 'summary';
  const hasProgress = stats.answered > 0;
  const sessionLabel =
    [state.meta.client, state.meta.workload].filter(Boolean).join(' / ') || 'Session details';

  return (
    <header className="no-print sticky top-0 z-30 border-b border-line-strong bg-canvas/95 backdrop-blur-sm">
      {/* Top Attribution Strip */}
      <div className="bg-ink text-canvas">
        <div className="mx-auto flex h-8 max-w-[1380px] items-center justify-center px-5 text-xs">
          <a
            href="https://github.com/oieduardorabelo/claude-well-architected-review"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-medium text-canvas/90 transition hover:text-white"
          >
            <span>Made with</span>
            <span className="text-clay" aria-hidden="true">
              ♥
            </span>
            <span>by</span>
            <span className="underline decoration-canvas/40 underline-offset-4 hover:decoration-white">
              @oieduardorabelo
            </span>
          </a>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto flex h-15 max-w-[1380px] items-center justify-between gap-4 px-5">
        <button
          type="button"
          onClick={() => onSetScreen('home')}
          className="flex items-center gap-2.5 rounded-lg py-1 pr-2 text-left transition hover:opacity-80"
        >
          <span className="font-editorial flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-clay text-sm font-semibold text-white">
            CC
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-ink sm:inline">
            Claude Community
          </span>
        </button>

        {/* Clean Reader Navigation */}
        <nav className="flex items-center gap-1 rounded-lg border border-line-strong bg-sunken p-1 text-sm font-medium">
          {(
            [
              { id: 'home', label: 'Home' },
              { id: 'pillars', label: 'Pillars' },
              { id: 'guidance', label: 'Guidance' },
            ] as const
          ).map((item) => {
            const active = state.screen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSetScreen(item.id)}
                className={`rounded-md px-3.5 py-1 text-[13px] transition ${
                  active
                    ? 'border border-line-strong bg-surface font-semibold text-ink shadow-xs'
                    : 'border border-transparent text-text-2 hover:bg-hover hover:text-ink'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Primary Discovery CTA */}
        <button
          type="button"
          onClick={onStartDiscovery}
          className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-4 text-[13px] font-semibold transition ${
            inDiscoveryFlow
              ? 'border border-line-strong bg-surface text-ink shadow-xs hover:border-control'
              : 'bg-ink text-white shadow-xs hover:bg-ink-hover'
          }`}
        >
          <span className="tabular">
            {hasProgress ? `Discovery (${stats.answered}/${stats.total})` : 'Start discovery'}
          </span>
          {!inDiscoveryFlow && <ArrowRight className="h-3.5 w-3.5" />}
        </button>
      </div>

      {/* Discovery Workflow Sub-Bar */}
      {inDiscoveryFlow && (
        <div className="border-t border-line bg-sunken">
          <div className="mx-auto flex h-12 max-w-[1380px] items-center justify-between gap-4 px-5">
            <div className="flex items-center gap-1 text-[13px] font-medium">
              <button
                type="button"
                onClick={() => onSetScreen('discovery')}
                className={`tabular rounded-md px-3 py-1.5 transition ${
                  state.screen === 'discovery'
                    ? 'border border-line-strong bg-surface font-semibold text-ink shadow-xs'
                    : 'border border-transparent text-text-2 hover:bg-hover hover:text-ink'
                }`}
              >
                Questions ({stats.answered}/{stats.total})
              </button>
              <button
                type="button"
                onClick={() => onSetScreen('summary')}
                className={`rounded-md px-3 py-1.5 transition ${
                  state.screen === 'summary'
                    ? 'border border-line-strong bg-surface font-semibold text-ink shadow-xs'
                    : 'border border-transparent text-text-2 hover:bg-hover hover:text-ink'
                }`}
              >
                Summary &amp; Export
              </button>
            </div>

            <div className="flex items-center gap-2.5">
              {savedAt && (
                <span className="hidden text-xs text-text-3 lg:inline">Saved {savedAt}</span>
              )}

              <button
                type="button"
                onClick={onOpenSessionDetails}
                className="inline-flex h-8 max-w-[220px] items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-3 text-xs font-medium text-ink shadow-xs transition hover:border-control"
                title="Edit optional client and session details"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 shrink-0 text-text-3" />
                <span className="truncate">{sessionLabel}</span>
              </button>

              <div className="relative" ref={exportRef}>
                <button
                  type="button"
                  onClick={() => setExportOpen((o) => !o)}
                  className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-3 text-xs font-medium text-ink shadow-xs transition hover:border-control"
                >
                  <Download className="h-3.5 w-3.5 text-text-2" />
                  <span>Export</span>
                  <ChevronDown className="h-3.5 w-3.5 text-text-3" />
                </button>

                {exportOpen && (
                  <div className="absolute right-0 mt-1.5 w-56 rounded-xl border border-line-strong bg-surface p-1.5 shadow-lg">
                    <button
                      type="button"
                      onClick={() => {
                        setExportOpen(false);
                        onExportMarkdown();
                      }}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] font-medium text-ink hover:bg-sunken"
                    >
                      <FileText className="h-4 w-4 text-clay-text" />
                      Export Markdown Report
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setExportOpen(false);
                        onExportJson();
                      }}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] font-medium text-ink hover:bg-sunken"
                    >
                      <Save className="h-4 w-4 text-text-2" />
                      Save Session JSON
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setExportOpen(false);
                        fileRef.current?.click();
                      }}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] font-medium text-ink hover:bg-sunken"
                    >
                      <FolderOpen className="h-4 w-4 text-text-2" />
                      Load Session JSON
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setExportOpen(false);
                        onSetScreen('summary');
                        setTimeout(() => window.print(), 100);
                      }}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] font-medium text-ink hover:bg-sunken"
                    >
                      <Printer className="h-4 w-4 text-text-2" />
                      Print / Save PDF
                    </button>
                    <div className="my-1 border-t border-line" />
                    <button
                      type="button"
                      onClick={() => {
                        setExportOpen(false);
                        if (confirm('Reset all answers and session details?')) {
                          onReset();
                        }
                      }}
                      className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-[13px] font-medium text-danger hover:bg-danger-bg"
                    >
                      <RotateCcw className="h-4 w-4" />
                      Reset Discovery
                    </button>
                  </div>
                )}
                <input
                  ref={fileRef}
                  type="file"
                  accept=".json"
                  className="hidden"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) onImportJson(file);
                    e.target.value = '';
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
