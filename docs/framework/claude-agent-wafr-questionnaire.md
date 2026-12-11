# Claude AI Agent Well-Architected Review (WAFR)

> A Well-Architected Framework and client discovery questionnaire for taking AI agent ideas from intake and design through evaluation, production proof, and sustained operations on the Claude Platform. Grounded in Anthropic Forward Deployed Engineering and Applied AI field practices.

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
| 1 | **Use Case Fit & Organizational Readiness** | 5 | Evaluate whether the problem is genuinely agent-shaped, commercially viable, and organizationally ready to build before committing an engineering team. |
| 2 | **Discovery, Specification & Acceptance Bar** | 5 | Capture how work is actually done today, reimagine the target workflow, and lock written acceptance criteria or automated verification certificates before building. |
| 3 | **Agent Architecture & Context Engineering** | 5 | Favor a disciplined single-agent loop with progressive disclosure of skills and tools, avoiding Conway's-law subagent sprawl, Frankenprompts, and rigid harnesses. |
| 4 | **Platform, Stateful Runtime & Always-On Primitives** | 5 | Build a reusable agent platform (MCP gateway, sandboxed runtime, observability) and—for proactive or always-on agents—durable inbox, timer, memory, and outbox primitives. |
| 5 | **Security, Permissions & Governance** | 5 | Protect credentials, enforce least-privilege sandboxing, gate high-risk actions with classifiers or deferred human approvals, and maintain full audit traceability. |
| 6 | **Evaluations, Production Proof & Operations** | 5 | Prove agent quality on production-faithful evals, hillclimb systematically, validate in shadow mode, optimize token economics, and sustain performance over time. |

---

## Pillar 1: Use Case Fit & Organizational Readiness

*Evaluate whether the problem is genuinely agent-shaped, commercially viable, and organizationally ready to build before committing an engineering team.*

### UCR-01: Have you ruled out simpler, non-agentic solutions step by step?

