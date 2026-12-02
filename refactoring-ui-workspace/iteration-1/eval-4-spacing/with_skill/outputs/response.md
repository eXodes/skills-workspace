## Ambiguous spacing: nothing signals what belongs together (significant)

**Where:** form label/input pairs and page sections.

**Why it matters:** When the gap between a label and its input equals the gap between form groups, grouping is unclear. The rule is proximity: elements should be closer to what they belong to than to what they don't.

### Fix 1: Tight within groups, looser between groups
| Relationship | Spacing |
|---|---|
| Label to its input | 4-8px |
| Between form groups | 16-24px |
| Between sections | 48-96px |
| Card/component internal padding | 16-32px |

```css
label { display: block; margin-bottom: 6px; }
.field { margin-bottom: 20px; }
.section { margin-bottom: 64px; }
```
Label-to-input must always be clearly smaller than the group-to-group gap.

### Fix 2: Start with too much white space
Jumbled pages are usually cramped ones. Add more than feels necessary, then trim. Removing space is easier than adding it later. Sections that feel jumbled need a large, obvious gap (48-96px) so they separate without borders or dividers.

### Fix 3: Use a spacing scale
Pick values from a fixed scale (4, 8, 12, 16, 24, 32, 48, 64, 96) and use nothing else. Each step should be visibly different from the next. If two values look similar, one is wrong, which removes the "12 or 13px?" debate.

### Also check
- **Max-width:** don't stretch form fields across the full screen. Use `max-width: 480px; width: 100%` on forms.
- Use fewer borders: more spacing often separates groups better than lines.

---
Reference files read: `references/layout-spacing.md`
