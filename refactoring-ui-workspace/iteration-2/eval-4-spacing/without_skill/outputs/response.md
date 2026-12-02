# Fixing jumbled spacing

The principle is **proximity**: related things sit close, unrelated things sit far apart. Right now the gaps are probably uniform, so grouping is lost.

## 1. Form fields
Label-to-input gap must be **smaller** than the gap between field groups.

- Label to its input: **4 to 8px**
- Between one field group and the next: **20 to 24px** (at least 2 to 3x the label gap)
- Helper/error text: ~4px below the input, closer to its input than to the next field

```css
.field { display: grid; gap: 6px; }
.form  { display: grid; gap: 24px; }
```

Also: put labels **above** inputs (not floating mid-way), left-aligned, with consistent size.

## 2. Page sections
- Use a spacing scale rather than arbitrary values: **4, 8, 12, 16, 24, 32, 48, 64**.
- Space *between sections* should be clearly larger than space *within* a section: e.g. 48 to 64px between, 16 to 24px inside.
- Give each section a heading with more space above than below (e.g. 48px above, 12px below) so it attaches to its content.
- Add dividers or card backgrounds only if spacing alone is not enough.

## 3. Rules
1. Start with too much whitespace, then reduce.
2. Use 3 or 4 levels of spacing only (tight, related, section, page).
3. Be consistent: same gap for same relationship everywhere.
4. Padding inside containers >= gap between children.

## 4. Quick test
Blur or squint. Groups should pop out as distinct blocks. If you cannot see the groups, increase the larger gaps rather than shrinking the small ones.
