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

type BacklogTab = 'HIGH_RISK' | 'MEDIUM_RISK' | 'NOTES' | 'ALL';

export function SummaryScreen({
  state,
  stats,
  onJumpToQuestion,
  onOpenSessionDetails,
  onExportMarkdown,
}: SummaryScreenProps) {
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
  const noteItems = items.filter((i) => Boolean(i.ans.notes.trim() || i.ans.owner.trim()));
  const reviewedItems = items.filter(
    (i) => i.risk !== 'UNANSWERED' || Boolean(i.ans.notes.trim() || i.ans.owner.trim())
  );

  const initialTab: BacklogTab =
    highItems.length > 0
      ? 'HIGH_RISK'
      : medItems.length > 0
        ? 'MEDIUM_RISK'
        : noteItems.length > 0
          ? 'NOTES'
          : 'ALL';

  const [tab, setTab] = useState<BacklogTab>(initialTab);

  const visibleItems =
    tab === 'HIGH_RISK'
      ? highItems
      : tab === 'MEDIUM_RISK'
        ? medItems
        : tab === 'NOTES'
          ? noteItems
          : reviewedItems;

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
    neutral: 'bg-sunken border-line-strong text-ink',
    high: 'bg-danger-bg border-[#EABAB5] text-ink',
    med: 'bg-warn-bg border-[#EBCB8E] text-ink',
    ok: 'bg-success-bg border-[#AAD7BC] text-ink',
  }[gateTone];

  const BannerIcon =
    gateTone === 'high' ? AlertCircle : gateTone === 'ok' ? CheckCircle2 : Clock;

  const iconColor = {
    neutral: 'text-text-2',
    high: 'text-danger',
    med: 'text-warn',
    ok: 'text-success',
  }[gateTone];

  const m = state.meta;

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      {/* Editorial Header */}
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
        <div>
          <p className="mb-1.5 text-xs font-semibold tracking-wider text-clay-text uppercase">
            Executive Readout
          </p>
          <h1 className="font-editorial text-[32px] font-semibold leading-tight tracking-tight text-ink">
            {m.workload || 'Claude AI Agent Well-Architected Framework Review'}
          </h1>
          <p className="mt-1.5 text-xs font-medium text-text-3">
            {[
              m.client,
              m.type !== 'Not decided yet' ? m.type : '',
              m.stage,
              m.dri ? `Owner: ${m.dri}` : '',
              m.date,
            ]
              .filter(Boolean)
              .join('  /  ')}
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={onOpenSessionDetails}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-3.5 text-[13px] font-semibold text-ink shadow-xs transition hover:border-control"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-text-2" />
            Session details
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-3.5 text-[13px] font-semibold text-ink shadow-xs transition hover:border-control"
          >
            <Printer className="h-3.5 w-3.5 text-text-2" />
            Print / PDF
          </button>
          <button
            type="button"
            onClick={onExportMarkdown}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-ink px-4 text-[13px] font-semibold text-white shadow-xs transition hover:bg-ink-hover"
          >
            <FileText className="h-3.5 w-3.5" />
            Export Report (.md)
          </button>
        </div>
      </div>

      {/* Unified Stat Strip */}
      <div className="mb-8 grid grid-cols-2 divide-y divide-line border-b border-line pb-8 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
        <div className="py-2 sm:pr-6">
          <div className="text-xs font-semibold tracking-wider text-text-3 uppercase">Readiness</div>
          <div className="font-editorial tabular mt-1 text-4xl font-semibold tracking-tight text-ink">
            {stats.readinessPct}%
          </div>
          <div className="tabular mt-1 text-xs text-text-2">
            {stats.answered} of {stats.total} reviewed
          </div>
        </div>
        <div className="py-2 sm:px-6">
          <div className="text-xs font-semibold tracking-wider text-text-3 uppercase">High Risk</div>
          <div className="font-editorial tabular mt-1 text-4xl font-semibold tracking-tight text-danger">
            {stats.high}
          </div>
          <div className="mt-1 text-xs text-text-2">Gate blockers</div>
        </div>
        <div className="py-2 sm:px-6">
          <div className="text-xs font-semibold tracking-wider text-text-3 uppercase">
            Medium Risk
          </div>
          <div className="font-editorial tabular mt-1 text-4xl font-semibold tracking-tight text-warn">
            {stats.med}
          </div>
          <div className="mt-1 text-xs text-text-2">Backlog items</div>
        </div>
        <div className="py-2 sm:pl-6">
          <div className="text-xs font-semibold tracking-wider text-text-3 uppercase">Passing</div>
          <div className="font-editorial tabular mt-1 text-4xl font-semibold tracking-tight text-success">
            {stats.ok}
          </div>
          <div className="tabular mt-1 text-xs text-text-2">{stats.na} marked N/A</div>
        </div>
      </div>

      {/* Clean Tonal Recommendation Banner */}
      <div className={`mb-12 flex items-start gap-3.5 rounded-xl border px-5 py-4 ${bannerStyles}`}>
        <BannerIcon className={`mt-0.5 h-5 w-5 shrink-0 ${iconColor}`} />
        <div>
          <h2 className="font-editorial text-lg font-semibold text-ink">{gateTitle}</h2>
          <p className="mt-0.5 text-sm leading-relaxed text-text-2">{gateBody}</p>
        </div>
      </div>

      {/* Pillar Health */}
      <section className="mb-12">
        <h2 className="font-editorial mb-4 text-2xl font-semibold tracking-tight text-ink">
          Pillar Health
        </h2>
        <div className="divide-y divide-line border-t border-b border-line">
          {LENS.pillars.map((p, idx) => {
            const ps = stats.byPillar[p.id];
            return (
              <div
                key={p.id}
                className="grid grid-cols-1 items-center gap-3 py-3.5 sm:grid-cols-[260px_1fr_150px]"
              >
                <button
                  type="button"
                  onClick={() => onJumpToQuestion(p.questions[0].id)}
                  className="text-left text-sm font-semibold text-ink underline decoration-line-strong underline-offset-4 transition hover:text-clay-text hover:decoration-clay-text"
                >
                  <span className="mr-2 font-mono text-xs font-medium text-text-3">0{idx + 1}</span>
                  {p.name}
                </button>
                <div className="flex h-2 overflow-hidden rounded-full bg-sunken">
                  <div className="bg-success" style={{ width: `${(ps.ok / ps.total) * 100}%` }} />
                  <div className="bg-[#C96B07]" style={{ width: `${(ps.med / ps.total) * 100}%` }} />
                  <div className="bg-danger" style={{ width: `${(ps.high / ps.total) * 100}%` }} />
                  <div className="bg-line-strong" style={{ width: `${(ps.na / ps.total) * 100}%` }} />
                </div>
                <div className="tabular text-right font-mono text-xs text-text-2">
                  {ps.high} high, {ps.med} med, {ps.ok} ok
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Remediation Backlog */}
      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-editorial text-2xl font-semibold tracking-tight text-ink">
            Remediation Backlog
          </h2>
          <div className="no-print flex items-center gap-1 rounded-lg border border-line-strong bg-sunken p-1 text-[13px] font-medium">
            {(
              [
                { id: 'HIGH_RISK', label: `High Risk (${highItems.length})` },
                { id: 'MEDIUM_RISK', label: `Medium Risk (${medItems.length})` },
                { id: 'NOTES', label: `Notes (${noteItems.length})` },
                { id: 'ALL', label: `All (${reviewedItems.length})` },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`tabular rounded-md px-3 py-1 transition ${
                  tab === t.id
                    ? 'border border-line-strong bg-surface font-semibold text-ink shadow-xs'
                    : 'border border-transparent text-text-2 hover:bg-hover hover:text-ink'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {visibleItems.length === 0 ? (
          <p className="border-t border-line py-10 text-center text-sm text-text-3">
            No items in this category yet.
          </p>
        ) : (
          <div className="divide-y divide-line border-t border-line">
            {visibleItems.map(({ pillar, question, risk, ans }) => {
              const unmet = question.choices.filter((c) => !ans.checked.includes(c.id));
              return (
                <div key={question.id} className="py-5">
                  <div className="mb-1.5 flex flex-wrap items-start justify-between gap-2">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs font-semibold text-text-3">
                        {question.code}
                      </span>
                      <span className="font-editorial text-lg font-semibold text-ink">
                        {question.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <RiskPill risk={risk} />
                      <button
                        type="button"
                        onClick={() => onJumpToQuestion(question.id)}
                        className="no-print inline-flex items-center gap-0.5 text-[13px] font-semibold text-clay-text underline decoration-clay-text/40 underline-offset-4 hover:decoration-clay-text"
                      >
                        Edit
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  <p className="mb-2.5 text-xs font-medium text-text-3">
                    {pillar.name}, {question.phase}
                    {ans.owner ? `, Owner: ${ans.owner}` : ''}
                  </p>

                  {(risk === 'HIGH_RISK' || risk === 'MEDIUM_RISK') && (
                    <p className="text-[14.5px] leading-relaxed text-text-2">
                      <strong className="font-semibold text-ink">Action: </strong>
                      {question.improvementPlan}
                    </p>
                  )}

                  {(risk === 'HIGH_RISK' || risk === 'MEDIUM_RISK') && unmet.length > 0 && (
                    <p className="mt-2 text-[13px] text-text-2">
                      <strong className="font-semibold text-ink">Missing items: </strong>
                      {unmet.map((u) => u.title).join(', ')}
                    </p>
                  )}

                  {(ans.notes.trim() || ans.owner.trim()) && (
                    <div className="mt-3 rounded-lg border border-line bg-sunken px-3.5 py-2.5 text-[13px] text-text-2">
                      {ans.owner.trim() && (
                        <p>
                          <span className="font-semibold text-ink">Action Owner: </span>
                          {ans.owner.trim()}
                        </p>
                      )}
                      {ans.notes.trim() && (
                        <p className={ans.owner.trim() ? 'mt-1' : ''}>
                          <span className="font-semibold text-ink">Notes: </span>
                          {ans.notes.trim()}
                        </p>
                      )}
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
