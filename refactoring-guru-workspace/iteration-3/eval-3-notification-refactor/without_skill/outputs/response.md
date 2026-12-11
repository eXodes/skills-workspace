## Diagnosis

Two problems:

- **Duplicated fan-out.** Every method repeats the same "send to email, SMS, push" block. Adding a channel means editing every method (shotgun surgery).
- **`UserService` knows too much.** It does persistence, notification delivery, auditing and security side effects. It depends on every channel directly, so any rule change risks breaking unrelated code.

Notice the copy-paste is already drifting: `updateEmail` sends the email to `newEmail` but SMS to the stored phone, and the others re-fetch the user for each channel.

## Fix: Observer (domain events) plus Strategy for channels

1. `UserService` does its core work and publishes an event.
2. A `Notifier` fans the event out to a list of `NotificationChannel` implementations.
3. Adding a channel means writing one class and registering it. No existing file changes.

```typescript
// --- events ---
type UserEvent =
  | { type: 'email.changed';        userId: string }
  | { type: 'password.changed';     userId: string }
  | { type: 'account.deactivated';  userId: string };

// --- channel abstraction (Strategy) ---
interface NotificationChannel {
  send(user: User, message: string): Promise<void> | void;
}

class EmailChannel implements NotificationChannel {
  constructor(private email: EmailService) {}
  send(user: User, msg: string) { return this.email.send(user.email, msg); }
}
class SmsChannel implements NotificationChannel {
  constructor(private sms: SmsService) {}
  send(user: User, msg: string) { return this.sms.send(user.phone, msg); }
}
class PushChannel implements NotificationChannel {
  constructor(private push: PushService) {}
  send(user: User, msg: string) { return this.push.notify(user.id, msg); }
}

// --- single place for "who gets what" ---
const messages: Record<UserEvent['type'], string> = {
  'email.changed': 'Email updated',
  'password.changed': 'Password changed',
  'account.deactivated': 'Account deactivated',
};

class UserNotifier {
  constructor(private channels: NotificationChannel[], private db: Db) {}

  async notify(event: UserEvent) {
    const user = this.db.getUser(event.userId);          // fetched once, after the update
    // allSettled: one failing channel must not block the others
    await Promise.allSettled(
      this.channels.map(c => c.send(user, messages[event.type]))
    );
  }
}

// --- other reactions as separate listeners (Observer) ---
interface UserEventListener { handle(e: UserEvent): void | Promise<void>; }

class AuditListener implements UserEventListener {
  constructor(private log: AuditLog) {}
  handle(e: UserEvent) { this.log.write(`User ${e.userId}: ${e.type}`); }
}
class SecurityListener implements UserEventListener {
  constructor(private security: SecurityService, private sessions: SessionService) {}
  handle(e: UserEvent) {
    if (e.type === 'password.changed')    this.security.revokeTokens(e.userId);
    if (e.type === 'account.deactivated') this.sessions.killSessions(e.userId);
  }
}

class EventBus {
  constructor(private listeners: UserEventListener[]) {}
  async publish(e: UserEvent) { for (const l of this.listeners) await l.handle(e); }
}

// --- UserService now only does user things ---
class UserService {
  constructor(private db: Db, private events: EventBus) {}

  updateEmail(userId: string, newEmail: string) {
    this.db.updateUser(userId, { email: newEmail });
    return this.events.publish({ type: 'email.changed', userId });
  }
  updatePassword(userId: string, newPassword: string) {
    this.db.updateUser(userId, { password: hash(newPassword) });
    return this.events.publish({ type: 'password.changed', userId });
  }
  deactivateAccount(userId: string) {
    this.db.updateUser(userId, { active: false });
    return this.events.publish({ type: 'account.deactivated', userId });
  }
}

// --- composition root: the only place that changes when you add a channel ---
const notifier = new UserNotifier(
  [new EmailChannel(emailService), new SmsChannel(smsService), new PushChannel(pushService)],
  db,
);
const bus = new EventBus([
  { handle: e => notifier.notify(e) },
  new AuditListener(auditLog),
  new SecurityListener(securityService, sessionService),
]);
const users = new UserService(db, bus);
```

## What you get

| Before | After |
|---|---|
| New channel touches every method | New channel = 1 class + 1 line in the composition root |
| New event touches the fan-out everywhere | New event = 1 union member + 1 message entry |
| Security side effects mixed in with notifications | Isolated in `SecurityListener` |
| Notification logic untestable without the whole service | Test each channel and listener alone with fakes |

## Things to decide

- **Ordering and failure.** I kept the bus sequential and made channels failure-isolated. Revoking tokens on a password change is security-critical. If you can't tolerate it being skipped, run `SecurityListener` first, or keep it as a direct call in `UserService`. Don't hide it behind best-effort delivery.
- **Per-user preferences.** Once users opt out of SMS, add `supports(user, event)` to `NotificationChannel`, or filter in `UserNotifier`. That is still one place.
- **Different text per channel** (short for SMS, rich for email). Make `messages` a function `(event, channel) => string`, or a template per channel.
- **Don't over-build.** An in-process `EventBus` is enough. Reach for a queue (SQS, BullMQ) only if you need retries or delivery that survives a crash.

## Migration path (safe, incremental)

1. Add characterization tests that assert the current calls on the mocks for each of the three methods.
2. Extract `UserNotifier` and call it from the existing methods. Tests stay green.
3. Move audit and security into listeners.
4. Introduce the event bus and drop the direct dependencies from `UserService`.
