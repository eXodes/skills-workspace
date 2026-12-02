## UX Copy: Login Form Errors and Submit Button

**Assumptions**: B2B/consumer web app, tone is calm and professional-but-warm, no hard character limits. Tell me if your brand voice differs.

### Recommended Copy

**Wrong email/password** (shown above the form or beneath the password field):
> **Email or password is incorrect.** Check them and try again, or reset your password.

(with "reset your password" as a link)

**Email missing the @** (inline, under the email field):
> **Enter a valid email address, like name@example.com.**

**Submit button**:
> **Log in**

(use "Sign in" if that is the term used everywhere else in your product. Pick one and use it in the nav, page title and button.)

### Why the originals fail
- **"Error occurred."** says nothing about what happened, whose fault it is, or what to do. It also reads as a system failure, so users may think the site is broken rather than retype their password.
- **"Invalid input detected."** is system jargon ("input", "detected"), does not say *which* field or *what* is wrong, and sounds accusatory.

Both break the error pattern: **what happened + why + how to fix**.

### Alternatives

**Wrong credentials**
| Option | Copy | Tone | Best For |
|--------|------|------|----------|
| A (recommended) | Email or password is incorrect. Check them and try again, or reset your password. | Neutral, helpful | Most apps |
| B | We couldn't log you in with that email and password. Try again or reset your password. | Warmer, human | Consumer products |
| C | Incorrect email or password. Forgot your password? | Concise | Tight space, mobile |

**Malformed email**
| Option | Copy | Tone | Best For |
|--------|------|------|----------|
| A (recommended) | Enter a valid email address, like name@example.com. | Neutral, with example | Most apps |
| B | Your email needs an @ sign, for example name@example.com. | Specific | Where the exact cause is known |
| C | That doesn't look like an email address. Check for typos. | Friendly | Consumer products |

**Submit button**
| Option | Copy | Tone | Best For |
|--------|------|------|----------|
| A (recommended) | Log in | Direct | Default |
| B | Sign in | Direct | If your product says "sign in" elsewhere |
| C | Log in to Acme (use product name) | Branded | Multi-product or SSO landing pages |

Loading state: change label to "Logging in..." and disable the button to prevent double submit.

### Rationale
- **Credentials error does not say which one is wrong.** Naming "password" alone (or "no account with that email") lets attackers confirm which emails exist (account enumeration). "Email or password" is the standard safe wording, and it still tells the user what to fix.
- **The email message is specific and gives an example.** It is the one case where you *can* be specific, because the format check is local, not a lookup. An example format removes the guesswork. Show it inline beside the field, not in a banner, so the fix and the problem sit together.
- **Say what to do, not what the user did wrong.** "Enter a valid email" is an instruction; "Invalid input" is a verdict. Avoid "invalid", "illegal", "failed" and "error" in user-facing text.
- **Verb-first, specific CTA.** "Log in" names the outcome. Avoid "Submit", which describes the form mechanics, not what happens next.
- **Offer a way out.** The reset link in the credentials error recovers users who forgot their password without making them hunt for it.

### Implementation notes (beyond wording)
- Don't clear the email field after a failed attempt. Do clear or keep focus on the password field.
- Move focus to the error or announce it: use `aria-live="polite"` (or `role="alert"` for the form-level error) and `aria-describedby` linking the email field to its message.
- Don't rely on red alone. Add an icon or the text itself, and keep 4.5:1 contrast.
- Validate the email on blur or submit, not on every keystroke, so users aren't scolded mid-typing.

### Localization Notes
- Avoid the contraction-heavy variants ("couldn't", "doesn't") if you localize heavily. Option A uses none, which translates more cleanly.
- "Log in" vs "Sign in" are separate terms in many languages. Keep one glossary entry.
- Reserve about 30-40% extra width for German/Finnish/French button labels. "Log in" is short but its translations (e.g. "Anmelden", "Se connecter") are longer.
- Keep `name@example.com` as a literal and mark it as non-translatable.
- "reset your password" is a link. Give translators the full sentence, with the link span marked, so word order can change.

---
**Reference files read:** `design/SKILL.md`, `design/references/ux-copy.md`
