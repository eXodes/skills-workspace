# Should you refactor the giant if-else?

**Short answer:** refactor if the cost of leaving it is measurable and the change is safe to make. Don't refactor because it's ugly.

## 1. Measure the cost of leaving it

Pull real data from git and your tracker:

- **Churn:** `git log --oneline --follow -- path/to/file | wc -l` over the last 6-12 months. How often does it change?
- **Bug density:** how many bugs or incidents trace back to this block?
- **Time per change:** how long does a typical edit take versus a similar change elsewhere? Ask the people who touch it.
- **Onboarding:** do new people avoid it or get it wrong?

**Rule of thumb:** a branch that is ugly but never touched is cheap debt. Leave it. A branch that changes every sprint and causes bugs is expensive debt. Fix it.

## 2. Check whether you can do it safely

- **Tests:** is the current behavior covered? If not, write characterization tests first (feed inputs, record outputs). Without them, don't refactor.
- **Scope:** can you do it in small steps, or is it a big-bang rewrite? Prefer small steps.
- **Hidden behavior:** growing for 3 years means branch order, fallthroughs, and odd special cases that someone depends on. Treat every branch as intentional until proven otherwise.

## 3. Pick the smallest fix that works

Order from cheapest to most involved:

1. **Guard clauses / early returns.** Flatten nesting. Often enough on its own.
2. **Extract branches into named functions.** Makes the logic readable without changing structure.
3. **Lookup table or map.** If branches select on a value (type, status, key), a `Map` from key to handler replaces the chain. This is the usual answer and needs no class hierarchy.
4. **Polymorphism / strategy objects.** Only when each branch carries its own state or several behaviors per case. Skip if a map and functions do the job.
5. **Rules engine / config.** Almost never worth it.

## 4. Decision checklist

Refactor now if **yes** to most of these:

- [ ] It changes often (many commits per quarter).
- [ ] It causes bugs or slows reviews.
- [ ] You can cover it with tests first.
- [ ] You can ship it in small, reviewable steps.
- [ ] A cheap fix (map or extraction) fits.

Defer if:

- It rarely changes.
- No tests and no way to add them cheaply.
- You're mid-deadline with no slack.

Even when deferring, **write it down**: file a ticket with the evidence from step 1 so the cost stays visible.

## 5. How to roll it out

- Land tests first, in their own PR.
- Refactor in small PRs. Behavior unchanged, no feature work mixed in.
- Alternatively use the "boy scout" approach: improve it each time a feature touches it, instead of a dedicated project. Easier to get approved.
- Frame it for stakeholders in terms of cost: "this file causes N hours per sprint and X bugs", not "the code is messy".

## Next action

Run the churn and bug query from step 1 today. Ten minutes of data usually settles the debate.
