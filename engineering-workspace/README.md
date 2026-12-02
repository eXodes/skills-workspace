All skill files are in place at /Users/exodes/Projects/skills-workspace/engineering/:

┌─────────────────────────────────┬─────────────────────────────────────────────────────────┐
│ File                            │ Size                                                    │
├─────────────────────────────────┼─────────────────────────────────────────────────────────┤
│ SKILL.md                        │ 3,504 chars — workflow, routing logic, reference index  │
├─────────────────────────────────┼─────────────────────────────────────────────────────────┤
│ references/standup.md           │ 74 lines — daily standup updates from git/PR activity   │
├─────────────────────────────────┼─────────────────────────────────────────────────────────┤
│ references/code-review.md       │ 117 lines — code review criteria (security, perf, style)│
├─────────────────────────────────┼─────────────────────────────────────────────────────────┤
│ references/architecture.md      │ 84 lines — architecture decision records & design       │
├─────────────────────────────────┼─────────────────────────────────────────────────────────┤
│ references/system-design.md     │ 41 lines — system/API design, data models, boundaries   │
├─────────────────────────────────┼─────────────────────────────────────────────────────────┤
│ references/debug.md             │ 94 lines — structured debugging (reproduce→diagnose)    │
├─────────────────────────────────┼─────────────────────────────────────────────────────────┤
│ references/deploy-checklist.md  │ 77 lines — pre-deploy verification & rollback planning  │
├─────────────────────────────────┼─────────────────────────────────────────────────────────┤
│ references/incident-response.md │ 157 lines — incident triage, comms, blameless PM        │
├─────────────────────────────────┼─────────────────────────────────────────────────────────┤
│ references/tech-debt.md         │ 31 lines — identifying, categorizing, prioritizing      │
├─────────────────────────────────┼─────────────────────────────────────────────────────────┤
│ references/testing-strategy.md  │ 32 lines — test design tradeoffs & coverage             │
├─────────────────────────────────┼─────────────────────────────────────────────────────────┤
│ references/documentation.md     │ 48 lines — API docs, runbooks, READMEs                  │
└─────────────────────────────────┴─────────────────────────────────────────────────────────┘

Packaged skill: /Users/exodes/Projects/skills-workspace/engineering-workspace/engineering.skill (15.2KB zip)

Benchmark (Iteration 3, claude-sonnet-5-5): 100% pass rate with skill vs. 92% without (+8pp) across 6 evals, graded by a separate agent. Below the +20pp target: the baseline only misses tech debt categorisation (eval 4) and incident severity (eval 5). Iteration 2 gave the same result. Iteration 1 (94.4% vs. 61.1%) is not comparable.
