# Wabillahi Taofeeq Moboluwaduro Travels and Tours — Frontend

A two-page travel agency web app for **Wabillahi Taofeeq Moboluwaduro Travels and Tours**
(`WTM Travels & Tours`), a Lagos-based agency offering flight tickets, tours, visa services and
complete travel packages.

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript** and **Tailwind CSS v4**.
The palette is deep Atlantic navy + ocean blue + sunset gold; all landing imagery is
AI-generated for this project.

> **Frontend demo only.** There is no backend: accounts, sessions, bookings and support messages
> are stored in the browser's `localStorage`. All phone numbers, emails and the office address
> are **fake placeholders** — replace them in `src/lib/site.ts` and the whole site updates.

---

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build    # static export into ./out
npm start        # serves ./out on http://localhost:3000
```

Requires Node.js 20.9+ (Node 22 recommended). No environment variables are required
(set `NEXT_PUBLIC_SITE_URL` at build time only if you want Open Graph images resolved
against your live domain).

---

## The two pages

| Route | What's on it |
| --- | --- |
| `/` | Landing page — hero with generated imagery, tabbed booking widget (Flights / Tours / Visa / Packages), stats, services, popular destinations, travel packages, testimonials, contact & customer support, FAQ |
| `/account` | Customer login & registration, demo account, **My bookings** dashboard (filter, details, cancel), profile editing and a support desk |

## Booking flows

- **Flights** — round trip / one way, 17 airports, cabin classes, up to 9 passengers. Searching
  opens a checkout modal with four deterministic mock flights (fares derived from the route),
  then a lead-traveller form, then a confirmation with a `WTM-XXXXXX` reference.
- **Tours** — six curated tours (Dubai, Umrah, London, Istanbul, Zanzibar, Paris) with
  per-person pricing.
- **Visa services** — ten countries, five visa types, per-applicant service fees (embassy fees
  quoted separately).
- **Packages** — Umrah Premium, Dubai Family Escape and London & Paris Explorer, with room-type
  multipliers and instalment-friendly copy.

Every confirmed booking is saved locally with a reference number and appears under
**My bookings** on `/account`, where it can be expanded, copied or cancelled while pending.
Destination cards, package cards and service cards deep-link into the booking widget with the
right tab and destination pre-filled.

## Demo account

On `/account`, click **“Open demo account”** (or sign in with `demo@wtmtravels.com` /
`demo1234`) to get a seeded account with sample confirmed, pending and cancelled bookings.
Registering a new account works the same way — it just lives in your browser.

## Project structure

```
src/
├── app/
│   ├── page.tsx              # Page 1 — landing
│   ├── account/page.tsx      # Page 2 — auth + my bookings
│   ├── layout.tsx            # Fonts, metadata, AppProvider
│   ├── globals.css           # Tailwind v4 theme (navy/ocean/gold) + form & button classes
│   └── icon.svg              # Favicon
├── components/
│   ├── BookingWidget.tsx     # Tabbed search forms (flights/tours/visa/packages)
│   ├── BookingModal.tsx      # Flight results → traveller details → success
│   ├── Hero / Stats / Services / Destinations / Packages / Testimonials
│   ├── Contact / SupportForm / Faq / Footer / Navbar / WhatsAppFab
│   └── account/              # AuthPanel, Dashboard, BookingCard, AccountScreen
└── lib/
    ├── site.ts               # Brand + FAKE contact details, FAQs, testimonials
    ├── data.ts               # Destinations, tours, packages, visas, airports, airlines
    ├── flights.ts            # Deterministic mock flight engine
    ├── schemas.ts            # Zod schemas for every form
    ├── store.tsx             # localStorage auth + bookings + toasts (AppProvider)
    ├── booking-flow.ts       # Draft types + prefill event bus
    └── format.ts             # Naira/date/reference helpers
```

## Customising

- **Real contact details** → `src/lib/site.ts` (phones, emails, WhatsApp, address, hours).
- **Prices, tours, packages, airports** → `src/lib/data.ts`.
- **Brand colours** → the `@theme` block in `src/app/globals.css`.

## Deployment

`next build` emits a fully static site into `out/` (see `next.config.ts`, `output: "export"`),
which can be hosted on any static host or imported into Vercel as a Next.js project.
`npm start` serves the export locally via the dependency-free server in
`scripts/serve-static.mjs`.
