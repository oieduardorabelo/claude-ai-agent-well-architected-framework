import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, CheckCircle2, Search } from 'lucide-react';
import { LENS } from '../data/lens';

interface PillarsScreenProps {
  initialPillarId?: string;
  onStartDiscovery: () => void;
  onJumpToQuestion: (qId: string) => void;
}

export function PillarsScreen({
  initialPillarId = 'ALL',
  onStartDiscovery,
  onJumpToQuestion,
}: PillarsScreenProps) {
  const [selectedPillarId, setSelectedPillarId] = useState<string>(initialPillarId);
  const [query, setQuery] = useState<string>('');

  useEffect(() => {
    setSelectedPillarId(initialPillarId);
  }, [initialPillarId]);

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
            item.description.toLowerCase().includes(q) ||
            item.phase.toLowerCase().includes(q) ||
            item.choices.some(
              (c) =>
                c.title.toLowerCase().includes(q) || c.description.toLowerCase().includes(q)
            )
          );
        }),
      }))
      .filter((p) => p.questions.length > 0);
  }, [selectedPillarId, query]);

  const totalMatches = filteredPillars.reduce((sum, p) => sum + p.questions.length, 0);

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-1 text-xs font-semibold tracking-widest text-[#BC5E3F] uppercase">
            Framework Reference
          </p>
          <h1 className="font-editorial text-3xl font-bold tracking-tight text-[#141413]">
            The Six Pillars
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#5E5D59]">
            Read through all six pillars, 30 questions, and best practices before running a
            discovery session with your team or client.
          </p>
        </div>

        <button
          type="button"
          onClick={onStartDiscovery}
          className="inline-flex items-center gap-2 rounded-lg bg-[#D97757] px-4 py-2 text-xs font-medium text-white shadow-xs transition hover:bg-[#BC5E3F]"
        >
          <span>Start discovery</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Search + Pillar Filter */}
      <div className="mb-8 space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#8A877F]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pillars, questions, or best practices..."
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

      {/* Grouped Pillars & Questions */}
      {filteredPillars.length === 0 ? (
        <div className="rounded-xl border border-[#E5E1D6] bg-white p-8 text-center text-sm text-[#6B6963]">
          No questions matched your search.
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
                  <p className="mt-0.5 text-xs text-[#6B6963]">{pillar.description}</p>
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
                          Assess in discovery
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <h3 className="font-editorial mb-1.5 text-base font-bold text-[#141413]">
                        {q.title}
                      </h3>
                      <p className="mb-4 text-xs leading-relaxed text-[#5E5D59]">{q.description}</p>

                      <ul className="space-y-2 border-t border-[#F2EFE8] pt-3">
                        {q.choices.map((c, idx) => (
                          <li key={c.id} className="flex items-start gap-2.5 text-xs">
                            <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8A877F]" />
                            <div>
                              <span className="font-medium text-[#141413]">
                                <span className="mr-1 font-mono text-[11px] text-[#8A877F]">
                                  BP{idx + 1}
                                </span>
                                {c.title}
                              </span>
                              <p className="mt-0.5 text-[#6B6963]">{c.description}</p>
                            </div>
                          </li>
                        ))}
                      </ul>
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
