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
    <div className="mx-auto max-w-4xl px-6 py-10">
      <div className="mb-8">
        <p className="mb-1 text-xs font-semibold tracking-widest text-[#BC5E3F] uppercase">
          Reference Playbook
        </p>
        <h1 className="font-editorial text-3xl font-bold tracking-tight text-[#141413]">
          Field Guidance
        </h1>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#5E5D59]">
          Practical advice, risk rules, and source links for every question in the framework.
        </p>
      </div>

      {/* Search + Pillar Filter */}
      <div className="mb-8 space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8A877F]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search guidance by topic, code, or phase..."
            className="w-full rounded-xl border border-[#DCD7CA] bg-white py-2.5 pr-4 pl-10 text-sm text-[#141413] placeholder:text-[#A39F96] focus:border-[#D97757] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedPillarId('ALL')}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
              selectedPillarId === 'ALL'
                ? 'border-[#141413] bg-[#141413] text-white'
                : 'border-[#E5E1D6] bg-white text-[#5E5D59] hover:border-[#CFC9BA]'
            }`}
          >
            All pillars ({totalMatches})
          </button>
          {LENS.pillars.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedPillarId(p.id)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition ${
                selectedPillarId === p.id
                  ? 'border-[#141413] bg-[#141413] text-white'
                  : 'border-[#E5E1D6] bg-white text-[#5E5D59] hover:border-[#CFC9BA]'
              }`}
            >
              {idx + 1}. {p.name}
            </button>
          ))}
        </div>
      </div>

      {/* Grouped Guidance Cards */}
      {filteredPillars.length === 0 ? (
        <div className="rounded-xl border border-[#E5E1D6] bg-white p-8 text-center text-sm text-[#6B6963]">
          No guidance matched your search.
        </div>
      ) : (
        <div className="space-y-10">
          {filteredPillars.map((pillar) => {
            const pillarNumber = LENS.pillars.findIndex((p) => p.id === pillar.id) + 1;
            return (
              <section key={pillar.id}>
                <div className="mb-3">
                  <span className="font-mono text-xs font-semibold text-[#BC5E3F]">
                    Pillar 0{pillarNumber}
                  </span>
                  <h2 className="font-editorial text-xl font-bold text-[#141413]">
                    {pillar.name}
                  </h2>
                </div>

                <div className="space-y-3">
                  {pillar.questions.map((q) => (
                    <article
                      key={q.id}
                      className="rounded-xl border border-[#E5E1D6] bg-white p-5 shadow-2xs"
                    >
                      <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-semibold text-[#6B6963]">
                            {q.code}
                          </span>
                          <span className="text-xs text-[#8A877F]">{q.phase}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onJumpToQuestion(q.id)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#BC5E3F] hover:underline"
                        >
                          Open question
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <h3 className="font-editorial mb-2 text-base font-bold text-[#141413]">
                        {q.title}
                      </h3>

                      <p className="text-sm leading-relaxed text-[#4A4843]">{q.improvementPlan}</p>

                      <details className="mt-3 border-t border-[#F2EFE8] pt-3">
                        <summary className="cursor-pointer text-xs font-medium text-[#6B6963] select-none hover:text-[#141413]">
                          Risk rules and source links
                        </summary>
                        <div className="mt-3 space-y-3">
                          <div className="space-y-1.5 rounded-lg bg-[#FAF9F5] p-3">
                            {q.riskRules.map((rule, idx) => (
                              <div
                                key={idx}
                                className="flex items-center justify-between gap-3 text-xs"
                              >
                                <span className="font-mono text-[#4A4843]">
                                  {formatRuleCondition(rule.condition, q)}
                                </span>
                                <RiskPill risk={rule.risk} />
                              </div>
                            ))}
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {q.sources.map((slug) => {
                              const src = SOURCE_META[slug];
                              if (!src) return null;
                              return (
                                <a
                                  key={slug}
                                  href={src.url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E1D6] bg-[#FAF9F5] px-2.5 py-1 text-xs text-[#4A4843] transition hover:border-[#D97757] hover:text-[#141413]"
                                >
                                  <span>{src.title}</span>
                                  <ExternalLink className="h-3 w-3 text-[#8A877F]" />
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
