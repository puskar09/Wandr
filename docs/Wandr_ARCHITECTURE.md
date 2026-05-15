# Wandr — Architecture

## System Overview
```
Browser / Mobile Browser (React SPA)
              ↕ axios (REST + JWT)
         FastAPI Backend
              ↕ SQLAlchemy ORM
    PostgreSQL (Neon) / SQLite (local)
```

## Frontend Architecture

### Tech Stack
- React 19 + Vite 8
- Tailwind v4 with @tailwindcss/vite
- Framer Motion — page transitions, card animations, modal slides
- Zustand with persist — global state
- axios — API client with JWT interceptor
- HashRouter — static hosting compatible
- react-beautiful-dnd — drag to reorder itinerary (Phase 3)

### Folder Structure
```
frontend/src/
├── api/
│   └── client.js              # axios instance + all API functions
├── components/
│   ├── Header.jsx              # logo + avatar + nav
│   ├── DestinationCard.jsx     # masonry card with cover image
│   ├── AddDestinationModal.jsx # slide up add modal
│   ├── StatusPill.jsx          # Dreaming/Planning/Been There badge
│   ├── TabBar.jsx              # Journal/Itinerary/Transport/Memories
│   ├── JournalEntry.jsx        # single journal entry component
│   ├── Toast.jsx               # notification system
│   └── EmptyState.jsx          # empty state component
├── pages/
│   ├── Home.jsx                # bucket list canvas (masonry grid)
│   ├── DestinationPortal.jsx   # full destination world
│   ├── JournalWrite.jsx        # distraction-free writing mode
│   ├── Stats.jsx               # travel stats overview
│   ├── Profile.jsx             # user profile
│   └── Auth.jsx                # login + register
├── store/
│   ├── useAuthStore.js         # user, token, login/logout
│   └── useWandrStore.js        # destinations, journals, filters
├── App.jsx                     # routes + auth guard
├── main.jsx
└── index.css                   # Tailwind v4 + design tokens
```

### Routes
```
/                   → Home.jsx (bucket list canvas, protected)
/destination/:id    → DestinationPortal.jsx (protected)
/destination/:id/journal/new → JournalWrite.jsx (protected)
/stats              → Stats.jsx (protected)
/profile            → Profile.jsx (protected)
/auth               → Auth.jsx (public)
```

### State Management
```
useAuthStore (persisted):
  user              — {id, name, email, avatar_url}
  token             — JWT string
  isAuthenticated   — boolean
  login(email, pw)
  register(email, name, pw)
  logout()

useWandrStore:
  destinations[]    — all user destinations
  activeFilter      — 'all'/'dreaming'/'planning'/'been_there'
  fetchDestinations()
  addDestination(data)
  updateDestination(id, data)
  deleteDestination(id)
  
  journals{}        — keyed by destination_id
  fetchJournals(destinationId)
  addJournal(destinationId, data)
  updateJournal(id, data)
  deleteJournal(id)
```

### Design Tokens
```css
@import "tailwindcss";
@theme {
  --color-bg-base: #FAFAF8;
  --color-bg-surface: #FFFFFF;
  --color-text-primary: #111111;
  --color-text-muted: #9CA3AF;
  --color-accent-warm: #E8634A;
  --color-accent-cool: #3B82F6;
  --color-border: rgba(0,0,0,0.08);
}
body {
  background: #FAFAF8;
  color: #111111;
  font-family: 'Geist', system-ui, sans-serif;
}
h1, h2, .editorial {
  font-family: 'Playfair Display', Georgia, serif;
}
.mono {
  font-family: 'DM Mono', monospace;
}
```

## Backend Architecture

### Tech Stack
- FastAPI + Uvicorn
- SQLAlchemy ORM
- Pydantic v2 schemas
- JWT auth (python-jose + passlib bcrypt)
- SQLite local / PostgreSQL (Neon) prod

### Folder Structure
```
backend/
├── main.py              # FastAPI app, CORS, routers, startup
├── database.py          # engine, session, Base
├── models.py            # SQLAlchemy models
├── schemas.py           # Pydantic v2 schemas
├── auth.py              # JWT helpers, password hashing
├── routers/
│   ├── auth.py          # /auth endpoints
│   ├── destinations.py  # /destinations CRUD
│   ├── journals.py      # /journals CRUD
│   ├── itinerary.py     # /itinerary CRUD (Phase 3)
│   └── stats.py         # /stats
└── requirements.txt
```

### Database Models

#### User
```
id, email, name, hashed_password, avatar_url,
bio, created_at, updated_at
```

#### Destination
```
id, user_id (FK→User),
name, country, description,
status (DREAMING/PLANNING/BEEN_THERE),
cover_image_url, target_date,
created_at, updated_at
```

#### JournalEntry
```
id, destination_id (FK→Destination), user_id (FK→User),
title, body (text), photo_urls (JSON array),
visited_date, created_at, updated_at
```

#### ItineraryDay (Phase 3)
```
id, destination_id (FK), day_number, date,
activities (JSON array of {time, place, notes, type})
```

#### Transport (Phase 3)
```
id, destination_id (FK), type (FLIGHT/TRAIN/BUS/HOTEL/OTHER),
details, booking_ref, departure_date, arrival_date, notes
```

### API Endpoints

#### Auth
```
POST /auth/register    {email, name, password} → {token, user}
POST /auth/login       {email, password} → {token, user}
GET  /auth/me          → current user
PATCH /auth/me         → update profile
```

#### Destinations
```
GET    /destinations              list user's destinations (?status=&sort=)
POST   /destinations              create destination
GET    /destinations/{id}         get single destination
PATCH  /destinations/{id}         update destination
DELETE /destinations/{id}         delete destination
```

#### Journals
```
GET    /destinations/{id}/journals     list journal entries for destination
POST   /destinations/{id}/journals     create journal entry
GET    /journals/{id}                  get single entry
PATCH  /journals/{id}                  update entry
DELETE /journals/{id}                  delete entry
```

#### Stats
```
GET /stats    {
  total_destinations, dreaming, planning, been_there,
  total_journal_entries, countries_visited[],
  most_recent_destination, joined_date
}
```

## Deployment
```
Frontend → Vercel
  Root directory: frontend
  Build: npm run build
  Output: dist
  Env: VITE_API_URL=https://wandr-api.onrender.com

Backend → Render
  Root: backend/
  Start: uvicorn main:app --host 0.0.0.0 --port $PORT
  Env: DATABASE_URL, SECRET_KEY, ALLOWED_ORIGINS

Database → Neon (PostgreSQL)
  Free tier, connect via DATABASE_URL env var
```

## Phase Roadmap
```
Phase 1 (now):     Auth + Destinations + Basic Portal
Phase 2 (week 2):  Journal (full feature)
Phase 3 (week 3):  Itinerary + Transport
Phase 4 (week 4):  Community layer
Phase 5 (future):  AI integration
```
