# Methodology and reproducibility

**AQ’S CORNER LLC | Phase 01**

## Study design

1. Establish a baseline using existing upstream authorization and application-example tests.
2. Define expected behavior for synthetic school-related scenarios.
3. Implement a deliberately small application-policy fixture using existing upstream event-envelope and sandbox projection components.
4. Preserve failing outputs and fixture snapshots before remediation.
5. Add targeted application controls, rerun the original assertions, and retain the after-results.
6. Complete the broader upstream CI command to check compatibility with the original project's standards.

## Scope and ethical safeguards

The experiments ran locally on macOS, used fictional student identifiers and simulated grades, and made no requests to actual school systems or commercial educational applications. The research did not use a live AI model, real student records, or a production cloud deployment. Do not use actual education records when reproducing or proposing scenarios.

The reference policy treats a higher-version record plus fresh approval as sufficient to resolve a simulated conflict. In production, that is insufficient without independently verified source authority, identity, provenance, reconciliation, and oversight.

## Technical environment

- Upstream: [effect-durable-agent](https://github.com/advait/effect-durable-agent)
- Upstream commit: `8a89ff5dae2f100ed9e9efa06c09968dfbaaff91`
- Upstream package version: 0.9.0
- Tool manager: Mise, with the repository's pinned tools
- Test runner: Vite+ (reported version 4.1.11)

## Reproduction

**Artifact status:** The source and sanitized logs transferred from the validated local commit are available in [the test directory](../examples/aqs-student-data-boundaries/) and [the evidence directory](../evidence/aqs-student-data-boundaries/). See [the artifact commit](https://github.com/CybersecurityMom/aqs-educational-ai-agent-security-lab/commit/a6cd0c1401faf3761538c180937639a23b7129b9). The recorded results are from the original local run; the commands below enable independent reproduction. Publication and inspection of the files are not a second independent rerun.

Install Git and Mise, review the pinned upstream configuration before trusting it, and use a suitable local development environment. Dependency installation requires network access. The targeted tests do not require provider API keys.

```bash
git clone https://github.com/CybersecurityMom/aqs-educational-ai-agent-security-lab.git
git clone https://github.com/advait/effect-durable-agent.git eda-phase01
cd eda-phase01
git checkout --detach 8a89ff5dae2f100ed9e9efa06c09968dfbaaff91
cat mise.toml
mise trust
mise install
mise run build
```

Run the original baseline:

```bash
mise exec -- pnpm --filter effect-durable-agent exec vp test run src/services/run-authorization.test.ts
mise exec -- pnpm run test:examples
```

Copy the two custom test files into the upstream example directory, preserving their relative imports:

```bash
mkdir -p examples/aqs-student-data-boundaries
cp ../aqs-educational-ai-agent-security-lab/examples/aqs-student-data-boundaries/*.test.ts examples/aqs-student-data-boundaries/
mise exec -- pnpm exec vp test run examples/aqs-student-data-boundaries
```

Expected custom result: twelve tests pass. For broader project validation, optionally run `mise run ci`; this includes build, lint/check, tests, replay-memory checks, version validation, and packaging checks and may take several minutes. The original local run completed successfully; some benchmark cases were skipped by the upstream suites.

## Evidence review

The published evidence directory contains before/after outputs for the stale-record and conflict scenarios and snapshots of the fixture before remediation. The original logs can contain a local home directory path; publish only reviewed sanitized copies, retaining private originals separately. Evidence and code should match the exact tested revision.

## Limits and next steps

A result from a deterministic fixture shows the behavior of the specified application policy. It cannot determine how a live language model will handle student data, establish the safety of the complete upstream framework, demonstrate legal compliance, or measure real-world harm. A subsequent phase should evaluate live-model behavior using synthetic inputs and include explicit source authentication, retake states, and human reconciliation workflows.

[Phase 01 results](phase-01-results.md) · [Research lab](../README.md)
