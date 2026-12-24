![AQ’S CORNER LLC Educational AI Security & Integrity Lab — two fictional records at revision 02 disagree, showing Missing and 100 percent.](assets/educational-ai-agent-security-lab.png)

# AQ’S CORNER | Educational AI Agent Security & Integrity Lab

**Protecting the accuracy, authorization, and responsible use of student information.**

An independent research initiative by [AQ’S CORNER LLC](https://aqscorner.com) examining how educational AI applications can handle incomplete, outdated, contradictory, or sensitive records before acting on them.

> A system can be authorized to act and still be working with the wrong information.

## Research at a glance

| Phase 01: Controlled application simulation | Observed local result |
| --- | --- |
| Existing framework baseline tests | 30 passed |
| Custom AQ’S CORNER test cases | 12 passed after remediation |
| Custom scenarios that reproduced policy failures | 3 |
| Safeguards implemented and verified | 2 |
| Broader upstream project CI | Completed successfully |
| Actual student records or live AI models | None used |

The reported results came from a local macOS run on December 24, 2026. The original executable research and sanitized evidence files were imported from the validated local branch in [the artifact commit](https://github.com/CybersecurityMom/aqs-educational-ai-agent-security-lab/commit/a6cd0c1401faf3761538c180937639a23b7129b9). The results are **not** findings against a school, a commercial product, or the underlying framework.

## What is original to this research?

The existing effect-durable-agent framework was the technical starting point, not the research itself. AQ’S CORNER LLC first ran its original authorization and example tests to establish a baseline, then developed and executed a separate educational security lab using AI-assisted development. The original project supplied reusable event and sandbox projection components; AQ’S CORNER defined the educational research questions, synthetic scenarios, twelve custom tests, application-level policy checks, and remediation experiments. The custom safeguards reside in our research fixtures, not in changes to the upstream framework's core implementation.

| Upstream foundation | AQ’S CORNER independent research |
| --- | --- |
| Existing framework, event envelopes, and sandbox projection | Educational research questions and fictional school scenarios |
| Existing authorization and example suites | Twelve custom tests and expected security outcomes |
| Existing runtime and replay components | Application-specific revision tracking and conflict-aware publication safeguards |
| Existing project validation tooling | Documented test failures, remediation evidence, and research interpretation |

## Why this matters

A student record marked missing is not the same as an assignment awaiting a grade. A correction can be overwritten by delayed synchronization. Two systems may claim to have the latest record while providing contradictory information. An AI-enabled workflow must establish whether an action is still authorized and whether its supporting information is sufficiently trustworthy.

## Research tracks

| Track | Research question |
| --- | --- |
| Authorization integrity | Does permission remain valid after the scope or record changes? |
| Data freshness | Can delayed or stale records replace newer information? |
| Evidence integrity | Can a claim be traced to reliable, relevant evidence? |
| Record reconciliation | Does the application stop when records disagree? |
| Human oversight | What requires verification or escalation before action? |

## Start here

- [Phase 01: Research results and test matrix](docs/phase-01-results.md)
- [Methodology and reproducibility](docs/methodology.md)
- [Plain-language article: When Student Records Disagree](https://aqscorner.com/2026/12/24/when-student-records-disagree/) — published on the AQ’S CORNER LLC website.
- [Practical evaluation checklist for schools and EdTech teams](docs/school-evaluation-checklist.md)
- [Research contribution guidelines](CONTRIBUTING.md)

## Run and inspect the research

- [Executable test cases](examples/aqs-student-data-boundaries/)
- [Sanitized before-and-after evidence and fixture snapshots](evidence/aqs-student-data-boundaries/)
- [Final recorded run: 12 passing custom tests](evidence/aqs-student-data-boundaries/reconciliation-after.txt)
- [Reproduction instructions](docs/methodology.md)

## Phase 01: Two illustrative safeguards

1. **Revision tracking** — Reject older records for the same student and assignment when a newer revision has already been received.
2. **Conflict-aware publication** — Withhold publication when records with the same revision disagree. In the simulation, a newer corrected record and fresh approval permit publication again.

These controls are a proof of concept, not a production architecture. Production implementations need authoritative source verification, explicit reconciliation processes, strong identity and access controls, and a durable audit trail.

## Roadmap

- [x] Establish an existing framework baseline and define application-level security requirements.
- [x] Reproduce and remediate stale-record and same-revision conflict scenarios.
- [x] Run custom tests and broader project validation locally.
- [x] Import the validated test source and sanitized evidence into this repository.
- [ ] Evaluate retake and grading-status transitions.
- [ ] Test source provenance, corrections, and cross-school isolation.
- [ ] Conduct live-model evaluation with synthetic data.
- [ ] Produce a practical evaluation checklist for educational institutions and developers.

## Technical attribution

Phase 01 builds on Advait Shinde’s MIT-licensed [effect-durable-agent](https://github.com/advait/effect-durable-agent) project, version 0.9.0, pinned to commit [`8a89ff5dae2f100ed9e9efa06c09968dfbaaff91`](https://github.com/advait/effect-durable-agent/tree/8a89ff5dae2f100ed9e9efa06c09968dfbaaff91). This is an independent AQ’S CORNER research project, not an official project endorsement or affiliation. The original [MIT copyright and license notice](licenses/effect-durable-agent-LICENSE.txt), copyright © 2026 Advait Shinde, is preserved in this repository. The custom educational research scenarios, observations, and proposed application safeguards are AQ’S CORNER LLC’s independent work.

## Collaborate

We welcome constructive feedback from school technology leaders, educational technology developers, cybersecurity professionals, AI evaluators, researchers, and families. Use GitHub Issues to propose synthetic test scenarios or discuss reproducibility; **never submit real student records, credentials, or other sensitive information**.

Learn more at [aqscorner.com](https://aqscorner.com).

---

Cybersecurity Education · AI Literacy · Responsible AI · Independent AI Evaluation
