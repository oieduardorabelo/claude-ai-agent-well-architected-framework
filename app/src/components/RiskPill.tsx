import { RiskLevel } from '../data/lens';
import { riskDisplayLabel } from '../utils/risk';

export function RiskDot({ risk }: { risk: RiskLevel }) {
  const color = {
    HIGH_RISK: 'bg-[#C53929]',
    MEDIUM_RISK: 'bg-[#D97706]',
    NO_RISK: 'bg-[#1E7E4E]',
    NA: 'bg-[#A1A1AA]',
    UNANSWERED: 'bg-[#DDD8CC]',
  }[risk];

  return (
    <span
      className={`inline-block h-2 w-2 shrink-0 rounded-full ${color}`}
      title={riskDisplayLabel(risk)}
    />
  );
}

export function RiskPill({ risk }: { risk: RiskLevel }) {
  const styles = {
    HIGH_RISK: 'bg-[#FDF2F0] text-[#B42318] border-[#F4C7C2]',
    MEDIUM_RISK: 'bg-[#FEF7EC] text-[#B45309] border-[#F7D8A8]',
    NO_RISK: 'bg-[#EDF7F1] text-[#1E7E4E] border-[#BFE3CE]',
    NA: 'bg-[#F3F2EE] text-[#6B6963] border-[#E0DCD2]',
    UNANSWERED: 'bg-[#F4F2EC] text-[#7C7A74] border-[#E5E1D6]',
  }[risk];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-wide ${styles}`}
    >
      <RiskDot risk={risk} />
      {riskDisplayLabel(risk)}
    </span>
  );
}
