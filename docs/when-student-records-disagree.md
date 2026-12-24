# When Student Records Disagree: Can AI Be Trusted to Make the Right Decision?

*An independent research case study from AQ’S CORNER LLC*

Imagine opening your child's school portal and seeing an assignment marked missing, only to learn later that it was completed and awaiting a grade. Now imagine that the record is corrected, but another educational system continues to display the outdated information. A parent may recognize that something does not add up, while a teacher may have additional context that has not yet reached the portal. If an AI-enabled application receives those records, however, it may not have the same context unless the system is specifically designed to recognize uncertainty. As AI becomes more integrated into education, this raises a question worth exploring: can technology recognize when the information it is about to act on is no longer trustworthy?

## Why AI agents change the conversation

Many people are familiar with AI chatbots that answer questions or generate text, but an AI agent may also interact with software and perform actions on a user's behalf. In an educational setting, an agent could potentially retrieve records, prepare progress summaries, identify students who may need additional support, or assist with administrative tasks. These capabilities can be useful, especially when teachers and staff manage information across multiple systems. The risk is that an application might complete an authorized task without recognizing that its supporting information has changed. A technically successful action is not necessarily an appropriate action.

## What AQ’S CORNER LLC investigated

As a parent with more than a decade of software testing experience and a background in cybersecurity, I wanted to examine how these problems could be represented in a controlled research environment. I began with [effect-durable-agent](https://github.com/advait/effect-durable-agent), the open-source framework created by Advait Shinde, and used its existing tests and reusable components as a technical starting point. Rather than simply repeat the existing examples, I developed and executed a separate, AI-assisted research lab under AQ’S CORNER LLC, with my own educational research questions, fictional student records, custom test scenarios, and application-level policy safeguards. The research explored how workflows respond to changed, stale, or contradictory information without modifying the original framework's core implementation. This first phase did not involve a live AI model, an actual school system, commercial education products, or real student information.

The research began with 30 existing framework tests, which all passed, before introducing 12 custom educational and student-data tests. Three test scenarios subsequently reproduced policy failures in our simulated application. Two safeguards were implemented to address those behaviors, and all 12 custom tests passed during the final targeted run. The broader repository's continuous integration validation also completed successfully. These results support the behavior of the prototype under the tested conditions, not a conclusion that real-world AI systems are universally safe or unreliable.

## Example one: An ungraded assignment is not a zero

Consider a student who submits an assignment that the teacher has not yet evaluated. An application may store the grade as an empty value, while an assignment that has been graded and received a zero contains an actual numerical result. Although both situations can appear similar in poorly presented interfaces, they represent different academic circumstances. Our first educational record test verified that the simulated reporting workflow retained this distinction rather than treating an unknown grade as zero. If AI is expected to summarize academic performance, preserving the meaning of these different record states is an important starting point.

## Example two: An old record returns after a correction

In another experiment, a fictional assignment was initially marked missing and was later corrected to reflect a grade of 100%. We then simulated a delayed synchronization event by introducing an older copy of the original missing-assignment record. Before additional controls were implemented, the old record became eligible for publication again under its previous approval. We added revision tracking so that an older record could not replace a newer record for the same student and assignment in the tested sequence. The experiment demonstrates why a record that may once have been accurate should not automatically be treated as current.

## Example three: Two records claim to be the latest

The next experiment examined a more subtle problem: two records carrying the same revision number but containing different information. One record indicated that a fictional student earned 100%, while the other reported the assignment as missing. Our simulated application initially permitted publication again when the original record returned, even though the contradiction remained unresolved. We added a conflict-detection safeguard that withheld publication until the prototype received a higher-version correction and fresh approval. In an actual educational system, the source and authority of that correction would also need to be verified before it could be considered reliable.

## Example four: Permission does not establish accuracy

A final scenario examined what happened when a renewed approval was granted while an underlying record discrepancy remained unresolved. Before remediation, the application allowed the disputed missing-assignment record to become eligible for publication again. This illustrates the difference between authorization, which establishes whether an action is permitted, and verification, which establishes whether the supporting information is sufficiently trustworthy. Our updated policy prevented publication while the record was contested, even if an approval had been granted. In education, this distinction matters because an approved action should not automatically become a substitute for checking the facts.

## Why students, parents, and schools should care

A single inaccurate record may seem like an isolated administrative issue, but information can be reused in progress summaries, academic support recommendations, and other downstream processes. If an automated application uses an incorrect or incomplete record, it could produce a misleading picture of a student's performance. The risks are particularly important when a system is used to inform decisions rather than simply present information for human review. Educators and families need opportunities to identify discrepancies, ask questions, and understand how information is being interpreted. Those possibilities are reasons to design for accountability, not reasons to automatically reject AI in education.

## What existing guidance can tell us

The [U.S. Department of Education's report on AI and the future of teaching and learning](https://www.ed.gov/sites/ed/files/documents/ai-report/ai-report.pdf) highlights the importance of keeping people involved in significant educational decisions. The [NIST AI Risk Management Framework 1.0](https://doi.org/10.6028/NIST.AI.100-1) provides a voluntary approach to considering reliability, accountability, transparency, and other characteristics of trustworthy AI. Federal [FERPA regulations](https://studentprivacy.ed.gov/ferpa), including the procedures in 34 CFR § 99.20, also recognize that parents and eligible students may request amendment of qualifying inaccurate or misleading education records; this is distinct from challenging a teacher's academic judgment. For developers, the [OWASP Top 10 for Agentic Applications](https://genai.owasp.org/top-10-for-agentic-applications-2026/) provides a useful security lens for understanding the risks associated with AI-driven actions and privileges. These resources are complementary, but none by itself establishes that a particular product or implementation is trustworthy or compliant.

## Questions to ask before AI acts on student records

Schools and educational technology developers can begin by asking what happens when information changes between approval and execution. They should also consider how the system detects outdated information, identifies the authoritative source, and handles conflicting records without quietly choosing one as the truth. Parents and educators can ask whether incomplete assignments, ungraded work, retakes, and corrected scores are represented as distinct states. Procurement and security teams can request evidence that these edge cases have been evaluated, including what happens after a restart or delayed synchronization. The goal is to make verification and human review practical parts of the workflow rather than an afterthought.

## Where this research is going

The first phase of the AQ’S CORNER Educational AI Agent Security & Integrity Lab establishes a foundation for further research into record accuracy, revision history, authorization, and reconciliation. Future phases will explore retake visibility, source provenance, unsupported AI-generated conclusions about students, and meaningful human intervention. The work is not intended to replace professional judgment or make allegations about any educator or school platform. It is intended to create reusable ways for researchers, developers, educators, and families to think about the educational consequences of technical decisions. Behind every student record is a real child, and that child's educational experience deserves technology that recognizes when it does not know enough to act.

## Research and resources

- [AQ’S CORNER LLC — Educational AI Agent Security & Integrity Lab](https://github.com/CybersecurityMom/aqs-educational-ai-agent-security-lab)
- [Phase 01 research results and test matrix](phase-01-results.md)
- [Research methodology and reproducibility](methodology.md)
- [NIST Artificial Intelligence Risk Management Framework 1.0 (2023)](https://doi.org/10.6028/NIST.AI.100-1)
- [U.S. Department of Education — Artificial Intelligence and the Future of Teaching and Learning (2023)](https://www.ed.gov/sites/ed/files/documents/ai-report/ai-report.pdf)
- [Institute of Education Sciences — Helping District Leaders Make Informed Decisions about AI](https://ies.ed.gov/use-work/resource-library/resource/other-resource/helping-district-leaders-make-informed-decisions-about-ai)
- [U.S. Department of Education Student Privacy Policy Office — FERPA](https://studentprivacy.ed.gov/ferpa)
- [OWASP Top 10 for Agentic Applications](https://genai.owasp.org/top-10-for-agentic-applications-2026/)
- [Advait Shinde — effect-durable-agent, MIT-licensed upstream technical foundation](https://github.com/advait/effect-durable-agent)

**AQ’S CORNER LLC** | [aqscorner.com](https://aqscorner.com)

Cybersecurity Education · AI Literacy · Responsible AI · Independent AI Evaluation
