# Standup update: what to cover

Keep it to three parts: **Yesterday**, **Today**, **Blockers**. Aim for 30 to 60 seconds spoken.

## Yesterday / recent work

- **User auth refactor** (past couple days). Say what is done, not just that you worked on it. For example: "Moved session handling to X", "Split token validation out of Y", "Migrated N of M endpoints".
- **Payments module code review**. Finished. Mention the PR or author, the outcome (approved, changes requested), and any notable finding such as a security, correctness, or test-coverage concern.

## Today

- Next concrete step on the auth refactor (for example: finish the remaining endpoints, add tests, open a PR).
- Any follow-up from the payments review (for example: re-review once the author pushes fixes).

## Blockers / needs

Only list real ones:
- Waiting on someone (a review, a decision, an environment, access)?
- Does the auth refactor touch shared code that other people's work depends on? Flag it so no one gets surprised.
- Is the refactor taking longer than expected? Say so now, with a revised estimate.

## Draft you can adapt

> **Yesterday:** Continued the user auth refactor, with [specific progress, e.g. token validation now isolated and covered by tests]. Finished the code review on the payments module: [approved / left N comments, main concern was ...].
> **Today:** Keep going on the auth refactor, aiming to [milestone]. Will re-review the payments PR when updates land.
> **Blockers:** [None / waiting on X for Y].

## Tips

- Lead with outcomes ("auth refactor 60% through the endpoints") over activities ("worked on auth").
- Mention the payments review because it unblocks a teammate. That is useful to the team.
- If the auth refactor will affect others (API changes, migrations, deploy ordering), flag it at standup, not later.
- Leave out detail the team does not need. Offer to go deeper after standup.

If you share a few specifics (what is done, what is left, what the review found), I can turn this into a finished update.
