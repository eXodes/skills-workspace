## Diagnosis

**Ambiguous spacing.** When the gap between a label and its input matches the gap between form groups, nothing signals what belongs together. The rule: **elements should be closer to what they belong to than to what they don't** (proximity).

The "jumbled sections" are the same issue at page scale: spacing is uniform instead of graded.

## Fix 1: Label to input (tight), group to group (looser)

| Relationship | Space |
|---|---|
| Label to its input | 4-8px |
| Between form groups | 16-24px |
| Between sections | 48-96px |

```css
.field { display: flex; flex-direction: column; gap: 6px; }   /* label + input */
.field + .field { margin-top: 20px; }                          /* group to group */
```

Make sure the space *above* a label is clearly larger than the space *below* it. That alone usually solves "which label goes with which input."

## Fix 2: Use a spacing scale
Pick values from a fixed scale and nothing else:

`4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96`

If two values look nearly the same, they're wrong; jump to one further away. This ends the "12px or 13px?" debate.

## Fix 3: Page sections
- Start with **too much** white space and trim until it looks right; it's easier to remove than to add.
- Card/section internal padding: 16-32px.
- Between page sections: 48-96px, noticeably more than the gaps inside them.
- Group with spacing before you reach for borders or dividers.

## Related issues
- **Width:** don't stretch a form to fill the screen. Use `max-width: 480px; width: 100%;` and let the rest be empty.
- **Hierarchy:** make labels slightly lighter or smaller than input text so inputs stand out.

---
Reference files read: `references/layout-spacing.md`
