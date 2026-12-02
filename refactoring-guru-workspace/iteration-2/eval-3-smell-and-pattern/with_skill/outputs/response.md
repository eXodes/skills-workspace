## Diagnosis

Your two symptoms are two different smells, and one root cause.

## Shotgun Surgery: significant
**Where:** every `UserService` method, plus the channel services.
**Why it matters:** "Add a channel" means editing every method (and wiring). One responsibility, "tell the user something happened", is spread across the codebase.
**Fix:** **Move Method** / **Extract Class**. Pull all notification fan-out into one class, then make channels pluggable (below).

## Duplicate Code: significant
**Where:** the 3-line email/SMS/push block repeated in `updateEmail`, `updatePassword`, `deactivateAccount`, with `this.db.getUser(userId)` re-fetched each time.
**Why it matters:** This is why rule changes break things. Each copy drifts. `updateEmail` already differs: it sends to `newEmail` and never tells the old address, which is a security gap for an email-change event.
**Fix:** **Extract Method**, then **Extract Class** (see below).

## Divergent Change / Large Class: moderate
**Where:** `UserService`.
**Why it matters:** It changes for user-data reasons, notification reasons, audit reasons and security reasons.
**Fix:** **Extract Class** for notification. Audit and session or token cleanup stay as separate steps.

## Triage: refactor first, then a light pattern

The duplication is a technique problem (Extract Method / Extract Class). "New channel without touching callers" is a structural problem, so you need a pattern. **Strategy-style polymorphism** (a common `NotificationChannel` interface, one class per channel) fits best. It is **Replace Conditional with Polymorphism** without any conditionals: the "if channel is email... if sms..." is hidden in the repeated calls.

**Observer** also fits ("something happened, N listeners react"). I'd skip a full event bus unless you already have one. It is overkill for 3 channels and 3 events, and it hides control flow.

## Target shape

```typescript
interface NotificationChannel {
  send(user: User, message: string): void;
}

class EmailChannel implements NotificationChannel {
  constructor(private email: EmailService) {}
  send(user: User, message: string) { this.email.send(user.email, message); }
}
class SmsChannel implements NotificationChannel {
  constructor(private sms: SmsService) {}
  send(user: User, message: string) { this.sms.send(user.phone, message); }
}
class PushChannel implements NotificationChannel {
  constructor(private push: PushService) {}
  send(user: User, message: string) { this.push.notify(user.id, message); }
}

class UserNotifier {
  constructor(private channels: NotificationChannel[]) {}
  notify(user: User, message: string) {
    for (const c of this.channels) c.send(user, message);
  }
}
```

`UserService` now has one collaborator for notifying:

```typescript
updateEmail(userId: string, newEmail: string) {
  const old = this.db.getUser(userId);
  this.db.updateUser(userId, { email: newEmail });
  this.notifier.notify({ ...old, email: newEmail }, 'Email updated');
  this.auditLog.write(`User ${userId} changed email`);
}

updatePassword(userId: string, newPassword: string) {
  this.db.updateUser(userId, { password: hash(newPassword) });
  this.notifier.notify(this.db.getUser(userId), 'Password changed');
  this.auditLog.write(`User ${userId} changed password`);
  this.securityService.revokeTokens(userId);
}

deactivateAccount(userId: string) {
  this.db.updateUser(userId, { active: false });
  this.notifier.notify(this.db.getUser(userId), 'Account deactivated');
  this.auditLog.write(`User ${userId} deactivated`);
  this.sessionService.killSessions(userId);
}
```

## Refactoring steps (safe order)

1. Write characterization tests for the three methods (assert which services get called with what).
2. **Extract Method**: `notifyAll(userId, msg)` in `UserService`. Tests stay green.
3. **Extract Class**: move it into `UserNotifier`, inject it.
4. Introduce `NotificationChannel`, wrap each existing service in an adapter class, and pass the list in at your composition root.
5. New channel = one new class plus one line where you build the list. No `UserService` edits.

## Trade-offs and watch-outs

- **Per-event rules** (for example, "no SMS for password change"): when the rules change often, give `notify` an event type. Let each channel, or a small policy map keyed by event, decide whether it applies. Don't put `if (event === ...)` back into `UserService`.
- **Failure isolation**: today if SMS throws, push and audit never run. Decide deliberately: catch per channel in `UserNotifier`, or queue it.
- **Ordering**: revoking tokens or sessions after notifying leaves a window. Consider doing the security step before the notification.
- **Message strings** are Primitive Obsession in miniature. If copy or templates grow, a small `UserEvent` type (`EmailChanged`, `PasswordChanged`, ...) pays off. Not needed yet.
- **Don't over-build**: skip an event bus, a registry or DI-container magic until you have a real second consumer type. A plain array of channels is enough.
