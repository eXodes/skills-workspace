Two separate problems: line length is too long, and line height is too tight. Both are quick fixes.

## 1. Line length: cap the measure

A full-width container lets lines run 150+ characters. The eye loses its place when jumping back to the next line. Aim for **45-75 characters per line** (about 65 is ideal).

```css
.prose { max-width: 65ch; }
```

`ch` ties the width to the font, so it scales with font size. At 16px that's roughly 600-700px. Keep the container full-width if you want, but constrain the text column inside it.

## 2. Line height: open it up

1.2 is for headings. Body text needs **1.5-1.75**. Start at 1.6.

```css
body { font-size: 1rem; line-height: 1.6; }
```

Rule of thumb: line height and line length are linked. Longer lines need taller line height. Shorter lines (narrow columns) can go a bit tighter. Headings go the opposite way: large headings need tighter line height (1.1-1.3).

## 3. Extras that help

- **Color:** avoid pure black on pure white. Use #1f2937 or similar on white. Secondary text around #4b5563 still needs 4.5:1 contrast.
- **Paragraph spacing:** about 1em between paragraphs (or 0.75-1.25em).
- **Alignment:** left-align body text. Don't justify without hyphenation.
- **Size:** 16px is a good minimum. 17-18px helps long-form reading.
- **Font choice:** make sure it has a decent x-height and open letterforms.

## Final CSS

```css
.prose {
  max-width: 65ch;
  font-size: 1rem;
  line-height: 1.6;
  color: #1f2937;
}
.prose p + p { margin-top: 1em; }
.prose h2 { line-height: 1.25; margin-top: 2em; }
```
