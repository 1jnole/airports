## 1. Baseline and Scope Guardrails

- [x] 1.1 Capture pre-remediation baseline with `npm audit --json` and save concise evidence for this change.
- [x] 1.2 Capture dependency tree context with `npm ls @angular/cli @angular-devkit/build-angular stubby`.
- [x] 1.3 Confirm scope guardrails in the working branch: no runtime feature changes, no `--force`, no unrelated refactors.

## 2. Safe Remediation Execution

- [x] 2.1 Run `npm audit fix` and review resulting dependency/lockfile changes for non-breaking updates only.
- [x] 2.2 If missing, add audit helper scripts in `package.json`: `audit:report`, `audit:report:json`, `audit:fix:safe`.
- [x] 2.3 Validate that only expected files changed (`package-lock.json`, optional `package.json`, and documentation evidence files).

## 3. Verification and Audit Delta

- [x] 3.1 Execute `npm run verify` and record PASS/FAIL evidence with key output lines.
- [x] 3.2 Capture post-remediation audit with `npm audit --json`.
- [x] 3.3 Produce before/after severity delta summary and list residual findings for this phase.

## 4. Documentation and PR Readiness

- [x] 4.1 Update `README2.md` with baseline, post-fix summary, and residual-risk notes (including stubby chain if still present).
- [x] 4.2 Add evidence entries in this change using Command/Result/Date/Note format for all executed verification commands.
- [x] 4.3 Run `openspec validate "audit-safe-remediation" --type change` and prepare a focused Fase 1 PR description.

## Evidence

| Command | Result | Date | Note |
| --- | --- | --- | --- |
| `npm audit --json > openspec/changes/audit-safe-remediation/evidence/baseline-audit.json` | PASS. Baseline count: `low=2, moderate=11, high=8, critical=2, total=23`. | 2026-02-27 | Baseline snapshot captured before remediation. |
| `npm ls @angular/cli @angular-devkit/build-angular stubby --depth=3 > openspec/changes/audit-safe-remediation/evidence/baseline-deps.txt` | PASS. Tree shows `@angular/cli@21.1.0`, `@angular-devkit/build-angular@21.1.0`, `stubby@5.1.0`. | 2026-02-27 | Captured targeted dependency context for this phase. |
| `npm audit fix` | PASS with residuals. `added 8`, `removed 2`, `changed 23`; unresolved findings remain. | 2026-02-27 | Executed safe remediation only (`--force` not used). |
| `npm audit --json > openspec/changes/audit-safe-remediation/evidence/post-audit.json` | PASS. Post count: `low=0, moderate=9, high=4, critical=2, total=15`. | 2026-02-27 | Captured post-remediation state for delta analysis. |
| `git status --short -- package.json package-lock.json README2.md openspec/changes/audit-safe-remediation` | PASS. Scoped files changed as expected for this phase. | 2026-02-27 | Used path-scoped check due pre-existing dirty tree in repository root. |
| `npm run verify` | FAIL. Lint error: unused `RouterLink` import in `src/app/core/layout/app-header/app-header.ts` blocks full gate. | 2026-02-27 | Recorded as pre-existing blocker outside dependency-remediation scope. |
| `openspec validate "audit-safe-remediation" --type change` | PASS. Change is valid. | 2026-02-27 | Artifacts remain consistent after task completion. |

## PR Draft (Fase 1)

Title: `chore(security): safe npm audit remediation + evidence (phase 1)`

Summary:
- apply `npm audit fix` (no force) to reduce vulnerabilities with low regression risk;
- add audit helper scripts: `audit:report`, `audit:report:json`, `audit:fix:safe`;
- document before/after audit results and residual-risk rationale in `README2.md`;
- attach baseline/post JSON evidence under `openspec/changes/audit-safe-remediation/evidence/`.

Notes:
- residual findings are expected in this phase and are tied to Angular toolchain updates (Phase 2) and the dev-only stubby chain;
- repository verify currently fails due a pre-existing lint issue unrelated to this remediation scope.
