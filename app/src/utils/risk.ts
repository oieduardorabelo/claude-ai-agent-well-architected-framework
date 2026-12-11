import { LENS, Question, RiskLevel } from '../data/lens';

export interface QuestionAnswer {
  checked: string[];
  none: boolean;
  na: boolean;
  notes: string;
  owner: string;
}

export interface EngagementMeta {
  client: string;
  workload: string;
  type: string;
  stage: string;
  dri: string;
  reviewer: string;
  date: string;
}

export interface DiscoveryState {
  meta: EngagementMeta;
  answers: Record<string, QuestionAnswer>;
  screen: 'home' | 'pillars' | 'guidance' | 'discovery' | 'summary';
  activeQuestionId: string;
  viewMode: 'focused' | 'pillar';
}

export function emptyAnswer(): QuestionAnswer {
  return { checked: [], none: false, na: false, notes: '', owner: '' };
}

export function evaluateQuestionRisk(q: Question, ans?: QuestionAnswer): RiskLevel {
  const a = ans ?? emptyAnswer();
  if (a.na) return 'NA';
  if (!a.none && a.checked.length === 0) return 'UNANSWERED';

  const checkedSet = new Set(a.checked);
  for (const rule of q.riskRules) {
    if (rule.condition === 'default') return rule.risk;
    const expr = rule.condition.replace(/[a-zA-Z0-9_]+/g, (tok) =>
      checkedSet.has(tok) ? 'true' : 'false'
    );
    if (/^[truefals\s&|()]+$/.test(expr)) {
      try {
        // Safe boolean-only expression evaluation for AWS Custom Lens riskRules
        const matched = Boolean(Function(`"use strict"; return (${expr});`)());
        if (matched) return rule.risk;
      } catch {
        // Fall through to next rule
      }
    }
  }
  return 'HIGH_RISK';
}

export function riskDisplayLabel(risk: RiskLevel): string {
  switch (risk) {
    case 'HIGH_RISK':
      return 'High Risk';
    case 'MEDIUM_RISK':
      return 'Medium Risk';
    case 'NO_RISK':
      return 'No Risk';
    case 'NA':
      return 'N/A';
    case 'UNANSWERED':
      return 'Unanswered';
  }
}

export interface PillarStats {
  total: number;
  answered: number;
  high: number;
  med: number;
  ok: number;
  na: number;
}

export interface OverallStats extends PillarStats {
  readinessPct: number;
  byPillar: Record<string, PillarStats>;
}

export function computeStats(answers: Record<string, QuestionAnswer>): OverallStats {
  let total = 0;
  let answered = 0;
  let high = 0;
  let med = 0;
  let ok = 0;
  let na = 0;
  const byPillar: Record<string, PillarStats> = {};

  for (const p of LENS.pillars) {
    const ps: PillarStats = { total: p.questions.length, answered: 0, high: 0, med: 0, ok: 0, na: 0 };
    for (const q of p.questions) {
      total++;
      const r = evaluateQuestionRisk(q, answers[q.id]);
      if (r !== 'UNANSWERED') {
        answered++;
        ps.answered++;
      }
      if (r === 'HIGH_RISK') {
        high++;
        ps.high++;
      } else if (r === 'MEDIUM_RISK') {
        med++;
        ps.med++;
      } else if (r === 'NO_RISK') {
        ok++;
        ps.ok++;
      } else if (r === 'NA') {
        na++;
        ps.na++;
      }
    }
    byPillar[p.id] = ps;
  }

  const applicableAnswered = high + med + ok;
  const readinessPct =
    applicableAnswered === 0 ? 0 : Math.round(((ok + med * 0.5) / applicableAnswered) * 100);

  return { total, answered, high, med, ok, na, readinessPct, byPillar };
}

export function formatRuleCondition(cond: string, q: Question): string {
  if (cond === 'default') return 'Otherwise (default fallback)';
  let out = cond;
  q.choices.forEach((c, idx) => {
    out = out.replaceAll(c.id, `BP${idx + 1}`);
  });
  return out.replaceAll('&&', 'AND').replaceAll('||', 'OR');
}

