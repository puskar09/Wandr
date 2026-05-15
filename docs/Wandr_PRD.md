# Wandr — Product Requirements Document

## Vision
A living home for adventurers. Not a travel app — a calm, beautiful space where 
deliberate explorers plan with intention, store every memory in one place, and 
find their people. Every destination becomes a world you can return to forever.

## The One-Line Pitch
**Wandr is the living home for adventurers — where every destination you dream of 
or visit becomes a world you can return to forever.**

## Core Loop
**Plan it → Live it → Remember it**

## Target User
The pure adventurer — someone who plans with intention, craves new connections, 
and wants every journey to feel safe, memorable, and worth keeping forever.
Not casual tourists. Not business travelers. Deliberate explorers.

## Design Language
- **Aesthetic:** Linear.app meets Craft.do meets Apple
- **Theme:** Light mode first, dark mode Phase 2
- **Tone:** Quiet, serious but playfully friendly, refined not stiff
- **Typography:**
  - Display: Playfair Display (serif, editorial, emotional)
  - Mono: DM Mono (dates, metadata, technical labels)
  - UI: Geist (clean, functional, Apple-like)
- **Colors:**
  - Background: #FAFAF8 (warm white)
  - Surface: #FFFFFF
  - Text primary: #111111
  - Text muted: #9CA3AF
  - Accent warm: #E8634A (terracotta — memories, journals, emotions)
  - Accent cool: #3B82F6 (blue — planning, maps, logistics)
  - Border: rgba(0,0,0,0.08)
- **Never:** Cluttered dashboards, neon colors, generic stock photo grids,
  bubbly cartoon UI, anything that feels like a chore to open

## Platform Strategy
- **Mobile (primary):** Field tool — planning on the go, real-time use while traveling
- **Desktop:** Reflection space — deep journaling, itinerary building, ideation
- Continuous experience between both — same calm energy, adapted to context

## Features by Phase

### Phase 1 — Foundation (ship first)
The core that everything else sits on.

1. **Auth** — email + password, JWT
2. **Living Bucket List** — home canvas of all destinations
   - Add destination (name + cover image + status)
   - Status: Dreaming / Planning / Been There
   - Masonry grid of destination cards with cover images
   - Filter by status
3. **Destination Portal** — each destination is a self-contained world
   - Hero image + destination name
   - Tab navigation: Journal | Itinerary | Transport | Memories
   - Basic info: description, country, target date

### Phase 2 — The Journal
4. **Trip Journal** — tied to each destination
   - Create timestamped journal entries
   - Rich text (bold, italic, lists)
   - Photo URL attachments per entry
   - Memory timeline view
   - Distraction-free writing mode

### Phase 3 — Itinerary Builder
5. **Itinerary** — lives inside destination portal
   - Day by day planner
   - Add activities per day (time, place, notes)
   - Drag to reorder
6. **Transport & Logistics** — stored per destination
   - Flights, trains, hotels
   - Booking references, dates, confirmation numbers
   - No external app needed

### Phase 4 — Community
7. **Community Layer**
   - Find people going to same destination
   - Simple profiles
   - "Going here" / "Been here" signals
   - Direct message

### Phase 5 — AI
8. **AI Integration** — Notion-style, woven in naturally
   - Suggest itineraries based on destination + duration
   - Summarize journal entries into trip recap
   - Recommend similar destinations
   - Auto-tag memories

## Success Metric
User opens app for 5 minutes and feels settled, inspired, and at home.
Not task completion. Belonging.

---
*Wandr v1.0 — Foundation Phase*
