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

  // Keep active pillar expanded in the left rail when navigating
  useEffect(() => {
    setExpandedPillarId(pillar.id);
  }, [pillar.id]);

  // Show notes automatically only if the question already has notes/owner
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

  // Subtle keyboard navigation (Alt + Left/Right)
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
    <div className="mx-auto flex min-h-[calc(100vh-57px)] max-w-[1380px]">
      {/* Quiet Left Pillar Rail */}
      <aside className="no-print hidden w-68 shrink-0 border-r border-[#E6E2D8] bg-[#F6F4EE]/70 px-4 py-6 lg:block">
        {/* Minimal progress bar */}
        <div className="mb-6 px-2">
          <div className="mb-1.5 flex items-center justify-between text-[11px] font-medium text-[#6B6963]">
            <span>Progress</span>
            <span>
              {stats.answered} / {stats.total} ({pct}%)
            </span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-[#E5E1D6]">
            <div
              className="h-full rounded-full bg-[#D97757] transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>

        {/* Clean 6-pillar accordion */}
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
                  className={`flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-2 text-left text-xs transition ${
                    isCurrentPillar
                      ? 'bg-white font-semibold text-[#141413] shadow-2xs'
                      : 'font-medium text-[#4A4843] hover:bg-[#EFECE3]'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-1.5">
                    {isExpanded ? (
                      <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[#8A877F]" />
                    ) : (
                      <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[#8A877F]" />
                    )}
                    <span className="truncate">
                      {pIdx + 1}. {p.name}
                    </span>
                  </span>
                  <span className="shrink-0 text-[11px] text-[#8A877F]">
                    {ps.answered}/{ps.total}
                  </span>
                </button>

                {isExpanded && (
                  <div className="mt-1 mb-2 space-y-0.5 pl-4">
                    {p.questions.map((q) => {
                      const qRisk = evaluateQuestionRisk(q, state.answers[q.id]);
                      const isActive = q.id === question.id;
                      return (
                        <button
                          key={q.id}
                          type="button"
                          onClick={() => onSelectQuestion(q.id)}
                          className={`flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs transition ${
                            isActive
                              ? 'bg-[#FBF0EC] font-medium text-[#141413]'
                              : 'text-[#6B6963] hover:bg-[#EFECE3]/70 hover:text-[#141413]'
                          }`}
                        >
                          <RiskDot risk={qRisk} />
                          <span className="font-mono text-[11px] text-[#8A877F]">{q.code}</span>
                          <span className="truncate">{q.title}</span>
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

      {/* Calm, Focused Question Canvas */}
      <main className="flex flex-1 flex-col justify-between px-6 py-8 sm:px-12 sm:py-10">
        <div className="mx-auto w-full max-w-[740px]">
          {/* Quiet Question Header */}
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#7C7A74]">
              <span className="font-medium text-[#BC5E3F]">
                Pillar {pillarIndex + 1}: {pillar.name}
              </span>
              <span>·</span>
              <span className="font-mono">{question.code}</span>
              <span>·</span>
              <span>{question.phase}</span>
            </div>
            <RiskPill risk={risk} />
          </div>

          {/* Question Title & Intent */}
          <h1 className="font-editorial mb-3 text-2xl font-bold leading-snug tracking-tight text-[#141413] sm:text-[28px]">
            {question.title}
          </h1>
          <p className="mb-8 text-[14.5px] leading-relaxed text-[#5E5D59]">
            {question.description}
          </p>

          {/* Spacious, Clean Best-Practice Choices */}
          <div className="space-y-2.5">
            {question.choices.map((c, idx) => {
              const checked = ans.checked.includes(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => onToggleChoice(question.id, c.id)}
                  className={`group flex w-full items-start gap-3.5 rounded-xl border px-4 py-3.5 text-left transition ${
                    checked
                      ? 'border-[#1E7E4E]/40 bg-[#EDF7F1]/70'
                      : 'border-[#E5E1D6] bg-white hover:border-[#CFC9BA]'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                      checked
                        ? 'border-[#1E7E4E] bg-[#1E7E4E] text-white'
                        : 'border-[#CFC9BA] bg-[#FAF9F5] group-hover:border-[#9E998D]'
                    }`}
                  >
                    {checked && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium text-[#141413]">
                      <span className="mr-1.5 font-mono text-xs text-[#8A877F]">BP{idx + 1}</span>
                      {c.title}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#6B6963]">{c.description}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Quiet Secondary Controls (Progressive Disclosure) */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#ECE8DD] pt-5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => onToggleNone(question.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                  ans.none
                    ? 'border-[#F4C7C2] bg-[#FDF2F0] text-[#B42318]'
                    : 'border-[#E5E1D6] bg-white text-[#5E5D59] hover:bg-[#F4F2EC]'
                }`}
              >
                <Ban className="h-3.5 w-3.5" />
                None apply yet
              </button>

              <button
                type="button"
                onClick={() => onToggleNa(question.id)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                  ans.na
                    ? 'border-[#CFC9BA] bg-[#EFECE3] text-[#141413]'
                    : 'border-[#E5E1D6] bg-white text-[#5E5D59] hover:bg-[#F4F2EC]'
                }`}
              >
                <MinusCircle className="h-3.5 w-3.5" />
                Not Applicable
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setNotesOpen((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                  notesOpen || ans.notes || ans.owner
                    ? 'border-[#DCD7CA] bg-[#F4F2EC] text-[#141413]'
                    : 'border-transparent text-[#6B6963] hover:bg-[#EFECE3] hover:text-[#141413]'
                }`}
              >
                <MessageSquare className="h-3.5 w-3.5" />
                <span>{ans.notes || ans.owner ? 'Notes (1)' : 'Add Notes'}</span>
              </button>

              <button
                type="button"
                onClick={() => setGuidanceOpen(true)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-transparent px-3 py-1.5 text-xs font-medium text-[#BC5E3F] transition hover:bg-[#FBF0EC]"
              >
                <BookOpen className="h-3.5 w-3.5" />
                <span>Field Guidance</span>
              </button>
            </div>
          </div>

          {/* Expandable Client Notes & Owner (only when opened) */}
          {notesOpen && (
            <div className="mt-4 grid grid-cols-1 gap-3 rounded-xl border border-[#E5E1D6] bg-white p-4 sm:grid-cols-3">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-[11px] font-medium text-[#6B6963]">
                  Client Discovery Notes &amp; Evidence
                </label>
                <textarea
                  rows={2}
                  value={ans.notes}
                  onChange={(e) => onUpdateNote(question.id, 'notes', e.target.value)}
                  placeholder="Capture current state, constraints, or why N/A..."
                  className="w-full resize-y rounded-lg border border-[#DCD7CA] bg-[#FAF9F5] px-3 py-2 text-xs text-[#141413] placeholder:text-[#A39F96] focus:border-[#D97757] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-medium text-[#6B6963]">
                  Action Owner
                </label>
                <input
                  type="text"
                  value={ans.owner}
                  onChange={(e) => onUpdateNote(question.id, 'owner', e.target.value)}
                  placeholder="e.g., Security Lead"
                  className="w-full rounded-lg border border-[#DCD7CA] bg-[#FAF9F5] px-3 py-2 text-xs text-[#141413] placeholder:text-[#A39F96] focus:border-[#D97757] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          )}
        </div>

        {/* Clean Bottom Stepper */}
        <footer className="no-print mx-auto mt-12 flex w-full max-w-[740px] items-center justify-between border-t border-[#E6E2D8] pt-5">
          <button
            type="button"
            onClick={goPrev}
            disabled={currentIdx === 0}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCD7CA] bg-white px-4 py-2 text-xs font-medium text-[#141413] transition hover:bg-[#F4F2EC] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Previous
          </button>

          <span className="text-xs text-[#8A877F]">
            Question {currentIdx + 1} of {ALL_QUESTIONS.length}
          </span>

          <button
            type="button"
            onClick={goNext}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#141413] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#2C2B29]"
          >
            <span>
              {currentIdx === ALL_QUESTIONS.length - 1 ? 'View Summary' : 'Next Question'}
            </span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </footer>
      </main>

      <GuidanceDrawer
        question={question}
        open={guidanceOpen}
        onClose={() => setGuidanceOpen(false)}
      />
    </div>
  );
}
