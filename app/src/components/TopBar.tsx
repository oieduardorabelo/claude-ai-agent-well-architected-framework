import { useRef, useState, useEffect } from 'react';
import { Download, FileText, FolderOpen, Printer, RotateCcw, Save, ChevronDown } from 'lucide-react';
import { DiscoveryState, OverallStats } from '../utils/risk';

interface TopBarProps {
  state: DiscoveryState;
  stats: OverallStats;
  savedAt: string;
  onSetScreen: (screen: DiscoveryState['screen']) => void;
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
  onExportMarkdown,
  onExportJson,
  onImportJson,
  onReset,
}: TopBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const titleLabel = state.meta.workload || state.meta.client || 'New Discovery';

  return (
    <header className="no-print sticky top-0 z-30 border-b border-[#E6E2D8] bg-[#FAF9F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-[1380px] items-center justify-between gap-4 px-5">
        {/* Brand + subtle engagement breadcrumb */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={() => onSetScreen('setup')}
            className="flex items-center gap-2.5 rounded-lg py-1 pr-2 text-left transition hover:opacity-80"
          >
            <span className="font-editorial flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#D97757] text-sm font-bold text-white">
              C
            </span>
            <span className="hidden text-sm font-semibold tracking-tight text-[#141413] sm:inline">
              Claude WAFR
            </span>
          </button>
          <span className="hidden text-[#D2CCB9] sm:inline">/</span>
          <button
            type="button"
            onClick={() => onSetScreen('setup')}
            className="hidden max-w-[220px] truncate rounded-md px-2 py-1 text-xs font-medium text-[#6B6963] transition hover:bg-[#EFECE3] hover:text-[#141413] md:inline-block"
            title="Edit engagement profile"
          >
            {titleLabel}
          </button>
        </div>

        {/* Clean 3-screen segmented navigation */}
        <nav className="flex items-center rounded-lg border border-[#E5E1D6] bg-[#F4F2EC] p-0.5 text-xs font-medium">
          {(
            [
              { id: 'setup', label: '1. Setup' },
              { id: 'discovery', label: `2. Discovery (${stats.answered}/${stats.total})` },
              { id: 'summary', label: '3. Summary' },
            ] as const
          ).map((item) => {
            const active = state.screen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSetScreen(item.id)}
                className={`rounded-md px-3 py-1.5 transition ${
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

        {/* Right: Quiet save indicator + single Export dropdown */}
        <div className="flex items-center gap-3">
          {savedAt && (
            <span className="hidden text-[11px] text-[#8A877F] lg:inline">
              Saved {savedAt}
            </span>
          )}

          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setMenuOpen((o) => !o)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCD7CA] bg-white px-3 py-1.5 text-xs font-medium text-[#141413] transition hover:bg-[#F4F2EC]"
            >
              <Download className="h-3.5 w-3.5 text-[#6B6963]" />
              <span>Export</span>
              <ChevronDown className="h-3.5 w-3.5 text-[#8A877F]" />
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-1.5 w-52 rounded-xl border border-[#E5E1D6] bg-white p-1.5 shadow-lg">
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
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
                    setMenuOpen(false);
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
                    setMenuOpen(false);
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
                    setMenuOpen(false);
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
                    setMenuOpen(false);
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
