# Refactoring `UserService` notifications

## Diagnosis

- **Shotgun Surgery**: one change (new channel) touches many places. This is your "5 files" pain.
- **Duplicate Code**: the same 3 channel calls are copy-pasted in every method. Each new channel means N edits.
- **Divergent Change**: `UserService` changes for user rules, notification rules, audit and security. Too many reasons to change.
- **Feature Envy / Data Clumps**: each method fetches `email` and `phone` from `db.getUser` to hand to the senders. Channel details leak into the service.
- **Inconsistency bug**: `updateEmail` sends the email to `newEmail` but the SMS to the stored phone. That divergence is the "I break something" source.

## Fix: Strategy per channel + one Notifier (Observer-style fan-out)

Each channel implements one interface. A `Notifier` owns the list. `UserService` only says *what happened*.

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

class Notifier {
    constructor(private channels: NotificationChannel[]) {}
    notify(user: User, message: string) {
        for (const c of this.channels) c.send(user, message);
    }
}
```

`UserService` shrinks:

```typescript
class UserService {
    constructor(
        private db: Db,
        private notifier: Notifier,
        private auditLog: AuditLog,
        private securityService: SecurityService,
        private sessionService: SessionService,
    ) {}

    updateEmail(userId: string, newEmail: string) {
        const user = this.db.updateUser(userId, { email: newEmail }); // returns updated user
        this.notifier.notify(user, 'Email updated');
        this.auditLog.write(`User ${userId} changed email`);
    }

    updatePassword(userId: string, newPassword: string) {
        const user = this.db.updateUser(userId, { password: hash(newPassword) });
        this.notifier.notify(user, 'Password changed');
        this.auditLog.write(`User ${userId} changed password`);
        this.securityService.revokeTokens(userId);
    }

    deactivateAccount(userId: string) {
        const user = this.db.updateUser(userId, { active: false });
        this.notifier.notify(user, 'Account deactivated');
        this.auditLog.write(`User ${userId} deactivated`);
        this.sessionService.killSessions(userId);
    }
}
```

Wire it once at the composition root:

```typescript
const notifier = new Notifier([
    new EmailChannel(emailService),
    new SmsChannel(smsService),
    new PushChannel(pushService),
]);
```

## Result

- **New channel**: one new class plus one line in the composition root. `UserService` is untouched.
- **Rule changes** (who gets what, per-event routing): live in `Notifier`, one place.
- The email/SMS recipient inconsistency is gone: every channel reads from the same `user`.
- Testing: pass a fake `Notifier` or fake channel.

## Optional next steps (only when needed)

- **Per-event routing** (e.g. password change goes to email only): add `supports(event)` to the channel interface, or a rules map `event -> channels`. Add it when the first real rule difference appears, not before.
- **Audit and security as subscribers**: if `UserService` still grows, publish domain events (`EmailChanged`, `PasswordChanged`, `AccountDeactivated`) and let notifier, audit and security subscribe (full Observer). That removes the last Divergent Change. It costs an event bus, so skip it for three methods.
- **Failure isolation**: wrap each `c.send` in try/catch so a failing SMS does not block push. Decide on retry or queue behaviour at the same time.

## Order of work

1. Add the interface and channels, and make `Notifier` call them.
2. Replace the three call blocks in one method, run tests, repeat for the others.
3. Remove the direct service dependencies from `UserService`.
