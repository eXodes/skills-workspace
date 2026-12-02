# Login Form Copy

Both messages say something went wrong without saying what or how to fix it. Fixes below.

## 1. Wrong email/password combo

**Current:** "Error occurred."

**Rewrite:** "Incorrect email or password. Try again or reset your password."

- "Reset your password" should be a link.
- Keep it deliberately vague about which field is wrong. Saying "no account with that email" lets attackers enumerate users.
- Show it above the form or under the password field, linked to the field with `aria-describedby`, and announce it with `role="alert"`.
- Do not clear the email field on failure. Clear (or keep masked) the password.

**Shorter alternative:** "That email and password don't match. Try again or reset your password."

## 2. Email missing "@"

**Current:** "Invalid input detected."

**Rewrite:** "Enter a valid email address, like name@example.com."

- Show it inline under the email field, in text, not just a red border.
- Validate on blur or submit, not on every keystroke (it nags people mid-typing).
- Don't blame the user ("You entered an invalid email").

**Shorter alternative:** "Email address needs an @, like name@example.com."

## 3. Submit button

**Recommended:** "Log in"

- Match the page heading and the nav link. If the page says "Sign in", use "Sign in". Pick one term across the product.
- Avoid "Submit": it describes the mechanism, not the outcome.
- During the request, disable the button and change the label to "Logging in..." to prevent double submits.

## Quick checklist for the rest of your errors
- Say what happened, then what to do next.
- Plain language, no codes or jargon ("detected", "occurred").
- No blame, no exclamation marks.
- Put the message next to the problem.
- Never rely on colour alone.
