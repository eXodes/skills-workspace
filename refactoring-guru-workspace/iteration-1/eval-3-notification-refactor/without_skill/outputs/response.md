## Diagnosis

`UserService` knows every channel, and every operation repeats the same fan-out. That is **shotgun surgery** (new channel means edits in every method) plus **duplicated code** and a **Single Responsibility** violation (user updates and notification delivery mixed). Note also that email in `updateEmail` goes to the *new* address, while the others go to the stored one. That is a rule hiding inside copy-paste.

## Refactor: Observer / event-driven + Strategy per channel

1. `UserService` does its domain work and publishes one event.
2. Channels are small classes behind one interface.
3. A notifier fans out. Adding a channel means one new class and one registration line.

```typescript
// Events: what happened, not who gets told
type UserEvent =
  | { type: 'email.changed'; userId: string; newEmail: string }
  | { type: 'password.changed'; userId: string }
  | { type: 'account.deactivated'; userId: string };

// Channel strategy
interface NotificationChannel {
  send(user: User, message: string): Promise<void> | void;
}

class EmailChannel implements NotificationChannel {
  constructor(private email: EmailService) {}
  send(user: User, message: string) { return this.email.send(user.email, message); }
}
class SmsChannel implements NotificationChannel {
  constructor(private sms: SmsService) {}
  send(user: User, message: string) { return this.sms.send(user.phone, message); }
}
class PushChannel implements NotificationChannel {
  constructor(private push: PushService) {}
  send(user: User, message: string) { return this.push.notify(user.id, message); }
}

// Rules live in ONE place: event -> message
const messages: Record<UserEvent['type'], string> = {
  'email.changed': 'Email updated',
  'password.changed': 'Password changed',
  'account.deactivated': 'Account deactivated',
};

class Notifier {
  constructor(private channels: NotificationChannel[], private users: UserRepo) {}

  async handle(event: UserEvent) {
    const user = this.users.get(event.userId);
    const message = messages[event.type];
    // one failing channel must not block the others
    await Promise.allSettled(this.channels.map(c => c.send(user, message)));
  }
}
```

Subscribers for the non-notification side effects:

```typescript
class AuditLogger {
  constructor(private log: AuditLog) {}
  handle(e: UserEvent) { this.log.write(`User ${e.userId} ${e.type}`); }
}
class TokenRevoker {
  constructor(private security: SecurityService) {}
  handle(e: UserEvent) { if (e.type === 'password.changed') this.security.revokeTokens(e.userId); }
}
class SessionKiller {
  constructor(private sessions: SessionService) {}
  handle(e: UserEvent) { if (e.type === 'account.deactivated') this.sessions.killSessions(e.userId); }
}
```

`UserService` shrinks to:

```typescript
class UserService {
  constructor(private db: UserRepo, private events: EventBus) {}

  updateEmail(userId: string, newEmail: string) {
    this.db.updateUser(userId, { email: newEmail });
    this.events.publish({ type: 'email.changed', userId, newEmail });
  }

  updatePassword(userId: string, newPassword: string) {
    this.db.updateUser(userId, { password: hash(newPassword) });
    this.events.publish({ type: 'password.changed', userId });
  }

  deactivateAccount(userId: string) {
    this.db.updateUser(userId, { active: false });
    this.events.publish({ type: 'account.deactivated', userId });
  }
}
```

Wiring (composition root, the only place that lists channels):

```typescript
const notifier = new Notifier([new EmailChannel(email), new SmsChannel(sms), new PushChannel(push)], users);
bus.subscribe(e => notifier.handle(e));
bus.subscribe(e => auditLogger.handle(e));
bus.subscribe(e => tokenRevoker.handle(e));
bus.subscribe(e => sessionKiller.handle(e));
```

`EventBus` can be a ~10-line class with `subscribe` and `publish`, or Node's `EventEmitter`. Don't pull in a library for this.

## What this fixes

- **New channel (e.g. Slack):** one class plus one line in wiring. Zero edits to `UserService`.
- **Rule changes:** message text and routing are in `messages` / `Notifier`, not copy-pasted three times.
- **Breakage:** each piece is testable alone. Test `Notifier` with fake channels, `UserService` with a fake bus.

## Behavior to decide, not lose

- **Email-change recipient:** the original sends the email to the *new* address and SMS to the stored phone. With the version above, `email.changed` goes to the user's current record. Since the DB is already updated, that equals the new address, so behavior is preserved, but add a test pinning it.
- **Security actions must not be best-effort.** Revoking tokens and killing sessions are core to the operation, not notifications. If you want them guaranteed, call them directly in `UserService` (or run them synchronously before publishing) rather than via a fire-and-forget subscriber. Treat them differently from notifications.
- **Sync vs async and failures:** original code would throw and abort midway if SMS failed. `Promise.allSettled` isolates failures. Log rejected results so they are not silent.
- **Per-user preferences** (opt-out of SMS, etc.): later, add `supports(event, user)` to `NotificationChannel` and filter in `Notifier`. Don't build it until needed.
- **Reliability:** if a crash between the DB write and publish matters, use an outbox table. Overkill unless notifications are critical.

## Order of work

1. Add characterization tests for the three methods against the current code.
2. Extract `Notifier` and the channel classes, call `notifier.handle` from `UserService` directly (no bus yet).
3. Move audit/token/session into subscribers or keep direct calls, per the note above.
4. Introduce the bus only if you really want decoupled subscribers. A direct `notifier.notify(event)` call is simpler and already fixes the 5-file problem.
