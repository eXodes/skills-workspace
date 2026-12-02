Saved as `component.html`.

The original had one card mixing Delete, Save and Cancel, plus an onboarding card. Every button was an outlined ghost. I kept both cards' content but the first mixed two unrelated intents (Save vs Delete), so I split it into two cards, which is an assumption. The first now shows a save flow, the second the destructive confirmation.

**Hierarchy**
- **Primary:** solid indigo fill, white bold text (Save Changes, Add Profile Info).
- **Secondary:** white with gray border (Cancel in the delete confirmation, next to the destructive action).
- **Tertiary:** no border or fill, just text with hover tint (Cancel, Skip for now).
- **Destructive:** in the confirmation dialog, Delete Account is solid red since it is the one action there. On the settings card, where it competes with Save, it is a quiet red outline pushed to the far right so it is not mistaken for the main action.

**Details:** shared `.btn` base (padding, radius, weight 600), hover states, focus-visible outlines. Pure `#0000FF`/`#FF0000` replaced with `#4f46e5`/`#dc2626`. Description text uses solid `#6b7280` instead of 60% opacity.