- **Lifecycle Phase:** Phase 1: Prioritize
- **Intent:** A common failure mode is building an agent for work that turns out to be deterministic once the rules are written down. Evaluate each step of the process and use the simplest tool that fits before committing to an agent.
- **Grounded in:** [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Decomposed the workflow step-by-step into deterministic vs. high-judgment steps:** Plain code handles deterministic steps, ML models handle prediction, OR solvers handle optimization, and single API calls handle one-pass classification or summarization.
- [ ] **BP2 — Verified that existing Claude products do not already cover the workflow:** Checked whether Claude.ai, Claude Code, or an out-of-the-box product can solve the need before building a custom agent.
- [ ] **BP3 — Confirmed multi-step orchestration and ambiguity require model reasoning:** Each case requires interpreting context, policy, or ambiguity across multiple steps and systems rather than following fixed branching rules.
- [ ] **BP4 — Verified steerability, verifiable output, and one-sentence definability:** A written SOP/policy exists (or can be written in days), the output is structured and checkable, and the trigger, inputs, and definition of done can each be stated in one sentence.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP3
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Run Anthropic's 'Should this be an agent?' technical checklist before scoping. Split the workflow into deterministic steps (code) and high-judgment steps (agent). If the trigger, inputs, and done state cannot each be defined in one sentence, narrow the scope before designing.

---

### UCR-02: Does the use case clear commercial viability, error tolerance, and durability bars?

- **Lifecycle Phase:** Phase 1: Prioritize
- **Intent:** Even technically agent-shaped ideas fail to deliver value if volume does not clear ROI, error modes are intolerable without compensating controls, or upcoming model releases will make the custom build obsolete.
- **Grounded in:** [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md), [How to prepare for AI-driven code modernization projects](../sources/how-to-prepare-for-ai-driven-code-modernization-projects.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Measurable business value and risk-of-inaction are quantified:** Target outcome is tied to cost, cycle time, capacity, revenue, or risk reduction (including the risk of not modernizing or not automating).
- [ ] **BP2 — Volume and frequency justify ROI including per-case token and operational cost:** Case volume is high enough to clear an ROI bar once inference, verification, and maintenance costs are accounted for.
- [ ] **BP3 — Error tolerance and layered compensating controls are defined:** Workflow error tolerance is explicit, and layered controls (maker-checker, reconciliations, attestations) prevent a single missed check from reaching final output.
- [ ] **BP4 — Use case durability is validated over a 12+ month horizon:** The build creates lasting organizational leverage (SOPs, evals, platform) rather than a brittle wrapper likely to be obsoleted by the next model release.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP3
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Quantify baseline volume, cycle time, and cost per case. Document error tolerance and layered compensating controls with risk stakeholders. For modernization initiatives, explicitly weigh the risk of inaction (EOL runtimes, security exposure, shrinking expertise).

---

### UCR-03: Are systems, environments, and production-like data access ready before kickoff?

- **Lifecycle Phase:** Phase 1: Prioritize
- **Intent:** Most schedule risk in enterprise agent builds sits in environment provisioning, system access, and data availability rather than agent coding itself.
- **Grounded in:** [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md), [How to prepare for AI-driven code modernization projects](../sources/how-to-prepare-for-ai-driven-code-modernization-projects.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Source systems, APIs, credentials, and network paths are named and confirmed:** Every system the agent reads from or writes to is identified with a confirmed integration path so MCP servers are not blocked later.
- [ ] **BP2 — A production-mirroring test environment or dedicated remote host is provisioned:** Engineers have a staging/test environment that mirrors production shape and test capacity.
- [ ] **BP3 — Read access to live production data (with snapshotting) is approved or scheduled:** Team can snapshot live production systems for evals and shadow mode rather than relying on hand-picked historical cases or synthetic data.
- [ ] **BP4 — Access requests and security/architecture reviews are initiated on day one:** Cross-team dependencies (infra, QA, security, compliance) are opened in parallel before build starts.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP4
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Route the use case to 'Delay' with a concrete checklist of missing prerequisites until firm dates exist for system access, test environment, and data snapshots. Kick off access requests and security reviews on day one.

---

### UCR-04: Are executive sponsorship, a single business DRI, and dedicated SME capacity committed?

- **Lifecycle Phase:** Phase 1: Prioritize
- **Intent:** Even a strong agent delivers little impact if there is no single decision-maker to settle disputed cases, SMEs lack allocated weekly time, or teams are unwilling to change how they work.
- **Grounded in:** [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md), [How to prepare for AI-driven code modernization projects](../sources/how-to-prepare-for-ai-driven-code-modernization-projects.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — A single business DRI has authority to settle conflicting rules and edge cases:** One named business owner resolves disputes across teams during discovery, eval labeling, and go-live.
- [ ] **BP2 — SMEs have dedicated, protected weekly hours for discovery and eval review:** Subject matter experts are formally allocated time—not squeezed in on top of a full day job.
- [ ] **BP3 — An executive sponsor is committed to unblocking cross-team dependencies:** Leadership can sponsor policy shifts (such as tiered review/promotion policies) and unblock security/IT queues.
- [ ] **BP4 — An engineer is assigned to build/deploy connectors and target users are ready for adoption:** Technical ownership for MCP/runtime integration is staffed and the receiving operations team is aligned on new ways of working.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP2
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Do not assign a dedicated build team until a business DRI, executive sponsor, connector engineer, and protected weekly SME hours are explicitly committed.

---

### UCR-05: For modernization or migration initiatives, is the target scope type explicitly agreed?

- **Lifecycle Phase:** Phase 1: Prioritize
- **Intent:** Leaving unresolved whether a project is an Uplift (same-stack bump), Transform (cross-stack rewrite with fixed behavior), or Reimagine (greenfield rebuild with new behavior) causes constant disputes over what 'correct' means.
- **Grounded in:** [How to prepare for AI-driven code modernization projects](../sources/how-to-prepare-for-ai-driven-code-modernization-projects.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Stakeholders aligned on Uplift vs. Transform vs. Reimagine scope:** Explicit consensus exists on whether behavior stays fixed (Uplift/Transform) or changes (Reimagine).
- [ ] **BP2 — Current-state dependency map and extracted business rules exist:** Codebase dependencies and undocumented business rules are mapped (e.g., via build logs, traces, or Claude Code modernization assessment).
- [ ] **BP3 — Cutover vs. in-place modernization strategy (and code-freeze policy) is agreed:** For live codebases, teams agreed on leaf-inward partitioning, code-freeze windows, and CI/CD compatibility gates.
- [ ] **BP4 — Dependent teams are aligned on participation and review commitments:** Upstream and downstream teams owning dependent systems agreed on how they will review and sign off.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP2
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Hold an alignment workshop between production owners and engineering to lock the modernization type (Uplift, Transform, or Reimagine) and map codebase dependencies before writing workflow automation. Mark N/A if this is a greenfield business-process agent.

---

## Pillar 2: Discovery, Specification & Acceptance Bar

*Capture how work is actually done today, reimagine the target workflow, and lock written acceptance criteria or automated verification certificates before building.*

### DSP-01: How are you capturing current-state workflows, undocumented edge cases, and baseline metrics?

- **Lifecycle Phase:** Phase 2: Discover & Design
- **Intent:** In most enterprises, real process knowledge lives in SMEs' heads rather than up-to-date SOPs. Structured discovery protects SME time and establishes the baseline for proving value.
- **Grounded in:** [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md), [How to prepare for AI-driven code modernization projects](../sources/how-to-prepare-for-ai-driven-code-modernization-projects.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — End-to-end deep-dive sessions observe SMEs executing real cases:** Engineers and SMEs walk through actual work end-to-end, documenting every system, tool, and instinctual edge case.
- [ ] **BP2 — Discovery sessions are recorded and analyzed to accelerate documentation:** Sessions are captured so Claude can help synthesize SOPs, decision logic, and edge-case inventories.
- [ ] **BP3 — Baseline metrics (volume, cycle time, error rate, quality) are recorded:** Current-state performance is measured upfront to serve as the objective value baseline after launch.
- [ ] **BP4 — An Agent Requirement Document (ARD) is started on day one of discovery:** Gaps in the living ARD drive the agenda of each SME session rather than open-ended interviews.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP3
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Draft an Agent Requirement Document (ARD) on day one covering business problem, current-state workflow, proposed scope, guardrails, evals, security, and risks. Use gaps in the ARD to structure recorded SME deep-dive sessions and capture baseline metrics.

---

### DSP-02: Have you reimagined the target-state workflow at the same detail level as the current state?

- **Lifecycle Phase:** Phase 2: Discover & Design
- **Intent:** Simply dropping an agent into a legacy human workflow misses value and creates hidden gaps. Writing the target state at equal granularity lets SMEs verify nothing critical was dropped.
- **Grounded in:** [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Target-state workflow explicitly maps agent steps vs. human steps:** Clearly specifies which steps the agent executes, which stay human, and how human roles change.
- [ ] **BP2 — Current and target states are written at matching granularity for side-by-side SME review:** SMEs have laid both workflows side by side to confirm no compliance check or edge case was silently dropped.
- [ ] **BP3 — Escalation paths and unhandled-case routing are defined:** Explicitly defines what happens when the agent hits ambiguity, low confidence, or an out-of-scope case.
- [ ] **BP4 — Integration with upstream/downstream dependent workflows is mapped:** Interaction points (triggers, UI where outputs appear, overrides) fit cleanly into surrounding business processes.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP3
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Document the reimagined target-state workflow at the exact same level of detail as the current-state process. Review side by side with SMEs to verify triggers, human review points, escalations, and downstream handoffs.

---

### DSP-03: Are written acceptance criteria agreed with all approvers and locked before production testing?

- **Lifecycle Phase:** Phase 2: Discover & Design
- **Intent:** A moving acceptance bar is one of the most common reasons enterprise agent go-lives stall. Criteria must be agreed in writing at design time, calibrated on real data, and locked before production testing.
- **Grounded in:** [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Accuracy targets, sampling coverage, and regression approach are documented:** Quantitative quality targets and how they will be measured are written down.
- [ ] **BP2 — Critical errors (never-miss mistakes) are tiered with risk and compliance:** A short list of unacceptable errors is agreed and assigned stricter risk-tiered accuracy targets.
- [ ] **BP3 — Entitlements, HITL checkpoints, interaction UX, and business metrics are included:** Acceptance criteria cover read/write boundaries, human-only actions, override UX, and leading/lagging business KPIs.
- [ ] **BP4 — Approvers signed off on the criteria upfront as a go-live gate (not a ceiling):** Targets are calibrated after early experiments and locked before production testing so go-live sign-off becomes mechanical.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP2
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Co-author the written acceptance criteria with business, risk, and compliance approvers during Phase 2. Include risk-tiered critical errors, HITL gates, entitlements, and business metrics, and lock the bar prior to production testing.

---

### DSP-04: Have you defined an automated verification certificate for high-throughput agent outputs?

- **Lifecycle Phase:** Phase 2: Discover & Design
- **Intent:** For code modernization or high-volume agentic generation, every output needs machine-checkable evidence ('the certificate') so the agent can self-iterate and humans can trust the evidence without inspecting every line.
- **Grounded in:** [How to prepare for AI-driven code modernization projects](../sources/how-to-prepare-for-ai-driven-code-modernization-projects.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Verification checks run automatically without a human in the loop:** Tests, builds, type checks, static analysis, and security scans run automatically so the agent iterates until passing.
- [ ] **BP2 — Differential, replay, or behavioral-spec verification matches the project type:** Original test suites (Uplift), traffic replay/differential tests (Transform), or spec-based tests + adversarial reviews (Reimagine) are included.
- [ ] **BP3 — Independent adversarial review in a fresh context window is part of verification:** A separate Claude instance with a fresh context reviews changes against the spec/target for blocking issues.
- [ ] **BP4 — Reviewers co-authored the certificate and confirmed they trust its evidence:** The people who promote changes helped write the certificate and verified it closes legacy test/telemetry gaps.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP4
- `MEDIUM RISK`: BP1 AND (BP2 OR BP3)
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Define a machine-checkable verification certificate co-authored with reviewers. Where legacy tests or telemetry are thin, use Claude upfront to build missing tests, replay harnesses, or staging benchmarks.

---

### DSP-05: Is a tiered human review and promotion policy agreed in advance to match agent throughput?

- **Lifecycle Phase:** Phase 2: Discover & Design
- **Intent:** Agents produce outputs faster than humans can review diff-by-diff or case-by-case. Without an agreed tiered promotion policy, review becomes the bottleneck or individual approvers hesitate to sign off.
- **Grounded in:** [How to prepare for AI-driven code modernization projects](../sources/how-to-prepare-for-ai-driven-code-modernization-projects.md), [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Outputs/changes are tiered by blast radius and agent confidence:** Full human review is reserved for high-risk/critical paths, while low-risk, high-confidence tiers use lighter review.
- [ ] **BP2 — Review output format is co-designed with SMEs to highlight flagged decisions:** Reviewers see structured evidence and flagged decisions directly without wading through raw diffs or transcripts.
- [ ] **BP3 — Recurring review flags are fixed at the source in the workflow or certificate:** Teams cluster repeated flags and patch prompts/skills/checks instead of manually reviewing the same issue repeatedly.
- [ ] **BP4 — Leadership explicitly sponsors the promotion policy and shared risk model:** Executive directive backs lighter review tiers so accountability is shared organizationally rather than pinned on one reviewer.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP2
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Establish a written, leadership-sponsored tiered promotion policy aligned with existing change management. Front-load SME hours on early samples to tune output formats and earn confidence for lighter review tiers.

---

## Pillar 3: Agent Architecture & Context Engineering

*Favor a disciplined single-agent loop with progressive disclosure of skills and tools, avoiding Conway's-law subagent sprawl, Frankenprompts, and rigid harnesses.*

### ARC-01: Have you defaulted to a single-agent loop and justified any subagents by context boundaries?

- **Lifecycle Phase:** Phase 2: Discover & Design
- **Intent:** Enterprises often mirror their org chart in subagents (Conway's law), causing lossy handoffs ('telephone game'), subagent sprawl, and 2x latency. Modern Claude models handle far more in a single loop.
- **Grounded in:** [Building agents: When to fold subagents into your main agent loop](../sources/building-agents-when-to-fold-subagents-into-your-main-agent-loop.md), [Building always-on agents](../sources/building-always-on-agents.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Architecture starts with a single open-ended agent loop with harness budgets and write gates:** One model plans and executes in one shared context window, revising its plan mid-turn as raw tool results arrive.
- [ ] **BP2 — Subagents are only used when justified by context bloat, parallelism, or tool/instruction conflict:** Multi-agent splits are backed by measurable eval evidence rather than org-chart ownership.
- [ ] **BP3 — Any kept subagents are decomposed by context boundary and called as tools with a shared schema:** Main agent retains user conversation ownership, calls subagents as tools for isolated work (e.g., black-box verification), and verifies compact results.
- [ ] **BP4 — Rigid pre-routing pipelines and legacy prompt workarounds are audited and removed:** Unnecessary intent classifiers, fixed reasoning pipelines, and older-model rules are audited (e.g., via /claude-api prompt-audit) so the model does the reasoning.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP4
- `MEDIUM RISK`: BP1 OR (BP2 AND BP3)
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Default to a single agent loop with turn/cost budgets and write gates. If migrating an existing multi-agent system, build an end-to-end eval and fold tightly coupled subagents into skills + tools one at a time, keeping a subagent only if the folded version scores worse.

---

### ARC-02: Are domain procedures and reference knowledge progressively disclosed via skills and knowledge bases?

- **Lifecycle Phase:** Phase 2: Discover & Design
- **Intent:** Loading every instruction and policy upfront bloats context and degrades quality. Progressive disclosure keeps the initial context lean while letting the agent load specialized procedures on demand.
- **Grounded in:** [Building agents: When to fold subagents into your main agent loop](../sources/building-agents-when-to-fold-subagents-into-your-main-agent-loop.md), [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Domain workflows, ordering, and judgment rules live in modular Skills:** Agent sees short skill descriptions and loads full skill instructions only when relevant to the task.
- [ ] **BP2 — Reference material (policies, specs, metrics) sits in searchable knowledge bases or skill reference files:** Agent pulls facts on demand via search/lookup tools instead of code blindly pasting large context into prompts.
- [ ] **BP3 — Skill descriptions are tuned and tested for accurate triggering:** Evals explicitly verify that the agent loads the right skill for each task rather than ignoring or misfiring skills.
- [ ] **BP4 — Skills have team DRIs and are periodically audited/pruned to prevent skill sprawl:** Each skill ships with its own evals and is maintained/pruned (e.g., via /skill-creator and /skill-doctor) to remove dead weight.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP2
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Move domain SOPs out of the core system prompt into progressively disclosed Skills, put reference facts behind search tools, and assign team DRIs with skill-level evals and periodic pruning.

---

### ARC-03: Are MCP tools designed around agent tasks with deferred loading and in-tool guardrails?

- **Lifecycle Phase:** Phase 2: Discover & Design
- **Intent:** Mirroring raw REST endpoints leads to bloated tool lists (>30–50 tools) where tool selection degrades. Well-designed tools encapsulate mechanical logic, preconditions, and per-user permission checks.
- **Grounded in:** [Building agents: When to fold subagents into your main agent loop](../sources/building-agents-when-to-fold-subagents-into-your-main-agent-loop.md), [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Tools are grouped by agent task / user intent rather than 1:1 API endpoint mirrors:** MCP servers are organized by source system, exposing cohesive task-shaped tools with clean schemas.
- [ ] **BP2 — Active tool definitions stay lean or use Tool Search with deferred loading:** Avoids loading >30–50 tool definitions simultaneously into the system prompt.
- [ ] **BP3 — Hard preconditions, validation, and per-user permission checks live inside the tools:** Tools validate required prior outputs and user entitlements, returning plain-text actionable refusals the model can reason over.
- [ ] **BP4 — Mechanical work (payload construction, stream parsing, cheap entity resolution) stays in code:** Deterministic formatting and glue code execute reliably inside tools rather than wasting model tokens.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP3
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Refactor 1:1 API wrappers into task-oriented MCP tools, enable Tool Search with deferred loading when exceeding ~30 tools, and enforce preconditions and user permissions inside tools with clear error messages.

---

### ARC-04: Does a small central team own the system prompt and end-to-end quality bar?

- **Lifecycle Phase:** Phase 2: Discover & Design
- **Intent:** When every contributing team edits the system prompt directly, organizations end up with a 'Frankenprompt' full of conflicting instructions, inconsistent voice, and watered-down localized evals.
- **Grounded in:** [Building agents: When to fold subagents into your main agent loop](../sources/building-agents-when-to-fold-subagents-into-your-main-agent-loop.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — One small central team owns the core system prompt and agent voice:** Prevent ad-hoc edits by routing all core system prompt changes through a single owning team.
- [ ] **BP2 — Domain teams contribute via vetted skills, tools, and skill-level evals:** Teams shift ownership from standalone subagents to modular skills and MCP tools.
- [ ] **BP3 — Every new skill, tool, and eval is vetted against the shared end-to-end eval before shipping:** Central gatekeeping ensures local improvements do not cause regressions elsewhere in the agent.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3
- `MEDIUM RISK`: BP1 OR BP3
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Establish a small central platform/quality team that owns the system prompt and shared end-to-end eval suite, while domain teams own their respective skills, tools, and local evals.

---

### ARC-05: How do you manage context window overhead, prompt caching, and long-session compaction?

- **Lifecycle Phase:** Phase 3: Build & Prove
- **Intent:** System prompts, tool definitions, and memory files are loaded on every run. Unmanaged context growth drives up latency and cost and causes critical details to be lost during compaction.
- **Grounded in:** [Building always-on agents](../sources/building-always-on-agents.md), [Building agents: When to fold subagents into your main agent loop](../sources/building-agents-when-to-fold-subagents-into-your-main-agent-loop.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Initial per-run context overhead (prompt, tools, memory indexes) is kept lean:** Only compact indexes of skills, tools, and memory files load at startup; full details are pulled on demand.
- [ ] **BP2 — Prompt caching is enabled on stable context prefixes:** Static system prompts, tool definitions, and stable instructions leverage prompt caching to cut cost and latency.
- [ ] **BP3 — Session compaction or session rollover strategy is defined for long-running work:** Sessions compact older messages or start fresh sessions before hitting context limits.
- [ ] **BP4 — Critical state is persisted to durable memory before compaction or session end:** Because compaction loses detail, important facts and task progress are written to memory along the way.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP2
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Audit initial context overhead, enable prompt caching on stable prefixes, and implement explicit compaction/rollover rules paired with durable memory writes so critical state survives.

---

## Pillar 4: Platform, Stateful Runtime & Always-On Primitives

*Build a reusable agent platform (MCP gateway, sandboxed runtime, observability) and—for proactive or always-on agents—durable inbox, timer, memory, and outbox primitives.*

### PLT-01: Are you building on a reusable enterprise/BU agent platform rather than bespoke per-agent infrastructure?

- **Lifecycle Phase:** Phase 2: Discover & Design
- **Intent:** Designing a new platform for every agent wastes months. One shared runtime, MCP gateway, and observability stack per enterprise or business unit compounds speed across every subsequent agent.
- **Grounded in:** [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md), [Building always-on agents](../sources/building-always-on-agents.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Hosting model (Claude Managed Agents, self-hosted Managed Agents, or custom) is chosen based on real constraints:** Decision accounts for data residency, existing platform team skills, operational capacity, and handover ownership.
- [ ] **BP2 — Shared MCP gateway and reusable MCP servers are designed per source system:** Connectors built for the first agent can be reused by future agents in the same business unit.
- [ ] **BP3 — Container lifecycle, session state storage, and observability are built into the platform early:** Full execution traces (tool calls, reasoning, latency, tokens) and session logs are captured from day one.
- [ ] **BP4 — Harness, sandbox, and session log are decoupled for fault recovery:** If a sandbox or worker crashes, another can be provisioned and resume from the last event in the session log.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP3
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Select a hosting model (Claude Managed Agents, self-hosted Managed Agents, or custom SDK runtime) aligned with data residency and ops capacity. Standardize MCP servers, session storage, and tracing so the platform carries over to future agents.

---

### PLT-02: For event-driven or always-on agents, do you decouple triggers via a durable Event Inbox?

- **Lifecycle Phase:** Phase 2: Discover & Design
- **Intent:** Having webhooks or schedules invoke the agent directly causes competing concurrent runs and dropped events on crashes. A durable Event Inbox ensures reliability and single-worker serialization.
- **Grounded in:** [Building always-on agents](../sources/building-always-on-agents.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — All event sources write to a durable Event Inbox (with status tracking and deduplication):** Webhooks, user messages, and background jobs append deduplicated rows to durable storage rather than invoking the agent directly.
- [ ] **BP2 — HTTP handlers acknowledge events quickly and defer deep checks to the run:** Avoids webhook provider timeouts while deferring heavy validation (such as prompt-injection checks) to the worker run.
- [ ] **BP3 — Only one active worker processes an inbox at a time, using the inbox as source of truth:** Prevents race conditions and duplicate work; crashed workers allow a replacement to pick up pending events safely.
- [ ] **BP4 — Worker batches pending events and routes continuations to existing sessions:** Rapid sequential messages merge into one run; replies resume existing sessions while new topics open new sessions.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP3
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Introduce a durable Event Inbox (e.g., relational DB table per user/entity) with a fast-acking handler and single-active-worker pattern that batches pending events. Mark N/A for purely synchronous, single-turn user-prompted agents.

---

### PLT-03: How are proactive timers (follow-ups and recurring schedules) stored and fired?

- **Lifecycle Phase:** Phase 2: Discover & Design
- **Intent:** Proactive agents need to wake themselves up for deadlines and cadences without polluting the Event Inbox with future-dated items.
- **Grounded in:** [Building always-on agents](../sources/building-always-on-agents.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Timers live in a durable store separate from the Event Inbox:** Event Inbox holds only ready-to-work events; future follow-ups and schedules live in a dedicated timer store.
- [ ] **BP2 — Schema distinguishes one-shot follow-ups from recurring schedules:** Follow-ups mark done when fired; recurring schedules advance their due time to the next occurrence.
- [ ] **BP3 — A dedicated scheduler (or durable execution engine / scheduled deployment) enqueues due events:** Scheduler polls due timers, updates timer state atomically, and pushes an event into the inbox (or starts a scheduled session).

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3
- `MEDIUM RISK`: BP1 AND BP3
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Separate durable timer storage from the Event Inbox and use a scheduler or Claude Managed Agents scheduled deployments to enqueue due events cleanly. Mark N/A if the agent is strictly reactive.

---

### PLT-04: How does durable cross-session memory maintain continuity without duplicating systems of record?

- **Lifecycle Phase:** Phase 2: Discover & Design
- **Intent:** Stateful agents working across disjointed runs need durable memory that outlives workers, stores only what cannot be looked up elsewhere, and stays curated over time.
- **Grounded in:** [Building always-on agents](../sources/building-always-on-agents.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Memory lives in durable storage (DB, object store, or Managed Agents memory store) that outlives workers:** Memory files are versioned and synced across runs rather than tied to ephemeral container disks.
- [ ] **BP2 — Memory stores only what cannot be looked up again (using pointers for external records):** Avoids stale copies of issue trackers or CRM records by saving pointers instead of duplicating data.
- [ ] **BP3 — Memory is structured into clear categories (user instructions, user notes, past messages, task progress):** Always loads user instructions and recent message context; uses lightweight indexes for larger notes and task-progress files.
- [ ] **BP4 — Periodic memory curation ('dreaming') or pruning removes outdated entries:** Background review consolidates patterns across sessions and replaces stale or contradictory memories.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3
- `MEDIUM RISK`: BP1 AND (BP2 OR BP3)
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Persist structured memory files (instructions, indexed notes, past messages, task progress) in durable storage, store pointers to external systems of record, and schedule periodic memory curation. Mark N/A for stateless single-run agents.

---

### PLT-05: How are background agent outputs delivered, paced, and tuned to avoid user noise?

- **Lifecycle Phase:** Phase 3: Build & Prove
- **Intent:** Background and always-on agents should deliver concise outcomes rather than raw step-by-step streams, with pacing and evals that tune notification frequency.
- **Grounded in:** [Building always-on agents](../sources/building-always-on-agents.md), [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Run completion explicitly supports three outcomes: send, stay silent, or defer for approval:** Agent can choose not to message the user when nothing actionable happened.
- [ ] **BP2 — A durable Outbox and dispatcher handle delivery pacing and retry recovery when needed:** Outgoing messages are buffered and dispatched reliably rather than lost on transient delivery failures.
- [ ] **BP3 — Notification volume starts quiet and is tuned with evals to balance noise vs. missed alerts:** Agent earns user attention over time rather than spamming low-value updates.
- [ ] **BP4 — Production smoke tests verify end-to-end tool connectivity, triggers, and output UI before shadow mode:** Confirmed the deployed agent reaches every production tool and renders outputs in the target user interface.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP4
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Allow runs to end silently when no action is needed, use an Outbox + dispatcher if pacing or delivery retries are required, tune notification thresholds via evals, and run a full production smoke test before shadow mode.

---

## Pillar 5: Security, Permissions & Governance

*Protect credentials, enforce least-privilege sandboxing, gate high-risk actions with classifiers or deferred human approvals, and maintain full audit traceability.*

### SEC-01: How are runtime sandboxing, network egress, and sensitive credentials isolated from the agent?

- **Lifecycle Phase:** Phase 2: Discover & Design
- **Intent:** Agents executing tools or code must run in isolated sandboxes and never directly hold raw user passwords or production API tokens in their execution environment.
- **Grounded in:** [Building always-on agents](../sources/building-always-on-agents.md), [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md), [How to prepare for AI-driven code modernization projects](../sources/how-to-prepare-for-ai-driven-code-modernization-projects.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Agent and tool execution run inside an isolated, network-restricted sandbox:** Container/sandbox isolation restricts filesystem and network access strictly to approved endpoints.
- [ ] **BP2 — Credentials are injected by an external proxy or Vault outside the agent environment:** Agent sends credential-less requests; an external proxy (or Managed Agents Vault) injects tokens before forwarding.
- [ ] **BP3 — Model access path is formally approved for the workload's data classification:** Claude API / Bedrock / Vertex / Claude Code endpoint is approved for source code, customer data, or regulated records.
- [ ] **BP4 — Secrets and PII are scrubbed or masked from non-production branches and eval datasets:** Data handling policy is settled before any sensitive data moves into evals, staging, or modernization branches.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP3
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Move all credentials out of the agent sandbox into an external credential-injecting proxy or Managed Agents Vault, enforce strict network egress rules, confirm approved model endpoints, and mask PII/secrets in eval and dev environments.

---

### SEC-02: How are agent identity, least-privilege entitlements, and read/write boundaries enforced?

- **Lifecycle Phase:** Phase 2: Discover & Design
- **Intent:** Over-privileged agents turn prompt injections or model mistakes into production incidents. Entitlements must be explicitly scoped and enforced at the tool/system boundary.
- **Grounded in:** [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md), [How to prepare for AI-driven code modernization projects](../sources/how-to-prepare-for-ai-driven-code-modernization-projects.md), [Building agents: When to fold subagents into your main agent loop](../sources/building-agents-when-to-fold-subagents-into-your-main-agent-loop.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Explicit read, write, and human-only boundaries are defined per system:** Every connected system has documented entitlements separating read access, permitted writes, and strictly human-only actions.
- [ ] **BP2 — Least-privilege enforcement is technical (not just prompt instructions):** For example, coding agents write only to modernization branches with no production credentials; tools enforce per-user permissions.
- [ ] **BP3 — Agent has a distinct identity separate from generic admin service accounts:** All agent reads and writes are attributable to the agent identity (and/or delegated user) in system audit logs.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3
- `MEDIUM RISK`: BP1 AND BP2
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Define a formal entitlement matrix (read vs. write vs. human-only), provision a dedicated least-privilege agent identity, and enforce per-user/per-branch access checks in tools and IAM—never rely on system prompts alone.

---

### SEC-03: How do you govern autonomous vs. human-approved tool calls (classifiers and deferred calls)?

- **Lifecycle Phase:** Phase 2: Discover & Design
- **Intent:** Unattended and high-impact agents need layered runtime permissioning: auto-mode classifiers to block dangerous actions and non-blocking deferred tool calls for irreversible decisions.
- **Grounded in:** [Building always-on agents](../sources/building-always-on-agents.md), [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Every tool call is classified into proceed automatically, block, or require human approval:** Clear permission policy maps each tool and parameter risk tier to an execution mode.
- [ ] **BP2 — Auto-mode / safety classifiers review higher-risk actions at runtime:** Classifiers intercept and block dangerous actions so Claude can recover with a safer approach without constant human nags.
- [ ] **BP3 — Irreversible or high-risk actions use non-blocking deferred tool calls for HITL approval:** Session pauses mid-call, presents an interactive approval request to the user, frees the worker for other events, and resumes on reply.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3
- `MEDIUM RISK`: BP1 AND (BP2 OR BP3)
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Implement tiered runtime permission policies (or Claude Managed Agents permission policies): automate safe reads, guard medium-risk actions with classifiers, and pause irreversible actions via deferred tool calls.

---

### SEC-04: How do you defend against prompt injection and untrusted external content?

- **Lifecycle Phase:** Phase 2: Discover & Design
- **Intent:** Agents processing external emails, webhooks, documents, or web pages face prompt-injection risks that can hijack tool calls or poison persistent memory.
- **Grounded in:** [Building always-on agents](../sources/building-always-on-agents.md), [How to prepare for AI-driven code modernization projects](../sources/how-to-prepare-for-ai-driven-code-modernization-projects.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — External inputs undergo prompt-injection screening during run execution:** Untrusted payloads are inspected before triggering privileged tool calls.
- [ ] **BP2 — Memory stores are attached read-only when processing untrusted external content:** Prevents malicious external inputs from writing poisoned instructions into persistent agent memory.
- [ ] **BP3 — New dependencies, generated code, and external outputs pass automated security/license scans:** Static analysis, vulnerability scanning, and license checks gate any code or artifact the agent produces.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3
- `MEDIUM RISK`: BP1 OR BP2
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Add prompt-injection defenses inside the run pipeline, mount memory stores read-only during sessions that ingest untrusted external data, and gate agent-produced code/dependencies with automated vulnerability and license checks.

---

### SEC-05: Are compliance reviews parallelized early and is every agent decision auditable end-to-end?

- **Lifecycle Phase:** Phase 4: Go Live
- **Intent:** Running the first security or compliance review the week before go-live derails launches. Regulated enterprises also require full traceability linking every output to its agent transcript and evidence.
- **Grounded in:** [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md), [How to prepare for AI-driven code modernization projects](../sources/how-to-prepare-for-ai-driven-code-modernization-projects.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Security, risk, and compliance reviews run in parallel from Phase 1/2:** Governance stakeholders review the ARD and acceptance criteria early rather than surprising the team at go-live.
- [ ] **BP2 — Every agent action/PR is linked to its full transcript, versioned prompts, and verification evidence:** Auditors can trace any production outcome back to the exact agent version, tool calls, reasoning, and certificate/eval pass.
- [ ] **BP3 — Governance documentation and SOPs are updated to reflect the agentic workflow before go-live:** Compliance artifacts accurately describe the new human+agent control environment.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3
- `MEDIUM RISK`: BP1 AND BP2
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Engage risk/compliance on day one, link every production output or PR to immutable transcripts and versioned releases, and update enterprise governance documentation prior to go-live sign-off.

---

## Pillar 6: Evaluations, Production Proof & Operations

*Prove agent quality on production-faithful evals, hillclimb systematically, validate in shadow mode, optimize token economics, and sustain performance over time.*

### EVO-01: Is your golden evaluation dataset built from production-faithful snapshots with a held-out set?

- **Lifecycle Phase:** Phase 3: Build & Prove
- **Intent:** Agents built on synthetic or cherry-picked offline data hit painful surprises in production. Production-faithful snapshots, locked versions, rationales, and a held-out set prevent overfitting.
- **Grounded in:** [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md), [Building agents: When to fold subagents into your main agent loop](../sources/building-agents-when-to-fold-subagents-into-your-main-agent-loop.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Evals use uncleaned snapshots of live production systems (via mock MCPs) matching production proportions:** Preserves real-world messiness and covers common paths, edge cases, and hard variants (not synthetic data beyond day-zero prototypes).
- [ ] **BP2 — Every eval case preserves SME rationale (not just pass/fail labels) and is version-locked:** Rationales explain why an answer is right/wrong, and version locking ensures score deltas reflect agent changes rather than dataset drift.
- [ ] **BP3 — A held-out evaluation set is reserved for pre-release checks to prevent overfitting:** Cases never used during hillclimbing verify that prompt/skill tuning generalizes to unseen tasks.
- [ ] **BP4 — Acceptance criteria are encoded into cost-weighted code and rubric graders with an SME review UI:** One-command harness grades all cases, weights missed critical errors higher than false alarms, and lets SMEs give plain-text feedback without touching code.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP4
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Build a versioned golden dataset from live production snapshots served through mock MCP servers (start with even 10 golden cases via /claude-api build-eval), capture SME rationales in a simple review UI, reserve a held-out set, and weight graders by error cost.

---

### EVO-02: Do you hillclimb systematically by clustering trace failures and shipping versioned releases?

- **Lifecycle Phase:** Phase 3: Build & Prove
- **Intent:** Patching prompts one anecdote at a time overfits the agent and causes silent regressions. Systematic hillclimbing runs multi-trial evals, clusters root causes across traces, and fixes the biggest failure mode first.
- **Grounded in:** [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md), [Building agents: When to fold subagents into your main agent loop](../sources/building-agents-when-to-fold-subagents-into-your-main-agent-loop.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Each hillclimb round runs the full eval set (with multiple trials for non-determinism):** Catches intermittent failures (e.g., 1-in-2 regressions) and checks which specific tasks flipped rather than only aggregate scores.
- [ ] **BP2 — Full execution traces are reviewed and clustered by failure mode before patching:** SMEs and Claude Code analyze trajectories to fix the most common root cause first rather than the most recent anecdote.
- [ ] **BP3 — Ground-truth labels are also audited and corrected when the agent surfaces stale policy:** Disagreements are checked against current policy so the golden dataset itself stays accurate.
- [ ] **BP4 — Hillclimbing has a defined budget/stop rule and ships versioned releases:** Uses a fast subset for quick checks, reserves full runs for confirmation, and tracks exact agent versions against scores.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP4
- `MEDIUM RISK`: BP1 AND BP2
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Adopt a structured hillclimb loop (or /claude-api hillclimb): run multi-trial evals, cluster trace failures with Claude Code, patch prompts/skills/tools for the top cluster, audit ground truth, and tag versioned releases under a defined eval budget.

---

### EVO-03: Are you proving the agent in production shadow mode (or a small end-to-end pilot) before full cutover?

- **Lifecycle Phase:** Phase 3: Build & Prove
- **Intent:** Test environments never surface all real integration quirks, latency spikes, or data edge cases. Running in production shadow mode alongside the current process proves readiness with zero customer risk.
- **Grounded in:** [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md), [How to prepare for AI-driven code modernization projects](../sources/how-to-prepare-for-ai-driven-code-modernization-projects.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Agent runs in production shadow mode on live cases without acting on outputs:** Reaches shadow mode as early as possible to validate live integrations, latency, and real-world edge cases.
- [ ] **BP2 — SMEs grade both the agent and the current human process on the exact same rubric:** Produces apples-to-apples evidence comparing agent performance to the existing baseline.
- [ ] **BP3 — Every shadow-mode or pilot error is fed back into the golden dataset:** Live mistakes continuously strengthen the regression suite before go-live.
- [ ] **BP4 — For modernization/batch runs, an end-to-end pilot on a small partition proves promotion policy and cost:** Fixes workflow and review bottlenecks while cheap before scaling across the full codebase.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3
- `MEDIUM RISK`: (BP1 OR BP4) AND BP3
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Promote the agent into production shadow mode as early as possible, grade agent and current-process outputs on the same rubric, and feed every discovered error back into the golden dataset before requesting go-live sign-off.

---

### EVO-04: How are you measuring and optimizing token economics, latency, and model tiering?

- **Lifecycle Phase:** Phase 3: Build & Prove
- **Intent:** Verification, retries, and unoptimized context can dominate token spend. Measuring cost per case during pilots and shadow mode lets teams optimize systematically without sacrificing quality.
- **Grounded in:** [How to prepare for AI-driven code modernization projects](../sources/how-to-prepare-for-ai-driven-code-modernization-projects.md), [Building agents: When to fold subagents into your main agent loop](../sources/building-agents-when-to-fold-subagents-into-your-main-agent-loop.md), [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — Token usage and cost per case are measured in pilot/shadow mode and extrapolated:** Establishes a realistic cost floor (identifying unknowns like live reconciliation) and sets cost-per-case alerts.
- [ ] **BP2 — Expensive verification checks sit behind cheaper deterministic gates:** Fast, cheap checks (lint, compile, schema validation) fail early before triggering heavy model-based verification.
- [ ] **BP3 — Model tiering and retry rates are analyzed empirically:** Balances Sonnet for high-volume mechanical steps vs. frontier models for hard reasoning/adversarial review—checking that cheap retries don't cost more than one strong pass.
- [ ] **BP4 — Cost optimization changes (caching, token trimming, effort) are tested one at a time against evals:** Uses profiling (e.g., /claude-api cost-optimize) to cut cost and latency while verifying zero quality regression.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND (BP2 OR BP3)
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Instrument token spend and latency per case during pilot/shadow mode, gate heavy verification behind cheap checks, analyze retry rates across model tiers, and apply cost optimizations one change at a time against your eval suite.

---

### EVO-05: Are go-live ownership, phased rollout, rollback triggers, and ongoing maintenance established?

- **Lifecycle Phase:** Phase 4–5: Go Live & Sustain
- **Intent:** Go-live stalls when no single owner can make the go/no-go call or operations aren't ready. Post-launch, agents degrade quickly without a named owner, regression evals, and SOP synchronization.
- **Grounded in:** [How Anthropic's engineers turn ideas into AI agents](../sources/how-anthropics-engineers-turn-ideas-into-ai-agents.md)

**Best Practices (Check all that apply):**

- [ ] **BP1 — A single decision owner makes the evidence-backed go/no-go call:** Avoids decision paralysis by designating one accountable sign-off owner using the pre-agreed acceptance criteria.
- [ ] **BP2 — Phased rollout, in-flight cutover plan, and on-call rollback trigger are defined:** Starts with best-performing case types, gradually reduces human review based on agreed evidence, and has a concrete rollback trigger actionable without a meeting.
- [ ] **BP3 — User training and change management explicitly normalize overriding and escalating the agent:** Users understand what the agent does/doesn't do, why it helps their day, and that overriding it is expected.
- [ ] **BP4 — Named tech + SME owners run ongoing sampled QA, drift/cost alerts, and SOP-to-agent sync:** Agent enters standard CI/CD release governance; live errors feed the golden dataset; model upgrades become routine eval-gated changes; SOP and agent instructions stay in lockstep.

**Risk Rules (Evaluated Top-to-Bottom):**

- `NO RISK`: BP1 AND BP2 AND BP3 AND BP4
- `MEDIUM RISK`: BP1 AND BP2 AND BP4
- `HIGH RISK`: Otherwise (default fallback)

**Improvement Plan:** Name one go/no-go decision owner and post-launch tech + SME owners before launch. Document an unambiguous rollback trigger, deliver role-specific change management, integrate prompt/model changes into standard release pipelines, and keep SOPs and agent instructions updated together.

---
