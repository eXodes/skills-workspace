## UX Copy: Login Form Errors and Submit Button

Both current messages fail the "what happened + why + how to fix" test. "Error occurred." says nothing the user can act on. "Invalid input detected." is system language, and it doesn't say which input or what's wrong with it.

### Recommended Copy

**Error 1, wrong email/password combo**: "Incorrect email or password. Check your details and try again."

**Error 2, email missing "@"**: "Enter a valid email address, like name@example.com."

**Submit button**: "Log in" (use "Sign in" if that's the term used everywhere else in your product; pick one and keep it consistent)

### Alternatives

**Error 1: wrong email/password**
| Option | Copy | Tone | Best For |
|--------|------|------|----------|
| A | Incorrect email or password. Check your details and try again. | Neutral, helpful | Default choice |
| B | We couldn't log you in. Check your email and password, or reset your password. | Warm, guiding | Consumer apps; includes recovery path |
| C | Email or password is incorrect. [Forgot password?] | Concise, action-led | Compact layouts; link beside the message |

**Error 2: invalid email format**
| Option | Copy | Tone | Best For |
|--------|------|------|----------|
| A | Enter a valid email address, like name@example.com. | Neutral, instructive | Default choice |
| B | That email looks incomplete. Add an "@" and a domain, such as name@example.com. | Friendly, specific | Users who often mistype |
| C | Enter a valid email address. | Minimal | Tight inline space |

**Submit button**
| Option | Copy | Tone | Best For |
|--------|------|------|----------|
| A | Log in | Direct | Default; matches the action |
| B | Sign in | Direct | If your product and docs use "sign in" |
| C | Log in to [Product name] | Branded, clear | When users may have several accounts |

### Rationale
- **Error 1 is deliberately vague about which field is wrong.** Saying "email not found" or "wrong password" tells attackers which accounts exist (account enumeration). "Incorrect email or password" is specific enough for a real user to act on and safe on security. This is the one place where being less specific is correct.
- **It also tells the user what to do next.** "Check your details and try again" is the fix. If you have a "Forgot password?" link, place it right next to this message, because this is the moment users need it.
- **Error 2 names the problem and shows an example.** The user sees exactly what format is expected. It says what to do ("Enter..."), not what they did wrong ("Invalid..."). This avoids blame.
- **Tone**: Errors should be empathetic and helpful, not accusatory. Avoid "invalid", "illegal", "failed", and "detected." They sound like a machine talking to itself.
- **The button names the outcome.** A verb that matches what happens next ("Log in") beats "Submit", which describes the mechanism, not the result. It's also the label that matches the page heading and the nav link, which keeps terms consistent. Don't switch between "Log in", "Sign in", and "Login" across screens.
- **Placement**: Show the email format error inline, under the email field, once the user leaves the field (on blur), not while they type. Show the credentials error at the top of the form or under the password field. Associate both with the field via `aria-describedby`, and mark invalid fields with `aria-invalid="true"`. Don't rely on red text alone.

### Localization Notes
- German and French strings run about 30% longer, so leave room in the message area and button. "Log in" is short, but its translations ("Anmelden", "Se connecter") are longer.
- Avoid idioms. Everything above is literal.
- "Log in" (verb, two words) vs. "Login" (noun, one word): translators need to know it's the verb form for the button.
- The example address `name@example.com` should stay as-is in all languages (`example.com` is reserved for documentation).
- Keep the security intent in translation: translators must not "improve" Error 1 by saying which field is wrong.

---
Reference files read: `design/SKILL.md`, `design/references/ux-copy.md`.
