import { X, ExternalLink, ShieldAlert, BookOpen } from 'lucide-react';
import { Question, SOURCE_META } from '../data/lens';
import { formatRuleCondition } from '../utils/risk';
import { RiskPill } from './RiskPill';

interface GuidanceDrawerProps {
  question: Question | null;
  open: boolean;
  onClose: () => void;
}

export function GuidanceDrawer({ question, open, onClose }: GuidanceDrawerProps) {
  if (!open || !question) return null;

  return (
    <div className="no-print fixed inset-0 z-40 flex justify-end">
      <div
        className="fixed inset-0 bg-ink/25 backdrop-blur-[1px] transition-opacity"
        onClick={onClose}
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-line-strong bg-canvas shadow-2xl">
        <div className="flex items-center justify-between border-b border-line-strong px-6 py-4">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-text-2 uppercase">
            <BookOpen className="h-4 w-4 text-clay-text" />
            <span>Field Guidance ({question.code})</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-text-2 hover:bg-hover hover:text-ink"
            aria-label="Close guidance"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          <section>
            <h3 className="mb-2 text-xs font-semibold tracking-wider text-text-3 uppercase">
              Recommended Improvement Plan
            </h3>
            <p className="rounded-xl border border-line-strong bg-surface p-4 text-[14.5px] leading-relaxed text-ink shadow-xs">
              {question.improvementPlan}
            </p>
          </section>

          <section>
            <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold tracking-wider text-text-3 uppercase">
              <ShieldAlert className="h-3.5 w-3.5" />
              <span>Risk Evaluation Rules</span>
            </div>
            <div className="space-y-2.5 rounded-xl border border-line-strong bg-surface p-4 shadow-xs">
              {question.riskRules.map((rule, idx) => (
                <div
                  key={idx}
                  className="flex items-start justify-between gap-3 border-b border-line pb-2.5 last:border-b-0 last:pb-0"
                >
                  <span className="font-mono text-xs text-text-2">
                    {formatRuleCondition(rule.condition, question)}
                  </span>
                  <RiskPill risk={rule.risk} />
                </div>
              ))}
            </div>
          </section>

          <section>
            <h3 className="mb-2 text-xs font-semibold tracking-wider text-text-3 uppercase">
              Anthropic Source Articles
            </h3>
            <div className="space-y-2">
              {question.sources.map((slug) => {
                const src = SOURCE_META[slug];
                if (!src) return null;
                return (
                  <a
                    key={slug}
                    href={src.url}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-between gap-2 rounded-xl border border-line-strong bg-surface px-4 py-3 text-[13px] font-semibold text-ink shadow-xs transition hover:border-control hover:text-clay-text"
                  >
                    <span>{src.title}</span>
                    <ExternalLink className="h-4 w-4 shrink-0 text-text-3" />
                  </a>
                );
              })}
            </div>
          </section>
        </div>
      </aside>
    </div>
  );
}
