The cause is almost always the same: spacing is uniform, so nothing signals what belongs together. Fix it with proximity: related things close, unrelated things far.

## Rule

**Space within a group < space between groups.** If everything is 16px apart, the eye can't tell grouping.

## Form fields: label belongs to its input

Problem: label sits equidistant between the input above and the input below.

Fix:
- Label to its own input: **4-8px**.
- Between one field group and the next: **20-24px** (at least 2-3x the label gap).
- Keep the label directly above the input (or left-aligned with a consistent width), never floating.

```css
.field { display: flex; flex-direction: column; gap: 6px; }
.field + .field { margin-top: 20px; }
label { font-size: .875rem; font-weight: 500; color: #374151; }
```

Helper text and errors go below the input with a small gap (4px) so they stay attached to it.

## Page sections

- Space between sections: **48-64px** (or more).
- Space between a section heading and its content: **16-24px**.
- Space inside cards or panels: **16-24px padding**.
- Use a consistent scale, not arbitrary values: 4, 8, 12, 16, 24, 32, 48, 64, 96.

Spacing hierarchy example:
1. Label to input: 6px
2. Field to field: 20px
3. Group to group (e.g., "Billing" to "Shipping"): 32-40px
4. Section to section: 64px

## Other tools

- **Dividers or background tints** for sections, but spacing first. Don't use borders to fix poor spacing.
- **Fieldsets** with a legend for related groups (semantic and good for accessibility).
- **Err on the side of more whitespace.** Cramped layouts read as jumbled much more than loose ones.

## Quick check

Squint at the form. You should see clear clumps: each label+input pair as a unit, groups of units, then sections. If the gaps look identical, change them.
