# Claude AI Agent Well-Architected Review (WAFR)

A Well-Architected Framework, AWS Custom Lens–compatible JSON schema, Markdown questionnaire, and calm, screen-based React/Vite client-discovery app for taking AI agent ideas from intake and design through evaluation, production proof, and sustained operations on the Claude Platform.

Modeled on the **AWS Well-Architected Framework Review (WAFR)** methodology (six pillars, structured best-practice checklists, deterministic `HIGH_RISK` / `MEDIUM_RISK` / `NO_RISK` risk rules, and prioritized improvement plans) and grounded in Anthropic's Forward Deployed Engineering and Applied AI field practices.

## Quick Start (Client Discovery App)

The interactive client-discovery SPA lives in the isolated [`app/`](app/) folder (Vite + React + TypeScript + Tailwind CSS) and reads directly from [`docs/framework/claude-agent-wafr-lens.json`](docs/framework/claude-agent-wafr-lens.json):

```bash
cd app
npm install
npm run dev
```

### UX Architecture (3 Calm Screens)
1. **Setup (`SetupScreen`)** — Capture client metadata, lifecycle phase, stakeholders, and choose a **Workload Pattern** (*Business-Process Agent*, *Always-On Agent*, *Multi-Agent Simplification*, or *Code Modernization*) to automatically scope inapplicable questions as N/A.
2. **Guided Discovery (`DiscoveryScreen`)** — Hybrid stepper + focused single-question canvas with a quiet 6-pillar left rail (tiny status dots, no badge clutter). Secondary tools—**Client Notes & Action Owner** and **Field Guidance** (improvement plan, AWS-style risk rules, and Anthropic source links)—use progressive disclosure so the main reading canvas stays calm.
3. **Executive Summary (`SummaryScreen`)** — Live readiness score, phase-gate recommendation, pillar health bars, tabbed remediation backlog (`High Risk`, `Medium Risk`, `All Reviewed`), and one-click export (**Markdown Report**, **Session JSON**, or **Print / PDF**).

## Repository Structure

```text
.
├── app/                                                                 # Isolated Vite + React + TypeScript discovery SPA
│   ├── src/
│   │   ├── screens/                                                     # SetupScreen, DiscoveryScreen, SummaryScreen
│   │   ├── components/                                                  # TopBar, GuidanceDrawer, RiskPill
│   │   ├── hooks/                                                       # useDiscoveryStore (localStorage + export/import)
│   │   ├── utils/                                                       # AWS Custom Lens risk evaluator + Markdown exporter
│   │   └── data/                                                        # Typed lens wrapper (@lens alias)
│   └── vite.config.ts
├── docs/
│   ├── framework/
│   │   ├── claude-agent-wafr-questionnaire.md                           # Full 6-pillar, 30-question Well-Architected questionnaire
│   │   └── claude-agent-wafr-lens.json                                  # AWS Well-Architected Tool Custom Lens JSON (schemaVersion 2021-11-01)
│   └── sources/
│       ├── how-anthropics-engineers-turn-ideas-into-ai-agents.md
│       ├── how-to-prepare-for-ai-driven-code-modernization-projects.md
│       ├── building-agents-when-to-fold-subagents-into-your-main-agent-loop.md
│       └── building-always-on-agents.md
└── README.md
```

## The Six Pillars (30 Questions)

1. **Use Case Fit & Organizational Readiness (`UCR-01`–`UCR-05`)** — Ruling out simpler solutions, technical & commercial shape, system/data prerequisites, executive/SME commitment, and modernization target alignment.
2. **Discovery, Specification & Acceptance Bar (`DSP-01`–`DSP-05`)** — Recorded SME discovery & ARD, side-by-side target workflow, locked acceptance criteria, automated verification certificates, and tiered promotion policies.
3. **Agent Architecture & Context Engineering (`ARC-01`–`ARC-05`)** — Single-agent loop default, progressive disclosure via Skills & Knowledge Bases, task-shaped MCP tools & Tool Search, central prompt/quality ownership, and context overhead/compaction.
4. **Platform, Stateful Runtime & Always-On Primitives (`PLT-01`–`PLT-05`)** — Reusable enterprise/BU agent platform, durable Event Inbox, proactive Timers, cross-session Memory, and Outbox delivery/noise tuning.
5. **Security, Permissions & Governance (`SEC-01`–`SEC-05`)** — Sandboxing & external credential proxy/vault, least-privilege entitlements, auto-mode classifiers & deferred HITL tool calls, prompt-injection & read-only memory defenses, and end-to-end audit traceability.
6. **Evaluations, Production Proof & Operations (`EVO-01`–`EVO-05`)** — Production-snapshot golden datasets & held-out sets, trace-clustered hillclimbing, production shadow mode / pilots, token economics & model tiering, and go-live ownership, rollback triggers, and SOP sync.
