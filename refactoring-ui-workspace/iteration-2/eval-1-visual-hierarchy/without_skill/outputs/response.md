# Why your UI feels flat

Almost certainly **hierarchy**: every element has similar size, weight, and color, so the eye has nowhere to land. Fix by deliberately ranking elements and exaggerating the differences.

## 1. Pick what matters, then rank
- **Primary**: the key number(s) or the main action.
- **Secondary**: page title, labels, table headers.
- **Tertiary**: metadata, units, helper text.

## 2. Stats section
- Make the **value big and bold** (e.g. 32 to 36px, semibold). Make the **label small and muted** (12 to 14px, gray). Today they probably share a size.
- Put labels *above* or below values at much lower emphasis. Do not give both equal weight.
- Add delta indicators (+12%) in color (green or red), small.

## 3. Page title
- Do not let it compete with the stats. Either moderate (24px, semibold, dark) or large but with no extra decoration. Give it breathing room below.

## 4. Table
- Header row: smaller, uppercase or muted, lighter weight. Body: normal weight, dark text.
- Emphasize the one column that identifies the row (name) with a heavier weight or darker color. De-emphasize secondary columns (dates, IDs) with lighter gray.
- Remove heavy borders. Use light row dividers or subtle zebra striping.
- Right-align numbers.

## 5. Levers to use (in order)
1. **Size** (largest effect)
2. **Font weight** (use 2 weights, e.g. 400 and 600, avoid in-between)
3. **Color / contrast** (dark gray for primary, mid gray for secondary, light gray for tertiary)
4. **Spacing** (more whitespace around important things)
5. **Background / surface** (put stats in cards on a subtle gray page background)

## 6. Quick test
Squint at the page or blur the screenshot. You should see a clear 1, 2, 3 reading order. If everything blurs into the same gray, increase contrast between levels.

## Starter values
| Role | Size | Weight | Color |
|---|---|---|---|
| Stat value | 32px | 600 | #111827 |
| Stat label | 13px | 400 | #6B7280 |
| Page title | 24px | 600 | #111827 |
| Table header | 12px | 500 | #6B7280 |
| Table cell | 14px | 400 | #374151 |
| Secondary cell | 14px | 400 | #9CA3AF |
