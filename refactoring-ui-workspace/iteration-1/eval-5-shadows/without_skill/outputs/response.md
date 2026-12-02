# Modal vs tooltip shadows

Shadows signal **elevation**: how far an element floats above the page. A modal is far above everything, a tooltip is only slightly raised. Same shadow on both flattens that distinction.

## Tooltip (small, low elevation)

Small, tight, subtle.

```css
box-shadow: 0 1px 3px rgba(0,0,0,0.12), 0 1px 2px rgba(0,0,0,0.08);
```

## Modal (high elevation)

Larger offset, big blur, a bit more opacity so it reads as floating high above content.

```css
box-shadow: 0 20px 25px -5px rgba(0,0,0,0.1), 0 8px 10px -6px rgba(0,0,0,0.1);
```

Pair the modal with a **backdrop overlay** (`rgba(0,0,0,0.4-0.5)`), which does more of the separation work than the shadow itself.

## Why different

- **Elevation scale**: higher elements cast longer, softer, more diffuse shadows. Lower elements cast short, tight ones.
- **Y offset and blur grow together**: roughly offset 1-2px/blur 3px for small, offset 20px/blur 25px for large.
- **Hierarchy**: a consistent scale (e.g. sm, md, lg, xl) tells users what is on top.
- **Tooltips are transient** and shouldn't draw attention. Modals demand focus.

## Tips

- Use 2 layered shadows: a soft large one for ambient light and a tight small one for the contact edge.
- Keep opacity low (5-20%). Heavy black shadows look dated.
- Negative spread keeps large shadows from spilling sideways.
- On dark UIs, shadows barely show. Use lighter surface colors for elevation.
