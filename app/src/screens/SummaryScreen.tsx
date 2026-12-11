import { useState } from 'react';
import { ArrowUpRight, FileText, Printer, SlidersHorizontal } from 'lucide-react';
import { LENS, Pillar, Question, RiskLevel } from '../data/lens';
import {
  DiscoveryState,
  OverallStats,
  QuestionAnswer,
  emptyAnswer,
  evaluateQuestionRisk,
} from '../utils/risk';
import { RiskPill } from '../components/RiskPill';

interface SummaryScreenProps {
  state: DiscoveryState;
  stats: OverallStats;
  onJumpToQuestion: (qId: string) => void;
  onOpenSessionDetails: () => void;
  onExportMarkdown: () => void;
}

type BacklogTab = 'HIGH_RISK' | 'MEDIUM_RISK' | 'ALL';

export function SummaryScreen({
  state,
  stats,
  onJumpToQuestion,
  onOpenSessionDetails,
  onExportMarkdown,
}: SummaryScreenProps) {
  const [tab, setTab] = useState<BacklogTab>('HIGH_RISK');

  const items: Array<{ pillar: Pillar; question: Question; risk: RiskLevel; ans: QuestionAnswer }> = [];
  for (const pillar of LENS.pillars) {
    for (const question of pillar.questions) {
      const ans = state.answers[question.id] ?? emptyAnswer();
      const risk = evaluateQuestionRisk(question, ans);
      items.push({ pillar, question, risk, ans });
    }
  }

  const highItems = items.filter((i) => i.risk === 'HIGH_RISK');
  const medItems = items.filter((i) => i.risk === 'MEDIUM_RISK');
  const reviewedItems = items.filter((i) => i.risk !== 'UNANSWERED');

  const visibleItems =
    tab === 'HIGH_RISK' ? highItems : tab === 'MEDIUM_RISK' ? medItems : reviewedItems;

  let gateTitle = 'Discovery in progress';
  let gateBody = `${stats.total - stats.answered} questions are still open. Finish the review to see the final recommendation.`;
  if (stats.answered === stats.total && stats.high === 0 && stats.med <= 3) {
    gateTitle = 'Ready to move forward';
    gateBody = 'No high risk issues found. You can move to the next phase and track the remaining medium risk items.';
  } else if (stats.high > 0) {
    gateTitle = `Fix ${stats.high} high risk issue${stats.high > 1 ? 's' : ''} first`;
    gateBody = 'Assign owners and dates to the high risk items before starting a full build or going live.';
  } else if (stats.answered > 0 && stats.med > 0) {
    gateTitle = `Mostly ready (${stats.med} medium risk item${stats.med > 1 ? 's' : ''})`;
    gateBody = 'No high risk blockers found. Track the medium risk items in your backlog as you build.';
  }

  const m = state.meta;

  return (
    <div className="mx-auto max-w-4xl px-6 py-10">
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="mb-1 text-xs font-semibold tracking-widest text-[#BC5E3F] uppercase">
            Executive Readout
          </p>
          <h1 className="font-editorial text-3xl font-bold tracking-tight text-[#141413]">
            {m.workload || 'Claude AI Agent Well-Architected Framework'}
          </h1>
          <p className="mt-1 text-xs text-[#6B6963]">
            {[m.client, m.type, m.stage, m.dri ? `DRI: ${m.dri}` : '', m.date]
              .filter(Boolean)
              .join(' / ')}
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenSessionDetails}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCD7CA] bg-white px-3 py-2 text-xs font-medium text-[#141413] hover:bg-[#F4F2EC]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#6B6963]" />
            Session details
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#DCD7CA] bg-white px-3.5 py-2 text-xs font-medium text-[#141413] hover:bg-[#F4F2EC]"
          >
            <Printer className="h-3.5 w-3.5 text-[#6B6963]" />
            Print / PDF
          </button>
          <button
            type="button"
            onClick={onExportMarkdown}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#D97757] px-3.5 py-2 text-xs font-medium text-white hover:bg-[#BC5E3F]"
          >
            <FileText className="h-3.5 w-3.5" />
            Export Report (.md)
          </button>
        </div>
      </div>

      {/* Serene KPI Row */}
      <div className="mb-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <div className="rounded-xl border border-[#E5E1D6] bg-white p-5">
          <div className="text-[11px] font-semibold tracking-wider text-[#8A877F] uppercase">
            Readiness
          </div>
          <div className="font-editorial mt-1 text-3xl font-bold text-[#141413]">
            {stats.readinessPct}%
          </div>
          <div className="mt-0.5 text-xs text-[#6B6963]">
            {stats.answered} of {stats.total} reviewed
          </div>
        </div>
        <div className="rounded-xl border border-[#E5E1D6] bg-white p-5">
          <div className="text-[11px] font-semibold tracking-wider text-[#8A877F] uppercase">
            High Risk
          </div>
          <div className="font-editorial mt-1 text-3xl font-bold text-[#C53929]">{stats.high}</div>
          <div className="mt-0.5 text-xs text-[#6B6963]">Gate blockers</div>
        </div>
        <div className="rounded-xl border border-[#E5E1D6] bg-white p-5">
          <div className="text-[11px] font-semibold tracking-wider text-[#8A877F] uppercase">
            Medium Risk
          </div>
          <div className="font-editorial mt-1 text-3xl font-bold text-[#B45309]">{stats.med}</div>
          <div className="mt-0.5 text-xs text-[#6B6963]">Backlog items</div>
        </div>
        <div className="rounded-xl border border-[#E5E1D6] bg-white p-5">
          <div className="text-[11px] font-semibold tracking-wider text-[#8A877F] uppercase">
            Passing
          </div>
          <div className="font-editorial mt-1 text-3xl font-bold text-[#1E7E4E]">{stats.ok}</div>
          <div className="mt-0.5 text-xs text-[#6B6963]">{stats.na} marked N/A</div>
        </div>
      </div>

      {/* Phase-Gate Recommendation */}
      <div className="mb-8 rounded-xl border border-[#E5E1D6] border-l-4 border-l-[#D97757] bg-white px-5 py-4">
        <h2 className="font-editorial text-lg font-bold text-[#141413]">{gateTitle}</h2>
        <p className="mt-1 text-xs leading-relaxed text-[#5E5D59]">{gateBody}</p>
      </div>

      {/* Pillar Health Breakdown */}
      <section className="mb-8 rounded-xl border border-[#E5E1D6] bg-white p-6">
        <h2 className="font-editorial mb-4 text-lg font-bold text-[#141413]">
          Pillar Health
        </h2>
        <div className="divide-y divide-[#F0ECE2]">
          {LENS.pillars.map((p, idx) => {
            const ps = stats.byPillar[p.id];
            return (
              <div
                key={p.id}
                className="grid grid-cols-1 items-center gap-3 py-3 sm:grid-cols-[240px_1fr_130px]"
              >
                <button
                  type="button"
                  onClick={() => onJumpToQuestion(p.questions[0].id)}
                  className="text-left text-xs font-semibold text-[#141413] hover:text-[#BC5E3F]"
                >
                  {idx + 1}. {p.name}
                </button>
                <div className="flex h-2 overflow-hidden rounded-full bg-[#F0ECE2]">
                  <div className="bg-[#1E7E4E]" style={{ width: `${(ps.ok / ps.total) * 100}%` }} />
                  <div className="bg-[#D97706]" style={{ width: `${(ps.med / ps.total) * 100}%` }} />
                  <div className="bg-[#C53929]" style={{ width: `${(ps.high / ps.total) * 100}%` }} />
                  <div className="bg-[#C4C0B6]" style={{ width: `${(ps.na / ps.total) * 100}%` }} />
                </div>
                <div className="text-right text-[11px] text-[#6B6963]">
                  {ps.high} high, {ps.med} med, {ps.ok} ok
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Tabbed Remediation Backlog */}
      <section className="rounded-xl border border-[#E5E1D6] bg-white p-6">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-editorial text-lg font-bold text-[#141413]">
            Remediation Backlog
          </h2>
          <div className="no-print flex rounded-lg border border-[#E5E1D6] bg-[#FAF9F5] p-0.5 text-xs font-medium">
            {(
              [
                { id: 'HIGH_RISK', label: `High Risk (${highItems.length})` },
                { id: 'MEDIUM_RISK', label: `Medium Risk (${medItems.length})` },
                { id: 'ALL', label: `All Reviewed (${reviewedItems.length})` },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`rounded-md px-3 py-1 transition ${
                  tab === t.id ? 'bg-white text-[#141413] shadow-2xs' : 'text-[#6B6963]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {visibleItems.length === 0 ? (
          <p className="py-6 text-center text-xs text-[#8A877F]">
            No items in this category yet.
          </p>
        ) : (
          <div className="space-y-3">
            {visibleItems.map(({ pillar, question, risk, ans }) => {
              const unmet = question.choices.filter((c) => !ans.checked.includes(c.id));
              return (
                <div
                  key={question.id}
                  className="rounded-xl border border-[#E5E1D6] bg-[#FAF9F5]/70 p-4"
                >
                  <div className="mb-1.5 flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-[#6B6963]">
                        {question.code}
                      </span>
                      <span className="text-sm font-semibold text-[#141413]">
                        {question.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <RiskPill risk={risk} />
                      <button
                        type="button"
                        onClick={() => onJumpToQuestion(question.id)}
                        className="no-print inline-flex items-center gap-0.5 text-xs font-medium text-[#BC5E3F] hover:underline"
                      >
                        Edit
                        <ArrowUpRight className="h-3 w-3" />
                      </button>
                    </div>
                  </div>

                  <p className="mb-2 text-[11px] text-[#7C7A74]">
                    {pillar.name}, {question.phase}
                    {ans.owner ? `, Owner: ${ans.owner}` : ''}
                  </p>

                  {(risk === 'HIGH_RISK' || risk === 'MEDIUM_RISK') && (
                    <p className="text-xs leading-relaxed text-[#4A4843]">
                      <strong className="font-semibold text-[#141413]">Action: </strong>
                      {question.improvementPlan}
                    </p>
                  )}

                  {(risk === 'HIGH_RISK' || risk === 'MEDIUM_RISK') && unmet.length > 0 && (
                    <p className="mt-1.5 text-[11.5px] text-[#6B6963]">
                      <strong className="font-medium text-[#4A4843]">Missing items: </strong>
                      {unmet.map((u) => u.title).join(', ')}
                    </p>
                  )}

                  {ans.notes && (
                    <div className="mt-2.5 rounded-lg border border-[#E5E1D6] bg-white px-3 py-2 text-xs text-[#4A4843]">
                      <span className="font-medium text-[#141413]">Notes: </span>
                      {ans.notes}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
