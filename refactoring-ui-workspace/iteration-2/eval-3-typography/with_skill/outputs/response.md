## Two problems, both measurable

Your 16px size is fine. The issues are line length and line height, and they compound each other.

## 1. Line length: unconstrained, significant

**Where:** body text container (full width)

**Why it matters:** On a wide screen, a full-width paragraph can run 150+ characters per line. The eye loses its place when it returns to the start of the next line.

**Fix:** Cap the line at 45-75 characters (about 20-35em).

```css
.prose p { max-width: 65ch; }
```

For wide layouts, put the extra width to use with a second column or a sidebar. Do not stretch one column.

## 2. Line height: too tight, significant

**Where:** body text, `line-height: 1.2`

**Why it matters:** 1.2 is a headline value. Line height should be proportional to line length and size. Wide lines need more, large text needs less. Dense 1.2 spacing at long widths makes the eye struggle to find the next line.

| Situation | Line height |
|---|---|
| Short lines, small text | 1.3-1.4 |
| Body text, normal widths | 1.5-1.6 |
| Wide lines, long-form reading | 1.7-1.8 |
| Large display and headlines | 1.0-1.2 |

**Fix:** Use `line-height: 1.5` to `1.6` for 16px body text at 65ch. If you cannot narrow the container yet, go up to 1.7 to compensate. Narrowing the line is the better fix, though.

```css
.prose { font-size: 1rem; line-height: 1.6; }
.prose p { max-width: 65ch; }
```

## Related check: headlines

If your headings share a global `line-height: 1.6` after this change, they will look loose. Give large headings their own tight value (1.1-1.2).

## Next actions

1. Add `max-width: 65ch` to the body text container.
2. Set body `line-height` to 1.6.
3. Check headings for 1.1-1.2.

---
Reference files read: `references/typography.md`
