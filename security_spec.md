# Security Specification — BharatBus Full-Stack

## 1. Data Invariants
1. **Identity & RBAC**: A user can only create and edit their own `/users/{uid}` document. Only a verified admin (`arnavanand040@gmail.com` with `email_verified == true` or a user doc with `role == 'admin'`) can list users or change any user's `role`.
2. **Route & Fare Authority**: `/routes/{routeId}` schedules, base fares, surge multipliers, and live GPS telemetry are publicly readable but writable strictly by admins.
3. **Atomic Seat Reservations**: A seat reservation under `/routes/{routeId}/bookedSeats/{seatKey}` must reference an existing route, match the authenticated caller's `userId`, and pair with a booking created in the same batch (`existsAfter`).
4. **Booking Ownership & Terminal Lock**: A passenger can only read, list, create, or cancel their own `/bookings/{pnr}`. Once `CANCELLED` or `COMPLETED`, non-admins cannot mutate the booking further.
5. **PII Isolation on Alerts**: Public users can read `DELAY` operational alerts; `SOS` alerts containing passenger GPS coordinates are strictly restricted to the raising user or an admin.

## 2. Dirty Dozen Malicious Payloads (All Must Fail with PERMISSION_DENIED)
1. **Self-Admin Privilege Escalation (create)**: Regular user creates `/users/u1` with `{ role: "admin" }`.
2. **Self-Admin Privilege Escalation (update)**: Regular user updates `/users/u1` changing `role` from `"user"` to `"admin"`.
3. **Email Spoofing**: Unverified token (`email: "arnavanand040@gmail.com", email_verified: false`) attempts admin route write.
4. **Shadow Field Injection**: User creates `/bookings/BB123456` with extra field `{ isRefundApproved: true }`.
5. **Cross-User Booking Read**: User A attempts `get` on User B's `/bookings/BB999999`.
6. **Blanket Booking List**: Regular user attempts unbounded `list` query on `/bookings` without `where('userId', '==', uid)`.
7. **Unauthorized Route Modification**: Regular user attempts to update `surgeMultiplier` or `baseFare` on `/routes/r1`.
8. **Seat Ownership Spoof**: User A creates `/routes/r1/bookedSeats/2026-12-25_L1` with `userId: "userB"`.
9. **Terminal State Bypass**: Regular user updates a `CANCELLED` booking back to `CONFIRMED`.
10. **Client Timestamp Tampering**: User creates `/bookings/BB777777` with backdated `createdAt` not equal to `request.time`.
11. **Oversized ID Poisoning**: Attacker writes `/alerts/<200-char-invalid-id>` with symbols or excessive length.
12. **SOS PII Leak**: User B attempts `get` on User A's `/alerts/sos_123` (`type: "SOS"`).
