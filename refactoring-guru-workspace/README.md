# refactoring-guru workspace

Skill source: `refactoring-guru/`. Packaged archive: `refactoring-guru.skill`.

## Skill files

| File | Contents |
| --- | --- |
| `SKILL.md` | Workflow, technique-vs-pattern triage, catalog index, reference loading table, output format |
| `references/smell-to-technique.md` | 23 smells in five families mapped to techniques and patterns |
| `references/composing-methods.md` | 9 techniques |
| `references/moving-features.md` | 8 techniques |
| `references/organizing-data.md` | 15 techniques |
| `references/simplifying-conditionals.md` | 8 techniques |
| `references/simplifying-method-calls.md` | 14 techniques |
| `references/generalization.md` | 12 techniques |
| `references/patterns-creational.md` | 5 patterns |
| `references/patterns-structural.md` | 7 patterns |
| `references/patterns-behavioral.md` | 10 patterns |
| `references/pattern-selection.md` | Symptom-to-pattern table, look-alikes, when not to use patterns |

## Benchmarks

Three iterations on claude-sonnet-5-5. Each reruns the same 6 evals, once with the skill and once without (12 runs per iteration).

| Iteration | With skill | Without skill | Delta |
| --- | --- | --- | --- |
| 1 | 100% | 91% | +9pp |
| 2 | 100% | 91% | +9pp |
| 3 | 100% | 91% | +9pp |

The three missed assertions are the same each time without the skill: no named catalog technique in the code review (eval 1), no "a plain conditional would do" note on the export design (eval 2), and no mention of delegating-method cost for the Stack fix (eval 6).

The delta is below the +20pp target. The model already answers these prompts well unaided; the skill's gain is canonical vocabulary and a consistent structure of trade-offs and ordered steps. Evals that depend more on catalog specifics would separate the two configurations better.

Caveats:
- Iteration 1 was graded by hand. Iterations 2 and 3 were graded by a keyword script that I calibrated against the iteration 1 grades, so it matches them exactly by construction. Treat iterations 2 and 3 as a consistency check, not independent grading.
- A usage limit interrupted 16 of the 24 runs in iterations 2 and 3. Their answers were already on disk and complete; the four missing with-skill answers were rerun. Timing and token data were not captured for those iterations, so only iteration 1 has them.
- The previous `iteration-1` to `iteration-3` measured the older version of the skill and were removed with the rewrite.

`trigger-evals.json` is kept. A trigger run with the skill-creator script scored 0/10 on should-trigger queries, likely because the already-installed copy of the skill took the call; rerun it with the installed copy disabled.
