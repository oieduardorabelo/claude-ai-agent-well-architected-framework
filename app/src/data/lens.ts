import rawLens from '@lens';

export type RiskLevel = 'NO_RISK' | 'MEDIUM_RISK' | 'HIGH_RISK' | 'NA' | 'UNANSWERED';

export interface Choice {
  id: string;
  title: string;
  description: string;
}

export interface RiskRule {
  condition: string;
  risk: 'NO_RISK' | 'MEDIUM_RISK' | 'HIGH_RISK';
}

export interface Question {
  id: string;
  code: string;
  phase: string;
  title: string;
  description: string;
  sources: string[];
  choices: Choice[];
  riskRules: RiskRule[];
  improvementPlan: string;
}

export interface Pillar {
  id: string;
  name: string;
  description: string;
  questions: Question[];
}

export interface Lens {
  schemaVersion: string;
  name: string;
  description: string;
  pillars: Pillar[];
}

export const LENS = rawLens as Lens;

export const ALL_QUESTIONS: Array<{ pillar: Pillar; pillarIndex: number; question: Question; flatIndex: number }> = (() => {
  const list: Array<{ pillar: Pillar; pillarIndex: number; question: Question; flatIndex: number }> = [];
  let flatIndex = 0;
  LENS.pillars.forEach((pillar, pillarIndex) => {
    pillar.questions.forEach((question) => {
      list.push({ pillar, pillarIndex, question, flatIndex: flatIndex++ });
    });
  });
  return list;
})();

export const SOURCE_META: Record<string, { title: string; url: string }> = {
  'how-anthropics-engineers-turn-ideas-into-ai-agents': {
    title: "How Anthropic's engineers turn ideas into AI agents",
    url: 'https://claude.com/resources/articles/how-anthropics-engineers-turn-ideas-into-ai-agents',
  },
  'how-to-prepare-for-ai-driven-code-modernization-projects': {
    title: 'How to prepare for AI-driven code modernization projects',
    url: 'https://claude.com/resources/articles/how-to-prepare-for-ai-driven-code-modernization-projects',
  },
  'building-agents-when-to-fold-subagents-into-your-main-agent-loop': {
    title: 'When to fold subagents into your main agent loop',
    url: 'https://claude.com/resources/articles/building-agents-when-to-fold-subagents-into-your-main-agent-loop',
  },
  'building-always-on-agents': {
    title: 'Building always-on agents',
    url: 'https://claude.com/resources/articles/building-always-on-agents',
  },
};

export interface WorkloadPreset {
  id: string;
  label: string;
  summary: string;
  naQuestionIds: string[];
}

export const WORKLOAD_PRESETS: WorkloadPreset[] = [
  {
    id: 'New Business-Process Agent',
    label: 'Business-Process Agent',
    summary: 'Task-oriented enterprise workflow (claims, triage, underwriting, ops).',
    naQuestionIds: ['ucr_q5', 'plt_q2', 'plt_q3'],
  },
  {
    id: 'Always-On / Proactive Agent',
    label: 'Always-On Agent',
    summary: 'Stateful, event-driven agent with inbox, timers, memory, and outbox.',
    naQuestionIds: ['ucr_q5'],
  },
  {
    id: 'Multi-Agent to Single-Loop Migration',
    label: 'Multi-Agent Simplification',
    summary: 'Folding subagents into a single loop with skills, tools, and evals.',
    naQuestionIds: ['ucr_q5'],
  },
  {
    id: 'AI-Driven Code Modernization',
    label: 'Code Modernization',
    summary: 'Uplift, transform, or reimagine critical codebases with Claude Code.',
    naQuestionIds: ['plt_q2', 'plt_q3', 'plt_q4'],
  },
];

export const LIFECYCLE_PHASES = [
  'Phase 1: Prioritize',
  'Phase 2: Discover & Design',
  'Phase 3: Build & Prove',
  'Phase 4: Go Live',
  'Phase 5: Sustain',
];
