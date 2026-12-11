# Claude AI Agent Well-Architected Review (WAFR)

> A review guide and client discovery questionnaire for taking AI agent ideas from planning to production on Claude, based on Anthropic engineering practices.

Modeled on the **AWS Well-Architected Framework Review (WAFR)** and its **Custom Lens** methodology, this questionnaire turns Anthropic's field-tested agent engineering practices into a collaborative, blame-free discovery review for taking AI agent ideas into production on the Claude Platform.

## How This Framework Works (AWS WAFR Adaptation)

Like an AWS Well-Architected Review, this is **not a pass/fail audit**. It is a structured discovery conversation between engineering, business SMEs, and risk/compliance stakeholders to surface architectural and organizational risks early, assign owners, and produce a prioritized remediation backlog.

- **Workload-Scoped:** Evaluate one concrete agentic workload (a business-process agent, always-on assistant, multi-agent migration, or AI-driven code modernization initiative).
- **Six Pillars, 30 Questions:** Every question defines its **Intent**, actionable **Best Practices** (`BP1`–`BP4`), deterministic **Risk Rules**, and a concrete **Improvement Plan**.
- **Risk Levels:**
  - **High-Risk Issue (HRI):** Critical architectural or organizational gap likely to block go-live, cause security/compliance exposure, or produce unreliable agent behavior. Remediate before advancing phases.
  - **Medium-Risk Issue (MRI):** Suboptimal design, missing guardrails, or operational debt that increases cost, latency, or maintenance friction. Track in the remediation backlog.
  - **No Risk:** Core best practices are implemented for this area.
- **Recommended Cadence:** Run at **Phase 1 (Prioritize)** before staffing a team, **Phase 2 (Design Gate)** before production build, **Phase 4 (Go-Live Readiness)** prior to launch, and periodically in **Phase 5 (Sustain)**.

## Source Material

- [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md)
- [How to prepare for AI-driven code modernization projects](../sources/how-to-prepare-for-ai-driven-code-modernization-projects.md)
- [Building agents: When to fold subagents into your main agent loop](../sources/building-agents-when-to-fold-subagents-into-your-main-agent-loop.md)
- [Building always-on agents](../sources/building-always-on-agents.md)

## Pillar Overview

| # | Pillar | Questions | Core Focus |
| --- | --- | --- | --- |
| 1 | **Use Case Fit and Readiness** | 5 | Check if the problem really needs an agent, makes business sense, and has what is needed to start building. |
| 2 | **Discovery, Spec and Acceptance Bar** | 5 | Learn how the work happens today, design the new workflow, and agree on the acceptance bar before building. |
| 3 | **Agent Architecture and Context** | 5 | Keep the agent loop simple, load skills and tools only when needed, and avoid unnecessary subagent sprawl. |
| 4 | **Platform, Runtime and Always-On Setup** | 5 | Use a shared agent platform and, for proactive agents, set up durable inbox, timers, memory, and outbox components. |
| 5 | **Security, Permissions and Governance** | 5 | Keep credentials outside the agent, enforce least privilege, gate risky actions, and keep a clear audit trail. |
| 6 | **Evals, Shadow Mode and Operations** | 5 | Test on real data, improve in a disciplined loop, prove it in shadow mode, control token costs, and keep an owner after launch. |

---

## Pillar 1: Use Case Fit and Readiness

*Check if the problem really needs an agent, makes business sense, and has what is needed to start building.*

### UCR-01: Did you rule out simpler tools before choosing an agent?

