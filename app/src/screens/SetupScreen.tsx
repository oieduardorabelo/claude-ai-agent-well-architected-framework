import { ArrowRight, Check } from 'lucide-react';
import { LIFECYCLE_PHASES, WORKLOAD_PRESETS } from '../data/lens';
import { EngagementMeta, OverallStats } from '../utils/risk';

interface SetupScreenProps {
  meta: EngagementMeta;
  stats: OverallStats;
  onUpdateMeta: <K extends keyof EngagementMeta>(key: K, value: EngagementMeta[K]) => void;
  onSelectPreset: (presetId: string) => void;
  onStart: () => void;
}

export function SetupScreen({
  meta,
  stats,
  onUpdateMeta,
  onSelectPreset,
  onStart,
}: SetupScreenProps) {
  const hasProgress = stats.answered > 0;

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <div className="mb-10">
        <p className="mb-2 text-xs font-semibold tracking-widest text-[#BC5E3F] uppercase">
          Client Discovery Workshop
        </p>
        <h1 className="font-editorial mb-3 text-3xl font-bold tracking-tight text-[#141413] sm:text-4xl">
          Claude AI Agent Well-Architected Framework
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-[#5E5D59]">
          A practical review across six pillars to check if your agent idea is ready to build,
          test, and run in production on Claude.
        </p>
      </div>

      <div className="space-y-8 rounded-2xl border border-[#E5E1D6] bg-white p-7 shadow-xs sm:p-9">
        {/* Engagement Details */}
        <section>
          <h2 className="mb-4 text-xs font-semibold tracking-wider text-[#6B6963] uppercase">
            Engagement Context
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#4A4843]">
                Client / Organization
              </label>
              <input
                type="text"
                value={meta.client}
                onChange={(e) => onUpdateMeta('client', e.target.value)}
                placeholder="e.g., Acme Financial Services"
                className="w-full rounded-lg border border-[#DCD7CA] bg-[#FAF9F5] px-3.5 py-2 text-sm text-[#141413] placeholder:text-[#A39F96] focus:border-[#D97757] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#4A4843]">
                Agent / Workload Name
              </label>
              <input
                type="text"
                value={meta.workload}
                onChange={(e) => onUpdateMeta('workload', e.target.value)}
                placeholder="e.g., Claims Triage & Review Agent"
                className="w-full rounded-lg border border-[#DCD7CA] bg-[#FAF9F5] px-3.5 py-2 text-sm text-[#141413] placeholder:text-[#A39F96] focus:border-[#D97757] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#4A4843]">
                Current Lifecycle Phase
              </label>
              <select
                value={meta.stage}
                onChange={(e) => onUpdateMeta('stage', e.target.value)}
                className="w-full rounded-lg border border-[#DCD7CA] bg-[#FAF9F5] px-3.5 py-2 text-sm text-[#141413] focus:border-[#D97757] focus:bg-white focus:outline-none"
              >
                {LIFECYCLE_PHASES.map((phase) => (
                  <option key={phase} value={phase}>
                    {phase}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#4A4843]">
                Review Date
              </label>
              <input
                type="date"
                value={meta.date}
                onChange={(e) => onUpdateMeta('date', e.target.value)}
                className="w-full rounded-lg border border-[#DCD7CA] bg-[#FAF9F5] px-3.5 py-2 text-sm text-[#141413] focus:border-[#D97757] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#4A4843]">
                Business DRI / Sponsor
              </label>
              <input
                type="text"
                value={meta.dri}
                onChange={(e) => onUpdateMeta('dri', e.target.value)}
                placeholder="e.g., Jane Doe (VP Operations)"
                className="w-full rounded-lg border border-[#DCD7CA] bg-[#FAF9F5] px-3.5 py-2 text-sm text-[#141413] placeholder:text-[#A39F96] focus:border-[#D97757] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-[#4A4843]">
                Facilitator / Solutions Architect
              </label>
              <input
                type="text"
                value={meta.reviewer}
                onChange={(e) => onUpdateMeta('reviewer', e.target.value)}
                placeholder="e.g., Lead Architect"
                className="w-full rounded-lg border border-[#DCD7CA] bg-[#FAF9F5] px-3.5 py-2 text-sm text-[#141413] placeholder:text-[#A39F96] focus:border-[#D97757] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </section>

        {/* Workload Pattern Preset (Optional) */}
        <section>
          <div className="mb-1.5 flex items-baseline justify-between gap-2">
            <h2 className="text-xs font-semibold tracking-wider text-[#6B6963] uppercase">
              Workload Pattern <span className="font-normal text-[#8A877F] normal-case">(optional)</span>
            </h2>
            {meta.type && meta.type !== 'Not decided yet' && (
              <button
                type="button"
                onClick={() => onSelectPreset('Not decided yet')}
                className="text-[11px] font-medium text-[#BC5E3F] hover:underline"
              >
                Clear selection
              </button>
            )}
          </div>
          <p className="mb-3 text-xs text-[#7C7A74]">
            Skip this if you do not know yet. Picking one marks unrelated questions as N/A, and
            you can change it anytime.
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {WORKLOAD_PRESETS.map((preset) => {
              const selected = meta.type === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onSelectPreset(preset.id)}
                  className={`flex flex-col rounded-xl border p-4 text-left transition ${
                    selected
                      ? 'border-[#D97757] bg-[#FBF0EC]/60 ring-1 ring-[#D97757]'
                      : 'border-[#E5E1D6] bg-[#FAF9F5] hover:border-[#CFC9BA] hover:bg-white'
                  }`}
                >
                  <div className="mb-1 flex w-full items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#141413]">{preset.label}</span>
                    {selected && (
                      <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#D97757] text-white">
                        <Check className="h-2.5 w-2.5" />
                      </span>
                    )}
                  </div>
                  <span className="text-xs leading-relaxed text-[#6B6963]">{preset.summary}</span>
                </button>
              );
            })}
          </div>
        </section>

        <div className="flex items-center justify-between border-t border-[#EEEAE0] pt-6">
          <div className="text-xs text-[#7C7A74]">
            6 pillars, 30 questions, saved in your browser
          </div>
          <button
            type="button"
            onClick={onStart}
            className="inline-flex items-center gap-2 rounded-lg bg-[#D97757] px-5 py-2.5 text-sm font-medium text-white shadow-xs transition hover:bg-[#BC5E3F]"
          >
            <span>{hasProgress ? 'Continue Discovery' : 'Begin Discovery'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
