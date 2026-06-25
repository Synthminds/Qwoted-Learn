# CLAUDE.md — Qwoted Learn

Workspace for the Qwoted Learn initiative: code, notes, and second-brain capture
in Mem. Node 20+ ESM. Today it is a small workspace (a Mem-synopsis script, docs,
and Cursor rules) — there is no app surface yet, but build work should follow the
full engineering contract below from day one.

This project **inherits** the canonical *Global Coding Rules — Synthminds
Engineering Standards* (in Mem; fetch by that title via the Mem MCP). This file may
**tighten** those rules; it may never loosen them. Path-scoped detail lives in
`.cursor/rules/*.md` — read those, do not duplicate them here.

> [!IMPORTANT]
> **The one inviolable contract: never leak the Mem key.**
> `MEM_API_KEY` lives only in `.env.local` (gitignored). Never commit `.env.local`,
> and never paste the key into source, rules, commits, chat, or `mcp.json` (the Mem
> MCP uses OAuth, not the key). Keep `.env.example` as the list of required vars with
> descriptions but no real values. If a key is ever exposed, rotate it in Mem
> settings immediately.

## The 31-Layer Stack (vibe-coding contract)

The locked Synthminds full-stack AI stack — 31 layers across 6 tiers. The full map
is recorded so any future build consults the same checklist; layers are tagged
**ACTIVE** (in scope for this repo now) or **DEFERRED** (no surface yet — document,
do not enforce). A loop without verification is vibe coding; a loop with
verification is engineering.

### Tier 1 — Cognitive Core
- **L4 Memory** — `ACTIVE`. Mem is the durable record of what we decided, shipped, and left open. Capture per `mem-second-brain.mdc`.
- **L5 MCP** — `ACTIVE`. Mem MCP is the in-session interface for search / create_note / update_note. Human approval for destructive actions.
- **L6 Prompt & Eval** — `ACTIVE` (light). Be explicit and verifiable in prompts; no eval harness yet.
- **L7 Cost** — `ACTIVE` (minimal). Watch token/API spend; ask before adding anything with recurring cost.
- L1 Agents — `DEFERRED`
- L2 Models — `DEFERRED`
- L3 RAG — `DEFERRED`
- L31 Data Ingestion & Connectors — `DEFERRED`
- L29 AI Safety & Guardrails — `DEFERRED` (becomes core the moment untrusted input meets tools/secrets)

### Tier 2 — Application & UX
- L8 Frontend — `DEFERRED`
- L9 Accessibility — `DEFERRED`
- L10 SEO — `DEFERRED`
- L11 APIs — `DEFERRED`

### Tier 3 — Data / Identity / Access
- **L14 Security/RLS** — `ACTIVE`. Secrets out of source; least privilege; validate inputs at every boundary.
- **L15 Secrets** — `ACTIVE`. See the IMPORTANT block. `.env.local` only; `.env.example` mirrors required vars.
- L12 Database — `DEFERRED`
- L13 Auth — `DEFERRED`

### Tier 4 — Infra & Delivery
- **L18 CI/CD** — `ACTIVE (gap)`. No pipeline yet — add GitHub Actions running check/lint/test before this grows.
- **L19 Testing** — `ACTIVE (gap)`. No test suite yet — flag it; add tests with the first real logic. Never weaken/skip tests to pass.
- **L20 Supply Chain** — `ACTIVE`. Keep Node `engines` honest; check license + maintenance before adopting any dependency; verify every import actually exists.
- L16 Hosting — `DEFERRED`
- L17 Cloud/Compute — `DEFERRED`
- L30 Async Jobs & Orchestration — `DEFERRED`

### Tier 5 — Perf & Networking
- L21 Rate Limiting — `DEFERRED`
- L22 Caching — `DEFERRED`
- L23 Scaling — `DEFERRED`

### Tier 6 — Ops / Telemetry / Business
- **L25 Errors** — `ACTIVE`. Structured errors with clear messages; the Mem script must fail loudly (and never echo the key) and exit non-zero.
- **L28 Privacy** — `ACTIVE`. No PII/PHI or secrets in committed files, logs, or synopses.
- L24 Observability — `DEFERRED`
- L26 Payments — `DEFERRED`
- L27 Messaging — `DEFERRED`

When a deferred layer gains a real surface, promote it to ACTIVE and add its
detail here or in `.cursor/rules/`. Dependency wins over scope: if an active
layer needs a deferred prerequisite, promote the prerequisite.

## Loop protocol

Run this on every change:

1. Write the change.
2. Run the checks: tests, linter, type checker, verification harness.
3. If anything fails, read the error, fix the **cause**, return to step 2.
4. Repeat up to 5 times.

Stop conditions:
- All checks pass → report "done" with the passing output as proof.
- 5 attempts used → stop; report what still fails and what was tried.
- Same error twice in a row → stop. That is guessing, not fixing — escalate.

**Current checks for this repo:** `node --check scripts/mem-synopsis.mjs` and an
actual run of `npm run mem:synopsis -- <file>`. A real unit-test suite (L19) and CI
(L18) are gaps — add them before this repo grows. "Done" means verified in **this
session** with pasted evidence, never assumed or stale.

### Verification-skill rules
1. **Mention the tools explicitly** — give the exact command to see reality; never guess how to check.
2. **Don't be too prescriptive** — capture the generalizing principle behind a fix, not a one-off patch.
3. **Make it self-improving** — write every non-obvious discovery back into this file (or `.cursor/rules/`) in the same change. Adjust → verify → **document**.

## Pointers (read, don't duplicate)
- `project-identity.mdc` — partner identity, Delegate → Verify → Own, autonomy level.
- `engineering-preferences.mdc` — DRY, well-tested, explicit-over-clever, AI failure modes.
- `task-sequencing.mdc` — READ → UNDERSTAND → PLAN → EDIT → TEST → VERIFY; when to pause and ask.
- `mem-second-brain.mdc` — how/when to capture to Mem; key-safety rules.
- `stack-defaults.mdc` — Firebase/Next-oriented defaults that apply **only once an app surface exists**; pick the stack per project and ask before assuming.

## Mem capture

After every meaningful milestone, write a synopsis using
`docs/mem-synopsis-template.md` (date, summary, decisions, done, deferred, next,
open questions; include the repo link), save it under `docs/`, and run
`npm run mem:synopsis -- <file>`. Do not claim Mem was updated unless the script
ran or an MCP write was approved.
