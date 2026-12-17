# Rooiberg Wander: Experience-Only Build Plan

*17 December 2026. Incorporates "RoiSan Website: Extracted User Stories, Design Notes & Technical Specs" (17 December 2026). Replaces the 3-night trail model (CLAUDE.md Part 17) once approved. Planning document: nothing here is built yet.*

> **Principle (owner, 17 December 2026):** Rooiberg Wander is the commercial gateway to experiencing RoiSan, not the booking website for four separate lodges.

> **Design constraint:** keep the original Rooiberg Wander identity: its fonts, colours, typography and mobile-first approach. No new visual identity (§3).

---

## 1. Decisions this plan rests on

| # | Decision | Consequence |
|---|---|---|
| 1 | **The 3-night all-inclusive trail retires**, and the hidden SADC self-catered trail with it. | Its booking engine, pages and rules are switched off. The payment, email and admin layers are reused. |
| 2 | **Rooiberg Wander sells guided experiences and optional hospitality only. No accommodation.** | No lodge availability, rates, discounts, commission or payments. Lodges are a directory with outbound links. |
| 3 | **Every walk has 2 guides (legal requirement), up to 8 walkers, priced at a minimum of 4.** | A walk departure uses 2 guides; the minimum charge is R3,180 (4 × R795). |
| 4 | **A game drive has 1 guide and up to 8 guests.** | A drive departure uses 1 guide and 1 vehicle. |
| 5 | **Accommodation is booked and billed by each lodge** on its own platform. | The smaller-group, midweek, low-season and commission rules are out of scope. |
| 6 | **The timetable follows daylight at Rooiberg** (§7). | Times are set in data, in three seasonal timetables. |
| 7 | **There are no existing trail bookings.** | The trail can be retired outright. |
| 8 | **Starting resources: 4 guides and 2 vehicles.** | Capacity is a shared pool per period (§8). |
| 9 | **Keep the original brand identity** (design spec). | The redesign is a content and structure change, not a restyle (§3). |

---

## 2. Scope

**In (pilot, January to March 2027):**
- Destination-led site: Home, Discover RoiSan, Experiences (overview plus Dawn Wander, Dusk Wander and Game Drive pages, with Bush Hospitality as a section), Where to Stay (directory), Suggested Itineraries, Plan Your Visit and FAQ, Journal.
- Instant online booking of experiences across one or more dates, with optional hospitality, paid in full through Paystack.
- A day-visitor enquiry, as an option in the booking journey (no dedicated page; §6.10).
- Operator admin: bookings, resource calendar, closures, CSV export, pilot report.
- Pilot measurement: group sizes, hospitality uptake, sold-out searches, abandoned checkouts, referring lodge, lodge link clicks.
- Retiring the trail: redirects and rule updates.

**Out (from the design spec, §4):**
- Accommodation booking, availability, pricing and payment; accommodation discount categories and commission.
- Individual lodge pages.
- Shared day-visitor departures, and a dedicated day-visitor page until the reserve's rules are known.
- Standalone bookable trails; standalone hospitality bookings (an add-on always belongs to an experience).
- Lodge referral reports shared with partners (the data is collected in the pilot; the shared report comes later).
- Pricing admin UI, campaign landing-page tools, A/B testing, seasonal experience pricing, the WhatsApp Business API, advanced marketing automation.

---

## 3. Design system: keep the original

The site already has a complete token system in `src/styles/global.css`. Every new page and component uses it unchanged.

| Element | Original (keep) | Where |
|---|---|---|
| Display / headings | **Fraunces** (variable, self-hosted via Fontsource) | `--font-display`, preloaded in `Layout.astro` |
| Body / UI | **Inter** (variable, self-hosted) | `--font-body` |
| Colours | earth `#3D2B1F`, ochre `#C19A6B`, green `#4A5D23`, charcoal `#2C2C2C`, cream `#F5F0E6`, hairline; `ochre-deep` / `ochre-ink` for accessible text | `@theme` tokens |
| Accents | the per-day accents (ochre, green, terracotta) | `[data-accent]`; reused as **per-experience** accents: Dawn = ochre, Dusk = terracotta, Drive = green |
| Buttons | `.btn-primary` (ochre), `.btn-secondary`, `.btn-ghost`: considered rounding, never pills, at least 44 px | `global.css` |
| Layout | `Section`, `PageHero`, generous whitespace, asymmetric layouts, hairline borders over shadows | components |
| Motion | subtle; `prefers-reduced-motion` honoured | `global.css` |

