# Rooiberg Wander: Experience-Only Build Plan

*17 December 2026. Replaces the 3-night trail model (CLAUDE.md Part 17) once approved. Planning document: nothing here is built yet.*

> **Principle (owner, 17 December 2026):** Rooiberg Wander is the commercial gateway to experiencing RoiSan, not the booking website for four separate lodges.

---

## 1. Decisions this plan rests on

| # | Decision | Consequence |
|---|---|---|
| 1 | **The 3-night all-inclusive trail retires**, and the hidden SADC self-catered trail with it. | Its booking engine, pages and rules are switched off. The payment, email and admin layers are reused. |
| 2 | **Rooiberg Wander sells experiences only. No accommodation.** | No lodge availability, rates, discounts or payments. Lodges are a directory with outbound links. |
| 3 | **Every walk has 2 guides (legal requirement), up to 8 walkers, priced at a minimum of 4.** | One walk departure uses one guide pair; minimum charge R3,180 (4 x R795). |
| 3a | **A game drive has 1 guide and up to 8 guests.** | One drive departure uses one guide and the vehicle. |
| 4 | **Accommodation is booked and billed by each lodge** on its own platform. | The smaller-group, midweek, low-season and commission rules are out of scope. |
| 5 | **The timetable follows daylight at Rooiberg** (§5). | Times are set in data, in three seasonal timetables. |
| 6 | **There are no existing trail bookings.** | The trail can be retired outright: no bookings to honour or refund. |
| 7 | **Starting resources: 4 guides and 2 vehicles.** | Capacity is a shared pool per period (§5a): a walk takes 2 guides, a drive takes 1 guide and 1 vehicle. |

---

## 2. Scope

**In (pilot, January to March 2027):**
- Destination-led site: Home, Discover RoiSan, Experiences (Dawn Wander, Dusk Wander, Game Drive), Bush Hospitality, Where to Stay (directory), Suggested Itineraries (planning guides), Plan Your Visit and FAQ, Journal.
- Instant online booking of experiences, with optional bush hospitality, paid in full through Paystack.
- An operator admin for experience bookings, slot closures and a CSV export.
- Pilot reporting: bookings, group sizes, add-on uptake, sold-out searches, referring lodge, abandoned checkouts.
- Retiring the trail: redirects, honouring any existing bookings, updating the rules.

