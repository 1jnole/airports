# stubby-residual-risk-governance Specification

## Purpose
TBD - created by archiving change document-stubby-security-exception. Update Purpose after archive.
## Requirements
### Requirement: Residual stubby findings SHALL be explicitly documented
The repository SHALL document that remaining vulnerabilities are limited to the stubby dependency chain and that the exception is scoped to development-only usage.

#### Scenario: Residual scope is clear
- **WHEN** maintainers review security status documentation
- **THEN** they can identify `stubby -> node-static -> optimist/minimist` as the only remaining vulnerability path

### Requirement: Exception record MUST include mitigations and boundaries
The exception documentation MUST define usage boundaries, operational mitigations, and environments where stubby is allowed or disallowed.

#### Scenario: Mitigations are actionable
- **WHEN** a contributor follows the documented exception
- **THEN** they can apply concrete controls (local bind, no production exposure, no public CI exposure)

### Requirement: Deferral decision SHALL include re-evaluation trigger
The repository SHALL define when the exception must be revisited and what conditions trigger migration planning.

#### Scenario: Re-evaluation criteria exist
- **WHEN** maintainers reassess dependency risk in future phases
- **THEN** documentation provides clear trigger criteria and expected next action