**Rules:**
- Use tokens only, never hard-coded hex values.
- Mobile first: design at 380 px, then check at 768 and 1280 px.
- Keep WCAG 2.2 AA contrast, ochre focus rings and one `<h1>` per page.
- **Docs fix in Phase 0:** `CLAUDE.md` Parts 2 and 5 still name Playfair Display. The site has used Fraunces since the design pass, so the docs are corrected to match, and the font itself does not change.

**Answers to the spec's open design questions:**
- *Which brand assets are available?* All of them are in the repo: the fonts (npm, self-hosted), tokens (`global.css`), logos (`src/assets/images/logo-full*.png`), the favicon, and lodge and landscape photography (`src/assets/images/`, `src/data/photo-library*.ts`).
- *Which components are kept without visual changes?* `Nav`, `MobileMenu`, `Footer`, `Section`, `PageHero`, `Hero`, `FaqAccordion`, `LodgeLightbox`, `WhatsAppButton`, `InquiryForm`, `Seo`, `RouteMap`, `ElevationChart`, `SanctuaryCard` (reworked as the partner card) and the `.btn` primitives.
- *Which need refinement?* `Nav` (6 items plus a Book Now button: check the existing <1024 px hamburger breakpoint still fits), `StatsBar` (new figures), `SanctuaryCard` → `PartnerCard` (an outbound link instead of a booking CTA), and the new booking island (reusing the calendar and stepper CSS from `BookingWidget`).

---

## 4. User stories → delivery

