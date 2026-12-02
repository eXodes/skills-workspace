Consulting: `references/deploy-checklist.md` (new service going to prod, plus rollback planning).

# Deploy Checklist: New Microservice

**Date:** [date] | **Deployer:** [name]

## Pre-Deploy
- [ ] All tests passing in CI (pipeline green on the release commit)
- [ ] Code reviewed and approved
- [ ] No known critical bugs in release
- [ ] Config and secrets present in prod (env vars, credentials, service accounts)
- [ ] Database migrations tested, and backward-compatible with the previous version (if applicable)
- [ ] Feature flags configured, default off or limited scope (if applicable)
- [ ] Health/readiness endpoints, resource limits, autoscaling set
- [ ] Dashboards, alerts, and logs wired up before traffic arrives
- [ ] Upstream/downstream consumers notified; dependency contracts verified
- [ ] Rollback plan documented and understood by whoever is deploying
- [ ] On-call team notified

## Deploy
- [ ] Deploy to staging and verify
- [ ] Run smoke tests
- [ ] Deploy to production, canary if available (small traffic slice first)
- [ ] Monitor error rates and latency for 15 min
- [ ] Verify key user flows

## Post-Deploy
- [ ] Confirm metrics are nominal
- [ ] Update release notes / changelog
- [ ] Notify stakeholders
- [ ] Close related tickets

## Rollback Plan

**Decide triggers now, not mid-incident.** Fill in thresholds from your current baselines:
- Error rate exceeds [X]%
- P50 latency exceeds [X]ms
- [Critical user flow] fails

**Mechanics (confirm each is true before you deploy):**
- Previous version/image is still available and tagged.
- Rollback is a single, rehearsed command or pipeline step. Owner named.
- Traffic can be shifted back instantly (canary weight to 0, flag off, or route switch).
- Migrations are reversible, or additive-only so old code still works against the new schema.
- Feature flag kill switch tested.
- Comms: who gets told, and where.

**Tip:** For a brand-new service, rollback often means "route traffic away or turn it off", since there is no prior version. Check that nothing else depends on it yet.

## Tell me more and I'll tailor it
- Using feature flags? I'll add flag verification steps.
- Database migration included? I'll add migration-specific checks.
- Breaking API change? I'll add consumer notification steps.
- Share your stack (K8s, ECS, serverless, etc.) and baselines, and I'll fill in concrete commands and thresholds.

---
**Reference files read:** `references/deploy-checklist.md`
