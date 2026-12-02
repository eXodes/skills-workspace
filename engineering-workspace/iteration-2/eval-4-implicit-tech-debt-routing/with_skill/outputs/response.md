# Should we refactor the giant if-else?

**Reference files read:** `references/tech-debt.md` (only; routed as a tech debt / refactor-priority question).

Consulting the tech-debt guidance because this is a "is this worth fixing" question. The giant if-else is **code debt** (poor abstraction, slows development, bug risk). Score it, then decide.

## Step 1: Score it

Priority = (Impact + Risk) x (6 - Effort), each 1-5.

| Factor | Question to answer | Evidence to gather |
|---|---|---|
| **Impact** | How much does it slow the team? | Git history: how many commits/PRs touched this block in the last 6-12 months? Time to add a branch? Onboarding questions? |
| **Risk** | What happens if we leave it? | Bugs traced to it, incidents, branches nobody dares touch, missing tests, untested paths |
| **Effort** | How hard is the fix? | Branch count, shared mutable state between branches, test coverage today, number of callers |

Example: Impact 4, Risk 3, Effort 2 gives (4+3) x 4 = **28**. Max is 50.
Compare against your other debt items. If it's top 3, do it. If not, defer.

## Step 2: Quick decision signals

**Refactor now if:**
- It changes often (hot path in git log), not just old.
- Bugs keep coming from it (wrong branch order, missed case, fall-through).
- Every new feature needs edits here.
- You can get tests around current behavior first.

**Leave it if:**
- Stable, rarely touched. Ugly but static code costs nothing.
- No tests and behavior is unclear (risk of breaking it exceeds the benefit).
- A rewrite or deprecation of this area is already planned.

Age alone ("3 years") is not the case for refactoring. Churn plus defects is.

## Step 3: If yes, do it incrementally alongside feature work

1. **Characterize:** write tests pinning current behavior for each branch (inputs to outputs). No refactor without this.
2. **Map the branches:** group by what they switch on (type, status, config). Often it's one dimension.
3. **Pick the lightest fix:** early returns/guard clauses, then a lookup table/map for data-like branches, then polymorphism or strategy only if branches carry real behavior. Start at the cheapest rung.
4. **Move one branch at a time**, tests green after each step, small PRs.
5. **Attach to feature work:** next feature that touches the block pays the cost of extracting its branch. Avoids a big-bang rewrite.

## Step 4: Make the business case

Frame in team terms: "Adding a case takes N hours and caused M bugs last quarter; refactor takes ~X days and cuts that to Y." Use the numbers from Step 1.

## Next action

Run `git log --oneline -- <file>` and count touches and bug-fix commits over the last year. That one number usually settles Impact and Risk.

Share the file or snippet and I can score it and sketch the refactor.
