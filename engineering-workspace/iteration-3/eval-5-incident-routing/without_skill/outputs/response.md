# Cache outage: what to do now, and how to find the cause

## Right now (stabilize first, diagnose later)

1. **Declare the incident.** Open a channel or bridge, name one incident commander (IC), and name one person to post updates. Everyone else investigates. Write down the start time, since your timeline depends on it.
2. **Check the blast radius.** Look at error rate, latency and saturation. Which endpoints and customers are hit? "Half our requests" suggests either one of two cache nodes or shards died, or the requests that depend on the cache are failing hard.
3. **Check for a recent change.** Look at deploys, config changes, feature flags, infra changes and cache version upgrades in the last few hours. If something shipped just before the drop, roll it back before you investigate. Rollback is the fastest mitigation.
4. **Check the cache itself.**
   - Is the process or instance up? Look at host status, OOM kills and restarts.
   - Is it out of memory, evicting heavily, or at its connection limit?
   - Is it a network or DNS issue between the app and the cache?
   - Did a failover happen? Did a replica get promoted?
5. **Protect the backing store.** A dead or empty cache sends all reads to the database, which then falls over (a cascading failure). If the database is struggling:
   - Shed load: rate limit, or turn off non-critical features and expensive endpoints.
   - Make sure the app fails open (falls back to the source or serves defaults) rather than hanging on cache timeouts. Lower the cache client timeout and add a circuit breaker if you can.
   - Watch DB connections, CPU and slow queries.
6. **Restore the cache carefully.**
   - Restart or fail over to a healthy node.
   - A cold cache means a stampede. Warm it gradually, or ramp traffic back (for example, 10%, 25%, 50%, 100%). Use request coalescing or locking if you have it.
   - Watch the hit rate climb and the DB load fall before you declare it fixed.
7. **Communicate.** Post a status page or internal update right away, then every 15 to 30 minutes, even with "no change". State the impact, what you know, what you're doing, and when the next update is. Don't speculate about the cause in public.
8. **Confirm recovery.** Error rate and latency are back to baseline, the DB is healthy, and the hit rate is normal. Keep watching for 30 minutes or more, because secondary failures are common after a restore.

## Preserve evidence while you mitigate

Before restarting or replacing anything, capture what will be lost:

- Cache logs, `INFO` and memory stats (for Redis: `INFO`, `SLOWLOG`, `LATENCY` output), and the instance metrics
- Dashboards and graph screenshots, with timestamps
- Any core dumps, OOM messages (`dmesg`), and the exact config in effect
- App error logs from the time of the first failure

Keep a running timeline of every action, with timestamps. Memory is unreliable afterward.

## Finding out what went wrong (after it's stable)

Hold a **blameless postmortem** within a few days. The goal is system causes, not who to blame.

**1. Build the timeline.** Correlate these on one time axis: first symptom, alert fired, humans noticed, mitigation steps, recovery. Note the gap between the first symptom and the first alert, since that is a detection finding too.

**2. Find the trigger, then the root cause.** Ask "why" repeatedly (5 Whys). Common cache failure causes:

| Category | Examples |
|---|---|
| Capacity | Memory full, eviction storm, connection limit, CPU saturation, a hot key or hot shard |
| Change | Bad deploy, config change, version upgrade, changed TTLs, a new large key pattern |
| Infrastructure | Node or AZ failure, network partition, failed failover, disk or snapshot (persistence) stalls |
| Traffic | Spike, cache stampede or thundering herd, expiry of many keys at the same time, cache-busting requests |
| Client behavior | No timeouts, retry storms, no circuit breaker, connection pool exhaustion |

**3. Explain why it took out half the requests.** This is often the more important question. A cache is supposed to be an optimization, not a hard dependency.
   - Why was the app unable to serve without it?
   - Why did a partial failure (one node or shard) hit this many requests? Is there a single point of failure, or poor sharding?
   - Did retries or timeouts amplify the problem?

**4. Examine detection and response.** Did alerts fire, and on the right thing (user impact versus a host metric)? How long did it take to find the cause? Was there a runbook? Did people know who was in charge?

**5. Produce action items.** Each needs an owner, a priority and a due date. Typical ones:
   - Graceful degradation: fall back to the source with a circuit breaker and short timeouts
   - Redundancy: replicas, automatic failover, a tested failover procedure
   - Capacity alerts on memory, evictions, connections and hit rate
   - Stampede protection: request coalescing, jittered TTLs, cache warming
   - Load tests and a game day that kills the cache on purpose
   - A runbook for "cache down"

## Short version

Roll back recent changes, protect the database, restore the cache gradually, communicate steadily, and save logs and metrics before restarting anything. Once it's stable, run a blameless postmortem: build the timeline, find the trigger and root cause, work out why a cache failure was so costly, and assign concrete follow-ups.
