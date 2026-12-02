## Standup structure: Yesterday / Today / Blockers

Keep it to 30-60 seconds. Lead with outcomes, not activity.

### Yesterday
- **User auth refactor**: say what actually moved. Examples: "finished migrating session handling to the new token flow", "extracted shared validation into one module", "N of M endpoints converted".
- **Payments module code review**: say it's done and the verdict. Example: "Reviewed the payments module PR, left comments on error handling and idempotency, approved with changes / requested changes."

### Today
- Next concrete step on the auth refactor (for example: "migrate remaining endpoints, then update tests").
- Follow-up on the payments review if the author needs a re-review.
- Anything else you're picking up.

### Blockers / heads-up
- Refactor risks: breaking changes to auth APIs, dependencies on other teams, needing a reviewer.
- If the payments review turned up something that affects your work (shared auth/token code, for example), flag it here.
- Need a review on your own PR? Ask now.
- If nothing is blocking you, say "none".

### Tips
- **Be specific**: "refactored auth" says little. "Replaced custom session store with JWT, 6 of 9 routes done" tells the team where you are.
- **Mention the refactor's scope and ETA**: it's been a couple of days, so teammates will want to know how much is left and whether it will touch their code.
- **Call out cross-team impact**: if the auth refactor changes interfaces the payments module uses, say so.
- **Skip the detail**: put long review notes in the PR, not in standup.

### Draft template

> **Yesterday:** Continued the user auth refactor, [specific progress]. Finished reviewing the payments module PR, [outcome].
> **Today:** [Next auth refactor step]. [Any review follow-up].
> **Blockers:** [None / specific item].

Send me the real details (what you changed, what's left, what the review found) and I'll write the final version.
