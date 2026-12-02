## Treat the empty state as a feature, not a blank area

**Why it matters:** It's often a new user's first look at this part of the app. A blank white area gives no guidance and no way forward.

### What a good empty state does
1. **Acknowledges** nothing is here yet, rather than showing an empty box.
2. **Explains** what will appear here once it's populated.
3. **Offers a clear call-to-action** to create the first item.

### Design it
- **Visual:** an illustration (custom or from a library such as Undraw), or a large icon/emoji in a muted color. Don't scale a 24px UI icon up to 64px. Use an illustration for large slots.
- **Headline:** short and friendly.
- **One sentence** of explanation.
- **One primary CTA button** (solid, high contrast).
- Center it in the section with generous spacing, and keep text left-readable and short.

### Copy
- Weak: "No items found."
- Better: "You haven't added any projects yet. Create your first one to get started."

### Hierarchy
Headline in darker, heavier text; explanation in muted grey; CTA as the only solid element. If the screen has other actions, keep them tertiary (plain links) so the CTA leads.

### Example
```html
<div class="empty">
  <img src="empty.svg" alt="" width="160">
  <h3>No projects yet</h3>
  <p>Projects you create will show up here.</p>
  <button class="primary">Create your first project</button>
</div>
```
```css
.empty { text-align: center; padding: 64px 24px; max-width: 420px; margin: 0 auto; }
.empty p { color: var(--grey-500); margin: 8px 0 24px; }
```

Also consider a subtly tinted background or dashed container, but keep decoration quiet so the CTA stays dominant.

---
Reference files read: `references/finishing-touches.md`
