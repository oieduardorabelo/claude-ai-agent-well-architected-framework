import { useRef, useState, useEffect } from 'react';
import { Download, FileText, FolderOpen, Printer, RotateCcw, Save, ChevronDown } from 'lucide-react';
import { LENS } from '../data/lens';
import { DiscoveryState, OverallStats } from '../utils/risk';

interface TopBarProps {
  state: DiscoveryState;
  stats: OverallStats;
  savedAt: string;
  onSetScreen: (screen: DiscoveryState['screen']) => void;
  onOpenPillar: (pillarId: string) => void;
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
  onOpenPillar,
  onExportMarkdown,
  onExportJson,
  onImportJson,
  onReset,
}: TopBarProps) {
  const [exportOpen, setExportOpen] = useState(false);
  const [pillarsOpen, setPillarsOpen] = useState(false);
  const exportRef = useRef<HTMLDivElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (exportRef.current && !exportRef.current.contains(e.target as Node)) {
        setExportOpen(false);
      }
      if (pillarsRef.current && !pillarsRef.current.contains(e.target as Node)) {
        setPillarsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const titleLabel = state.meta.workload || state.meta.client;

  return (
    <header className="no-print sticky top-0 z-30 border-b border-[#E6E2D8] bg-[#FAF9F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1380px] items-center justify-between gap-4 px-5">
        {/* Brand -> Home */}
        <div className="flex min-w-0 items-center gap-3">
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
          {titleLabel && (
            <>
              <span className="hidden text-[#D2CCB9] sm:inline">/</span>
              <button
                type="button"
                onClick={() => onSetScreen('setup')}
                className="hidden max-w-[200px] truncate rounded-md px-2 py-1 text-xs font-medium text-[#6B6963] transition hover:bg-[#EFECE3] hover:text-[#141413] md:inline-block"
                title="Edit engagement setup"
              >
                {titleLabel}
              </button>
            </>
          )}
        </div>

        {/* Center navigation with direct Pillars dropdown */}
        <nav className="flex items-center gap-1 rounded-lg border border-[#E5E1D6] bg-[#F4F2EC] p-0.5 text-xs font-medium">
          <button
            type="button"
            onClick={() => onSetScreen('home')}
            className={`rounded-md px-3 py-1.5 transition ${
              state.screen === 'home'
                ? 'bg-white text-[#141413] shadow-xs'
                : 'text-[#6B6963] hover:text-[#141413]'
            }`}
          >
            Home
          </button>

          <button
            type="button"
            onClick={() => onSetScreen('setup')}
            className={`rounded-md px-3 py-1.5 transition ${
              state.screen === 'setup'
                ? 'bg-white text-[#141413] shadow-xs'
                : 'text-[#6B6963] hover:text-[#141413]'
            }`}
          >
            Setup
          </button>

          <div className="relative" ref={pillarsRef}>
            <button
              type="button"
              onClick={() => setPillarsOpen((o) => !o)}
              className={`inline-flex items-center gap-1 rounded-md px-3 py-1.5 transition ${
                state.screen === 'discovery'
                  ? 'bg-white text-[#141413] shadow-xs'
                  : 'text-[#6B6963] hover:text-[#141413]'
              }`}
            >
              <span>Pillars ({stats.answered}/{stats.total})</span>
              <ChevronDown className="h-3 w-3 text-[#8A877F]" />
            </button>

            {pillarsOpen && (
              <div className="absolute left-0 mt-2 w-72 rounded-xl border border-[#E5E1D6] bg-white p-1.5 shadow-lg">
                {LENS.pillars.map((p, idx) => {
                  const ps = stats.byPillar[p.id];
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => {
                        setPillarsOpen(false);
                        onOpenPillar(p.id);
                      }}
                      className="flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs text-[#141413] hover:bg-[#F4F2EC]"
                    >
                      <span className="truncate font-medium">
                        {idx + 1}. {p.name}
                      </span>
                      <span className="shrink-0 text-[11px] text-[#8A877F]">
                        {ps.answered}/{ps.total}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onSetScreen('guidance')}
            className={`rounded-md px-3 py-1.5 transition ${
              state.screen === 'guidance'
                ? 'bg-white text-[#141413] shadow-xs'
                : 'text-[#6B6963] hover:text-[#141413]'
            }`}
          >
            Guidance
          </button>

          <button
            type="button"
            onClick={() => onSetScreen('summary')}
            className={`rounded-md px-3 py-1.5 transition ${
              state.screen === 'summary'
                ? 'bg-white text-[#141413] shadow-xs'
                : 'text-[#6B6963] hover:text-[#141413]'
            }`}
          >
            Summary
          </button>
        </nav>

        {/* Right: Save indicator + Export menu */}
        <div className="flex items-center gap-3">
          {savedAt && (
            <span className="hidden text-[11px] text-[#8A877F] lg:inline">
              Saved {savedAt}
            </span>
          )}

          <div className="relative" ref={exportRef}>
            <button
              type="button"
              onClick={() => setExportOpen((o) => !o)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCD7CA] bg-white px-3 py-1.5 text-xs font-medium text-[#141413] transition hover:bg-[#F4F2EC]"
            >
              <Download className="h-3.5 w-3.5 text-[#6B6963]" />
              <span>Export</span>
              <ChevronDown className="h-3.5 w-3.5 text-[#8A877F]" />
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
                    if (confirm('Reset all answers and engagement details?')) {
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
    </header>
  );
}
