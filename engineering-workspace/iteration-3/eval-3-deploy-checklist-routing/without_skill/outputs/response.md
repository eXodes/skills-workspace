# Production Launch Checklist and Rollback Plan for a New Microservice

I don't know your stack, so this is stack-agnostic. Tell me your platform (Kubernetes, ECS, serverless, etc.) and I can make it concrete.

## Before you flip the switch

### 1. Code and build
- [ ] CI is green on the exact commit you're deploying (unit, integration, lint, security scans).
- [ ] The artifact is immutable and versioned (image tag or digest, not `latest`). The same artifact was deployed to staging.
- [ ] PR approvals are in. Release notes or changelog are written.
- [ ] Dependency and container image vulnerability scan has no unaddressed critical findings.

### 2. Configuration and secrets
- [ ] All production env vars, config maps, and feature flags are set. No staging values are left in.
- [ ] Secrets live in a secrets manager, not in the repo or image.
- [ ] Service accounts and IAM roles follow least privilege.
- [ ] TLS certificates and DNS records are ready, with TTLs lowered ahead of the cutover.

### 3. Dependencies and data
- [ ] Database migrations are tested against production-sized data. They are backward compatible, using expand/contract so the old version still works against the new schema.
- [ ] Downstream and upstream services, queues, caches, and third-party APIs are reachable from production. Credentials and allowlists are in place.
- [ ] Callers know about the new service: contracts, API versions, and rate limits are agreed.
- [ ] Backups exist and a restore has been verified for any data store the service touches.

### 4. Capacity and resilience
- [ ] Load test run at expected peak plus headroom. Resource requests, limits, and autoscaling are set.
- [ ] Timeouts, retries with backoff, circuit breakers, and connection pool sizes are configured.
- [ ] Health checks are defined: liveness, readiness, and a startup probe if boot is slow.
- [ ] Graceful shutdown works, so in-flight requests finish during rollouts.

### 5. Observability
- [ ] Structured logs, metrics (rate, errors, latency, saturation), and traces are flowing from the service.
- [ ] Dashboards exist and have been looked at in staging.
- [ ] Alerts are configured with sensible thresholds, routed to a real on-call rotation, and tested.
- [ ] SLOs or at least target error rate and p95/p99 latency are written down. These are your "is it healthy" criteria.

### 6. Security
- [ ] Authentication and authorization are enforced. Input validation is in place.
- [ ] Network policies and security groups only allow required traffic.
- [ ] No sensitive data in logs. Audit logging is on where required.

### 7. People and process
- [ ] Deploy window chosen to avoid peak traffic and Friday evenings. Stakeholders and support know it's happening.
- [ ] A named owner is driving the deploy, and on-call is aware.
- [ ] Runbook exists: how to check health, how to restart, who to page, where the dashboards are.
- [ ] The rollback plan below has been read by everyone involved and, ideally, rehearsed in staging.

## Rollout strategy (reduces how often you need rollback)

Don't go 0 to 100%. Prefer, in order:
1. **Feature flag or dark launch:** deploy with traffic off, verify with synthetic requests.
2. **Canary:** 1%, then 5%, 25%, 50%, 100%. Hold at each step long enough to see real metrics (minutes to hours, depending on traffic).
3. **Blue/green:** run the new version alongside the old, then switch traffic. Keep the old environment warm until you're confident.

Define promotion criteria up front, for example: error rate below X%, p99 latency below Y ms, no new alerts, and no elevated downstream errors.

## Rollback plan

### Triggers (decide these now, not mid-incident)
Roll back if any of these hold for more than N minutes:
- Error rate above the agreed threshold, for example more than 2x baseline or above 1%.
- p95/p99 latency breaches the SLO.
- Health checks failing or pods crash-looping.
- Data corruption, wrong results, or a security issue.
- Dependency or downstream degradation traced to the new service.

Rule of thumb: if you're debating whether to roll back, roll back. Investigate afterward.

### Mechanism
1. **Flag-based:** switch the feature flag off. This is the fastest option, usually seconds.
2. **Traffic shift:** route 100% back to the old version (canary weight to 0, or blue/green switch).
3. **Redeploy the previous artifact:** for example `kubectl rollout undo`, or redeploy the previous image tag or Helm release. The previous version must still be available and tested.
4. Confirm recovery on the dashboards before declaring it done.

### Data and schema, the part that usually hurts
- Migrations must be backward compatible so the old code works with the new schema. Never ship a destructive change (drop column, rename) in the same release as the code that needs it.
- Decide beforehand whether data written by the new version can be read by the old one. If not, you need a forward-fix plan rather than a rollback.
- Know your point-in-time restore procedure, and treat it as a last resort.
- For queues and events, make sure consumers tolerate messages produced by either version, and that messages in flight aren't lost.

### Roles during rollback
- **Incident lead:** makes the roll back or hold call.
- **Operator:** executes the rollback.
- **Communicator:** updates stakeholders and the status channel.

### After rollback
- Verify metrics return to baseline. Keep the failed version out of rotation.
- Write a short blameless postmortem: what happened, why the checks didn't catch it, and what to add to this checklist.

## Minimal go/no-go gate

Don't deploy unless you can answer yes to all of these:
1. Is the artifact tested and identical to what ran in staging?
2. Can I see the service's health in a dashboard, and will an alert fire if it breaks?
3. Is the migration backward compatible?
4. Do I know exactly which command or flag undoes this, and has someone confirmed it works?
5. Is someone on call who knows this is happening?
