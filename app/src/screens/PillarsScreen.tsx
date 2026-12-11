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
    <div className="mx-auto max-w-4xl px-6 py-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-1.5 text-xs font-semibold tracking-wider text-clay-text uppercase">
            Framework Reference
          </p>
          <h1 className="font-editorial text-[32px] font-semibold tracking-tight text-ink">
            The Six Pillars
          </h1>
          <p className="mt-1.5 max-w-2xl text-[15px] leading-relaxed text-text-2">
            Read through all six pillars, 30 questions, and best practices before running a
            discovery session with your team or client.
          </p>
        </div>

        <button
          type="button"
          onClick={onStartDiscovery}
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-ink px-4 text-sm font-semibold text-white shadow-xs transition hover:bg-ink-hover"
        >
          <span>Start discovery</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      {/* Search + Pillar Filter */}
      <div className="mb-10 space-y-3">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-text-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pillars, questions, or best practices..."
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

      {/* Grouped Pillars & Questions */}
      {filteredPillars.length === 0 ? (
        <div className="border-t border-line py-10 text-center text-sm text-text-3">
          No questions matched your search.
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
                    <article key={q.id} className="py-6">
                      <div className="mb-2 flex flex-wrap items-start justify-between gap-2">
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
                          Assess in discovery
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <h3 className="font-editorial mb-1.5 text-xl font-semibold text-ink">
                        {q.title}
                      </h3>
                      <p className="mb-4 text-[14.5px] leading-relaxed text-text-2">
                        {q.description}
                      </p>

                      <ul className="space-y-2.5 pl-1">
                        {q.choices.map((c, idx) => (
                          <li key={c.id} className="flex items-start gap-2.5 text-[13.5px]">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-control" />
                            <div>
                              <span className="font-semibold text-ink">
                                <span className="mr-1.5 font-mono text-xs font-medium text-text-3">
                                  BP{idx + 1}
                                </span>
                                {c.title}
                              </span>
                              <p className="mt-0.5 text-[13.5px] text-text-2">{c.description}</p>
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
