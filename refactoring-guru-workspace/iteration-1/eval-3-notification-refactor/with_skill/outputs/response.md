## Shotgun Surgery + Duplicate Code (significant)

**Where:** `UserService.updateEmail`, `updatePassword`, `deactivateAccount`

**Why it hurts:** The same four-line block (email, SMS, push, audit) is pasted into every method. Adding a channel means editing every method, and every future method must remember to paste the block. Changing a rule (who gets SMS, what the wording is) means finding every copy, and that is where things break. `UserService` also knows about three concrete channel services, so it changes for unrelated reasons (Divergent Change).

**Fix:** Four small steps. Run tests after each one.

1. **Extract Method.** The fan-out is identical in all three methods, so pull it into one method:

   ```typescript
   private notifyUser(userId: string, message: string) {
       const user = this.db.getUser(userId);
       this.emailService.send(user.email, message);
       this.smsService.send(user.phone, message);
       this.pushService.notify(userId, message);
   }
   ```

   This alone removes the copy-paste. Adding a channel now touches one method instead of three. It also removes the repeated `getUser` calls. Note one behavior to preserve or fix on purpose: `updateEmail` currently sends to `newEmail` without re-reading, while the others read from the db. After `updateUser` they should agree, but check that your db layer is not eventually consistent.

2. **Extract Interface, then Extract Class.** Give the channels one shape and move the fan-out out of `UserService`:

   ```typescript
   interface NotificationChannel {
       send(user: User, message: string): void;
   }

   class EmailChannel implements NotificationChannel {
       constructor(private email: EmailService) {}
       send(user: User, message: string) { this.email.send(user.email, message); }
   }
   // SmsChannel, PushChannel: same shape, each wrapping its existing service

   class UserNotifier {
       constructor(private channels: NotificationChannel[]) {}
       notify(user: User, message: string) {
           for (const c of this.channels) c.send(user, message);
       }
   }
   ```

   The channel list is built once, where you wire up dependencies. **Adding a channel is now one new class plus one entry in that list, and `UserService` is untouched.** This is the Strategy pattern in practice: one interchangeable interface, the varying part isolated. It replaces the repetition with composition instead of a conditional.

3. **Keep the rules in one place.** Today the "rules" are implicit: every event goes to every channel. If you really need per-event or per-user rules (security events go to SMS, marketing only to email), put that decision in `UserNotifier` or in each channel's `send` (a channel can skip a user who opted out). Do not spread it back into the service methods. Do not add this until a real rule exists.

4. **Slim down the service methods.** The result:

   ```typescript
   updatePassword(userId: string, newPassword: string) {
       this.db.updateUser(userId, { password: hash(newPassword) });
       this.notifier.notify(this.db.getUser(userId), 'Password changed');
       this.auditLog.write(`User ${userId} changed password`);
       this.securityService.revokeTokens(userId);
   }
   ```

   What differs between the methods (the db change, the message, the extra side effect like `revokeTokens`) stays visible. What was identical is gone.

**Trade-off:** Strategy adds an interface and one class per channel. That is cheap for three channels that you already add to regularly, and it is exactly the change you said hurts. If you only ever had two stable channels, step 1 (Extract Method) alone would be enough.

## What I would not do (yet)

- **Observer / domain events** (`UserEmailChanged`, `PasswordChanged`, with subscribers for notifications, audit and token revocation) would make `UserService` fully unaware of side effects. It is the right next step if more reactions keep piling up (analytics, webhooks, and so on), or if you want those reactions decoupled from the request. With three events and a handful of side effects it adds indirection and unpredictable subscriber order. Revoking tokens on a password change is something you want to happen reliably and in order, so I would keep that one explicit as above.
- **Command / Chain of Responsibility:** no queueing, undo or handler-stopping need here.

## Also noticed

- `auditLog.write` and the security side effects (`revokeTokens`, `killSessions`) run after the notifications go out, and nothing handles a failure in the middle. If SMS throws, the audit entry and token revocation never happen. For `updatePassword` that is a security gap. Do the security-critical steps before notifying, and decide whether a failing channel should be swallowed, logged or retried (the `UserNotifier` loop is the natural place for that, once, for all channels).
- The three update methods repeat the same overall shape (update, notify, audit, extra step). If a fourth and fifth method join them, consider Form Template Method or a small helper. Three is not enough to justify it.
