## Research Synthesis: Project Management App, Discovery Interviews
**Method:** Interviews | **Participants:** 6
**Date:** Last week | **Researcher:** You

### Executive Summary
Users struggle to answer one question: "what should I do now, and what is stopping me?" Four of six invented a workaround (labels, tags, filters, browser history) to fill the gap. The Gantt view is the most-praised feature, yet it is out of reach for two of six: one because it is slow, one because it is paywalled. Notifications are so noisy that one user disabled them and now misses deadlines. With n=6, treat prevalence as directional, not statistical.

### Key Themes

#### Theme 1: No clear answer to "what's next" and "what's blocking me"
**Prevalence:** 2 of 6 (P1, P6); P3 is adjacent
**Summary:** Prioritization and blocker visibility are missing. Users build their own systems.
**Supporting Evidence:**
- "I spend so much time figuring out what to work on next. The backlog is a mess." (P1)
- "I just want to know what's blocking me." (P6)
**Observed behavior:** P1 uses personal labels. P6 creates a manual "blocked" tag.
**Implication:** Native dependency/blocked status and a "my next work" view are likely table stakes. Users already hack them in with tags.

#### Theme 2: Gantt is loved but inaccessible
**Prevalence:** 2 of 6 (P2, P5)
**Summary:** The same feature is valued by both, and blocked by two different barriers (performance, plan gating).
**Supporting Evidence:**
- "I love the Gantt view but it's slow to load on big projects." (P2)
- "The Gantt is great but my whole team is on a free plan so we can't use it." (P5)
**Observed behavior:** P2 filters to 2-week windows to make it usable.
**Implication:** Gantt is a retention and upgrade driver. Performance at scale is a defect. The paywall is a business decision to evaluate, not necessarily a bug. Note P5's pain is team-wide, which hints at a team-level upgrade trigger.

#### Theme 3: Past work is hard to retrieve
**Prevalence:** 1 of 6 (P3)
**Summary:** Search fails for older items.
**Supporting Evidence:**
- "I can never find stuff I worked on last month. Search is pretty useless." (P3)
**Observed behavior:** Uses browser history to find old tasks (leaving the product to find product content).
**Implication:** Single mention but a strong signal (external workaround). Validate frequency before investing.

#### Theme 4: Notification overload leads to missed deadlines
**Prevalence:** 1 of 6 (P4)
**Summary:** Too much noise caused the user to disable most notifications, which removed the useful ones too.
**Supporting Evidence:**
- "Notifications are overwhelming, I turned most of them off." (P4)
**Observed behavior:** Misses important deadlines as a result.
**Implication:** Coarse controls force an all-or-nothing choice. Deadline alerts need to survive filtering.

#### Cross-cutting: workarounds as unmet-need signals
4 of 6 built a workaround (P1, P2, P3, P6). P4's behavior (muting) is a coping mechanism with a cost. Only P5 has no workaround, because the barrier is access.

### Insights -> Opportunities

| Insight | Opportunity | Impact | Effort |
|---|---|---|---|
| Users hand-build "blocked" tags and labels (P1, P6) | First-class blocked status / dependencies, plus a "what's next" prioritized view | High | Med |
| Gantt is slow on big projects (P2) | Performance work: virtualization, default time-window filter | High | Med-High |
| Gantt is gated on free plans (P5) | Test a limited free Gantt (read-only or capped projects) as an upgrade funnel | Med | Low-Med |
| Search misses older work (P3) | Improve search indexing/recency, add "recently worked on" | Med | Med |
| Blanket notification muting hides deadlines (P4) | Granular controls; always-on deadline alerts; digest option | Med | Low-Med |

### User Segments Identified
Six participants is too few for reliable segments. Tentative groupings only:

| Segment | Characteristics | Needs | Size |
|---|---|---|---|
| Overloaded individual contributors (P1, P3, P6) | Self-organize with labels/tags/history | Prioritization, blockers, retrieval | ~50% of sample |
| Planning-heavy / Gantt users (P2, P5) | Value timeline view; constrained by perf or plan | Fast, accessible timeline | ~33% of sample |
| Notification-fatigued (P4) | Opted out of alerts | Signal over noise | ~17% of sample |

### Recommendations
1. **Ship native blocked/dependency status and a "what's next" view** (Theme 1). Users already fake it with tags, so adoption risk is low and the pain is the core job-to-be-done.
2. **Fix Gantt performance on large projects** (Theme 2, P2). The feature is already loved. Removing the slowness protects its value and is a clear defect.
3. **Evaluate a free-tier Gantt** (Theme 2, P5). Run as an experiment, since the paywall may be intentional revenue.
4. **Make notifications granular, with protected deadline alerts** (Theme 4). Cheap, and it prevents real harm (missed deadlines).
5. **Investigate search quality** (Theme 3). Lower priority until validated beyond one participant.

### Questions for Further Research
- How many users have the same "what's next" problem? Check usage data for label/tag creation named "blocked", "next", etc.
- How large are the projects where Gantt slows down, and how common are they?
- Which notifications do users actually want to keep?
- What do search queries and failures look like for older items?
- Would P5's team pay for Gantt, or is a limited free version enough?

### Methodology Notes
- n=6, from one round. Themes 3 and 4 rest on a single participant each. Do not treat them as established.
- Notes are summarized, not transcripts, so quotes may be paraphrased. Recruitment criteria and plan mix are unknown (P5 is free-plan; others unknown), which may bias findings on paywalls.
- Observations (workarounds used) are separated from interpretations (implications) above. Validate interpretations with usage data before committing roadmap.

---
*Reference files read: `SKILL.md`, `references/research-synthesis.md`.*
