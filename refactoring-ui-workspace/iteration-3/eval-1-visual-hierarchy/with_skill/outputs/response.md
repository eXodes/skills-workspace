## What's going on

**The hierarchy is flat.** Title, stats, and table all sit at the same visual weight, so nothing leads the eye. That is the usual cause of "boring": the problem is rarely missing decoration, it is missing *contrast between levels*.

You have three tools. Most flat UIs use only one (size) or none:

1. **Font size** (use it, but don't lean on it)
2. **Font weight** (400-500 for normal text, 600-700 for emphasis)
3. **Color** (2-3 levels of grey: dark, mid, light)

## Fixes, in order of impact

### Stats: make the number the hero, de-emphasize the label (significant)
**Where:** stat tiles.
**Why it matters:** the number is the content; the label only identifies it. If both look alike, the user has to read both.
**Fix:**
- Value: large (30-36px), weight 600-700, darkest text color.
- Label: small (12-14px), weight 400-500, mid grey (e.g. `#6b7280`). Don't shrink it below ~12px; lighten the color instead.
- Drop labels that add nothing. A "$12,450" with a delta chip next to it often needs no "Revenue:" prefix if the tile title already says it.
- Align a big number and its small unit or delta on the **baseline**, not the center.

### Title: separate visual hierarchy from document hierarchy (moderate)
**Where:** page title.
**Why it matters:** it's an `h1` for structure, but visually it competes with the stats, which are what users came for.
**Fix:** keep it an `h1`, but style it modestly (24px, weight 600). Let the stats be the loudest element on the page. Put a muted subtitle (14px, grey) under it for context like date range.

### Table: emphasize by de-emphasizing (moderate)
**Where:** table body.
**Why it matters:** a table where every cell is the same dark, same weight reads as a wall of text.
**Fix:**
- One primary column per row (name or ID): weight 500-600, dark.
- Everything else: regular weight, mid grey.
- Header row: small (12px), uppercase with `letter-spacing: 0.05em`, light grey, or at least lighter than the body.
- Right-align numeric columns.
- Swap heavy cell borders for light row dividers (`rgba(0,0,0,0.06)`) or spacing.

### The three-level text system
| Level | Use | Style |
|---|---|---|
| Primary | stat values, row names, title | dark (`#111827`), 600 |
| Secondary | labels, subtitles, table cells | mid grey (`#6b7280`), 400 |
| Tertiary | footnotes, timestamps, header labels | light grey (`#9ca3af`), 400 |

Light grey on white can fail contrast. Check tertiary text against 4.5:1 for anything users need to read.

## Related issues worth a quick look
- **Spacing:** flat pages are usually also tightly packed. Put ~32-48px between the title, stats row, and table so each reads as its own group, with less space inside each group.
- **Actions:** if the page has several buttons, make one solid (primary), the rest outline or plain links.

## Quick test
Squint at the page, or blur it. You should see three clear levels: stat numbers first, then title and table primary column, then everything else. If you still see one even grey, push the contrast further.

---
Reference files read: `references/visual-hierarchy.md`
