import { X, Check, SlidersHorizontal } from 'lucide-react';
import { LIFECYCLE_PHASES, WORKLOAD_PRESETS } from '../data/lens';
import { EngagementMeta } from '../utils/risk';

interface SessionDetailsDrawerProps {
  open: boolean;
  meta: EngagementMeta;
  onClose: () => void;
  onUpdateMeta: <K extends keyof EngagementMeta>(key: K, value: EngagementMeta[K]) => void;
  onSelectPreset: (presetId: string) => void;
}

export function SessionDetailsDrawer({
  open,
  meta,
  onClose,
  onUpdateMeta,
  onSelectPreset,
}: SessionDetailsDrawerProps) {
  if (!open) return null;

  return (
    <div className="no-print fixed inset-0 z-40 flex justify-end">
      <div
        className="fixed inset-0 bg-[#141413]/20 backdrop-blur-[1px]"
        onClick={onClose}
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#E5E1D6] bg-[#FAF9F5] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E5E1D6] px-6 py-4">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#6B6963] uppercase">
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#D97757]" />
            <span>Session Details</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-[#6B6963] hover:bg-[#EFECE3] hover:text-[#141413]"
            aria-label="Close session details"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          <p className="text-xs leading-relaxed text-[#6B6963]">
            Everything here is optional. Fill in what you know now or come back before exporting
            the report.
          </p>

          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-[#4A4843]">
                Client or team name
              </label>
              <input
                type="text"
                value={meta.client}
                onChange={(e) => onUpdateMeta('client', e.target.value)}
                placeholder="e.g., Acme Financial"
                className="w-full rounded-lg border border-[#DCD7CA] bg-white px-3 py-2 text-sm text-[#141413] placeholder:text-[#A39F96] focus:border-[#D97757] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-[#4A4843]">
                Project or idea name
              </label>
              <input
                type="text"
                value={meta.workload}
                onChange={(e) => onUpdateMeta('workload', e.target.value)}
                placeholder="Leave blank if still exploring"
                className="w-full rounded-lg border border-[#DCD7CA] bg-white px-3 py-2 text-sm text-[#141413] placeholder:text-[#A39F96] focus:border-[#D97757] focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-[#4A4843]">
                  Current phase
                </label>
                <select
                  value={meta.stage}
                  onChange={(e) => onUpdateMeta('stage', e.target.value)}
                  className="w-full rounded-lg border border-[#DCD7CA] bg-white px-2.5 py-2 text-xs text-[#141413] focus:border-[#D97757] focus:outline-none"
                >
                  {LIFECYCLE_PHASES.map((phase) => (
                    <option key={phase} value={phase}>
                      {phase}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-[#4A4843]">
                  Review date
                </label>
                <input
                  type="date"
                  value={meta.date}
                  onChange={(e) => onUpdateMeta('date', e.target.value)}
                  className="w-full rounded-lg border border-[#DCD7CA] bg-white px-2.5 py-2 text-xs text-[#141413] focus:border-[#D97757] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-[#4A4843]">
                  Business owner
                </label>
                <input
                  type="text"
                  value={meta.dri}
                  onChange={(e) => onUpdateMeta('dri', e.target.value)}
                  placeholder="Optional"
                  className="w-full rounded-lg border border-[#DCD7CA] bg-white px-3 py-2 text-xs text-[#141413] placeholder:text-[#A39F96] focus:border-[#D97757] focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-[#4A4843]">
                  Facilitator
                </label>
                <input
                  type="text"
                  value={meta.reviewer}
                  onChange={(e) => onUpdateMeta('reviewer', e.target.value)}
                  placeholder="Optional"
                  className="w-full rounded-lg border border-[#DCD7CA] bg-white px-3 py-2 text-xs text-[#141413] placeholder:text-[#A39F96] focus:border-[#D97757] focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Optional Workload Pattern */}
          <div className="border-t border-[#E5E1D6] pt-5">
            <div className="mb-1.5 flex items-baseline justify-between">
              <h3 className="text-xs font-semibold tracking-wider text-[#6B6963] uppercase">
                Workload Pattern (optional)
              </h3>
              {meta.type && meta.type !== 'Not decided yet' && (
                <button
                  type="button"
                  onClick={() => onSelectPreset('Not decided yet')}
                  className="text-[11px] font-medium text-[#BC5E3F] hover:underline"
                >
                  Clear
                </button>
              )}
            </div>
            <p className="mb-3 text-xs text-[#7C7A74]">
              Only pick one if you already know the shape. It marks unrelated questions as N/A.
            </p>
            <div className="space-y-2">
              {WORKLOAD_PRESETS.map((preset) => {
                const selected = meta.type === preset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => onSelectPreset(preset.id)}
                    className={`flex w-full items-start justify-between gap-3 rounded-xl border p-3 text-left transition ${
                      selected
                        ? 'border-[#D97757] bg-[#FBF0EC]/70'
                        : 'border-[#E5E1D6] bg-white hover:border-[#CFC9BA]'
                    }`}
                  >
                    <div>
                      <div className="text-xs font-semibold text-[#141413]">{preset.label}</div>
                      <div className="mt-0.5 text-[11px] leading-relaxed text-[#6B6963]">
                        {preset.summary}
                      </div>
                    </div>
                    {selected && (
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#D97757] text-white">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-[#E5E1D6] bg-white px-6 py-3.5">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-lg bg-[#141413] py-2 text-xs font-medium text-white transition hover:bg-[#2C2B29]"
          >
            Done
          </button>
        </div>
      </aside>
    </div>
  );
}
