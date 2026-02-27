## Context

The repository has a valid Angular application runtime but accumulates vulnerabilities from development tooling and transitive dependencies.  
This phase targets safe remediation only, prioritizing fast risk reduction while preserving current product behavior and delivery cadence.

Current baseline constraints:
- use OpenSpec artifact flow for traceability;
- avoid forced upgrades (`npm audit fix --force` is out of scope);
- keep changes minimal and reviewable in one focused PR;
- preserve current gate command (`npm run verify`) as release-quality signal.

## Goals / Non-Goals

**Goals:**
- apply non-breaking audit remediation through lockfile and compatible dependency updates;
- capture before/after audit evidence and residual findings;
- keep runtime behavior unchanged (routes, API interactions, auth/session, UI flows);
- produce a deterministic execution path that can be repeated in future security rounds.

**Non-Goals:**
- migrate or replace the stub/mock server stack in this phase;
- perform framework-wide refactors unrelated to vulnerabilities;
- introduce major dependency upgrades requiring behavior changes;
- target "audit zero" at any cost.

## Decisions

### Decision 1: Use safe remediation path first
- Choice: run `npm audit fix` (without `--force`) as the default remediation mechanism.
- Rationale: addresses a meaningful subset of findings with lowest regression risk.
- Alternative considered: `npm audit fix --force`.
- Why rejected: may introduce major upgrades and unstable behavior for this phase scope.

### Decision 2: Keep scope tooling/documentation only
- Choice: allow edits in dependency manifests/lockfile and documentation evidence only.
- Rationale: isolates risk and keeps PR focused and quickly reviewable.
- Alternative considered: bundle security fix + functional improvements.
- Why rejected: mixes concerns and increases rollback complexity.

### Decision 3: Treat unresolved `stubby` chain as explicit residual risk
- Choice: defer stubby migration; document residual findings with scope and mitigations.
- Rationale: avoids overengineering in current phase and preserves local test workflow.
- Alternative considered: immediate mock-server replacement.
- Why rejected: disproportionate change size for current objective.

### Decision 4: Gate completion with repository verify command
- Choice: require `npm run verify` after remediation.
- Rationale: ensures lint, tests, build, and audit are checked consistently.
- Alternative considered: run only `npm audit`.
- Why rejected: security-only pass can hide integration regressions.

## Risks / Trade-offs

- [Some vulnerabilities may remain after safe fix] -> Document residual findings and justification in `README2.md`.
- [Toolchain resolution may drift unexpectedly] -> Pin explicit versions where needed and re-run gate after each remediation step.
- [Audit noise from dev-only dependencies can mask priority] -> Summarize findings by severity and direct/transitive impact in evidence notes.
- [Single-step rollback difficulty if lockfile is broad] -> Keep commit focused to this phase and avoid unrelated dependency updates.

## Migration Plan

1. Capture baseline evidence (`npm audit --json`, targeted `npm ls`).
2. Execute safe remediation (`npm audit fix`).
3. If scripts are missing, add/normalize `audit:report`, `audit:report:json`, `audit:fix:safe`.
4. Run `npm run verify`.
5. Capture post-remediation audit evidence and before/after summary.
6. Record residual findings (especially stubby chain) with mitigation notes.
7. Submit as single focused PR for Fase 1.

Rollback strategy:
- Revert the Fase 1 commit/PR if `verify` fails or runtime smoke checks regress.
- Re-run baseline commands to confirm restoration of previous state.

## Open Questions

- None for this phase. Scope and acceptance criteria are considered closed for execution.
