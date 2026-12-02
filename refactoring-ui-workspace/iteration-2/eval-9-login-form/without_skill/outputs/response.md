Here is the single self-contained HTML file (also saved as `login.html`).

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sign In</title>
<style>
  *, *::before, *::after { box-sizing: border-box; }
  body {
    margin: 0;
    min-height: 100vh;
    display: grid;
    place-items: center;
    padding: 16px;
    background: #f3f4f6;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #111827;
  }
  .login {
    width: 100%;
    max-width: 380px;
    padding: 32px;
    background: #fff;
    border-radius: 12px;
    box-shadow: 0 4px 6px -1px rgba(0,0,0,.08), 0 10px 25px -5px rgba(0,0,0,.08);
  }
  h1 { margin: 0 0 4px; font-size: 24px; letter-spacing: -0.01em; }
  .subtitle { margin: 0 0 24px; font-size: 14px; color: #6b7280; }
  .field { margin-bottom: 16px; }
  label { display: block; margin-bottom: 6px; font-size: 14px; font-weight: 500; color: #374151; }
  input {
    width: 100%;
    padding: 10px 12px;
    font: inherit;
    font-size: 15px;
    color: #111827;
    background: #fff;
    border: 1px solid #d1d5db;
    border-radius: 8px;
    transition: border-color .15s, box-shadow .15s;
  }
  input::placeholder { color: #9ca3af; }
  input:focus {
    outline: none;
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37,99,235,.2);
  }
  .forgot {
    display: inline-block;
    margin: -4px 0 20px;
    font-size: 14px;
    color: #2563eb;
    text-decoration: none;
  }
  .forgot:hover { text-decoration: underline; }
  .forgot:focus-visible, button:focus-visible { outline: 3px solid rgba(37,99,235,.4); outline-offset: 2px; border-radius: 4px; }
  button {
    width: 100%;
    padding: 11px 16px;
    font: inherit;
    font-weight: 600;
    color: #fff;
    background: #2563eb;
    border: 0;
    border-radius: 8px;
    cursor: pointer;
    transition: background .15s;
  }
  button:hover { background: #1d4ed8; }
  button:active { background: #1e40af; }
</style>
</head>
<body>
  <main class="login">
    <h1>Welcome back</h1>
    <p class="subtitle">Sign in to your account to continue.</p>
    <form action="#" method="post">
      <div class="field">
        <label for="email">Email</label>
        <input id="email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required>
      </div>
      <div class="field">
        <label for="password">Password</label>
        <input id="password" name="password" type="password" autocomplete="current-password" placeholder="Enter your password" required>
      </div>
      <a class="forgot" href="#">Forgot your password?</a>
      <button type="submit">Sign In</button>
    </form>
  </main>
</body>
</html>
```
