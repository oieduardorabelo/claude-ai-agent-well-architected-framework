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
      {/* Subtle backdrop */}
      <div
        className="fixed inset-0 bg-[#141413]/20 backdrop-blur-[1px] transition-opacity"
        onClick={onClose}
      />

      {/* Slide-over panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-[#E5E1D6] bg-[#FAF9F5] shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#E5E1D6] px-6 py-4">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#6B6963] uppercase">
            <BookOpen className="h-3.5 w-3.5 text-[#D97757]" />
            <span>Field Guidance ({question.code})</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-[#6B6963] hover:bg-[#EFECE3] hover:text-[#141413]"
            aria-label="Close guidance"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          {/* Improvement Plan */}
          <section>
            <h3 className="mb-2 text-xs font-semibold tracking-wider text-[#6B6963] uppercase">
              Recommended Improvement Plan
            </h3>
            <p className="rounded-xl border border-[#E5E1D6] bg-white p-4 text-sm leading-relaxed text-[#141413]">
              {question.improvementPlan}
            </p>
          </section>

          {/* Risk Evaluation Rules */}
          <section>
            <div className="mb-2 flex items-center gap-1.5 text-xs font-semibold tracking-wider text-[#6B6963] uppercase">
              <ShieldAlert className="h-3.5 w-3.5" />
              <span>Risk Evaluation Rules</span>
            </div>
            <div className="space-y-2 rounded-xl border border-[#E5E1D6] bg-white p-4">
              {question.riskRules.map((rule, idx) => (
                <div
                  key={idx}
                  className="flex items-start justify-between gap-3 border-b border-[#F2EFE8] pb-2 last:border-b-0 last:pb-0"
                >
                  <span className="font-mono text-xs text-[#4A4843]">
                    {formatRuleCondition(rule.condition, question)}
                  </span>
                  <RiskPill risk={rule.risk} />
                </div>
              ))}
            </div>
          </section>

          {/* Grounded Sources */}
          <section>
            <h3 className="mb-2 text-xs font-semibold tracking-wider text-[#6B6963] uppercase">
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
                    className="flex items-center justify-between gap-2 rounded-xl border border-[#E5E1D6] bg-white px-4 py-3 text-xs font-medium text-[#141413] transition hover:border-[#D97757]"
                  >
                    <span>{src.title}</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#8A877F]" />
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
