# Blog post card

File: `blog-card.html` (self-contained HTML and CSS, in this folder).

## Hierarchy
**Where:** title, excerpt, author, link
**Why it matters:** Readers decide in a second whether to click, so the title must win.
**Fix applied:**
- Title: 20px / 700 / near-black, line-height 1.3 and -0.01em tracking.
- Excerpt: 16px, line-height 1.6, grey-600. Lighter, not smaller.
- Author name: 14px/600. Date and read time: 14px grey-500. No "By:" or "Published:" labels, since the avatar and format make them obvious.
- "Read More" is the tertiary action: a blue-700 text link with an arrow, not a button. The whole card is the click target (`::after` stretched link), so the area is large while the visible control stays quiet.

## Images
- The featured area is `aspect-ratio: 16/9` with a blue gradient placeholder. For real photos, the included `img` rule uses `object-fit: cover`, so uploaded images of any size crop instead of stretching.
- The category tag sits on the image in a translucent white pill (90% opacity) with dark text, so contrast stays consistent regardless of the photo.
- Avatar is a 40px circle with initials fallback (never a broken image) and a 1px ring so a pale photo will not bleed into white.

## Spacing
24px body padding. Title to excerpt is 8px (they group). Excerpt to footer is at least 24px. `margin-top: auto` on the footer pins the author row to the bottom, so cards of different excerpt lengths line up in a grid. `max-width: 24rem` keeps the card from stretching.

## Depth
Resting state: a small two-part shadow, no border. Hover or keyboard focus: a larger shadow and a 2px lift, which signals the card is interactive. The arrow nudges 3px. Motion is disabled under `prefers-reduced-motion`.

## Accessibility
`<article>` with an `h2`. Focus on the link draws a visible 2px outline on the whole card. Link blue-700 on white is 6.4:1. Decorative arrow and avatar are `aria-hidden`.

## Skipped
Dark mode, tag variants, and a horizontal layout. Add the horizontal variant when you need a featured post at wide widths.

---
Reference files read: `references/depth-and-imagery.md`, `references/visual-hierarchy.md`, `references/typography.md`.
