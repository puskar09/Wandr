# Wandr 🌍

> The living home for adventurers.

Every destination you dream of or visit becomes a world you can return to forever.
Not a travel app — a calm, beautiful space where deliberate explorers plan with 
intention, store every memory in one place, and find their people.

## Design
Linear.app meets Craft.do meets Apple — calm, warm, editorial.
Light mode. Quiet never loud. Premium travel journal meets modern tech product.
Warm terracotta for emotional moments. Cool blue for planning moments.

## Tech Stack
| Layer | Tech |
|---|---|
| Frontend | React 19 + Vite + Tailwind v4 + Framer Motion |
| State | Zustand with persist |
| Backend | FastAPI + SQLAlchemy |
| Database | PostgreSQL (Neon) / SQLite (local) |
| Auth | JWT (email + password) |
| Frontend Deploy | Vercel |
| Backend Deploy | Render |

## Project Structure
```
Wandr/
├── frontend/          # React SPA
├── backend/           # FastAPI
├── design/            # Stitch exports (screen.png + code.html per screen)
├── docs/
│   ├── PRD.md
│   ├── ARCHITECTURE.md
│   └── REQUIREMENTS.md
└── README.md
```

## Run Locally

### Backend
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
# Docs at http://localhost:8000/docs
```

### Frontend
```bash
cd frontend
npm install
npm run dev
# App at http://localhost:5173
```

## Features — Phase 1
- ✅ JWT Auth (register + login)
- ✅ Living Bucket List (destination canvas)
- ✅ Destination Portal (per-destination world)
- ✅ Trip Journal (timestamped entries per destination)
- ✅ Stats overview
- ✅ Profile page

## Roadmap
- [ ] Phase 2: Rich text journal + photo attachments + memories gallery
- [ ] Phase 3: Itinerary builder + transport storage
- [ ] Phase 4: Community layer (find travelers going same place)
- [ ] Phase 5: AI (suggest itineraries, summarize journals, recommend destinations)

---

## Context for AI Agents (OpenCode / RooCode / Antigravity)

### Critical Rules — Never Break
- Background always #FAFAF8 — never pure white, never dark
- Playfair Display for destination names, page titles, journal headers
- DM Mono for all dates, metadata, counts, status labels
- Geist for all other UI text
- Terracotta #E8634A — emotional/memory accents (journal, memories tab)
- Blue #3B82F6 — functional/planning accents (itinerary, transport)
- Cards: white #FFFFFF surface, border rgba(0,0,0,0.08), 16px radius
- No heavy shadows — thin borders only
- Framer Motion on ALL page transitions and card animations
- Mobile first — design for 375px width first
- HashRouter — all routes use /#/path format
- JWT stored as 'wandr-token' in localStorage
- All API calls through src/api/client.js only
- All state in Zustand stores — never local component state for shared data
- Optimistic UI on all CRUD — update local state before API returns

### API Base URL
Development: http://localhost:8000
Production: from import.meta.env.VITE_API_URL

### Status Values (exact strings used in DB)
- DREAMING
- PLANNING  
- BEEN_THERE

### Tab Names in Destination Portal
- journal
- itinerary
- transport
- memories

---

## OpenCode Scaffold Prompt (Phase 1)

```
Read all files in docs/ folder first:
docs/PRD.md, docs/ARCHITECTURE.md, docs/REQUIREMENTS.md

Also read design/ folder structure to understand Stitch screen exports.
Each design screen folder has: screen.png (visual) and code.html (reference).

Confirm you understand the full Wandr product, then scaffold Phase 1 completely.

BACKEND (backend/):

1. requirements.txt:
fastapi
uvicorn[standard]
sqlalchemy
pydantic
python-jose[cryptography]
passlib[bcrypt]
python-dotenv
psycopg2-binary

2. database.py:
SQLAlchemy engine reads DATABASE_URL env var
Falls back to sqlite:///./wandr.db for local dev
SessionLocal, Base, get_db dependency

3. models.py — Three models:
User: id, email, name, hashed_password, avatar_url, bio, created_at
Destination: id, user_id(FK), name, country, description, status, 
  cover_image_url, target_date, created_at, updated_at
JournalEntry: id, destination_id(FK), user_id(FK), title, body, 
  photo_urls(JSON), visited_date, created_at, updated_at

4. schemas.py — Pydantic v2 for all models:
UserCreate, UserResponse, TokenResponse
DestinationCreate, DestinationUpdate, DestinationResponse
JournalCreate, JournalUpdate, JournalResponse
StatsResponse

5. auth.py:
create_access_token(data: dict) → JWT string (expires 30 days)
verify_token(token: str) → user_id
get_current_user(token, db) → User (FastAPI dependency)
hash_password(pw) + verify_password(pw, hash)
SECRET_KEY from env (default: "wandr-dev-secret-key")

6. routers/auth.py:
POST /auth/register → {token, user}
POST /auth/login → {token, user}
GET /auth/me → current user (requires auth)
PATCH /auth/me → update name/avatar_url/bio

7. routers/destinations.py:
GET /destinations (?status=&sort=recent|name|date) → list
POST /destinations → create
GET /destinations/{id} → single (must belong to user)
PATCH /destinations/{id} → update
DELETE /destinations/{id} → delete

8. routers/journals.py:
GET /destinations/{id}/journals → list entries (newest first)
POST /destinations/{id}/journals → create entry
GET /journals/{id} → single entry
PATCH /journals/{id} → update
DELETE /journals/{id} → delete

