# My evaluation of the AI work

**Tool and platform.** All exchanges used Claude Code in the Claude desktop app (Code tab) with the model
Claude Opus 5.5 (`claude-opus-5-5`), on 6 December 2026. Exchange 4 was done by a review sub-agent that
Claude Code started with a written, context-rich prompt. No paid subscription was bought for this project.

**Coverage of stages.** Planning (1), implementation (2), design (3), review (4), testing and debugging (5),
refactoring (6), debugging (7). Each file contains my exact prompt, the complete response, what I used,
the problems I found, the changes made and how I verified them.

**Context engineering.** I did not use vague prompts like "make me a website". The assistant read the assignment
slides, the submission guide and the template before planning; the code was generated from the requirements and the
grader rules; the review agent got a repository map, constraints, criteria and an output format (exchange 4).

**What worked well.**
- It turned the two PDFs into a concrete plan and kept the grader rules (`data-testid`, `data-section`, `<html lang>`)
  in the code from the first version.
- It refused unsafe or dishonest steps even when I asked: publishing my phone number, presenting a project that names
  another author, and claiming checkpoints that did not happen.
- The agentic review found real problems (empty `alt` and title before JavaScript, contrast, focus loss).
- It tested at several widths and with the keyboard instead of trusting one screenshot, and it reproduced the
  cache bug (D-06) before fixing it.

**What I had to correct or check.**
- One false statement it wrote itself (wireframes "drawn before" the prototype) — corrected (exchange 3).
- Review suggestions I changed or rejected: HSTS on a host-managed certificate, a shorter message limit instead of a
  URL-length check, and an over-engineered shared-data refactoring (exchange 4, `docs/05_ai_review.md`).
- A wording that invented a reason and assumed a pronoun for my tester (exchange 6), and a claim that the tester's name
  was not recorded although it is visible in a screenshot (exchange 6, corrected).
- A mechanical replace that silently did not apply because of line endings (exchange 6).
- It cannot see the real hosting by itself: the cache problem (D-06) only appeared after a real re-upload, and the
  manual test needed a real person — I did both, the AI analysed the results.

**Conclusion.** The AI wrote most of the code and text quickly, but the useful result came from checking it:
the 11 review findings and the defects D-01, D-05 and D-06 were all things the first generated version got wrong
or could not know. I am responsible for every line and can explain the code, the decisions and the limitations.
