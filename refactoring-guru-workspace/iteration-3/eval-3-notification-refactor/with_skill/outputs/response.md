## Shotgun Surgery caused by Duplicate Code (significant)

**Where:** `updateEmail`, `updatePassword`, `deactivateAccount` in `UserService`

**Why it hurts:** The same fan-out (email, SMS, push, audit) is copy-pasted into every method, so a new channel or a rule change means editing every copy. That is also where your breakage comes from. The copies are already drifting: `updateEmail` sends the email to `newEmail` and reads the phone from the DB, while the other two read the email from the DB.

**Fix:** Three steps, one at a time, with tests between each.

### Step 1: Extract Method, then Extract Class

Pull the repeated block into a single place, and move it out of `UserService`, which only manages users and has no business knowing what channels exist (Divergent Change).

```typescript
interface Channel {
  send(user: User, message: string): void;
}

class EmailChannel implements Channel {
  constructor(private emailService: EmailService) {}
  send(user: User, message: string) { this.emailService.send(user.email, message); }
}
class SmsChannel implements Channel {
  constructor(private smsService: SmsService) {}
  send(user: User, message: string) { this.smsService.send(user.phone, message); }
}
class PushChannel implements Channel {
  constructor(private pushService: PushService) {}
  send(user: User, message: string) { this.pushService.notify(user.id, message); }
}

class UserNotifier {
  constructor(private channels: Channel[]) {}
  notify(user: User, message: string) {
    for (const c of this.channels) c.send(user, message);
  }
}
```

Adding a channel is now one new class plus one entry in the list you pass to `UserNotifier`, wherever you wire dependencies. No other file changes.

### Step 2: Slim down `UserService`

```typescript
class UserService {
  constructor(
    private db: Db,
    private notifier: UserNotifier,
    private auditLog: AuditLog,
    private securityService: SecurityService,
    private sessionService: SessionService,
  ) {}

  updateEmail(userId: string, newEmail: string) {
    this.db.updateUser(userId, { email: newEmail });
    this.notifier.notify(this.db.getUser(userId), 'Email updated');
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
}
```

Each method now says what is unique to it. The per-event side effects (`revokeTokens`, `killSessions`) stay visible in the method.

### Step 3: Only if rules start to vary, add per-event rules

"Notification rules change" can mean two things:

- **Which channels get which event** (SMS only for security events, say): give `Channel` a `supports(event)` check, or make `notify` take an event type and look up the channel list in one map. Still one place to edit.
- **Many unrelated things must react to each event** (notify, audit, analytics, token revocation): then the Observer pattern fits. `UserService` publishes `EmailChanged` / `PasswordChanged` / `AccountDeactivated`, and notifier, audit and security subscribe. This also removes the audit and security calls from `UserService`.

Don't do this yet. Step 1 already fixes the five-file problem. Observer adds an event bus and indirection that is hard to trace when something breaks. Reach for it when the list of reactions per event grows or differs a lot per event.

## Ruled out

- **Strategy as a full pattern:** `Channel` is already a thin Strategy-shaped interface, but you don't select between channels, you use all of them. A plain list is enough.
- **Facade:** `UserNotifier` looks like one, but its job is removing duplication, not hiding a subsystem.
- **Decorator or Chain of Responsibility per channel:** only worth it if you need to stack behaviors such as retry or rate limiting on a channel, or let one channel stop the rest.

## Trade-offs

- Three small classes and an interface are more files than three inline calls. This pays off because channels are the thing you add repeatedly. With a fixed set of two or three channels that never change, a private `notifyUser(userId, message)` method inside `UserService` (Extract Method alone) would be enough. If the five-file pain is real, go with the classes.
- One call site now controls all channels, so one failing channel can block the rest. Decide on purpose whether `notify` should catch and log per-channel errors, since the original code had the same flaw and nobody noticed.

## Also noticed

- `updateEmail` notifies only the **new** address. For a security-relevant change you usually also want to notify the **old** one. The refactor would make that a one-line change, but it is a behavior change, so do it separately.
- The repeated `this.db.getUser(userId)` is a fresh read for each channel. After Step 1 it is one read per event.
- No dependency here is a refactoring blocker, but make sure tests exist for each of the three methods before Step 1, so you can confirm behavior stays the same.
