# Fixing hard-to-read body text

Two clear problems: line length and line height.

## 1. Line length (the biggest issue)

A full-width container gives lines of 150+ characters. Aim for **45 to 75 characters per line** (about 65 ideal).

```css
.prose { max-width: 65ch; }   /* or 60-70ch */
```

`ch` ties the width to the font, so it scales with font size.

## 2. Line height

1.2 is too tight for body text. Use:

- **Body (14-18px): 1.5 to 1.7**, start with `1.6`
- Headings: tighter, 1.1 to 1.3
- Rule: longer lines need more line height, shorter lines need less

```css
body { font-size: 16px; line-height: 1.6; }
h1, h2, h3 { line-height: 1.2; }
```

## 3. Optional polish

- **Paragraph spacing**: `margin-bottom: 1em` to `1.5em`
- **Color**: don't use pure black on white. Try `#1f2937` (dark gray) for softer contrast.
- **Font size**: 16px is a fine floor. Go to 18px for long-form reading.
- **Alignment**: left-align body text, avoid justify.
- **Font choice**: a quality sans or serif with a generous x-height.

## Result

```css
.article {
  max-width: 65ch;
  font-size: 1.125rem;
  line-height: 1.6;
  color: #1f2937;
}
```
