import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  MessageSquare,
  Ban,
  MinusCircle,
} from 'lucide-react';
import { ALL_QUESTIONS, LENS } from '../data/lens';
import {
  DiscoveryState,
  OverallStats,
  emptyAnswer,
  evaluateQuestionRisk,
} from '../utils/risk';
import { RiskDot, RiskPill } from '../components/RiskPill';
import { GuidanceDrawer } from '../components/GuidanceDrawer';

interface DiscoveryScreenProps {
  state: DiscoveryState;
  stats: OverallStats;
  onSelectQuestion: (qId: string) => void;
  onToggleChoice: (qId: string, cId: string) => void;
  onToggleNone: (qId: string) => void;
  onToggleNa: (qId: string) => void;
  onUpdateNote: (qId: string, field: 'notes' | 'owner', val: string) => void;
  onGoSummary: () => void;
}

export function DiscoveryScreen({
  state,
  stats,
  onSelectQuestion,
  onToggleChoice,
  onToggleNone,
  onToggleNa,
  onUpdateNote,
  onGoSummary,
}: DiscoveryScreenProps) {
  const currentIdx = Math.max(
    0,
    ALL_QUESTIONS.findIndex((item) => item.question.id === state.activeQuestionId)
  );
  const current = ALL_QUESTIONS[currentIdx];
  const { pillar, pillarIndex, question } = current;
  const ans = state.answers[question.id] ?? emptyAnswer();
  const risk = evaluateQuestionRisk(question, ans);

  const [expandedPillarId, setExpandedPillarId] = useState<string>(pillar.id);
  const [notesOpen, setNotesOpen] = useState<boolean>(false);
  const [guidanceOpen, setGuidanceOpen] = useState<boolean>(false);

  useEffect(() => {
    setExpandedPillarId(pillar.id);
  }, [pillar.id]);

  useEffect(() => {
    setNotesOpen(Boolean(ans.notes || ans.owner));
  }, [question.id]);

  const goPrev = () => {
    if (currentIdx > 0) {
      onSelectQuestion(ALL_QUESTIONS[currentIdx - 1].question.id);
    }
  };

  const goNext = () => {
    if (currentIdx < ALL_QUESTIONS.length - 1) {
      onSelectQuestion(ALL_QUESTIONS[currentIdx + 1].question.id);
    } else {
      onGoSummary();
    }
  };

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.altKey && e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.altKey && e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [currentIdx]);

  const pct = Math.round((stats.answered / stats.total) * 100);

  return (
    <div className="mx-auto flex min-h-[calc(100vh-108px)] max-w-[1380px]">
      {/* Sunken Left Pillar Rail */}
      <aside className="no-print hidden w-72 shrink-0 border-r border-line-strong bg-sunken px-4 py-6 lg:block">
        <div className="mb-6 px-2">
          <div className="mb-2 flex items-center justify-between text-xs font-medium text-text-2">
            <span>Progress</span>
            <span className="tabular font-mono">
              {stats.answered}/{stats.total} ({pct}%)
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-hover">
            <div
              className="h-full rounded-full bg-clay transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        <nav className="space-y-1">
          {LENS.pillars.map((p, pIdx) => {
            const isExpanded = expandedPillarId === p.id;
            const ps = stats.byPillar[p.id];
            const isCurrentPillar = p.id === pillar.id;

            return (
              <div key={p.id}>
                <button
                  type="button"
                  onClick={() => setExpandedPillarId(isExpanded ? '' : p.id)}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-[13px] transition ${
                    isCurrentPillar
                      ? 'border border-line-strong bg-surface font-semibold text-ink shadow-xs'
                      : 'border border-transparent font-medium text-text-2 hover:bg-hover hover:text-ink'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-1.5">
                    {isExpanded ? (
                      <ChevronDown className="h-3.5 w-3.5 shrink-0 text-text-3" />
                    ) : (
                      <ChevronRight className="h-3.5 w-3.5 shrink-0 text-text-3" />
                    )}
                    <span className="truncate">
                      {pIdx + 1}. {p.name}
                    </span>
                  </span>
                  <span className="tabular shrink-0 font-mono text-xs text-text-3">
                    {ps.answered}/{ps.total}
                  </span>
                </button>

                {isExpanded && (
                  <div className="mt-1 mb-2 space-y-0.5 pl-3">
                    {p.questions.map((q) => {
                      const qRisk = evaluateQuestionRisk(q, state.answers[q.id]);
                      const isActive = q.id === question.id;
                      return (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => onSelectQuestion(q.id)}
                          className={`flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-[13px] transition ${
                            isActive
                              ? 'border border-clay/40 bg-clay-tint font-semibold text-ink'
                              : 'border border-transparent text-text-2 hover:bg-hover hover:text-ink'
                          }`}
                        >
                          <RiskDot risk={qRisk} />
                          <span className="shrink-0 whitespace-nowrap font-mono text-xs text-text-3">
                            {q.code}
                          </span>
                          <span className="min-w-0 truncate">{q.title}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
      </aside>

      {/* Focused Question Canvas */}
      <main className="flex flex-1 flex-col px-6 py-7 sm:px-12 sm:py-9">
        <div className="mx-auto w-full max-w-[760px]">
          {/* Top Question Stepper */}
          <div className="no-print mb-7 flex items-center justify-between border-b border-line pb-4">
            <button
              type="button"
              onClick={goPrev}
              disabled={currentIdx === 0}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-4 text-[13px] font-semibold text-ink shadow-xs transition hover:border-control disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ArrowLeft className="h-4 w-4" />
              Previous
            </button>

            <span className="tabular font-mono text-xs font-medium text-text-3">
              Question {currentIdx + 1} of {ALL_QUESTIONS.length}
            </span>

            <button
              type="button"
              onClick={goNext}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-ink px-4 text-[13px] font-semibold text-white shadow-xs transition hover:bg-ink-hover"
            >
              <span>
                {currentIdx === ALL_QUESTIONS.length - 1 ? 'View Summary' : 'Next Question'}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Question Header */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-text-3">
              <span className="font-semibold text-clay-text">
                Pillar {pillarIndex + 1}: {pillar.name}
              </span>
              <span className="font-mono font-medium">({question.code})</span>
              <span>{question.phase}</span>
            </div>
            <RiskPill risk={risk} />
          </div>

          {/* Question Title & Intent */}
          <h1 className="font-editorial mb-3 text-[26px] font-semibold leading-[1.25] tracking-tight text-ink sm:text-[30px]">
            {question.title}
          </h1>
          <p className="mb-7 text-[15px] leading-[1.6] text-text-2">{question.description}</p>

          {/* Raised White Best-Practice Choices */}
          <div className="space-y-3">
            {question.choices.map((c, idx) => {
              const checked = ans.checked.includes(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onToggleChoice(question.id, c.id)}
                  className={`group flex w-full items-start gap-3.5 rounded-xl border px-4 py-4 text-left transition ${
                    checked
                      ? 'border-[1.5px] border-success bg-success-bg shadow-xs'
                      : 'border-line-strong bg-surface shadow-xs hover:border-control hover:shadow-sm'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[5px] border-[1.5px] transition ${
                      checked
                        ? 'border-success bg-success text-white'
                        : 'border-control bg-surface group-hover:border-ink'
                    }`}
                  >
                    {checked && <Check className="h-3.5 w-3.5 stroke-[2.75]" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[14.5px] font-semibold leading-snug text-ink">
                      <span className="mr-2 font-mono text-xs font-medium text-text-3">
                        BP{idx + 1}
                      </span>
                      {c.title}
                    </div>
                    <p className="mt-1 text-[13.5px] leading-[1.55] text-text-2">
                      {c.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Clear Secondary Controls */}
          <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleNone(question.id)}
                className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3.5 text-[13px] font-medium shadow-xs transition ${
                  ans.none
                    ? 'border-danger bg-danger-bg font-semibold text-danger'
                    : 'border-line-strong bg-surface text-ink hover:border-control'
                }`}
              >
                <Ban className="h-3.5 w-3.5" />
                None apply yet
              </button>

              <button
                type="button"
                onClick={() => onToggleNa(question.id)}
                className={`inline-flex h-9 items-center gap-1.5 rounded-lg border px-3.5 text-[13px] font-medium shadow-xs transition ${
                  ans.na
                    ? 'border-ink bg-sunken font-semibold text-ink'
                    : 'border-line-strong bg-surface text-ink hover:border-control'
                }`}
              >
                <MinusCircle className="h-3.5 w-3.5" />
                Not Applicable
              </button>
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setNotesOpen((v) => !v)}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-3.5 text-[13px] font-medium text-ink shadow-xs transition hover:border-control"
              >
                <MessageSquare className="h-3.5 w-3.5 text-text-2" />
                <span>{ans.notes || ans.owner ? 'Edit Notes' : 'Add Notes'}</span>
              </button>

              <button
                type="button"
                onClick={() => setGuidanceOpen(true)}
                className="inline-flex h-9 items-center gap-1.5 text-[13.5px] font-semibold text-clay-text underline decoration-clay-text/40 underline-offset-4 transition hover:decoration-clay-text"
              >
                <BookOpen className="h-4 w-4" />
                <span>Field Guidance</span>
              </button>
            </div>
          </div>

          {/* Expandable Client Notes & Owner */}
          {notesOpen && (
            <div className="mt-4 grid grid-cols-1 gap-4 rounded-xl border border-line-strong bg-surface p-4 shadow-xs sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold text-text-2">
                  Client Discovery Notes &amp; Evidence
                </label>
                <textarea
                  rows={2}
                  value={ans.notes}
                  onChange={(e) => onUpdateNote(question.id, 'notes', e.target.value)}
                  placeholder="Capture current state, constraints, or why N/A..."
                  className="w-full resize-y rounded-lg border border-control bg-surface px-3 py-2 text-sm text-ink placeholder:text-placeholder"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-text-2">
                  Action Owner
                </label>
                <input
                  type="text"
                  value={ans.owner}
                  onChange={(e) => onUpdateNote(question.id, 'owner', e.target.value)}
                  placeholder="e.g., Security Lead"
                  className="w-full rounded-lg border border-control bg-surface px-3 py-2 text-sm text-ink placeholder:text-placeholder"
                />
              </div>
            </div>
          )}
        </div>
      </main>

      <GuidanceDrawer
        question={question}
        open={guidanceOpen}
        onClose={() => setGuidanceOpen(false)}
      />
    </div>
  );
}
