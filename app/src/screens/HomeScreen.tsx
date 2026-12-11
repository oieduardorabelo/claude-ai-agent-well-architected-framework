import { ArrowRight, ExternalLink } from 'lucide-react';
import { LENS, SOURCE_META } from '../data/lens';
import { OverallStats } from '../utils/risk';

interface HomeScreenProps {
  stats: OverallStats;
  onStartSetup: () => void;
  onOpenPillar: (pillarId: string) => void;
  onOpenSummary: () => void;
}

export function HomeScreen({
  stats,
  onStartSetup,
  onOpenPillar,
  onOpenSummary,
}: HomeScreenProps) {
  const hasProgress = stats.answered > 0;

  return (
    <div className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
      {/* Hero Callout */}
      <section className="mb-14 max-w-3xl">
        <p className="mb-3 text-xs font-semibold tracking-widest text-[#BC5E3F] uppercase">
          Claude AI Agent Well-Architected Framework
        </p>
        <h1 className="font-editorial mb-4 text-4xl font-bold leading-tight tracking-tight text-[#141413] sm:text-5xl">
          Turn AI agent ideas into production systems on Claude
        </h1>
        <p className="mb-8 text-base leading-relaxed text-[#5E5D59]">
          Building an agent prototype takes days, but getting it safely to production takes clear
          choices around data access, architecture, permissions, evals, and ownership. Use this
          framework to run a structured discovery review with your team or clients.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onStartSetup}
            className="inline-flex items-center gap-2 rounded-lg bg-[#D97757] px-5 py-2.5 text-sm font-medium text-white shadow-xs transition hover:bg-[#BC5E3F]"
          >
            <span>{hasProgress ? 'Edit engagement setup' : 'Start client discovery'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => onOpenPillar(LENS.pillars[0].id)}
            className="inline-flex items-center gap-2 rounded-lg border border-[#DCD7CA] bg-white px-5 py-2.5 text-sm font-medium text-[#141413] transition hover:bg-[#F4F2EC]"
          >
            <span>{hasProgress ? 'Continue questions' : 'Jump to questions'}</span>
          </button>

          {hasProgress && (
            <button
              type="button"
              onClick={onOpenSummary}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2.5 text-sm font-medium text-[#BC5E3F] hover:bg-[#FBF0EC]"
            >
              View summary ({stats.answered}/{stats.total})
            </button>
          )}
        </div>
      </section>

      {/* Direct Access to All 6 Pillars */}
      <section className="mb-16">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-editorial text-2xl font-bold text-[#141413]">
              Explore the six pillars
            </h2>
            <p className="mt-1 text-sm text-[#6B6963]">
              Click any pillar to go straight to its discovery questions.
            </p>
          </div>
          <span className="text-xs text-[#8A877F]">30 questions total</span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LENS.pillars.map((pillar, idx) => {
            const ps = stats.byPillar[pillar.id];
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => onOpenPillar(pillar.id)}
                className="group flex flex-col justify-between rounded-2xl border border-[#E5E1D6] bg-white p-5 text-left shadow-2xs transition hover:border-[#D97757] hover:shadow-sm"
              >
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-[#BC5E3F]">
                      Pillar 0{idx + 1}
                    </span>
                    <span className="text-[11px] text-[#8A877F]">
                      {ps.answered > 0 ? `${ps.answered}/${ps.total} done` : `${ps.total} questions`}
                    </span>
                  </div>
                  <h3 className="font-editorial mb-2 text-lg font-bold leading-snug text-[#141413] group-hover:text-[#BC5E3F]">
                    {pillar.name}
                  </h3>
                  <p className="text-xs leading-relaxed text-[#6B6963]">{pillar.description}</p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#F2EFE8] pt-3 text-xs font-medium text-[#4A4843]">
                  <span>Open pillar</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#8A877F] transition group-hover:translate-x-0.5 group-hover:text-[#D97757]" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* How a Review Works */}
      <section className="mb-14 rounded-2xl border border-[#E5E1D6] bg-white p-7 sm:p-8">
        <h2 className="font-editorial mb-5 text-xl font-bold text-[#141413]">
          How to run a review with a client
        </h2>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          <div>
            <div className="mb-1.5 font-mono text-xs font-semibold text-[#BC5E3F]">Step 1</div>
            <h3 className="mb-1 text-sm font-semibold text-[#141413]">Scope the workload</h3>
            <p className="text-xs leading-relaxed text-[#6B6963]">
              Pick the agent pattern and lifecycle phase so questions that do not apply stay out of
              the way.
            </p>
          </div>
          <div>
            <div className="mb-1.5 font-mono text-xs font-semibold text-[#BC5E3F]">Step 2</div>
            <h3 className="mb-1 text-sm font-semibold text-[#141413]">Walk through the pillars</h3>
            <p className="text-xs leading-relaxed text-[#6B6963]">
              Check what is already in place, capture client notes, and assign owners while seeing
              risks update live.
            </p>
          </div>
          <div>
            <div className="mb-1.5 font-mono text-xs font-semibold text-[#BC5E3F]">Step 3</div>
            <h3 className="mb-1 text-sm font-semibold text-[#141413]">Share the action plan</h3>
            <p className="text-xs leading-relaxed text-[#6B6963]">
              Review the executive summary together and export a clean Markdown report or PDF
              backlog.
            </p>
          </div>
        </div>
      </section>

      {/* Source Articles */}
      <section>
        <h2 className="mb-3 text-xs font-semibold tracking-wider text-[#6B6963] uppercase">
          Based on Anthropic engineering guides
        </h2>
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {Object.entries(SOURCE_META).map(([slug, src]) => (
            <a
              key={slug}
              href={src.url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between gap-3 rounded-xl border border-[#E5E1D6] bg-white px-4 py-3 text-xs font-medium text-[#141413] transition hover:border-[#D97757]"
            >
              <span>{src.title}</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#8A877F]" />
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
