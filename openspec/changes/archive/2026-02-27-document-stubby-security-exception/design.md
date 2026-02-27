## Context

The dependency remediation phases have reduced vulnerabilities from 23 to 4, and remaining findings are isolated to the development mock server chain (`stubby`).  
Replacing stubby is intentionally deferred to avoid broad functional/test-flow changes in this delivery cycle.

This phase is governance-focused: formalize a risk exception with explicit controls and revisit criteria.

## Goals / Non-Goals

**Goals:**
- document a clear residual-risk exception for stubby findings;
- define strict operational boundaries for using stubby;
- provide auditable evidence that residual findings are limited to this chain;
- define when the team must revisit the exception.

**Non-Goals:**
- migrating or replacing stubby in this phase;
- changing application runtime behavior or API contracts;
- suppressing or hiding audit findings.

## Decisions

### Decision 1: Keep stubby as temporary dev-only dependency
- Choice: defer replacement and manage risk via explicit exception.
- Rationale: minimizes disruption while preserving current stubbed contract workflow.
- Alternative considered: immediate migration of mock server.
- Why rejected: larger scope than current phase objective.

### Decision 2: Document exception in primary delivery notes
- Choice: place exception details in `README2.md` and architecture notes.
- Rationale: visible to reviewers and maintainers where delivery evidence is already tracked.
- Alternative considered: hidden/internal-only note.
- Why rejected: weak discoverability and poor auditability.

### Decision 3: Tie exception to measurable re-evaluation triggers
- Choice: define concrete trigger conditions (timebox + risk change) for revisiting.
- Rationale: prevents indefinite deferral.
- Alternative considered: open-ended "future improvement".
- Why rejected: lacks accountability.

## Risks / Trade-offs

- [Risk acceptance may be misunderstood as permanent] -> Add explicit temporary language and revisit trigger.
- [Developers could run stubs outside intended boundaries] -> Document allowed execution boundary (`127.0.0.1` local only).
- [Residual critical findings may block strict gates] -> Keep findings visible and justified; avoid masking audit output.
- [Deferred migration can grow in complexity] -> Record migration trigger and expected follow-up change scope.

## Migration Plan

1. Capture current audit evidence showing only stubby chain remains.
2. Add structured exception section to `README2.md`.
3. Add concise architecture/security note in `docs/architecture.md`.
4. Record command evidence in this change and validate with OpenSpec.

Rollback strategy:
- Revert documentation updates if exception wording is not approved.
- Re-run audit evidence capture to confirm unchanged technical baseline.

## Open Questions

- None. This phase is documentation/governance only.
