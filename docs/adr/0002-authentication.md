# ADR 0002: Authentication and sessions

- **Status:** Accepted
- **Date:** 2026-12-17

## Context

Only family members may see the family's data. Users range from teenagers to parents, so sign-in must be simple. The service must stay free.

## Decision

1. **Google sign-in only.** Native Google Sign-In on Android; the Google ID token is exchanged for a Supabase session (`signInWithIdToken`). No passwords stored by us.
2. **Asymmetric JWT signing.** Supabase signs access tokens with a private key; the public key is published as a JWKS (JSON Web Key Set). Anyone can verify a token, nobody without the private key can forge one. Edge Functions verify tokens against the JWKS.
3. **Re-login every 30 days.** Supabase's built-in session time-box is a paid feature, so we enforce it ourselves: a database function checks the age of the current session (via the `session_id` claim in the JWT) and Row Level Security denies access when it is older than 30 days. The app then signs the user out and asks them to sign in again. _To be verified on the `dev` project before relying on it._
4. **No MFA of our own.** We rely on the security of each member's Google account (including Google's 2-step verification). Revisit if the app is opened to other families.
5. **Joining by invitation only.** An admin creates an invite: a random, single-use code that expires, optionally locked to an email address. Invites are created and redeemed in an Edge Function, never directly from the app.
6. **Roles enforced in the database.** `admin` and `member` permissions are checked by RLS policies, not by hiding buttons in the UI.
7. **Session storage.** Sessions are stored on the device with `expo-secure-store` (encrypted).

## Alternatives considered

| Option                               | Why not                                                                                                           |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------- |
| Email one-time codes                 | Google is simpler for everyone in the family, who all have Google accounts.                                       |
| Supabase session time-box (Pro plan) | Costs money; the RLS check gives the same server-side guarantee for free.                                         |
| TOTP MFA every 90 days               | Needs an authenticator app for every member; real friction for little gain over Google's own 2-step verification. |
| Shared symmetric JWT secret          | Whoever holds the secret can mint tokens; asymmetric keys remove that risk.                                       |

## Consequences

- Requires a Google Cloud project with OAuth client IDs (Android + Web).
- Google Sign-In is a native module, so we use a development build.
- Every table needs RLS policies, including the 30-day session check, and tests that prove another family's data is unreachable.
