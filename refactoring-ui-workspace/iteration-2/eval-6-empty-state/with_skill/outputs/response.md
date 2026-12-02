## Empty State: Blank Area Wastes the First Impression, moderate

**Where:** the section with no content yet

**Why it matters:** An empty state is often the first thing a new user sees in a feature. A blank white area gives no sign that the section works, what belongs there, or what to do next.

## What a good empty state does

1. **Acknowledges** that nothing is here yet.
2. **Explains** what will appear here once it has content.
3. **Offers one clear action** to create the first item.

## Build it

Center a short stack in the section:

1. **Visual:** a large icon or emoji in a muted color, or a simple illustration (custom, or from a library like Undraw). Keep it low-contrast so it does not outweigh the text.
2. **Headline:** short and friendly, 18-24px, weight 600, dark.
3. **Description:** one sentence, 14-16px, grey, max-width around 40ch.
4. **CTA:** one solid primary button.

```html
<section class="empty">
  <svg aria-hidden="true">...</svg>
  <h2>No projects yet</h2>
  <p>Projects you create show up here, so your whole team can find them.</p>
  <button class="btn-primary">Create your first project</button>
</section>
```

```css
.empty { text-align: center; padding: 64px 24px; }
.empty svg { width: 64px; opacity: .5; }
.empty h2 { margin-top: 16px; font-size: 1.25rem; font-weight: 600; }
.empty p { margin: 8px auto 24px; max-width: 40ch; color: var(--grey-600); }
```

Keep this in the hierarchy: icon muted (tertiary), headline dark (primary), description grey (secondary), button solid (primary action). Only one button. Do not add secondary actions here.

## Copy

- Weak: "No items found."
- Better: "You haven't added any team members yet. Invite your first one to get started."

Name the specific thing, say the benefit, and make the button label match the action ("Invite a teammate", not "Submit").

## Optional polish

Give the empty area a faint tint (`hsl(220, 30%, 98%)`) or a dashed light border so it reads as a deliberate placeholder. Keep decoration subtle. If you notice it before the content, it is too heavy.

## Next actions

1. Write the headline, one-sentence description, and button label.
2. Pick an icon or illustration at 48-96px, muted.
3. Treat this as a feature, not an afterthought: check it at the real moment a new user lands on it.

---
Reference files read: `references/finishing-touches.md`
