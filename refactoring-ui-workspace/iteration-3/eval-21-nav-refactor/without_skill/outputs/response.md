Refactored navigation saved as `component.html`.

**Removed**
- The 3px black bottom border and all the 1-2px black dividers between items. Now one 1px light-gray bottom border plus a faint shadow.

**Hierarchy**
- Inactive items are 500-weight mid-gray, hover to a light fill and dark text.
- Active item has a tinted indigo pill (`#eef2ff`), darker indigo text and 600 weight. It no longer relies on color alone; it also has `aria-current="page"`.
- "Upgrade" is a solid indigo button pushed to the right edge with `margin-left: auto`, so it reads as the one primary action.

**Logo**
- 18px extra-bold with tight tracking and a small gradient mark (CSS `::before`) for some personality without an image asset.

**Layout**
- 64px bar, content capped at 1200px and centered, 8px gaps between items, rounded 8px hit areas, focus-visible rings.
- Page heading and intro text restyled to match (28px bold, solid gray text instead of 50% opacity).
