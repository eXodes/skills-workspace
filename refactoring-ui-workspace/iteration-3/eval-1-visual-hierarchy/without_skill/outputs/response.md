Your page has no visual hierarchy. When every element uses similar size, weight, and color, the eye has nowhere to land. Fix it by deliberately making a few things loud and everything else quiet.

## Diagnose

- Same font size and weight across title, stats, and table.
- Everything in the same dark text color.
- Uniform spacing, so nothing groups or separates.
- Every element has the same container treatment (borders, backgrounds).

## Fixes (in order of impact)

**1. Pick the one thing that matters per area**
- Page title: large and bold (28-32px, 600-700 weight).
- Stats: the number is the hero (28-36px, bold). The label is small and muted (12-14px, gray).
- Table: it is reference material. Keep it calm.

**2. Use three levers, not just size**
- Size: big numbers, small labels.
- Weight: 600-700 for emphasis, 400 for body. Avoid weights under 400.
- Color: dark gray (#111-#1f2937) for primary, mid gray (#6b7280) for secondary, light gray (#9ca3af) for tertiary. De-emphasizing the secondary stuff makes the primary pop without making it bigger.

**3. Style the table to recede**
- Remove most borders. Use light row dividers only.
- Header row: small, uppercase or muted, medium weight.
- Body cells: regular weight. Bold only the key column (name, ID).
- Right-align numbers. Avoid zebra stripes plus borders plus background all at once.

**4. Add depth sparingly**
- Put stats in cards with a subtle shadow or a light background. Leave the table flat, or give it a single outer border.
- A tinted page background (#f9fafb) with white cards separates sections.

**5. Use spacing to group**
- More space between sections (32-48px) than within them (8-16px).
- Give the title extra breathing room.

**6. One accent color, used rarely**
- Use brand color for the primary action and maybe one stat delta (green/red for up/down). If everything is colored, nothing is.

## Quick test

Squint at the page or blur it. You should still see: (1) the title, (2) the stat numbers, (3) the table as a quieter block. If you can't, push the contrast further.

## Rough CSS

```css
h1 { font-size: 2rem; font-weight: 700; color: #111827; }
.stat-value { font-size: 2rem; font-weight: 700; color: #111827; }
.stat-label { font-size: .8125rem; font-weight: 500; color: #6b7280; }
th { font-size: .75rem; text-transform: uppercase; letter-spacing: .05em; color: #6b7280; }
td { font-size: .875rem; color: #374151; border-bottom: 1px solid #f3f4f6; }
```
