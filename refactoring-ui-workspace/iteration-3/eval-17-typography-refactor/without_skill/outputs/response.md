Refactored article typography saved as `component.html`. Content is unchanged.

**Scale and weight**
- h1 40px/800, h2 28px/700, h3 21px/600, body 18px, meta 14px, tags 13px. Clear steps instead of one flat 14px.
- Headings are sans-serif with tight tracking; body is serif (Georgia) for long-form reading.

**Readability**
- Line-height 1.7 for body (was 1.0), 1.15-1.3 for headings.
- Measure capped at 680px (about 65-75 characters per line) instead of 1200px.
- Text is `#1f2937` and headings `#111827`, not pure black. Meta is solid `#6b7280` instead of 50% opacity.

**Spacing**
- Headings get more space above than below, so they attach to their own section. Paragraphs have 20px bottom margin.

**Tags**
- Replaced the boxy 1px black borders with soft gray pills, set apart by a top rule.
