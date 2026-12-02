Saved to `component.html`. Only the CSS and one wrapper class (`.tags`) changed. The content is untouched.

**Changes**
- **Scale:** h1 40px, h2 28px, h3 21px, body 18px, meta 15px, tags 13px. Before, everything was 14px.
- **Weight:** Headings are 800, 700 and 600. Body stays regular. Heading tracking is slightly tight, which suits large type.
- **Line height:** Body is 1.7 (was 1.0, which made lines collide). Headings are tighter at 1.15 to 1.3, since large text needs less leading.
- **Measure:** The article is capped at 680px and centered. That gives roughly 65 to 75 characters per line, down from the 1200px original.
- **Spacing:** Headings have more space above than below (48px/12px for h2, 32px/8px for h3), so each heading groups with the text it introduces. Paragraphs have 20px between them.
- **Color:** Pure black became dark gray tones. Body is `#374151`, headings `#111827`. Meta is solid `#6b7280` in place of 50% opacity.
- **Tags:** The boxed outlines became small gray pills with real padding, laid out with flex and gap.
