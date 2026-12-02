# Interview Synthesis: Project Management App (n=6)

Small sample, so treat these as hypotheses to validate, not statistics.

## Themes

### 1. Finding and prioritizing work is hard (P1, P3, P6) - 3 of 6
Users cannot easily see what to do next, what is blocking them, or locate past work.
- P1: backlog is a mess, "what to work on next". Workaround: personal labels.
- P6: "what's blocking me". Workaround: manual "blocked" tag.
- P3: search is useless for last month's work. Workaround: browser history.

**Signal:** three people invented workarounds (labels, tags, browser history). Each workaround points to a missing feature.

### 2. Gantt is valued but constrained (P2, P5) - 2 of 6
- P2 loves it, but it is slow on big projects. Workaround: filter to 2-week windows.
- P5 loves it, but the team is on a free plan and cannot use it.

**Signal:** the Gantt is a differentiating feature. Performance limits power users, and the paywall blocks adoption. Note P5 may be a conversion opportunity or a churn risk.

### 3. Notification overload causes missed deadlines (P4) - 1 of 6
P4 turned most notifications off and now misses deadlines. A single data point, but the failure mode is serious: the product trains users to disable the thing that keeps them on track.

## Cross-cutting insight
Users are building their own system on top of the product (labels, blocked tags, filters, browser history). The product is not surfacing priority, status and history well enough by default.

## Recommendations

| # | Recommendation | Addresses | Effort | Impact |
|---|---|---|---|---|
| 1 | First-class "Blocked" status (with blocker reason and who/what blocks) and a "Blocked on me / blocking me" view | P6, P1 | Low-Med | High |
| 2 | "My next up" prioritised view (due date, priority, blocked state) to tame the backlog | P1 | Med | High |
| 3 | Improve search: full-text, filters by date/assignee/status, include completed tasks | P3 | Med-High | High |
| 4 | Gantt performance: virtualised rendering, default to a time window | P2 | Med-High | Med |
| 5 | Smarter notifications: digest, priority tiers, deadline-only mode, so users don't disable all | P4 | Med | High |
| 6 | Review Gantt gating: limited free tier or time-boxed trial to drive conversion | P5 | Low (decision) | Med |

**Suggested order:** 1 and 5 first (cheap, high pain), then 2 and 3, then 4. Treat 6 as a product/pricing decision.

## Caveats
- n=6, no segment information (role, team size, plan). The Gantt-paywall point could be an artefact of who was recruited.
- Notes are paraphrased summaries; check the original recordings for context.
- Workarounds are the strongest evidence here because they show real behaviour, not just opinion.

## Next steps
1. Ask all six about notifications and blocked/status handling to see if P4 and P6 generalise.
2. Add plan tier, role and team size to the participant notes.
3. Run 5-6 more interviews, or a short survey on "what is hardest to find" and "how do you decide what's next".
4. Prototype the Blocked view and test it.
