# ADR 0001: Tech stack — Expo + Supabase

- **Status:** Accepted
- **Date:** 2026-12-17

## Context

We are building a family app (shopping list, tasks with points, calendar, family management) for one family of six, all on Android phones. Requirements:

- An installable APK on every family member's phone.
- Shared data that updates live (one person adds milk, everyone sees it).
- Hebrew, right-to-left.
- Free to run for now.
- A learning and portfolio project: the stack should be current, in demand, and professional.

## Decision

- **App:** React Native with **Expo** (SDK 58), **Expo Router** for navigation, **TypeScript** in strict mode.
- **Backend:** **Supabase** — managed Postgres, Auth, Realtime, Storage and Edge Functions.
- **Builds:** **EAS Build** to produce the APK, **EAS Update** for over-the-air updates.
- **Environments:** two Supabase projects, `dev` and `prod`. Schema changes are SQL migrations kept in git.
- **No Docker.** Local development runs against the `dev` project in the cloud.

## Alternatives considered

| Option                                         | Why not                                                                                                                   |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| Own backend (Node or .NET) + Postgres on a VPS | Auth, realtime, security and backups would all be built by hand before any feature works. A possible later learning step. |
| Firebase                                       | Document database; we want relational data (families, members, tasks, points) and SQL-level security (RLS).               |
| Flutter                                        | Dart is less useful on the job market than TypeScript.                                                                    |
| Native Kotlin                                  | Slower to build; ties us to Android with no path to iOS.                                                                  |
| Supabase locally in Docker                     | Rejected by choice; two cloud projects give the same dev/prod separation.                                                 |

## Consequences

- One language (TypeScript) across the app and Edge Functions.
- Security lives in the database (Row Level Security), so every table needs policies and tests.
- Free tier limits: 2 active projects (exactly dev + prod), no automatic backups (we add our own), and inactive projects pause after a week (only affects `dev`).
- Native modules such as Google Sign-In require a development build instead of Expo Go.
