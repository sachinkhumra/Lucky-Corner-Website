# PRD — Lucky Corner Fish & Chips (Marketing / Menu Showcase)

## Original Problem Statement
Award-worthy marketing website for **Lucky Corner Fish & Chips**, 65 Mitcham Rd, Donvale VIC 3111. Family-run neighbourhood chippy. Clean blue-and-white seaside theme (crisp navy + white). Menu showcase covering Fish & Chip Packs, Chicken Packs, Gyros & Souvlaki, Fish & Seafood, Burgers & Steak Sandwiches, Snacks, Chips, Salads, Drinks. Goal: bright, fresh, welcoming — and genuinely Awwwards-level.

## User Choices
- Site type: Marketing / menu showcase (no online ordering).
- Payments: None.
- Extra sections: Basic contact info only.
- Imagery: Agent to source (user provides brand assets later).

## Architecture
- **Frontend**: React 19 + Tailwind, framer-motion (motion/scroll reveals + kinetic hero), Lenis (smooth momentum scroll). Single-page composition.
- **Backend**: FastAPI boilerplate only (no business logic used).
- **Data**: Static menu + contact in `/app/frontend/src/data/menu.js`.
- Components: `Nav`, `Hero`, `Marquee`, `Manifesto` (story), `Showcase`, `MenuSection`, `Footer`.

## Design
Navy #002A54 / azure #0077C8 on white + ice #F2F7FA. Fonts: Playfair Display (display), Manrope (body), JetBrains Mono (labels). Grain overlay, dotted-leader menu rows, editorial marquee, big typographic footer stamp.

## Implemented (2026-06-25)
- Kinetic hero with masked line-by-line on-load reveal + parallax floating dish + "Never Frozen" badge.
- Sticky glass nav with anchor smooth-scroll (Story / Menu / Visit) + Call CTA.
- Slow editorial marquee ("Never Frozen", "Family Run", etc.).
- Numbered story chapters (01 The Catch / 02 The Craft / 03 The Corner) with sticky parallax image.
- Signature dishes bento showcase (Fish & Chips, Gyros, Burgers) with hover motion.
- Full menu: 7 categories, sticky category tabs, item rows with descriptions + prices + dotted leaders, "good to know" note.
- Footer: address, phone, Get Directions (Google Maps), opening hours, giant LUCKY CORNER stamp.
- Verified 100% by testing agent, no console errors.

## Backlog
- **P1**: Replace stock imagery with the shop's real brand photos/logo when provided.
- **P1**: Confirm real phone number and opening hours (currently sensible placeholders).
- **P2**: Add Google Maps embed, Instagram feed, customer reviews/testimonials.
- **P2**: Add specials/seasonal banner.
- **P3**: Optional online ordering + payments (Stripe) if scope changes.

## Next Tasks
1. Swap in real photos + confirmed phone/hours.
2. Consider a Google Maps embed on the Visit section.
