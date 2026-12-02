## Research Synthesis: Project Management App, Discovery Interviews
**Method:** Moderated user interviews (notes) | **Participants:** 6 (P1-P6)
**Date:** Last week | **Researcher:** You

### Executive Summary
Participants are not asking for new features. They are building workarounds to answer three questions the app does not answer well: **"What should I work on next / what is blocking me?"**, **"Where did that old thing go?"**, and **"Can I trust the tool to tell me what matters?"** Every one of the six had a workaround (labels, filtered windows, browser history, muted notifications, a manual "blocked" tag). The Gantt view is loved but limited by performance and paywalling. Sample is small (n=6), so treat prevalence as directional, not statistical.

### Key Themes

#### Theme 1: "What do I do next?" — prioritization and blockers are not surfaced
**Prevalence:** 2 of 6 (P1, P6), with P4 adjacent
**Summary:** Users cannot quickly see what to work on or what is stopping them, so they impose their own structure.
**Supporting Evidence:**
- "I spend so much time figuring out what to work on next. The backlog is a mess." — P1 (workaround: personal labels)
- "I just want to know what's blocking me." — P6 (workaround: manual "blocked" tag)
**Implication:** Users are rebuilding priority and dependency status by hand. First-class "blocked" status and a personal "next up" view would replace the workarounds.

#### Theme 2: Finding past work is broken (search)
**Prevalence:** 1 of 6 (P3). Weak signal alone.
**Summary:** Retrieval of older tasks fails, so users leave the product to find things.
**Supporting Evidence:**
- "I can never find stuff I worked on last month. Search is pretty useless." — P3 (workaround: browser history)
**Implication:** Search is losing to browser history, a signal of low trust in the tool. Single data point, so validate with search analytics before investing.

#### Theme 3: Gantt is the valued feature, but access and performance limit it
**Prevalence:** 2 of 6 (P2, P5) both name Gantt unprompted as a highlight
**Summary:** Gantt is the standout, yet performance on large projects (P2) and plan gating (P5) keep people from fully using it.
**Supporting Evidence:**
- "I love the Gantt view but it's slow to load on big projects." — P2 (workaround: filters to 2-week windows)
- "The Gantt is great but my whole team is on a free plan so we can't use it." — P5
**Implication:** Gantt is a strong upgrade driver (P5 wants it) and a retention feature (P2 loves it). Two different problems: P2 is a technical fix, P5 is a pricing/packaging decision.

#### Theme 4: Notification overload leads to missed deadlines
**Prevalence:** 1 of 6 (P4)
**Summary:** Too many notifications cause users to disable them, which then causes missed deadlines. The control meant to solve noise creates a worse failure.
**Supporting Evidence:**
- "Notifications are overwhelming, I turned most of them off." — P4 (consequence: misses important deadlines)
**Implication:** The issue is signal versus noise, not volume. Needs priority-based or deadline-only notification tiers, rather than all-or-nothing.

#### Cross-cutting pattern: workarounds
**Prevalence:** 6 of 6 describe or imply a workaround (labels, date filtering, browser history, muting, "blocked" tag; P5's is a paywall block with no workaround noted)
Workarounds mark unmet needs and are your most reliable product signal here.

### Insights → Opportunities

| Insight | Opportunity | Impact | Effort |
|---------|-------------|--------|--------|
| Users hand-build "blocked" and priority labels (P1, P6) | Native "Blocked" status plus a "My next up" view ranked by due date and priority | High | Med |
| Notifications are all-or-nothing, so muting causes missed deadlines (P4) | Tiered notifications: deadlines and blockers always on, the rest digestible | High | Med |
| Gantt is slow on big projects (P2) | Performance work: virtualize rendering, default to a bounded time window (users already choose 2 weeks) | Med | Med-High |
| Gantt is gated for free teams (P5) | Evaluate limited Gantt on free (e.g. read-only or capped projects) as an upgrade funnel | Med | Low (build) / High (pricing risk) |
| Search fails for older items (P3) | Improve search recall and add filters (date, status, assignee), include completed and archived items | Med | Med |

### User Segments Identified
Tentative with n=6. Do not treat sizes as reliable.

| Segment | Characteristics | Needs | Size |
|---------|----------------|-------|------|
| Overloaded individual contributors | Manage their own queue with labels and tags (P1, P4, P6) | Prioritization, blockers, relevant alerts | ~3 of 6 |
| Planners / project leads | Use Gantt and timelines on larger projects (P2, P5) | Fast, accessible timeline views | ~2 of 6 |
| Retrievers / historical referencers | Revisit past work (P3) | Reliable search and history | ~1 of 6 |

(Segments overlap. P4, for example, is also affected by missed deadlines which matter to planners.)

### Recommendations
1. **Ship a native "blocked" state and a personal "what's next" view** — Two participants hand-built these (P1, P6) and a third (P4) misses deadlines for lack of a trustworthy signal. Highest user value, clear replacement of observed workarounds.
2. **Redesign notifications into priority tiers** — P4's failure (muted, then missed) is a trust-breaking outcome and a risk for retention. Always-on for deadlines and blockers.
3. **Fix Gantt performance on large projects, and decide the free-plan policy deliberately** — Gantt is the most positively mentioned feature (P2, P5); protect it. Treat the free-plan gating as a pricing experiment, not a UX fix.
4. **Investigate and improve search (lower priority until validated)** — Only P3 raised it. Check search usage and zero-result rates before committing.

### Questions for Further Research
- How often do users need to find older work, and what do they search for? (P3 is a single voice.)
- What does a "blocker" mean to users: a person, a dependency, a missing decision? (P6)
- Which notification types do users actually want to keep? (P4)
- What project sizes trigger the Gantt slowdown, and how common are they? (P2)
- Do free-plan teams drop off or convert when they hit the Gantt wall? (P5)
- Are there users who are happy? The notes capture pain points only, so strengths are underexplored.

### Methodology Notes
- **Small sample (n=6)**: themes are hypotheses. "2 of 6" cannot be generalized, and only the workaround pattern is broad.
- **Notes, not transcripts**: quotes may be paraphrased, and the notes may reflect what the note-taker found notable. Confirm key quotes against recordings.
- **Selection and context unknown**: participants' roles, team sizes, plan tiers (only P5 known to be free) and tenure are not recorded. Heavy and light users may differ.
- **Observation versus interpretation**: the quotes and workarounds above are observations. The opportunities are interpretations to test.
- **Possible bias**: 3 of 6 notes mention Gantt-related content, which may reflect the interview guide's focus rather than organic priority.

---
**Reference files read:** `design/SKILL.md`, `design/references/research-synthesis.md`