- **Lifecycle Phase:** Phase 1: Prioritize
- **Intent:** Many teams build an agent for work that normal code can handle once the rules are clear. Look at each step and pick the simplest tool that works.
- **Grounded in:** [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Split the workflow into fixed steps and judgment steps:** Use normal code for fixed rules, ML for prediction, solvers for optimization, and a single API call for simple summaries.
- [ ] **BP2 — Checked if an existing Claude product already solves it:** Verified that Claude.ai or Claude Code cannot cover the task before building a custom agent.
- [ ] **BP3 — Confirmed the work needs reasoning across multiple steps:** Each case requires reading context, policy, or gray areas across systems instead of fixed if/else rules.
- [ ] **BP4 — Confirmed clear SOP, checkable output, and simple scope:** There is a written SOP or someone can write one in days, the output can be checked, and you can explain the trigger, inputs, and done state in one sentence each.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP3
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Run the checklist before scoping the agent. Keep fixed rules in normal code and use the agent only for judgment steps. If you cannot explain the trigger, inputs, and done state in one sentence each, narrow the scope first.

---

### UCR-02: Does the use case make business sense and handle errors safely?

- **Lifecycle Phase:** Phase 1: Prioritize
- **Intent:** Even when an agent can do the job, the project fails if the volume is too small, errors are too risky, or new models will replace it soon.
- **Grounded in:** [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md), [How to prepare for AI-driven code modernization projects](../sources/how-to-prepare-for-ai-driven-code-modernization-projects.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Business value and the risk of doing nothing are clear:** The goal connects to cost, speed, capacity, revenue, or risk reduction, including the risk of leaving old systems untouched.
- [ ] **BP2 — Volume is high enough to pay back token and running costs:** The number of cases justifies the build once you include API cost, checks, and maintenance.
- [ ] **BP3 — Error limits and backup checks are in place:** The team knows what errors are acceptable and has layered checks like human review or reconciliations.
- [ ] **BP4 — The solution will still matter in a year:** The project builds lasting assets like SOPs, evals, and platform tools instead of a short-lived wrapper.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP3
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Measure current volume, cycle time, and cost per case. Agree on error limits and backup checks with risk teams. For code modernization, write down the risk of not modernizing.

---

### UCR-03: Are systems, test environments, and real data access ready before kickoff?

- **Lifecycle Phase:** Phase 1: Prioritize
- **Intent:** Most delays in agent projects come from waiting on access, environments, and data, not from building the agent itself.
- **Grounded in:** [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md), [How to prepare for AI-driven code modernization projects](../sources/how-to-prepare-for-ai-driven-code-modernization-projects.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Source systems, APIs, credentials, and network paths are confirmed:** Every system the agent reads from or writes to is listed so MCP servers are not blocked later.
- [ ] **BP2 — A test environment matching production is ready:** Engineers have a staging environment or remote host that matches how production works.
- [ ] **BP3 — Read access to live data with snapshots is approved or scheduled:** The team can take snapshots from live systems for evals instead of relying on hand-picked or fake data.
- [ ] **BP4 — Access requests and security reviews start on day one:** Infra, QA, security, and compliance teams are engaged early so reviews run in parallel.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP4
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Delay the build until you have firm dates for system access, test environments, and data snapshots. Open security and IT requests on day one.

---

### UCR-04: Do you have a sponsor, one business owner, and real SME time?

- **Lifecycle Phase:** Phase 1: Prioritize
- **Intent:** A good agent still fails if nobody can settle rule conflicts, experts have no time to review outputs, or teams refuse to change how they work.
- **Grounded in:** [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md), [How to prepare for AI-driven code modernization projects](../sources/how-to-prepare-for-ai-driven-code-modernization-projects.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — One business owner can settle disputed rules and edge cases:** A single named person makes final calls during discovery, eval labeling, and launch.
- [ ] **BP2 — Subject matter experts have blocked weekly hours:** SMEs have real time set aside each week for discovery and reviewing agent outputs.
- [ ] **BP3 — An executive sponsor can unblock other teams:** Leadership backs the project and helps clear security, IT, or policy bottlenecks.
- [ ] **BP4 — Connector engineering is staffed and users are ready to adopt:** An engineer owns building integrations and the operations team is ready for the new process.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP2
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Wait to assign a full build team until you have a named business owner, an executive sponsor, an integration engineer, and protected weekly SME time.

---

### UCR-05: For code modernization, did everyone agree on the type of change?

- **Lifecycle Phase:** Phase 1: Prioritize
- **Intent:** If teams do not agree whether they are doing an Uplift, a Transform, or a Reimagine, they will argue later about whether each change is right.
- **Grounded in:** [How to prepare for AI-driven code modernization projects](../sources/how-to-prepare-for-ai-driven-code-modernization-projects.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Agreed on Uplift, Transform, or Reimagine:** Everyone knows if behavior stays the same (Uplift or Transform) or changes (Reimagine).
- [ ] **BP2 — Mapped codebase dependencies and old business rules:** Current behavior and dependencies are mapped using build logs, traces, or Claude Code.
- [ ] **BP3 — Agreed on cutover or in-place rollout and code freeze rules:** For live codebases, teams agreed on splitting into parts, freezing one part at a time, and guarding CI.
- [ ] **BP4 — Dependent teams agreed on how they will review changes:** Other teams using the codebase confirmed how they will participate and approve.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP2
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Align production owners and engineers on Uplift, Transform, or Reimagine before building the workflow. Map dependencies first. Mark N/A if this is not a code modernization project.

---

## Pillar 2: Discovery, Spec and Acceptance Bar

*Learn how the work happens today, design the new workflow, and agree on the acceptance bar before building.*

### DSP-01: How are you documenting today's workflow, edge cases, and baseline numbers?

- **Lifecycle Phase:** Phase 2: Discover and Design
- **Intent:** Most real process knowledge lives in people's heads, not in docs. Good discovery respects SME time and records baseline numbers to prove value later.
- **Grounded in:** [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md), [How to prepare for AI-driven code modernization projects](../sources/how-to-prepare-for-ai-driven-code-modernization-projects.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Deep-dive sessions watch SMEs run real cases end to end:** Engineers watch the real work, capturing every system, tool, and hidden edge case.
- [ ] **BP2 — Discovery calls are recorded so Claude can help analyze them:** Recordings help turn messy conversations into clean SOPs and edge-case lists.
- [ ] **BP3 — Baseline metrics are recorded upfront:** Current volume, cycle time, error rate, and quality numbers are written down.
- [ ] **BP4 — An Agent Requirement Document (ARD) starts on day one:** Open gaps in the ARD guide each SME meeting instead of unstructured interviews.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP3
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Start an Agent Requirement Document on day one of discovery. Use its empty sections to plan recorded SME sessions and capture baseline metrics.

---

### DSP-02: Did you design the new workflow with the same detail as today's process?

- **Lifecycle Phase:** Phase 2: Discover and Design
- **Intent:** Dropping an agent into an old human process leaves gaps. Writing both workflows at the same detail level lets experts compare them side by side.
- **Grounded in:** [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Clear split between agent steps and human steps:** Document what the agent does, what stays with people, and what changes in their daily job.
- [ ] **BP2 — Current and future workflows match in detail for side-by-side review:** SMEs checked both side by side to make sure no important check was dropped.
- [ ] **BP3 — Escalation and fallback paths are defined:** Everyone knows what happens when the agent hits a case it cannot handle.
- [ ] **BP4 — Connections with other team workflows are mapped:** Triggers, output screens, and human overrides fit smoothly into surrounding tools.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP3
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Write the target workflow at the exact same level of detail as the current one. Walk through both side by side with SMEs to confirm nothing was missed.

---

### DSP-03: Are written acceptance criteria agreed and locked before production testing?

- **Lifecycle Phase:** Phase 2: Discover and Design
- **Intent:** A moving goal post is a top reason launches get stuck. Approvers need to agree on the bar in writing early and lock it before production testing.
- **Grounded in:** [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Accuracy targets and how to measure them are written down:** Includes sampling coverage and how regression testing will run.
- [ ] **BP2 — Critical errors are listed and grouped by risk level:** Risk and compliance agreed on the mistakes the agent must never make.
- [ ] **BP3 — Permissions, human checkpoints, UX, and business KPIs are covered:** Defines what the agent can read or write, where humans approve, and how success is measured.
- [ ] **BP4 — Approvers signed off upfront as a go-live gate:** Targets are adjusted after early tests and locked before production testing so launch sign-off is clear.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP2
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Write the acceptance criteria together with business, risk, and compliance approvers during design. Calibrate on early real data and lock the bar before production testing.

---

### DSP-04: Do you have automated checks (a certificate) to prove high-volume outputs are right?

- **Lifecycle Phase:** Phase 2: Discover and Design
- **Intent:** For code modernization or large batch work, outputs need automated checks so the agent can fix issues on its own and reviewers can trust the evidence.
- **Grounded in:** [How to prepare for AI-driven code modernization projects](../sources/how-to-prepare-for-ai-driven-code-modernization-projects.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Checks run automatically without a human in the loop:** Builds, tests, type checks, and security scans run automatically so the agent can retry until green.
- [ ] **BP2 — Checks match the type of work (tests, replay, or behavioral spec):** Uses existing tests for uplifts, traffic replay for transforms, or spec tests for reimagines.
- [ ] **BP3 — A fresh Claude context runs an independent review:** A separate review pass checks changes against the spec to catch hidden problems.
- [ ] **BP4 — Reviewers helped write the checks and trust them:** The people who merge changes helped define the certificate and closed gaps in old tests.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP4
- `MEDIUM RISK`: BP1 AND (BP2 OR BP3)
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Build an automated verification certificate together with reviewers. If old tests or telemetry are weak, use Claude upfront to build missing tests or replay harnesses.

---

### DSP-05: Is there a tiered human review policy so reviewers are not a bottleneck?

- **Lifecycle Phase:** Phase 2: Discover and Design
- **Intent:** Agents create work faster than humans can inspect line by line. A tiered review policy puts expert time on high-risk items and keeps things moving.
- **Grounded in:** [How to prepare for AI-driven code modernization projects](../sources/how-to-prepare-for-ai-driven-code-modernization-projects.md), [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Changes are grouped by risk and agent confidence:** Critical paths get full human review while low-risk, high-confidence items get lighter review.
- [ ] **BP2 — Review output is formatted with reviewers to show key decisions fast:** Reviewers see clear evidence and flagged items without digging through huge diffs.
- [ ] **BP3 — Repeated review flags are fixed at the source:** When the same flag shows up often, the team fixes the workflow or checks instead of reviewing each one.
- [ ] **BP4 — Leadership sponsors the lighter review tiers:** Top-down support means risk is shared by the company, not placed on one nervous approver.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP2
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Write a tiered review policy backed by leadership and aligned with change management. Have SMEs review early samples to tune the format and build trust.

---

## Pillar 3: Agent Architecture and Context

*Keep the agent loop simple, load skills and tools only when needed, and avoid unnecessary subagent sprawl.*

### ARC-01: Did you start with one main agent loop and only add subagents when proven needed?

- **Lifecycle Phase:** Phase 2: Discover and Design
- **Intent:** Many companies create one subagent per team, copying their org chart. That adds latency and loses context between handoffs. Modern Claude models handle a lot in one loop.
- **Grounded in:** [Building agents: When to fold subagents into your main agent loop](../sources/building-agents-when-to-fold-subagents-into-your-main-agent-loop.md), [Building always-on agents](../sources/building-always-on-agents.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Starts with one open agent loop with turn limits and write gates:** One model plans and executes in one shared context, adjusting its plan as tool results come back.
- [ ] **BP2 — Subagents are only added for real context bloat, parallel work, or tool conflict:** Any split into subagents is backed by eval results, not team boundaries.
- [ ] **BP3 — Kept subagents are called as tools with a shared output shape:** The main agent keeps talking to the user, calls subagents for isolated work, and checks their compact output.
- [ ] **BP4 — Old routing layers and outdated prompt rules are cleaned up:** Extra intent classifiers and workarounds from older models are removed so Claude can reason directly.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP4
- `MEDIUM RISK`: BP1 OR (BP2 AND BP3)
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Default to one main agent loop with budgets and write gates. If you already have subagents, build an end-to-end eval and fold them into skills and tools one by one, keeping a subagent only if scores drop.

---

### ARC-02: Are instructions and reference docs loaded on demand with skills and knowledge bases?

- **Lifecycle Phase:** Phase 2: Discover and Design
- **Intent:** Stuffing every rule and document into the prompt upfront slows the agent down and hurts quality. Load short summaries first and pull details only when needed.
- **Grounded in:** [Building agents: When to fold subagents into your main agent loop](../sources/building-agents-when-to-fold-subagents-into-your-main-agent-loop.md), [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Team procedures and rules live in modular Skills:** The agent sees short skill descriptions and loads full instructions only when relevant.
- [ ] **BP2 — Reference docs sit behind search tools or skill reference files:** The agent looks up policies and specs when needed instead of code pasting them into every prompt.
- [ ] **BP3 — Evals check that the agent picks the right skill:** Tests verify that skill descriptions trigger at the right times.
- [ ] **BP4 — Each skill has an owner and unused skills are pruned:** Teams ship evals with their skills and clean up unused ones with tools like /skill-doctor.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP2
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Move domain SOPs out of the main system prompt into Skills, put reference material behind search tools, and assign owners to maintain and prune skills.

---

### ARC-03: Are MCP tools built around agent tasks with deferred loading and built-in checks?

- **Lifecycle Phase:** Phase 2: Discover and Design
- **Intent:** Exposing every raw API endpoint creates too many tools (over 30 to 50), which confuses tool selection. Group tools by task and put hard checks inside the tools.
- **Grounded in:** [Building agents: When to fold subagents into your main agent loop](../sources/building-agents-when-to-fold-subagents-into-your-main-agent-loop.md), [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Tools are grouped by user intent instead of 1-to-1 API endpoints:** MCP servers map to source systems and expose clear, task-focused tools.
- [ ] **BP2 — Tool list stays small or uses Tool Search with deferred loading:** Avoids loading more than 30 to 50 tool definitions into the prompt at once.
- [ ] **BP3 — Preconditions, validation, and user permissions live inside tools:** Tools check access and required steps, returning plain error messages the model can act on.
- [ ] **BP4 — Mechanical work stays in code inside tools:** Formatting payloads, parsing streams, and simple lookups run in code instead of spending model tokens.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP3
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Group raw API calls into task-shaped MCP tools, turn on Tool Search when you pass 30 tools, and enforce permissions and preconditions inside the tools.

---

### ARC-04: Does one small central team own the system prompt and overall quality?

- **Lifecycle Phase:** Phase 2: Discover and Design
- **Intent:** When every team edits the system prompt directly, you get a messy Frankenprompt with conflicting rules and weak local tests.
- **Grounded in:** [Building agents: When to fold subagents into your main agent loop](../sources/building-agents-when-to-fold-subagents-into-your-main-agent-loop.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — One small central team owns the system prompt and voice:** All edits to the core prompt go through one team to keep behavior consistent.
- [ ] **BP2 — Domain teams contribute skills, tools, and skill-level evals:** Teams own modular skills and tools instead of separate subagents.
- [ ] **BP3 — Every new skill and tool is tested against the shared end-to-end eval:** Central review makes sure a change in one area does not break another.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3
- `MEDIUM RISK`: BP1 OR BP3
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Give one small central team ownership of the system prompt and the shared end-to-end eval suite while domain teams own their skills and tools.

---

### ARC-05: How do you keep context lean, use prompt caching, and handle long sessions?

- **Lifecycle Phase:** Phase 3: Build and Prove
- **Intent:** Everything loaded at startup runs on every turn. If context grows without control, cost and latency climb and important details get lost.
- **Grounded in:** [Building always-on agents](../sources/building-always-on-agents.md), [Building agents: When to fold subagents into your main agent loop](../sources/building-agents-when-to-fold-subagents-into-your-main-agent-loop.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Startup context overhead is kept small:** Only short indexes of skills, tools, and memory load upfront, pulling full files on demand.
- [ ] **BP2 — Prompt caching is turned on for stable prefixes:** Static prompts and tool definitions use prompt caching to cut cost and speed up runs.
- [ ] **BP3 — Long sessions compact old messages or start a fresh session:** Clear rules handle sessions before they hit context limits.
- [ ] **BP4 — Important facts are saved to memory before compaction:** Because compaction drops detail, key decisions and task progress are written to durable memory along the way.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP2
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Trim startup context, enable prompt caching on stable instructions, and save key progress to durable memory before compacting or rotating sessions.

---

## Pillar 4: Platform, Runtime and Always-On Setup

*Use a shared agent platform and, for proactive agents, set up durable inbox, timers, memory, and outbox components.*

### PLT-01: Are you building on a shared agent platform instead of starting from scratch each time?

- **Lifecycle Phase:** Phase 2: Discover and Design
- **Intent:** Building a brand-new runtime for every use case wastes months. One shared platform per company or business unit speeds up every next agent.
- **Grounded in:** [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md), [Building always-on agents](../sources/building-always-on-agents.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Hosting choice matches real data and team constraints:** Picked Claude Managed Agents, self-hosted Managed Agents, or custom infra based on data rules and ops capacity.
- [ ] **BP2 — Shared MCP gateway and reusable MCP servers per source system:** Connectors built for the first agent can be reused by future agents.
- [ ] **BP3 — Container lifecycle, session storage, and tracing are built early:** Full run logs, tool calls, latency, and token counts are tracked from the start.
- [ ] **BP4 — Harness, sandbox, and session log are separated for recovery:** If a sandbox or worker crashes, another can spin up and resume from the last event.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP3
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Pick a hosting model based on data residency and ops capacity. Standardize MCP servers, session storage, and observability so future agents can reuse them.

---

### PLT-02: For event-driven or always-on agents, do triggers go through a durable Event Inbox?

- **Lifecycle Phase:** Phase 2: Discover and Design
- **Intent:** Letting webhooks call the agent directly causes duplicate runs and lost events on crashes. An Event Inbox keeps events safe and ordered.
- **Grounded in:** [Building always-on agents](../sources/building-always-on-agents.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — All event sources write to a durable Event Inbox with deduplication:** Webhooks, user messages, and jobs append rows to a database table with status tracking.
- [ ] **BP2 — HTTP handlers reply fast and leave heavy checks for the run:** Avoids webhook timeouts while running deeper checks like prompt-injection checks inside the worker.
- [ ] **BP3 — Only one active worker reads an inbox at a time:** Prevents two runs from colliding, and lets a new worker retry if one crashes mid-run.
- [ ] **BP4 — Worker batches waiting events and resumes existing sessions when related:** Multiple quick messages merge into one run, and replies continue the same session.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP3
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Add a durable Event Inbox table with a fast HTTP handler and one active worker per inbox that batches pending events. Mark N/A for simple chat or synchronous agents.

---

### PLT-03: How do proactive timers (follow-ups and schedules) wake the agent?

- **Lifecycle Phase:** Phase 2: Discover and Design
- **Intent:** Proactive agents need a clean way to wake themselves up later without mixing future items into the Event Inbox.
- **Grounded in:** [Building always-on agents](../sources/building-always-on-agents.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Timers live in their own durable store separate from the inbox:** The inbox holds only ready events while future timers stay in a separate table.
- [ ] **BP2 — Follow-ups and recurring schedules are tracked cleanly:** One-time follow-ups mark as done when fired, while recurring schedules move to the next due time.
- [ ] **BP3 — A scheduler or managed schedule service fires due timers into the inbox:** A background scheduler polls due timers, updates them, and wakes the worker.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3
- `MEDIUM RISK`: BP1 AND BP3
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Store timers separately from the Event Inbox and use a scheduler or Claude Managed Agents scheduled deployments to trigger due work. Mark N/A if the agent is strictly reactive.

---

### PLT-04: How does cross-session memory keep context without copying other databases?

- **Lifecycle Phase:** Phase 2: Discover and Design
- **Intent:** Always-on agents need durable memory across runs, but should only save what they cannot look up again in existing company systems.
- **Grounded in:** [Building always-on agents](../sources/building-always-on-agents.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Memory lives in durable storage that outlives workers:** Memory files sit in a database, object store, or Managed Agents memory store.
- [ ] **BP2 — Memory stores pointers to external systems instead of stale copies:** If data already lives in a CRM or ticket tool, save a pointer instead of duplicating it.
- [ ] **BP3 — Memory is organized into instructions, user notes, past messages, and task progress:** Loads user instructions and recent messages upfront, and uses small indexes for larger notes and task files.
- [ ] **BP4 — Periodic cleanup (dreaming) removes old or conflicting memories:** Background passes review past sessions to clean up outdated entries.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3
- `MEDIUM RISK`: BP1 AND (BP2 OR BP3)
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Keep structured memory files in durable storage, save pointers to external records, and run periodic cleanup. Mark N/A for stateless single-run agents.

---

### PLT-05: How are background results delivered without spamming users?

- **Lifecycle Phase:** Phase 3: Build and Prove
- **Intent:** Background agents should send clear outcomes rather than noisy step-by-step updates, starting quiet and earning user attention.
- **Grounded in:** [Building always-on agents](../sources/building-always-on-agents.md), [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — A run can send a message, stay silent, or ask for approval:** The agent knows it can finish quietly when nothing needs user attention.
- [ ] **BP2 — An Outbox and dispatcher handle pacing and retries when needed:** Outgoing messages are stored safely so delivery failures can recover cleanly.
- [ ] **BP3 — Message frequency starts quiet and is tuned with evals:** Balances avoiding spam against missing important updates.
- [ ] **BP4 — A production smoke test confirms every tool and UI path works:** Verified the deployed agent reaches all production tools and displays results before shadow mode.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP4
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Let runs finish silently when nothing is actionable, add an Outbox if you need pacing or retries, tune message volume with evals, and run a production smoke test.

---

## Pillar 5: Security, Permissions and Governance

*Keep credentials outside the agent, enforce least privilege, gate risky actions, and keep a clear audit trail.*

### SEC-01: Are the sandbox, network access, and credentials isolated from the agent?

- **Lifecycle Phase:** Phase 2: Discover and Design
- **Intent:** Agents should run inside an isolated sandbox and never hold raw passwords or production tokens inside their own environment.
- **Grounded in:** [Building always-on agents](../sources/building-always-on-agents.md), [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md), [How to prepare for AI-driven code modernization projects](../sources/how-to-prepare-for-ai-driven-code-modernization-projects.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Agent and tools run in a sandbox with restricted network egress:** Filesystem and outbound network access are locked down to approved endpoints only.
- [ ] **BP2 — An external proxy or Vault injects credentials outside the sandbox:** The agent sends requests without secrets and a proxy adds the real credentials before forwarding.
- [ ] **BP3 — The Claude model endpoint is approved for this data level:** Security approved the API, Bedrock, Vertex, or Claude Code path for this source code or customer data.
- [ ] **BP4 — Secrets and PII are masked in test, eval, and dev environments:** Sensitive data rules are agreed before any data moves into evals or branches.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP3
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Move credentials out of the sandbox into a proxy or Managed Agents Vault, lock down network egress, confirm model approval, and mask PII in eval datasets.

---

### SEC-02: Are agent identity and read/write permissions enforced technically?

- **Lifecycle Phase:** Phase 2: Discover and Design
- **Intent:** Giving an agent broad admin access turns a small mistake into a major incident. Permissions must be enforced in tools and IAM, not just in prompts.
- **Grounded in:** [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md), [How to prepare for AI-driven code modernization projects](../sources/how-to-prepare-for-ai-driven-code-modernization-projects.md), [Building agents: When to fold subagents into your main agent loop](../sources/building-agents-when-to-fold-subagents-into-your-main-agent-loop.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Clear read, write, and human-only boundaries exist for every system:** Documented list of what the agent can read, what it can write, and what stays human-only.
- [ ] **BP2 — Least privilege is enforced in code and IAM, not just prompts:** Coding agents write only to modernization branches with no prod keys, and tools check per-user rights.
- [ ] **BP3 — The agent has its own identity for audit logs:** Every read and write is tied to the agent identity instead of a shared admin account.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3
- `MEDIUM RISK`: BP1 AND BP2
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Write an entitlement list (read, write, human-only), give the agent its own least-privilege identity, and enforce limits in IAM and tool code.

---

### SEC-03: How do you control automatic vs. human-approved tool calls?

- **Lifecycle Phase:** Phase 2: Discover and Design
- **Intent:** Agents working on their own need clear rules for every tool call: run automatically, block with a safety check, or pause for human approval.
- **Grounded in:** [Building always-on agents](../sources/building-always-on-agents.md), [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Every tool call is mapped to auto-run, block, or human approval:** Clear permission policy defines how each action is handled.
- [ ] **BP2 — Auto-mode safety classifiers check risky actions at runtime:** Classifiers block dangerous actions so Claude can pick a safer path without bothering users for every step.
- [ ] **BP3 — Irreversible actions pause with deferred tool calls for human approval:** The session saves mid-call, asks the user for approval, frees the worker for other tasks, and resumes when answered.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3
- `MEDIUM RISK`: BP1 AND (BP2 OR BP3)
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Set up tiered runtime permission policies: allow safe reads, check risky actions with classifiers, and pause irreversible actions using deferred tool calls.

---

### SEC-04: How do you protect against prompt injection and untrusted external content?

- **Lifecycle Phase:** Phase 2: Discover and Design
- **Intent:** When an agent reads outside emails, webhooks, or docs, hidden instructions can try to hijack tool calls or poison memory.
- **Grounded in:** [Building always-on agents](../sources/building-always-on-agents.md), [How to prepare for AI-driven code modernization projects](../sources/how-to-prepare-for-ai-driven-code-modernization-projects.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — External inputs are checked for prompt injection during the run:** Untrusted content is screened before triggering sensitive tools.
- [ ] **BP2 — Memory is attached read-only when reading untrusted external content:** Stops outside inputs from writing bad instructions into long-term memory.
- [ ] **BP3 — Generated code and new packages pass security and license scans:** Automated scans check every new dependency or code change the agent produces.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3
- `MEDIUM RISK`: BP1 OR BP2
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Add prompt-injection checks inside the run, mount memory read-only when handling external content, and run automated security and license scans on generated code.

---

### SEC-05: Are compliance reviews running early and is every action traceable?

- **Lifecycle Phase:** Phase 4: Go Live
- **Intent:** Doing the first security review the week before launch almost always delays go-live. Regulated teams also need a full trail from every output back to the transcript.
- **Grounded in:** [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md), [How to prepare for AI-driven code modernization projects](../sources/how-to-prepare-for-ai-driven-code-modernization-projects.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Security, risk, and compliance join from Phase 1 or 2:** Governance teams review the ARD and acceptance bar early instead of at the end.
- [ ] **BP2 — Every output or PR links to its transcript, prompt version, and test evidence:** Auditors can trace any result back to the exact agent version, tool calls, and checks.
- [ ] **BP3 — Governance docs and SOPs are updated before launch:** Company compliance docs accurately describe the new agent process.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3
- `MEDIUM RISK`: BP1 AND BP2
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Bring risk and compliance in on day one, link every output or PR to its full transcript and release version, and update governance docs before sign-off.

---

## Pillar 6: Evals, Shadow Mode and Operations

*Test on real data, improve in a disciplined loop, prove it in shadow mode, control token costs, and keep an owner after launch.*

### EVO-01: Are your evals built from real production snapshots with a held-out test set?

- **Lifecycle Phase:** Phase 3: Build and Prove
- **Intent:** Agents tested only on fake or cleaned-up data run into surprises in production. Real snapshots, saved explanations, and a held-out set keep scores honest.
- **Grounded in:** [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md), [Building agents: When to fold subagents into your main agent loop](../sources/building-agents-when-to-fold-subagents-into-your-main-agent-loop.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Evals use uncleaned snapshots of live systems through mock MCPs:** Keeps real-world messiness and matches the real mix of normal and hard cases.
- [ ] **BP2 — Cases save the SME explanation (not just pass/fail) and are version-locked:** Explanations help fix bugs, and locked versions make sure score changes reflect agent updates.
- [ ] **BP3 — A held-out set is kept aside for pre-release checks:** Cases never used during tuning confirm the agent did not just memorize the eval set.
- [ ] **BP4 — Graders reflect error cost and SMEs have a simple review UI:** One command grades all cases, weights missed critical errors higher, and lets SMEs leave plain feedback.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP4
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Create a version-locked golden set from live production snapshots using mock MCPs. Save SME rationales in a simple review UI, keep a held-out set, and weight graders by error cost.

---

### EVO-02: Do you improve the agent by grouping trace failures and shipping versioned releases?

- **Lifecycle Phase:** Phase 3: Build and Prove
- **Intent:** Fixing one bug at a time often breaks something else. Run multiple trials, group the most common failure patterns across traces, and fix the biggest problem first.
- **Grounded in:** [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md), [Building agents: When to fold subagents into your main agent loop](../sources/building-agents-when-to-fold-subagents-into-your-main-agent-loop.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Each round runs the full eval set with multiple trials:** Catches flaky failures and checks which exact cases flipped from pass to fail.
- [ ] **BP2 — Full traces are reviewed and grouped by failure type before patching:** SMEs and Claude Code find root causes so the team fixes the most common failure mode first.
- [ ] **BP3 — Ground-truth labels are also fixed when old policy is found:** Checks disagreements against current rules so the golden dataset stays right.
- [ ] **BP4 — Hillclimbing has a budget, a stop rule, and versioned releases:** Uses a small set for quick checks, runs the full set to confirm, and tags every release.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP4
- `MEDIUM RISK`: BP1 AND BP2
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Run multi-trial evals, group trace failures with Claude Code, patch the biggest failure cluster first, check ground truth, and ship versioned releases within an eval budget.

---

### EVO-03: Are you testing in production shadow mode or a small pilot before full launch?

- **Lifecycle Phase:** Phase 3: Build and Prove
- **Intent:** Test environments never show every real integration quirk or live edge case. Shadow mode proves the agent on live traffic with zero customer risk.
- **Grounded in:** [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md), [How to prepare for AI-driven code modernization projects](../sources/how-to-prepare-for-ai-driven-code-modernization-projects.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Agent runs in production shadow mode without acting on outputs:** Gets to shadow mode early to test live tools, latency, and real data.
- [ ] **BP2 — SMEs grade the agent and today's human process on the same rubric:** Gives a fair side-by-side comparison before go-live.
- [ ] **BP3 — Every error found in shadow mode or pilot goes into the golden set:** Real mistakes strengthen the regression suite before launch.
- [ ] **BP4 — For batch or modernization work, a small end-to-end pilot proves the flow first:** Fixes workflow and review issues while small before scaling to the full codebase.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3
- `MEDIUM RISK`: (BP1 OR BP4) AND BP3
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Get into production shadow mode early, grade both the agent and current process on the same rubric, and add every mistake back into the golden dataset.

---

### EVO-04: Are you tracking token costs, latency, and picking the right model per step?

- **Lifecycle Phase:** Phase 3: Build and Prove
- **Intent:** Retries, heavy checks, and large prompts can quickly grow token bills. Measuring real pilot spend helps you optimize without losing quality.
- **Grounded in:** [How to prepare for AI-driven code modernization projects](../sources/how-to-prepare-for-ai-driven-code-modernization-projects.md), [Building agents: When to fold subagents into your main agent loop](../sources/building-agents-when-to-fold-subagents-into-your-main-agent-loop.md), [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Token usage and cost per case are measured in pilot or shadow mode:** Estimates full-scale cost floor and sets alerts for cost spikes.
- [ ] **BP2 — Cheap deterministic checks run before expensive model checks:** Fast checks like lint, compile, or schema checks fail early before spending tokens.
- [ ] **BP3 — Model choice and retry rates are checked with real numbers:** Uses Sonnet for high-volume mechanical steps and stronger models for hard reasoning, making sure cheap retries do not cost more.
- [ ] **BP4 — Cost tweaks are tested one at a time against evals:** Caching, token trimming, and effort tuning are verified so quality stays high.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND (BP2 OR BP3)
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Measure token cost per case during pilot or shadow mode, put cheap checks before heavy verification, check retry rates by model tier, and test cost optimizations one change at a time.

---

### EVO-05: Do you have a clear go-live owner, rollback trigger, and ongoing maintenance plan?

- **Lifecycle Phase:** Phase 4 and 5: Go Live and Sustain
- **Intent:** Launches stall when nobody owns the final call or operations are not ready. After launch, agents drift fast without an owner and regular evals.
- **Grounded in:** [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — One decision owner makes the final go/no-go call using the evidence:** Avoids stalled approvals by naming one accountable sign-off owner.
- [ ] **BP2 — Phased rollout, cutover plan, and clear rollback trigger are ready:** Starts with the strongest case types, lowers human review as trust grows, and lets on-call roll back without a meeting.
- [ ] **BP3 — User training makes overriding and escalating feel normal:** Users know what the agent does, how it helps their day, and that overriding it is expected.
- [ ] **BP4 — Named tech and SME owners run QA, drift alerts, and keep SOPs in sync:** Changes follow normal release pipelines, live errors feed evals, model upgrades are routine, and SOPs stay matched with agent prompts.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP2 AND BP4
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Name one go-live decision owner and ongoing tech plus SME owners before launch. Write a clear rollback trigger, train users on overrides, and keep SOPs and agent instructions updated together.

---
