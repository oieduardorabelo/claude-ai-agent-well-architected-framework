import { RiskLevel } from '../data/lens';
import { riskDisplayLabel } from '../utils/risk';

export function RiskDot({ risk }: { risk: RiskLevel }) {
  const color = {
    HIGH_RISK: 'bg-danger',
    MEDIUM_RISK: 'bg-[#C96B07]',
    NO_RISK: 'bg-success',
    NA: 'bg-control',
    UNANSWERED: 'bg-line-strong',
  }[risk];

  return (
    <span
      className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${color}`}
      title={riskDisplayLabel(risk)}
    />
  );
}

export function RiskPill({ risk }: { risk: RiskLevel }) {
  const styles = {
    HIGH_RISK: 'bg-danger-bg text-danger border-[#EABAB5]',
    MEDIUM_RISK: 'bg-warn-bg text-warn border-[#EBCB8E]',
    NO_RISK: 'bg-success-bg text-success border-[#AAD7BC]',
    NA: 'bg-sunken text-text-2 border-line-strong',
    UNANSWERED: 'bg-sunken text-text-3 border-line-strong',
  }[risk];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${styles}`}
    >
      <RiskDot risk={risk} />
      {riskDisplayLabel(risk)}
    </span>
  );
}
