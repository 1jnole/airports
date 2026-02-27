## 1. Residual Risk Baseline

- [x] 1.1 Capture current audit baseline for this phase (`npm audit --json`).
- [x] 1.2 Confirm remaining findings are isolated to the stubby chain.
- [x] 1.3 Capture current verify status (`npm run verify` or equivalent scoped evidence).

## 2. Exception Documentation

- [x] 2.1 Add explicit stubby exception section in `README2.md` (scope, rationale, mitigations).
- [x] 2.2 Add architecture note in `docs/architecture.md` with boundary and revisit trigger.
- [x] 2.3 Ensure wording states temporary exception and no suppression of audit visibility.

## 3. Evidence and Closure

- [x] 3.1 Record command evidence in this change (Command/Result/Date/Note).
- [x] 3.2 Mark residual findings and decision rationale in PR-ready summary.
- [x] 3.3 Validate change (`openspec validate "document-stubby-security-exception" --type change`).

## Evidence

| Command | Result | Date | Note |
| --- | --- | --- | --- |
| `npm audit --json > openspec/changes/document-stubby-security-exception/evidence/stubby-exception-audit.json` | PASS. Vulnerability count: `high=2`, `critical=2`, `total=4`. | 2026-02-27 | Baseline confirms only residual stubby-chain findings remain. |
| `npm audit > openspec/changes/document-stubby-security-exception/evidence/stubby-exception-audit.txt` | PASS (report generated). Packages flagged: `stubby`, `node-static`, `optimist`, `minimist`. | 2026-02-27 | Human-readable report attached for reviewers. |
| `npm run verify` | FAIL. Lint passes; tests fail on pre-existing assertion in airport detail page spec (`"Airport not found"` vs `"No airport found"`). | 2026-02-27 | Failure is unrelated to stubby exception documentation scope. |
| `openspec validate "document-stubby-security-exception" --type change` | PASS. | 2026-02-27 | Confirms change artifacts and outputs are valid. |

## PR Draft (Fase 3)

Title: `docs(security): document temporary stubby residual-risk exception`

Summary:
- document a formal temporary security exception for `stubby` residual findings;
- define strict usage boundary (`localhost` dev-only), mitigations, and no-suppression policy;
- add re-evaluation trigger for future migration decision;
- attach audit evidence proving residual findings are isolated to stubby chain.

Residual risk accepted in this phase:
- `stubby -> node-static -> optimist -> minimist` (2 high, 2 critical), dev-only scope.
