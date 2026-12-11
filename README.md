# Claude AI Agent Well-Architected Framework Review (WAFR)

A practical framework and client discovery tool for field engineers, solutions architects, and engineering teams taking AI agent ideas from prototype to production on Claude.

Modeled on the **AWS Well-Architected Framework Review (WAFR)** (6 pillars, 30 questions, best-practice checklists, deterministic risk rules, and improvement plans) and grounded in Anthropic's Forward Deployed Engineering and Applied AI field guides.

**Live app:** https://oieduardorabelo.github.io/claude-ai-agent-well-architected-framework/

## Why This Exists

Building an AI agent prototype takes days. Getting it safely into production takes much longer because the hard work sits around the agent: system access, data snapshots, architecture choices, permissions, evals, security sign-off, and post-launch ownership.

This project gives field teams a repeatable, blame-free review structure to:
- Run structured discovery calls with business owners, SMEs, engineering, and risk teams
- Spot high-risk gaps early before committing build capacity or scheduling go-live
- Capture client notes, evidence, and action owners live during the session
- Export a clean remediation backlog in Markdown, JSON, or PDF

## Using the Discovery App

You can use the hosted version on GitHub Pages directly, or run it locally:

```bash
cd app
npm install
npm run dev
```

### App Structure
- **Browse the Framework (`Home`, `Pillars`, `Guidance`):** Read through all 6 pillars, 30 questions, best practices, field guidance, risk rules, and Anthropic source links without being forced into a wizard.
- **Run a Discovery (`Start discovery`):** Jump straight into Question 1 with zero upfront form friction. Track answers with live High Risk, Medium Risk, and Passing states, add client notes and action owners, and open **Field Guidance** or optional **Session Details** in slide-over drawers whenever needed.
- **Executive Readout (`Summary & Export`):** Review the readiness score, phase-gate recommendation, pillar health bars, and tabbed backlog (`High Risk`, `Medium Risk`, `Notes`, `All`), then export as a **Markdown Report**, **Session JSON**, or **Print / PDF**.

## The Six Pillars (30 Questions)

1. **Use Case Fit and Readiness (`UCR-01` to `UCR-05`):** Rule out simpler tools, check business value and error limits, confirm systems and live data access, lock sponsor and SME time, and align on code modernization scope.
2. **Discovery, Spec and Acceptance Bar (`DSP-01` to `DSP-05`):** Record SME workflows and baseline numbers, design the target workflow at matching detail, lock written acceptance criteria, build automated verification checks, and agree on tiered human review.
3. **Agent Architecture and Context (`ARC-01` to `ARC-05`):** Default to one main agent loop, load skills and reference docs on demand, build task-shaped MCP tools with deferred loading, assign central prompt ownership, and manage context overhead and caching.
4. **Platform, Runtime and Always-On Setup (`PLT-01` to `PLT-05`):** Reuse a shared agent platform, decouple triggers with a durable Event Inbox, separate proactive timers, store cross-session memory cleanly, and pace background outputs.
5. **Security, Permissions and Governance (`SEC-01` to `SEC-05`):** Isolate sandboxes and inject credentials via external proxy or vault, enforce least privilege in code and IAM, gate risky calls with classifiers and deferred approvals, guard against prompt injection, and run compliance early with full transcript traceability.
6. **Evals, Shadow Mode and Operations (`EVO-01` to `EVO-05`):** Build evals from real production snapshots with a held-out set, hillclimb by grouping trace failures, prove performance in shadow mode or pilots, track token cost and model tiers, and name ongoing owners with clear rollback triggers and SOP sync.

## Repository Layout

```text
.
├── .github/workflows/deploy-pages.yml          # Auto-deploy Vite app to GitHub Pages
├── app/                                        # Isolated Vite + React + TypeScript + Tailwind app
│   ├── public/                                 # Favicon and 1200x630 Open Graph preview image
│   └── src/
│       ├── screens/                            # Home, Pillars, Guidance, Discovery, Summary
│       ├── components/                         # TopBar, GuidanceDrawer, SessionDetailsDrawer, RiskPill
│       ├── hooks/                              # useDiscoveryStore (localStorage + JSON save/load)
│       ├── utils/                              # AWS Custom Lens risk evaluator + Markdown export
│       └── data/                               # Typed wrapper loading docs/framework JSON
├── docs/
│   ├── framework/
│   │   ├── claude-agent-wafr-questionnaire.md  # Full 6-pillar, 30-question Markdown reference
│   │   └── claude-agent-wafr-lens.json         # AWS Well-Architected Custom Lens JSON (2021-11-01)
│   └── sources/                                # Local Markdown copies of the 4 Anthropic guides
└── README.md
```

## Source Material

- [How Anthropic's engineers turn ideas into AI agents](docs/sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md)
- [How to prepare for AI-driven code modernization projects](docs/sources/how-to-prepare-for-ai-driven-code-modernization-projects.md)
- [Building agents: When to fold subagents into your main agent loop](docs/sources/building-agents-when-to-fold-subagents-into-your-main-agent-loop.md)
- [Building always-on agents](docs/sources/building-always-on-agents.md)

## Disclaimer

Built by the Claude community as an independent project for client discovery and architecture reviews. It is not affiliated with, endorsed by, or officially connected to Anthropic. Claude and all referenced articles belong to Anthropic.
