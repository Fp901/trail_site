# Changelog — The Rooiberg Wander

Build progress against the CLAUDE.md **Part 6 build order**. One entry per step; every step
passes `npm run verify` (astro check + build + `npm audit --audit-level=high`) before it is
marked done. Dates are the working dates.

> Standing placeholders (all steps): real photography (hero + 3 sanctuary images),
> verbatim privacy + refund/cancellation text, production domain, `og-default.jpg`,
> `llms.txt` (deferred to a content step). Resolved decisions live in CLAUDE.md / memory.

---

## 2026-12-17: Compact experience cards; every viewport checked

- **Experience cards** (`ExperienceCard.astro`, Home and Experiences): compact product cards in place of the large photo cards. Each shows what it is, the name, one line, the same four facts (when, how long, fitness, extras), the group price and "See details". Phone: a row with a small thumbnail, the facts full width below. 640 to 1179px: a wider row, the photo down the left. From 1180px: three columns with a short photo strip. All three are in one list (no more separate wide drive card).
- **Viewport pass:** every public page measured for sideways overflow at 320, 360, 390, 430, 600, 768, 900, 1024, 1180, 1280, 1440 and 1920px, and reviewed visually at 360, 768, 1024 and 1920. Fixes: long email links and URLs now wrap (the privacy page overflowed at 320px); double spacing between stacked fields on the /book form on phones; the experience time tables keep "05:30 to 08:30" on one line from 480px; the home statement band uses the frame-free wetland crop (the hide's dark window frame showed down both sides on wide screens) and lines its text up with the page edge.


## 2026-12-17: Experiences price card

- The pricing block on `/experiences` replaces the People / You pay / Each person table, which made small groups look penalised and skipped sizes, with one price card: "1 to 4 guests" as a single row, then every size from 5 to 8, and a Check dates button. The headline price now sits above its label. Every figure still comes from `activityCharge()`; `verify-surfaces` checks it.


## 2026-12-17: Dependency security update

- `npm audit fix` (no breaking changes): Astro 7.4.1 to 7.5.2, Vite 8.3.4 to 8.4.4, cross-spawn 7.1.2, `@vercel/functions` 3.13.0 (and with it a patched zod for the Vercel CLI config). Clears both critical advisories (Vite dev server, cross-spawn).
- `tar` overridden to ^8.0.2 in `package.json`: the only patched line for the node-tar symlink advisories. It is used only at build time, by the Vercel adapter's file tracer; the Vercel build output is unchanged.
- `npm audit --audit-level=high` is clean again, so `npm run verify` passes. 9 moderate advisories remain; the only fix offered for them is a breaking downgrade of `@tailwindcss/typography`, so they are left for now.


## 2026-12-17: Game drives for all ages; FAQs on each experience

- **Ages (owner decision):** walks stay 16 and over; game drives take all ages, with under-16s accompanied by a parent or guardian. `Experience.minAge` is `null` for the drive. The booking form hides the age tick for a drive, and `buildBookingRequest` only requires it for a walk. The policy clause, the Plan Your Visit FAQ and `llms.txt` say the same. The refund window stays at 45 days.
- **Experience FAQs:** each experience page ends with 5 or 6 short questions (cost, start times, safety and fitness or children and the vehicle, what to bring, the extras), with FAQPage JSON-LD. Built from the data in `src/data/experience-faqs.ts`, so no price or time is typed in.


## 2026-12-17: Discover RoiSan and Experiences redesign

- **Discover RoiSan:** "Where is RoiSan Reserve?" sits beside an earth panel of five facts (size, drive time, malaria-free, mammal and bird counts), with links to the gate on Google Maps and to Plan Your Visit. The land types become three photo cards (new `roisan-wetland.jpg`, the hide view without its black frame). The wildlife list is now a sticky giraffe photo beside plain grouped lists, with no more chip boxes. Conservation and safety sit side by side. The unfinished map placeholder is gone.
- **Experiences:** the price is stated once, in a side-by-side block (the group price, the extra-guest line, a full-width table). Bush hospitality is a menu list beside a fire photo, and the "Choose your experience" heading that repeated the H1 is gone. Fixes the missing space in "guestR795". Every price still renders from `data/experiences.ts` and `data/hospitality.ts`.


## 2026-12-17: Ages, fitness, cancellations, reply time (owner answers to the audit)

- Minimum age 16 and walk fitness "moderate to challenging", as on the previous site (`EXPERIENCE_MIN_AGE`, `fitness` per experience); drives are easy and seated. Shown under "Who can take part?" and in the booking card.
- Cancellations and refunds, same as the previous site, adapted to single experiences (`src/data/experience-policy.ts`), shown on /book: 45+ days a full refund less 5%; after that or a no-show, none; a free move or full refund if we cancel for weather or safety.
- The booking form now requires an "everyone is 16 or older" tick, checked again on the server; we reply within 1 working day (form, /book, FAQ).
- Day visitors: yes, by enquiry. New FAQs on age, fitness and cancellations.
- llms.txt: last-updated date, the group price rule, durations, age, fitness, cancellations, booking URL and reply time.


## 2026-12-17: Audit fixes, week 1 (funnel, pricing clarity, technical)

From the 17 December market research and site audit.
- Pricing said the way it works, everywhere, from the constants: "R3,180 for your private group of up to 4. Each extra guest R795, up to 8." (`groupPrice`, `extraGuestPrice`, `priceLine`).
- Hero: price in the subline ("From R3,180 for up to 4 guests"); buttons "Check dates" and "Compare walks and drives".
- Experience cards and the booking card: duration (computed from the timetable, `durationLabel`) and a "Best for" line per experience.
- Home steps reordered so the walk comes first: choose, send your date and group, stay on the reserve (lodges as a reference list; their booking links are still to come).
- /book: a real booking request. Experience, time of day (game drive only), date, group size and the extras that fit, with a running estimate; the message is optional. The server re-checks every field and works out the estimate itself (`src/lib/booking-request.ts`, tested in `verify-experience-pricing`); no migration, the checked summary is stored in the message.
- Static demo build (GitHub Pages): noindex on every page, no Vercel scripts (they 404 there), no Journal link (`import.meta.env.STATIC_DEMO`).
- JSON-LD uses the canonical host (rooibergwander.co.za) everywhere; the game drive's touristType is "Game drive", "Wildlife viewing".
- The stats bar keeps its right edge clear below 1280px, so the always-visible WhatsApp button never covers a stat.


## 2026-12-17: WhatsApp button always visible

- The floating WhatsApp button now shows on every page and screen size, at all times (it was phone only, and only while scrolling up). The footer keeps room beneath it so it never covers the Privacy link; it hides while the mobile menu is open.


## 2026-12-17: Copy pass, short and keyword-led

- Safety toned down: "Two trail guides on every walk", FGASA-qualified, under the Two-Man Rule, in the light card style (the dark safety block is gone). "Armed" now appears once, in the safety FAQ, because walkers search for it.
- Every page's copy cut to the keywords walkers search for: walking safari, guided bush walk, game drive, open safari vehicle, Big Five on foot, malaria-free, Waterberg, Limpopo, 2.5 hours from Johannesburg, bush breakfast, sundowners.
- Home: "A walking safari in the Waterberg"; "Guided walks and game drives"; "Plan your visit in three steps", each reason and step one short line.
- Experience pages: one-sentence descriptions; "What time does it start?"; "Optional extras".
- FAQs, Discover RoiSan, Where to Stay, Itineraries, Plan Your Visit and Book: one or two short sentences each. Client-supplied transfer and season copy left as written.


## 2026-12-17: Design pass on the experience site (clarity and clutter)

- Home cut from seven sections to five: hero, why walk, experiences, how it works, the call to book. The trust strip is merged into the stats bar.
- Hero rewritten around one promise: "Walk with the Big Five." with a plain subline (private walks at dawn and dusk, two armed guides, malaria-free, 2.5 hours from Johannesburg).
- An honest price line everywhere, built from data (`priceLine()`): price per person, your group only, and the minimum charge, instead of "From R795".
- Experience pages: landscape header photos; two columns from 1024px with a sticky booking card (price, group rule, this season's time, book button); "Who can take part" hidden until the owner supplies it.
- /book: the form is the main path; WhatsApp is a secondary link.
- Hospitality cards say "Goes with the Dawn Wander" in sentence case.
- Fixed words running together where a line ended before a link or an expression (`{' '}`), on discover, privacy, the enquiry form and the experiences pages.


## Experience model, Phase 1a: content and structure — 2026-12-17

The site's pages now describe the experience model (CLAUDE.md Part 19). Production still serves
the holding pages; Vercel preview deployments show the new site.

- **Chrome:** nav Home · Discover RoiSan · Experiences · Where to Stay · Plan Your Visit, with a
  "Book Now" button (`bookHref`, `/book`); new hook, default description and stats; the footer's
  Blog link is now "Journal".
- **New pages:** `/discover-roisan` (location, landscapes, wildlife from `wildlife.ts`,
  conservation, Two-Man Rule; the regional map is a labelled placeholder), `/experiences` (cards,
  how pricing works with the example table, `#bush-hospitality`), `/experiences/[slug]` (one
  template: this season's times and the year's table from `timetable.ts`, price, safety, extras),
  `/itineraries`, and `/book` (an enquiry page with WhatsApp until the Phase 1b booking engine;
  `?experience=` and `?itinerary=` prefill the message from known names only).
- **Rewritten, same URLs:** `/` (destination first, walks first), `/accommodation` (Where to Stay:
  four partner cards with outbound links, "booking link coming soon" until URLs arrive, Tented
  Camp as a labelled placeholder with a stand-in photo), `/logistics` (Plan Your Visit: safety,
  getting here, what to bring, seasons, new FAQs from `src/data/visit.ts`), `/blog` titled Journal.
- **Components:** `ExperienceCard`, `HospitalityCard`, `PartnerCard` on the original card styles
  and tokens; `FaqAccordion` takes an `items` prop. Experience photos live in
  `src/data/experience-media.ts` so the data files stay importable by the check scripts.
- **Retired:** `/the-trail`, `/rates`, `/how-pricing-works` and `/sadc-slackpacking` are deleted and
  301 to `/experiences`, `/book`, `/experiences` and `/`. The old booking engine (BookingWidget,
  createCheckout, the pre-trip and trip-info pages, the trail emails and crons) can no longer be
  reached from a public page and is removed with Phase 1b.
- **Schema:** `TouristDestination` (RoiSan), `TouristTrip` + `Offer` per experience,
  `LodgingBusiness` per lodge (not for a placeholder); the trail `TouristTrip` is gone.
- **`llms.txt`** rewritten for the experience model.
- **`scripts/verify-surfaces.mjs`** rewritten: no public page or component quotes an experience
  or extras price as a literal (probe-tested), the pricing pages read the constants, accommodation
  is never priced, the retired pages stay deleted and redirected and are linked from nowhere, and
  `llms.txt` states the current figures.
- **Still open:** privacy page wording (with Phase 1b, when the booking data changes), the marketing
  facts pack and brand skill (before `MARKETING_LIVE`), ages and fitness, cancellations and
  weather, levies, lodge booking URLs, Tented Camp details, the regional map.

## Experience model, Phase 0: data and checks — 2026-12-17

Foundations for the experience-only rebuild (CLAUDE.md Part 19, `docs/plans/experience-only-build-plan.md`).
Nothing on the site uses these files yet; the trail code is untouched until Phase 1a.

- `src/data/experiences.ts`: Dawn Wander, Dusk Wander, Guided Game Drive. R795 pp, the minimum
  derived as the price of 4 (R3,180), max 8, resources per departure (walk 2 guides; drive 1 guide
  and 1 vehicle), compatible add-ons, per-experience accents from the original tokens.
- `src/data/hospitality.ts`: Bush Breakfast R245, Drinks & Sundowners R195, Bush Braai R395 (name
  open); which experiences each fits is derived from `experiences.ts`.
- `src/data/timetable.ts`: three daylight seasons, morning and afternoon slots, the 4-guide,
  2-vehicle pool per weekday (rota open), cut-off 12:00 the day before, 12-month window.
- `src/data/partners.ts`: the four lodges as a directory (profiles without trail references, existing
  photos, outbound URL plus referral tag). Tented Camp hidden until its details arrive; no link is
  shown until a URL is supplied.
- `src/data/itineraries.ts`: Waterberg Weekend and Deeper Wander, experiences only (draft content).
- `scripts/verify-timetable.mjs`: every day of the year against computed first light and sunset at
  Rooiberg with a 5-minute margin (a 04:30 summer start fails on all 92 days of that season).
- `scripts/verify-experience-pricing.mjs`: the spec's price table, participant limits, add-on fit,
  and that every itinerary uses only experiences, periods and add-ons that exist and fit.

---

## Temporary coming-soon page during the overhaul — 2026-12-17

While the site is rebuilt, every public page answers **503 Service Unavailable** with
`Retry-After: 86400` and a self-contained holding page (brand colours, Instagram and Facebook
links only; no personal contact details). A 503 is Google's documented signal for a short outage: indexed pages
and rankings are kept and recrawled later. Meant for under two weeks.

- `src/middleware.ts` (new): serves the holding page; passes through admin, `/api/` (webhook,
  crons, marketing tool server), `/_actions`, `/booking/`, `/pretrip/`, `/trip-info/`, assets,
  `robots.txt`, sitemaps and `llms.txt`. Fixed string, no user input; its own strict CSP header;
  `Cache-Control: no-store` so relaunch takes effect at once. Skipped in `astro dev`.
- `astro.config.mjs`: `output: 'server'` on the Vercel build, so the middleware runs in front of
  every page (the adapter's edge middleware does not cover prerendered pages). Sitemap unchanged.
- **Relaunch:** delete `src/middleware.ts` and remove `output: 'server'`.
- **Long-stay stage (added 2026-12-17, switches itself on 2026-12-28 SAST):** the rebuild runs past
  the two weeks a 503 is safe for, so from 28 December the **home page** answers 200 with an
  indexable holding page ("Discover RoiSan. Wander deeper.", canonical, OG tags, the reserve and
  experience facts the site already publishes, no prices). Every other public page stays 503; their
  URLs are rewritten or 301-redirected at relaunch. Tested with a faked clock either side of midnight.

---

## Commercial model v4: all-inclusive flagship, SADC rates, tapered start (memo 15 Sep 2026) — 2026-09-16

Implements the operator's 15 September 2026 memo to Francois and the 5 September 2026 business
plan as the live commercial model, retiring Booking v3.1's per-person-per-night, catering-choice,
Wednesday/Thursday-buyout model. Numbers traced against the memo's own rate table before anything
was written: R15,900 / R12,720 (2027) and R17,172 / R13,737 (2028) all reproduce exactly.

### The model

1. **One flagship on the public site.** The all-inclusive **catered** walking safari is what
   `/rates` sells. The self-catered product still exists in the booking engine but is reachable
   only from the hidden `/sadc-slackpacking` page (the QR target on the marketing PDF), per
   business plan §5.3: mixing a self-catering version into the main site confuses the DMCs the
   inbound bookings depend on.
2. **Three products = catering x residency.** Catered/international (min 2, 24-month window),
   catered/SADC (min 2, 12-month window, 30% off), self-catered/SADC (exactly 8, 12-month window).
   International self-catered is not sold: the hidden page states the 100% premium that applies to
   a guest who cannot show SADC proof at check-in, which is an on-the-day operator matter.
3. **Rates are PER PERSON, PER TRIP.** `data/rates.ts` now holds one figure per product for the
   whole 3-night trail (`BASE_PP_TRIP`), not a nightly rate multiplied at the edges. The trail is
   always exactly 3 nights, so a nightly figure implies a duration decision that does not exist,
   and the operator's own table is per trip. Nothing downstream divides by nights.
4. **Annual increases live in the engine**: +8% from 1 January 2028 and a further +5% in 2029
   (`RATE_YEAR_MULTIPLIER`, compounding to 1.134). A start date is priced by the calendar year it
   begins in. **Flagged:** a date beyond 2029 holds the 2029 multiplier rather than inventing a
   fourth year.
5. **Rounding is FLOOR to the whole rand**, applied once after the whole discount chain, because
   12,720 x 1.08 = 13,737.60 and the operator's published table reads R13,737. It also always
   rounds the guest's way. `roundRateRand()` in `data/rates.ts` is the single definition.
6. **Tapered start.** Tuesday, Wednesday and Saturday are not start days for any date up to
   31 December 2028, so departures run Sunday, Monday, Thursday and Friday. Enforced in
   `lib/pricing.ts`, the widget, `createCheckout` and the `bookings_window_guard` trigger.
7. **Booking opens 1 April 2027** (was 15 January 2027). The rolling per-product windows still
   anchor to the later of today and that date, so each window opens at its full length on launch
   day rather than being eaten into by the wait.
8. **The Wednesday/Thursday exclusive-buyout day rule is gone.** Every open start day works the
   same way: 8 places, the first booking opens the date and locks its catering, later bookings
   join in 2s. "Exclusive" is no longer a product — it is what a group of 8 gets by taking every
   place, and `booking_type` is now DERIVED by the DB trigger rather than asserted by the caller.
9. **Guaranteed-departure status.** Once a date carries a booking, the calendar and preview show
   the memo's exact line: "Guaranteed Departure: 2 of 8 spots booked. 6 spots available."
10. **The Thursday/Friday self-catered weekend premium is set to zero** (`WEEKEND_PREMIUM`), kept
    as a named constant rather than deleted because the memo says it may return once seven start
    days a week run.
11. **VAT.** The memo prices everything VAT-inclusive and adds VAT to the "every rate includes"
    line, so customer-facing copy and the payment receipt now say so ("Prices include VAT at 15%
    and all reserve conservation levies"), replacing the v2 "No VAT is charged" wording.
    **Flagged, not invented:** a SARS-compliant *tax invoice* needs the operating company's VAT
    registration number, which has not been supplied (the entity is being re-registered), so the
    guest document stays a **receipt**. `lib/email.ts` carries a comment naming exactly what to
    add when the number arrives.

### The rates page never names the self-catered product, 17 September 2026

The copy was already clean, but the **calendar legend on `/rates` read "Running, other catering"**,
and a date opened as self-catered announced itself as "already running as self-catered" in its
`aria-label`. On a page that sells one product to the international market, that advertised the
existence of a second one.

- The `cateringLocked` cell state survives internally (the reason is genuinely different from
  "full", and `data-state` is useful when debugging) but it is now **drawn and described exactly
  like any other unavailable date**: one neutral reason, "already taken by another group".
- The legend drops to **three keys**: open, guaranteed departure, unavailable. `CellVisual` loses
  `'locked'`, so `.bcal__cell--locked` and `.bcal__key--locked` join `--exclusive` as dead CSS,
  flagged in `docs/css-tailwind.md`.
- `verify-calendar-states.mjs` now fails the build if a cell or legend string ever names the other
  product again, or if the legend and the appearances stop matching one-to-one.

Verified against the built output: `/rates`, `/`, `/logistics` and `/how-pricing-works` contain
zero occurrences of "self-catered", "uncatered" or "other catering".

### Closing the client-side rate-band leak, 17 September 2026

The previous round removed the resident rate from every rendered page, but the widget still
shipped `residentFactor: 0.7` and the 16 country codes it applied to in its `data-rates`
attribute, because the on-page estimate is computed in the browser. That was not an inference a
determined reader could make: it was the policy, in plain JSON, in view-source, on the page
written for the international market.

**The page now ships no rate data at all.**

1. **New `getRateContext` action.** Takes `{ country, catering }`, derives the band server-side
   through the same `residencyForCountry()` mapping `createCheckout` uses, and returns the base
   per-person rate **for that band only**, whether to ask for the ID confirmation (as a boolean,
   never a band name), and how far ahead that guest may book. Rate-limited 40/min per IP.
2. **The widget fetches it on country change** and computes its estimate from that one figure.
   `BASE_PP_TRIP`, the resident factor, the country set and the two window lengths are all gone
   from the serialised blob; the band name is gone from the bundled JS entirely. Verified against
   the built output: zero occurrences of the band in the HTML or in any JS chunk, and no money
   figure left in `data-rates`.
3. **The calendar ships the shorter of the two ceilings** and the server extends it once the
   guest's own window is known, so we never advertise a date the guest then cannot book.
4. **Failure is never guessed.** If the fetch fails the widget says so on the field, leaves step 2
   incomplete and lets the guest retry; it does not fall back to a rate.
5. **Side benefit:** the estimate and the charge now resolve from the same constants through the
   same code path, so the two cannot drift.
6. `verify-surfaces.mjs` now fails the build if the blob carries a rate figure, if the widget stops
   fetching its context, or if `createCheckout` ever accepts a band from the browser again.

Chosen over full server-side quoting: six places price a date (calendar labels, preview, the
soonest-available list, the review card), so quoting each would need a batched month endpoint and
a round-trip per interaction, and would cost the per-date prices in the calendar. Fetching one
base rate per country keeps the whole UI and closes the disclosure.

### Copy review round 2 and the country dropdown, 16 September 2026

**Tone pass (A1 to B5 of the review), applied as approved:** the Day 2 and Day 3 itinerary copy
loses "the payoff is huge" and "The view, the pool and the fire are waiting"; Blackwood stops
telling the guest to watch the sunset; Oukraal's "evening sounds of the wild are close" becomes
"the bush closes in around the lodge"; the homepage sundowner step stops issuing instructions; the
statement band becomes "15,000 hectares of Big 5 reserve, crossed on foot"; the safety heading
loses its full stop; "rather than a sedentary vehicle safari" becomes "crossed on foot rather than
viewed from a vehicle", since the first version disparaged a product most DMC partners also sell;
the slackpacking FAQ is answered plainly (and no longer says "rather than huts", per the operator);
the conservation-levy answer is rewritten in plain English **and no longer publishes the 18% cost
structure**; and the rate-year explainer leads with the rate being locked in rather than with an
increase.

**The resident rate is now never disclosed on the public site** (operator decision). The site is
written for the international market and the SADC rate is marketed separately, so:

1. **Step 2 is a country dropdown.** "Country of residence", a native `<select>` over the full ISO
   3166-1 list (249 entries, names and sort order from ICU rather than hand-typed, with overrides
   where ICU's rendering is not booking-form English). The self-catered mount offers only the 16
   SADC states, since that product is not open to anyone else. **New file:** `data/countries.ts`,
   which holds the list, the SADC set and the one `residencyForCountry()` mapping.
2. **The band is derived server-side from the country code.** `createCheckout` now takes `country`
   and derives the band itself; the browser no longer sends a band at all, so a tampered payload
   cannot buy the resident rate by asserting one.
3. **Nothing on a public page names the band.** The rate cards are gone, the "SADC resident, 30%
   less" line is gone from the price breakdown (a guest is quoted one rate, not a rack rate with a
   reduction beneath it), the residency factor is gone from `/how-pricing-works` (three factors
   now, not four), and `llms.txt` no longer mentions it. The declaration field was renamed
   `residencyDeclaration` because field names are readable in page source, and one user-facing
   status message that still said "SADC" was caught and fixed.
4. **`verify-surfaces.mjs` now enforces this**: it fails if any public page, or `llms.txt`, or the
   widget's markup, or any user-facing widget string names the band.
5. **Honest limit, documented in the widget header and in CLAUDE.md Part 17:** the bundled widget
   JS still carries the band internally, because the on-page estimate is computed client-side.
   Removing that residual means fetching the quote from the server on each date or country change.
   Flagged rather than faked.
6. **`lead_country` added to migration 0016** (still unapplied, so edited in place rather than
   adding an 0017). Storing it keeps the reason for the band auditable and gives the operator the
   source-market breakdown the DMC strategy depends on.

### Operator copy review, 16 September 2026

Applied on top of the v4 implementation, after the operator previewed the branch:

1. **Hero eyebrow** drops "Luggage portage · Hearty bush hospitality" for
   **"Malaria-free Big 5 reserve · Rooiberg, Limpopo"**. The competitor register this was measured
   against is place-led and flat (RETURN Africa: "Walk the wild frontier of northern Kruger"),
   not a list of sensory selling points.
2. **`/rates` carries no SADC reference and no forward-looking operational detail.** The discount
   note under the rate table is gone, along with the taper end date, the 2029 opening and the
   24/12-month windows. Those rules still hold; the calendar enforces them by not offering the
   date. "How a departure works" becomes **"How booking works"**: three numbered steps, one fact
   per sentence. The intro and the booking lead-in were cut to match.
   **Note:** the booking widget on that page still says "SADC resident" on its rate card, because
   the guest has to self-identify into the band. Flagged for the operator.
3. **Widget step 2 is now "Country of residence"** (was "Where you live"), the standard
   travel-industry phrasing, with the legend "Where does your group live?".
4. **`/sadc-slackpacking`**: "charged a 100% premium" becomes **"charged at international
   rates"** — a departure from the memo's verbatim wording, at the operator's request.
5. **`/accommodation`**: "bedding included" removed from the amenity chips on all three lodges.
6. **`/logistics`**: the **"Food & provisions"** section removed, the one telling guests to
   pre-order groceries from Checkers Bela Bela. It was a self-catering leftover that contradicts
   an all-inclusive product. "Transfers & transport" beneath it is untouched. (First pass removed
   the wrong block — the all-inclusive Dining block — which has been restored.)

`verify-surfaces.mjs`'s start-day guard was relaxed from "the rates page must read
START_DAYS_DISPLAY" to "a page may stay silent on start days, but must not type weekday names by
hand" — the rates page is now deliberately silent.

### Copy and pages

- **Home** (`src/pages/index.astro`, `Hero.astro`, `data/site.ts`): hero eyebrow is now
  "Malaria-free &middot; Luggage portage &middot; Hearty bush hospitality &middot; Rooiberg,
  Limpopo" (the memo's "* luggage portage * hearty bush hospitality *", read as separators); the
  tagline everywhere becomes "An all-inclusive, point-to-point walking expedition with private
  trail guides connecting three private safari lodges" (one `site.hook`, so the hero and the
  footer change together, which is what the memo asks for); the intro carries the memo's new
  paragraph verbatim, including the dining sentence and the "book out all 8 spots" exclusivity
  line; the beta bar states 1 April 2027 with the minimum 2 / maximum 8 wording. **The "Why walk
  the Rooiberg Wander" section is deleted** (memo p.5) — its Exclusive and Shared-departure
  columns described the retired day-of-week model.
- **Rates** (`pages/rates.astro`, `RatesTable.astro`): the matrix is now year x season for the
  flagship only ("All inclusive 2027 / 2028"), with the SADC discount as the note beneath it, per
  the memo. "Two ways to book" is deleted; a single "How a departure works" block states who a
  departure takes and which days run. The includes line drops lodge staff, bedding, ice, wood and
  WiFi and adds meals and VAT. One `Offer` in the JSON-LD, not two.
- **How pricing works**: rewritten around the four factors that now move the price (residency,
  season, rate year, last-minute), with a worked example computed from `lib/pricing.ts`.
- **Lodges** (`accommodation.astro`, `data/sanctuaries.ts`): the "one standard" sentence is the
  memo's shortened version, and Oukraal's paragraph ends "with a pool, fire-side and dinner
  waiting". **Judgement call, flagged:** the self-catering amenity chips (equipped kitchen, fridge
  and ice, firewood) were removed from all three lodges, because an all-inclusive guest does not
  cook. The memo does not ask for this directly; it follows from the repositioning. Restore them
  if the operator wants the lodges' kitchens still shown.
- **Logistics** (`data/logistics.ts`): the "Self-catered or fully catered" block becomes
  "All-inclusive, hearty bush hospitality", drawn from business plan 6.2/6.3 (bush brunch, fixed
  wholesome menu without nuts or shellfish, limited scope for specific diets, curated daily wine
  and beer with spirits excluded). **Operator to confirm that copy.** The group-size FAQ, the
  lodges FAQ and the luggage FAQ follow the new model, and "What is slackpacking?" becomes "Is
  this a slackpacking trail?", answered in flagship terms and kept deliberately for search.
- **`/sadc-slackpacking` (new, unlisted)**: the memo's four paragraphs verbatim, the derived rate
  line, what is and is not included, and the booking widget mounted self-catered. `noindex`, and
  excluded from the sitemap in `astro.config.mjs`. Deliberately NOT added to robots.txt: a
  Disallow line would publish the URL to anyone who reads it.
- **`public/llms.txt`**, `data/schema.ts`, and every page title and meta description updated for
  the flagship; "slackpacking" is gone from the public product language except where it names the
  hidden product or answers the search query.

### Code

- **`src/data/rates.ts`** rewritten: `BASE_PP_TRIP`, `SADC_DISCOUNT`, `RATE_YEAR_MULTIPLIER`,
  `TAPER_*`, `INTL_CATERED_WINDOW_MONTHS`/`SADC_WINDOW_MONTHS`, `minPartySize()`, `PRODUCTS` +
  `productLabel()`, `rateFor()` and a `rateRows` matrix derived from it. Gone: `UNCATERED_PP_NIGHT`,
  `CATERED_PP_NIGHT`, `ppSharingRand`, `EXCLUSIVE_SIZE`, `SHARED_OPEN_MIN_*`, `SHARED_TOPUP_MIN`,
  `bookingRules`.
- **`src/lib/pricing.ts`** rewritten around `ppTripCentsFor()`; adds `isTaperBlocked()`,
  `isAllowedStartDay()`, `rateYearFor()`, `windowMonthsFor()`, `bookingTypeFor()`. Split-payment
  (45 days / 50% deposit / 45-day balance) is untouched.
- **`supabase/migrations/0016_commercial_v4.sql`** (NOT yet applied): migrates `residency`
  'local' -> 'sadc' and re-adds the CHECK, adds `residency_declared_at`, rewrites
  `bookings_slot_guard` (one rule per date, product minimums, catering lock, derived
  `booking_type`) and `bookings_window_guard` (1 Apr 2027, 24/12-month windows, taper days),
  drops the now-redundant `bookings_unique_start_date` index, and reshapes `departure_inventory`
  to carry `seats_taken` and drop `is_exclusive`.
- **`src/actions/index.ts`**: `createCheckout` takes `residency` + `sadcDeclaration`, validates the
  product/residency pairing, the taper and the per-product window, and maps the new `RW_*` codes
  (`RW_OPEN_MIN`, `RW_TOPUP_MIN`, `RW_CATERING_LOCKED`, `RW_FULL`, `RW_TAPER_DAY`,
  `RW_GROUP_TOO_LARGE`). `adminCreateCompBooking` now follows the product minimums on any day
  (comps stay exempt from taper and windows); `adminMoveDates` maps the new codes.
- **`src/components/BookingWidget.astro` rewritten** (2,195 -> ~1,780 lines). Catering is now a
  PROP, not a question, which is what retires the Path A / Path B split. Five steps: group,
  where you live (with the SADC declaration), date, details, review. Path B, the buyout cell state,
  the two-way catering prompt and the dead `exclusiveOnly`/`lastMinuteOnly`/`highSeasonOnly` filter
  state are all gone. Kept: the sparse-inventory contract in one `departureFor()`, the roving-
  tabindex calendar, the date preview, the abandoned-checkout resume flow and the interest capture.
- **`src/lib/email.ts`**: product + rate rows on the confirmation and operator notification, a
  SADC "bring ID to registration" line, and the VAT-inclusive receipt footer.
- **`src/data/policies.ts`**: refund-policy intro no longer describes an exclusive buyout product;
  the prices clause states VAT inclusion.

---

## Booking v3.0: occupancy-first widget restructure ("Workstream A") — 2026-07-28 (NOT yet committed/pushed)

UX restructure only — no rate changes, no migration changes, no commercial model change. Ships
against the exact pricing/day-of-week model documented in Booking v2.2. `npm run check` +
`npm run build` clean; the new crossover copy was traced for every group size 1-10 against the
live rate constants and matches the design doc's table exactly.

Before writing any code, three of the six defects an audit doc flagged as needing fixes were
ground-truthed against the actual repo and found already resolved by earlier work this session:
exclusive group-size caps were already enforced in the `bookings_slot_guard` trigger, the
group-size `<select>` already topped out at 10 (not 12), and the trigger's Sunday/Monday
handling was already internally consistent. Only three defects were real and are fixed below.

1. **Occupancy now leads, not catering** (`BookingWidget.astro`). The old single 3-way radio
   group (self-catered / catered / shared) conflated two independent dimensions — occupancy
   (private vs shared) and catering (a real choice only on the private branch, since shared is
   always catered). Step 2 is now two cards, "Join a shared departure" vs "Take the whole
   trail," each showing the live total for the current group size; Step 3 (catering) renders
   only on the private branch, replaced by a static "Shared departures are fully catered" line
   otherwise. The wire payload is unchanged (`startDate`, `groupSize`, `catering`); `bookingType`
   stays derived server-side from `isSharedDay()`.
2. **Crossover copy fixed (was defect: unreachable).** The old `[data-crossover-hint]` only ever
   fired when shared undercut self-catered by ≤R2,000 — a threshold last true under a previous
   set of rate constants, unreachable at the current R54,000/R105,000/R5,000pp figures. Replaced
   with a parametric function (comparing the live rate constants directly, not a hand-written
   table) that produces the exact wording spec'd for every group size, e.g. "The whole trail
   costs less than sharing: R6,000 less" at 4 walkers, "...costs exactly the same as sharing" at
   7, "...is R15,000 less than sharing" at 8.
3. **Silent price-changing fallback fixed (was P0 defect).** Previously, if a group-size change
   invalidated the selected catering or occupancy option, the widget silently unchecked it,
   fell back to self-catered, and re-filtered the calendar with no notice — on the
   catered-to-self-catered case that's a R51,000 change with nothing telling the guest. Both
   fallback paths (occupancy and catering) now show a `role="status"` notice naming the old and
   new choice before the calendar re-filters.
4. **Calendar seat counts are now visible**, not just in `aria-label` — shared-mode dates show a
   small "N left" badge under the day number (`.bcal--shared` modifier grows the cell to fit it;
   private-mode cells are unaffected). `applyFilter()`'s re-homing to the first bookable month
   and the `cache: 'no-store'` fetches are both preserved verbatim, as specified.
5. **Deposit rule promoted to Step 2** — an indicative "Pay today: 50% if you book more than 45
   days ahead" note now appears before a date is chosen, not only after.
6. **Abandoned-checkout recovery is no longer a silent auto-redirect.** Returning to the page
   (back button, bfcache, or a fresh visit) with a stashed pending reference now shows a
   `role="status"` confirm prompt — "Continue to payment" or "Release it" — instead of
   immediately cancelling the hold. The bfcache-thaw detection logic is preserved verbatim.
7. **New `resumeCheckout` action** (`actions/index.ts`) backs both the confirm prompt above and
   the duplicate-booking conflict below: given a live pending hold (matched by `reference` or by
   `leadEmail`), it issues a fresh Paystack reference for the *same* booking row (same amount,
   no new inventory claimed) and returns a new `authorization_url`. Rate-limited 5/min/IP.
8. **Duplicate-booking message now distinguishes confirmed vs pending (was defect: one generic
   message).** A confirmed trip gets a "contact us" message with no self-service path; a live
   pending hold gets "You can resume that payment instead of starting a new one," and the widget
   shows a "Resume payment" button wired to `resumeCheckout`. The button-detection is keyed off
   the literal message text, kept in sync by a comment on both sides.
9. Two new user-facing strings (the crossover copy and the new "no booking found" error) briefly
   used em-dashes; caught in review and swapped for colons/periods per the standing no-em-dash
   copy rule.

**Explicitly not touched at the time** ("Workstream B" of the same audit doc, gated behind
unanswered commercial decisions): `rates.ts`, `pricing.ts`, `0013_booking_v2.sql`'s
day-of-week/capacity rules, `BOOKING_OPEN_DATE`/forward-booking-window logic, and seasonal or
last-minute pricing. **Superseded below** — the "Rooiberg Wander Booking & Pricing Policy" brief
resolved these decisions and Workstream B is now implemented (Booking v3.1).

---

## Booking v3.1: per-person-per-night commercial model ("Workstream B") — 2026-07-28

Implements the "Rooiberg Wander Booking & Pricing Policy" brief as the live commercial model,
retiring the flat-group-rate product entirely. `npm run check` + `npm run build` clean; price
math traced numerically across season × day-of-week × catering × group-size combinations against
`lib/pricing.ts` (season boundaries, weekday/weekend premium, last-minute discount, split-payment
threshold, both rolling booking windows) — all matched the brief's worked examples.

1. **Every departure is now priced per person per night** (`data/rates.ts`, `lib/pricing.ts`).
   The old flat R54,000/R105,000 group rates and the R5,000pp shared rate are gone. Self-catered:
   R1,100 pp/night midweek, R1,500 pp/night on a Thursday/Friday start (high season); catered:
   R4,800 pp/night flat, any day (high season). All rates drop 20% outside the high season
   (1 Apr-31 Oct, plus 15 Dec-15 Jan).
2. **Two departure types, redefined by day of week.** Wednesday or Thursday is now an exclusive
   buyout for **exactly 8 guests** (the universal 2-guides:8-walkers safety cap — confirmed by the
   user as a hard correction from an earlier 8/10 split), either catering. Every other day is
   shared/flexible: the first active booking on a date needs 4 or more people and its catering
   choice **locks the date**; later bookings need 2 or more and must match, up to 8 seats total.
   This replaces the old Tuesday-Saturday-private / Sunday-Monday-shared-catered-only split.
3. **Rolling, per-catering booking windows** replace the single fixed `BOOKING_OPEN_DATE` ceiling
   (which is kept, unchanged, as the separate site-wide soft-launch gate it always was — the two
   now combine: `earliestBookableDate()` is the later of the two). Catered trips can be booked up
   to 18 months ahead; self-catered up to 8 months ahead, both measured from "today."
4. **Last-minute discount**: a self-catered booking made 8-21 days before arrival gets 22% off.
   Never applies to catered.
5. **Migration `0013_booking_v2.sql` rewritten** (not yet applied to any environment — safe to
   edit in place): `bookings_slot_guard` now enforces Wed/Thu-only + exactly-8 for exclusive rows,
   and the open(4+)/top-up(2+)-with-catering-lock rules for shared rows, via a `min(catering)`
   lookup under the existing advisory lock. `shared_slot_availability` now also exposes the
   locked catering per date (`NULL` for an unopened date) so the widget can filter out a
   catering-mismatched date even when seats remain.
6. **`actions/index.ts`**: `createCheckout`'s validation rewritten for the new day/group/window/
   catering-lock rules (with a pre-insert DB lookup for a friendly conflict message before the
   trigger's authoritative check); `adminMoveDates` and `adminCreateCompBooking` updated for the
   same day/size rules and new `RW_*` error codes.
7. **`BookingWidget.astro` restructured** from the Booking v3.0 five-step, occupancy-first flow
   down to four steps: group size, catering (now a real choice on every departure type, not just
   the old private branch), calendar, details. The "occupancy" concept from v3.0 is gone entirely
   — since exclusive and shared now share one price table, a guest of 8 taking a shared date alone
   is priced identically to a Wed/Thu buyout, so the choice is fully implied by group size +
   catering + the date picked, not a separate preference. The calendar now reads both
   `unavailable_windows` and `shared_slot_availability` (seats + locked catering) to compute
   per-date bookability, and shows a last-minute-discount note on the total when it applies.
8. **Copy sweep** for the new model across `RatesTable`/`rates.astro` (rates matrix, JSON-LD
   offers, booking-area copy), `index.astro` (feature grid, hero promise line), `public/llms.txt`
   (group/price/booking-window paragraphs), and `lib/email.ts` (booking-type labels in the
   confirmation, operator-notification and receipt emails — "Sun/Mon"/"Tue-Sat" phrasing replaced
   throughout, since neither departure type is tied to a fixed day range any more).

**VAT note (interpretation, flagged, not a fabrication):** the pricing brief calls its figures
"VAT inclusive," but the operator is confirmed **not** VAT-registered. These rates are implemented
as the plain full amount charged — one all-in number — with no VAT number, tax-invoice language,
or VAT breakdown invented. Flag for the operator if real VAT registration is actually intended.

**Not touched, unchanged:** the 50%-deposit/45-day-balance payment plan, the 45-day refund
policy, and the pre-trip acknowledgment logic (already catering-conditional from an earlier fix).

**Follow-up copy sweep (same day):** a second pass caught stale booking-model/capacity copy the
first sweep missed, all fixed to the exactly-8/Wed-Thu/shared-flexible model above, none touching
unrelated wording: the homepage `StatsBar` stat (`site.ts` `stats`, was "Uncatered up to 10 ·
Catered up to 8"), the `logistics.ts` catering block and "How big is the group?" FAQ answer, the
`accommodation.astro` lodge-capacity note, the `TouristTrip` JSON-LD description (`schema.ts`),
the admin booking-detail "Type" label and the admin comp-booking form (`new.astro`) — its group
size selector still defaulted to 2 and offered up to 10, which would have failed the exactly-8
buyout rule server-side on every submission, so it's now a fixed, read-only 8, with a Wed/Thu-only
hint and updated warning copy. A `global.css` comment referencing "Shared Monday departure" was
also corrected (the badge text it describes was already accurate).

**Follow-up fix (same day):** the rolling per-catering windows were initially anchored to "today,"
which meant a narrow ~10-week self-catered window right after the 15 Jan 2027 launch (the 8-month
ceiling was already rolling forward during the wait for launch day). Fixed by anchoring
`latestBookableDate()` to the *later* of today and `BOOKING_OPEN_DATE` (a new `windowAnchor()`
helper in `lib/pricing.ts`, mirroring `earliestBookableDate()`'s own "later of the two" rule): the
window now opens at its full length the moment booking opens, and after launch behaves exactly as
before (rolling from today). Verified numerically pre-launch, at launch, and well after launch.

---

## Booking v2.2: new pricing/day-of-week model, Temminck's Lodge rename, guide wording — 2026-07-11

A second, larger same-day revision covering pricing, the private/shared day split, a lodge
rename, and a sitewide "armed guides" wording change. `npm run check` + `npm run build` clean;
pricing and day-of-week logic spot-checked against the live TypeScript source (`lib/pricing.ts`,
`data/rates.ts`) for R54,000/R105,000/R15,000pp totals, the 45-day deposit/full-payment split,
and Sunday/Monday vs Tuesday-Saturday classification.

1. **New pricing.** Private self-catered **R54,000/group** (up to 10 guests, replaces
   R52,174); private catered **R105,000/group flat** (up to 8 guests — the catered cap dropped
   from 10 to 8, replaces R112,174); shared/mixed **R5,000 pp/night** (R15,000 pp for the
   3-night trail, replaces R3,435 pp/night). `GROUP_RATE_UNCATERED`/`GROUP_RATE_CATERED`/
   `SHARED_PP_NIGHT` in `src/data/rates.ts`; new `UNCATERED_MAX_PEOPLE`/`CATERED_MAX_PEOPLE`
   constants replace the old "+2 by special arrangement" 12-guest ceiling, which is retired
   entirely (removed from every page and FAQ that mentioned it).
2. **Day-of-week split changes.** Private/exclusive bookings now run **Tuesday to Saturday**
   only (previously any day except Monday); shared/mixed departures now run **Sunday or Monday**
   (previously Monday-only), still 2 to 8 people, 8 seats per date. `lib/pricing.ts`'s `isMonday`
   replaced by `isSharedDay` (Sunday-or-Monday); `supabase/migrations/0013_booking_v2.sql`'s
   `bookings_slot_guard` trigger updated to the new day rule plus new catered-max-8/
   uncatered-max-10 group-size checks (new error codes `RW_PRIVATE_TUE_SAT_ONLY`/
   `RW_SHARED_SUN_MON_ONLY`/`RW_CATERED_MAX_8`/`RW_UNCATERED_MAX_10`, not yet applied to any
   Supabase project). `actions/index.ts` and `BookingWidget.astro`'s Step 1 comparison/Step 2
   calendar updated to match (group-size select now tops out at 10, not 12; the catered option
   disables itself above 8 guests, mirroring the existing shared-option disable pattern).
3. **Payment model: 30 days → 45 days.** Full payment is now due 45 days before arrival (was
   30) and is non-refundable from that point; the deposit/balance split threshold moved with it
   (`SPLIT_THRESHOLD_DAYS` 30 → 45 in `lib/pricing.ts`; `BALANCE_LEAD_DAYS` stays 45, so the two
   now align exactly). `policies.ts`'s refund schedule collapsed from 4 tiers to 2 (45+ days =
   full refund less 5%; inside 45 days/no-show = no refund), and the "re-book your dates, get
   more back" goodwill clause was dropped. Widget copy, the rates page's policy summary and
   booking-confidence strip, the homepage's step-1 copy, and `llms.txt` all updated to "45".
4. **"Rotavi Lodge" renamed to "Temminck's Lodge"** site-wide: homepage, the-trail, accommodation,
   logistics, rates, `data/route.ts` (route-map pins/segments), `RouteMap.astro`'s SVG
   `<desc>`, `data/itinerary.ts`, `data/sanctuaries.ts`, `PretripForm.astro`, `privacy.astro`,
   `lib/email.ts`, and all alt text. No image filenames renamed.
5. **"Armed guides" → "experienced trail guides"** sitewide (hero badges, wildlife/trail copy,
   logistics safety block + FAQ, rates inclusions, cancellation-policy conduct clause, schema.ts,
   llms.txt, email.ts). One exception: the logistics "Is it safe?" FAQ now reads "qualified trail
   guides" (operator's literal wording for that specific answer). No instance of "armed" remains
   in user-facing copy or code that renders to the page.
6. **Homepage additions**: hero badges now "Malaria-Free · Experienced Trail Guides · 2.5 hours
   from OR Tambo Intl Airport" (dropped "Private Group"); stats bar "3 Private Dedicated Lodges" +
   "Exclusive Group Use · Uncatered up to 10 · Catered up to 8"; new "Mixed group" card alongside
   "Private group" (the "Unpack and walk" card kept — grid widened to 4 columns on desktop); step
   2 rewritten with the Matopo Lookout Point detail; beta-testing mention added to the launch
   banner, mirroring `BetaBanner.astro`'s copy.
7. **Logistics additions**: new "Every lodge, one standard" block; two new FAQs — conservation
   levies (R380 to R760 pp/day, "up to approximately 20%" of the booking fee) and where to stay
   before/after (links to babirwa.com and Newmark's "Letamo at Qwabi" booking page, URL confirmed
   live via the operator's own site); packing list expanded (Vaseline, duct tape, hat, raincoat);
   Food & Provisions section trimmed to one paragraph + a one-line disclaimer (Sixty60 mention
   and store-locator link removed); Transfers section gained gate/reception/WhatsApp-codes detail;
   spring/summer season copy lightly adjusted (occasional spring showers, medium-to-low summer
   humidity). `Faq.a` type extended to `string | FaqAnswerPart[]` so an answer can safely inline
   a real hyperlink without `set:html`; `FaqAccordion.astro` and `faqPageSchema` updated to match.
8. **The Trail page**: intro paragraph gained the "vehicle transfers can be arranged" line; Day 2
   wording "climb" → "traverse"; Day 3's "Kareedam" waypoint removed (`route.ts`). Elevation
   profile images were hard-capped at 380px CSS width regardless of viewport — now responsive up
   to 42rem on desktop (`DayCard.astro`/`global.css`); flagged in the checklist that the source
   PNGs are only ~400-410px natively, so a higher-resolution asset would look sharper at the
   larger display size. Route map illustration still pending a real asset from the operator.
9. **Regression fix (from this session, not this turn's request):** `.bform__radios`/
   `.bform__radio` CSS was deleted during an earlier `BookingWidget.astro` rewrite on the
   assumption it was dead — it was still used by the admin comp-booking form. Restored, and that
   form's group-size cap (12 → 10) and Monday-only hint (→ Sunday/Monday) updated to match.

## Rates-page layout, beta-date removal, nav logo, sitewide wording pass — 2026-07-11

Presentation and copy only (plus one guest-facing form fix); no pricing/booking-logic changes.

1. **Enquiry section moved to the bottom of /rates** (after Cancellations & refunds). Keeps the
   beta-aware behaviour: open/prominent before `BOOKING_OPEN_DATE`, collapsed behind "Prefer to
   talk to us first?" after; `#enquire-heading` anchor unchanged.
2. **15 July 2027 beta-end date removed everywhere** (operator: the date was incorrect; the beta
   phase has no fixed end). `BETA_END_DATE`/`BETA_END_DISPLAY` deleted from `rates.ts`; the beta
   banner and `llms.txt` no longer name an end date. `BOOKING_OPEN_DATE` (15 Jan 2027) still
   gates the calendar and the server guard, unchanged.
3. **Navbar branding = footer branding.** The nav now renders the same full logo lockup as the
   footer (`logo-full-cream.png` over the dark hero, `logo-full.png` on cream headers), replacing
   the ridge-strip mark + text wordmark + tagline. `site.headerTagline` removed (nav-only);
   the logo alt text is `site.brandName`. Nav bar height maths kept inside `--nav-h`.
4. **Sitewide wording pass** (from a full copy audit):
   - Tagline standardised to **"A luxury walking safari in the Waterberg"** (`site.ts hook` →
     footer + hero; `llms.txt`) — the old "Self-catering walking safari" overclaimed now that
     catering is optional. Meta descriptions on The Trail and Logistics likewise now say
     "self-catered or catered".
   - **Pre-trip form fix (guest-facing defect):** catered bookings were forced to tick "I
     understand the trail is fully self-catered". The acknowledgment (and its validation
     message) is now conditional on the booking's catering, and catered bookings are prompted
     for dietary requirements in the special-requests field.
   - Capacity phrasing standardised: **"up to 10 guests, with two more by special arrangement"**
     (was a mix of "ten"/"optional two extra"/"by arrangement").
   - Overnight stops standardised as **lodges** in visible copy ("between camps" → "between
     lodges", "camp assistants/staff" → "lodge staff", "What are the camps like?" → lodges;
     "basecamp" for Rotavi is kept deliberately).
   - Email money format aligned with the site: "R52,174" (no space; receipt keeps 2 decimals).
   - Small fixes: `llms.txt` lodge-page URL `/sanctuaries` → `/accommodation`, em-dash removed
     from the contact line; "RoiSan reserve" → "RoiSan Reserve" (the-trail H1); dead
     `quickFacts` export deleted from `site.ts` (unused, and its copy contradicted the flat
     per-group catered rate).

## VAT and legal-entity removal — 2026-07-08 (merged to main, commit `83f7cdc`)

Two operator-driven corrections on top of Booking v2, merged and pushed to `main` in the same
session.

1. **No VAT charged.** The operator confirmed the business is not VAT-registered, so the 15%
   VAT component was mathematically divided out of every price (new price = old VAT-inclusive
   price ÷ 1.15, rounded to the nearest Rand — confirmed with the operator before touching any
   figure, since this is a real pricing decision). `GROUP_RATE_UNCATERED` R60,000 → **R52,174**;
   the catered basis R2,300 pp/night → **R2,000 pp/night** (feeds the fixed `GROUP_RATE_CATERED`,
   see below); `SHARED_PP_NIGHT` R3,950 → **R3,435**. `VAT_RATE`/`vatPortion` removed from
   `rates.ts`; `Quote.netCents`/`vatCents` removed from `pricing.ts`. Every "incl. VAT" label,
   VAT breakdown, and VAT Act citation removed from `rates.astro`, `RatesTable.astro`,
   `policies.ts`, `privacy.astro`, `schema.ts` offer descriptions, and `llms.txt`.
2. **Tax invoice → payment receipt.** Since the operator is not VAT-registered, calling the
   guest document a "tax invoice" would be legally incorrect. `sendTaxInvoice` renamed to
   `sendPaymentReceipt` in `src/lib/email.ts` (single "Amount" line, no VAT breakdown table, no
   VAT Act s20 wording); admin resend `kind` renamed `tax_invoice` → `receipt` across
   `actions/index.ts`, `webhook.ts`, and `admin/bookings/[id].astro`.
3. **Franili Investments removed.** The previously-recorded registered entity, Franili
   Investments (Pty) Ltd, is being wound down; a new company will be formed and its name is not
   yet known. Per the "never invent facts" rule, no new entity name/registration number was
   fabricated — `site.ts` now carries only the trading name `'The Rooiberg Wander'` with a
   comment flagging the pending formal registration; `companyReg`/`vatNo` fields removed;
   `schema.ts` `legalName` omitted from `Organization` JSON-LD (not guessed); `privacy.astro`
   states the entity is "being formalised." Update these together once the new company is known.
4. **Fixed catered pricing (from a prior same-day change, folded in here for the record).** The
   catered exclusive rate is a **flat per-group price regardless of group size**
   (`GROUP_RATE_CATERED`, R112,174), not a per-person-per-night addon — derived once from a
   10-person basis and locked in. Only the shared Monday rate stays per-person.

`npm run verify` clean; pricing spot-check re-run against the live TypeScript source with the new
figures. `feature/booking-v2` merged into `main` with `--no-ff` and pushed
(`4306e3b..83f7cdc main`). Migration `0013_booking_v2.sql` still awaits manual application to
Supabase — see `GO_LIVE_CHECKLIST.md` Part D.

---

## Booking v2: catered/uncatered pricing, shared Monday departures, 2027 go-live gating — 2026-07-08

Four operator user stories, built and pushed to a dedicated branch for review before merging.
`npm run verify` clean; pricing spot-check passed against the live TypeScript source
(exclusive uncatered any size = R60,000; exclusive catered 4 = R87,600; exclusive catered 10 =
R129,000; shared 2 people = R23,700; shared 8 people = R94,800; deposit splits reconcile exactly).

1. **Pricing axis: local/foreign → catered/uncatered.** The international +20% premium is
   removed entirely; the widget no longer asks residency. Private (exclusive) trail: flat
   **R60,000/group incl. VAT**, self-catered as standard; catered option adds **R2,300 pp/night**
   (operator-confirmed). `src/data/rates.ts` + `src/lib/pricing.ts` rewritten around this;
   `computeQuote` now takes `{ bookingType, catering, groupSize, startDate? }`.
2. **New shared Monday departures.** Every Monday is one shared, catered-only slot taking
   MULTIPLE bookings: each booking 2 to 8 people, 8 places total across bookings, priced
   **R3,950 pp/night (PLACEHOLDER — operator to confirm; one constant to edit:
   `SHARED_PP_NIGHT` in `src/data/rates.ts`)**. Enforced server-side (booking type is derived
   from the date, never trusted from the client) AND at the database layer via a new
   `bookings_slot_guard` trigger (migration `0013_booking_v2.sql`) that serializes concurrent
   seat-grabs with an advisory lock and rejects over-capacity inserts/updates — the DB remains
   the last line of defence even if the app-level check races.
3. **Calendar UX.** Mondays render in a new distinct colour (terracotta, `--color-day4`, matching
   the existing route-map day-colour language) with their own legend key "Shared Monday".
   Clicking a Monday switches the booking widget into shared mode: group size caps to the
   seats actually remaining, catering is forced on with a note, and the estimate shows
   `Rx pp/night · Ry pp for the 3-night trail · total for N people`. Any other day stays
   exclusive mode (group rate + optional catering line).
4. **Go-live gating.** Online bookings are accepted for start dates from **15 January 2027**
   only (`BOOKING_OPEN_DATE`, the sole gating date — enforced in the calendar, the
   `createCheckout` action, AND indirectly by the `unavailable_windows` view's date range); every
   earlier date renders unavailable and is rejected server-side with a message pointing to the
   enquiry form / WhatsApp. A new dismissible **beta popup** (`BetaBanner.astro`, mounted in
   `Layout.astro`, once per browser session via `sessionStorage`) explains: booking opens
   15 January 2027; the trail is in beta until **15 July 2027** (`BETA_END_DATE` — this date
   gates nothing, it is copy-only); earlier dates are family-and-friends by enquiry or WhatsApp
   only, at a significant discount. The previous automatic online 75% soft-launch discount
   (`LAUNCH_DISCOUNT`/`LAUNCH_OFFER`) is **removed** — discounts for early dates now happen
   entirely offline, matching the beta banner's own copy.

**Database** (migration `0013_booking_v2.sql`, NOT yet applied to any Supabase project —
apply before testing/merging): `bookings.booking_type` (`exclusive`/`shared`, default
`exclusive`), `bookings.catering` (`catered`/`uncatered`, default `uncatered` — correctly maps
legacy self-catered rows), `residency` made nullable (legacy data preserved, no longer written
by new bookings); `bookings_unique_start_date` now scoped to `booking_type = 'exclusive'`;
`unavailable_windows` redefined to also list Mondays with 7+ of 8 seats taken (fewer than the
2-person minimum remaining) as unavailable; new `shared_slot_availability` view (PII-free:
`start_date, seats_left`) for the calendar's per-Monday seat count.

**Server** (`src/actions/index.ts`): `createCheckout` derives `bookingType` from the date
server-side (Monday → shared) and enforces the 2-8 shared group-size bound + catered-only rule;
catches the trigger's `RW_SHARED_FULL`/`RW_MONDAY_SHARED_ONLY` errors into friendly messages.
`adminCreateCompBooking` swapped residency for catering (comp bookings stay exclusive; Mondays
rejected with a clear message). `adminMoveDates` catches the same trigger errors. Webhook and all
transactional emails (`src/lib/email.ts`) updated to show Type/Catering instead of Residency;
tax invoices describe the product correctly (private self/fully-catered vs shared catered).
Admin dashboard/detail pages show booking type + catering, with a `shared` badge and a
legacy-only "Residency (legacy)" row for pre-v2 bookings.

**Copy sweep** (no em-dashes; plain international English; classy, informative tone):
`site.ts` quickFacts + meta description updated; **`headerTagline` changed from "A Luxury
Slackpack Self-Catering Walking Safari" to "A Luxury Slackpack Walking Safari"** because
catering is now optional — **flagged for explicit operator sign-off before go-live**, it is
the one visible brand-copy change in this batch. `logistics.ts` catering block rewritten;
`inclusions`/`exclusions` in `rates.ts` updated; `public/llms.txt` rates/pricing/launch section
rewritten (also fixed pre-existing stale content: wrong operator name "RoiSan Reserve NPC" →
Franili Investments (Pty) Ltd, and a stale "50% Launch Phase discount" claim); `schema.ts`
`TouristTrip` description updated.

**Open items for the operator** (also in `GO_LIVE_CHECKLIST.md`): confirm `SHARED_PP_NIGHT`
(R3,950 is an industry-standard placeholder, not a quoted rate); confirm the catered pp/night
rate (R2,300) is final; sign off the tagline change; confirm the beta-banner wording and CTAs;
apply migration `0013` before any further testing.

---

## Online indemnity/waiver removed — signed in person on arrival — 2026-07-01  (NOT committed)

Per the solicitor, guests sign the trail indemnity **in person on arrival**, so all online indemnity
collection was removed (the never-applied waiver-record work + the older `indemnityAccepted` checkbox).
Migration `0010` was never run in Supabase, so this is a clean removal with no schema to unwind.
- **Deleted `0010_waiver_record.sql`** (never applied) — `pretrip_details` keeps only `submitted_at`
  + `details` jsonb; no `waiver_*` columns exist.
- **`PretripForm.astro`** — removed the entire indemnity/waiver fieldset (indemnity text, "read and
  understood" checkbox, "type your full name to sign" field) + its client validation/payload. Replaced
  with a short note: *the indemnity is signed in person on arrival at Rotavi Lodge*.
- **`submitPretrip` action** — dropped `indemnityAccepted` + `waiverSignatureName` from the zod input,
  the acceptance check, and the `details`/waiver columns from the upsert. Still writes guest manifest,
  contact, medical, vehicle, arrival, special requests, self-catering ack + `submitted_at`.
- **`/admin/bookings/[id]`** — removed the waiver + indemnity display rows and columns.
- **`global.css`** — removed the now-unused `.pretrip-indemnity` style.

## Staggered-groups availability + callback-URL audit — 2026-07-01  (NOT committed)

Two targeted fixes to the core availability model. Verified green (`astro check` + `build`), not committed.
- **Availability model → staggered groups (Option A).** The reserve runs concurrent groups across
  the three lodges; the ONLY real conflict is two groups sharing a **start_date** (both at Lodge 1,
  night 1). Overlapping date ranges are now allowed.
  - **Migration `0009_startdate_unique.sql`** — drops the `bookings_no_overlap` GiST daterange
    exclusion; adds `create unique index bookings_unique_start_date on bookings(start_date) where
    status in ('pending','confirmed')`. Redefines `unavailable_windows` to expose **only start_date**
    (single dates, not ranges): bookings' start_date + operator `blocked_dates` **expanded to one row
    per day** via `generate_series`. View dropped+recreated (can't drop a column via replace), grant +
    advisory comment re-applied.
  - **`BookingWidget.astro`** — calendar now marks a day `taken` **only if it exactly matches a
    blocked start_date** (`Set<string>` membership) instead of the old 4-day overlap test; fetches
    `?select=start_date`. A day inside another trip's range but not a start date stays selectable.
  - **`actions/index.ts`** — comments updated; `createCheckout` already relies on the DB (insert
    fails → `CONFLICT`), so the new unique index catches same-start-date races with no logic change.
  - **Hold-sweep (`0002`) unaffected** — cancelling a pending row drops it from the partial unique
    index, freeing the start_date (same as before). Verified, not changed.
  - **Data safety:** the old constraint forbade overlapping active ranges (stricter than
    same-start-date), so any permitted data already has distinct active start_dates → the new index
    applies cleanly. (No live DB exists yet regardless.)
- **Callback URL audit — no change needed.** Confirmed `initCheckout` passes `callback_url`, built
  as `${PUBLIC_SITE_URL ?? site.url}/booking/confirm` in both callers (`actions`, `lib/balance`) —
  correctly from `PUBLIC_SITE_URL`, not hardcoded to a wrong host. Paystack auto-appends
  `?reference=&trxref=`; `confirm.astro` reads `reference` and calls `verifyTransaction` **display-only
  (never writes booking status)** — the webhook remains the sole writer. (Appending `?reference=`
  ourselves was rejected: it would collide with Paystack's own appended query string.)

## Split payment: deposit + balance — 2026-07-01  (NOT committed)

Money-touching. **In the working tree, verified green (`astro check` + `build`), not committed.** No
live Paystack test has run yet. Did **not** touch the GiST constraint, hold-sweep, pre-trip reminders,
or the discount-window logic (the split is taken from the already-discounted total).
- **Rule (server-authoritative).** Gap today→`start_date`: **< 30 days → 100% up front** (`payment_plan
  = full`, unchanged behaviour); **≥ 30 days → 50% deposit now + 50% balance later** (`deposit_balance`).
  Balance link sent **45 days before `start_date`** (anchored to `start_date`, not `confirmed_at`).
- **Edge case.** Booked 30–45 days out (deposit applies but the 45-day point has passed) → the balance
  link is emailed **immediately at confirmation** in the webhook, not left for a cron that would never
  fire correctly.
- **`lib/pricing.ts`** — `computeQuote` takes optional `startDate`; adds `paymentPlan` / `depositCents`
  / `balanceCents` (deposit + balance reconcile to `totalCents` exactly, no rounding drift). New
  constants `SPLIT_THRESHOLD_DAYS` (30) / `DEPOSIT_FRACTION` (0.5) / `BALANCE_LEAD_DAYS` (45).
  `BOOKING_DEPOSIT_PERCENT` env is no longer read.
- **`actions/index.ts`** — `createCheckout` passes `startDate` to the quote, charges `amountDueCents`
  (deposit or full), and persists `payment_plan` / `deposit_paid_cents` / `balance_due_cents`.
- **`lib/balance.ts`** (new) — `sendBalancePaymentLink()`: creates the **second** Paystack checkout via
  the **same `PaymentProcessor` interface** (no parallel path), CAS-guards `balance_link_sent_at`,
  rolls back on email failure so the cron retries. Reference prefixed `rwb_`.
- **`api/payments/webhook.ts`** — dual lookup: `processor_reference` (deposit) first, else
  `balance_processor_reference` (balance). New **balance branch**: verify amount == `balance_due_cents`,
  idempotent CAS on `balance_paid_at`, bump `amount_paid_cents` to the total, email "paid in full";
  inconsistencies (non-confirmed booking / amount mismatch) raise the existing **ACTION REQUIRED**
  alert. Deposit branch now computes `balance_due_date` and fires the edge-case immediate link. The
  existing pending→confirmed confirm/race logic is unchanged.
- **`api/cron/balance-reminders.ts`** (new) + second `vercel.json` cron (07:00 daily) — sends the
  balance link at `balance_due_date`, and a **one-time** operator "balance overdue" alert once the trip
  is within 30 days and still unpaid (**flag only — no auto-cancel, date not released**; reconfirm as
  policy). Same `CRON_SECRET` gate + CAS discipline as the pre-trip cron. **2 crons now = Hobby limit.**
- **`lib/email.ts`** — deposit variant of the confirmation email + 3 new templates (balance link,
  balance paid-in-full, balance overdue). **`lib/audit.ts`** — 3 new event types (`balance_confirmed`
  / `balance_amount_mismatch` / `balance_inconsistent`).
- **Migration `0008_split_payment.sql`** — additive columns (`payment_plan`, `deposit_paid_cents`,
  `balance_due_cents`, `balance_due_date`, `balance_link_sent_at`, `balance_paid_at`,
  `balance_overdue_alert_sent`, `balance_processor_reference`, `balance_processor_txn_id`) + a partial
  unique index on the balance reference. Existing `processor_reference` unique constraint untouched.

## Booking-engine session: 7-day pre-trip window · "max 10" copy · operator dashboard · trip-info — 2026-06-30  (NOT committed)

Four changes, verified green, not committed.
- **7-day pre-trip window.** Migration `0007_pretrip_7day_window.sql` renames the guard columns
  (`…_24h_sent`→`…_day3_sent`, `…_60h_sent`→`…_day6_sent`); cron thresholds now **72h / 144h / 168h**
  (day 3 / 6 / 7); confirmation + reminder + overdue email copy say "7 days". Daily cron unchanged.
- **"Max 10" copy sweep.** All public "up to 12 / twelve / Max 12" display copy → **10** with the
  "optional two extra by special arrangement" nuance (site/index/sanctuaries/rates/logistics data +
  pages, `RatesTable`, `llms.txt`, booking dropdown relabelled 10=recommended, 11–12=by arrangement).
  **Validation max stays 12** (zod + `maxGuests`) — the special-arrangement case must stay bookable.
- **Operator dashboard (view-only).** `lib/auth.ts` (Supabase Auth email+pw, httpOnly cookies,
  server-side `getAdminUser` gate, optional `ADMIN_EMAIL` allowlist — no new dependency);
  `adminLogin`/`adminLogout` actions; `/admin/login`, `/admin` (bookings list + overdue flag),
  `/admin/bookings/[id]` (record + pre-trip manifest). Sitemap + static-build strip updated.
- **Trip-info page.** `/trip-info/[token]` (confirmed-only, same anti-enumeration as `/pretrip`):
  links out to `/the-trail` + `/logistics`, shows the **private gate coordinates** + what3words +
  season-for-`start_date`; linked from the confirmation email (`tripInfoUrl`).

## Security hardening: rate limiting, payment audit trail, CSP — 2026-06-30  (NOT committed)

OWASP gap-closing on the booking engine. **In the working tree, verified green, not committed.**
- **Rate limiting (A04/A09)** — per-IP limits on `createCheckout` (3/min, 10/hr) and `createInquiry`
  via an in-Postgres fixed-window counter (`check_rate_limit()` in migration `0005`). `lib/ratelimit.ts`
  (fail-open) + IP from `x-forwarded-for`. Closes the scripted hold-spam / availability-DoS vector.
- **Payment audit trail (A09)** — `payment_events` table (migration `0005`) + `lib/audit.ts`. The
  webhook now records every outcome (confirmed / amount_mismatch / paid_but_cancelled /
  reference_not_found / duplicate_ignored), PII-free, additively (no control-flow change).
- **CSP (A05)** — enabled Astro `security.csp` (`astro.config.mjs`). Emits a `<meta>` CSP with a
  **strict hashed `script-src`** (no `unsafe-inline`), `style-src 'self' 'unsafe-inline'` (inline
  style attrs can't be hashed; style injection can't run JS), `object-src 'none'`, `base-uri`/
  `form-action 'self'`, `connect-src 'self' https://*.supabase.co`. Framing still via
  `X-Frame-Options: DENY`. ⚠️ Needs a browser smoke-test (View Transitions + Paystack redirect) to
  confirm zero console violations before fully trusting; rollback = `security.csp: false`.
- Migration `0005_security_ratelimit_audit.sql` (also adds a daily `cleanup-rate-limits` cron).
- Decision recorded: **stay on Paystack** for now (verify SA onboarding pre-launch); swap path to
  PayFast/Peach stays open via `lib/payments.ts`.

> ⚠️ Also uncommitted (previous session): the **pre-trip reminder/escalation system** — migrations
> `0003`/`0004`, `api/cron/pretrip-reminders.ts`, the `lib/email.ts` templates, the webhook
> confirmation-email swap, `vercel.json` crons, and `CRON_SECRET`. Commit both batches together.

## Booking engine: pricing, hold sweep, webhook safety, date rules, availability calendar — 2026-06-29

Two batches of booking-engine work. **Batch A (Fixes 1–4) is committed as `1ea4974`. Batch B
(Fixes 5–7 + the 365-day window) is NOT yet committed — it is in the working tree, verified green.**

**Batch A — committed `1ea4974`:**
- **Fix 1 — launch discount now charged, not just displayed** (`lib/pricing.ts`): `computeQuote`
  applies the 50% launch discount (`LAUNCH_DISCOUNT` from `data/rates.ts`) to the amount sent to
  Paystack while `now <= LAUNCH_DISCOUNT_END`. Added `launchDiscountApplied` + `discountEndDate` to
  the quote. Full-rate constants untouched, so it auto-reverts. ⚠ `LAUNCH_DISCOUNT_END = '2026-12-31'`
  is a PLACEHOLDER — confirm the real Launch-Phase end date before production.
- **Fix 2 — expired-hold sweep** (`supabase/migrations/0002_hold_sweep.sql`): pg_cron job
  `expire-stale-holds` runs every 10 min, cancels `pending` rows past `hold_expires_at` so the
  exclusion constraint releases their dates. Webhook idempotency guard (status='pending') already
  prevents a swept row being revived — confirmed, no change.
- **Fix 3 — notify email**: every old `placeholder-roobergwander` / `bookings@example.com` reference
  replaced with `hanlie@rooibergwander.co.za` (`.env.example`, `lib/email.ts` From fallback,
  `scripts/generate-copy-doc.mjs`, and the 3 CLAUDE.md spots, marked "corrected from original brief").
- **Fix 4 — paid-but-cancelled race** (`api/payments/webhook.ts`): if a payment verifies but the
  booking row is missing or already `cancelled`, the webhook now logs + emails `BOOKINGS_NOTIFY_TO`
  an "ACTION REQUIRED" alert (manual confirm/refund) instead of a silent 200. Happy path + the
  already-confirmed idempotency path are byte-for-byte unchanged.

**Batch B — NOT YET COMMITTED (working tree, verified green):**
- **365-day booking window** (`actions/index.ts` + `BookingWidget.astro`): start dates capped at
  today..+365 (server-authoritative; client date bounds mirror it).
- **Fix 5 — 7-day minimum lead time** (`actions/index.ts`): rejects `< today+7` with
  "Bookings require at least 7 days notice. The earliest available start date is [date]."; keeps the
  365-day ceiling with its own message. No day-of-week restriction. Verified +6 reject / +7 accept /
  +365 accept / +366 reject.
- **Fix 6 — availability calendar** (`BookingWidget.astro` + `global.css`): replaced the native date
  input with a vanilla month-grid calendar (hidden `#bf-start` keeps the payload identical). Reads
  `unavailable_windows` client-side with the ANON key only (dates only, no PII). Three visual states:
  available (selectable) / taken (greyed, a day where a 4-day trip would overlap) / unavailable
  (outside 7–365). Shows "Next available: [date]" and jumps to the first bookable month. No library.
- **Fix 7 — flat-pricing line** on the widget: "Exclusive use. One group at a time. Priced per trip
  regardless of group size."

**Open items / next session:**
- Commit Batch B (Fixes 5–7 + 365-day window); then optionally push (`1ea4974` also unpushed).
- Confirm real `LAUNCH_DISCOUNT_END`.
- Known minor: ~10-min availability lag (calendar vs unschept holds) — degrades gracefully via the
  CONFLICT message; could sweep on-read. Calendar keyboard nav is tab-only (no arrow-key roving).
  Paid-but-cancelled still needs an audit-log/events table (interim = email alert). Tax invoice
  (VAT number) still not generated. CSP `connect-src` must allow `*.supabase.co` when CSP is enabled.

## Owner update: contact, max-12, launch offer, wildlife, seasons, kit list — 2026-06-29
- **Contact (Hanlie):** new email `hanlie@rooibergwander.co.za`; WhatsApp +27 82 905 8832 with
  click-to-chat; office hours 08h00 to 17h00. Added a header WhatsApp link, a footer contact block,
  a mobile-menu contact block, and a site-wide floating WhatsApp button. Data in `site.ts.contact`.
- **Header:** larger brand wordmark + tagline "A Luxury Slackpack Self-Catering Walking Safari".
- **Max 12 guests** (was 10) swept across copy, RatesTable, BookingWidget, the createCheckout action
  (`max(12)`), and the DB check constraint (`group_size between 1 and 12`).
- **Launch offer:** trail launches 1 October 2026 with a 50% Launch-Phase discount. Banner on Home +
  Rates; RatesTable shows the discounted price (with the standard price struck through). DISPLAY-only
  for now — server price authority (`lib/pricing.ts`) still computes the full total (flagged).
- **Wildlife & birding** section on The Trail (built from the owner's "Species on RoiSan.xlsx":
  168 birds, 66 mammals) — curated groups + birding highlights; full lists "on request".
- **When to walk** (Waterberg seasons) + **What to pack** (kit list) sections on Logistics.
- **Lodges:** amenities now include Ice, Wood, Bedding; FAQ "what are the camps like" updated
  (2-person suites, ice machine, wood). Home "sleep somewhere new" now reads "a camp fire".
- **Domain:** `public/CNAME` → www.rooibergwander.co.za (primary); removed placeholder comments.
- Files: data/{site,rates,logistics,sanctuaries,wildlife,schema}.ts; components/{Nav,Footer,
  MobileMenu,RatesTable,WhatsAppIcon}.astro; layouts/Layout.astro; pages/{index,the-trail,
  logistics,rates,sanctuaries}.astro; actions/index.ts; styles/global.css; public/{CNAME,llms.txt};
  supabase/migrations/0001_init.sql. `npm run check` 0 errors; build green.

## Copy edit: de-dash + de-AI across all user-facing text — 2026-06-21
- Removed every em-dash/en-dash from visible copy (rephrased, didn't just swap commas);
  page-title separators changed to "|". Cut AI tells (seamless, "premium trail standard",
  "Discover", purple phrasing like "enveloped by tranquillity"/"sweeping vistas"/"ultimate
  setting"). Marketing section headings turned from questions into statements (FAQ keeps real
  Q&A). Facts/prices/names/structure unchanged. Built HTML + llms.txt verified 0 dashes.
- Files: data/{site,itinerary,sanctuaries,logistics,policies}.ts; components/{RouteMap,
  BookingWidget}.astro; pages/{index,the-trail,sanctuaries,logistics,rates,404,privacy,
  booking/confirm,booking/cancel}.astro; public/llms.txt.

## Typography → Fraunces + Inter; hero mobile contrast — 2026-06-20
- **Fonts:** display face Playfair → **Fraunces** (self-hosted via Fontsource `full.css` = opsz +
  wght + SOFT + WONK axes); Inter kept for body/UI. Kept self-hosting (project already self-hosts
  + CLAUDE.md forbids CDN webfonts; user's instruction permitted self-host) — **no Google CDN
  link**. Updated `@theme` tokens (`--font-display`/`--font-body`); all components already use the
  tokens. Heading tuning: weight 600, line-height 1.1, letter-spacing -0.015em,
  `font-optical-sizing: auto`, `font-variation-settings: "SOFT" 25, "WONK" 0`. Body line-height
  1.55. Tabular figures on prices/stats/day numbers/dates. Removed `@fontsource/playfair-display`.
- **Hero mobile contrast:** stronger/taller bottom scrim on ≤640px, subtle text-shadow on hero
  text, and content nudged lower (pb-12 on mobile) so the H1 sits over the darker zone, not the sky.

## Client copy edits + elevation profiles — 2026-06-22
- Applied the edited-copy doc (round-tripped by `ref:` codes): terminology (wilderness guides →
  trail guides; sanctuaries/reserve → safari lodges/trail in several spots; braai → barbeque in
  a few); distances (Day 2 ~15 km, Day 3 ~20 km, Day 4 ~18 km; ~55 km total); richer Day 2/3
  wording; foreign-rate note expanded; removed 3 route landmarks. Two small fixes flagged to
  client (em-dash → comma in Day 2; "pro rated" → "pro-rated"). "The S" teaser title treated as
  an incomplete edit and left as "The Sanctuaries".
- **Elevation profiles:** added Day 2/3/4 route height profiles (client PNGs, cropped) into each
  DayCard with alt text + caption; removed the "coming soon" note.
- Flagged consistency gaps for client decision. **Sweep then done per client:** all visible
  "sanctuary/sanctuaries" → "safari lodges/lodges" (nav + mobile menu label, page meta + breadcrumb,
  role labels, image alts, FAQs, llms.txt; /sanctuaries URL kept); "wilderness guides" → "trail
  guides" everywhere; "braai" → "barbeque" everywhere; distances aligned to 15–20 km/day, ~55 km
  total in all spots (incl. FAQ + meta + schema); teaser logic fixed. verify green.

## StatsBar divider fix — 2026-06-20
- StatsBar dividers switched from the `gap:1px` + background trick (which dropped the first
  divider at some widths due to subpixel rounding) to reliable per-item borders.

## Content + SEO + pricing overhaul (2026 brief) — 2026-06-20
Client supplied richer copy + photos; applied throughout. Client confirmed 3 overrides of
CLAUDE.md: price, route status, spelling.
- **Pricing (override):** public rates now **R60,000 / R72,000 incl. VAT** (was R62,100/R74,520;
  reverses the old "never show R60k" rule). `rates.ts` is now inclusive-total-first; `pricing.ts`
  charges the inclusive total; `RatesTable` shows total + "incl. VAT" + VAT portion (no net split).
  Offer schema → 60000/72000.
- **Route status (override):** removed the "purely conceptual" notice everywhere (RouteMap
  title/desc/caption, Trail blurb, Logistics, llms.txt) — trail presented as operational.
- **Spelling (override):** VierVanAcht → **ViervanAcht** everywhere.
- **Facts:** terrain 8,000 → **15,000 ha**; added malaria-free, ~2.5 h from Joburg,
  Groenkop/Elandsberg/Marakele/L-Kloof/Welgedacht Donga/Sand River, ~60 km total, grading
  (moderate–challenging), amenities (pool/braai/WiFi/equipped kitchen/fridge/safe water);
  **corrected email** to ...rooibergwander...
- **Content/SEO:** richer day-by-day itinerary; Sanctuaries amenities + character; Logistics
  catering/safety + new **grading** block + **9-item FAQ** (malaria, fitness, location, camps…);
  Home expanded Promise + "how is it different" 3-up; new question-style H2s; per-page meta +
  llms.txt + schema refreshed. `site.ts` gained region/driveFromJoburg/quickFacts.
- One `<h1>`/page; verify green (42 files). See "decisions confirmed" below.

## Real photography (part 1) + content update incoming — 2026-06-20
- Client supplied 13 photos + richer copy. Processed photos → `src/assets/images/` (TIFFs
  converted, downscaled, SEO filenames) via sharp; generated `public/images/og-default.jpg`.
- Wired: Home **hero** (golden-hour mountains, eager LCP) + the **3 sanctuary** images
  (Rotavi valley / Oukraal kudu-bush / VierVanAcht giraffe-sunset). astro:assets emits
  responsive AVIF/WebP. verify green.
- Skipped: MTB-biker photo (off-message for a walking trail), camera-trap leopard (timestamp
  overlay), Picture6 (dup of Picture1). Remaining (lion, vista, storm, panorama, sunset-tree)
  queued for Trail/Logistics/Home bands in the content pass.
- PENDING DECISIONS before content/SEO expansion (see below) — client's new copy conflicts with
  CLAUDE.md on price (R60k vs R62,100 + the "never show R60k" rule), terrain (15,000 vs 8,000 ha),
  and the "conceptual route" notice. Awaiting confirmation.

## GitHub Pages static deploy — 2026-06-18
- `.github/workflows/deploy.yml`: builds the static marketing demo and publishes to Pages.
  GitHub Pages is static-only, so the workflow removes `src/actions`, `src/pages/api`,
  `src/pages/booking` before `BUILD_TARGET=static npm run build` (config drops the adapter →
  `dist/`). `actions/configure-pages` feeds `PAGES_BASE`/`SITE_URL` so user-page (/) and
  project-page (/repo) both work.
- `astro.config.mjs`: `BUILD_TARGET=static` ⇒ no adapter; `PAGES_BASE`/`SITE_URL` env → base/site.
- `withBase()` helper in `site.ts`; applied to all internal links (Nav, MobileMenu, Footer,
  Hero, Home teasers/CTAs, 404, Layout favicon) so subpath deploys don't break. No-op at root.
- Verified: static subpath build (7 pages, base-prefixed links/assets/sitemap) AND the Vercel
  SSR build (42 files, 0 errors) both pass. README "Deploying" section added.
- Booking backend does NOT run on Pages (static) — Rates shows "coming soon"; live booking = Vercel.

## Steps 11–13 — Booking infrastructure + 404 + headers — 2026-06-18
Built so only credentials/secrets remain (everything compiles + builds without them).
- **Adapter:** `@astrojs/vercel` (marketing pages stay prerendered; booking/API routes SSR via
  `prerender = false`). Swap to Netlify = one line. Pinned `path-to-regexp` 6.3.0 via npm
  override to clear a transitive high-severity ReDoS from the adapter (audit gate green).
- **DB:** `supabase/migrations/0001_init.sql` — bookings/inquiries/blocked_dates,
  `unavailable_windows` view, RLS default-deny, daterange overlap exclusion constraint.
- **Libs:** `lib/pricing.ts` (server price authority, cents, reuses rates.ts constants),
  `lib/supabase.ts` (lazy admin/anon clients), `lib/payments.ts` (Paystack via fetch:
  init/verify/HMAC-SHA512 webhook check; processor-abstracted), `lib/email.ts` (Resend seam,
  CRLF-stripped, no-ops without key).
- **Actions:** `src/actions/index.ts` — `createCheckout` (zod, server-recomputed price, hold +
  pending booking, Paystack init → authorization_url) and `createInquiry` (honeypot, store +
  notify). **Webhook:** `src/pages/api/payments/webhook.ts` (raw body, signature verify +
  independent Verify Transaction, idempotent confirm, emails). **Pages:** `booking/confirm` +
  `booking/cancel` (SSR, noindex).
- **UI:** `BookingWidget.astro` + `InquiryForm.astro` (vanilla islands → typed Actions). Rates
  page renders them only when `PUBLIC_SUPABASE_URL` + `PUBLIC_PAYSTACK_PUBLIC_KEY` are set;
  otherwise a calm "coming soon" + enquiry (clean credential-less demo).
- **Config/secrets:** `.env.example` (all vars + decided defaults), `env.d.ts` typed env,
  `.gitignore` (.vercel, .env.local), `README.md` go-live runbook.
- **Step 13:** custom `404.astro`; edge security headers in `vercel.json` (HSTS, nosniff,
  X-Frame-Options DENY, Referrer-Policy, Permissions-Policy, COOP); `public/llms.txt`.
- **Deferred:** strict CSP (origins not active until booking is live + inline-style-attr / View
  Transitions caveat) — directives ready in CLAUDE.md §11.2. Live Paystack/Supabase/Resend
  test pending credentials.
- Verified: 42 files, 0 errors; Vercel output = 6 static marketing pages + SSR function for
  booking/api; demo rates page lean (no action JS); sitemap excludes api/booking/privacy.

## Step 10 — Rates — 2026-06-18
- `src/data/rates.ts`: VAT-inclusive figures derived from shared constants (net 54,000 /
  +20% = 64,800 / 15% VAT) → R62,100 / R74,520; `formatRand` helper.
- `src/components/RatesTable.astro`: two cards (local/international), strong price, "incl. VAT
  (15%) & conservation levies", net/VAT breakdown as semantic `<dl>`. Never the R60k figure.
- `src/pages/rates.astro`: GEO H1 "How much does the trail cost?" (per-group answer); What's
  included / to-arrange lists (grounded); booking placeholder (BookingWidget → step 12) with
  mailto enquiry; refund policy (schedule table + clauses) from policies.ts; §8.8 meta.
- `src/data/schema.ts`: `offerSchema`; page emits WebPage + Breadcrumb + 2× Offer (ZAR).
- Verified: correct totals + breakdown; R60k absent (0); 2 Offers; `/rates/` in sitemap.

## Refund & cancellation policy (draft) — 2026-06-18
- `src/data/policies.ts`: researched, industry-standard SA tiered cancellation policy (4 tiers
  by days-before-arrival; full payment up front; refund method, date-change, operator-cancel,
  force-majeure, travel-insurance, safety/conduct, no-show, VAT, CPA-subject clauses).
- DRAFT — percentages/windows/timeframe are operator-confirmable; needs legal review.
  Renders on Rates (step 10) and is referenced at checkout. Type-checks clean.

## Step 9 — Trail Logistics & FAQ — 2026-06-18
- `src/pages/logistics.astro`: three mandatory blocks (catering, **safety emphasised**,
  route-status) + FAQ; §8.8 meta; one `<h1>`; question-shaped H2s.
- `src/data/logistics.ts`: `logisticsBlocks` (copy faithful to §8.4) + `faqs` (5 answer-first,
  GEO-grounded Q&A; no fabricated packing list).
- `src/components/FaqAccordion.astro`: native `<details>/<summary>`, exclusive via `name`,
  ochre focus, rotating chevron.
- `src/data/schema.ts`: `faqPageSchema` (FAQPage JSON-LD — harmless/AI-useful, §10.4).
- Verified: Two-Man Rule + two armed guides + route-conceptual notice verbatim; safety block
  emphasised; 5 accordion items; FAQPage + 5 Questions; `/logistics/` in sitemap.

## Steps 6 + 7 — The Trail + RouteMap — 2026-06-18
- `src/pages/the-trail.astro`: states no-walking-on-arrival + direct Day-4 departure;
  question H2s; §8.8 meta; WebPage + BreadcrumbList + TouristTrip JSON-LD.
- `src/data/itinerary.ts`: 4 days verbatim (Day 1 `null` = "No walking"; Days 2–4 `~20 km`).
- `src/components/{DayCard,ItineraryTimeline}.astro`: vertical organic timeline (Playfair
  numerals on a hairline rail, per-day accent).
- `src/data/route.ts` + `src/components/RouteMap.astro`: static SVG conceptual loop
  (`role="img"` + title/desc, dotted day-coloured segments, pins, legend, landmark key,
  "conceptual" caption; no mapping library).
- Verified: "Louis du Toit's land" kept verbatim (website-brief content); SVG a11y + 3 day
  colours; `/the-trail/` in sitemap.

## Step 8 — The Sanctuaries — 2026-06-18
- `src/pages/sanctuaries.astro`: GEO H1 "Where do you sleep on the trail?"; one premium
  standard noted; §8.8 meta; WebPage + BreadcrumbList + 3× TouristAttraction.
- `src/data/sanctuaries.ts`: Rotavi / Oukraal / VierVanAcht (roles verbatim; descriptions from
  brief+itinerary facts, no invented amenities; descriptive alt; accents ochre/green/day4).
- `src/components/SanctuaryCard.astro`: alternating editorial feature row (distinct-but-cohesive,
  not identical boxes); astro:assets `<Image>` when supplied, else labelled 4:3 placeholder.
- `src/data/schema.ts`: `touristAttractionSchema` helper.

## Step 5 — Footer + Section + Home teasers — 2026-06-18
- `src/components/Section.astro`: layout primitive (as/bg/space/labelledby/class/containerClass).
- `src/components/Footer.astro` (wired into Layout): brand + hook + location, Explore nav,
  Contact (operator + verbatim placeholder email), Privacy link, dynamic-year copyright.
- Home teasers (editorial 3-up) → Trail/Sanctuaries/Rates; Rates teaser shows R62,100.
- `src/pages/privacy.astro`: **noindex stub** (content pending); excluded from sitemap while noindex.

## Step 4 — Home (Hero · StatsBar · Promise) — 2026-06-18
- `src/pages/index.astro`: real Home, `navOverHero`; one `<h1>`; §8.8 meta; Organization +
  WebPage + BreadcrumbList + TouristTrip JSON-LD.
- `src/components/Hero.astro`: full-bleed; astro:assets `<Image>` (eager/fetchpriority/dims) when
  supplied, else labelled CSS placeholder; verbatim hook subline; ochre + ghost CTAs.
- `src/components/StatsBar.astro` + `stats` in site.ts: four verbatim stats.
- Promise: GEO H2 "What is The Rooiberg Wander?" answered first sentence; unpack-and-walk copy.
- `src/data/schema.ts`: Organization / WebPage / BreadcrumbList / TouristTrip builders.

## Step 3 — Nav + MobileMenu — 2026-06-17
- `src/components/Nav.astro`: sticky header; `overHero` (transparent/light over hero, solid
  cream on interior + on scroll); ochre underline on hover/active; full nav incl. Home.
- `src/components/MobileMenu.astro`: **vanilla-JS** overlay (no framework island) — focus-trap,
  aria-expanded/-controls, Esc, scroll-lock, restore-focus. Wired into Layout via `navOverHero`.

## Step 2 — Layout + Seo — 2026-06-17
- `src/layouts/Layout.astro`: en-ZA shell, fonts + global.css, `<ClientRouter />` View
  Transitions, skip-link, `<main>` slot.
- `src/components/Seo.astro`: canonical, meta, OG/Twitter, JSON-LD (set:html of own data only).
- `src/data/site.ts`: verbatim global strings + nav. `@astrojs/sitemap` (excludes /api/, /booking/,
  /privacy). `public/robots.txt` with AI-crawler allows.

## Step 1 — Scaffold + tokens — 2026-06-17
- Astro 6.4.7 (minimal, strict TS); **Tailwind v4 via `@tailwindcss/vite`** (pinned exact, no
  `@astrojs/tailwind`); self-hosted Fontsource fonts (Playfair + Inter).
- `src/styles/global.css`: `@theme` tokens (Part 5.4), base type, ochre focus, `.btn`
  primitives, reduced-motion.
- `package.json` verify scripts; `src/env.d.ts` ambient font decls.
