import { useMemo, useState } from 'react';
import { ArrowUpRight, ExternalLink, Search } from 'lucide-react';
import { LENS, SOURCE_META } from '../data/lens';
import { formatRuleCondition } from '../utils/risk';
import { RiskPill } from '../components/RiskPill';

interface GuidanceScreenProps {
  onJumpToQuestion: (qId: string) => void;
}

export function GuidanceScreen({ onJumpToQuestion }: GuidanceScreenProps) {
  const [selectedPillarId, setSelectedPillarId] = useState<string>('ALL');
  const [query, setQuery] = useState<string>('');

  const filteredPillars = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LENS.pillars
      .filter((p) => selectedPillarId === 'ALL' || p.id === selectedPillarId)
      .map((p) => ({
        ...p,
        questions: p.questions.filter((item) => {
          if (!q) return true;
          return (
            item.code.toLowerCase().includes(q) ||
            item.title.toLowerCase().includes(q) ||
            item.improvementPlan.toLowerCase().includes(q) ||
            item.phase.toLowerCase().includes(q)
          );
        }),
      }))
      .filter((p) => p.questions.length > 0);
  }, [selectedPillarId, query]);

  const totalMatches = filteredPillars.reduce((sum, p) => sum + p.questions.length, 0);

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <div className="mb-8">
        <p className="mb-1.5 text-xs font-semibold tracking-wider text-clay-text uppercase">
          Reference Playbook
        </p>
        <h1 className="font-editorial text-[32px] font-semibold tracking-tight text-ink">
          Field Guidance
        </h1>
        <p className="mt-1.5 max-w-2xl text-[15px] leading-relaxed text-text-2">
          Practical advice, risk rules, and source links for every question in the framework.
        </p>
      </div>

      {/* Search + Pillar Filter */}
      <div className="mb-10 space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-text-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guidance by topic, code, or phase..."
            className="w-full rounded-xl border border-control bg-surface py-2.5 pr-4 pl-10 text-sm text-ink shadow-xs placeholder:text-placeholder"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedPillarId('ALL')}
            className={`tabular rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
              selectedPillarId === 'ALL'
                ? 'border-ink bg-ink text-white'
                : 'border-line-strong bg-surface text-ink hover:border-control'
            }`}
          >
            All pillars ({totalMatches})
          </button>
          {LENS.pillars.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedPillarId(p.id)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                selectedPillarId === p.id
                  ? 'border-ink bg-ink text-white'
                  : 'border-line-strong bg-surface text-ink hover:border-control'
              }`}
            >
              {idx + 1}. {p.name}
            </button>
          ))}
        </div>
      </div>

      {/* Grouped Guidance */}
      {filteredPillars.length === 0 ? (
        <div className="border-t border-line py-10 text-center text-sm text-text-3">
          No guidance matched your search.
        </div>
      ) : (
        <div className="space-y-12">
          {filteredPillars.map((pillar) => {
            const pillarNumber = LENS.pillars.findIndex((p) => p.id === pillar.id) + 1;
            return (
              <section key={pillar.id}>
                <div className="mb-4">
                  <span className="font-mono text-xs font-semibold text-clay-text">
                    PILLAR 0{pillarNumber}
                  </span>
                  <h2 className="font-editorial text-2xl font-semibold tracking-tight text-ink">
                    {pillar.name}
                  </h2>
                  <p className="mt-1 text-sm text-text-2">{pillar.description}</p>
                </div>

                <div className="divide-y divide-line border-t border-line">
                  {pillar.questions.map((q) => (
                    <article key={q.id} className="py-5">
                      <div className="mb-1.5 flex flex-wrap items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span className="font-mono text-xs font-semibold text-text-3">
                            {q.code}
                          </span>
                          <span className="text-xs font-medium text-text-3">{q.phase}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onJumpToQuestion(q.id)}
                          className="inline-flex items-center gap-1 text-[13px] font-semibold text-clay-text underline decoration-clay-text/40 underline-offset-4 hover:decoration-clay-text"
                        >
                          Open question
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <h3 className="font-editorial mb-1.5 text-lg font-semibold text-ink">
                        {q.title}
                      </h3>

                      <p className="text-[14.5px] leading-relaxed text-text-2">
                        {q.improvementPlan}
                      </p>

                      <details className="mt-3">
                        <summary className="cursor-pointer text-[13px] font-semibold text-text-2 select-none hover:text-ink">
                          Risk rules and source links
                        </summary>
                        <div className="mt-3 space-y-3 rounded-xl border border-line bg-sunken p-4">
                          <div className="space-y-2">
                            {q.riskRules.map((rule, idx) => (
                              <div
                                key={idx}
                                className="flex items-center justify-between gap-3 text-xs"
                              >
                                <span className="font-mono text-text-2">
                                  {formatRuleCondition(rule.condition, q)}
                                </span>
                                <RiskPill risk={rule.risk} />
                              </div>
                            ))}
                          </div>

                          <div className="flex flex-wrap gap-3 border-t border-line-strong pt-3">
                            {q.sources.map((slug) => {
                              const src = SOURCE_META[slug];
                              if (!src) return null;
                              return (
                                <a
                                  key={slug}
                                  href={src.url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-clay-text underline decoration-clay-text/40 underline-offset-4 hover:decoration-clay-text"
                                >
                                  <span>{src.title}</span>
                                  <ExternalLink className="h-3.5 w-3.5" />
                                </a>
                              );
                            })}
                          </div>
                        </div>
                      </details>
                    </article>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
