## Why

The project currently reports multiple `npm audit` vulnerabilities, including high and critical findings, mostly in tooling and transitive dependencies.  
This change addresses the highest-value non-breaking remediation first so security risk is reduced without altering application behavior.

## What Changes

- Capture baseline dependency/security evidence before remediation (`npm audit --json`, relevant `npm ls` output).
- Apply safe dependency remediation using `npm audit fix` (without `--force`).
- Update lockfile and transitive dependencies resolved by safe remediation.
- Add/normalize audit helper scripts in `package.json` if needed (`audit:report`, `audit:report:json`, `audit:fix:safe`).
- Record before/after results and residual risk notes in project documentation.
- Validate outcome with repository gate command and audit checks.

## Capabilities

### New Capabilities
- `safe-dependency-remediation`: The repository can execute non-breaking audit remediation and keep runtime behavior unchanged.
- `security-audit-traceability`: The repository keeps explicit, repeatable evidence of audit baseline, post-fix status, and residual findings.

### Modified Capabilities
None.

## Impact

- Affected code/files: `package-lock.json`, potentially `package.json` scripts, and security evidence sections in `README2.md`.
- Affected dependencies/systems: npm dependency tree and transitive tooling packages.
- Runtime/API impact: no intended changes to app routes, airport APIs, auth/session flows, UI behavior, or store contracts.
