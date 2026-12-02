Refactored actions saved as `component.html`. Both examples now use one shared `.btn` system with three levels.

**Hierarchy**
- **Primary** (solid indigo, white text): "Save Changes" and "Add Profile Info". One per group.
- **Secondary** (white, gray border): defined for standard actions; available but unused here.
- **Tertiary** (no border, muted text): "Cancel" and "Skip for now". They are still reachable but no longer compete.
- **Destructive** (outlined red, red text): "Delete Account" is clearly dangerous, but not a solid red button next to the primary. It is a destructive action on a page about deleting, so keeping it outlined avoids it being the most inviting click. It is also pushed to the left, away from Cancel/Save, to reduce accidental clicks.

**Other changes**
- Removed the per-button duplicate CSS and the `.onboarding .btn-*` overrides.
- Semibold labels, 8px radius, hover and `:focus-visible` states, readable `#4b5563` body text instead of 60% opacity.
- Cards: white with soft shadow, not 1px borders.

**Judgment call**
- In the delete card, "Save Changes" is kept as the primary because the original had it. In a real flow it is odd next to "Delete Account"; consider splitting them into separate sections.
