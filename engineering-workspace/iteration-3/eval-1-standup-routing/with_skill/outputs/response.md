Routing: this is a standup request, so I consulted the standup reference.

## What to cover

Keep it to yesterday / today / blockers. Short, action-oriented, outcome over activity.

**Yesterday**
- Finished the code review on the payments module. Say the outcome: approved, changes requested, or open questions. Include the PR link or ticket ref.
- Progress on the user auth refactor. Name what actually moved (for example "session handling extracted", "login flow migrated"), not just "worked on it". Add a ticket ref if you have one.

**Today**
- The next concrete chunk of the auth refactor, and where you expect it to land.
- Any follow-up from the payments review (re-review once the author pushes fixes, answering comments).

**Blockers**
- Only real ones, each with context and who can help. Candidates: waiting on the payments author to respond, an unclear auth requirement, a dependency on another team, or a risky area of the refactor that needs a second pair of eyes.
- None? Say "None".

## Draft to fill in

```markdown
## Standup — [Date]

### Yesterday
- Auth refactor: [what moved, e.g. migrated X / extracted Y] ([ticket])
- Reviewed payments module PR: [outcome, e.g. approved / requested changes on Z] ([PR link])

### Today
- Auth refactor: [next concrete step, with expected finish]
- Payments review follow-up: [re-review / answer comments], if needed

### Blockers
- [Blocker, context, who can help] or None
```

## Tips
- The auth refactor spans days, so give a milestone ("~60% done, tokens next") so the team can see progress.
- If the payments review turned up something others should know (a risk, a breaking change), add one line.
- Want it pulled from your commits, PRs and tickets? Share them, or connect source control or a tracker, and I'll fill the draft in. I can also format it for Slack.

---
Reference files read: `references/standup.md` (via `SKILL.md` routing).
