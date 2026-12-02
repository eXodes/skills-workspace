# Button hierarchy refactor

Saved to `component.html` in this folder.

## Every action has the same weight: significant
**Where:** both action rows
**Why it matters:** Five ghost buttons with 1px borders and 14px/400 text give the eye no clue which action is the main one.
**Fix:** One shared `.btn` base, and a three-level hierarchy built from visual weight:
- **Primary:** solid blue (`hsl(221, 83%, 48%)`), white text, 600 weight, a small shadow, and a darker hover shade. Used for "Save Changes" and "Add Profile Info". White on this blue passes AA.
- **Secondary:** white background, 1px grey border, dark grey text. Used for "Cancel".
- **Tertiary:** no border or fill, muted text, underline on hover. Used for "Skip for now".

## Destructive is not the same as prominent: significant
**Where:** "Delete Account"
**Why it matters:** The red outline made delete as loud as the main action. In this card Save is the primary action and delete is a rare one, so a bright red button invites a costly mis-click.
**Fix:** Delete stays red (dark red `hsl(0, 70%, 38%)` text, soft red border, so it is still clearly dangerous), but it is an outline, not a solid fill. It is pushed to the far right with `margin-left: auto`, away from Save and Cancel. If it were the primary button of a confirmation dialog, I would make it solid red. That is not the case here. I also moved it last in the DOM so the keyboard order starts with the safe action.

## Redundant and broken class structure: minor
**Where:** `.btn-primary` (was an outline), `.onboarding .btn-cta`, `.btn-skip`
**Why it matters:** The old `.btn-primary` was visually identical to `.btn`, so the name carried no meaning. The onboarding buttons also had a stray `onboarding` class, and the blue `#0000FF` didn't fit with anything else.
**Fix:** `.btn` plus a modifier (`-primary`, `-secondary`, `-tertiary`, `-danger`) on both cards. Colors are HSL with cool greys that share a hue with the blue. Both cards share one `.card` style (white, radius, soft two-part shadow, 24px padding). Body copy is solid grey `hsl(220, 9%, 46%)` instead of `opacity: 0.6` black, and headings are 18px/600 instead of 16px/400.

## Reference files read
`references/visual-hierarchy.md`, `references/color.md`
