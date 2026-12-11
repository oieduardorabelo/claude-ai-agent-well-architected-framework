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
      <div className="fixed inset-0 bg-ink/25 backdrop-blur-[1px]" onClick={onClose} />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-line-strong bg-canvas shadow-2xl">
        <div className="flex items-center justify-between border-b border-line-strong px-6 py-4">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-text-2 uppercase">
            <SlidersHorizontal className="h-4 w-4 text-clay-text" />
            <span>Session Details</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-text-2 hover:bg-hover hover:text-ink"
            aria-label="Close session details"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          <p className="text-[13px] leading-relaxed text-text-2">
            Everything here is optional. Fill in what you know now or come back before exporting
            the report.
          </p>

          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-text-2">
                Client or team name
              </label>
              <input
                type="text"
                value={meta.client}
                onChange={(e) => onUpdateMeta('client', e.target.value)}
                placeholder="e.g., Acme Financial"
                className="w-full rounded-lg border border-control bg-surface px-3 py-2 text-sm text-ink placeholder:text-placeholder"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-semibold text-text-2">
                Project or idea name
              </label>
              <input
                type="text"
                value={meta.workload}
                onChange={(e) => onUpdateMeta('workload', e.target.value)}
                placeholder="Leave blank if still exploring"
                className="w-full rounded-lg border border-control bg-surface px-3 py-2 text-sm text-ink placeholder:text-placeholder"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-text-2">
                  Current phase
                </label>
                <select
                  value={meta.stage}
                  onChange={(e) => onUpdateMeta('stage', e.target.value)}
                  className="w-full rounded-lg border border-control bg-surface px-2.5 py-2 text-[13px] text-ink"
                >
                  {LIFECYCLE_PHASES.map((phase) => (
                    <option key={phase} value={phase}>
                      {phase}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-text-2">
                  Review date
                </label>
                <input
                  type="date"
                  value={meta.date}
                  onChange={(e) => onUpdateMeta('date', e.target.value)}
                  className="w-full rounded-lg border border-control bg-surface px-2.5 py-2 text-[13px] text-ink"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-text-2">
                  Business owner
                </label>
                <input
                  type="text"
                  value={meta.dri}
                  onChange={(e) => onUpdateMeta('dri', e.target.value)}
                  placeholder="Optional"
                  className="w-full rounded-lg border border-control bg-surface px-3 py-2 text-[13px] text-ink placeholder:text-placeholder"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-text-2">
                  Facilitator
                </label>
                <input
                  type="text"
                  value={meta.reviewer}
                  onChange={(e) => onUpdateMeta('reviewer', e.target.value)}
                  placeholder="Optional"
                  className="w-full rounded-lg border border-control bg-surface px-3 py-2 text-[13px] text-ink placeholder:text-placeholder"
                />
              </div>
            </div>
          </div>

          {/* Optional Workload Pattern */}
          <div className="border-t border-line pt-5">
            <div className="mb-1.5 flex items-baseline justify-between">
              <h3 className="text-xs font-semibold tracking-wider text-text-3 uppercase">
                Workload Pattern (optional)
              </h3>
              {meta.type && meta.type !== 'Not decided yet' && (
                <button
                  type="button"
                  onClick={() => onSelectPreset('Not decided yet')}
                  className="text-xs font-semibold text-clay-text underline underline-offset-4"
                >
                  Clear
                </button>
              )}
            </div>
            <p className="mb-3 text-xs text-text-2">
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
                    className={`flex w-full items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition ${
                      selected
                        ? 'border-[1.5px] border-ink bg-surface shadow-xs'
                        : 'border-line-strong bg-surface hover:border-control'
                    }`}
                  >
                    <div>
                      <div className="text-[13px] font-semibold text-ink">{preset.label}</div>
                      <div className="mt-0.5 text-xs leading-relaxed text-text-2">
                        {preset.summary}
                      </div>
                    </div>
                    {selected && (
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-ink text-white">
                        <Check className="h-2.5 w-2.5 stroke-[2.75]" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="border-t border-line-strong bg-surface px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="h-10 w-full rounded-lg bg-ink text-sm font-semibold text-white transition hover:bg-ink-hover"
          >
            Done
          </button>
        </div>
      </aside>
    </div>
  );
}
