# Blog post card

Deliverable: `blog-card.html` (single self-contained file, same folder).

## Design decisions

- **Hierarchy.** Title is the primary element (20px / 700, dark, tight line-height 1.3). The excerpt is secondary (16px, grey-600, line-height 1.6, clamped to 3 lines). Author name is 14px / 600; date and read time are tertiary (12px, grey-500). Secondary text is made lighter, not smaller.
- **Featured image area.** A 16:9 box with `aspect-ratio` and `object-fit: cover`, so any uploaded image is cropped instead of stretched. A soft gradient with translucent circles is the fallback; the `<img>` slot is already styled. A category tag on the image uses a translucent white pill (92% opacity) for reliable contrast over any photo.
- **Avatar placeholder.** A 40px circle with initials (blue-100 / blue-700), plus a 1px subtle ring so it holds its edge on any background. No broken-image icon is possible.
- **Read More as a link, not a button.** A tertiary action: 14px / 600, blue-600, with an arrow icon that nudges on hover. It sits on the same row as the author, with `justify-content: space-between` and `align-items: center`.
- **Spacing.** 24px card padding, 8px title to excerpt (related), 24px excerpt to footer (separate group), 12px avatar to name. Scale values only.
- **Depth, not borders.** A small shadow at rest, a large two-part shadow plus a 2px lift on hover. The footer has no divider.
- **Layout.** `max-width: 380px; width: 100%`. The body is a flex column, so cards in a grid keep their footers aligned.
- **Type scale:** 12 / 14 / 16 / 20px. All-caps tag has `letter-spacing: 0.05em`.

## Reference files read

- `references/depth-and-imagery.md`
- `references/typography.md`
- `references/layout-spacing.md`
- `references/visual-hierarchy.md`
- `references/color.md`
