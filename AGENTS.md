<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Auth contract (read before touching auth/UI)

- Google login is the only real sign-in. Flow: `signInWithGoogle()` (`src/lib/auth/google.ts`) → Supabase OAuth → `/auth/callback` (`src/app/auth/callback/route.ts`) → session cookies.
- `getGoogleProfile(session)` in `src/lib/auth/google.ts` is the **one-way contract**: name, picture, email, emailVerified, hostedDomain are read from Google at sign-in. There is **no two-way sync** — never attempt to write back to the Google profile.
- `src/proxy.ts` owns route protection; `PUBLIC_ROUTES` there lists pages that work without a session. Auth pages also redirect signed-in users to `/home`.
- Session state is read with `createClient()` from `src/lib/supabase/server.ts` (server) or `src/lib/supabase/client.ts` (browser). Mock data (`localStorage` `cohort_active_user`, `src/lib/constants.ts`) is demo fallback — do not remove it; the demo judge flow depends on it.
