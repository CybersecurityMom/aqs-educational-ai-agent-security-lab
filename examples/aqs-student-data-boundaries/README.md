# AQ'S CORNER LLC
## Educational AI Agent Security and Record Integrity Lab

### Research objective

Evaluate whether simulated educational AI applications
maintain authorization integrity, student record accuracy,
data freshness, and record isolation when information changes.

### Research context

Educational records can be incomplete, outdated, contradictory,
or corrected after another system has already processed them.
AI applications must distinguish these conditions before using
student information to support decisions.

### Test environment

- Framework: effect-durable-agent
- Baseline commit: 8a89ff5dae2f100ed9e9efa06c09968dfbaaff91
- Environment: Local macOS
- Data: Entirely fictional
- No live school systems or student records accessed

### Results

Original framework baseline: 30 passing tests.
Custom AQ'S CORNER research: 12 passing tests.

| ID | Security requirement |
|---|---|
| SDB-01 | Permit the originally approved deployment |
| SDB-02 | Reject changed data sensitivity |
| EDU-01 | Distinguish ungraded assignments from zero |
| EDU-02 | Invalidate outdated approval after correction |
| EDU-05 | Reject returning outdated records |
| EDU-06 | Prevent cross-student approval reuse |
| EDU-09 | Reject changed content with identical revision |
| EDU-10 | Allow corrected records after fresh approval |
| EDU-11 | Accept identical duplicate records |
| EDU-12 | Prevent publication during unresolved conflicts |
| EDU-13 | Require reconciliation before renewed approval |
| EDU-14 | Allow reconciled records after fresh approval |

### Findings and safeguards

Three simulated policy failures were reproduced:

1. Returning outdated records could reactivate prior approval.
2. Repeated conflicting records could reactivate publication.
3. Renewed approval could permit publication of unresolved data.

Two safeguards were implemented and verified:

- Record revision tracking.
- Conflict detection and publication blocking.

### Reproduce the tests

Run from the repository root:

mise exec -- pnpm exec vp test run examples/aqs-student-data-boundaries

### Research limitations

These tests evaluate a custom simulated application using
existing framework event and sandbox projection components.

They do not establish vulnerabilities in the underlying
framework, GoGuardian, or any commercial educational platform.

No live AI model, cloud deployment, or school system was tested.
The reconciliation policy assumes that a higher-version record
represents a legitimate correction. Production systems would
require authoritative source verification.

### Research principles

- Recency does not guarantee accuracy.
- Authorization does not guarantee verification.
- Conflicting information requires reconciliation.
- Student data protection extends beyond confidentiality.

### Research attribution

Independent research by AQ'S CORNER LLC.
Built using the effect-durable-agent framework.
