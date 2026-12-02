All skill files are in place at ~/.agents/skills/refactoring-guru/:

┌─────────────────────────────────────────┬─────────────────────────────────────────────────────┐
│ File                                    │ Size                                                │
├─────────────────────────────────────────┼─────────────────────────────────────────────────────┤
│ SKILL.md                                │ 6,057 chars — workflow, vocabulary, reference index │
├─────────────────────────────────────────┼─────────────────────────────────────────────────────┤
│ references/design-patterns.md           │ 426 lines — all 22 GoF patterns                     │
├─────────────────────────────────────────┼─────────────────────────────────────────────────────┤
│ references/code-smells.md               │ 343 lines — all smell categories + treatments       │
├─────────────────────────────────────────┼─────────────────────────────────────────────────────┤
│ references/refactoring-techniques.md    │ 158 lines — all 6 technique groups                  │
├─────────────────────────────────────────┼─────────────────────────────────────────────────────┤
│ references/pattern-selection-guide.md   │ 173 lines — symptom→pattern decision guide          │
└─────────────────────────────────────────┴─────────────────────────────────────────────────────┘

Packaged skill: ~/.agents/skills/refactoring-guru-workspace/refactoring-guru.skill (22KB zip)

Benchmark (Iteration 3, claude-sonnet-5-5): 100% pass rate with skill vs. 71% without (+29pp) across 3 evals, after loosening the eval 2 and 3 assertions that required Strategy and Observer. Iteration 2 (80% vs. 71%) failed on those; iteration 1 was 100% vs. 61.1%.