| Story (abridged) | Delivered by |
|---|---|
| Understand what RoiSan is and where | Home hero and intro; `/discover-roisan` location section and static map |
| Discover landscapes, wildlife, biodiversity | `/discover-roisan` (`wildlife.ts`, landscape sections) |
| Understand what Rooiberg Wander offers | Home experience cards; `/experiences` |
| See the accommodation partners | Home partner strip; `/accommodation` |
| Explore the three experiences | `/experiences` plus three product pages |
| See descriptions, prices, durations, timings, requirements | Product pages, rendered from `experiences.ts` and `timetable.ts` (this season's times) |
| Book several experiences across dates | `/book`: multi-date itinerary (§9) |
| Participants per activity | Per-line participant selector |
| Add hospitality to eligible activities | Add-on selector shown only on compatible lines; checked on the server |
| Book without booking accommodation again; book independently | `/book` asks only "Where are you staying?" (optional, not verified) |
| See available dates and periods | Calendar plus per-period availability from `experience_availability` |
| Itemised price before paying | Review step: lines, minimums, effective price per person, add-ons, total |
| Pay securely | Paystack hosted checkout (`ex_` reference) |
| Confirmation and pre-arrival information | Confirmation email; pre-arrival email (meeting point by lodge, what to bring) |
| WhatsApp help | Persistent `WhatsAppButton`; a "Need help?" link with prefilled booking context in the booking flow |
| Compare the four partners | `/accommodation` cards |
| Reach each lodge's own site | Outbound links (new tab, `rel="noopener"`, referral tag) |
| Partner referrals measurable | `lodge_click` events plus `staying_at` on bookings, in the admin pilot report |
| Browse itineraries; prefill from one | `/itineraries` plus "Book these experiences" (`/book?itinerary=…`) |
| Travel, safety, what to bring | `/logistics` (Plan Your Visit) |
| FAQs on experiences, pricing, booking | `/logistics` FAQ accordion |
| Day-visitor shared-departure enquiry | Enquiry option in `/book` (§6.10) |
| Operator: view and manage bookings | `/admin/experiences` list and detail |
| Operator: close dates or periods | Closures (whole day, or morning or afternoon) |
| Operator: export | CSV export |
| Operator: see guide and vehicle use | Resource calendar (guides and vehicles used against total, per period) |

---

## 5. Customer journey

```mermaid
flowchart TD
    A["Arrives at Rooiberg Wander"] --> B["Explores RoiSan, experiences or where to stay"]
    B --> C{"What would you like to do?"}

    C -->|Stay and explore| D["Choose a partner lodge"]
    C -->|Already have accommodation| E["Book experiences"]
    C -->|Accommodation only| F["Choose a lodge"]

    D --> G["Book the stay on the lodge's own site (new tab)"]
    G --> E

    E --> M{"Where are you staying?"}
    M -->|Partner lodge or elsewhere| L["Choose dates and activities"]
    M -->|Day visitor| N["Send a shared-departure enquiry"]

    L --> S["Participants per activity"]
    S --> T["Server prices it and checks guides and vehicles"]
    T --> U{"Fits?"}
    U -->|No| V["Offer another period or date"]
    V --> L
    U -->|Yes| W["Add hospitality that fits each activity"]
    W --> X["Review itemised booking"]
    X --> Y["Accept terms and pay (Paystack)"]
    Y --> Z{"Paid?"}
    Z -->|No| AA["Retry, or continue on WhatsApp"]
    AA --> Y
    Z -->|Yes| AB["Confirmation email"]
    AB --> AF["Pre-arrival email: meeting point, what to bring"]

    F --> AC["Temminck's Lodge, Tented Camp, Oukraal or Rustwood"]
    AC --> AD["Lodge's own booking site (click counted)"]
```

The guest's answer to "Where are you staying?" is not verified. It sets the meeting point and the lodge referral attribution.

---

## 6. Pages

**Every page:**
- **Nav:** Home · Discover RoiSan · Experiences · Where to Stay · Plan Your Visit · **Book Now** (`.btn-primary`).
- **On every page:** the WhatsApp button and the footer (with Journal, Privacy and social links).
- **Copy rules:**
  - Never suggest that Rooiberg Wander sells accommodation or all-inclusive stays.
  - Experience prices render from data only.

### 6.1 Home `/` (rewrite)
- **Sections:**
  1. Hero: "Discover RoiSan. Wander deeper." Large reserve landscape, primary CTA "Book an experience" and a secondary "Discover RoiSan".
  2. Short intro: RoiSan Reserve, the Waterberg, and Rooiberg Wander as its guide.
  3. Experience cards: Dawn Wander, Dusk Wander, Game Drive. Walking first and most prominent.
  4. Landscapes and biodiversity band.
  5. Bush hospitality cards.
  6. Partner lodge strip.
  7. Suggested itineraries teaser.
  8. Closing Book Now plus WhatsApp.
- **Prominence:** the hero and the walking experiences carry the most weight. Walking is the differentiator.
- **Acceptance:** the hero is the LCP element (eager, `fetchpriority="high"`, AVIF/WebP); one `<h1>`; experience cards show "from R795 per person" from data.

### 6.2 Discover RoiSan `/discover-roisan` (new)
- **Sections:** introduction; location (2.5 hours from OR Tambo, the Waterberg, a static regional map: SVG or optimised image, no live maps); landscapes (mountain bushveld, shaded ravines, plains and wetlands); biodiversity grid (`wildlife.ts`: mammals, more than 168 bird species, trees and plants); conservation story; safety and the Two-Man Rule; links to Experiences and Plan Your Visit.
- **Reuses** the terrain, wildlife and safety content from the retired `/the-trail`, which keeps the most-cited facts.
- **Open:** map accuracy; which conservation facts are approved.

### 6.3 Experiences `/experiences` (new)
- **Sections:** the three experience cards (walks, then drive); how pricing works (R795 pp, the R3,180 private-departure minimum, effective-price table); **Bush Hospitality section** (`#bush-hospitality`: three cards with price and the activities each fits); Book Now.
- **Why hospitality is a section, not a page:** the design notes describe a hospitality page, but the spec's URL table doesn't list one. Make it a section with a stable anchor, linked from the FAQ and the experience pages. It becomes its own page later, once menus and photography make it substantial.

### 6.4 Experience pages `/experiences/[slug]` (new: one template, three entries)
- **Sections:** hero image; description; this season's departure time and duration (from `timetable.ts`, with the other seasons in a small table); price, minimum and effective-price examples; who can take part (age, fitness: placeholders until confirmed); hospitality that fits; what to bring; Book Now (prefills `/book` with this experience).
- **Content:**
  - Dawn Wander: a morning wilderness walk.
  - Dusk Wander: an afternoon wilderness walk ending at sunset with sundowners.
  - Game Drive: a guided vehicle-based wildlife drive, morning or afternoon.
- **Schema:** `TouristTrip` + `Offer` (ZAR 795, the minimum stated in the description).

### 6.5 Where to Stay `/accommodation` (rewrite, same URL)
- Intro: "Stay at one of the reserve's four private lodges, booked directly with the lodge. All are self-catering."
- Four `PartnerCard`s: photo, name, short profile, "Visit [Lodge] to book" (external, new tab, counted). No rates or room details.
- After the cards: "Then add your experiences" → `/book`.
- **Schema:** `LodgingBusiness` per lodge with `url` set to the lodge's site.
- **Open:** final naming (Temminck's Lodge / Temminck's, Oukraal / Ou Kraal); Tented Camp profile, photo and URL; all four booking URLs.

### 6.6 Suggested Itineraries `/itineraries` (new)
- Waterberg Weekend (2 nights) and Deeper Wander (3 nights), day by day, experiences only. Accommodation appears as a note: "stay at any partner lodge".
- "Book these experiences" opens `/book?itinerary=<slug>`, which prefills the activities. The guest picks the dates; everything stays editable.
- Clearly labelled as suggestions, not packages.

### 6.7 Plan Your Visit & FAQ `/logistics` (rewrite, same URL)
- **Sections:** getting there; what to bring; weather and seasons (reuse `logistics.ts`); safety and participation; FAQ accordion (`FaqAccordion`, native `<details>`); WhatsApp.
- **FAQs to cover:**
  - how booking works;
  - accommodation is self-catering and booked with the lodge;
  - pricing and the minimum;
  - group sizes;
  - hospitality is optional;
  - walking routes are chosen on the day by the guides;
  - cancellations, weather, ages, levies;
  - day visitors.
- Question-shaped headings, each answered in its first sentence (AEO).

### 6.8 Booking `/book` (new): see §9.

### 6.9 Journal `/blog` (label only)
"Journal" in the footer. The URL, the marketing pipeline and the blog sitemap are unchanged.

### 6.10 Day visitors (no page)
The spec has a day-visitor enquiry as a user story but defers the day-visitor page. Resolution: when a guest answers "Day visitor" in `/book`, the flow switches to a short enquiry (reusing `createInquiry` and `InquiryForm`: dates, numbers, activity interest). No booking, no payment. The FAQ explains it. A dedicated page comes once the reserve's rules are confirmed.

### 6.11 Privacy `/privacy` (update)
Update the purposes (experience bookings) and the processors (Supabase, Paystack, Resend, Vercel Analytics). Remove trail-specific wording.

### 6.12 Redirects (301, in `astro.config.mjs`)

| From | To |
|---|---|
| `/the-trail` | `/experiences` |
| `/rates` | `/book` |
| `/how-pricing-works` | `/experiences` |
| `/sadc-slackpacking` | `/` |

`/booking/confirm` and `/booking/cancel` are reused as the Paystack callbacks. `/pretrip/[token]` and `/trip-info/[token]` are removed: no bookings use them and they were never indexed.

---

## 7. Products, pricing, timetable

### 7.1 Experiences

| Experience | Price | Minimum charge | Max participants | Resources |
|---|---|---|---|---|
| Dawn Wander | R795 pp | R3,180 | 8 | 2 guides |
| Dusk Wander | R795 pp | R3,180 | 8 | 2 guides |
| Guided Game Drive | R795 pp | R3,180 (to confirm) | 8 | 1 guide + 1 vehicle |

**Activity charge** = `max(R3,180, R795 × participants)`. Each booking line is a **private departure** for its own group; 9 or more need two lines.

| Participants | Charge | Effective pp |
|---|---|---|
| 2 | R3,180 | R1,590 |
| 3 | R3,180 | R1,060 |
| 4 | R3,180 | R795 |
| 6 | R4,770 | R795 |
| 8 | R6,360 | R795 |

### 7.2 Hospitality

| Add-on | Price pp | Eligible |
|---|---|---|
| Bush Breakfast | R245 | Dawn Wander |
| Drinks & Sundowners | R195 | Dusk Wander, Game Drive |
| Bush Braai *(name open)* | R395 | Dusk Wander, Game Drive |

Optional. Charged for every participant on the activity it is added to. The server refuses an add-on on an incompatible activity.

**Open:** can a breakfast also follow a *morning* game drive? The spec lists Dawn Wander only, so the build follows the spec.

### 7.3 Pricing rules
- Prices are VAT-inclusive. Conservation levies are open.
- Work in cents; floor to the rand (`roundRateRand`, moved from `data/rates.ts` to the new module).
- **The server is the only price authority.** The browser sends choices, never amounts.
- Pay in full at booking.
- Discount codes (migration 0020): **disabled** for experiences by default.

### 7.4 Timetable
Daylight at Rooiberg (24.77°S, 27.73°E), 15th of each month, SAST:

| | Jan | Feb | Mar | Apr | May | Jun | Jul | Aug | Sep | Oct | Nov | Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| First light | 05:08 | 05:32 | 05:48 | 06:01 | 06:14 | 06:26 | 06:28 | 06:13 | 05:44 | 05:13 | 04:50 | 04:48 |
| Sunrise | 05:33 | 05:55 | 06:10 | 06:24 | 06:38 | 06:51 | 06:53 | 06:37 | 06:07 | 05:36 | 05:14 | 05:14 |
| Sunset | 19:04 | 18:51 | 18:26 | 17:55 | 17:33 | 17:28 | 17:37 | 17:51 | 18:02 | 18:15 | 18:33 | 18:54 |

Walks start after first light and finish before sunset, avoiding the midday heat. Hospitality follows directly.

| Season | Morning: walk and drive → Bush Breakfast | Afternoon: walk / drive → Sundowners → Bush Braai |
|---|---|---|
| **Nov to Jan** | 05:30–08:30 → breakfast to 09:30 | Walk 15:45–18:15, drive 15:30–18:15 → to 19:00 → braai 19:00–21:00 |
| **Feb to Apr, Sep to Oct** | 06:15–09:15 → breakfast to 10:15 | Walk 15:00–17:30, drive 14:45–17:30 → to 18:15 → braai 18:15–20:15 |
| **May to Aug** | 06:45–09:30 → breakfast to 10:30 | Walk 14:30–16:45, drive 14:15–16:45 → to 17:30 → braai 17:30–19:30 |

- Bookings close at 12:00 the day before (catering lead time, to confirm).
- Booking window: 12 months suggested (to confirm).
- A verify script checks every slot against daylight for every day of the year.

---

## 8. Capacity and availability

- **A period** is a date plus morning or afternoon. Each period has its own pool of **guides** and **vehicles**. The morning and afternoon pools are separate; the same guides can work both.
- **Starting pool:** 4 guides, 2 vehicles, set per weekday in `timetable.ts` (rota to confirm; default 4 guides every day). Closures can remove a whole day, one period, or reduce the pool on a date (for example, a guide on leave).
- **A walk uses 2 guides; a drive uses 1 guide and 1 vehicle.** Confirmed lines and lines on an unexpired hold count.

| Mix per period (4 guides, 2 vehicles) | Guests |
|---|---|
| 2 walks | 16 |
| 1 walk + 2 drives | 24 |
| 2 drives | 16 |

- **Ceiling:** 24 guests per period, 48 a day, before rest days and closures.
- **Rota caveat:** guides need a weekly rest day under South African labour rules. A day with 3 guides on duty runs 1 walk + 1 drive per period.
- **Enforced in Postgres:**
  - an advisory lock per date and period;
  - a trigger that sums guides and vehicles in use and refuses a line that would exceed either pool;
  - the same pattern as `bookings_slot_guard`.
  The application check exists only to give friendly messages.
- **Browser view:** `experience_availability(date, period, guides_total, guides_taken, vehicles_total, vehicles_taken)`. It is PII-free, served through a security-invoker function in the `private` schema (the migration 0019 pattern), and the widget works out from it which activities still fit.

---

## 9. Booking interface `/book`

**One island, `ExperienceBooking.astro`.** It is new and small, not a fork of the 2,114-line `BookingWidget`. It reuses `BookingWidget`'s calendar and stepper CSS and the original tokens.

| Step | What the guest does | Notes |
|---|---|---|
| 1. Where are you staying? | Partner lodge (4 options), elsewhere, or day visitor | Day visitor → enquiry (§6.10). Prefilled from `?lodge=`. |
| 2. Dates and activities | Pick a date, then morning and/or afternoon activities for it; **add another date** for a multi-day itinerary | Each date shows, per period, which activities still fit; unavailable states use text, not colour alone. Prefilled from `?itinerary=` or `?experience=`. |
| 3. Participants and extras | Participants per activity line (1 to 8); hospitality toggles on compatible lines | Shows the line charge **and the effective price per person**, plus a "minimum charge applies" note below 4. |
| 4. Your details | Lead name, email, phone, terms and privacy consent, marketing opt-in (unticked) | Honeypot, length caps, POPIA note. |
| 5. Review and pay | Itemised lines (activity, date, period, participants, charge, pp) and add-ons, with the total | "Pay R… securely" → Paystack. A "Need help? WhatsApp us" link carries the booking summary as prefilled text. |

- **Server action `createExperienceCheckout`:** zod validation; rate limit; recompute every line and the total; insert the booking and its lines with `hold_expires_at` (the trigger enforces capacity); initialise Paystack with reference `ex_…`; return the checkout URL.
- **Errors:** a slot filled during checkout → "That afternoon just filled: here's what's still open." Payment failure → retry, or WhatsApp.
- **After payment:** `/booking/confirm` shows a calm confirmation. The webhook is the source of truth.

---

## 10. Data and code

### 10.1 New
| File | Purpose |
|---|---|
| `src/data/experiences.ts` | Name, slug, description, price, minimum, max participants, resources, duration, age and fitness, compatible hospitality, page copy, accent, images |
| `src/data/hospitality.ts` | Name, price, eligible experiences, inclusions, dietary note |
| `src/data/timetable.ts` | Seasons and times per period, guides and vehicles per weekday, operating days, cut-off, booking window |
| `src/data/partners.ts` | Name, profile, photo and alt, booking URL, referral tag, meeting-point note. No rates, no availability. |
| `src/data/itineraries.ts` | Name, description, activities by day, links, prefill payload |
| `src/lib/experience-pricing.ts` | `computeExperienceQuote()`: itemised cents lines, minimums, add-on compatibility |
| `supabase/migrations/0028_experience_bookings.sql` | `experience_bookings` (lead guest, `staying_at`, status, totals, processor fields, `hold_expires_at`, consent, `utm_*`, `source`); `experience_booking_lines` (activity or add-on, date, period, participants, unit and line cents, parent line); `experience_closures`; the resource guard trigger; `experience_availability`. RLS default-deny. |
| `src/components/ExperienceBooking.astro`, `ExperienceCard.astro`, `PartnerCard.astro`, `HospitalityCard.astro` | Island and cards, on the original tokens |
| `src/pages/{discover-roisan,itineraries,book}.astro`, `src/pages/experiences/{index,[slug]}.astro` | New pages |
| `src/pages/admin/experiences/…` | Bookings list and detail, resource calendar, closures, CSV, pilot report |
| `scripts/verify-experience-pricing.mjs`, `scripts/verify-timetable.mjs` | Signed-off pricing examples; timetable against daylight; TypeScript constants against the 0028 trigger |

### 10.2 Reused
- **Payments:** `lib/payments.ts`. The webhook dispatches on the `ex_` prefix, with the existing verify-then-confirm-once pattern and `payment_events`.
- **Libraries:** `lib/ratelimit.ts`; `lib/email.ts` (new confirmation and pre-arrival templates); `lib/auth.ts`, `lib/admin.ts`, `lib/audit.ts` (new `experience_*` audit actions).
- **Enquiries:** `createInquiry` and `InquiryForm` for day-visitor enquiries.
- **Components:** the list in §3. **Data:** `wildlife.ts`, `route.ts`, `logistics.ts`, the photo library. **Journal:** the blog and the marketing team (retargeted).

### 10.3 Retired (switched off; database kept)
- **Code:** `BookingWidget`, `RatesTable`, `createCheckout` / `resumeCheckout` / `checkBookingStatus`, the trail pages, the balance-reminder and pre-trip crons, the trail rules in `data/rates.ts` and `lib/pricing.ts`, and their verify scripts.
- **Kept:** the `bookings` table and its migrations stay. Nothing is deleted from the database.

### 10.4 Analytics
- **Vercel custom events:** `booking_started`, `booking_paid`, `lodge_click`.
- **Derived from the booking tables** for the pilot report: group sizes, hospitality uptake, abandoned checkouts (expired holds), referring lodge.
- **Sold-out searches:** each time the widget shows a full period, log it to a PII-free counter (date, period, activity), using the existing `rate_limits`-style upsert pattern.

---

## 11. SEO and AEO

- **Entity:** RoiSan Reserve (the place) → Rooiberg Wander (the operator) → the experiences. Same wording in copy, schema and `llms.txt`.
- **Schema:** `Organization`; `TouristDestination` (Discover); `TouristTrip` + `Offer` per experience; `LodgingBusiness` per partner; `FAQPage` optional; `BreadcrumbList` everywhere.
- **Keyword ownership:**
  - Home: brand and "Waterberg walking safari"
  - Discover: "RoiSan Reserve", Waterberg biodiversity and birding
  - Experiences: "guided bush walk Waterberg", "Big 5 walk", "game drive Waterberg", sundowners
  - Where to Stay: "Waterberg self-catering lodges" and the lodge names
  - Itineraries: "Waterberg weekend"
  - Plan Your Visit: getting there, safety, what to bring
- **Protect existing value:** 301 the retired pages; carry the terrain, wildlife and Two-Man Rule content into Discover and Experiences; keep the `/accommodation`, `/logistics` and `/blog` URLs.
- **Prices from data only:** `verify-surfaces.mjs` is rewritten to fail on a hardcoded R795, R3,180 or add-on price anywhere in pages, `llms.txt` or schema.
- **`llms.txt`** is rewritten for the new model. The sitemap updates itself.

---

## 12. Phases

Effort is for one developer, excluding waits for content and decisions. S ≈ 1–2 days · M ≈ 3–5 days · L ≈ 1–2 weeks.

### Phase 0: Foundations · S–M
- **Holding page:** replace the 503 holding page by about 28 December with a long-stay holding homepage (200, brand and destination content, inner URLs on 503 or redirected), unless the full launch lands first.
- **`CLAUDE.md`:** add **Part 19 "Experience model"** with precedence over Part 17. Retire Part 17 and the hidden-product rules in Parts 1, 8, 10.11 and 12. Correct the font name (Fraunces) in Parts 2 and 5.
- **Data files** (`experiences`, `hospitality`, `timetable`, `partners`, `itineraries`), with labelled placeholders for anything unconfirmed.
- **Rules reconciliation:** `brand-rules.ts` (self-catering, braai, permitted prices, lodge names, the departure line), `verify-surfaces.mjs`, the rooiberg-brand skill, and the marketing facts pack (`get_facts_pack`).
- **Marketing team:** `MARKETING_LIVE` stays off until the facts pack describes the new model.

### Phase 1a: Content and structure · M (about 1 week)
- **Pages:** nav and footer; Home, Discover, Experiences and the three product pages, Where to Stay, Itineraries, Plan Your Visit; Journal label.
- **Site files:** schema, `llms.txt`, redirects; retire the trail pages.
- **Launchable on its own**, with bookings by enquiry and WhatsApp, if 1b runs late.

### Phase 1b: Experience booking · L (about 1–1.5 weeks)
- **Database:** migration 0028, `db.types.ts`, `verify-admin.mjs`.
- **Booking:** pricing module, resource guard, availability view; the `ExperienceBooking` island and `createExperienceCheckout`.
- **After payment:** webhook `ex_` dispatch; confirmation and pre-arrival emails.
- **Admin and tracking:** list, detail, resource calendar, closures, CSV, pilot report; analytics events.

### Phase 2: After the pilot · M–L
- Day-visitor page and shared departures (if the reserve allows and the data supports it).
- Standalone hospitality page; partner referral reports; Journal programme.

### Phase 3: Optional
- Campaign pages, A/B tests, seasonal experience pricing, pricing admin UI, the WhatsApp Business API.

---

## 13. Open questions

None blocks Phase 0 or Phase 1a. Items 1, 2 and 10 should be settled before Phase 1b goes live.

| # | Question | Default until answered |
|---|---|---|
| 1 | Game drive minimum: R3,180 confirmed? | R3,180 |
| 2 | Weekly guide rota: operating days and guides per weekday | 4 guides, every day |
| 3 | "Bush Braai": keep the name (lift the "braai" rule) or rename? | Placeholder name in data |
| 4 | Lodge names: Temminck's Lodge or Temminck's; Oukraal or Ou Kraal | Current site spelling |
| 5 | Tented Camp: profile, photo, booking URL | Card hidden until supplied |
| 6 | All four outbound booking URLs | Link hidden until supplied |
| 7 | Minimum ages, fitness requirements, children's pricing | Labelled placeholder |
| 8 | Refund, cancellation and weather policies | Labelled placeholder; required before taking payment |
| 9 | Conservation levies: included or separate? | Included (VAT-inclusive prices) |
| 10 | Hospitality menus, dietary policy, catering lead time | 12:00 the day before |
| 11 | Booking window | 12 months |
| 12 | Day visitors: reserve access, priority, shared-departure rules | Enquiry only |
| 13 | Operating company name and VAT number | Payment receipt, not a tax invoice |
| 14 | Discount codes on experiences | Disabled |
| 15 | Bush Breakfast after a morning game drive too? | No (spec: Dawn Wander only) |

---

## 14. Verification

- **Static checks:** `npm run check` and `npm run build`; `verify-experience-pricing`, `verify-timetable`, the rewritten `verify-surfaces`, `verify-admin`.
- **SQL harness on a live database (rolls back):**
  - with 4 guides, two walks fill the guides and a third line is refused;
  - 1 walk + 2 drives fits, and a third drive is refused on vehicles;
  - concurrent inserts are serialised;
  - closures block.
- **Paystack test mode end to end:** book, pay, webhook (`ex_`), confirmed, emails. A replayed webhook confirms only once.
- **Design and accessibility:**
  - every page at 380, 768 and 1280 px;
  - uses only the original tokens and fonts (no new hex values, `grep` check);
  - axe and Lighthouse;
  - visible ochre focus;
  - one `<h1>` per page.
- **Redirects:** every retired URL 301s to its target; none is left in the sitemap. Rich Results Test on the new schema.
- **Regression:** admin login, enquiries, the blog and the marketing admin still work after the trail code is removed.
