Centered login card: visible labels, email/password autocomplete, focus rings, full-width primary Sign In button, and the forgot-password link beside the password label.

File: `login.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sign In</title>
<style>
  * { box-sizing: border-box; }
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
    max-width: 400px;
    padding: 40px 32px;
    background: #fff;
    border-radius: 16px;
    box-shadow: 0 1px 3px rgb(0 0 0 / .08), 0 8px 24px rgb(0 0 0 / .06);
  }
  h1 { margin: 0 0 4px; font-size: 1.5rem; }
  .sub { margin: 0 0 28px; color: #6b7280; font-size: .9375rem; }
  .field { margin-bottom: 20px; }
  .row { display: flex; justify-content: space-between; align-items: baseline; }
  label { display: block; margin-bottom: 6px; font-size: .875rem; font-weight: 500; }
  input {
    width: 100%;
    padding: 10px 12px;
    font: inherit;
    border: 1px solid #d1d5db;
    border-radius: 8px;
    background: #fff;
    transition: border-color .15s, box-shadow .15s;
  }
  input:focus {
    outline: none;
    border-color: #4f46e5;
    box-shadow: 0 0 0 3px rgb(79 70 229 / .2);
  }
  a { color: #4f46e5; font-size: .875rem; text-decoration: none; }
  a:hover { text-decoration: underline; }
  a:focus-visible, button:focus-visible { outline: 2px solid #4f46e5; outline-offset: 2px; }
  button {
    width: 100%;
    margin-top: 8px;
    padding: 12px;
    font: inherit;
    font-weight: 600;
    color: #fff;
    background: #4f46e5;
    border: 0;
    border-radius: 8px;
    cursor: pointer;
    transition: background .15s;
  }
  button:hover { background: #4338ca; }
</style>
</head>
<body>
  <main class="card">
    <h1>Welcome back</h1>
    <p class="sub">Sign in to your account to continue.</p>
    <form>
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
  </main>
</body>
</html>
```
