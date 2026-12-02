Here is the single self-contained HTML file (also saved as `pricing.html`).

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
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    color: #111827;
  }
  .plan {
    position: relative;
    width: 100%;
    max-width: 340px;
    padding: 32px;
    background: #fff;
    border: 2px solid #4f46e5;
    border-radius: 16px;
    box-shadow: 0 10px 30px -10px rgba(79,70,229,.35);
  }
  .plan__badge {
    position: absolute;
    top: -12px;
    left: 50%;
    transform: translateX(-50%);
    padding: 4px 12px;
    border-radius: 999px;
    background: #4f46e5;
    color: #fff;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: .04em;
    text-transform: uppercase;
  }
  .plan__name { margin: 0; font-size: 20px; font-weight: 600; }
  .plan__desc { margin: 4px 0 20px; font-size: 14px; color: #6b7280; }
  .plan__price { display: flex; align-items: baseline; gap: 4px; margin-bottom: 24px; }
  .plan__amount { font-size: 48px; font-weight: 700; letter-spacing: -0.02em; line-height: 1; }
  .plan__period { font-size: 16px; color: #6b7280; }
  .plan__features { list-style: none; margin: 0 0 28px; padding: 24px 0 0; border-top: 1px solid #e5e7eb; display: grid; gap: 12px; }
  .plan__features li { display: flex; gap: 10px; align-items: flex-start; font-size: 15px; color: #374151; }
  .plan__features svg { flex: none; width: 20px; height: 20px; margin-top: 1px; color: #4f46e5; }
  .plan__cta {
    display: block;
    width: 100%;
    padding: 12px 16px;
    font: inherit;
    font-weight: 600;
    color: #fff;
    background: #4f46e5;
    border: 0;
    border-radius: 10px;
    cursor: pointer;
    transition: background .15s;
  }
  .plan__cta:hover { background: #4338ca; }
  .plan__cta:focus-visible { outline: 3px solid rgba(79,70,229,.4); outline-offset: 2px; }
</style>
</head>
<body>
  <section class="plan" aria-labelledby="plan-name">
    <span class="plan__badge">Most popular</span>
    <h2 class="plan__name" id="plan-name">Pro</h2>
    <p class="plan__desc">For growing teams that need more power.</p>
    <p class="plan__price"><span class="plan__amount">$49</span><span class="plan__period">/month</span></p>
    <ul class="plan__features">
      <li><svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z" clip-rule="evenodd"/></svg>Unlimited projects</li>
      <li><svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z" clip-rule="evenodd"/></svg>Up to 10 team members</li>
      <li><svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z" clip-rule="evenodd"/></svg>100 GB storage</li>
      <li><svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z" clip-rule="evenodd"/></svg>Advanced analytics</li>
      <li><svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.5 7.5a1 1 0 0 1-1.4 0L3.3 9.7a1 1 0 1 1 1.4-1.4l3.8 3.8 6.8-6.8a1 1 0 0 1 1.4 0Z" clip-rule="evenodd"/></svg>Priority email support</li>
    </ul>
    <button class="plan__cta" type="button">Get Started</button>
  </section>
</body>
</html>
```
