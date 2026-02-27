## Context

Fase 1 reduced vulnerabilities safely, but a significant residual set remains due to Angular CLI/devkit and associated transitive dependencies (`@modelcontextprotocol/sdk`, `ajv`, `undici`).  
Those findings are expected to drop only when the project moves from Angular `21.1.x` to `21.2.x`.

Constraints:
- keep implementation focused on dependency/tooling updates;
- avoid forced major upgrades;
- preserve runtime behavior and API contracts;
- keep changes reviewable in one phase-specific PR.

## Goals / Non-Goals

**Goals:**
- upgrade Angular framework/build/lint stack coherently to `21.2.0`;
- reduce audit findings tied to Angular toolchain dependencies;
- capture before/after evidence and residual findings for traceability;
- maintain deterministic commands and rollback path.

**Non-Goals:**
- replacing stubby/mock server in this phase;
- refactoring feature code unrelated to dependency compatibility;
- introducing new product features or changing app flows;
- forcing all findings to zero regardless of breakage risk.

## Decisions

### Decision 1: Perform explicit package upgrades in `package.json`
- Choice: update targeted packages directly to `21.2.0` and reinstall.
- Rationale: deterministic diff and explicit control over upgraded set.
- Alternative considered: rely only on `npm audit fix --force`.
- Why rejected: force path can introduce implicit changes and broaden risk.

### Decision 2: Upgrade Angular ESLint packages with Angular core toolchain
- Choice: move `@angular-eslint/*` to `21.2.0` in the same phase.
- Rationale: avoid peer-version drift and keep lint stack aligned.
- Alternative considered: keep `@angular-eslint` at `21.1.x`.
- Why rejected: increases chance of peer warnings and nondeterministic CI behavior.

### Decision 3: Keep verification evidence even if full gate is blocked by pre-existing issues
- Choice: run gate commands and capture PASS/FAIL with blocking reason.
- Rationale: preserves traceability and prevents hidden blockers between phases.
- Alternative considered: skip gate runs when blockers are known.
- Why rejected: reduces confidence in upgrade impact.

## Risks / Trade-offs

- [Pre-existing lint/test failures may prevent full verify pass] -> Record blocker explicitly and separate from dependency-upgrade regressions.
- [Transitive updates may change lockfile broadly] -> Keep PR strictly scoped to phase files and capture version/audit snapshots.
- [Some vulnerabilities may remain (e.g., stubby chain)] -> Document as deferred residual risk with mitigation notes.
- [Peer resolution warnings during install] -> Verify resulting installed versions and run targeted validation commands.

## Migration Plan

1. Capture pre-upgrade baseline (`npm audit --json`, targeted `npm ls` for Angular/toolchain versions).
2. Update Angular framework/build/lint package versions to `21.2.0`.
3. Reinstall dependencies and refresh `package-lock.json`.
4. Run verification commands and capture outputs.
5. Capture post-upgrade audit and summarize deltas.
6. Document residual findings and phase outcome in `README2.md`.

Rollback strategy:
- Revert this phase commit/PR to restore previous toolchain/lockfile state.
- Re-run baseline commands to confirm state reversion.

## Open Questions

- None for this phase. Scope and package targets are fixed.
