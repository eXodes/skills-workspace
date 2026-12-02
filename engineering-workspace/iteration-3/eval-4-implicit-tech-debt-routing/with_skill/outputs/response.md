I'm treating this as tech debt prioritization (code debt), so I used the tech-debt reference. The same framework answers "should we refactor it?" with numbers instead of gut feel.

## Short answer

Refactor it if the score below is high **and** the code is touched often. A 3-year-old if-else that nobody edits is ugly but cheap. One that gets edited every sprint is costing you real time.

## Step 1: Classify it

This is **code debt** (poor abstraction, branching that grew by accretion). Risk profile: bugs and slow development. If the branches also encode business rules scattered across the codebase, it may be edging toward architecture debt. Check for that.

## Step 2: Score it

Priority = (Impact + Risk) x (6 - Effort)

| Factor | Question to ask | How to get evidence |
|---|---|---|
| **Impact** (1-5) | How much does it slow the team? | `git log --follow -p <file>`: how many commits touched it in 6-12 months? How long did each change take? Do PRs touching it stall in review? |
| **Risk** (1-5) | What happens if we leave it? | Count bugs traced to it. Is it on a critical path (billing, auth)? Does anyone fear editing it? Does it have tests? |
| **Effort** (1-5) | How hard is the fix? | Number of branches, callers, hidden coupling, test coverage. Low coverage raises effort because you must add tests first. |

Worked example: Impact 4, Risk 3, Effort 2 gives (4+3) x 4 = **28**. Impact 2, Risk 2, Effort 4 gives 4 x 2 = **8**.

Max score is 50. Rough rule of thumb (my heuristic, calibrate to your backlog): above ~25 do it soon, 12-25 schedule it opportunistically, below ~12 leave it.

## Step 3: Compare against your other debt

The score only means something relative to the rest of your backlog. Put this item next to other debt (flaky tests, outdated dependencies, missing runbooks). If it ranks in your top few, do it. Otherwise it waits.

## Step 4: If it passes, do it in phases alongside feature work

1. **Pin behavior first.** Add characterization tests around the current branches. Do not refactor untested logic.
2. **Refactor in small steps.** Common targets: lookup table or map for value-to-value branches, polymorphism or strategy for behavior-per-case, guard clauses to flatten nesting. Pick the simplest that fits, not the fanciest.
3. **Ship incrementally.** Small PRs, each behavior-preserving. Do not block feature work for a big-bang rewrite.
4. **Boy-scout the rest.** Convert remaining branches as you touch them for feature work.

## Business justification (for the ticket)

- Cost today: N hours per change times M changes per quarter.
- Bugs attributed to this code in the last year.
- Onboarding friction (who can safely edit it?).
- Estimated effort versus payback period.

## Quick decision rule

- Touched often, bug-prone, or feared: **refactor**.
- Stable, rarely edited, tested: **leave it**, maybe add a comment.
- Touched often but you only add one case at a time: a cheap table-driven restructure may be enough, not a full redesign.

If you share the code (or its size, change frequency, and test coverage), I can score it and sketch the phased plan.

---
**Reference files read:** `references/tech-debt.md` (only; SKILL.md routed here).
