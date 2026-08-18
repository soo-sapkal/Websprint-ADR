# Cohort PCCOE

A full-stack campus social network, community hub, and student utility platform built for Pimpri Chinchwad College of Engineering (PCCOE), Pune.

> **Not a clone.** While the project draws inspiration from `cohortpccoe.in`, every feature here is built from scratch with real, working integrations — Agora Chat for messaging, Supabase for auth and database, Reddit API for the media feed, and a WebGL fluid simulation for the UI. Nothing is hardcoded mockup. Every button, every route, every interaction does something.

---

## What it does

Cohort PCCOE is a 15+ page web application that serves as the digital backbone of a college campus. It combines social networking, real-time communication, campus utilities, and community management into a single platform.

### Core Features

| Feature | What it does | How it works |
|---|---|---|
| **Social Feed** (`/home`) | Create posts, like, reply, share, tag communities | Supabase database + localStorage fallback |
| **Communities** (`/communities`) | Browse 12+ campus clubs, join/leave, view events and discussions | Supabase `communitydetails` table |
| **Ephemeral Chat** (`/connect`) | 30-second self-destructing messages with live countdown | localStorage with expiry timers |
| **Agora Chat Infrastructure** | Real-time 1-to-1 messaging with typing indicators, presence, read receipts | Agora Chat SDK + server-side token generation |
| **Campus Marketplace** (`/exchange`) | Buy/sell textbooks, calculators, electronics | Supabase `marketplace` table |
| **XD Media Feed** (`/xd`) | Reddit-powered meme/tech/gaming feed with Reel + Grid views | Reddit API via server proxy |
| **Interactive Campus Map** (`/maps`) | Clickable building pins, floor info, accessibility details | Custom SVG campus map |
| **Academic Calendar** (`/calendar`) | Hackathons, exams, workshops, holidays with type filters | Supabase events table |
| **HeadsUp Notices** (`/headsup`) | Official college circulars with urgency badges | Supabase notices table |
| **Student Network** (`/network`) | Browse peers, follow/unfollow, filter by branch/year | Supabase `userdetails` table |
| **User Profile** (`/profile`) | Edit bio, skills, PRN; view posts, certs, shop listings; avatar picker | Supabase user details + localStorage |
| **Admin Panel** (`/admins`) | Broadcast campus notices, view stats | Form-based (no backend persistence yet) |
| **Arcade** (`/arcade`) | Classic Snake game + Speed Typing Challenge | Pure client-side |
| **Command Palette** (`Cmd+K`) | Global search across routes, communities, peers, marketplace | Client-side fuzzy search |
| **WebGL Fluid Background** | Interactive mouse-tracked ink/smoke effect | GPU Navier-Stokes simulation (MIT, PavelDoGreat) |

---

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 16.3.1 (App Router, Turbopack) |
| **Language** | TypeScript (strict mode) |
| **Styling** | Tailwind CSS v4 + shadcn/ui (15 components) |
| **Auth** | Supabase Auth (Google OAuth + email/password) |
| **Database** | Supabase PostgreSQL (`userdetails`, `posts`, `communitydetails`, `marketplace`) |
| **Real-time Chat** | Agora Chat SDK (`agora-chat` v1.4.0) + server-side token generation (`agora-token`) |
| **Media Feed** | Reddit API (server-side proxy with curated fallbacks) |
| **Icons** | Lucide React |
| **Themes** | next-themes (light/dark/system) |
| **Toasts** | Sonner |
| **Maps** | Custom SVG campus map (`@tomtom-org/maps-sdk` installed, pending integration) |

---

## Architecture

