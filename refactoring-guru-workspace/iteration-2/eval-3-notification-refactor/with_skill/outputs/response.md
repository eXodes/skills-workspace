## Shotgun Surgery + Duplicate Code (significant)
**Where:** `updateEmail`, `updatePassword`, `deactivateAccount`
**Why it hurts:** the same "email, SMS, push" fan-out is pasted into every method. A new channel means editing every method (and every future one). A rule change ("no SMS for password changes") means finding every copy, and missing one is the breakage you see.
**Fix:** a short chain of named techniques, then one small pattern at the end.

### Step 1. Extract Method
Pull the fan-out into one method. Behavior stays identical. Run tests.

```typescript
private notifyUser(userId: string, message: string) {
    const user = this.db.getUser(userId);   // one lookup instead of two per call
    this.emailService.send(user.email, message);
    this.smsService.send(user.phone, message);
    this.pushService.notify(userId, message);
}

deactivateAccount(userId: string) {
    this.db.updateUser(userId, { active: false });
    this.notifyUser(userId, 'Account deactivated');
    this.auditLog.write(`User ${userId} deactivated`);
    this.sessionService.killSessions(userId);
}
```

`updateEmail` is the one subtle case. It sends to `newEmail` directly. After `updateUser` the DB already holds `newEmail`, so `getUser` returns the same address. Check this against your DB layer (read-your-writes, caching) before relying on it.

### Step 2. Extract Class
`notifyUser` knows about three services, and `UserService` now has two jobs: account changes and notification delivery. Move it out (Divergent Change is the smell here).

```typescript
class UserNotifier {
    constructor(private channels: NotificationChannel[], private db: Db) {}

    notify(userId: string, message: string) {
        const user = this.db.getUser(userId);
        for (const channel of this.channels) channel.send(user, message);
    }
}
```

`UserService` now takes a `UserNotifier` and calls `this.notifier.notify(userId, 'Password changed')`.

### Step 3. Strategy (one interface, three real implementations)
The channels differ only in how they deliver, and you add them regularly. That is a genuine fit, not ceremony.

```typescript
interface NotificationChannel {
    send(user: User, message: string): void;
}

class EmailChannel implements NotificationChannel {
    constructor(private svc: EmailService) {}
    send(user: User, message: string) { this.svc.send(user.email, message); }
}
class SmsChannel implements NotificationChannel { /* svc.send(user.phone, message) */ }
class PushChannel implements NotificationChannel { /* svc.notify(user.id, message) */ }

// composition root
new UserNotifier([new EmailChannel(email), new SmsChannel(sms), new PushChannel(push)], db);
```

Adding a channel is now one new class plus one entry in the list. No edit to `UserService`, and tests pass a fake channel.

## Handling "notification rules change"
Right now the rule is "everything goes to every channel", so the list above is enough. When rules start to differ per event, make the rule data instead of code. For example, pass the allowed channels per event:

```typescript
type Channel = 'email' | 'sms' | 'push';
this.notifier.notify(userId, 'Password changed', ['email', 'push']);
```

Or keep one table (`event -> channels`) in the notifier. Do not build this until a second rule actually exists.

## Ruled out
- **Observer / domain events** (`UserEmailChanged` published, listeners for notification, audit, token revocation): it is the right next step if `UserService` keeps growing side effects (audit, revoke, kill sessions). It is overkill for three methods today, and it hides the order of effects. Revisit if you reach about 6+ operations.
- **Decorator or Chain of Responsibility** for channels: you need all channels to fire, not wrapping or early exit.
- **Facade:** it would just rename the duplicated block without removing the per-channel knowledge.

## Trade-offs
- Three channel classes and a notifier replace three duplicated blocks. Worth it at your rate of change. If you added a channel once a year, Step 1 alone would be enough.
- One channel failing (SMS down) currently stops later ones, and the audit log write never runs. Decide deliberately whether to catch per channel inside `UserNotifier`. That is a behavior change, so do it as a separate commit after the refactor.

## Also noticed
- `updatePassword` and `deactivateAccount` do security steps (`revokeTokens`, `killSessions`) after notifying. If notification throws, tokens stay live. Consider moving security steps before notification.
- The three methods share a shape (update, notify, audit, side effect). Resist a generic template method for now. Three differing steps are not enough duplication to justify it.

**Order of work:** Step 1, test, Step 2, test, Step 3, test. Each step is a safe stop.
