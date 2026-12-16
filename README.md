This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


# JKOBBY BARBERSHOP Website

A premium barbershop website with online booking, gallery, Google Maps location, and WhatsApp notifications.

## Live Site
- Production URL: `https://jkobby-barbershop.vercel.app`
- Domain: *(Add custom domain here when connected)*

## Tech Stack
- **Next.js 16** (App Router) + TypeScript + Tailwind CSS
- **Cal.com** (booking engine — handles availability & prevents double booking)
- **Vercel** (hosting & deployment)
- **Google Sheets** (booking backup via Cal.com webhook)
- **WhatsApp `wa.me`** link (client-to-barber booking confirmation)

---

## Project Structure

```text
jkobby_barbershop/
├── app/
│   ├── api/cal-webhook/route.ts   # Receives Cal.com webhook & writes to Sheets
│   ├── book/page.tsx              # Booking page (Cal.com embed + WhatsApp handoff)
│   ├── gallery/page.tsx           # Full gallery page
│   ├── layout.tsx                 # Root layout & metadata
│   └── page.tsx                   # Landing page
├── components/
│   ├── BookingClient.tsx          # Cal embed + WhatsApp handoff logic
│   ├── Footer.tsx                 # Site footer
│   ├── GalleryClient.tsx          # Filterable gallery + lightbox
│   ├── GalleryPreview.tsx         # Homepage recent work preview
│   ├── Hero.tsx                   # Homepage hero section
│   ├── Location.tsx               # Map embed, address, hours
│   ├── Navbar.tsx                 # Top navigation
│   ├── Services.tsx               # Pricing cards
│   └── Year.tsx                   # Cached copyright year
├── content/
│   ├── booking.ts                 # Cal.com event links
│   ├── gallery.ts                 # Gallery images & tags
│   ├── services.ts                # Service names, prices, features
│   └── site.ts                    # Business info, hours, location, socials
├── lib/
│   └── sheets.ts                  # Google Sheets API helper
├── public/
│   ├── banner.jpg                 # Hero portrait
│   ├── logo.png                   # Barbershop logo
│   └── gallery/                   # Gallery images
├── .env.local.example             # Template for local env vars (committed)
├── .env.local                     # Local secrets (NOT committed)
└── README.md
```

---

## How to Make Common Updates

### 1. Update Service Prices / Descriptions
Edit `content/services.ts`:
```ts
{
  id: "adults",
  audience: "Adults",
  title: "Premium Cut",
  price: "50 GHC",
  features: ["Classic cut", "Fades & Shape ups", "Groomed beard"],
}
```
Change the `price` or `title` strings, save, commit, and push.

### 2. Add Gallery Photos
1. Drop the new image into `public/gallery/` (e.g. `fade-03.jpg`).
2. Add an entry to `content/gallery.ts`:
```ts
{ src: "/gallery/fade-03.jpg", alt: "Fade with beard", tag: "Fade" }
```
Available tags: `Fade`, `Line-up`, `Beard`, `Kids`, `Total Transformation`.

### 3. Update Business Hours
Edit `content/site.ts` → `hours` array:
```ts
hours: [
  { day: "Wed - Mon", open: "8:00 AM", close: "9:00 PM" },
  { day: "Sunday", open: "2:00 PM", close: "9:00 PM" },
  { day: "Tuesday", open: "Closed", close: "" },
],
```

### 4. Update Contact / Location / Socials
Edit `content/site.ts` → `whatsapp`, `phoneDisplay`, `phoneLink`, `email`, `location`, `socials`.
- `whatsapp` must be international format with no `+` or spaces (e.g. `233558700221`).
- `phoneLink` includes the `+` (e.g. `+233558700221`).
- `phoneDisplay` is what users see (e.g. `055 870 0221`).

### 5. Change Booking Links (Cal.com)
Edit `content/booking.ts` → `calLink` values. Make sure they match the exact URLs in your Cal.com Links page.

---

## How Bookings Work (End-to-End Flow)

