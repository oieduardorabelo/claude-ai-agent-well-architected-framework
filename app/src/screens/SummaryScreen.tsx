import { useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  FileText,
  Printer,
  SlidersHorizontal,
} from 'lucide-react';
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

  let gateTone: 'neutral' | 'high' | 'med' | 'ok' = 'neutral';
  let gateTitle = 'Discovery in progress';
  let gateBody = `${stats.total - stats.answered} questions are still open. Finish the review to see the final recommendation.`;
  if (stats.answered === stats.total && stats.high === 0 && stats.med <= 3) {
    gateTone = 'ok';
    gateTitle = 'Ready to move forward';
    gateBody =
      'No high risk issues found. You can move to the next phase and track the remaining medium risk items.';
  } else if (stats.high > 0) {
    gateTone = 'high';
    gateTitle = `Fix ${stats.high} high risk issue${stats.high > 1 ? 's' : ''} first`;
    gateBody =
      'Assign owners and dates to the high risk items before starting a full build or going live.';
  } else if (stats.answered > 0 && stats.med > 0) {
    gateTone = 'med';
    gateTitle = `Mostly ready (${stats.med} medium risk item${stats.med > 1 ? 's' : ''})`;
    gateBody = 'No high risk blockers found. Track the medium risk items in your backlog as you build.';
  }

  const bannerStyles = {
    neutral: 'bg-[#F2EFE8] text-[#141413]',
    high: 'bg-[#F9ECEA] text-[#141413]',
    med: 'bg-[#FBF3E4] text-[#141413]',
    ok: 'bg-[#EAF5EE] text-[#141413]',
  }[gateTone];

  const BannerIcon =
    gateTone === 'high'
      ? AlertCircle
      : gateTone === 'ok'
        ? CheckCircle2
        : Clock;

  const iconColor = {
    neutral: 'text-[#6B6963]',
    high: 'text-[#B42318]',
    med: 'text-[#B45309]',
    ok: 'text-[#1E7E4E]',
  }[gateTone];

  const m = state.meta;

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      {/* Editorial Header */}
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-[#E6E2D8] pb-6">
        <div>
          <p className="mb-1.5 text-xs font-medium tracking-wider text-[#BC5E3F] uppercase">
            Executive Readout
          </p>
          <h1 className="font-editorial text-3xl font-bold tracking-tight text-[#141413]">
            {m.workload || 'Claude AI Agent Well-Architected Framework'}
          </h1>
          <p className="mt-1.5 text-xs text-[#6B6963]">
            {[m.client, m.type !== 'Not decided yet' ? m.type : '', m.stage, m.dri ? `Owner: ${m.dri}` : '', m.date]
              .filter(Boolean)
              .join('  /  ')}
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenSessionDetails}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#F2EFE8] px-3 py-2 text-xs font-medium text-[#141413] transition hover:bg-[#E8E4DA]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#6B6963]" />
            Session details
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#F2EFE8] px-3.5 py-2 text-xs font-medium text-[#141413] transition hover:bg-[#E8E4DA]"
          >
            <Printer className="h-3.5 w-3.5 text-[#6B6963]" />
            Print / PDF
          </button>
          <button
            type="button"
            onClick={onExportMarkdown}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#141413] px-3.5 py-2 text-xs font-medium text-white transition hover:bg-[#2C2B29]"
          >
            <FileText className="h-3.5 w-3.5" />
            Export Report (.md)
          </button>
        </div>
      </div>

      {/* Unified Stat Strip (no floating boxes) */}
      <div className="mb-8 grid grid-cols-2 divide-y divide-[#E6E2D8] border-b border-[#E6E2D8] pb-8 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
        <div className="py-2 sm:pr-6">
          <div className="text-[11px] font-medium tracking-wider text-[#7C7A74] uppercase">
            Readiness
          </div>
          <div className="font-editorial mt-1 text-4xl font-bold tracking-tight text-[#141413]">
            {stats.readinessPct}%
          </div>
          <div className="mt-1 text-xs text-[#6B6963]">
            {stats.answered} of {stats.total} reviewed
          </div>
        </div>
        <div className="py-2 sm:px-6">
          <div className="text-[11px] font-medium tracking-wider text-[#7C7A74] uppercase">
            High Risk
          </div>
          <div className="font-editorial mt-1 text-4xl font-bold tracking-tight text-[#C53929]">
            {stats.high}
          </div>
          <div className="mt-1 text-xs text-[#6B6963]">Gate blockers</div>
        </div>
        <div className="py-2 sm:px-6">
          <div className="text-[11px] font-medium tracking-wider text-[#7C7A74] uppercase">
            Medium Risk
          </div>
          <div className="font-editorial mt-1 text-4xl font-bold tracking-tight text-[#B45309]">
            {stats.med}
          </div>
          <div className="mt-1 text-xs text-[#6B6963]">Backlog items</div>
        </div>
        <div className="py-2 sm:pl-6">
          <div className="text-[11px] font-medium tracking-wider text-[#7C7A74] uppercase">
            Passing
          </div>
          <div className="font-editorial mt-1 text-4xl font-bold tracking-tight text-[#1E7E4E]">
            {stats.ok}
          </div>
          <div className="mt-1 text-xs text-[#6B6963]">{stats.na} marked N/A</div>
        </div>
      </div>

      {/* Clean Tonal Recommendation Banner (no thick left border) */}
      <div className={`mb-12 flex items-start gap-3.5 rounded-xl px-5 py-4 ${bannerStyles}`}>
        <BannerIcon className={`mt-0.5 h-5 w-5 shrink-0 ${iconColor}`} />
        <div>
          <h2 className="font-editorial text-lg font-bold text-[#141413]">{gateTitle}</h2>
          <p className="mt-0.5 text-sm leading-relaxed text-[#4A4843]">{gateBody}</p>
        </div>
      </div>

      {/* Open Pillar Health Section */}
      <section className="mb-12">
        <h2 className="font-editorial mb-4 text-xl font-bold text-[#141413]">Pillar Health</h2>
        <div className="divide-y divide-[#E8E4DA] border-t border-b border-[#E8E4DA]">
          {LENS.pillars.map((p, idx) => {
            const ps = stats.byPillar[p.id];
            return (
              <div
                key={p.id}
                className="grid grid-cols-1 items-center gap-3 py-3.5 sm:grid-cols-[240px_1fr_140px]"
              >
                <button
                  type="button"
                  onClick={() => onJumpToQuestion(p.questions[0].id)}
                  className="text-left text-sm font-medium text-[#141413] transition hover:text-[#BC5E3F]"
                >
                  <span className="mr-2 font-mono text-xs text-[#8A877F]">0{idx + 1}</span>
                  {p.name}
                </button>
                <div className="flex h-1.5 overflow-hidden rounded-full bg-[#EAE6DC]">
                  <div className="bg-[#1E7E4E]" style={{ width: `${(ps.ok / ps.total) * 100}%` }} />
                  <div className="bg-[#D97706]" style={{ width: `${(ps.med / ps.total) * 100}%` }} />
                  <div className="bg-[#C53929]" style={{ width: `${(ps.high / ps.total) * 100}%` }} />
                  <div className="bg-[#C4C0B6]" style={{ width: `${(ps.na / ps.total) * 100}%` }} />
                </div>
                <div className="text-right text-xs text-[#6B6963]">
                  {ps.high} high, {ps.med} med, {ps.ok} ok
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Open Remediation Backlog Section */}
      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-editorial text-xl font-bold text-[#141413]">Remediation Backlog</h2>
          <div className="no-print flex items-center gap-1 rounded-lg bg-[#F2EFE8] p-1 text-xs font-medium">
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
                  tab === t.id ? 'bg-white text-[#141413] shadow-2xs' : 'text-[#6B6963] hover:text-[#141413]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {visibleItems.length === 0 ? (
          <p className="border-t border-[#E8E4DA] py-10 text-center text-sm text-[#8A877F]">
            No items in this category yet.
          </p>
        ) : (
          <div className="divide-y divide-[#E8E4DA] border-t border-[#E8E4DA]">
            {visibleItems.map(({ pillar, question, risk, ans }) => {
              const unmet = question.choices.filter((c) => !ans.checked.includes(c.id));
              return (
                <div key={question.id} className="py-5">
                  <div className="mb-1.5 flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs font-semibold text-[#8A877F]">
                        {question.code}
                      </span>
                      <span className="font-editorial text-base font-bold text-[#141413]">
                        {question.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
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

                  <p className="mb-2.5 text-xs text-[#7C7A74]">
                    {pillar.name}, {question.phase}
                    {ans.owner ? `, Owner: ${ans.owner}` : ''}
                  </p>

                  {(risk === 'HIGH_RISK' || risk === 'MEDIUM_RISK') && (
                    <p className="text-sm leading-relaxed text-[#3D3C38]">
                      <strong className="font-semibold text-[#141413]">Action: </strong>
                      {question.improvementPlan}
                    </p>
                  )}

                  {(risk === 'HIGH_RISK' || risk === 'MEDIUM_RISK') && unmet.length > 0 && (
                    <p className="mt-2 text-xs text-[#6B6963]">
                      <strong className="font-medium text-[#4A4843]">Missing items: </strong>
                      {unmet.map((u) => u.title).join(', ')}
                    </p>
                  )}

                  {ans.notes && (
                    <p className="mt-2.5 rounded-lg bg-[#F4F1EA] px-3.5 py-2.5 text-xs text-[#4A4843]">
                      <span className="font-medium text-[#141413]">Notes: </span>
                      {ans.notes}
                    </p>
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
