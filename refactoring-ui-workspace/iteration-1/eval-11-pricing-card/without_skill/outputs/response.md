Pro plan card at $49/month with a Most popular tag, five features with check icons, and a full-width Get Started button.

File: `pricing-card.html`

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Pro Plan</title>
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
  .plan {
    position: relative;
    width: 100%;
    max-width: 340px;
    padding: 32px;
    background: #fff;
    border: 2px solid #4f46e5;
    border-radius: 20px;
    box-shadow: 0 10px 30px rgb(79 70 229 / .15);
  }
  .tag {
    position: absolute;
    top: -12px;
    left: 32px;
    padding: 2px 12px;
    background: #4f46e5;
    color: #fff;
    font-size: .75rem;
    font-weight: 600;
    border-radius: 999px;
  }
  h2 { margin: 0 0 4px; font-size: 1.25rem; }
  .desc { margin: 0 0 20px; color: #6b7280; font-size: .9375rem; }
  .price { display: flex; align-items: baseline; gap: 4px; margin-bottom: 24px; }
  .amount { font-size: 3rem; font-weight: 800; letter-spacing: -.03em; line-height: 1; }
  .per { color: #6b7280; }
  ul { margin: 0 0 28px; padding: 24px 0 0; list-style: none; border-top: 1px solid #e5e7eb; display: grid; gap: 12px; }
  li { display: flex; gap: 10px; align-items: center; font-size: .9375rem; }
  li svg { flex: none; width: 18px; height: 18px; color: #4f46e5; }
  .cta {
    display: block;
    width: 100%;
    padding: 12px;
    text-align: center;
    font: inherit;
    font-weight: 600;
    color: #fff;
    background: #4f46e5;
    border: 0;
    border-radius: 10px;
    cursor: pointer;
    transition: background .15s;
  }
  .cta:hover { background: #4338ca; }
  .cta:focus-visible { outline: 3px solid #a5b4fc; outline-offset: 2px; }
</style>
</head>
<body>
  <section class="plan" aria-labelledby="plan-name">
    <span class="tag">Most popular</span>
    <h2 id="plan-name">Pro</h2>
    <p class="desc">For growing teams that need more power.</p>
    <div class="price"><span class="amount">$49</span><span class="per">/month</span></div>
    <ul>
      <li><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 10 4 4 8-8"/></svg>Unlimited projects</li>
      <li><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 10 4 4 8-8"/></svg>Up to 25 team members</li>
      <li><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 10 4 4 8-8"/></svg>Advanced analytics</li>
      <li><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 10 4 4 8-8"/></svg>Priority email support</li>
      <li><svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 10 4 4 8-8"/></svg>100 GB storage</li>
    </ul>
    <button class="cta" type="button">Get Started</button>
  </section>
</body>
</html>
```
