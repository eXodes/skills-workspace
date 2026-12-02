Here is the self-contained HTML file (also saved as pricing.html).

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Pro Plan</title>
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
  .plan {
    width: 100%;
    max-width: 340px;
    padding: 32px;
    background: #fff;
    border: 1px solid #e5e7eb;
    border-radius: 16px;
    box-shadow: 0 10px 30px rgb(0 0 0 / .08);
  }
  .name { margin: 0; font-size: 14px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase; color: #2563eb; }
  .price { margin: 12px 0 4px; display: flex; align-items: baseline; gap: 4px; }
  .amount { font-size: 48px; font-weight: 800; letter-spacing: -0.03em; line-height: 1; }
  .period { color: #6b7280; font-size: 16px; }
  .tagline { margin: 0 0 24px; color: #6b7280; font-size: 14px; }
  ul { list-style: none; margin: 0 0 28px; padding: 24px 0 0; border-top: 1px solid #e5e7eb; display: grid; gap: 12px; }
  li { display: flex; gap: 10px; align-items: center; font-size: 15px; }
  li svg { flex: none; width: 18px; height: 18px; color: #16a34a; }
  .cta {
    display: block;
    width: 100%;
    padding: 12px 16px;
    font: inherit;
    font-weight: 600;
    color: #fff;
    background: #2563eb;
    border: 0;
    border-radius: 10px;
    cursor: pointer;
  }
  .cta:hover { background: #1d4ed8; }
  .cta:focus-visible { outline: 3px solid #93c5fd; outline-offset: 2px; }
</style>
</head>
<body>
  <section class="plan" aria-labelledby="plan-name">
    <h2 class="name" id="plan-name">Pro</h2>
    <div class="price"><span class="amount">$49</span><span class="period">/month</span></div>
    <p class="tagline">Everything you need to grow your team.</p>
    <ul>
      <li><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 10 4 4 8-8"/></svg>Unlimited projects</li>
      <li><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 10 4 4 8-8"/></svg>Up to 10 team members</li>
      <li><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 10 4 4 8-8"/></svg>Advanced analytics</li>
      <li><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 10 4 4 8-8"/></svg>100 GB storage</li>
      <li><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 10 4 4 8-8"/></svg>Priority email support</li>
    </ul>
    <button class="cta" type="button">Get Started</button>
  </section>
</body>
</html>
```
