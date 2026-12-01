# Kasfad Laundry Services — Frontend

A production-ready marketing site + booking flow for **Kasfad Laundry Services**, a laundry
pickup & delivery business in Port Harcourt, Nigeria.

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript** and **Tailwind CSS v4**.
The brand palette is taken directly from the Kasfad logo (teal `#19A3AE`, deep navy `#103F55`).

---

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build && npm start   # production build
```

Requires Node.js 20.9+ (Node 22 recommended).

---

## What's on the page

| Section | What it does |
| --- | --- |
| Sticky navbar | Contact strip, mobile drawer, persistent "Book a pickup" CTA |
| Hero | Headline, promise chips, studio photo, live rating, key stats |
| Marquee | Endless strip of service names |
| Services | Six services with starting prices and turnaround times |
| How it works | Four-step pickup → clean → deliver flow + coverage image |
| Why Kasfad | Care standards and the damage guarantee |
| Pricing | Three packages, prices in Naira, "most popular" highlight |
| Reviews | Customer testimonials + rating summary |
| FAQ | Accessible accordion with real business questions |
| Booking | Full pickup request form with live price estimate |
| Footer | Phone, email, address, opening hours, services, socials |

### Booking form fields

Full name, phone/WhatsApp, email, pickup area, pickup address, service, estimated load,
pickup date (past dates blocked), preferred time slot, delivery speed, notes, consent.
The estimate updates live as the service / load / delivery speed changes.

On submit, the form validates client-side **and** server-side (Zod) before writing the booking
to Supabase. The customer gets a booking reference (`KSF-XXXXXX`) with a WhatsApp follow-up link.

---

## Where things live

```
src/
├─ app/
│  ├─ layout.tsx            # fonts, metadata, theme colour
│  ├─ page.tsx              # section composition
│  ├─ globals.css           # Tailwind v4 theme tokens + component classes
│  ├─ icon.png              # favicon (from the logo mark)
│  └─ api/bookings/route.ts # POST /api/bookings — validation + persistence
├─ components/              # Navbar, Hero, Services, BookingForm, Footer, …
└─ lib/
   ├─ site.ts               # ⚠️ brand details, services, pricing, areas, FAQs
   ├─ booking-schema.ts     # shared Zod schema
   ├─ supabase.ts           # server-side Supabase client
   └─ utils.ts
```

### Editing business content

Everything customer-facing lives in **`src/lib/site.ts`**:

- `site` — phone, WhatsApp number, email, address, opening hours, social links
- `services` — service list, descriptions, rates and turnaround times
- `loadSizes`, `areas`, `timeSlots`, `deliveryOptions` — form options
- `estimateTotal()` — how the live estimate is calculated
- `steps`, `stats`, `testimonials`, `faqs` — page copy

> The contact details are **placeholders**: `+234 801 234 5678` and `hello@kasfadlaundry.com`.
> Replace them in `site.ts` before going live.

---

## Supabase setup

The booking API writes to a `bookings` table. Two environment variables are needed:

```bash
# .env.local
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_ANON_KEY=your-anon-key
```

The anon key is only read on the server inside `/api/bookings` — it is never shipped to the
browser. Table + policy used in this project:

```sql
create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  reference text not null unique,
  full_name text not null,
  phone text not null,
  email text not null,
  address text not null,
  area text not null,
  service text not null,
  load_size text not null,
  pickup_date date not null,
  time_slot text not null,
  delivery_option text not null,
  notes text,
  estimated_total integer not null default 0,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);

alter table public.bookings enable row level security;

-- Write-only for the public: no reading bookings back out
revoke all on public.bookings from anon, authenticated;
grant insert on public.bookings to anon, authenticated;

create policy "public_can_create_booking" on public.bookings
  for insert to anon, authenticated with check (true);
```

Read bookings from the Supabase dashboard (Table editor / SQL editor), or grant your admin
service-role key access later.

**Offline fallback:** if Supabase can't be reached from the running environment (for example a
sandbox with restricted egress), the API still returns a valid reference and appends the booking
to `.data/bookings.jsonl` so nothing is lost. That folder is git-ignored.

---

## Notes

- Fonts: Outfit (display) + Plus Jakarta Sans (body), self-hosted through Fontsource — no
  runtime calls to Google Fonts.
- Images: generated brand photography in `public/images/`, served through `next/image`.
  Logo assets: `logo-mark.png` (mark), `logo.png` (app icon), `logo-original.png` (source upload).
- Accessibility: labelled form fields with inline errors, `aria-expanded` menu/accordion,
  focus-visible rings, reduced-motion support.
- SEO: metadata, Open Graph, per-section semantic landmarks.
