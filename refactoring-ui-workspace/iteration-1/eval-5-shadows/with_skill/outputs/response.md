## Use different elevation levels for modal and tooltip

**Why different:** Shadows communicate how close an element is to the user. Closer means larger and softer shadow. A modal floats high above the page and demands focus, so it needs a big, diffuse shadow. A tooltip is a small, transient element sitting just above content, so a small shadow suffices. Using one shadow for both flattens the elevation hierarchy.

### Values

**Tooltip (small, md-ish):**
```css
box-shadow: 0 1px 3px rgba(0,0,0,0.1), 0 1px 2px rgba(0,0,0,0.06);
/* step up to medium for popovers/dropdowns: */
/* 0 4px 6px rgba(0,0,0,0.07), 0 2px 4px rgba(0,0,0,0.06) */
```

**Modal dialog (extra large):**
```css
box-shadow: 0 20px 25px rgba(0,0,0,0.1), 0 10px 10px rgba(0,0,0,0.04);
```
For a full-screen modal: `0 25px 50px rgba(0,0,0,0.25)`.

### Why two layers
Each value pairs two shadows. A **direct shadow** (tighter, from blocked direct light) plus an **ambient shadow** (softer, more spread) looks more realistic than a single layer. Light comes from above, so offsets go downward (positive y).

### Make it a system
Define the scale once and name it (sm, md, lg, xl, 2xl), then use only those values:

| Token | Use |
|---|---|
| sm | buttons, input-like elements |
| md | dropdowns, popovers, tooltips |
| lg | floating cards, sticky elements |
| xl | modal dialogs, drawers |

### Also
Dim the page behind the modal with an overlay (`rgba(0,0,0,0.4)`) to reinforce elevation. Don't over-darken shadows. Subtle works better than heavy.

---
Reference files read: `references/depth-and-imagery.md`
