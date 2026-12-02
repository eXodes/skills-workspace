# Standup draft

Consulting the standup reference: this is a standup-writing request, so the yesterday / today / blockers format applies.

## Draft

```markdown
## Standup — 2026-12-02

### Yesterday
- User auth refactor: [what moved — e.g. session handling extracted, token flow migrated]
- Finished code review on the payments module [PR link]; [outcome: approved / changes requested / key findings]

### Today
- Continue user auth refactor: [next concrete chunk, e.g. password reset flow, tests]
- [Follow up on payments review comments if the author responds]

### Blockers
- [None / what is blocked, why, who can help]
```

## What to cover

- **Auth refactor (2 days of work):** Report progress as concrete milestones, not "worked on". Say what is done, what is next, and any change in scope or estimate. Multi-day work needs a visible finish line.
- **Payments review:** One line. Name the module or PR, the result, and anything that affects others (blocking issue, needs a second reviewer, risk to release). Reviews unblock teammates, so say so.
- **Blockers:** Include any real dependency, such as waiting on a payments fix that touches auth, or an unclear requirement. Add who can help. Write "None" if there are none.
- **Today:** 1-3 items. Lead with the auth refactor, and add review follow-ups only if you expect them.

## Tips

- Keep it under 30 seconds spoken. One line per item, ticket refs where you have them.
- If you share rough notes, or connect source control and a tracker, I can fill in the bracketed parts from real commits and PRs.
- I can reformat it for Slack, email, or your standup tool.

---

Reference files read: `references/standup.md` (plus `SKILL.md`).
