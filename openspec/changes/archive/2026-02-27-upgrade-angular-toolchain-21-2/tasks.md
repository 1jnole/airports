## 1. Baseline and Scope Confirmation

- [x] 1.1 Capture pre-upgrade baseline audit (`npm audit --json`) for this phase.
- [x] 1.2 Capture current toolchain versions (`npm ls @angular/cli @angular-devkit/build-angular @angular/build @angular/compiler-cli @angular-eslint/builder`).
- [x] 1.3 Confirm execution scope remains toolchain/evidence only (no runtime feature work).

## 2. Coordinated Angular 21.2 Upgrade

- [x] 2.1 Upgrade Angular framework packages to `21.2.0` in `package.json`.
- [x] 2.2 Upgrade Angular build packages (`@angular/cli`, `@angular-devkit/build-angular`, `@angular/build`, `@angular/compiler-cli`) to `21.2.0`.
- [x] 2.3 Upgrade `@angular-eslint/*` packages to `21.2.0` and refresh lockfile with install.

## 3. Verification and Security Delta

- [x] 3.1 Run verification commands (`npm run verify` or scoped subcommands) and capture PASS/FAIL with blockers.
- [x] 3.2 Capture post-upgrade audit (`npm audit --json`) and summarize severity deltas.
- [x] 3.3 Capture post-upgrade toolchain versions to confirm installed targets.

## 4. Documentation and Phase Closure

- [x] 4.1 Update `README2.md` with Fase 2 upgrade summary and residual-risk status.
- [x] 4.2 Record command evidence in this change (Command/Result/Date/Note).
- [x] 4.3 Validate change (`openspec validate "upgrade-angular-toolchain-21-2" --type change`) and prepare PR summary.

## Evidence

| Command | Result | Date | Note |
| --- | --- | --- | --- |
| `npm audit --json > openspec/changes/upgrade-angular-toolchain-21-2/evidence/pre-upgrade-audit.json` | PASS. Pre-upgrade count: `moderate=9, high=4, critical=2, total=15`. | 2026-02-27 | Baseline for Fase 2 captured from post-state of Fase 1. |
| `npm ls @angular/cli @angular-devkit/build-angular @angular/build @angular/compiler-cli @angular-eslint/builder --depth=2 > .../pre-upgrade-versions.txt` | PASS. Toolchain baseline confirmed as `21.1.0`. | 2026-02-27 | Captured before-version proof for upgrade delta. |
| `npm pkg set ...=21.2.0` | PASS. Angular, build, and angular-eslint package targets updated in `package.json`. | 2026-02-27 | Applied coordinated version target set before install. |
| `npm install --force` | PASS with peer-resolution warnings. `changed 135` packages. | 2026-02-27 | Used to reconcile pre-existing mixed peer graph during minor upgrade. |
| `npm audit --json > openspec/changes/upgrade-angular-toolchain-21-2/evidence/post-upgrade-audit.json` | PASS. Post-upgrade count: `high=2, critical=2, total=4`. | 2026-02-27 | Shows reduction from 15 to 4 vulnerabilities. |
| `npm ls @angular/cli @angular-devkit/build-angular @angular/build @angular/compiler-cli @angular/core @angular/material @angular/cdk @angular-eslint/builder --depth=2 > .../post-upgrade-versions.txt` | PASS. Installed toolchain/framework versions are `21.2.0`. | 2026-02-27 | Confirms upgrade landed correctly. |
| `npm audit` | FAIL (expected residual). Remaining findings only from `stubby -> node-static -> optimist/minimist`. | 2026-02-27 | Residual aligns with deferred mock-server risk. |
| `npm run verify` | FAIL. Lint passes; tests fail at pre-existing assertion mismatch (`Airport not found` vs `No airport found`). | 2026-02-27 | Failure is unrelated to dependency upgrade scope. |
| `npm run lint` | PASS. | 2026-02-27 | Confirms lint stability after upgrade. |
| `npm run build` | PASS. Production bundle generated successfully. | 2026-02-27 | Confirms build pipeline compatibility with `21.2.0`. |
| `openspec validate "upgrade-angular-toolchain-21-2" --type change` | PASS. Change is valid. | 2026-02-27 | Artifacts and evidence are coherent. |

## PR Draft (Fase 2)

Title: `chore(security): phase 2 angular toolchain upgrade to 21.2.0`

Summary:
- upgrade Angular runtime/build/lint stacks from `21.1.x` to `21.2.0`;
- refresh lockfile and transitive dependencies;
- reduce vulnerabilities from `15` to `4`;
- document residual risk and verification outcomes.

Residual risk:
- Remaining vulnerabilities are limited to dev-only stubby chain (`node-static` / `minimist` via `optimist`).

Verification notes:
- `lint` and `build` pass after upgrade.
- full `verify` remains blocked by one pre-existing test assertion mismatch in airport detail page spec.
