Here is the self-contained HTML file (also saved as blog-card.html).

```html
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Blog Card</title>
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
    max-width: 360px;
    background: #fff;
    border-radius: 12px;
    overflow: hidden;
    box-shadow: 0 1px 3px rgb(0 0 0 / .1), 0 8px 24px rgb(0 0 0 / .06);
  }
  .image {
    aspect-ratio: 16 / 9;
    background: linear-gradient(135deg, #60a5fa, #6366f1);
  }
  .body { padding: 20px 24px 24px; }
  .title { margin: 0 0 8px; font-size: 20px; line-height: 1.3; }
  .excerpt {
    margin: 0 0 20px;
    color: #4b5563;
    font-size: 15px;
    line-height: 1.6;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  .footer { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
  .author { display: flex; align-items: center; gap: 10px; font-size: 14px; font-weight: 500; }
  .avatar {
    width: 36px; height: 36px;
    border-radius: 50%;
    background: #dbeafe;
    color: #1d4ed8;
    display: grid; place-items: center;
    font-size: 13px; font-weight: 700;
  }
  .more { color: #2563eb; font-size: 14px; font-weight: 600; text-decoration: none; }
  .more:hover { text-decoration: underline; }
  .more:focus-visible { outline: 2px solid #2563eb; outline-offset: 3px; border-radius: 2px; }
</style>
</head>
<body>
  <article class="card">
    <div class="image" role="img" aria-label="Featured image placeholder"></div>
    <div class="body">
      <h2 class="title">Five habits that make remote teams ship faster</h2>
      <p class="excerpt">Distributed teams do not need more meetings, they need clearer handoffs. Here are the small habits we adopted that cut our cycle time in half.</p>
      <div class="footer">
        <div class="author"><span class="avatar" aria-hidden="true">JM</span>Jamie Morgan</div>
        <a class="more" href="#">Read More &rarr;</a>
      </div>
    </div>
  </article>
</body>
</html>
```
