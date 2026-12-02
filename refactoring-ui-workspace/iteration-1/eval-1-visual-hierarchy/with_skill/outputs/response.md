## Flat hierarchy: everything competes at the same visual weight (significant)

**Where:** page title, stats row, table.

**Why it matters:** Hierarchy is relative importance. When title, stat values, labels and table cells share the same size, weight and color, the eye has no entry point and the page reads as noise.

You don't need new colors or a new layout. You need to decide what matters most and de-emphasize the rest.

### Fix, in priority order

**1. Use three tools together: size, weight, color.** Size alone makes primary content too big and secondary content too small.
- Primary (page title, stat values): dark color, heavy weight (600-700). Stat values can go large (30-36px).
- Secondary (stat labels, column headers, dates): grey, normal weight, same or slightly smaller size.
- Tertiary (footnotes, helper text): lighter grey.

**2. Make secondary text lighter, not tiny.** Low contrast costs less readability than small size. Keep stat labels around 14px in a mid grey instead of shrinking them to 10px.

**3. Drop labels where the value speaks for itself.** A big "$12,400" with a muted "Revenue" beneath it beats "Revenue: $12,400" at equal weight. Dates, emails and names in table rows rarely need a label. Where a label is unavoidable, make it the secondary element and the value the primary one.

**4. Emphasize by de-emphasizing.** If a stat still doesn't pop, tone down its surroundings. Lighten table borders (`rgba(0,0,0,0.08)` is often enough), remove bold from cells that don't need it, and mute decorative icons (40-60% opacity).

**5. Combine table columns with internal hierarchy.** Put name (bold, dark) and email (muted, smaller) in one cell instead of two same-weight columns. Right-align numeric columns.

**6. Rank buttons.** One solid primary action, secondary actions as outline, tertiary as plain links.

### Quick reference

| Element | Treatment |
|---|---|
| Page title / stat values | Large, 600-700 weight, dark |
| Stat labels, column headers | Normal weight, grey |
| Table body text | Normal weight, dark grey |
| Meta, footnotes | Light grey |

### Also check
- **Hierarchy vs document structure:** the title may be an `h1`, but visual emphasis should follow what users care about, which is likely the stats. Style by reading flow, not by heading level.

Start with the stats row: enlarge the numbers, mute the labels. That one change usually breaks the flatness.

---
Reference files read: `references/visual-hierarchy.md`