**Out:**
- Any accommodation booking, availability check or pricing.
- Shared departures for day visitors (a request form only, and only once the reserve's rules are known).
- Pricing admin UI, campaign tooling, A/B tests, the WhatsApp Business API, individual lodge pages.

---

## 3. Customer journey

```mermaid
flowchart TD
    A["Arrives at Rooiberg Wander"] --> B["Explores destination, experiences or where to stay"]
    B --> C{"What would you like to do?"}

    C -->|Stay and explore| D["Choose a partner lodge"]
    C -->|Already have accommodation| E["Book experiences"]
    C -->|Accommodation only| F["Choose a lodge"]

    D --> G["Book the stay on the lodge's own site (new tab)"]
    G --> E

    E --> M{"Where are you staying?"}
    M -->|Partner lodge guest| L["Build your itinerary"]
    M -->|Day visitor: later phase| N["Send a shared-departure enquiry"]

    L --> R["Choose Dawn Wander, Dusk Wander and/or Game Drive, per date"]
    R --> S["Participants per activity"]
    S --> T["Server prices it and checks guide pairs and vehicle seats"]
    T --> U{"Slot available?"}
    U -->|No| V["Offer another time or date"]
    V --> R
    U -->|Yes| W["Add bush hospitality that fits the slot"]
    W --> X["Review itemised booking"]
    X --> Y["Accept terms and pay (Paystack)"]
    Y --> Z{"Paid?"}
    Z -->|No| AA["Retry, or continue on WhatsApp"]
    AA --> Y
    Z -->|Yes| AB["Confirmation email"]
    AB --> AF["Pre-arrival email: meeting point, what to bring"]

    F --> AC["Temminck's Lodge, Tented Camp, Oukraal or Rustwood"]
    AC --> AD["Lodge's direct booking site (click counted)"]
```

The guest's answer to "Where are you staying?" is taken at their word: no verification. It sets the meeting point and gives each lodge a referral count.

---

## 4. Products and pricing

### 4.1 Experiences

| Experience | Price | Minimum per departure | Capacity per departure | Resource used |
|---|---|---|---|---|
| Dawn Wander | R795 pp | R3,180 | 8 walkers | 1 guide pair |
| Dusk Wander | R795 pp | R3,180 | 8 walkers | 1 guide pair |
| Guided Game Drive | R795 pp | R3,180 (assumed same minimum of 4: confirm) | 8 guests | 1 guide + the vehicle |

**Charge per activity** = `max(R3,180, R795 × participants)`: the minimum is the price of 4 guests. Every booking is a **private departure** for its own group of up to 8. A group of 9 or more books two departures.

| Walkers | Charge | Per person |
|---|---|---|
| 2 | R3,180 | R1,590 |
| 3 | R3,180 | R1,060 |
| 4 | R3,180 | R795 |
| 6 | R4,770 | R795 |
| 8 | R6,360 | R795 |

### 4.2 Bush hospitality (optional, per activity, for every participant)

| Add-on | Price | Fits after |
|---|---|---|
| Bush Breakfast | R245 pp | Dawn Wander |
| Drinks & Sundowners | R195 pp | Dusk Wander, Game Drive |
| Bush Braai *(name to settle, §10)* | R395 pp | Dusk Wander, Game Drive |

The server refuses an add-on on an activity it doesn't fit.

### 4.3 Rules
- Prices are VAT-inclusive, as today. Whether conservation levies apply per participant is open (§10).
- Work in cents and floor to the rand, reusing `roundRateRand` from `src/data/rates.ts` (moved to the new module).
- **The server is the only price authority.** The browser sends choices, never amounts (Part 11 unchanged).
- Payment: in full at booking. A refund and cancellation policy for experiences is needed (§10).
- One-time discount codes (migration 0020) may carry over to experience bookings: decision needed. Default: off.

---

## 5. Timetable

Daylight at Rooiberg (24.77°S, 27.73°E), 15th of each month, SAST:

| | Jan | Feb | Mar | Apr | May | Jun | Jul | Aug | Sep | Oct | Nov | Dec |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| First light | 05:08 | 05:32 | 05:48 | 06:01 | 06:14 | 06:26 | 06:28 | 06:13 | 05:44 | 05:13 | 04:50 | 04:48 |
| Sunrise | 05:33 | 05:55 | 06:10 | 06:24 | 06:38 | 06:51 | 06:53 | 06:37 | 06:07 | 05:36 | 05:14 | 05:14 |
| Sunset | 19:04 | 18:51 | 18:26 | 17:55 | 17:33 | 17:28 | 17:37 | 17:51 | 18:02 | 18:15 | 18:33 | 18:54 |

**Guidelines applied:** walks start after first light and finish before sunset (no walking in Big 5 terrain in the dark), and avoid the midday heat. The hospitality add-on follows each activity directly.

Two periods a day. Each offers a walk and a game drive, run side by side from the same guide pool.

| Season | Morning: Dawn Wander and Morning Drive → Bush Breakfast | Afternoon: Dusk Wander and Afternoon Drive → Sundowners → Bush Braai |
|---|---|---|
| **Nov to Jan** | Walk 05:30–08:30, drive 05:30–08:30 → breakfast to 09:30 | Walk 15:45–18:15, drive 15:30–18:15 → sundowners to 19:00 → braai 19:00–21:00 |
| **Feb to Apr, Sep to Oct** | Walk 06:15–09:15, drive 06:15–09:15 → breakfast to 10:15 | Walk 15:00–17:30, drive 14:45–17:30 → sundowners to 18:15 → braai 18:15–20:15 |
| **May to Aug** | Walk 06:45–09:30, drive 06:45–09:30 → breakfast to 10:30 | Walk 14:30–16:45, drive 14:15–16:45 → sundowners to 17:30 → braai 17:30–19:30 |

**How this earns as much as possible:**
- **The pool sells whatever mix comes in.** With 4 guides and 2 vehicles, each period can run 2 walks (16 guests), or 1 walk and 2 drives (24 guests), or 2 drives (16 guests). Nothing is reserved for an activity that isn't selling.
- **Ceiling at full capacity:** 24 guests per period, 48 a day, R38,160 a day before add-ons (48 × R795).
- **Guides work both periods** with the midday break between, so one team covers the day.
- Every activity leads straight into its add-on, and walk and drive groups in the same period share one breakfast, sundowners or braai setup.
- **Rota caveat:** guides need a weekly rest day under South African labour rules, so 4 guides cannot all work 7 days. Days with only 3 guides on duty drop to 1 walk plus 1 drive per period. The rota is set in data per weekday (open question 3).
- Bookings close at 12:00 the day before (catering lead time).
- A departure only exists once a booking has paid at least the minimum, so a half-filled run never happens.

**Where it lives:** `src/data/timetable.ts` holds the three seasons, slot times, days of operation, booking cut-off and how far ahead guests may book. A verify script checks every slot against the sunrise and sunset table for every day of the year.

---

## 5a. Capacity model

- **A period** is a date plus morning or afternoon. Each period has a pool: guides on duty (default 4) and vehicles (2), set per weekday in `timetable.ts` and reducible per date by closures.
- **A walk uses 2 guides; a drive uses 1 guide and 1 vehicle.** A booking line fits when the confirmed and held lines in that period, plus this one, stay within both pools.
- Example: with 4 guides and 2 vehicles, a morning that already has one walk booked can still take one more walk, or two drives, but not a walk and a drive.
- **Enforced in Postgres**, the same way the trail's `bookings_slot_guard` does it: an advisory lock per date and period, and a trigger that sums guides and vehicles in use and refuses a line that would exceed either pool. The application check is only for friendly messages.
- **Operator closures:** guide leave, weather and reserve events. They reuse the `blocked_dates` pattern, closing a whole date or a single period.
- **Availability for the browser:** a PII-free `experience_availability` view (`date`, `period`, `guides_total`, `guides_taken`, `vehicles_total`, `vehicles_taken`), from which the widget works out which activities still fit, exposed through a security-invoker function in the `private` schema as in migration 0019.

---

## 6. Data and code

### 6.1 New
| File | Purpose |
|---|---|
| `src/data/experiences.ts` | The three experiences: price, minimum, capacity, resource type, duration, age and fitness rules, which add-ons fit, page copy. |
| `src/data/hospitality.ts` | The three add-ons: price, which experiences they fit, what is included, dietary note. |
| `src/data/timetable.ts` | Seasons, slot times, resources per period, cut-off, booking window. |
| `src/data/partners.ts` | The four lodges: name, short profile, photo, outbound booking URL, referral tag. No rates. |
| `src/data/itineraries.ts` | Planning guides (for example, Waterberg Weekend and Deeper Wander), each a list of experiences per day. Used for the page and to prefill the booking form. |
| `src/lib/experience-pricing.ts` | `computeExperienceQuote()`: itemised lines in cents, minimum per departure, add-on compatibility. |
| `supabase/migrations/0028_experience_bookings.sql` | `experience_bookings` (the lead guest, `staying_at`, status, totals, processor fields, `hold_expires_at`, consent, `utm_*`, `source`), `experience_booking_lines` (activity or add-on, date, period, participants, unit and line cents, parent line), `experience_closures`, the slot guard trigger, the availability view. RLS default-deny. |
| `src/components/ExperienceBooking.astro` | The booking island: date, then activities per date, participants, add-ons, contact, itemised review, pay. A new, small component, not a fork of the 2,114-line `BookingWidget`. Its calendar and stepper styles are reused where they fit. |
| `src/pages/admin/experiences/…` | Bookings list and detail, slot calendar with closures, CSV export, pilot report. |
| `scripts/verify-experience-pricing.mjs`, `verify-timetable.mjs` | Worked pricing examples signed off by the operator; timetable against daylight; TypeScript constants against the 0028 trigger. |

### 6.2 Reused
- **Payments:** `lib/payments.ts` (`initCheckout`, `verifyTransaction`, `verifyWebhookSignature`). The webhook dispatches on a new reference prefix `ex_`, using the existing verify-then-confirm-once pattern and `payment_events`.
- **Supporting libraries:** `lib/ratelimit.ts`, `lib/email.ts` (Resend seam; new confirmation and pre-arrival templates), `lib/auth.ts`, `lib/admin.ts`, `lib/audit.ts` (new `experience_*` audit actions).
- **Enquiries:** `createInquiry` and `InquiryForm` (honeypot, POPIA note, marketing opt-in) for day-visitor enquiries and "Travelling solo?"-type requests.
- **Components:** `Section`, `PageHero`, `FaqAccordion`, `LodgeLightbox`, `RouteMap`, `ElevationChart`, `WhatsAppButton`, `Seo.astro`, `schema.ts`.
- **Content data:** `wildlife.ts` and `route.ts` (Discover RoiSan, trails section); `logistics.ts` (Plan Your Visit).
- **Journal:** the blog (`/blog`, `marketing.blog_posts`) and the marketing team, retargeted.

### 6.3 Retired (switched off, history kept)
- Trail booking: `BookingWidget`, `createCheckout` / `resumeCheckout` / `checkBookingStatus`, `RatesTable`, `/rates`, `/how-pricing-works`, `/sadc-slackpacking`, the balance-reminder cron, and the trail rules in `data/rates.ts` and `lib/pricing.ts`.
- There are no trail bookings, so the trail pages, the pre-trip and trip-info routes and the trail admin screens can go at once. **The `bookings` table and its migrations stay in place** (nothing is deleted from the database); the admin simply stops linking to them.
- `/booking/confirm` and `/booking/cancel` are reused as the Paystack callback pages for experience bookings.
- The trail verify scripts (`verify-pricing`, `-minimums`, `-window`, `-inventory`, `-calendar-states`, `-currency`) are retired along with the code they police.

---

## 7. Site structure and URLs

**Nav:** Home · Discover RoiSan · Experiences · Where to Stay · Plan Your Visit · **Book Now** (button). WhatsApp stays on every page.

| URL | Page | Status |
|---|---|---|
| `/` | Destination-led home | Rewrite |
| `/discover-roisan` | Reserve, Waterberg setting, landscapes, biodiversity, conservation, static map | New |
| `/experiences` | Overview: walking first, then game drive, then hospitality; how pricing works | New |
| `/experiences/dawn-wander`, `/dusk-wander`, `/game-drive` | Product pages, template-driven from `experiences.ts` | New |
| `/accommodation` | **Where to Stay:** a directory of the four lodges with outbound links | Rewrite, same URL |
| `/itineraries` | Planning guides with "Book these experiences" prefill | New |
| `/logistics` | **Plan Your Visit + FAQ** | Rewrite, same URL |
| `/book` | Booking page (the island) | New |
| `/blog` | **Journal** | Label only |
| `/privacy` | Updated processors and purposes | Edit |
| `/day-visitors` | Enquiry page | Later |

**301 redirects** (in `astro.config.mjs`, as for `/sanctuaries`):

| From | To |
|---|---|
| `/the-trail` | `/experiences` |
| `/rates` | `/book` |
| `/how-pricing-works` | `/experiences` (pricing section) |
| `/sadc-slackpacking` | `/` |

**Reused:** `/booking/confirm`, `/booking/cancel` (experience payment callbacks). **Removed:** `/pretrip/[token]`, `/trip-info/[token]` (token links, never indexed, no bookings use them).

---

## 8. SEO and AEO

- **Entity:** *RoiSan Reserve* (the place, Waterberg, Limpopo) → *Rooiberg Wander* (the operator) → its experiences. State it the same way in copy, schema and `llms.txt`.
- **Schema:**
  - `Organization` and `TouristDestination` (Discover RoiSan).
  - `TouristTrip` + `Offer` per experience: price R795, with the minimum stated in the description.
  - `LodgingBusiness` per partner on Where to Stay, with `url` pointing to the lodge's site.
  - `FAQPage` stays optional.
- **Keyword ownership:**
  - Home: brand and "Waterberg walking safari"
  - Discover: "RoiSan Reserve", "Waterberg reserve", birding and biodiversity
  - Experiences: "guided bush walk Waterberg", "Big 5 walk", "game drive Waterberg", "sundowners"
  - Where to Stay: "Waterberg self-catering lodges" and the four lodge names
  - Itineraries: "Waterberg weekend"
  - Plan Your Visit: getting there, safety, what to bring
- **Protect what exists:** redirect the trail pages instead of leaving 404s. Carry the trail's terrain, wildlife and Two-Man Rule content into Discover and Experiences, which keeps the most-cited facts. Labels change, URLs stay, wherever the content continues.
- **Prices render from data only.** Extend `verify-surfaces.mjs` to fail on a hardcoded R795, R3,180 or add-on price in pages, `llms.txt` or schema.
- **Rewrite `llms.txt`:** destination, experiences, prices, timetable, safety, and how to book.
- **Holding page:** the 503 coming-soon page is safe until about 31 December (§9, Phase 0).

---

## 9. Phases

Effort is for one developer, excluding waits for content and decisions. S ≈ 1–2 days · M ≈ 3–5 days · L ≈ 1–2 weeks.

### Phase 0: Foundations · S–M
- Settle the open questions in §10. None now blocks the build.
- **Replace the 503 holding page by about 28 December** with a long-stay holding homepage: it returns 200, carries brand and destination content, and keeps the inner URLs on 503 or redirects. Unless the full launch lands first.
- Add a `CLAUDE.md` **Part 19 "Experience model"** with precedence over Part 17. Retire Part 17 and the "hidden product" rules in Parts 1, 8, 10.11 and 12.
- Data files (`experiences`, `hospitality`, `timetable`, `partners`, `itineraries`) with labelled placeholders for anything unconfirmed.
- **Rules reconciliation:**
  - `brand-rules.ts`: self-catering, braai, permitted rand amounts, lodge names, the "Guaranteed Departure" line.
  - `verify-surfaces.mjs`.
  - The rooiberg-brand skill.
  - The marketing facts pack (`get_facts_pack` in `src/lib/marketing-tools.ts`).
- Keep `MARKETING_LIVE` off until the facts pack describes the new model.

### Phase 1a: Content and structure · M (about 1 week)
- Nav, footer and Book Now; Home; Discover RoiSan; Experiences and three product pages; hospitality section; Where to Stay directory; Itineraries; Plan Your Visit and FAQ; Journal label.
- Schema, sitemap, `llms.txt`, 301s; retire the trail pages.
- **Launchable on its own**, with booking by enquiry and WhatsApp, if 1b runs late.

### Phase 1b: Experience booking · L (about 1–1.5 weeks)
- Migration 0028, `db.types.ts`, `verify-admin.mjs`.
- `experience-pricing.ts`, the slot guard, the availability view.
- `ExperienceBooking` island; `createExperienceCheckout` action (zod, rate limit, honeypot, server quote, hold).
- Webhook `ex_` dispatch, confirmation and pre-arrival emails (pre-arrival from the existing pre-trip cron).
- Admin: bookings, closures, CSV, pilot report. Vercel custom events: `booking_started`, `booking_paid`, `lodge_click`.

### Phase 2: After the pilot · M–L
- Day-visitor enquiries, then shared departures if the data supports them.
- Standalone hospitality and trails pages once their content is distinct.
- A referral report per lodge to share with partners.
- Journal topics retargeted to destination and biodiversity.

### Phase 3: Optional
- Campaign landing pages, A/B tests, seasonal pricing for experiences, a pricing admin UI, the WhatsApp Business API.

---

## 10. Open questions

| # | Question | Blocks |
|---|---|---|
| ~~1~~ | ~~Walks: up to 8 walkers per guide pair, minimum charge?~~ **Answered:** up to 8, minimum of 4 (R3,180). | — |
| 2 | Game drive: **answered** 1 guide, 8 guests. Still to confirm: the same minimum of 4 (R3,180)? | Pricing |
| 3 | Resources: **answered** 4 guides, 2 vehicles. Still open: the weekly rota (rest days), and whether every day operates. Default until then: 4 guides every day, flagged for the rota. | Capacity per weekday |
| ~~4~~ | ~~Existing trail bookings?~~ **Answered:** none. | — |
| 5 | "Bush Braai": lift the "braai" rule, or rename (for example, "Bush Barbeque")? | Copy, brand rules |
| 6 | Lodge spelling: "Temminck's Lodge" / "Oukraal" (current site) or "Temminck's" / "Ou Kraal"? Tented Camp: profile, photo, booking URL. All four outbound URLs. | Where to Stay |
| 7 | Minimum age and fitness requirements per experience; children's pricing. | Product pages, booking form |
| 8 | Refund and cancellation policy for experiences; weather cancellations. | Terms, checkout |
| 9 | Conservation levies per participant (included or extra)? | Pricing |
| 10 | Hospitality menus, dietary policy, and is 12:00 the day before a workable lead time? | Add-ons, cut-off |
| 11 | How far ahead experiences can be booked (suggest 12 months)? | Calendar |
| 12 | Reserve rules for day visitors (access, numbers, priority for lodge guests). | Phase 2 |
| 13 | Operating company name and VAT number (still open from Part 14). | Tax invoices, privacy page |

---

## 11. Verification (for the build)
- `npm run check` and `npm run build`, plus the new `verify-experience-pricing.mjs` and `verify-timetable.mjs`, plus updated `verify-surfaces.mjs` and `verify-admin.mjs`.
- **SQL harness on a live database (rolls back):** the slot guard refuses the second departure when one guide pair is configured; concurrent inserts are serialised; closures block.
- **Paystack test mode end to end:** book, pay, webhook (`ex_`), confirmed, emails. Replay the webhook to prove it confirms only once.
- **Every page** at 380, 768 and 1280 px; axe and Lighthouse; Rich Results Test on the new schema.
- **Redirects:** every retired URL returns 301 to its target, and no retired URL is in the sitemap.
- **Regression:** admin login, enquiries and the marketing pages still work after the trail code is removed.
