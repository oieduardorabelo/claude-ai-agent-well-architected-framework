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
    [state.meta.client, state.meta.workload].filter(Boolean).join(' / ') || 'Add session details';

  return (
    <header className="no-print sticky top-0 z-30 border-b border-[#E6E2D8] bg-[#FAF9F5]/95 backdrop-blur-sm">
      {/* Main Navigation Row */}
      <div className="mx-auto flex h-14 max-w-[1380px] items-center justify-between gap-4 px-5">
        <button
          type="button"
          onClick={() => onSetScreen('home')}
          className="flex items-center gap-2.5 rounded-lg py-1 pr-2 text-left transition hover:opacity-80"
        >
          <span className="font-editorial flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#D97757] text-sm font-bold text-white">
            C
          </span>
          <span className="hidden text-sm font-semibold tracking-tight text-[#141413] sm:inline">
            Claude Agent Framework
          </span>
        </button>

        {/* Clean Reader Navigation */}
        <nav className="flex items-center gap-1 rounded-lg border border-[#E5E1D6] bg-[#F4F2EC] p-0.5 text-xs font-medium">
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
                className={`rounded-md px-3.5 py-1.5 transition ${
                  active
                    ? 'bg-white text-[#141413] shadow-xs'
                    : 'text-[#6B6963] hover:text-[#141413]'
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
          className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
            inDiscoveryFlow
              ? 'border border-[#D97757] bg-[#FBF0EC] text-[#BC5E3F]'
              : 'bg-[#D97757] text-white shadow-xs hover:bg-[#BC5E3F]'
          }`}
        >
          <span>
            {hasProgress ? `Discovery (${stats.answered}/${stats.total})` : 'Start discovery'}
          </span>
          {!inDiscoveryFlow && <ArrowRight className="h-3.5 w-3.5" />}
        </button>
      </div>

      {/* Discovery Workflow Sub-Bar */}
      {inDiscoveryFlow && (
        <div className="border-t border-[#ECE8DD] bg-[#F6F4EE]/90">
          <div className="mx-auto flex h-11 max-w-[1380px] items-center justify-between gap-4 px-5">
            <div className="flex items-center gap-1 text-xs font-medium">
              <button
                type="button"
                onClick={() => onSetScreen('discovery')}
                className={`rounded-md px-2.5 py-1 transition ${
                  state.screen === 'discovery'
                    ? 'bg-white text-[#141413] shadow-2xs'
                    : 'text-[#6B6963] hover:text-[#141413]'
                }`}
              >
                Questions ({stats.answered}/{stats.total})
              </button>
              <button
                type="button"
                onClick={() => onSetScreen('summary')}
                className={`rounded-md px-2.5 py-1 transition ${
                  state.screen === 'summary'
                    ? 'bg-white text-[#141413] shadow-2xs'
                    : 'text-[#6B6963] hover:text-[#141413]'
                }`}
              >
                Summary &amp; Export
              </button>
            </div>

            <div className="flex items-center gap-2.5">
              {savedAt && (
                <span className="hidden text-[11px] text-[#8A877F] lg:inline">
                  Saved {savedAt}
                </span>
              )}

              <button
                type="button"
                onClick={onOpenSessionDetails}
                className="inline-flex max-w-[220px] items-center gap-1.5 rounded-md border border-[#DCD7CA] bg-white px-2.5 py-1 text-xs font-medium text-[#4A4843] transition hover:bg-[#F4F2EC] hover:text-[#141413]"
                title="Edit optional client and session details"
              >
                <SlidersHorizontal className="h-3 w-3 shrink-0 text-[#8A877F]" />
                <span className="truncate">{sessionLabel}</span>
              </button>

              <div className="relative" ref={exportRef}>
                <button
                  type="button"
                  onClick={() => setExportOpen((o) => !o)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#DCD7CA] bg-white px-2.5 py-1 text-xs font-medium text-[#141413] transition hover:bg-[#F4F2EC]"
                >
                  <Download className="h-3.5 w-3.5 text-[#6B6963]" />
                  <span>Export</span>
                  <ChevronDown className="h-3 w-3 text-[#8A877F]" />
                </button>

                {exportOpen && (
                  <div className="absolute right-0 mt-1.5 w-52 rounded-xl border border-[#E5E1D6] bg-white p-1.5 shadow-lg">
                    <button
                      type="button"
                      onClick={() => {
                        setExportOpen(false);
                        onExportMarkdown();
                      }}
                      className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs text-[#141413] hover:bg-[#F4F2EC]"
                    >
                      <FileText className="h-3.5 w-3.5 text-[#D97757]" />
                      Export Markdown Report
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setExportOpen(false);
                        onExportJson();
                      }}
                      className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs text-[#141413] hover:bg-[#F4F2EC]"
                    >
                      <Save className="h-3.5 w-3.5 text-[#6B6963]" />
                      Save Session JSON
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setExportOpen(false);
                        fileRef.current?.click();
                      }}
                      className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs text-[#141413] hover:bg-[#F4F2EC]"
                    >
                      <FolderOpen className="h-3.5 w-3.5 text-[#6B6963]" />
                      Load Session JSON
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setExportOpen(false);
                        onSetScreen('summary');
                        setTimeout(() => window.print(), 100);
                      }}
                      className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs text-[#141413] hover:bg-[#F4F2EC]"
                    >
                      <Printer className="h-3.5 w-3.5 text-[#6B6963]" />
                      Print / Save PDF
                    </button>
                    <div className="my-1 border-t border-[#EEEAE0]" />
                    <button
                      type="button"
                      onClick={() => {
                        setExportOpen(false);
                        if (confirm('Reset all answers and session details?')) {
                          onReset();
                        }
                      }}
                      className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-xs text-[#B42318] hover:bg-[#FDF2F0]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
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
