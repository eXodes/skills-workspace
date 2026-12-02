## Two problems: line length too long, line height too tight

**Why it matters:** A full-width container produces lines far above the readable range, so the eye loses its place returning to the next line. A 1.2 line height gives it almost no gap to find that line.

### Fix 1: Constrain line length (primary issue)
Target **45-75 characters per line** (about 20-35em).

```css
p { max-width: 65ch; }
```

For wider layouts, use multiple columns or a sidebar rather than one wide text column.

### Fix 2: Raise line-height
Line-height is proportional: wider lines need more, large text needs less.

| Situation | Line height |
|---|---|
| Short lines / small text | 1.3-1.4 |
| Normal body column | 1.5-1.6 |
| Wide lines | 1.7-1.8 |
| Headlines | 1.0-1.2 |

At 16px in a ~65ch column, use **1.5-1.6** (24-26px). If you can't narrow the container yet, you'd need 1.7+, but narrowing is the better fix.

### Check also
- 16px is a fine body size. Keep sizes on a type scale (12, 14, 16, 18, 20, 24, 30...) rather than inventing values.
- Headings should go the other way: tight line-height (1.1-1.2), since 1.5 looks loose on large text.

```css
p  { font-size: 16px; line-height: 1.6; max-width: 65ch; }
h2 { line-height: 1.2; }
```

---
Reference files read: `references/typography.md`
