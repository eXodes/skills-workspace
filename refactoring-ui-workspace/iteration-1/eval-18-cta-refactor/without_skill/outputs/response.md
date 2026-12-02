Saved to `component.html`.

**Hierarchy, three levels plus a destructive style**
- **Primary** (Save Changes, Add Profile Info): solid indigo with white text, semibold. It is the only filled button in each card.
- **Secondary:** white with a gray outline. It is defined as a class, but neither example needs it.
- **Tertiary** (Cancel, Skip for now): no border or fill, muted gray text. These are low-priority escapes, so they recede.
- **Destructive** (Delete Account): red text with a light red outline. It fills red only on hover, so a permanent action doesn't pull the eye more than Save, and it still reads as dangerous.

**Other changes**
- The onboarding buttons used a combined `.onboarding .btn-cta` selector. They now share one `.btn` base with modifier classes.
- In the delete card, Cancel sits first, then Delete, then Save. The buttons are right-aligned and spaced 8px apart. Cancel gets a visible hover state, and every button has a focus ring.
- Cards are white with radius and a soft shadow on a light gray page. Headings are 18px semibold. Body text is solid gray `#6b7280` (was 60% opacity black).
- **Assumption:** the original markup puts "Save Changes" in a delete-account card. I kept it, treating it as the primary action, and flagged nothing else. You may want to split that into a separate form.