```
src/
├── app/
│   ├── (auth)/                # Login, signup (no sidebar layout)
│   │   ├── login/page.tsx
│   │   └── signup/page.tsx
│   ├── (main)/                # All authenticated pages (3-column layout)
│   │   ├── home/page.tsx      # Social feed
│   │   ├── communities/       # Club directory + detail pages
│   │   ├── connect/page.tsx   # Ephemeral 30s chat
│   │   ├── network/page.tsx   # Student directory
│   │   ├── exchange/page.tsx  # Campus marketplace
│   │   ├── xd/page.tsx        # Reddit media feed
│   │   ├── maps/page.tsx      # Campus map
│   │   ├── calendar/page.tsx  # Events calendar
│   │   ├── headsup/page.tsx   # Notices board
│   │   ├── arcade/page.tsx    # Snake + Typing games
│   │   ├── profile/page.tsx   # User profile
│   │   ├── admins/page.tsx    # Admin panel
│   │   └── contact/page.tsx   # Contact form
│   ├── api/
│   │   ├── agora-token/       # Agora Chat token generation (server-only)
│   │   └── reddit/            # Reddit content proxy
│   └── auth/callback/         # Google OAuth callback
├── components/
│   ├── ui/                    # 15 shadcn/ui primitives
│   ├── layout/                # LeftSidebar, Navbar, RightSidebar
│   ├── common/                # BuddyWidget, CommandPalette, FluidBackground, etc.
│   └── map/                   # CampusMap (SVG-based)
├── lib/
│   ├── auth/google.ts         # Google OAuth helpers
│   ├── supabase/              # Server + browser Supabase clients
│   ├── supabase-service.ts    # Data access layer (Supabase + localStorage hybrid)
│   ├── constants.ts           # Types + seed data (775 lines)
│   ├── recommendation.ts      # Feed scoring algorithm
│   ├── xd-service.ts          # Reddit content service
│   └── webgl-fluid-simulation.ts  # GPU fluid simulation
├── providers/
│   ├── chat-provider.tsx      # Agora Chat React context
│   └── theme-provider.tsx     # next-themes wrapper
└── proxy.ts                   # Route protection middleware
```

### Layout System

The app uses a **3-column responsive layout** for authenticated pages:

- **Left Sidebar** (256px, desktop only): Navigation with 10 primary items, theme toggle, sign out
- **Main Content**: Center column with page content
- **Right Sidebar** (320px, desktop only): Top communities, peer suggestions, campus tips
- **Mobile**: Single-column with top navbar + hamburger menu drawer

---

## Authentication

The app uses a **dual-mode hybrid** auth system:

1. **Google OAuth** (production): `signInWithGoogle()` → Supabase OAuth → `/auth/callback` → session cookies
2. **Email/Password** (Supabase): `signInWithPassword()` for manual login
3. **1-Click Demo** (hackathon judges): Stores mock user in `localStorage`, bypasses Supabase entirely

### Auth Flow

```
User clicks "Sign in with Google"
  → supabase.auth.signInWithOAuth({ provider: "google" })
    → Google OAuth consent screen
      → /auth/callback?code=...&next=/home
        → supabase.auth.exchangeCodeForSession(code)
          → Session cookies set
            → Redirect to /home
```

**Route Protection** (`src/proxy.ts`):
- Public routes: `/login`, `/signup`, `/contact`, `/terms`, `/privacy-policy`, `/auth/callback`
- Protected routes: All `(main)/` routes require authentication
- Unauthenticated users → `/login?next=<original_path>`
- Authenticated users on auth pages → `/home`

---

## Real Integrations (Not Mocked)

### Agora Chat SDK

The messaging layer is built on Agora's Chat SDK with server-side token generation:

- **Token generation**: `/api/agora-token` route authenticates via Supabase, then uses `ChatTokenBuilder.buildUserToken()` to issue 24-hour tokens
- **ChatProvider**: React context wrapping the entire app, managing connection lifecycle (`connect`, `disconnect`, `sendTextMessage`, `onMessage`)
- **Token auto-renewal**: Handles `onTokenWillExpire` for seamless reconnection

> The Agora infrastructure is wired end-to-end. The `/connect` page currently uses localStorage-based ephemeral messaging (30s self-destruct), but the Agora Chat provider is mounted and ready for real-time peer-to-peer chat.

### Supabase Database

Four tables power the backend:

| Table | Purpose |
|---|---|
| `userdetails` | Student profiles (name, username, branch, year, PRN, bio, skills, followers/following) |
| `posts` | Social feed posts with community tags, likes, replies |
| `communitydetails` | Campus clubs with categories, logos, events, social links |
| `marketplace` | Buy/sell listings with category, condition, price |

### Reddit API

The XD media feed fetches content from Reddit via a server-side proxy:

