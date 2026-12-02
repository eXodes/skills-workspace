# Designing the empty state

A blank area reads as broken. An empty state should **explain, motivate, and offer the next step**.

## Anatomy
1. **Illustration or icon** (optional, small and friendly, not huge)
2. **Headline**: what this area is for or what is missing. "No projects yet"
3. **Supporting text**: one or two lines on the benefit. "Projects help you organize your work. Create one to get started."
4. **Primary CTA**: a single clear button. "Create project"
5. **Secondary link** (optional): "Import" or "Learn more"

## Layout
- Center horizontally and place slightly above vertical center, inside the area where the content will appear.
- Constrain text width (~320 to 400px), center-aligned.
- Spacing: icon, 16px, headline, 8px, text, 24px, button.
- Headline ~18 to 20px semibold; body 14 to 16px muted gray. Button uses the primary color.

## Copy tips
- Positive and action-oriented, not "Nothing here" or "Error".
- Say what the user can do, not what is absent.
- Use verbs on the button, specific to the object ("Add your first invoice").

## Variants
- **First use** (no data yet): onboarding tone, strong CTA.
- **Empty after filtering/search**: "No results for X", suggest clearing filters.
- **Cleared / done** (inbox zero): celebratory, no CTA needed.
- **Error / no permission**: separate state, explain and offer retry or access.

## Extras
- Skeleton or sample data/preview can show what the area will look like.
- Keep it accessible: real text, alt text on any illustration, button focusable.

```html
<section class="empty">
  <svg aria-hidden="true">...</svg>
  <h3>No projects yet</h3>
  <p>Create your first project to start tracking work.</p>
  <button>Create project</button>
</section>
```
