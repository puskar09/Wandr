# Wandr — Requirements

## Phase 1 Requirements (Build Now)

### Auth
- [ ] User registers with email + name + password
- [ ] User logs in → receives JWT token
- [ ] Token stored in localStorage as 'wandr-token'
- [ ] All API requests send Authorization: Bearer {token}
- [ ] Protected routes redirect to /auth if not logged in
- [ ] User can log out
- [ ] /auth/me returns current user on app load

### Destination (Bucket List Canvas)
- [ ] User can add a destination (name + status minimum)
- [ ] Optional fields: cover_image_url, country, description, target_date
- [ ] Status options: Dreaming / Planning / Been There
- [ ] Home shows masonry grid of all destination cards
- [ ] Each card shows: cover image (or placeholder), name, status pill, country
- [ ] Filter destinations by: All / Dreaming / Planning / Been There
- [ ] Sort by: Recently Added / Name A-Z / Target Date
- [ ] Tap card → opens Destination Portal
- [ ] User can delete destination (confirmation required)
- [ ] User can edit destination details
- [ ] Empty state: "Your adventure begins with one destination."

### Destination Portal
- [ ] Hero image top section (cover_image_url or gradient placeholder)
- [ ] Destination name in large Playfair Display overlay
- [ ] Status pill + country + target date below hero
- [ ] Tab bar: Journal | Itinerary | Transport | Memories
- [ ] Journal tab (Phase 1): shows list of journal entries or empty state
- [ ] Itinerary tab (Phase 1): placeholder "Coming soon — Plan your days"
- [ ] Transport tab (Phase 1): placeholder "Coming soon — Store your bookings"
- [ ] Memories tab (Phase 1): placeholder "Coming soon — Your photos"
- [ ] Back button returns to Home

### Journal (Phase 1 — basic)
- [ ] User can add a journal entry to a destination
- [ ] Entry fields: title (optional), body (required), visited_date
- [ ] Entries shown in reverse chronological order
- [ ] Each entry shows: date in DM Mono, title, body preview
- [ ] Tap entry → full entry view
- [ ] User can delete entry

### Navigation
- [ ] Bottom nav (mobile): Home | Stats | Profile
- [ ] Top header: Wandr logo + avatar

## Phase 1 Non-Functional Requirements

### Design (CRITICAL — never break these)
- [ ] Background always #FAFAF8 — warm white, never pure white or dark
- [ ] Playfair Display for destination names, page titles, journal headers
- [ ] DM Mono for dates, metadata, status labels, counts
- [ ] Geist for all other UI text
- [ ] Terracotta #E8634A for emotional/memory accents (journal, memories)
- [ ] Blue #3B82F6 for functional/planning accents (itinerary, transport)
- [ ] Cards: white surface, thin border rgba(0,0,0,0.08), 16px radius
- [ ] No heavy shadows — use thin borders (Nothing OS influence)
- [ ] Framer Motion on all page transitions and card entry animations
- [ ] Mobile first — works perfectly on phone browser

### Technical
- [ ] All API calls in src/api/client.js
- [ ] All shared state in Zustand stores
- [ ] Optimistic UI — don't wait for API on add/delete
- [ ] JWT in Authorization header on every request
- [ ] CORS configured properly
- [ ] npm run build passes with zero errors

## Stitch Design Screens — Phase 1
1. Auth screen (login + register tabs)
2. Home / Canvas (masonry destination grid)
3. Add Destination modal (slide up)
4. Destination Portal (hero + tabs)
5. Journal tab (list of entries)
6. Journal write screen (distraction-free)
7. Empty state (no destinations yet)
8. Profile page

## Phase 2 Requirements — Journal (Full)
- [ ] Rich text editor (bold, italic, bullet lists)
- [ ] Photo URL attachments (multiple per entry)
- [ ] Photo gallery view in Memories tab
- [ ] Distraction-free full-screen writing mode
- [ ] Word count in DM Mono bottom right
- [ ] Auto-save every 30 seconds
- [ ] Memory timeline view (all entries across all destinations)

## Phase 3 Requirements — Itinerary + Transport
- [ ] Day by day itinerary builder
- [ ] Add activity: time, place, type (food/transport/attraction/hotel), notes
- [ ] Drag to reorder activities within a day
- [ ] Add new day button
- [ ] Transport storage: type, details, booking ref, dates
- [ ] Transport cards per destination

## Phase 4 Requirements — Community
- [ ] User profile with bio + destinations visited count
- [ ] "Going here" signal per destination
- [ ] Browse people going to same destination
- [ ] Simple follow system
- [ ] Direct message (basic)

## Phase 5 Requirements — AI
- [ ] Suggest itinerary based on destination + duration input
- [ ] Summarize journal entries into trip recap
- [ ] Recommend similar destinations based on visited history
- [ ] Natural language add ("I want to go to Tokyo in March for 10 days")

## Priority Build Order
1. Auth (register + login + me)
2. Destinations CRUD
3. Home canvas with masonry grid
4. Destination Portal with tabs
5. Basic journal (add + view entries)
6. Stats page
7. Profile page
8. Deploy (Vercel + Render + Neon)
