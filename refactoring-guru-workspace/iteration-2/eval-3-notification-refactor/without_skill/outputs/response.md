## Diagnosis

Two smells cause your pain:

- **Shotgun surgery**: one change (new channel) touches every method, because each method hard-codes the full channel list.
- **Feature envy / SRP violation**: `UserService` knows how to talk to email, SMS, and push. It also decides who gets notified, and it handles audit and security side effects.

There is also hidden duplication. `Account deactivated`, `Password changed`, and so on are repeated per channel. `db.getUser` is called repeatedly. The email case is subtly different: it sends to `newEmail`, not the stored address.

## Fix: Observer (domain events) plus Strategy (channels)

1. `UserService` does its job and publishes an event.
2. A `Notifier` fans out to channel strategies.
3. Audit and security reactions subscribe separately.

```typescript
// 1. Channel abstraction: one implementation per channel
interface NotificationChannel {
    send(user: User, message: string): Promise<void> | void;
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

// 2. Fan-out: the ONLY place that knows the channel list
class Notifier {
    constructor(private channels: NotificationChannel[]) {}
    async notify(user: User, message: string) {
        await Promise.allSettled(this.channels.map(c => c.send(user, message)));
    }
}

// 3. Events
type UserEvent =
    | { type: 'email.changed'; user: User }
    | { type: 'password.changed'; user: User }
    | { type: 'account.deactivated'; user: User };

// 4. Rules live in one table
const messages: Record<UserEvent['type'], string> = {
    'email.changed': 'Email updated',
    'password.changed': 'Password changed',
    'account.deactivated': 'Account deactivated',
};

// 5. Subscribers
class NotificationSubscriber {
    constructor(private notifier: Notifier) {}
    handle(e: UserEvent) { return this.notifier.notify(e.user, messages[e.type]); }
}
class AuditSubscriber {
    constructor(private log: AuditLog) {}
    handle(e: UserEvent) { this.log.write(`User ${e.user.id}: ${e.type}`); }
}
class SecuritySubscriber {
    constructor(private security: SecurityService, private sessions: SessionService) {}
    handle(e: UserEvent) {
        if (e.type === 'password.changed') this.security.revokeTokens(e.user.id);
        if (e.type === 'account.deactivated') this.sessions.killSessions(e.user.id);
    }
}

// 6. UserService shrinks to its real job
class UserService {
    constructor(private db: Db, private events: EventBus<UserEvent>) {}

    updateEmail(userId: string, newEmail: string) {
        const user = this.db.updateUser(userId, { email: newEmail });
        this.events.publish({ type: 'email.changed', user });
    }
    updatePassword(userId: string, newPassword: string) {
        const user = this.db.updateUser(userId, { password: hash(newPassword) });
        this.events.publish({ type: 'password.changed', user });
    }
    deactivateAccount(userId: string) {
        const user = this.db.updateUser(userId, { active: false });
        this.events.publish({ type: 'account.deactivated', user });
    }
}

// Composition root: the only wiring
const notifier = new Notifier([new EmailChannel(email), new SmsChannel(sms), new PushChannel(push)]);
bus.subscribe(new NotificationSubscriber(notifier));
bus.subscribe(new AuditSubscriber(auditLog));
bus.subscribe(new SecuritySubscriber(security, sessions));
```

`EventBus` can be about 10 lines (a list of handlers and a `publish` loop), or use Node's `EventEmitter`.

## What this buys you

| Before | After |
|---|---|
| New channel = edit every method (5 files) | New channel = 1 new class plus 1 line in the composition root |
| New event = copy 3 channel calls | New event = 1 line in `messages` plus 1 `publish` |
| Rule change = hunt across methods | Rules in `messages`, `SecuritySubscriber`, or `Notifier` |
| Audit or security forgotten in a new method | Subscribers react to every event, so the method can't forget them |

## Things to decide

- **Email-changed target.** The original sends the email notice to `newEmail`. With `user` fetched after the update, that still holds. If you also want to warn the old address (a common security practice), put `oldEmail` in the event payload.
- **Sync vs async.** The sync version above is fine to start. If you want reliability (retries, no lost notifications on crash), move to an outbox table and a worker. Don't build it until you need it.
- **Failure isolation.** `Promise.allSettled` means a failing SMS provider doesn't block email or the DB write. Log rejected results.
- **Per-user preferences.** If users opt out of SMS, filter in `Notifier` (or give each channel a `supports(user, event)` method). That is still one place.
- **Security side effects** (revoking tokens, killing sessions) are arguably correctness, not notifications. If they must never be skipped, call them directly in `UserService` and keep only notifications and audit as subscribers.

## Order of work

1. Add tests around the three current methods, to pin behavior.
2. Extract `Notifier` and channels. Call it from the existing methods and delete the triple calls.
3. Add the events and subscribers, then move audit and security out.
4. Remove the now-unused service dependencies from `UserService`.

Do it in small steps and run the tests after each one.
