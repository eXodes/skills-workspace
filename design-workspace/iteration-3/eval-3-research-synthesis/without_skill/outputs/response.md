# Research Synthesis: 6 Interviews, Project Management App

**Caveat:** six interviews give directional signal, not statistics. Counts below are "of 6 participants". Themes are drawn from notes, not full transcripts.

## Themes

### 1. Users can't see what to do next or what's blocking them (P1, P6)
- P1 can't prioritize from a messy backlog and relies on personal labels.
- P6 wants to know what's blocking them and made a manual "blocked" tag.
- **Signal:** two users built their own workaround for the same gap, prioritization and dependency visibility.

### 2. Finding past work is broken (P3, P1)
- P3 says search is "pretty useless" and uses browser history to find old tasks.
- P1's backlog mess is partly a retrieval problem, and labels are their fix.
- **Signal:** users leave the product to find content inside it.

### 3. Gantt is valued but constrained (P2, P5)
- P2 loves it but it's slow on big projects (workaround: 2-week filter windows).
- P5 loves it but can't access it on the free plan.
- **Signal:** the most-praised feature is blocked by performance for some and paywall for others. Note that these are different problems with different fixes.

### 4. Notification overload leads to missed deadlines (P4)
- P4 turned most notifications off, then misses deadlines.
- **Signal:** one participant, but with a concrete negative outcome. Treat as a hypothesis to test, not a finding.

## Workaround pattern

4 of 6 participants (P1, P2, P3, P6) built a workaround, and a fifth (P4) disabled a feature. Workarounds are the strongest evidence here: users act on the pain, they don't just mention it.

| Participant | Workaround |
|---|---|
| P1 | Personal labels |
| P2 | 2-week filter windows |
| P3 | Browser history |
| P6 | Manual "blocked" tag |

## Recommendations

| # | Recommendation | Why | Evidence strength |
|---|---|---|---|
| 1 | Add a "blocked" status or dependency flag, plus a "my blocked / next up" view | Replaces two manual workarounds (P1, P6) | Medium (2/6) |
| 2 | Fix search (full-text, filters by date and status, include completed items) | Users leave the product to find work | Medium (1/6 explicit, 1 related) |
| 3 | Improve Gantt performance on large projects (virtualization, lazy load, default time window) | Praised feature is unusable at scale | Low-medium (1/6), but cheap to verify with telemetry |
| 4 | Revisit the Gantt paywall: trial, limited read-only view, or per-project access | Most-loved feature is hidden from some users (P5) | Low (1/6), and a business decision |
| 5 | Redesign notifications: digest, priority tiers, deadline-only default | Prevents all-or-nothing opt-out | Low (1/6), validate first |

## Suggested priority

1. **Blocked and next-up visibility.** Highest workaround density, directly tied to daily work.
2. **Search.** Clear failure, users exit the product to compensate.
3. **Gantt performance.** Check telemetry on load times for large projects.
4. **Notifications.** Quick follow-up interviews or a survey before building.
5. **Paywall.** Pricing decision, needs business input and not only research.

## Gaps and next steps

- **Sample.** 6 participants, no info on role, team size, plan tier or tenure. P5 is on a free plan, others unknown. Segment by plan.
- **Leading risk.** The notes show only pain points. Ask what's working so you don't remove it.
- **Validate quantitatively.** Check usage data: search success rate, Gantt load times, notification opt-out rate.
- **Follow-ups:** how common is "blocked" tracking? How do users decide what's next? What did P4 miss, and what would make them re-enable notifications?
- **Possible overlap.** P1's "what to work on next" and P6's "what's blocking me" may be one need: a personal prioritized view. Worth testing.
