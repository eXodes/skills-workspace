## Diagnosis

A blank white area is a missed opportunity. The empty state is often the **first thing new users see** in that feature, so treat it as a feature, not an afterthought.

## What a good empty state does
1. **Acknowledges** that nothing is here yet (not just a blank box).
2. **Explains** what will appear when it's populated.
3. **Offers a clear call to action** to create the first item.

## Recipe
Center a compact block in the area:

1. **Visual:** an illustration (custom or from a library such as unDraw), or a large icon/emoji in a muted color. Use an illustration or emoji for big slots; don't scale up a 16-24px UI icon.
2. **Headline:** short and friendly.
3. **One sentence of explanation.**
4. **Primary button** for the first action. Optionally a tertiary "Learn more" text link below.

```html
<div class="empty">
  <div class="empty-art">📋</div>
  <h3>No projects yet</h3>
  <p>Projects keep your tasks, files, and teammates in one place.</p>
  <button class="btn-primary">Create your first project</button>
</div>
```

```css
.empty { text-align: center; padding: 64px 24px; max-width: 420px; margin: 0 auto; }
.empty-art { font-size: 48px; opacity: .6; }
.empty h3 { margin-top: 16px; font-size: 20px; font-weight: 600; }
.empty p  { margin: 8px 0 24px; color: #6b7280; line-height: 1.5; }
```

## Copy
- Weak: "No items found."
- Better: "You haven't added any team members yet. Invite your first one to get started."

Name the thing, say what it's for, and make the button label the action ("Invite a teammate"), not "OK."

## Details
- Keep visual weight low: muted illustration, one prominent button. The button is the only loud element.
- Generous padding (48-64px) so it doesn't feel cramped in the empty area.
- Optionally add a faint background decoration or dashed container, but keep it subtle.
- Distinguish this from "no search results," which needs different copy (offer to clear filters).

---
Reference files read: `references/finishing-touches.md`
