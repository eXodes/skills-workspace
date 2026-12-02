Here is the self-contained HTML file (also saved as login.html).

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
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
    color: #111827;
  }
  .card {
    width: 100%;
    max-width: 380px;
    padding: 32px;
    background: #fff;
    border-radius: 12px;
    box-shadow: 0 1px 3px rgb(0 0 0 / .1), 0 8px 24px rgb(0 0 0 / .06);
  }
  h1 { margin: 0 0 4px; font-size: 24px; }
  .sub { margin: 0 0 24px; color: #6b7280; font-size: 14px; }
  .field { margin-bottom: 16px; }
  .row { display: flex; justify-content: space-between; align-items: baseline; }
  label { display: block; margin-bottom: 6px; font-size: 14px; font-weight: 500; }
  input {
    width: 100%;
    padding: 10px 12px;
    font: inherit;
    border: 1px solid #d1d5db;
    border-radius: 8px;
    background: #fff;
  }
  input:focus { outline: 2px solid #2563eb; outline-offset: 1px; border-color: #2563eb; }
  a { color: #2563eb; font-size: 13px; text-decoration: none; }
  a:hover, a:focus-visible { text-decoration: underline; }
  button {
    width: 100%;
    margin-top: 8px;
    padding: 11px 16px;
    font: inherit;
    font-weight: 600;
    color: #fff;
    background: #2563eb;
    border: 0;
    border-radius: 8px;
    cursor: pointer;
  }
  button:hover { background: #1d4ed8; }
  button:focus-visible { outline: 2px solid #2563eb; outline-offset: 2px; }
</style>
</head>
<body>
  <form class="card" action="#" method="post">
    <h1>Welcome back</h1>
    <p class="sub">Sign in to your account</p>
    <div class="field">
      <label for="email">Email</label>
      <input id="email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required>
    </div>
    <div class="field">
      <div class="row">
        <label for="password">Password</label>
        <a href="#">Forgot your password?</a>
      </div>
      <input id="password" name="password" type="password" autocomplete="current-password" required>
    </div>
    <button type="submit">Sign In</button>
  </form>
</body>
</html>
```