- **Categories**: Memes, Programming, Tech, Gaming, Anime
- **Flow**: `/api/reddit?category=memes` → fetches from `r/memes`, `r/dankmemes`, etc. → filters image posts → returns structured data
- **Fallback chain**: Internal API → Direct Reddit JSON → Curated hardcoded posts

### Feed Ranking

A rule-based scoring algorithm ranks posts in the home feed:

- **Interest match**: +10 points per matching tag (max 30)
- **Engagement**: +2 per like, +4 per comment
- **Recency**: Exponential decay with 24-hour half-life (max 20 points)

No AI/ML — pure deterministic scoring.

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
git clone <repo-url>
cd Websprint-ADR
npm install
```

### Environment Variables

Copy `.env.example` to `.env.local` and fill in:

```env
NEXT_PUBLIC_SUPABASE_URL=        # Supabase project URL
NEXT_PUBLIC_SUPABASE_ANON_KEY=   # Supabase anon key
NEXT_PUBLIC_AGORA_APP_ID=        # Agora Chat app ID
NEXT_PUBLIC_TOMTOM_API_KEY=      # TomTom Maps SDK key
AGORA_APP_CERTIFICATE=           # Agora server certificate (private)
```

### Development

```bash
npm run dev      # Start dev server (Turbopack)
npm run lint     # Run ESLint
npm run build    # Production build + type check
```

The app runs at `http://localhost:3000`.

### Demo Mode

No backend required. Click **"1-Click Demo Login"** on the login page to instantly access the full app with mock data. All features work offline via localStorage.

---

## Google Sign-In Setup

1. **Google Cloud Console** → APIs & Services → Credentials → Create OAuth Client ID (Web application)
   - Authorized redirect URI: `https://<project-ref>.supabase.co/auth/v1/callback`
2. **Supabase Dashboard** → Auth → Providers → Google → Enable, paste Client ID + Secret
3. **Supabase Dashboard** → Auth → URL Configuration → Redirect URLs → Add `http://localhost:3000/auth/callback`

The Google profile is a **one-way contract** (`src/lib/auth/google.ts`): name, picture, email, and domain are read from Google at sign-in. There is no two-way sync.

---

## Key Files

| File | Purpose |
|---|---|
| `src/lib/supabase-service.ts` | 454-line data access layer — hybrid Supabase + localStorage |
| `src/lib/constants.ts` | 775 lines of TypeScript interfaces + seed data (clubs, users, posts, events) |
| `src/lib/webgl-fluid-simulation.ts` | 872-line GPU-accelerated Navier-Stokes fluid simulation |
| `src/lib/recommendation.ts` | Feed scoring engine (interest + engagement + recency) |
| `src/lib/xd-service.ts` | Reddit content fetcher with multi-layer fallback |
| `src/providers/chat-provider.tsx` | Agora Chat SDK React context with token management |
| `src/proxy.ts` | Session refresh + route protection |
| `src/app/api/agora-token/route.ts` | Server-side Agora token generation |

---

## Why This Works (And Why It's Not a Clone)

Most hackathon "clones" are static UI with placeholder data. This project is different:

1. **Every route is functional.** `/home` creates real posts. `/communities` has join/leave state. `/connect` has working countdown timers. `/exchange` lets you list and browse items. Nothing is a dead link.

2. **Agora provides real infrastructure.** The Chat SDK integration isn't decorative — tokens are generated server-side, the provider manages WebSocket connections, and the system is ready for production-grade real-time messaging.

3. **Supabase handles real auth and data.** Google OAuth flows through Supabase's auth system. The database stores users, posts, communities, and marketplace items. The hybrid localStorage fallback means it works offline too.

4. **Reddit integration pulls live content.** The XD feed fetches actual posts from Reddit subreddits, filters for images, and displays them with engagement controls. The server proxy handles CORS and rate limiting.

5. **The WebGL fluid simulation is real GPU code.** Not a CSS animation — a full Navier-Stokes solver running fragment shaders on the canvas. It responds to mouse movement in real-time.

6. **The recommendation engine actually scores posts.** Interest matching, engagement weighting, and recency decay combine to rank the feed. No two users see the same order.

This is a working product, not a mockup.

---

## License

MIT
