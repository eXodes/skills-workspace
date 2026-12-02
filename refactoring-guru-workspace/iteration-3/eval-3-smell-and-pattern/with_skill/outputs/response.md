## Diagnosis

Two smells, one cause: the "what to tell the user" rule is copy-pasted into every method.

## Duplicate Code + Shotgun Surgery — significant
**Where:** the email/SMS/push/audit block repeated in `updateEmail`, `updatePassword`, `deactivateAccount` (and the other 2 files you touch).
**Why it matters:** a new channel or rule change means editing every copy. Miss one and behavior silently diverges. That is your "I break something".
**Fix:** consolidate the block into one place (Extract Method, then Move Method into its own class).

## Divergent Change / Large Class — moderate
**Where:** `UserService`. It persists users, picks channels, formats messages, audits and revokes tokens or kills sessions. It changes for unrelated reasons (channel list, security policy, user storage).
**Fix:** Extract Class. Notification fan-out leaves `UserService`.

## Feature Envy / Message Chains — minor
`this.db.getUser(userId).phone` repeated, with a DB read each time. Fetch the user once, or let the notifier resolve contact details.

## Recommended design: Extract Class, then Observer

**Step 1. Refactor (Extract Method + Extract Class).** One `UserNotifier` owns "tell the user something happened".

**Step 2. Pattern (Observer).** Channels become subscribers. `UserService` publishes an event and does not know who listens.

```typescript
interface NotificationChannel {
  send(user: User, message: string): void;
}

class EmailChannel implements NotificationChannel { /* emailService.send(user.email, msg) */ }
class SmsChannel   implements NotificationChannel { /* smsService.send(user.phone, msg) */ }
class PushChannel  implements NotificationChannel { /* pushService.notify(user.id, msg) */ }

class UserNotifier {
  constructor(private channels: NotificationChannel[]) {}
  notify(user: User, message: string) {
    this.channels.forEach(c => c.send(user, message));
  }
}

class UserService {
  constructor(private db: Db, private notifier: UserNotifier,
              private auditLog: AuditLog) {}

  updateEmail(userId: string, newEmail: string) {
    this.db.updateUser(userId, { email: newEmail });
    this.afterChange(userId, 'Email updated', 'changed email');
  }

  updatePassword(userId: string, newPassword: string) {
    this.db.updateUser(userId, { password: hash(newPassword) });
    this.afterChange(userId, 'Password changed', 'changed password');
    this.securityService.revokeTokens(userId);
  }

  deactivateAccount(userId: string) {
    this.db.updateUser(userId, { active: false });
    this.afterChange(userId, 'Account deactivated', 'deactivated');
    this.sessionService.killSessions(userId);
  }

  private afterChange(userId: string, message: string, audit: string) {
    this.notifier.notify(this.db.getUser(userId), message); // one read
    this.auditLog.write(`User ${userId} ${audit}`);
  }
}
```

Adding a channel is now one new class plus one line in composition. `UserService` is untouched.

Note: `updateEmail` originally sent the email to the *new* address. The fresh `getUser` read now returns the new address too, so this is preserved. Verify with a test.

## Next level (only if rules grow)

If rules start varying per event ("password change skips push", "deactivation is email-only"), give each event a typed payload and let each channel subscribe to the events it cares about. That is full Observer with an event bus. Do it when a second rule actually appears.

The security side effects (`revokeTokens`, `killSessions`) are a different concern from notification. Leave them explicit in each method for now. They are not duplicated, and hiding them behind events makes the flow harder to follow. Don't over-apply the pattern.

## Watch out for
- Observer pitfalls: subscribers fire in no guaranteed order, and a failing channel can break the others. Wrap each `send` in try/catch so SMS failure does not block push.
- Trade-off: a plain list of channels (as above) is simpler than a full event bus. Start there.
- Other issue: the notification fires after `db.updateUser` with no transaction or failure handling. A failed send should not roll back the update, so consider an outbox or queue later.

---
**Reference files read:** `references/code-smells.md` (searched Shotgun Surgery, Divergent Change), `references/design-patterns.md` (Observer, Mediator), `references/pattern-selection-guide.md` (notification section).
