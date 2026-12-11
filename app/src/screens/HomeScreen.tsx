import { ArrowRight, ExternalLink } from 'lucide-react';
import { LENS, SOURCE_META } from '../data/lens';
import { OverallStats } from '../utils/risk';

interface HomeScreenProps {
  stats: OverallStats;
  onStartDiscovery: () => void;
  onBrowsePillar: (pillarId: string) => void;
  onOpenSummary: () => void;
}

export function HomeScreen({
  stats,
  onStartDiscovery,
  onBrowsePillar,
  onOpenSummary,
}: HomeScreenProps) {
  const hasProgress = stats.answered > 0;

  return (
    <div className="mx-auto max-w-5xl px-6 py-14 sm:py-18">
      {/* Hero Callout */}
      <section className="mb-16 max-w-3xl">
        <p className="mb-3 text-xs font-semibold tracking-wider text-clay-text uppercase">
          Turn AI agent ideas into production systems on Claude
        </p>
        <h1 className="font-editorial mb-4 text-[40px] font-semibold leading-[1.12] tracking-tight text-ink sm:text-[48px]">
          Claude AI Agent Well-Architected Framework Review (WAFR)
        </h1>
        <p className="mb-8 text-[16px] leading-[1.6] text-text-2">
          Building an agent prototype takes days, but getting it safely to production takes clear
          choices around data access, architecture, permissions, evals, and ownership. Use this
          framework to run a structured discovery review with your team or clients.
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onStartDiscovery}
            className="inline-flex h-11 items-center gap-2 rounded-lg bg-ink px-5 text-sm font-semibold text-white shadow-xs transition hover:bg-ink-hover"
          >
            <span>{hasProgress ? 'Continue discovery' : 'Start discovery'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => onBrowsePillar('ALL')}
            className="inline-flex h-11 items-center gap-2 rounded-lg border border-line-strong bg-surface px-5 text-sm font-semibold text-ink shadow-xs transition hover:border-control"
          >
            <span>Browse all pillars</span>
          </button>

          {hasProgress && (
            <button
              type="button"
              onClick={onOpenSummary}
              className="tabular inline-flex h-11 items-center px-3 text-sm font-semibold text-clay-text underline decoration-clay-text/40 underline-offset-4 transition hover:decoration-clay-text"
            >
              View summary ({stats.answered}/{stats.total})
            </button>
          )}
        </div>
      </section>

      {/* Direct Access to All 6 Pillars (Raised White Interactive Cards) */}
      <section className="mb-16">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-editorial text-2xl font-semibold tracking-tight text-ink">
              Explore the six pillars
            </h2>
            <p className="mt-1 text-sm text-text-2">
              Click any pillar to read its questions and best practices.
            </p>
          </div>
          <span className="tabular font-mono text-xs font-medium text-text-3">
            30 questions total
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {LENS.pillars.map((pillar, idx) => {
            const ps = stats.byPillar[pillar.id];
            return (
              <button
                key={pillar.id}
                type="button"
                onClick={() => onBrowsePillar(pillar.id)}
                className="group flex flex-col justify-between rounded-xl border border-line-strong bg-surface p-5 text-left shadow-xs transition hover:border-control hover:shadow-md"
              >
                <div>
                  <div className="mb-3 flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-clay-text">
                      0{idx + 1}
                    </span>
                    <span className="tabular text-xs font-medium text-text-3">
                      {ps.answered > 0 ? `${ps.answered}/${ps.total} done` : `${ps.total} questions`}
                    </span>
                  </div>
                  <h3 className="font-editorial mb-2 text-[19px] font-semibold leading-snug text-ink group-hover:text-clay-text">
                    {pillar.name}
                  </h3>
                  <p className="text-[13.5px] leading-[1.55] text-text-2">{pillar.description}</p>
                </div>

                <div className="mt-5 flex items-center gap-1.5 text-[13px] font-semibold text-ink group-hover:text-clay-text">
                  <span>Read pillar</span>
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-1" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* How a Review Works (Open editorial section) */}
      <section className="mb-14 border-t border-line pt-10">
        <h2 className="font-editorial mb-6 text-2xl font-semibold tracking-tight text-ink">
          How to run a review with a client
        </h2>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div>
            <div className="mb-1.5 font-mono text-xs font-semibold text-clay-text">STEP 01</div>
            <h3 className="mb-1.5 text-[15px] font-semibold text-ink">Jump into the questions</h3>
            <p className="text-sm leading-relaxed text-text-2">
              Start answering right away without filling out forms upfront. Add client details
              whenever you are ready.
            </p>
          </div>
          <div>
            <div className="mb-1.5 font-mono text-xs font-semibold text-clay-text">STEP 02</div>
            <h3 className="mb-1.5 text-[15px] font-semibold text-ink">Walk through the pillars</h3>
            <p className="text-sm leading-relaxed text-text-2">
              Check what is already in place, capture client notes, and assign owners while seeing
              risks update live.
            </p>
          </div>
          <div>
            <div className="mb-1.5 font-mono text-xs font-semibold text-clay-text">STEP 03</div>
            <h3 className="mb-1.5 text-[15px] font-semibold text-ink">Share the action plan</h3>
            <p className="text-sm leading-relaxed text-text-2">
              Review the executive summary together and export a clean Markdown report or PDF
              backlog.
            </p>
          </div>
        </div>
      </section>

      {/* Source Articles */}
      <section className="border-t border-line pt-8">
        <h2 className="mb-4 text-xs font-semibold tracking-wider text-text-3 uppercase">
          Based on Anthropic engineering guides
        </h2>
        <div className="divide-y divide-line border-t border-b border-line">
          {Object.entries(SOURCE_META).map(([slug, src]) => (
            <a
              key={slug}
              href={src.url}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between gap-3 py-3.5 text-sm font-medium text-ink transition hover:text-clay-text"
            >
              <span className="underline decoration-line-strong underline-offset-4 hover:decoration-clay-text">
                {src.title}
              </span>
              <ExternalLink className="h-4 w-4 shrink-0 text-text-3" />
            </a>
          ))}
        </div>
      </section>

      {/* Community Disclaimer Footer */}
      <footer className="mt-12 border-t border-line pt-6 text-xs leading-relaxed text-text-3">
        Built by the Claude community as an independent project for client discovery and
        architecture reviews. It is not affiliated with, endorsed by, or officially connected to
        Anthropic. Claude and all referenced articles belong to Anthropic.
      </footer>
    </div>
  );
}
