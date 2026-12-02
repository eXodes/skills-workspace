# Fixing hard-to-read body text

You have two problems, both common: **line length** and **line height**.

## 1. Line height: 1.2 is too tight for body text
- Body text: **1.5 to 1.6** (24px for 16px text).
- Headings can be tighter: 1.1 to 1.3.
- Rule of thumb: the longer the line, the more line height you need.

## 2. Line length: full width is far too long
- Aim for **45 to 75 characters per line** (about 65 ideal).
- Constrain the container: `max-width: 65ch` (or ~600 to 720px at 16px).
- Keep the page layout wide if you need to, but cap the text column.

```css
.prose {
  max-width: 65ch;
  font-size: 1rem;
  line-height: 1.6;
}
h1, h2, h3 { line-height: 1.25; }
```

## 3. Other quick wins
- **Paragraph spacing**: ~1em to 1.25em between paragraphs, not just a line break.
- **Contrast**: use dark gray (#1F2937 or similar) on white, not pure black or light gray.
- **Font size**: 16px is fine as the minimum. 17 to 18px helps for long reading.
- **Alignment**: left-align, avoid justified text on the web.
- **Weight**: 400 for body. Avoid thin weights.

## Why it works
Long lines make it hard for the eye to find the start of the next line. Tight leading makes lines blur together. Fixing both restores the reading rhythm.
