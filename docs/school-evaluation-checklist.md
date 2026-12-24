# Before AI Acts on Student Records

**A practical evaluation checklist from AQ’S CORNER LLC**

This worksheet supports educational technology evaluation, procurement discussions, quality assurance, and responsible AI governance. It is not a certification, legal opinion, or claim of regulatory compliance. Use fictional records and controlled environments for testing.

## Record meaning and quality

| Review question | Example evidence to request |
|---|---|
| Does the system distinguish an ungraded assignment from an actual zero? | Demonstration using both record states |
| Does it distinguish missing work from a retake awaiting evaluation? | State-transition tests and record history |
| Can delayed updates overwrite a corrected grade? | Test of an older record arriving after a newer one |
| Can it detect contradictory values at the same revision? | Conflict scenario and expected blocking behavior |

## Authorization and identity

| Review question | Example evidence to request |
|---|---|
| Is approval bound to the specific student, action, purpose, and data scope? | Authorization tests including changed identities and conditions |
| What happens when information changes after an approval? | Test of approval invalidation and reassessment |
| Can an approval for one student be reused for another? | Cross-student isolation and negative authorization tests |
| Does restarting an agent preserve required security conditions? | Controlled recovery, replay, and reauthorization test |

## Verification and human oversight

| Review question | Example evidence to request |
|---|---|
| Can the application trace information to an authoritative source? | Source provenance and permissions documentation |
| Does it withhold publication when evidence conflicts? | Conflict flag, reconciliation procedure, and audit history |
| Can educators review and correct information before important decisions are made? | Human-review demonstration and escalation policy |
| Can families understand how a reported conclusion was reached? | Clear explanation, underlying evidence, and correction process |

## How to use the checklist

1. Select the workflows the school intends to use and define the purpose of each.
2. Establish expected outcomes before testing, including when the system should refuse to proceed.
3. Ask the vendor to demonstrate the scenarios using synthetic records.
4. Record the observed behavior as **Pass**, **Fail**, **Not tested**, or **Not applicable**, with evidence.
5. Assign accountable owners to unresolved findings, retest after corrections, and periodically revisit the evaluation.

The first AQ’S CORNER research phase explored a subset of these questions using a deterministic application simulation. Retake handling, live-model behavior, independently authenticated source provenance, and real deployment governance are planned areas of further work, not completed assessments.

## Further reading

- [Research results and test matrix](phase-01-results.md)
- [Research methodology](methodology.md)
- [NIST AI Risk Management Framework](https://doi.org/10.6028/NIST.AI.100-1)
- [IES district AI planning guidance](https://ies.ed.gov/use-work/resource-library/resource/other-resource/helping-district-leaders-make-informed-decisions-about-ai)
- [U.S. Department of Education student privacy resources](https://studentprivacy.ed.gov/)

[AQ’S CORNER LLC](https://aqscorner.com)
