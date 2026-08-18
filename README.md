# Websprint-ADR — Cohort PCCOE

A college social network + community platform + messaging app for PCCOE (clone of `cohortpccoe.in`). Hackathon project.

## Stack

- **Next.js 16** (App Router, TypeScript, Turbopack) + Tailwind CSS v4 + shadcn/ui
- **Supabase** — auth (college email), PostgreSQL, storage
- **Agora Chat SDK** — realtime 1-to-1 messaging (typing, presence, read receipts)
- **TomTom Maps** (`@tomtom-org/maps-sdk`) — interactive campus map + search/geocoding
- **Feed ranking** — rule-based scoring (interest match + engagement + recency), no AI

## Getting started

```bash
npm install
npm run dev
```

Copy `.env.example` values into `.env.local`:

| Variable | Source |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project settings |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase project settings → API |
| `NEXT_PUBLIC_AGORA_APP_ID` | Agora console → Chat app |
| `NEXT_PUBLIC_TOMTOM_API_KEY` | my.tomtom.com → SDK key |
| `AGORA_APP_CERTIFICATE` | Agora console → project → Primary Certificate (server-only, never in client code) |

## Google sign-in setup

1. Google Cloud Console → APIs & Services → Credentials → **OAuth client ID** (Web application). Authorized redirect URI: `https://ekppwcbiorsbqhbgacdj.supabase.co/auth/v1/callback`
2. Supabase dashboard → Auth → Providers → **Google**: enable, paste the Client ID + Secret
3. Supabase dashboard → Auth → URL Configuration → **Redirect URLs**: add `http://localhost:3000/auth/callback`
4. Sign-in flow is `signInWithGoogle()` → `/auth/callback` → session cookies. See `src/lib/auth/google.ts` (one-way contract: Google profile is read-only, never written back).

## Scripts

- `npm run dev` — dev server
- `npm run lint` — ESLint
- `npm run build` — production build + type check

## Structure

```
src/
├── app/
│   ├── (auth)/login, signup     # auth pages
│   ├── (main)/home              # authenticated app shell (left/right sidebar)
│   └── layout.tsx               # root layout: theme + chat + toast providers
├── components/
│   ├── layout/                  # LeftSidebar, RightSidebar
│   ├── map/                     # CampusMap (TomTom Maps SDK wrapper)
│   └── ui/                      # shadcn/ui components
├── lib/
│   ├── supabase/                # browser + server clients
│   └── recommendation.ts        # feed scoring (no AI)
├── providers/                   # ChatProvider (Agora), ThemeProvider
└── proxy.ts                     # session refresh + route protection (Next 16 proxy)
```

## Status

Tech-stack initialized. Build phase: database schema, feed, communities, network, messaging UI, disappearing messages, maps, calendar, arcade, notifications.