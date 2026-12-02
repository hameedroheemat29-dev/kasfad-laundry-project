# Kasfad Laundry Services — Frontend

A fully static marketing site + booking flow for **Kasfad Laundry Services**, a laundry pickup &
delivery business in Lagos, Nigeria.

Built with **Next.js 16 (App Router)**, **React 19**, **TypeScript** and **Tailwind CSS v4**.
The brand palette is taken directly from the Kasfad logo (teal `#19A3AE`, deep navy `#103F55`).

Everything is static and client-side: there is no API route, no database and no required
environment variables (set `NEXT_PUBLIC_SITE_URL` at build time only if you want the Open Graph
image resolved against your live domain). `next build` emits plain HTML/CSS/JS into `out/` that can be dropped on any static host.

---

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build    # writes the static site to ./out
npm start        # serves ./out on http://localhost:3000
```

`npm start` uses the dependency-free static server in `scripts/serve-static.mjs`
(HTML is served `no-cache`, hashed assets are cached aggressively).

Requires Node.js 20.9+ (Node 22 recommended).

---

## What's on the page

| Section | What it does |
| --- | --- |
| Sticky navbar | Contact strip, mobile drawer, persistent "Book a pickup" CTA |
| Hero | Headline, promise chips, studio photo, key stats |
| Our services | Six services with starting prices and turnaround times |
| How it works | Four-step pickup → clean → deliver flow + courier photo |
| Why choose us | Care standards, laundry-room photo, damage guarantee |
| Kasfad standard | The five checks every load goes through — where "Experience the Kasfad standard" lands |
| Pricing | Three care tiers in Naira, "most popular" highlight, plus the full price sheet folded into the same container |
| Price list | Expandable table inside the pricing section: 8 categories / 33 items, additional services and terms. Any `#price-list` link opens it |
| Customer reviews | Six testimonials + 4.9★ rating summary |
| FAQ | Accessible accordion with real business questions |
| Booking | Pickup request form: multi-service, item-by-item request, live estimate |
| Calculator | Floating price calculator with its own WhatsApp hand-off |
| Footer | WhatsApp, service area, Moniepoint account details, opening hours, services |

### Booking form fields

Full name, phone/WhatsApp, email, pickup area (free text with Lagos suggestions), pickup address,
services needed (multi-select — one or many), an item-by-item request (garment, the care wanted
for that garment, and a quantity, repeatable), delivery speed, notes, consent. The estimate
recalculates live per line, plus express and delivery.

Delivery speed is **standard** (3–5 days) or **express** (+50% of the
cleaning cost). Express promises priority handling, not a guaranteed same-day finish: heavy denim,
duvets, thick towels, leather and sneakers cannot always be washed and dried in a day, so both the
form and the calculator say the exact ready time is confirmed by Kasfad at pickup, and the express
booking message asks for it.

### Price calculator

`src/components/PriceCalculator.tsx` is a floating calculator (bottom-left, opposite the WhatsApp
button). It asks first-time visitors whether they want a total, then stays in the corner. Each line
takes a garment from the price sheet, the care wanted for it and a quantity; totals add express
(optional) and delivery from ₦1,000. **Send my total to Kasfad on WhatsApp** hands the itemised
list, item count and estimated total to the business line.

Per-item pricing lives in `src/lib/items.ts`: garments come straight from `priceList`, "wash & iron"
and "dry clean" use the garment's own sheet price, and "wash only" / "iron only" use the sheet's
Additional Services rates (₦250 / ₦300).

---

## How bookings work (static + client-side)

There is no server to post to, so the flow is:

1. **Validate** with Zod in the browser (`src/lib/booking-schema.ts`) — same rules as before.
2. **Save** the request to `localStorage` under `kasfad.bookings.v1`, so the reference survives
   a refresh on that device (`src/lib/bookings.ts`).
3. **Hand off to WhatsApp** — submitting opens Kasfad's WhatsApp (2349030899870) straight away with a
   pre-filled message; the success screen keeps the same button if the browser blocked the pop-up. The message carries the reference,
   contact details, services, itemised list, address, delivery speed, notes and estimate, ready to send to the
   business number. That message is the actual delivery channel.

Nothing is transmitted automatically and no customer data is stored on a server. If storage is
blocked (private browsing, full quota), the request still goes through WhatsApp.

The WhatsApp buttons point at `contact.whatsappNumber` in `src/lib/site.ts` (digits only,
international format without `+`, e.g. `2349030899870`); `contact.phones` holds the call lines,
`contact.bookingPhone` holds the "Prefer to talk?" line under the booking form (`0903 089 9870`), and
`contact.addressLine` / `contact.mapUrl` the walk-in location. Change them there and every page,
button and hand-off follows.

