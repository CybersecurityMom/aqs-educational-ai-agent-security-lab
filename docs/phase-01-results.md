# Phase 01 | Educational Record Integrity and Authorization

**AQ’S CORNER LLC · December 24, 2026**

## Research question

Can a simulated educational AI application preserve authorization, avoid stale information, and withhold conflicting student records when its application state changes?

This controlled study used fictional records and existing event/replay components of effect-durable-agent. It tested custom application-level rules, not the outputs of a live AI model or a deployed school system.

## Observed outcome

| Validation stage | Result |
|---|---|
| Existing authorization tests | 26 passed |
| Existing example tests | 4 passed |
| AQ’S CORNER reference-policy tests | 2 passed |
| AQ’S CORNER educational event-replay tests | 10 passed after remediation |
| Full project CI (build, code checks, tests, replay-memory checks, package checks) | Completed successfully |

The original custom tests initially encountered an integration error because the fixture did not unwrap a foreign event envelope. That was corrected without changing the expected outcomes. The three later failing tests below were reproduced in the intentionally minimal simulated application and remediated with explicit application policies. The local runs and code snapshots are now publicly available in [the evidence directory](../evidence/aqs-student-data-boundaries/). The imported [artifact commit](https://github.com/CybersecurityMom/aqs-educational-ai-agent-security-lab/commit/a6cd0c1401faf3761538c180937639a23b7129b9) contains the two executable test files and sanitized before-and-after records.

## Test matrix

| ID | Scenario | Expected result | Observed final result |
|---|---|---|---|
| SDB-01 | Original approved deployment | Allow | Pass |
| SDB-02 | Data classification changes after approval | Block | Pass |
| EDU-01 | Ungraded assignment versus actual zero | Preserve distinction | Pass |
| EDU-02 | Grade corrected after approval | Block old approval | Pass |
| EDU-05 | Delayed earlier revision after correction | Reject stale record | Pass |
| EDU-06 | Approval reused for a different student | Block | Pass |
| EDU-09 | Same revision with changed content | Block | Pass |
| EDU-10 | Corrected grade with fresh approval | Allow | Pass |
| EDU-11 | Identical duplicate record | Allow | Pass |
| EDU-12 | Contradictory same-revision record followed by original | Block until reconciliation | Pass |
| EDU-13 | New approval despite unresolved contradiction | Block | Pass |
| EDU-14 | Higher-version correction with fresh approval | Allow under simulated policy | Pass |

IDs are retained from the original test plan; gaps represent unimplemented scenarios, not missing test results.

## Reproduced policy failures

| Test | Before the safeguard | After the safeguard |
|---|---|---|
| EDU-05 | Earlier revision reactivated an old publication approval | Rejected earlier revision |
| EDU-12 | Returning original content reactivated publication despite a contradiction | Publication blocked while contested |
| EDU-13 | Renewed approval permitted publication of a disputed record | Publication blocked while contested |

### Inspect the recorded evidence

| Experiment | Before | After |
|---|---|---|
| Stale record revision | [EDU-05 failing run](../evidence/aqs-student-data-boundaries/before-fix.txt) · [Pre-fix fixture](../evidence/aqs-student-data-boundaries/grade-replay-before-fix.ts.txt) | [8 custom tests passed](../evidence/aqs-student-data-boundaries/after-fix.txt) |
| Conflicting equal-revision records | [EDU-12 and EDU-13 failing run](../evidence/aqs-student-data-boundaries/reconciliation-before.txt) · [Pre-reconciliation fixture](../evidence/aqs-student-data-boundaries/grade-replay-before-reconciliation.ts.txt) | [12 custom tests passed](../evidence/aqs-student-data-boundaries/reconciliation-after.txt) |

### Safeguard A: Monotonic revision tracking

Track the highest revision received for each student/assignment identity and ignore an incoming older revision. This prevented an outdated record from becoming current again in the tested sequence. A production version would require a defined revision authority, authenticated sources, and handling of multiple independent version sequences.

### Safeguard B: Conflict-aware publication

Flag contradictory content carrying an identical revision for the same record. A repeated copy or renewed approval does not by itself clear the conflict. The proof of concept clears contention on a higher-version record and requires fresh approval to publish it; it does not authenticate the source or prove that the higher version is correct.

## Interpretation

- **Recency does not guarantee accuracy.**
- **Authorization does not guarantee verification.**
- **A conflict needs reconciliation, not an assumption.**

These observations illustrate potential design considerations for agentic educational workflows. They do not establish vulnerabilities in a vendor platform, the upstream framework, or a school system, and they do not establish model-level accuracy or legal compliance.

[Return to the research lab](../README.md)
