## Ambiguous Spacing, significant

**Where:** form label/input pairs, and page sections

**Why it matters:** Spacing is how people read grouping. If the gap between a label and its input matches the gap between two fields, the eye cannot tell which label belongs to which input. Section jumble has the same cause: the gap inside a section is about the same as the gap between sections.

**The rule:** Elements should sit closer to what they belong to than to what they do not.

## Fix 1: Forms

| Gap | Value |
|---|---|
| Label to its input | 4-8px |
| Between form groups (label + input pairs) | 16-24px |

```css
.field label { display: block; margin-bottom: 6px; }
.field + .field { margin-top: 20px; }
```

The between-groups gap should be at least 2x the label gap. If two values look similar, they are wrong. Pick one further up or down the scale.

## Fix 2: Page sections

| Gap | Value |
|---|---|
| Between page sections | 48-96px |
| Section heading to its first content | 12-16px |
| Card or component internal padding | 16-32px |

Space between unrelated sections should be much larger than space inside a section. Start with too much white space, then trim until it looks right. Removing space is easier than adding it.

## Fix 3: Use a spacing scale

Do not pick values freely. Choose from a fixed scale, such as:

`4, 8, 12, 16, 24, 32, 48, 64, 96, 128`

Each step is visibly different from the next. That ends the "12px or 13px?" argument and keeps spacing consistent.

## Related check: content width

If the form stretches across a wide container, give it a `max-width` (about 400-500px) instead of a fluid fraction. A very wide input row also makes label-to-input association harder.

```css
.form { max-width: 480px; width: 100%; }
```

## Next actions

1. Set label-to-input to 6px and field-to-field to 20px.
2. Set section gaps to 64px or more, with heading-to-content at 16px.
3. Replace any off-scale values with the nearest scale step.

---
Reference files read: `references/layout-spacing.md`
