## Why

After Fase 2, the only remaining vulnerabilities come from the development-only stub server chain (`stubby -> node-static -> optimist/minimist`).  
This phase formalizes the residual-risk exception so the team has explicit scope, mitigations, and closure criteria without introducing unnecessary migration work.

## What Changes

- Document a formal security exception for remaining `stubby`-related findings.
- Record scope, rationale, and operational mitigations for local-only usage.
- Define explicit deferral criteria and triggers for future replacement work.
- Capture current audit evidence showing residual findings are limited to the stubby chain.
- Update project documentation to keep this exception visible for reviewers and future maintainers.

## Capabilities

### New Capabilities
- `stubby-residual-risk-governance`: The repository keeps a documented, auditable exception process for deferred dev-only vulnerabilities tied to stubby.

### Modified Capabilities
None.

## Impact

- Affected files: `README2.md`, optional `docs/architecture.md`, OpenSpec evidence files for this change.
- Affected systems: security governance and delivery documentation.
- Runtime/API impact: no intended changes to application logic, contracts, routes, auth/session, or UI behavior.
