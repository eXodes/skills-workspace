# artifact-apps workspace

Development artefacts for the `artifact-apps` skill (not installed).

| File | What's in it |
| --- | --- |
| `artifact-apps.skill` | Packaged skill |
| `evals/evals.json` | 4 evals with assertions |
| `trigger-evals.json` | 20 trigger cases, not yet run |
| `iteration-1/` | With and without skill runs, grading, benchmark |

## Benchmark (iteration 1)

100% with skill vs. 75% without (+25pp), 4 evals, one run each, graded inline by the session that wrote the skill.

| Eval | With | Without |
| --- | --- | --- |
| Menu bar pomodoro | 6/6 | 0/6 |
| Downloads cleaner | 6/6 | 6/6 |
| Markdown notes for outside clients | 5/5 | 5/5 |
| Reload loop debug | 5/5 | 5/5 |

The whole delta comes from the pomodoro eval, where the baseline built an Electron app. In the other three, the baseline used the built-in desktop type definitions and passed everything.

Source: [Claude Artifact Apps cheat sheet](https://claude.ai/artifact/3kicmHWYPaS6m3cCBf9kXe), runtime contract 0.2.99.
