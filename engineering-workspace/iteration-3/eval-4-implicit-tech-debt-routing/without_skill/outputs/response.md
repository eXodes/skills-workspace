# Should we refactor the giant if-else?

Short answer: refactor if the cost of leaving it exceeds the cost of changing it. Measure both. Don't decide on "it feels ugly."

## 1. Is it actually slowing you down? (Cost of leaving it)

Check the evidence:

- **Churn:** `git log --follow -p -- path/to/file` or `git log --format=%h --since=1.year -- file | wc -l`. How often does this code change? A hot spot (changed monthly or more) matters. A stable one (untouched for a year) can stay ugly.
- **Bug density:** how many bugs in the last 6-12 months trace back to this block? Missed branches, wrong ordering, fall-through.
- **Change time:** how long does adding one new case take, and how many places must change? If it's "touch the if-else plus 3 other files", that's a design smell, not only a style issue.
- **Onboarding/fear:** do people avoid touching it, or need a walkthrough? Review comments like "I'm not sure this is safe" count.
- **Test coverage:** can you change a branch and know you broke nothing?

Rule of thumb: **high churn + high bug rate = refactor. Low churn = leave it.**

## 2. What does it cost to change? (Cost of fixing)

- **Size and blast radius:** how many callers, how many branches, how much shared mutable state?
- **Tests:** do you have characterization tests? If not, writing them is step one and part of the cost.
- **Team context:** does anyone understand the current behavior? Is the original intent documented?
- **Opportunity cost:** what feature work gets delayed?

## 3. Decision matrix

| Churn | Pain (bugs/slow changes) | Decision |
|---|---|---|
| High | High | Refactor now, scheduled and scoped |
| High | Low | Small cleanups as you touch it |
| Low | High | Fix the bugs, add tests, defer the refactor |
| Low | Low | Leave it alone |

## 4. If you refactor, do it safely

1. **Pin behavior first.** Write characterization tests that capture current outputs for each branch, including odd ones. Use real production inputs if you can.
2. **Look at what the branches key on.** The right shape depends on it:
   - Branching on a **type or kind** → polymorphism or a strategy per case.
   - Branching on a **value → result** → a lookup table / map / dispatch object.
   - Branching on **ordered conditions** (first match wins) → an ordered list of `{predicate, handler}` rules.
   - A **state machine** in disguise → explicit states and transitions.
   - Branching on **flags** that combine → split the function; the flags are probably several responsibilities.
3. **Small, incremental steps.** Extract branches into named functions first (no behavior change), then restructure. Keep each commit green.
4. **Don't rewrite in one go.** Strangler-style: route one case at a time to the new path, delete the old branch when covered.
5. **Time-box it.** Pick a limit (say 2-3 days). If you blow past it, stop and reassess.

## 5. Pitfalls

- **Replacing an if-else with a more abstract mess.** Ten lines of lookup table beat a class hierarchy. A long, flat, readable if-else is sometimes fine. Length alone isn't the problem. Nesting, shared state, and duplicated conditions are.
- **Refactoring with no tests.** That's how regressions ship.
- **Big-bang rewrites.** They stall and rot.
- **Gold-plating.** Fix the shape that causes pain, not everything nearby.

## 6. Making the case to your team or PM

Bring numbers: "This file changed N times last year, M of the K bugs came from it, and adding a case takes about X days. A 3-day refactor cuts that to about Y." Frame it as feature velocity, not code beauty.

If you can't get dedicated time, use the **boy scout approach**: each time someone touches it for a feature, they extract one branch and add one test. Over a few sprints the problem shrinks without a big project.

## Quick checklist

- [ ] Churn measured (git log)
- [ ] Bugs linked to this code counted
- [ ] Cost of adding a new case estimated
- [ ] Characterization tests exist or are planned
- [ ] Target shape chosen based on what the branches key on
- [ ] Time-box and rollback plan set

If you share the code (or just the shape of the conditions), I can suggest which target structure fits and how to slice the first step.
