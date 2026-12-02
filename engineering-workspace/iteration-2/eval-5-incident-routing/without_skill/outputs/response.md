# Cache outage: right now, then root cause

## Right now (first 15 min)

1. **Declare the incident.** Open a channel/bridge, name one incident commander (IC), one person doing comms, one or more people debugging. IC does not debug.
2. **Stop the bleeding before diagnosing.** Half of requests failing means the app has no fallback when cache is down. Pick what is fastest:
   - **Restart / fail over the cache** (replica promote, new node) if it is simply dead.
   - **Bypass the cache** (feature flag or config) if the DB can take the load. Check DB CPU and connections first.
   - **Shed load** (rate limit, disable expensive endpoints, queue) if DB cannot take it.
   - **Roll back** if a deploy or config change landed just before. Check this first, it is the most common cause.
3. **Beware the thundering herd.** A cold cache returning means every request misses and hits the DB at once. Warm gradually, add request coalescing or jittered TTLs, ramp traffic back in steps. Do not flip everything on at once.
4. **Check app-side failure mode.** Retry storms, exhausted connection pools, and missing timeouts often make a cache outage worse than the cache failure itself. Lower timeouts or trip circuit breakers if needed.
5. **Communicate.** Post a status update now (impact, what you know, next update time), then every 15-30 min. Say "investigating" if that is all you know.
6. **Preserve evidence.** Before restarting, capture logs, `INFO` / memory stats, slowlog, metrics snapshots, and a screenshot of dashboards. Restarts erase the best clues.

## Confirm recovery

- Error rate and latency back to baseline.
- Cache hit ratio recovering, DB load stable.
- Watch 30+ min before closing. Re-failure during warm-up is common.

## Find what went wrong

Build a **timeline** first (UTC, from logs and metrics, not memory):

- When did the first error appear vs. first alert vs. first human notice?
- What changed in the preceding hours: deploys, config, flags, infra, traffic, cron jobs, cert/credential expiry, cloud provider events?

Then test the usual suspects:

| Hypothesis | Evidence to check |
|---|---|
| **Memory exhaustion / eviction storm** | memory used vs. max, evicted keys, OOM kills in host logs |
| **Hot key or big key** | slowlog, per-key traffic, single-node CPU spike |
| **Connection exhaustion** | connected clients vs. limit, app pool metrics |
| **Network / DNS / security group change** | connection refused vs. timeout, infra change log |
| **Failover misbehavior** | sentinel/cluster logs, split brain, replica lag |
| **Provider incident or maintenance window** | cloud status page, maintenance events |
| **Traffic spike or bad client** | request rate, new release, bot traffic |
| **Expensive command** (`KEYS *`, large `SMEMBERS`, big Lua) | slowlog, command stats |
| **Persistence stall** (fork, AOF/RDB save) | latency spikes aligned with save events |

Then ask the second question: **why did a cache failure take out half of requests?** Cache should degrade performance, not availability. Likely answers: no fallback to source of truth, no timeouts, retries amplifying load, DB overwhelmed by misses, single instance with no redundancy.

## Afterward

- **Blameless postmortem** within a few days: timeline, impact, root cause, contributing factors, what went well/poorly.
- **Action items with owners and dates**, prioritized: detection (alert on hit ratio, memory, evictions), resilience (timeouts, circuit breaker, graceful degradation, stampede protection), redundancy (replica/cluster), and a runbook for this failure.
- Consider a game day to test cache-down behavior in staging.

## Next action

Tell me what stack (Redis/Memcached, managed or self-hosted) and what you see in the metrics right now, and I will help narrow down the cause.