export function buildMarkdownReport(state: DiscoveryState): string {
  const stats = computeStats(state.answers);
  const m = state.meta;
  const lines: string[] = [];

  lines.push('# Claude AI Agent Well-Architected Framework Review: Discovery Report');
  lines.push('');
  lines.push(`- **Client / Organization:** ${m.client || 'TBD'}`);
  lines.push(`- **Agent / Workload:** ${m.workload || 'TBD'}`);
  lines.push(`- **Workload Pattern:** ${m.type}`);
  lines.push(`- **Lifecycle Phase:** ${m.stage}`);
  lines.push(`- **Business DRI / Sponsor:** ${m.dri || 'TBD'}`);
  lines.push(`- **Facilitator / Architect:** ${m.reviewer || 'TBD'}`);
  lines.push(`- **Review Date:** ${m.date}`);
  lines.push('');
  lines.push('## Executive Summary');
  lines.push('');
  lines.push('| Metric | Value |');
  lines.push('| --- | --- |');
  lines.push(`| **Overall Readiness Score** | **${stats.readinessPct}%** |`);
  lines.push(`| Questions Reviewed | ${stats.answered} / ${stats.total} |`);
  lines.push(`| High-Risk Issues (HRI) | ${stats.high} |`);
  lines.push(`| Medium-Risk Issues (MRI) | ${stats.med} |`);
  lines.push(`| No Risk (Passing) | ${stats.ok} |`);
  lines.push(`| Not Applicable | ${stats.na} |`);
  lines.push('');
  lines.push('## Prioritized Remediation Backlog');
  lines.push('');

  const findings: Array<{ pillarName: string; q: Question; risk: RiskLevel; ans: QuestionAnswer }> = [];
  for (const p of LENS.pillars) {
    for (const q of p.questions) {
      const ans = state.answers[q.id] ?? emptyAnswer();
      const risk = evaluateQuestionRisk(q, ans);
      if (risk === 'HIGH_RISK' || risk === 'MEDIUM_RISK') {
        findings.push({ pillarName: p.name, q, risk, ans });
      }
    }
  }
  findings.sort((a, b) => (a.risk === b.risk ? 0 : a.risk === 'HIGH_RISK' ? -1 : 1));

  if (findings.length === 0) {
    lines.push('_No High-Risk or Medium-Risk findings recorded._');
    lines.push('');
  } else {
    for (const f of findings) {
      lines.push(`### [${f.risk === 'HIGH_RISK' ? 'HRI' : 'MRI'}] ${f.q.code}: ${f.q.title}`);
      lines.push(`- **Pillar:** ${f.pillarName} (${f.q.phase})`);
      if (f.ans.owner) lines.push(`- **Action Owner:** ${f.ans.owner}`);
      lines.push(`- **Improvement Plan:** ${f.q.improvementPlan}`);
      if (f.ans.notes) lines.push(`- **Client Discovery Notes:** ${f.ans.notes}`);
      lines.push('');
    }
  }

  const notesList: Array<{ pillarName: string; q: Question; risk: RiskLevel; ans: QuestionAnswer }> = [];
  for (const p of LENS.pillars) {
    for (const q of p.questions) {
      const ans = state.answers[q.id] ?? emptyAnswer();
      if (ans.notes.trim() || ans.owner.trim()) {
        notesList.push({ pillarName: p.name, q, risk: evaluateQuestionRisk(q, ans), ans });
      }
    }
  }

  if (notesList.length > 0) {
    lines.push('## Client Discovery Notes & Action Owners');
    lines.push('');
    for (const item of notesList) {
      lines.push(`### ${item.q.code}: ${item.q.title} (\`${riskDisplayLabel(item.risk)}\`)`);
      lines.push(`- **Pillar:** ${item.pillarName}`);
      if (item.ans.owner.trim()) lines.push(`- **Action Owner:** ${item.ans.owner.trim()}`);
      if (item.ans.notes.trim()) lines.push(`- **Notes:** ${item.ans.notes.trim()}`);
      lines.push('');
    }
  }

  lines.push('## Detailed Assessment by Pillar');
  lines.push('');
  for (const p of LENS.pillars) {
    lines.push(`### ${p.name}`);
    lines.push('');
    for (const q of p.questions) {
      const ans = state.answers[q.id] ?? emptyAnswer();
      const risk = evaluateQuestionRisk(q, ans);
      lines.push(`#### ${q.code}: ${q.title} — \`${riskDisplayLabel(risk)}\``);
      for (const c of q.choices) {
        lines.push(`- [${ans.checked.includes(c.id) ? 'x' : ' '}] ${c.title}`);
      }
      if (ans.owner) lines.push(`- **Owner:** ${ans.owner}`);
      if (ans.notes) lines.push(`- **Notes:** ${ans.notes}`);
      lines.push('');
    }
  }

  return lines.join('\n');
}

export function triggerDownload(filename: string, content: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
