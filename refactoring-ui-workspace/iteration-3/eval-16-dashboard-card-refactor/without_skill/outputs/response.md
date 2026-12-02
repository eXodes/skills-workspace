Refactored stat card saved as `component.html`.

**What changed**
- Removed the rainbow gradient and purple border. Plain white card, 12px radius, subtle shadow, on a light gray page.
- **Hierarchy:** the value is now the focus (32px bold, tight tracking, tabular numerals). The title is small (12px), uppercase, gray and tracked. Meta text is 13px gray.
- Dropped the underline under the title.
- **Change indicator:** the old red up-arrow read as bad news. A rise is now green (`#047857` on `#d1fae5` pill), with "vs last month" beside it in muted gray. If the metric were a decline or a cost metric, switch to red.
- System font stack, 20/24px padding, and a 240px width to give the number room.
- Text colors have real contrast (the old 40% opacity meta text did not).
