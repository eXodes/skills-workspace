# Blog post card

Deliverable: `blog-card.html` (single file, embedded CSS).

## Design decisions

- **Hierarchy.** The title is the primary element: 20px/700 in near-black. The excerpt is 16px in secondary grey (about 5.6:1 on white), so it is de-emphasized with color and not shrunk. The author name is 14px/600 over a 12px grey date line. There are no "By:" or "Posted:" labels, because context makes them obvious.
- **Read More is a tertiary action.** It is a plain colored link with an arrow, not a button, so the title stays the main thing. `blue-700` on white passes AA.
- **Image safety.** The featured image area has a fixed 16:9 `aspect-ratio`. The `img` uses `object-fit: cover`, so user uploads of any size will not break the layout. The gradient and icon placeholder shows until a real photo is dropped in. The icon is 48px with a light stroke, not a UI icon scaled up.
- **Text over image.** The category tag sits in a near-opaque white pill, so it stays readable on any photo.
- **Avatar.** 40px circle with initials as a fallback (never a broken image), plus a 1px ring so a light photo does not bleed into the white card.
- **Spacing.** Scale values only (4/8/12/16/24px). Card padding is 24px. Title to excerpt is 8px (related), and excerpt to footer is 24px (unrelated). Name and date sit tight together.
- **Depth.** A small two-part shadow, no outer border. On hover the card lifts to the large shadow with a 2px translate, which signals clickability through elevation. The one divider above the footer is the only border used.
- **Width.** `max-width: 380px; width: 100%`. The card is not stretched to a grid fraction.
- **Baseline of the footer.** Author block and link are centered on the row, since the avatar is a tall element. Text within the author block is stacked, not mixed-size on one line.

## Reference files read
- `references/visual-hierarchy.md`
- `references/depth-and-imagery.md`
- `references/layout-spacing.md`
- `references/typography.md`
- `references/color.md`
- `references/finishing-touches.md`
