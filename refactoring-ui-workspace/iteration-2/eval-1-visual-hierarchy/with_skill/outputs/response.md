## Flat Hierarchy: Everything at the Same Visual Weight, significant

**Where:** page title, stats row, table (all of it)

**Why it matters:** Hierarchy is relative importance. When title, stats, and table cells share one size, weight, and color, nothing leads the eye, so the page reads as noise.

You have probably leaned on font size alone, or on nothing. Hierarchy has three tools (size, weight, color). Use them together.

### Fix 1: Make the stats the primary content

- **Value:** large, bold (24-32px, weight 600-700), darkest text color (e.g. `#111827`).
- **Label** ("Total revenue"): small, normal weight, grey (`#6B7280`). Put it below or above the value. The number is the content, so the label is secondary.
- Do not use "Label: value" on one line at one weight. That is the pattern that makes everything equal.

### Fix 2: Tone down the title

The page title does not need to be the loudest thing. Keep it clear (20-24px, weight 600), but let the stat numbers carry the visual weight. If the title still competes, lighten it or shrink it. This is emphasize by de-emphasizing: you only need primary content to beat the content around it.

### Fix 3: De-emphasize the table with color, not tiny text

- Primary column (name, ID): dark, weight 500-600.
- Other columns (dates, metadata): normal weight, grey.
- Headers: small, grey, optionally uppercase with letter-spacing, so they recede.
- Soften row dividers (`#F3F4F6`) or drop borders in favor of spacing. Dividers and borders often need to be subtler than your first instinct.
- Do not shrink secondary text to 11px. Lighten it instead. Contrast costs less readability than size does.

### Fix 4: Check actions and icons

- If there are buttons, give one primary action a solid fill. Make the secondary one an outline and the tertiary one a plain link.
- Stat-card icons weigh more than text. Drop them to 40-60% opacity or a muted tint.

### Resulting levels

| Level | Elements | Treatment |
|---|---|---|
| Primary | Stat values | Large, bold, dark |
| Secondary | Title, primary table column | Medium size, 600 weight, dark |
| Tertiary | Stat labels, table metadata, headers | Small or normal, grey |

Start with Fix 1. It usually gives the biggest change for the least work. If you share the markup or CSS, I can give exact values for your components.

---
Reference files read: `references/visual-hierarchy.md`
