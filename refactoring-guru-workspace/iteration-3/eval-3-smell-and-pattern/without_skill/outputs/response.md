# Refactoring the notification code

## What's wrong

- **Shotgun surgery.** Every new channel means editing every method in `UserService`, and probably other files that copy the same fan-out. Knowledge of "which channels exist" is duplicated.
- **Duplicated code.** The same four-line block (email, SMS, push, audit) is pasted in each method.
- **`UserService` does too much.** It handles persistence, notification policy, channel delivery, and security side effects. It also knows every concrete channel service (low cohesion, high coupling).
- **Inconsistent behavior hides in the copies.** `updateEmail` sends the email to the new address, while the others read it from the DB. It also re-fetches the user on every call. Copy-paste is already drifting, which is why rule changes break things.
- **Primitive messages.** Strings like `'Email updated'` are scattered literals, with no named event.

## Fix: Observer (events) plus Strategy (channels)

Name the domain events. Put each channel behind one interface. Have one notifier fan out. `UserService` only publishes events.

```typescript
// 1. Domain events
type UserEvent =
  | { type: 'EmailChanged'; userId: string }
  | { type: 'PasswordChanged'; userId: string }
  | { type: 'AccountDeactivated'; userId: string };

// 2. One interface per channel (Strategy)
interface NotificationChannel {
  send(user: User, message: string): void;
}

class EmailChannel implements NotificationChannel {
  constructor(private email: EmailService) {}
  send(user: User, msg: string) { this.email.send(user.email, msg); }
}
class SmsChannel implements NotificationChannel {
  constructor(private sms: SmsService) {}
  send(user: User, msg: string) { this.sms.send(user.phone, msg); }
}
class PushChannel implements NotificationChannel {
  constructor(private push: PushService) {}
  send(user: User, msg: string) { this.push.notify(user.id, msg); }
}

// 3. Rules live in one place
const messages: Record<UserEvent['type'], string> = {
  EmailChanged: 'Email updated',
  PasswordChanged: 'Password changed',
  AccountDeactivated: 'Account deactivated',
};

class Notifier {
  constructor(private channels: NotificationChannel[], private db: Db) {}
  handle(e: UserEvent) {
    const user = this.db.getUser(e.userId);
    for (const c of this.channels) c.send(user, messages[e.type]);
  }
}

// 4. Audit and security are just other subscribers
class AuditSubscriber {
  constructor(private log: AuditLog) {}
  handle(e: UserEvent) { this.log.write(`User ${e.userId}: ${e.type}`); }
}
class SessionSecuritySubscriber {
  constructor(private security: SecurityService, private sessions: SessionService) {}
  handle(e: UserEvent) {
    if (e.type === 'PasswordChanged') this.security.revokeTokens(e.userId);
    if (e.type === 'AccountDeactivated') this.sessions.killSessions(e.userId);
  }
}

// 5. A tiny bus
class EventBus {
  private subs: { handle(e: UserEvent): void }[] = [];
  subscribe(s: { handle(e: UserEvent): void }) { this.subs.push(s); }
  publish(e: UserEvent) { this.subs.forEach(s => s.handle(e)); }
}

// 6. UserService is now thin
class UserService {
  constructor(private db: Db, private bus: EventBus) {}

  updateEmail(userId: string, newEmail: string) {
    this.db.updateUser(userId, { email: newEmail });
    this.bus.publish({ type: 'EmailChanged', userId });
  }
  updatePassword(userId: string, newPassword: string) {
    this.db.updateUser(userId, { password: hash(newPassword) });
    this.bus.publish({ type: 'PasswordChanged', userId });
  }
  deactivateAccount(userId: string) {
    this.db.updateUser(userId, { active: false });
    this.bus.publish({ type: 'AccountDeactivated', userId });
  }
}

// Composition root
const bus = new EventBus();
bus.subscribe(new Notifier([new EmailChannel(e), new SmsChannel(s), new PushChannel(p)], db));
bus.subscribe(new AuditSubscriber(log));
bus.subscribe(new SessionSecuritySubscriber(security, sessions));
```

## Result

- **New channel (e.g. Slack):** write one class, add one line in the composition root. Nothing else changes.
- **New event:** add one union member and one message. TypeScript's `Record` type forces you to fill in the message.
- **Rule changes** (e.g. "no SMS for deactivation"): change one place. Either filter in `Notifier` or give channels a `supports(event)` method.
- **Testing:** inject fake channels and assert on calls. `UserService` tests need only a fake bus.

## Trade-offs and things to decide

- **Ordering and atomicity.** Today, if the DB write succeeds but SMS throws, the audit log and token revocation never run. With a bus, decide explicitly. Security steps (revoke tokens, kill sessions) should probably run synchronously and must not be skipped. Notifications can be best-effort or queued, with errors caught per subscriber.
- **Sync vs async.** The bus above is synchronous. For real delivery, make notifications async or put them on a queue and use an outbox so events survive a crash.
- **Per-user preferences.** If users can opt out of channels, add that check in `Notifier` or in each channel, in one place.
- **Don't over-build.** If you only ever have these three channels and three events, step 1 (extract a single `notify(user, message)` helper) already removes most of the duplication. Go to the full event bus when the rules start varying per event or channel.

## Suggested order

1. Extract `notifyAll(userId, message)` and make all three methods call it. This is a safe, small commit.
2. Introduce the `NotificationChannel` interface and move the three services behind it.
3. Introduce events and move audit and security into subscribers.
