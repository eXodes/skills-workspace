# Fixing jumbled spacing

Core principle: **proximity signals relationship**. Space between related things should be smaller than space between unrelated things.

## Form fields: label belongs to its input

The usual bug is equal spacing above and below the label.

- Label to its input: **4 to 8px**
- Between one field group and the next: **20 to 24px** (at least 2-3x the label gap)

```css
.field { display: flex; flex-direction: column; gap: 6px; }
.form  { display: grid; gap: 24px; }
```

Also:
- Put the label **above** the input, left-aligned, small and medium weight.
- Keep helper/error text close to the input (4px), below it.
- Group related fields (address, payment) with extra space or a heading between groups.

## Page sections

- Use a **spacing scale**, not arbitrary values: 4, 8, 12, 16, 24, 32, 48, 64, 96 (multiples of 4 or 8).
- Rule: **spacing between sections > spacing within sections > spacing between elements within a group**. For example: 64px between sections, 24px between cards, 8px inside a card between title and body.
- Err on the side of more whitespace. Start generous, then reduce.
- Don't fix with borders or dividers first. Try spacing, then a background change, then a border as last resort.

## Check

Squint. Groups should appear as distinct clusters with clear gaps between them. If everything is evenly spaced, nothing groups.
