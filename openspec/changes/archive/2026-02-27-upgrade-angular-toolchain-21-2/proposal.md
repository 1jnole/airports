## Why

After Fase 1 safe remediation, the remaining high/moderate audit findings are concentrated in the Angular CLI/devkit toolchain chain.  
This phase upgrades Angular and related build/lint tooling to the latest compatible minor (`21.2.x`) to reduce residual risk without introducing breaking changes.

## What Changes

- Upgrade Angular framework packages from `21.1.x` to `21.2.0`.
- Upgrade Angular build toolchain packages (`@angular/cli`, `@angular-devkit/build-angular`, `@angular/build`, `@angular/compiler-cli`) to `21.2.0`.
- Upgrade Angular ESLint packages to `21.2.0` for peer compatibility and deterministic lint behavior.
- Refresh lockfile and transitive dependency graph after the coordinated upgrade.
- Capture before/after audit evidence and document residual findings after the upgrade.

## Capabilities

### New Capabilities
- `angular-toolchain-minor-upgrade`: The repository can perform a coordinated Angular/toolchain minor upgrade with compatible versions and verification evidence.

### Modified Capabilities
None.

## Impact

- Affected files: `package.json`, `package-lock.json`, `README2.md`, OpenSpec evidence files for this change.
- Affected systems: build pipeline, lint pipeline, test execution toolchain, audit output.
- Runtime/API impact: no intentional change to airport domain behavior, auth/session logic, routes, or HTTP contracts.
