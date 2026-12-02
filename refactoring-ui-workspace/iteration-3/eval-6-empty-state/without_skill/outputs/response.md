A blank area makes users think something is broken or loading. Treat the empty state as a chance to explain and guide.

## What to include

1. **Visual:** a simple illustration or icon related to the content (not a generic placeholder). Keep it light, muted, and secondary.
2. **Headline:** say what this area is for, plainly. E.g., "No projects yet".
3. **Supporting text:** one short sentence on the value or what happens next. E.g., "Projects help you organize your work. Create one to get started."
4. **Primary action:** one clear button that does the thing. E.g., "Create project". Use verb + noun, not "Click here".
5. **Optional secondary action:** a link to import data, view a sample, or read docs.

## Layout

- Center it in the section, with generous padding (48-96px vertical).
- Narrow text column (max ~360-420px).
- Stack: icon, headline, description, button, with consistent spacing.

```html
<div class="empty">
  <svg aria-hidden="true">...</svg>
  <h3>No projects yet</h3>
  <p>Create your first project to start tracking work.</p>
  <button>Create project</button>
</div>
```

```css
.empty { text-align: center; padding: 64px 24px; max-width: 24rem; margin: 0 auto; }
.empty h3 { font-size: 1.125rem; font-weight: 600; color: #111827; margin-top: 16px; }
.empty p { color: #6b7280; margin-top: 8px; }
.empty button { margin-top: 24px; }
```

## Principles

- **Make the button the focal point.** Icon and text are subdued; the action pops.
- **Be friendly but clear.** Avoid cutesy copy that hides what to do.
- **Distinguish empty states:** first-use (guide the user), no results from search or filter (offer to clear filters), cleared or completed (a positive message), and error (explain and offer retry).
- **Consider showing preview or sample data** or a ghosted skeleton to demonstrate what it will look like.
- **Accessibility:** real heading, real button, `aria-hidden` on decorative images, or meaningful alt text.
- Don't hide the section entirely if the empty state helps discovery, but do hide it if it would just add clutter.