1. Client visits `/book` → Cal.com embed shows only available slots (connected to barber's Google Calendar → prevents double booking).
2. Client books → Cal.com fires a webhook (`BOOKING_CREATED`) to `/api/cal-webhook`.
3. Webhook verifies the signature, appends a row to the **JKOBBY Bookings** Google Sheet (`Timestamp | Name | Email | Phone | Service | Start Time | End Time | Status | Booking UID`).
4. On screen, the client gets a **"Send Booking on WhatsApp"** button → opens WhatsApp (`wa.me`) with booking details prefilled → client taps send → barber gets notified.

**Important:** The Google Sheet backup works even if the client never taps the WhatsApp button.

---

## Environment Variables

### Local Development (`.env.local`)
Copy `.env.local.example` to `.env.local` and fill in the values:
```bash
cp .env.local.example .env.local
```

### Production (Vercel → Settings → Environment Variables)

| Key | Purpose |
|---|---|
| `NEXT_PUBLIC_BARBER_WHATSAPP` | Public WhatsApp number (optional; currently read from `site.ts`) |
| `GOOGLE_SERVICE_ACCOUNT_EMAIL` | Service account email from Google Cloud |
| `GOOGLE_PRIVATE_KEY` | Private key from the service account JSON (with `\n` or real newlines) |
| `GOOGLE_SHEET_ID` | ID from the JKOBBY Bookings Sheet URL |
| `CAL_WEBHOOK_SECRET` | Must match the Secret set in Cal.com Webhook settings |

⚠️ **Never commit `.env.local` to GitHub.** Only `.env.local.example` is committed.
⚠️ If you change env vars in Vercel, you must **Redeploy** for changes to take effect.

---

## Deploying Changes

Every push to `main` automatically deploys via Vercel:
```bash
git add .
git commit -m "your message"
git push
```

### Redeploying after changing Env Vars
1. Vercel → **Deployments** → `...` on latest → **Redeploy**
2. Uncheck **"Use existing build cache"** if you changed env vars.

---

## Google Sheet Setup (Reference)

- Sheet name: **JKOBBY Bookings**
- Tab name: **Sheet1**
- Headers (row 1): `Timestamp | Name | Email | Phone | Service | Start Time | End Time | Status | Booking UID`
- Format column D (Phone) as **Plain text** (or Number) so Sheets doesn't strip leading zeros or convert to scientific notation.
- **Share** the Sheet with the Google service account `client_email` as **Editor**.

---

## Cal.com Setup (Reference)

- **Account:** Created under barber's email (`kpobijames@gmail.com`).
- **Event types:**
  - `Adults – Cut & Groom` (60 min)
  - `Young People – Cut & Line-up` (45 min)
  - `Children – Kids Cut` (30 min)
- **Booking question:** `Phone number` toggled ON and set to **Required** on all 3 event types.
- **No payments/deposits:** Payments left OFF (cash in person at shop).
- **Availability:** Wed–Mon 8:00 AM – 9:00 PM; Sun 2:00 PM – 9:00 PM; Tue off.
- **Webhook URL:** `https://jkobby-barbershop.vercel.app/api/cal-webhook`
- **Triggers:** Booking created / cancelled / rescheduled.
- **Secret:** Matches `CAL_WEBHOOK_SECRET` in Vercel.

---

## Brand Assets & Design Notes

- **Logo:** `public/logo.png` (square crest with gold/black/neon blue).
- **Banner:** `public/banner.jpg` (portrait of the barber).
- **Gallery:** `public/gallery/*.jpg` (6 initial photos; `Total Transformation` tag reserved for future before/after photos).
- **Color Palette:** Charcoal/Black (`zinc-950` / `black`), Amber/Gold (`amber-500`), Off-white text.
- **Responsive:** Mobile-first (base styles) scaling up with `sm:` / `md:` / `lg:` breakpoints.

---

## Domains & Renewals
- **Vercel hosting:** Free (Hobby tier) — plenty for a barbershop.
- **Domain:** *(To be registered in barber's name; you manage DNS. Note who pays annual renewal here.)*
- **Google Sheets:** Free.
- **Cal.com:** Free tier (no payments enabled).

---

## Troubleshooting

- **Webhook returns 401:** Secret mismatch. Confirm `CAL_WEBHOOK_SECRET` in Vercel equals the Secret in Cal.com (note: Cal.com does not prefix the signature with `sha256=`).
- **Webhook returns 500:** Check Vercel → Project → **Logs** for `/api/cal-webhook`. Common causes: missing env var, bad `GOOGLE_PRIVATE_KEY` formatting, or Sheet not shared with the service account email.
- **Phone column empty in Sheet:** Ensure Phone question is toggled ON and Required for all 3 Cal.com event types.
- **Next.js 16 `new Date()` prerender error:** Do not use `new Date()` directly in static pages; use the cached `<Year />` component instead.

---

## Maintenance Notes (For You)

- Content is stored in `content/*.ts` files (no CMS for v1).
- Gallery photos should be raw originals (not Instagram-compressed screenshots) — `next/image` auto-optimizes.
- Test one booking after any change to Cal.com or webhook settings.
- If the barber later wants SMS reminders or deposits, revisit Phase 4 architecture (Twilio/Meta API + Stripe).

---

© 2026 JKOBBY BARBERSHOP. All rights reserved.