9. routers/stats.py:
GET /stats → {
  total_destinations, dreaming_count, planning_count, been_there_count,
  total_journal_entries, countries_visited (distinct country list),
  newest_destination_name
}

10. main.py:
FastAPI app with title "Wandr API"
CORS: allow localhost:5173 + ALLOWED_ORIGINS env var
Include all routers with prefixes
create_all tables on startup

FRONTEND (frontend/):

1. Scaffold: npm create vite@latest . -- --template react
   Install: framer-motion zustand axios @tailwindcss/vite tailwindcss

2. vite.config.js with @tailwindcss/vite plugin

3. index.css with Tailwind v4 + design tokens:
@import "tailwindcss";
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&family=DM+Mono:wght@400;500&family=Geist:wght@300;400;500;600&display=swap');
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

4. src/api/client.js:
axios baseURL from VITE_API_URL env || http://localhost:8000
Request interceptor: add Bearer token from localStorage 'wandr-token'
Response interceptor: on 401 → clear token + redirect to /#/auth
Export named functions: login, register, getMe, updateMe,
getDestinations, createDestination, updateDestination, deleteDestination,
getJournals, createJournal, updateJournal, deleteJournal, getStats

5. src/store/useAuthStore.js (Zustand persist):
user, token, isAuthenticated
login(email, pw), register(email, name, pw), logout()
initAuth() — call getMe on app start if token exists

6. src/store/useWandrStore.js (Zustand):
destinations[], activeFilter('all'), loading
fetchDestinations(), addDestination(data), 
updateDestination(id, data), deleteDestination(id)
journals{} keyed by destinationId
fetchJournals(destId), addJournal(destId, data), deleteJournal(id)

7. src/App.jsx:
HashRouter with routes:
/ → Home (protected)
/destination/:id → DestinationPortal (protected)
/destination/:id/write → JournalWrite (protected)
/stats → Stats (protected)
/profile → Profile (protected)
/auth → Auth (public)
Auth guard: if !isAuthenticated redirect to /auth

8. src/pages/Auth.jsx:
Two tabs: Login / Register
Clean centered layout, warm white background
Playfair Display "Wandr" logo top
"Your journey starts here" tagline in Geist muted
Input fields with thin borders
Terracotta submit button
Toggle between login/register

9. src/pages/Home.jsx:
Read design/home screen.png and code.html for reference
Warm white #FAFAF8 background
Sticky header: "Wandr" Playfair left + avatar right
Hero text: "Where next?" italic Playfair large
Filter pills row: All / Dreaming / Planning / Been There
Masonry grid of DestinationCard components (2 col mobile, 3 col desktop)
Framer Motion stagger on card grid load (0.05s delay each)
FAB button bottom right: black circle + white plus
Click FAB → opens AddDestinationModal
Empty state if no destinations

10. src/components/DestinationCard.jsx:
White card, thin border, 16px radius
Cover image full top 55% (object-cover) with gradient overlay
Destination name: Playfair Display white overlay on image
Status pill bottom of image: colored by status
  DREAMING → purple pill
  PLANNING → blue pill  
  BEEN_THERE → terracotta pill
Country in DM Mono muted below image
Hover: lift up translateY(-4px), subtle shadow
Framer Motion scale on tap

11. src/components/AddDestinationModal.jsx:
Framer Motion slide up from bottom
White sheet, 24px padding
"Where do you dream of going?" Playfair italic placeholder (large)
Country input (small, DM Mono)
Cover image URL input
Status selector: 3 pill buttons (Dreaming/Planning/Been There)
Terracotta "Add to Wandr" button full width
Optimistic add: add to store immediately, then POST API

12. src/pages/DestinationPortal.jsx:
Read design/destination_portal screen.png and code.html for reference
Full page
Hero: cover image top 35% with dark gradient overlay
Destination name: large Playfair white on hero
Back arrow top left
Status pill + country + target date below hero
Tab bar: Journal | Itinerary | Transport | Memories
  Active tab: terracotta underline
Journal tab: list of JournalEntry components
  Each: visited_date in DM Mono muted, title in Geist semibold, body preview
  Empty: "No entries yet. Write about this place."
  Add entry FAB: terracotta circle + pen icon
Itinerary tab: placeholder card "Plan your days — coming soon"
Transport tab: placeholder card "Store your bookings — coming soon"
Memories tab: placeholder card "Your photos — coming soon"

13. src/pages/JournalWrite.jsx:
Distraction-free full screen
Warm white background
Back arrow top left
visited_date picker: DM Mono, minimal style
Title input: Playfair Display large, placeholder "Give this memory a title..."
Body textarea: Geist, large, no border, placeholder "What happened here..."
  Auto-expand as user types
Word count: DM Mono muted bottom right
Save button: terracotta, top right, "Save Entry"
Framer Motion fade in on load

14. src/pages/Stats.jsx:
Warm white background  
"Your journey so far" Playfair title
4 stat cards in 2x2 grid:
  Total Destinations (terracotta number)
  Been There (green number)  
  Journal Entries (blue number)
  Countries Visited (purple number)
Countries list below: pill tags for each country
DM Mono throughout for numbers

15. src/pages/Profile.jsx:
Avatar circle top (initial letter if no image)
Name in Playfair, email in DM Mono muted
Bio text (editable)
Stats summary row
Logout button: text only, muted, bottom

16. src/components/Header.jsx:
Sticky top, warm white background, thin border bottom
"Wandr" Playfair Display left (links to /)
Avatar circle right (links to /profile)

Run npm run build in frontend/ at end to verify zero errors.
Print complete folder structure when done.
```
