# angular-toolchain-minor-upgrade Specification

## Purpose
TBD - created by archiving change upgrade-angular-toolchain-21-2. Update Purpose after archive.
## Requirements
### Requirement: Angular package versions SHALL be upgraded coherently to 21.2.x
The repository SHALL upgrade Angular framework packages and Angular build toolchain packages to a coherent `21.2.x` set so peer dependencies resolve without forced major changes.

#### Scenario: Coordinated version set
- **WHEN** maintainers inspect `package.json` after this phase
- **THEN** Angular framework and toolchain entries targeted by this change are set to `21.2.0`

### Requirement: Upgrade execution MUST preserve non-breaking scope
The upgrade workflow MUST avoid `npm audit fix --force` and MUST not introduce deliberate runtime feature changes.

#### Scenario: Scope remains toolchain-focused
- **WHEN** this phase is reviewed
- **THEN** changed source files are limited to dependency/tooling configuration and supporting evidence or documentation

### Requirement: Post-upgrade verification evidence SHALL be captured
After upgrading dependencies, the repository SHALL capture post-upgrade audit and verification outcomes, including explicit residual-risk notes if findings remain.

#### Scenario: Post-upgrade evidence exists
- **WHEN** the phase is complete
- **THEN** evidence includes command outputs for dependency versions, audit summary, and verification status

