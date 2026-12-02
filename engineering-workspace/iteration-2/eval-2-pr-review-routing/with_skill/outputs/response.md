**Reference files read:** `references/code-review.md` (routed from SKILL.md: PR review, security + performance). No other references loaded.

---

I'm using the code-review reference (security, performance, correctness, maintainability). **No diff came through.** Paste it, give a PR URL, or point me at the files, and I'll run the full review. Until then, here is what I'll check on a user-preferences caching endpoint, so you can self-check now.

## Security (highest risk for this feature)

- **AuthZ / IDOR:** the endpoint must derive the user from the session or token, never from a `userId` param or path segment alone. Can user A read or write user B's prefs?
- **Cache key scoping:** the key must include the user ID (and tenant, if multi-tenant). A shared or missing key leaks one user's prefs to another. This is the classic caching bug.
- **Shared-cache headers:** per-user responses need `Cache-Control: private` (or `no-store`) and `Vary: Authorization`/`Cookie`. Otherwise a CDN or proxy can serve one user's prefs to another.
- **Input validation on writes:** schema-validate prefs (types, size cap, allowed keys). Reject unknown keys to avoid mass assignment and cache poisoning.
- **Injection:** cache key built from user input (Redis key injection, delimiter collisions like `user:1:2`), parameterized queries behind it.
- **PII in cache or logs:** are prefs sensitive? Set a TTL, don't log values, encrypt if the cache is shared infrastructure.
- **CSRF:** relevant if writes use cookie auth.
- **Rate limiting:** to stop enumeration and abuse.

## Performance

- **Invalidation on write:** update or delete the cache entry in the same code path as the DB write. Check for write-then-read staleness.
- **TTL:** is there one? No TTL plus a missed invalidation means stale data forever.
- **Stampede:** a popular key expiring causes many concurrent DB hits. Consider request coalescing or TTL jitter.
- **Negative caching:** users with no prefs should hit the cache (cache the default) instead of the DB every time.
- **Payload size:** unbounded prefs blobs bloat the cache and responses.
- **Cache failure path:** if the cache is down, does the endpoint fall back to the DB (and not 500 or hang)? Is there a timeout on the cache call?
- **N+1 / unbounded queries** behind the cache miss path, and missing index on the lookup column.

## Correctness

- **Race:** a read-miss fills the cache with an old value after a concurrent write invalidates it. Use delete-after-write, or versioning.
- **Edge cases:** null or empty prefs, partial updates (PATCH vs PUT), concurrent updates (last-write-wins?).
- **Errors:** do cache errors propagate sensibly, with no leaked internals?
- **Tests:** cross-user isolation test, invalidation test, cache-down test.

## What I need to finish

1. The diff (or PR URL).
2. Cache backend (Redis, in-memory, CDN?) and whether the service runs multiple instances. In-process caches go stale across instances.
3. Is this a hot path, and do prefs contain PII?

Once I have the diff, the output will be: Summary, Critical Issues table (file, line, severity), Suggestions table, What Looks Good, and a Verdict (Approve / Request Changes / Needs Discussion).