---

## Where things live

```
scripts/
└─ serve-static.mjs        # zero-dependency static server for ./out

src/
├─ app/
│  ├─ layout.tsx            # fonts, metadata, theme colour
│  ├─ page.tsx              # section composition
│  ├─ globals.css           # Tailwind v4 theme tokens + component classes
│  └─ icon.png              # favicon (from the logo mark)
├─ components/              # Navbar, Hero, Services, BookingForm, Footer, …
└─ lib/
   ├─ site.ts               # ⚠️ brand details, services, pricing, areas, FAQs
   ├─ booking-schema.ts     # shared Zod schema + reference generator
   ├─ bookings.ts           # localStorage persistence + WhatsApp message builder
   └─ utils.ts
```

### Editing business content

Everything customer-facing lives in **`src/lib/site.ts`**:

- `site` — brand name, tagline, description and opening hours
- `contact` — WhatsApp line, service area / address and the Moniepoint account used on the site
- `services` — service list, descriptions, rates and turnaround times
- `priceList` / `extraServices` / `priceNotes` — the item-by-item price sheet
- `areas`, `deliveryOptions`, `DELIVERY_FEE` — form options
- `estimateTotal()` — how the live estimate is calculated (items × rate + express + delivery)
- `steps`, `stats`, `testimonials`, `faqs`, `navLinks` — page copy

> **Contact details are real, not placeholders.** Everything lives in the `contact` block:
>
> | What | Value |
> | --- | --- |
> | WhatsApp (chat buttons) | `+234 903 089 9870` (`2349030899870`) |
> | Calls | `0815 443 1670`, `0813 947 9038` (Booking form callout: `0903 089 9870`) |
> | Location | 39, Abu-Alfred Street, Obawole, Lagos State |
> | Transfer | Moniepoint · `9030899870` · OLADIPUPO TOHEEB |
>
> Every WhatsApp button opens `wa.me/2349030899870` with `whatsappIntroMessage` already typed — a
> short introduction to Kasfad plus the customer's questions — and the booking hand-off sends the
> generated booking summary instead.

---

## Deployment

`npm run build` produces `out/`. Upload that folder anywhere that serves static files:

- **Netlify / Vercel** — build command `npm run build`, publish directory `out`
- **GitHub Pages** — commit `out/` via an action (or use a Pages build step)
- **Any web host / cPanel** — copy `out/` into `public_html`

No runtime, no server functions, no secrets.

---

## Notes

- Fonts: Outfit (display) + Plus Jakarta Sans (body), self-hosted through Fontsource — no runtime
  calls to Google Fonts.
- Images: brand photography in `public/images/`, rendered as plain `<img>` tags with explicit
  width/height (no runtime optimiser, no hydration surprises on a static export). **Every photo
  carries the Kasfad logo**, printed as one ink on clear surface without overlapping straps, seams,
  plackets or hardware: a stacked mark + `KASFAD` wordmark centred on the courier's delivery bag,
  the Kasfad crest on the small polo chest panels (`pickup-delivery-branded.jpg` and
  `hero-laundry-branded.jpg`), and the horizontal mark + `KASFAD` lockup on the presser's apron,
  wicker laundry baskets and white washing-machine panels. `bash scripts/brand-photos.sh` rebuilds
  all five photos — plus `og-kasfad.jpg`, the 1200×630 social card cut from the branded courier shot —
  from the clean originals with ImageMagick, so the branding is reproducible and never double-printed.
  The white print is made from the artwork's own alpha channel, which keeps the hanger, sparkles
  and swirl instead of collapsing into a blob. The hero keeps `hero-laundry-day-branded.jpg`
  occupying the full background behind the headline across every screen size: phones show the full
  laundry scene (`w-[172%]` right-aligned) softly washed behind the copy so the washing machine,
  folded towels and Kasfad basket stay complete without cropping, and `sm+` / desktop anchors the
  full scene to the right with a left-hand brand wash above the stats band. Logo assets:
  `logo-mark.png` (mark), `logo.png` (app icon), `logo-transparent.png` (source upload),
  `logo-original.png` (original file).
- Accessibility: labelled form fields with inline errors, `aria-expanded` menu/accordion,
  focus-visible rings, reduced-motion support, no-JS fallback for scroll reveals.
- SEO: metadata, Open Graph, semantic landmarks.
