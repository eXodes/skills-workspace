# artifact-apps workspace

Development artefacts for the `artifact-apps` skill (not installed).

| File | What's in it |
| --- | --- |
| `artifact-apps.skill` | Packaged skill |
| `evals/evals.json` | 4 evals with assertions |
| `trigger-evals.json` | 20 trigger cases, not yet run |
| `iteration-1/` | With and without skill runs, grading, benchmark |
| `iteration-2/`, `iteration-3/` | Reruns after the full-access wording fix, graded by a separate agent, model `claude-sonnet-5-5` |

## Benchmark (iteration 3, claude-sonnet-5-5)

100% with skill vs. 9% without (+91pp), 4 evals, one run each, graded by a separate grader agent. Iteration 2 (90% vs. 19%) is the table below; iteration 3 closed both with-skill misses. Timing was captured for iteration 3 only.

Iteration 2 detail: 90% with skill vs. 19% without (+71pp), 4 evals, one run each, graded by a separate grader agent. No timing or token data was captured.

| Eval | With | Without |
| --- | --- | --- |
| Menu bar pomodoro | 6/6 | 0/6 |
| Downloads cleaner | 6/6 | 1/6 |
| Markdown notes for outside clients | 4/5 | 1/5 |
| Reload loop debug | 4/5 | 2/5 |

The two with-skill misses: the notes response never says to declare `downloads` next to `desktop`, and the reload-loop answer chose `Control+Alt+Shift+K` instead of the documented Windows chords.

Iteration 1 (100% vs 75%, graded inline by the authoring session) is not comparable: its baselines had the desktop type definitions, iteration 2's did not.

Source: [Claude Artifact Apps cheat sheet](https://claude.ai/artifact/3kicmHWYPaS6m3cCBf9kXe), runtime contract 0.2.99.
