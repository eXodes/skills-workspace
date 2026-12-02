## Diagnosis

Two linked problems, both from the typography chapter:

1. **Line length is too long.** A full-width container at 16px easily hits 120+ characters per line. The eye loses its place returning to the next line. Target is **45-75 characters**.
2. **Line height is too tight.** 1.2 is a *headline* value. Body text needs more.

They compound: long lines need *more* line-height, and you have *less*.

## Fixes

### 1. Cap the line length
```css
p { max-width: 65ch; }
```
Roughly 20-35em works too. Don't make the column narrower than ~45 characters, or the text feels choppy. If the page is wide, leave the extra space empty, or use a second column for related content, rather than stretching the paragraph.

### 2. Raise the line height
Line-height is proportional to line length and font size:

| Situation | Line height |
|---|---|
| Short lines, small text | 1.3-1.4 |
| Normal body column | 1.5-1.6 |
| Wide, long-form lines | 1.7-1.8 |
| Large headings | 1.0-1.2 |

For your 16px text in a ~65ch column, use `line-height: 1.6` (about 26px). If you decide to keep a wider measure, go to 1.7-1.8.

```css
.prose p { max-width: 65ch; line-height: 1.6; }
h1, h2, h3 { line-height: 1.2; }  /* 1.2 is right for headings */
```

## Related things worth checking
- **Text color:** if body text is pure black on white, soften slightly to a dark grey (e.g. `#1f2937`) and keep secondary text mid-grey. Check contrast stays at 4.5:1 or better.
- **Alignment:** keep long text left-aligned, never justified or centered.
- **Sizes:** if you adjust sizes, use a scale (14, 16, 18, 20, 24...) rather than one-pixel nudges.

Two CSS lines fix most of this.

---
Reference files read: `references/typography.md`
