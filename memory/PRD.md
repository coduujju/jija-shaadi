# Wedding Website — Capt. Trayambak & Capt. Ojaswini

## Original Problem Statement
An aesthetic, minimalist-yet-romantic Indian royal wedding website capturing the couple's love, inspired by a Radha–Krishna lotus painting (royal blue + saffron gold + lotus pink). Venue: Bhanwar Singh Palace, Jaipur. Haldi 10 July 9PM, Sangeet 10 July, Shaadi 11 July (2026).

## User Choices
- Informational only — NO RSVP, NO backend.
- Sections: Event details, Photo gallery, Countdown (+ Hero, Essence, Venue, Footer).
- Real couple photos provided (5) — used in gallery.
- VERY minimal military touch (crossed-sabres motif) — both are Captains.
- Real Google Maps directions link provided.

## Architecture
- Frontend-only React single-page site (no backend used). Dark royal-blue theme (#0A1128), gold/saffron/lotus accents.
- Fonts: Cormorant Garamond (display), Cinzel (accent), Outfit (body).
- framer-motion entrance animations, CSS gold-dust hero effect.
- Content centralized in `src/data/wedding.js`. Sections in `src/components/wedding/`.

## Implemented (June 2026)
- Hero with shimmering names, crossed-sabres motif, dates, venue.
- Essence section (lotus painting + love quote).
- Live Countdown to Shaadi (11 July 2026).
- Event cards: Haldi, Sangeet, Shaadi with dates/times.
- Photo gallery with the couple's 5 real photographs (bento grid).
- Venue section with real Google Maps "Get Directions" link.
- Footer. Verified by testing agent (iteration_1): all sections render, scrollable, countdown ticks, links valid.

## Backlog / Next
- P1: Add the love-story timeline (how they met) if desired.
- P2: Add RSVP form + backend if guests should respond.
- P2: Add background music toggle / lightbox for gallery.
