# Login Form Copy

Both messages are weak. They say something went wrong but not what or how to fix it. "Invalid input detected" also sounds like a system log.

## Rewrites

### 1. Wrong email/password combo

| | |
|---|---|
| **Before** | Error occurred. |
| **After** | **That email and password don't match. Try again or reset your password.** |

- Says what happened and what to do next.
- "Reset your password" should be a link.
- Keeps the cause vague (not "wrong password" or "no account for this email"). Naming which field is wrong tells attackers which emails are registered.
- No blame ("You entered..."), no jargon.

### 2. Email missing @

| | |
|---|---|
| **Before** | Invalid input detected. |
| **After** | **Enter a valid email address, like name@example.com.** |

- Says which field and shows the expected format.
- Show it inline, directly under the email field, so the user doesn't hunt for it.
- If you validate on blur rather than on every keystroke, users won't see errors while still typing.

## Submit button

**Log in** (or **Sign in**, pick one and use it everywhere, including the nav link and page title).

- Names the action, not the system ("Submit" is generic).
- If the product is about a specific outcome, "Log in to [Product]" is fine, but shorter is better.
- While the request runs: disable the button and change the label to **Logging in...**, so users don't double-submit.

## Implementation notes

- Show the credential error at the top of the form (or under the password field), with `role="alert"` so screen readers announce it.
- Link errors to their field with `aria-describedby` and set `aria-invalid="true"`.
- Don't rely on red alone, add an icon or text prefix.
- Keep the user's email in the field after a failed attempt. Clear only the password.
