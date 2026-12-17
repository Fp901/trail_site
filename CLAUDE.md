# CLAUDE.md — The Rooiberg Wander (Consolidated Build Bible)

> **Single source of truth.** This file merges the former `CLAUDE.md`, `DESIGN.md`, `TECHNICAL_SPEC.md`, `SECURITY.md`, `SEO.md`, and `KEYWORD_MAP.md` into one document, resolves the contradictions between them (see **Part 16 — Reconciliation Log**), and adds the **online booking system** (Astro + **Paystack** + Supabase). Claude Code reads this file automatically every session.
>
> Because it is one long document, **Part 0** is a map. Read the part relevant to your current task; the per-part precedence rules from the old multi-file setup are preserved inline.
>
> **Authoritative source documents (current):** `Memorandum to Francois 16 September.pdf` (15 September 2026 — **governs the website**) and `RoiSan Walking Trails Business Plan 10 September 2026.pdf` (5 September 2026 — internal context only). The June 2026 memo and May 2026 business plan they replace are historical.
>
> ⚠⚠ **Experience model (17 December 2026) supersedes commercial model v4.** The 3-night trail retires; Rooiberg Wander now sells guided experiences and optional bush hospitality only, and accommodation is booked with the lodges. **Part 19 is canonical** for what is sold, how it is priced, how capacity works and the new page structure, and it overrides Part 17 and every rule below that describes the trail. Build plan: `docs/plans/experience-only-build-plan.md`. Until the rebuild ships, the live trail code still exists; Part 19 lists which rules are retired.
>
> ⚠ *(Historical, superseded by Part 19)* **Commercial model v4 (15 September 2026) supersedes the product, pricing and availability rules stated in Parts 1, 7, 8, 9, 10 and 12 below.** Those parts have been updated in place where they were wrong, but **Part 17 is the canonical specification** of what the site now sells, how it is priced and how a departure forms. Where anything earlier in this file disagrees with Part 17, Part 17 wins.

---

## Part 0 — How to use this file

- This file is **binding**. When it conflicts with your instinct, it wins.
- **Internal precedence**: build mechanics → Parts 1–7, 13–14; anything visual → Part 5; exact content/keywords → Parts 8 & 10; **security always wins** → Part 11; booking architecture → Part 9; **anything commercial (product, price, availability, capacity) → Part 19, which overrides every other Part including Part 17**.
- **Plan before building.** State a one-paragraph plan per page/component, then build.
- **Verify before claiming done.** Run `npm run verify` after every page/change and fix everything before moving on. Never report a task complete on an unverified build.
- **Stay faithful.** Don't invent facts, prices, dates, properties, amenities, testimonials, or imagery the brief doesn't contain. Missing detail → labelled placeholder + an "Open questions" note at the end of your turn. Never fabricate.
- **Small, reviewable steps.** One page/component per commit. Don't refactor unrelated code.

> **Note on referenced files (v2.1).** The former `TECHNICAL_SPEC.md`, `DESIGN.md`, `SECURITY.md`, `SEO.md`, and `KEYWORD_MAP.md` were **merged into this file** and no longer exist as build inputs. Their content now lives here: exact copy/data/acceptance criteria → **Part 8** (and per-page meta → **§8.8**); alt text → **§8.7/§5.8**; visual bible → **Part 5**; security → **Part 11**; SEO → **Part 10**; keywords → **§10.11**. Any standalone copies of those files kept in the repo for history are **non-authoritative**; where they conflict with this file, **this file wins** (each carries a "Superseded" banner). Do not treat their cross-references to `TECHNICAL_SPEC.md` as a missing dependency — that content is **§8** here.

**Map of this document**
1. Mission, non-negotiables &amp; scope · 2. Tech stack · 3. Commands, env &amp; Definition of Done · 4. Project structure · 5. Design system (visual bible) · 6. Build order · 7. Component contracts · 8. Content &amp; data (per-page) · 9. **Booking system (Paystack + Supabase)** · 10. SEO, AI visibility &amp; keyword map · 11. **Security (OWASP + payments + data)** · 12. Content fidelity guardrails · 13. Workflow &amp; git · 14. When to ask · 15. Consolidated pre-launch checklist · 16. Reconciliation log · **17. Commercial model v4 (canonical: what is sold, what it costs, how a departure forms)** · 18. AI marketing team (drafts only; a person approves everything) · **19. Experience model (canonical from 17 December 2026; overrides Part 17)**.

---

## Part 1 — Mission, non-negotiables &amp; scope

Build a **world-class, production-ready website with an integrated online booking system** for *The Rooiberg Wander* — a premium, all-inclusive, 3-night / 3-day guided walking safari through ~15,000 ha of private Big 5 mountain terrain in RoiSan Reserve (Limpopo Waterberg), connecting three private safari lodges.

Every output must be:
- **Premium and distinctive** — an organic extension of the rugged Rooiberg veld, not a template. Actively avoid "AI slop" (Part 5).
- **Mobile-first** — design for a 380px viewport first; touch targets ≥ 44px; flawless menu, timeline, pricing, and booking flow on iOS/Android.
- **Fast and accessible** — Lighthouse 95+ (Perf/A11y/Best Practices), SEO 100; WCAG 2.2 AA; Core Web Vitals targets in Part 10.
- **Faithful** — content, structure, and the page flow match the 15 September memo.
- **Secure and trustworthy** — it now takes money and stores personal data; Part 11 is mandatory.

**Hard constraints (do not violate):**
- The on-page route map is a **styled static SVG only** — no live GPS/Mapbox/Google Maps (Part 7 / Part 8). (The route itself is operational, not conceptual; the "conceptual route" notice of earlier revisions is retired.)
- Safety messaging (Two-Man Rule, two armed guides) is mandatory and prominent.
- **The public site sells ONE product: the all-inclusive catered walking safari.** The self-catered product exists in the booking engine but appears nowhere in the navigation, the sitemap or `llms.txt` — only on the unlisted `/sadc-slackpacking` page. Never link it from the main site (business plan §5.3: a mixed offer confuses the DMCs the inbound bookings depend on).
- Public prices are **per person, sharing, for the whole trail**, VAT and conservation levies included. Never quote a per-night figure: the trail has no shorter option, so a nightly rate implies a choice that does not exist. Full rate table and the discount chain: **Part 17**.
- Never surface internal-only data: owner splits, margins, staffing costs, conservation-levy projections, or named individuals from the business plan.
- Guests **do not walk on arrival day** and **depart immediately after the final walk on Day 4** — state explicitly on The Trail page.

**Scope (established).** The site is **transactional**: visitors book and pay online. Marketing pages stay static; only the booking and API routes are dynamic. See Parts 2, 9, 11 and the Reconciliation Log (Part 16).

**Scope change (September 2026 revision).** The product is repositioned onto the all-inclusive catered safari as the public flagship, with a 30% SADC-resident rate and a hidden self-catered option, a tapered set of start days, published annual increases, and online booking opening 1 April 2027. **Part 17 specifies all of it.**

**Payment provider — Paystack (decided).** The processor is **Paystack** (Stripe-owned; the leading developer-first gateway in South Africa). It onboards South-Africa-registered businesses (business verification typically 1–3 business days) and supports ZAR + international cards — so it both fits the SA market and resolves the earlier Stripe-can't-onboard-SA blocker. The booking code is **processor-abstracted** (`lib/payments.ts`), so switching to **PayFast** (most ubiquitous SA gateway, widest local methods incl. Instant EFT), **Peach Payments** (enterprise/recurring), or **Adumo/Lesaka** (largest SA acquirer) later is a contained change. **Client decision to confirm:** whether to add **Instant EFT** (a very common SA preference) alongside cards — Paystack supports it as an option; PayFast/Ozow are stronger on EFT if it proves essential.

---

## Part 2 — Tech stack (strict — use current syntax)

- **Astro 5.2+** with TypeScript (`strict`).
- **Rendering:** `output: "static"` (default) — **marketing pages stay prerendered** for SEO/perf; **booking + API routes opt into SSR** with `export const prerender = false`. Requires a **server adapter** (`@astrojs/vercel` or `@astrojs/netlify`) once booking routes exist.
- **Tailwind CSS v4** via the **`@tailwindcss/vite`** plugin. **Do NOT** use `@astrojs/tailwind` or a `tailwind.config.mjs` (deprecated v3 path). Tokens live in CSS via `@theme {}` (Part 5).
- **Server logic:** **Astro Actions** (type-safe, zod-validated server functions) for booking mutations; a raw **API route** for the payment webhook (needs the raw request body for signature verification).
- **Database:** **Supabase** (Postgres). Server access via `@supabase/supabase-js` with the **service-role key (server only)**. Browser may read **only** a sanitised, RLS-protected availability view. Schema + RLS in `supabase/migrations/0001_init.sql`.
- **Payments:** **Paystack** — hosted checkout via redirect to the transaction `authorization_url` (card data never touches our servers → PCI **SAQ-A**). Call the Paystack REST API **server-side with `fetch`** (no heavyweight SDK dependency needed). Webhooks are verified with **HMAC-SHA512 of the raw body using the secret key** (`x-paystack-signature`). Processor-abstracted via `lib/payments.ts` (Part 9).
- **Islands (now three):** `MobileMenu`, `InquiryForm` (optional "enquire" path), and `BookingWidget`. Prefer Astro **View Transitions** + CSS/Tailwind transitions over a JS animation library; add Framer Motion only with justification. (Hosted-checkout redirect means little/no payment JS on our pages.)
- **Images:** `astro:assets` (`<Image>`/`<Picture>`), AVIF + WebP, explicit `width`/`height` (prevents CLS).
- **Fonts:** self-host with Fontsource — `@fontsource-variable/fraunces` (display) + `@fontsource-variable/inter` (body). No Google Fonts CDN link. *(Corrected December 2026: the site has used Fraunces since the design pass; earlier revisions said Playfair Display.)*
- **SEO:** `@astrojs/sitemap` (exclude api/booking-confirm routes), per-page metadata + OG/Twitter, JSON-LD, `robots.txt`, `llms.txt`.
- **Deploy:** static marketing output + SSR adapter for dynamic routes; `site` set in `astro.config.mjs`.

**Forbidden:** heavy JS frameworks; generic component libraries clashing with the earthy aesthetic; purple/blue corporate gradients; CDN webfont `<link>`s; storing PII in `localStorage`; using the Supabase **service-role key** or the **Paystack secret key** anywhere client-side; trusting any price/total sent from the browser.

---

## Part 3 — Commands, environment &amp; Definition of Done

Scaffold (run once in an empty root):

```bash
npm create astro@latest . -- --template minimal --typescript strict --yes
npm i tailwindcss @tailwindcss/vite   # Tailwind v4: then add tailwindcss() to `vite.plugins` in astro.config.mjs
                                      # ⚠ FIX (v2.1): do NOT run `npx astro add tailwind` — it installs the deprecated
                                      # @astrojs/tailwind v3 integration (a v3 pattern) which conflicts with Part 2's
                                      # "Do NOT use @astrojs/tailwind" rule and breaks the CSS-first @theme tokens.
npx astro add sitemap
npx astro add vercel              # OR: npx astro add netlify  (server adapter for booking)
npm i @fontsource-variable/fraunces @fontsource-variable/inter
npm i @supabase/supabase-js       # Paystack uses the REST API via fetch — no payment SDK needed
npm i -D @tailwindcss/typography prettier prettier-plugin-astro @lhci/cli @axe-core/cli
```

Enable native CSP and configure Paystack/Supabase origins in `astro.config.mjs` (done in the repo skeleton — Part 11). Pin Tailwind to an exact version. Copy `.env.example` → `.env` and fill secrets (Part 11). Apply the Supabase migration via the Supabase CLI or SQL editor.

`package.json` scripts:

```jsonc
{
  "scripts": {
    "dev": "astro dev",
    "build": "astro build",
    "preview": "astro preview",
    "check": "astro check",                          // type + template errors
    "format": "prettier --write . --plugin=prettier-plugin-astro",
    "audit": "npm audit --audit-level=high",         // supply-chain gate (Part 11)
    "a11y": "axe http://localhost:4321 --exit",      // against `npm run preview`
    "lh": "lhci autorun",                            // Lighthouse CI
    "verify": "npm run check && npm run build && npm run audit"
  }
}
```

**Definition of Done (every page/component):**
1. `npm run verify` passes (no type errors, clean build, no high/critical audit findings).
2. Renders correctly at 380px, 768px, 1280px.
3. Keyboard-navigable; visible **ochre** focus states; correct landmarks/headings; images have meaningful `alt`.
4. Copy matches Part 8 verbatim where specified; keywords per Part 10; visual treatment per Part 5.
5. Page-level `<title>`, meta description, OG tags present; no CSP console violations.
6. **Booking/payment work:** also satisfies the Part 9 flow and the Part 11 payment/data checklist; test with Paystack **test** keys + a tunnelled webhook before claiming done.
7. Before declaring the whole site done: `npm run preview`, then `a11y` + `lh`; report scores; run the Part 15 checklist.

---

## Part 4 — Project structure

```
rooiberg-wander/
├── public/
│   ├── images/
│   │   ├── placeholders/        # documented aspect ratios; swap for real assets later
│   │   └── og-default.jpg       # social-card fallback (create or replace)
│   ├── _headers                 # edge security headers (Netlify/CF Pages) — Part 11
│   ├── robots.txt               # allows AI crawlers; points to sitemap — Part 10
│   ├── llms.txt                 # LLM-facing site summary (GEO/AEO)
│   └── favicon.svg
├── supabase/
│   └── migrations/
│       └── 0001_init.sql        # bookings/inquiries/blocked_dates + RLS (Part 9/11)
├── src/
│   ├── actions/
│   │   └── index.ts             # Astro Actions: createCheckout, createInquiry (Part 9)
│   ├── components/
│   │   ├── Nav.astro
│   │   ├── MobileMenu.{tsx|svelte}      # island
│   │   ├── Footer.astro
│   │   ├── Hero.astro
│   │   ├── StatsBar.astro
│   │   ├── ItineraryTimeline.astro
│   │   ├── DayCard.astro
│   │   ├── SanctuaryCard.astro
│   │   ├── RouteMap.astro               # conceptual SVG map (Part 7/8)
│   │   ├── FaqAccordion.astro
│   │   ├── RatesTable.astro
│   │   ├── BookingWidget.{tsx|svelte}   # island — dates, group, residency → checkout
│   │   ├── InquiryForm.{tsx|svelte}     # island — optional "enquire" path
│   │   ├── Section.astro                # layout primitive
│   │   └── Seo.astro                    # <head> meta + JSON-LD
│   ├── data/
│   │   ├── itinerary.ts · sanctuaries.ts · route.ts · schema.ts · site.ts
│   ├── lib/
│   │   ├── pricing.ts                   # SERVER-SIDE price authority (Part 9/11)
│   │   ├── supabase.ts                  # server client (service role) + anon client
│   │   └── payments.ts                  # Paystack (init txn, verify, webhook check) — abstracted
│   ├── layouts/
│   │   └── Layout.astro
│   ├── pages/
│   │   ├── index.astro          # Home
│   │   ├── the-trail.astro
│   │   ├── sanctuaries.astro
│   │   ├── logistics.astro
│   │   ├── rates.astro          # rates + BookingWidget
│   │   ├── blog/                # index + [slug] (prerender=false), cover/[slug].ts; footer link only (Part 18)
│   │   ├── booking/
│   │   │   ├── confirm.astro    # callback_url (prerender=false) — verifies txn, shows confirmation
│   │   │   └── cancel.astro     # user-abandoned — releases hold
│   │   ├── api/
│   │   │   └── payments/
│   │   │       └── webhook.ts   # prerender=false — verifies x-paystack-signature, confirms booking
│   │   └── 404.astro            # custom not-found
│   ├── styles/
│   │   └── global.css           # @import "tailwindcss"; + @theme tokens
│   └── env.d.ts
├── .env.example                 # documents all secrets/public vars (never commit .env)
├── astro.config.mjs             # Tailwind Vite plugin, sitemap, adapter, CSP
├── tsconfig.json · package.json · README.md
└── CLAUDE.md                    # THIS consolidated file (single source of truth)
```

Put **all** structured content in `src/data/*.ts` as typed objects and map over them — no hard-coded copy scattered through markup.

---

## Part 5 — Design system (the visual bible)

> Authority on all visual decisions. Implemented as CSS-first `@theme` tokens in `src/styles/global.css` — use the token variables, never hard-coded hexes.

### 5.1 Core aesthetic philosophy
Brand personality: raw yet refined · cinematic &amp; atmospheric · exclusive &amp; intimate (max 8) · grounded, powerful, timeless · South African veld elegance — wild and considered, not polished safari luxury. Visitors should feel the dramatic scale of the Rooiberg, the intimacy of a small group, and the confidence of a world-class guided experience. References for *tone and quality* (not copying): &amp;Beyond, Singita (cinematic restraint); Leopard Trail / Baviaans Canyon Trail (high-conversion wilderness storytelling); high-end editorial nature photography; premium adventure editorial.

### 5.2 Strict anti-slop rules (never violate)
- No generic system fonts as the **hero/display** face (avoid Inter, Roboto, Arial, SF Pro as headline faces). *(Inter is permitted for **body** only.)*
- No heavy drop shadows or "modern card" aesthetics (thick borders + big shadows).
- No centred-everything layouts or symmetrical grids as the default.
- No purple, blue, or corporate gradients.
- No timid, evenly distributed colour palettes.
- No overused Tailwind component patterns without strong justification.
- No decorative line icons / generic heroicons without personality.
- Always ask: "Could this exist on any generic travel site?" If yes → redesign.

### 5.3 Typography
- **Display/headings:** Fraunces (variable; `--font-display`). Large sizes, generous tracking on hero headlines, strong weight/size contrast. Tight line-height (~1.05–1.08).
- **Body/UI:** Inter (variable, self-hosted) — body only; excellent rendering, pairs with the display face. Line-height 1.5–1.7.
- **Hierarchy:** rhythm and breathing room; use size, weight, **and colour** for hierarchy. Mobile: slightly tighter tracking/line-height.

### 5.4 Colour (CSS `@theme` tokens — use ONLY these)
- `--color-earth` `#3D2B1F` (dominant deep earth) · `--color-ochre` `#C19A6B` (sharp warm accent) · `--color-green` `#4A5D23` (muted veld green) · `--color-charcoal` `#2C2C2C` (text) · `--color-cream` `#F5F0E6` (backgrounds/cards) · `--color-hairline` `rgba(61,43,31,.10)`.
- Route-map day colours: `--color-day2` ochre · `--color-day3` green · `--color-day4` `#9C5B3B` terracotta.
- **Usage:** dominant earth + cream for a grounded feel; **ochre sparingly** as a sharp accent (CTAs, key highlights, dividers); green for secondary/nature elements. High-contrast text everywhere — WCAG AA minimum, prefer AAA. Verify ochre-on-cream and text-over-image combinations explicitly.

### 5.5 Spacing &amp; layout
- 4/8px base scale. Generous whitespace is a **feature** — luxurious, not empty. Prefer asymmetric/flowing layouts over rigid 12-column grids where it enhances the wilderness feel. Large breathing room around sections; tighter, intentional spacing inside components. Container ≈ `max-w-screen-2xl`. Organic radii (`rounded-2xl`/`rounded-3xl`). Hairline borders over heavy shadows.

### 5.6 Component guidelines (specific)
- **Hero:** full-bleed cinematic image (golden-hour quality), elegant text overlay with excellent contrast, poetic+grounded headline (large distinctive type), intimate secondary tagline (the hook). **Primary CTA in ochre, refined — not a big pill button; understated secondary CTA.** Light vignette/gradient only if needed for legibility. Mobile: maintain impact, large scaling type.
- **Navigation:** clean minimal top bar, considered logo, refined hover (subtle colour/underline). **Sticky; solid-cream or subtle-blur background once scrolled.** Mobile: elegant hamburger → full-screen overlay, generous spacing, focus-trap, `aria-expanded`, Esc to close.
- **Itinerary/Timeline:** **vertical on desktop *and* mobile.** Strong day markers; each day distinct and atmospheric; subtle per-day accent (`colorVar`); generous spacing. **Avoid the generic line+dot pattern — make it organic.** Highlight "No walking on Day 1" and "depart after final walk on Day 4" clearly but elegantly.
- **Sanctuary cards:** three distinct-but-cohesive treatments; high-quality imagery (even placeholders); hierarchy Name → role in journey → short evocative description; subtle per-card accent; very restrained desktop hover lift; excellent mobile tap targets. Avoid "three identical boxes."
- **Pricing/Rates:** clean transparent matrix/cards; clear local vs international distinction; strong type on the price; refined small-text note "incl. VAT (15%) and conservation levies" with the ex-VAT/VAT breakdown beneath; trustworthy and premium.
- **Booking widget:** calm, confidence-inspiring; clear date selection, group size, residency; transparent running total (server-computed); obvious primary action; reassuring, never pushy. Errors and unavailable dates communicated gently. (Behaviour: Part 9.)
- **Inquiry/Booking form fields:** clean minimal fields, excellent labels/spacing, high-quality ochre focus states, premium submit button, calm reassuring success state (not over-celebratory). A short plain-language **privacy note** near submit (POPIA — Part 11). Mobile: stack with large tap targets.
- **Buttons &amp; CTAs:** primary = ochre bg, refined hover/active; secondary = subtle (outline/text/cream). ≥44px touch targets. **Avoid generic pill shapes** — considered rounding (`.btn` primitives in `global.css`).
- **Cards &amp; blocks:** subtle borders / very light backgrounds over heavy shadows; generous internal padding; clear internal hierarchy.
- **Footer:** clean, minimal, good type/spacing; necessary legal/placeholder info without clutter; link to Privacy.

### 5.7 Interaction &amp; motion
Subtle and intentional — never flashy/trendy. Refined hover lifts/colour shifts; smooth natural easing; clear elegant ochre focus; grounded, confident motion. Always honour `prefers-reduced-motion` (in `global.css`).

### 5.8 Imagery direction
Atmospheric, high-quality, emotionally resonant; golden hour / dramatic natural light; authentic to the Rooiberg (rugged mountains, open terrain, small groups, guides); purposeful overlays for readability; mobile crops that still feel impactful. Don't fabricate photo credits or lodge features; real assets supplied separately.

### 5.9 Final quality filter
Before finalising any section: Does it belong specifically to The Rooiberg Wander? Would it look out of place next to &amp;Beyond? Is there emotional impact or is it generic? Is the type/spacing/treatment distinctive? Does it work exceptionally on mobile? **When in doubt, make it more restrained, more typographic, more atmospheric.**

---

## Part 6 — Build order

Foundations first, conversion + payments last. Verify (`npm run verify`) after each step.
1. **Scaffold + tokens** — Astro, Tailwind v4 `@theme`, fonts, base type, `global.css`.
2. **Layout + Seo** — shell, View Transitions, skip-link, sitemap/robots.
3. **Nav + MobileMenu** — sticky nav (cream-on-scroll), accessible overlay island.
4. **Home** — Hero · StatsBar · Promise (visual anchor; get it right first).
5. **Footer + Section** — shared chrome + layout primitive.
6. **The Trail** — ItineraryTimeline · DayCard.
7. **RouteMap** — conceptual SVG (parallel to 6).
8. **Sanctuaries** — SanctuaryCard ×3.
9. **Logistics &amp; FAQ** — accordion · safety · route-status notice.
10. **Rates** — RatesTable (display).
11. **Booking backend** — Supabase schema + RLS; `lib/supabase`, `lib/payments` (Paystack), `lib/pricing`; Astro Actions; webhook route; `booking/confirm` + `booking/cancel`. Test end-to-end with Paystack **test** keys + a tunnelled webhook.
12. **BookingWidget** — wire to the action; availability, holds, redirect to Paystack checkout.
13. **404 + edge headers + CSP** — custom not-found, `_headers`, CSP origins verified.
14. **Polish &amp; QA** — `npm run preview`, `a11y`, `lh`; Part 15 checklist.

---

## Part 7 — Component contracts

Reusable, typed (TS interfaces). Treatment per Part 5.
- **`Nav` + `MobileMenu`** — see 5.6. Driven by `site.ts`.
- **`Hero`** — full-bleed image, scrim, Fraunces headline, hook tagline, **primary ochre + understated secondary CTA** (`.btn` primitives, not pills).
- **`StatsBar`** — four stats from `site.ts`: `3 Nights · 3 Days Walking · 3 Private Dedicated Lodges · Max 8 Guests per Departure`.
- **`ItineraryTimeline`** — maps `itinerary.ts`; vertical desktop+mobile; organic markers; per-day accent; Day 1 "No walking"; Day 4 immediate departure.
- **`DayCard`** — props: `day`, `title`, `distanceKm` (null = no walking), `from?`, `to?`, `description`, `colorVar?`.
- **`SanctuaryCard`** — props: `name`, `role`, `description`, `image`, `alt`, `accentVar`. ×3 distinct-but-cohesive. The lodges are **Temminck's Lodge, Oukraal and Rustwood** (page: `/accommodation`, nav label "The Safari Lodges").
- **`RouteMap`** — styled static SVG from `route.ts`: loop Temminck's Lodge → Oukraal → Rustwood → Temminck's Lodge, three day-coloured segments, lodge pins, legend, `role="img"` + `<title>`/`<desc>` + text equivalent. No mapping library.
- **`FaqAccordion`** — accessible native `<details>/<summary>`; keyboard + SR friendly.
- **`RatesTable`** — the flagship matrix only: **rate year × season**, per person sharing for the whole trail, every figure derived from `data/rates.ts` (Part 17). Each rate year has two rows: the flagship rate, then the derived SADC resident rate (`sadcRateRows`), whose label links to the FAQ at `/logistics#sadc-resident` (operator decision, 23 September 2026). Only the first rate year shows by default; later years sit behind a native `<details>` toggle ("Show 2028 rates") beneath it. Currency tabs (ZAR/EUR/GBP/USD) are an indicative display conversion; ZAR is the only charged currency.
- **`BookingWidget`** (island) — see Part 9 and **§17.0**. Takes a `catering` **prop** (`'catered'` on `/rates`, `'uncatered'` on the unlisted page): catering is never asked of the guest. **Four steps:** (1) your group: walkers 2 to 8, with a "Travelling solo?" enquiry panel; "How many rooms does your group need?" (a stepper in steps of 1, from all doubles up to one each, never past 4; the own-room count is derived as 2 x rooms - walkers, and a note names who is alone and the supplement); "Does anyone in your group live in an SADC country?" (No preselected, with the 16 countries behind a disclosure; only Yes reveals the 30% discount, a count from 1 and the SADC tick); the age tick; (2) start date; (3) details; (4) review and pay. The self-catered mount fixes 8 SADC guests sharing 4 rooms. Price lines: "All-inclusive rate, n x R", "SADC resident rate (30% off), n x R", "Single supplement, n x R", the last-minute line, the total. Showing the 30% off label is intended. **"Self-catered" appears only in the widget on the hidden page**; the public mount never names it, and a date held by the other product is drawn and announced as plain "unavailable" (three legend keys: open, guaranteed departure, unavailable).
- **`InquiryForm`** (island, optional) — fields Name, Group Size, Target Dates, Contact Details; validation + length caps + accessible errors + honeypot + calm success; POPIA note; submits via the `createInquiry` action (stores in Supabase or emails operator); **no PII in storage on the client**; never a raw HTML `<form>` submit in a React island.
- **`Seo`** — props `title`, `description`, `path`, `image`, `type`, `noindex`, `jsonLd[]`; emits meta + OG/Twitter + JSON-LD. **Only acceptable `set:html`** is our own serialized JSON-LD — never user input.

---

## Part 8 — Content &amp; data (per page)

Source of truth for the website = the **15 September 2026 memo**. Reproduce given strings **verbatim**. Bulk data lives typed in `src/data/*.ts`. Where this Part still describes the retired product (per-group pricing, self-catering as a public option, the Rotavi/VierVanAcht lodge names), **Part 17 governs**.

**Global strings (`site.ts`):** name "Rooiberg Wander"; operator "Rooiberg Wander" (the new operating company is not yet registered — Part 14); location "Rooiberg, Limpopo, South Africa"; terrain ~15,000 ha; hook **"An all-inclusive, point-to-point walking expedition with private trail guides connecting three private safari lodges."**; max 8 guests per departure; operator notify email `hanlie@rooibergwander.co.za`.
**Nav:** Home · The Trail · The Safari Lodges · Trail Logistics &amp; FAQ · Rates &amp; Booking. (`/sadc-slackpacking` is **never** in the nav.)

### 8.1 Home (`/`)
Sections: Hero → Stats bar → Wilderness-promise/intro → teasers (Trail, Sanctuaries, Rates) → Footer.
- Hero: full-bleed landscape showing the **vertical drama** of the Rooiberg; earth-gradient scrim; headline conveys *three days on foot through a private Big 5 wilderness*; eyebrow **"Malaria-free · Luggage portage · Hearty bush hospitality · Rooiberg, Limpopo"**; subline = the hook; primary CTA → Rates &amp; Booking.
- Stats bar: the four items, directly below the hero.
- Intro (memo, verbatim): a 3-night, 3-day **all-inclusive authentic wilderness walking trail, rather than a sedentary vehicle safari**, across 15,000 ha near Rooiberg, 2.5 hours from OR Tambo; characterful, established private bush lodges, minimum booking size 2; hearty, wholesome bushveld fare served family-style around the boma fire with selected South African estate wines and local beers; you walk 15 to 20 km per day while luggage and provisions move ahead; and the exclusivity line — book out all 8 spots and the trail and each lodge are reserved solely for your group.
- The old "Why walk the Rooiberg Wander" four-column section is **deleted** (memo p.5) and must not return: its Exclusive and Shared-departure columns described the retired day-of-week model.
- **Acceptance:** hero is the LCP element (eager, `fetchpriority="high"`, optimised AVIF/WebP, explicit dims); stats legible at 380px; one `<h1>`; CTA keyboard-reachable.

### 8.2 The Trail (`/the-trail`)
Explicitly state: guests **do not walk on the arrival day**, and **depart immediately after the final walk on Day 4.** Premium vertical timeline from `itinerary.ts`:

| Day | Title | Distance | Detail |
|---|---|---|---|
| **1** | Arrival &amp; Briefing | **No walking** | Arrive and register at **Temminck's Lodge**. Secure parking, full safety and route briefing by the two armed trail guides, dinner around the boma fire. |
| **2** | The Mountain Crossing | ~15 km | Trek **Temminck's Lodge over Groenkop to Oukraal.** Luggage and provisions moved ahead. |
| **3** | The High Ridge Traverse | ~20 km | Walk **Oukraal to Rustwood** through the Elandsberg L-Kloof, by way of the **Welgedacht lookout** over the Marakele range. |
| **4** | The Plains &amp; Departure | ~18 km | Cross the open plains along the Sand River back to **Temminck's Lodge.** Shower, share a final meal, collect vehicles and depart. |

- **Acceptance:** Day 1 flagged "No walking"; timeline clean on mobile; day colours match the route map.

### 8.3 The Safari Lodges (`/accommodation`)
Three characterful, established private bush lodges under one standard (don't fabricate amenities):

| Name | Role | Notes |
|---|---|---|
| **Temminck's Lodge** | The Valley Basecamp · Start &amp; End Point | Arrival, registration, briefing; departure point. |
| **Oukraal** | The Bush Lodge · Night 2 | Reached on Day 2 after the crossing over Groenkop, with a pool, fire-side and dinner waiting. |
| **Rustwood** | The Mountain Lodge · Night 3 | Highest lodge on the trail, long views across the Waterberg. |

**Lodge naming is settled:** Temminck's Lodge (was Rotavi) and Rustwood (was VierVanAcht/ViervanAcht, then Blackwood; renamed September 2026). The old names must not reappear in copy.

**Intro sentence (memo, verbatim):** "Each of the three private lodges is fully equipped to the same premium standard including a pool and WiFi. Everything you need is waiting when you arrive." The self-catering kit (equipped kitchen, fridge, ice, firewood) is deliberately **not** listed: the flagship guest does not cook. **Acceptance:** three cards, equal standard, distinct character; descriptive `alt`; editorial variety.

### 8.4 Trail Logistics &amp; FAQ (`/logistics`)
Mandatory blocks (accordion or clean sections):
1. **Dining (all-inclusive):** breakfast at the lodge, a bush brunch on the trail, refreshments on arrival, dinner family-style around the boma fire with selected South African estate wines and local beers. A fixed, wholesome menu built without high-risk allergens (nuts, shellfish); enough variety for straightforward vegetarian preferences, but not for extensive or highly specific diets. Spirits excluded apart from gin for sundowners; wine and beer served as a curated daily selection, because guests walk 15 to 20 km the next morning in Big 5 terrain. *(Drawn from business plan §6.2/6.3 — operator to confirm the exact wording.)*
2. **Luggage:** bags and provisions move ahead between lodges daily; a chef travels with the group.
3. **Safety protocols (non-negotiable, prominent):** the **Two-Man Rule** — accompanied **at all times by two qualified, armed wilderness guides** for safe tracking in a Big 5 environment. The reserve is 100% malaria-free.

Keep **visible** Q&A (LLMs cite it — Part 10). Two FAQ items carry anchors the site links to: `#sadc-resident` (who counts as an SADC resident: the 16 member states by name, derived from `data/countries.ts`, with a valid ID or passport shown at registration) and `#minimum-age` (the child policy: every guest at least 16 on the start date, for safety; an under-16 guest is refused entry with no refund, also stated as a clause in `refundPolicy`). **Acceptance:** accordion keyboard/SR friendly; safety block emphasised.

### 8.5 Rates &amp; Booking (`/rates`)
Sells the **flagship only**. The full rate table, the discount chain and the availability rules are in **Part 17**; this page renders them, never restates them as literals.

- Intro: one price per person for the whole 3-night trail, VAT and levies included, from 2 guests up, varying by season. Beneath the rates table: "A Single Supplement of 40% of the All-inclusive rate applies to all bookings regardless of SADC residency." Plain, one fact per sentence: a child should be able to follow how to book.
- `RatesTable` = rate year × season, a flagship row and an SADC resident row per year, with a "Who qualifies?" link to the FAQ definition. The rest of the page stays international-only.
- **No forward-looking operational copy** (when more start days open, how far ahead each band books). Those rules hold; the calendar enforces them by not offering the date.
- "Every rate includes" line: two trail guides · all meals, with selected South African estate wines and local beers · daily baggage transport · all conservation levies and VAT.
- The old **"Two ways to book"** block is deleted (memo p.11); one "How a departure works" block states who a departure takes and which days run.
- Hosts the **BookingWidget** (Part 9/17) plus the enquiry path, and the cancellation policy.
- **Acceptance:** widget + table fully usable by keyboard/SR; no per-night figure anywhere; on-brand; calm.

### 8.6 Route data (`route.ts`) — for the styled static map
Loop **Temminck's Lodge → Oukraal → Rustwood → Temminck's Lodge**; three day-coloured segments, with landmark labels from the business-plan route sketches (illustrative; no GPS needed):
- **Day 2** (`--color-day2`): Temminck's → Oukraal · Daskop dam · Groenkop summit · Exit of Groenkop climb · Scenic dam.
- **Day 3** (`--color-day3`): Oukraal → Rustwood · Entrance to L-Kloof · Wooden bridge · Welgedacht lookout · Scenic ravine.
- **Day 4** (`--color-day4`): Rustwood → Temminck's · Scenic riverbed walk · Scenic viewpoint · Welgedacht plains · Matopo Point · Picnic at dam.
Three pins (Temminck's Lodge, Oukraal, Rustwood); legend Day 2/3/4; text equivalent for a11y.

### 8.7 Imagery
Real client photography now lives in `src/assets/images/` and is served through `astro:assets`. Outstanding gaps (chase, do not fabricate): interior/lodge photography for all three lodges (the current images are landscape and wildlife), and hi-res replacements for the low-resolution panorama and sunset files.

### 8.8 SEO metadata starters (tune in build; keyword-optimised titles in Part 10)
| Page | Title | Description (≤155 chars) |
|---|---|---|
| Home | Rooiberg Wander — All-inclusive Big 5 Walking Safari | An all-inclusive walking safari in the Waterberg. 3 nights and 3 days through 15,000 ha of malaria-free Big 5 reserve, 2.5 hours from OR Tambo. |
| The Trail | The Trail — Day-by-day walking safari itinerary | Day by day through the Rooiberg: arrival, then three 15 to 20 km mountain days over Groenkop, the high ridge to Rustwood and the open plains. |
| The Safari Lodges | The Safari Lodges — Three private trail lodges | Temminck's Lodge, Oukraal and Rustwood: three characterful private safari lodges, each with a pool and free WiFi, reserved for your group. |
| Logistics &amp; FAQ | Trail Logistics, Safety &amp; FAQ | All-inclusive dining, daily luggage portage, two experienced trail guides under the Two-Man Rule, moderate-to-challenging grading, 100% malaria-free. |
| Rates &amp; Booking | Rates &amp; Booking — Book the trail | An all-inclusive walking safari from R12,720 per person sharing, VAT and conservation levies included. A 30% discount applies to SADC residents. |
| SADC option (unlisted) | SADC Self-catered Slackpacking Option | `noindex`. Never in the sitemap, the nav or llms.txt. |

"Slackpacking" is retired from the flagship's titles and descriptions: it now names the hidden product. One FAQ ("Is this a slackpacking trail?") is kept on Logistics, answered in flagship terms, because the query still has search volume.

JSON-LD via `Seo.astro` + `schema.ts`: `Organization` + `BreadcrumbList` + `WebPage` everywhere; `TouristTrip` on Home/Trail; `TouristAttraction` per lodge; **one** `Offer` (ZAR, the flagship low-season rate) on Rates.

### 8.9 SADC self-catered option (`/sadc-slackpacking`) — UNLISTED
The memo's four paragraphs verbatim, the derived rate line, what is and is not included, and the BookingWidget mounted `catering="uncatered"`. `noindex`; excluded from the sitemap in `astro.config.mjs`; absent from the nav and `llms.txt`. **Not** listed in `robots.txt` — a `Disallow` line would publish the URL to anyone who reads it. Reached only by the QR code on the direct-marketing PDF.

## Part 9 — The booking system (Astro + Paystack + Supabase)

> Converts Rates into a real booking flow. **Marketing pages stay static; only this is dynamic.** Processor-abstracted via `lib/payments.ts` — Paystack-first, swappable to PayFast/Peach/Adumo (Part 1).

### 9.1 Product model
**See Part 17 for the canonical rules.** In summary: the unit sold is **a place on a departure**, priced **per person for the whole trail** (a 4-day window: Day 1 arrival → Day 4 departure), computed **server-side only** in `lib/pricing.ts` from the constants in `data/rates.ts`. A departure takes 8 places; the first booking opens a date and locks its catering, later bookings join in 2s; a party that takes all 8 places has the trail to itself, which is what `booking_type = 'exclusive'` now means (derived by the DB trigger, never asserted by the caller).
- **Deposit vs full (resolved):** 45+ days out pays a 50% deposit with the balance collected by emailed link 45 days before arrival; inside 45 days pays in full. `BOOKING_DEPOSIT_PERCENT` is no longer read.
- **VAT:** prices are quoted and charged VAT-inclusive. The guest document is a **payment receipt, not a tax invoice**, until the operating company's VAT number is supplied (Part 14). Do not invent one.
- **Amount unit:** Paystack expects the amount in the **currency subunit** (ZAR **cents**). `lib/pricing.ts` works in cents — pass the value straight through.

### 9.2 Flow (Paystack hosted checkout + webhook)
1. **BookingWidget** (island) collects group size, **country of residence** (with the residency confirmation where it applies), start date and lead-guest details → calls the **`createCheckout` Astro Action**. Catering comes from the widget's `catering` prop, not the guest; the rate band is derived server-side from the country, never sent.
2. **Server (Action):** zod-validate input; refuse an invalid product/residency pairing, a taper day, or a date outside the product's window; read the date's current seats + catering lock for a friendly message; **compute price server-side** (`computeQuote`); create a **`pending` booking** row with `hold_expires_at = now() + HOLD_MINUTES` (the `bookings_slot_guard` trigger serialises concurrent seat-grabs under an advisory lock and is the authority) and a unique `processor_reference`; **initialize a Paystack transaction** server-side (`POST https://api.paystack.co/transaction/initialize` with `email`, `amount` in cents, `currency: "ZAR"`, `reference`, `callback_url=/booking/confirm`, `metadata.booking_id`) using the **secret key**; return the `authorization_url`.
3. **Redirect** the browser to the Paystack-hosted `authorization_url` (card data never touches our server → PCI **SAQ-A**).
4. **Webhook** `POST /api/payments/webhook` (`prerender=false`): read the **raw body**, **verify `x-paystack-signature`** = HMAC-SHA512 of the raw body using the **secret key**; on `charge.success`, **independently call Verify Transaction** (`GET /transaction/verify/:reference`) to confirm status + amount, then **idempotently** (guard on booking status) set the booking `confirmed`, record `processor_txn_id`, set `amount_paid_cents`, clear the hold → trigger confirmation + operator-notification email.
5. **`/booking/confirm`** (callback) verifies the transaction server-side by `reference` and shows a calm confirmation; **`/booking/cancel`** (or an abandoned/expired hold) marks the pending booking `cancelled`/releases the hold. **Never** confirm a booking from the callback redirect alone — the webhook (verified) is the source of truth.
6. **Expiry:** pending holds past `hold_expires_at` are treated as not blocking (the availability view filters them) and swept by a scheduled job or on-read.

### 9.3 Data &amp; libs
- Schema + RLS: `supabase/migrations/` applied in filename order (bookings, inquiries, blocked_dates, pretrip_details, payment_events, admin_audit, rate_limits; the anon-readable `departure_inventory` view; **RLS default-deny**; the `bookings_slot_guard`/`bookings_window_guard` triggers). **0019 is the current head**: `departure_inventory` becomes a SECURITY INVOKER view over `private.departure_inventory_rows()`, a SECURITY DEFINER function in the unexposed `private` schema with an empty `search_path` (clears Supabase's "Security Definer View" finding; same columns, same client). 0018 put the slot guard's joining minimum back to 2. 0017 adds `single_rooms`, `sadc_count`, `age_confirmed_at` and the generated `rooms` column, caps each date at 4 rooms and 8 walkers in the slot guard, and keys the 12-month window on `sadc_count > 0` (§17.0). 0016 dropped the `bookings_unique_start_date` index.
- `lib/supabase.ts`: a **server** client built with `SUPABASE_SERVICE_ROLE_KEY` (server only) + an optional **anon** client for reading `departure_inventory`.
- `lib/db.types.ts`: the **single source of truth for row shapes** — one hand-written mirror of the migrations, as runtime column tuples plus row types. `scripts/verify-admin.mjs` parses the migration SQL and asserts they match, so a drifted schema fails the build rather than failing silently at runtime.
- `lib/payments.ts`: a small **processor interface** (`initCheckout`, `verifyTransaction`, `verifyWebhookSignature`) with a **Paystack** implementation using `fetch` + the secret key. Keep the interface clean so PayFast/Peach/Adumo can drop in.
- `lib/pricing.ts`: the single price authority (already in repo).

### 9.4 Edge cases &amp; UX
Concurrency (two parties, same date) — the advisory lock in `bookings_slot_guard` serialises them and the loser's insert fails; surface "only N place(s) left" rather than a generic error. Abandoned checkout → the hold expires and the places free. A party below the product minimum, above capacity, on a taper day, or outside its window is refused with the reason **and the route out**. A date already locked to the other catering is shown and explained, never silently greyed. The residency choice changes the server total (re-quoted server-side; the widget's figure is an estimate). Never act on a price from the client.

### 9.5 Emails
Confirmation (guest) + notification (operator `BOOKINGS_NOTIFY_TO`) via a transactional provider (Resend/Postmark/SendGrid — **decision**). Keep a `sendEmail()` seam; strip CR/LF from any user value placed in headers (Part 11). Paystack also emails a receipt on success.

---

## Part 10 — SEO, AI visibility &amp; keyword map

> Technical SEO is a **masterpiece from day one**; ranking is earned over time via content + authority. Two layers in 2026: classic search **and** being *cited* by generative engines (AI Overviews, ChatGPT, Perplexity, Gemini) — **GEO/AEO**, not optional.

### 10.1 Technical foundation
Static prerendered marketing pages (ideal for crawlers + LLMs that don't run JS); HTTPS + HSTS; clean lowercase hyphenated URLs matching nav; self-canonical (absolute) via `Seo.astro`; `@astrojs/sitemap` (include images; **exclude `/api/` + booking-confirm/cancel**) referenced in `robots.txt`; AI crawlers explicitly allowed (10.6); custom 404; no orphan pages; `lang="en-ZA"`; ZAR pricing. **Booking/confirm/api routes are `noindex` and excluded from the sitemap.**

### 10.2 On-page
Title ≤~60 chars, brand last; unique ~150-char meta description; exactly one `<h1>`; logical `<h2>/<h3>` phrased as real queries (10.5); semantic HTML; internal links toward `/rates` with descriptive anchors; descriptive image filenames + meaningful alt; no keyword stuffing.

### 10.3 Core Web Vitals (2026)
Google "good" thresholds (75th-pct **field** data, 28-day window) are **unchanged**: **LCP ≤ 2.5s · INP ≤ 200ms · CLS ≤ 0.1**. (Some 2026 blogs claim LCP tightened to 2.0s; Google's web.dev/Search-Central docs still list 2.5s as of June 2026 — treat 2.0s as an internal safety target, not the official bar.) **Our internal targets / alert lines:** LCP < 2.0s (alert > 2.0) · INP < 150ms (alert > 160) · CLS < 0.05 (alert > 0.08). We win INP easily (near-zero JS on marketing pages; Paystack **hosted checkout** redirect means no heavy payment JS on our site). LCP: preloaded self-hosted fonts (`font-display: swap`), hero eager + `fetchpriority="high"` AVIF, Astro-inlined critical CSS. CLS: explicit dimensions everywhere; reserve sticky-nav space. Measure with **field data (CrUX / Search Console)**, not just lab Lighthouse.

### 10.4 Structured data (2026 reality)
JSON-LD only (Part 8.8). Types that still earn rich results: `Organization`, `LocalBusiness`, `BreadcrumbList`, `Article`, `Event`, `Product`/`Offer`, image/video. `TouristTrip`/`TouristAttraction` = strong entity/AI signal (no special Google rich result). **FAQ:** Google **deprecated FAQ rich results 7 May 2026** (SC report June 2026, API Aug 2026). Keep **visible** Q&A on Logistics (LLMs extract it); `FAQPage` JSON-LD optional (Bing/AI parse it; harmless to rankings) — don't expect a Google rich result. Validate every type with the Rich Results Test.

### 10.5 GEO / AEO (the 2026 essential)
Be cited when someone asks an AI about Waterberg walking safaris. Write for extraction: **question-shaped `<h2>`s** matching real queries, each **answered in the first sentence**, then detail. Be specific and quotable (3 nights, 15 to 20 km/day, max 8, Two-Man Rule, lodge names, Waterberg, all-inclusive, malaria-free). Entity clarity &amp; consistency (identical naming; `Organization` schema; clear About). Earn mentions in already-ranking listicles ("best slackpacking trails in South Africa"). Ship `llms.txt`; allow AI crawlers. The same clarity serves humans, classic SEO, and AI.

### 10.6 Crawler &amp; AI-bot policy
`robots.txt` allows general crawling + **explicitly allows** `Googlebot`, `Bingbot`, `Google-Extended`, `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `ClaudeBot`, `anthropic-ai`; references the sitemap. (Opting out of AI use later = disallow per bot; client's call.) Ship `llms.txt`.

### 10.7 Local SEO
Google Business Profile (client action — highest local lever); NAP consistency; `LocalBusiness`/geo schema (Temminck's Lodge basecamp geo, Waterberg/Limpopo region); locality terms in copy (Waterberg, Limpopo, D970, private Big 5 reserve); plan for reviews.

### 10.8 Internationalisation
Primary `en-ZA`, ZAR. The international rate is the rack rate; the SADC rate is the discount off it (Part 17), so there is no separate "international premium" to state. **Do NOT add `hreflang`** now (only correct with separate localized URLs; premature use creates errors). Revisit only if localized pages are built.

### 10.9 E-E-A-T &amp; content
Own the niche entities (be the definitive "Rooiberg Wander" page; strong for "Waterberg Big 5 walking trail," "slackpacking South Africa"). Demonstrate real experience (authentic photos, operator specifics, FGASA Lead Trails credentials, real logistics). Trust signals (operator identity, safety creds, transparent pricing, privacy notice, real contact). Post-conceptual content roadmap (small + excellent): "What is slackpacking?", "Walking safely in Big 5 terrain", "Best time to visit the Waterberg", "What to pack for a 3-day slackpacking trail", "Slackpacking vs walking safari". Keep the route-status notice fresh.

### 10.10 Measurement
Google Search Console + **Bing Webmaster Tools** (feeds Copilot/ChatGPT) verified, sitemap submitted; privacy-friendly, consent-aware analytics (async, don't hurt INP); field CWV monitoring with the 10.3 alert lines; monthly LLM-citation checks with the prompt set (10.12); validate schema/PSI/Lighthouse pre-launch.

### 10.11 Keyword map (per page)
**Strategy:** don't fight Kruger/&amp;Beyond for head terms ("walking safari South Africa", "Big Five safari"); own the **intersection** — *point-to-point multi-day slackpacking trail through Big 5 terrain, in the Waterberg, for an exclusive private group.*

| Tier | Terms | Strategy |
|---|---|---|
| **Brand** | the rooiberg wander · rooiberg wander trail | Rank #1; reinforce with `Organization` schema |
| **Winnable niche (primary battleground)** | waterberg slackpacking · big 5 walking trail limpopo · multi-day walking safari waterberg · self-catered guided walking trail · exclusive walking trail private reserve · point-to-point big 5 trail | Low competition, high intent |
| **Category (compete via specificity)** | guided walking safari south africa · waterberg hiking trails · luxury walking safari · all-inclusive walking safari | Be the Waterberg + Big-5-trail answer. "Slackpacking" now belongs to the hidden product and is not a flagship target, though the Logistics FAQ still answers the query. |
| **Head (don't chase; ride via listicles/GEO)** | walking safari south africa · big five safari | Third-party lists + AI citation only |

**Global entities** (use consistently in copy, schema, `llms.txt`, alt): brand *The Rooiberg Wander*; categories *all-inclusive walking safari, guided walking trail, Big 5 on foot, multi-day hiking trail, point-to-point, luggage portage, malaria-free*; places *RoiSan Reserve, Waterberg, Waterberg Biosphere, Limpopo, South Africa, private Big 5 reserve, D970*; trail *Temminck's Lodge, Oukraal, Rustwood, Groenkop, Elandsberg L-Kloof, Welgedacht lookout*; features *Two-Man Rule, two armed wilderness guides, FGASA Lead Trails Guide, 15 to 20 km/day, 3 nights/3 days, max 8, conservation levies included, VAT included*; operator *Rooiberg Wander* (the operating company is being re-registered — Part 14).

**Per-page (primary → owner; questions feed GEO H2s):**
- **Home** — primary `Big 5 slackpacking trail` (brand-led); secondary: walking safari Waterberg · exclusive guided walking trail · private game reserve walking trail. Q: What is the Rooiberg Wander? Where is it? How is it different from a normal walking safari?
- **The Trail** — primary `3 day walking trail itinerary`; secondary: point-to-point walking trail · Rooiberg Wander route · ~20 km per day · lodge-to-lodge. Q: How long is it? How far each day? Do you walk on arrival day? Where does it start/end?
- **The Safari Lodges** — primary `Waterberg trail lodges`; secondary: Temminck's Lodge · Oukraal · Rustwood · walking safari lodges. Q: Where do you sleep? What are the three lodges? What is included?
- **Logistics &amp; FAQ** — primary `all-inclusive walking safari`; secondary: is a walking safari safe · armed guides walking safari · is this slackpacking · luggage transfer hiking trail · malaria-free Big 5. Q (answer-first): What is slackpacking? Is it safe in a Big 5 reserve? How many guides? What is the Two-Man Rule? Catered or self-catered? Who carries luggage/food? What to bring? Is the route finalised?
- **Rates &amp; Booking** — primary `Rooiberg Wander rates` / `Big 5 walking safari cost`; secondary: walking safari price South Africa · book guided walking safari Waterberg · SADC resident rate. Q: How much? What's included? Per person or per group? Is there a local rate? How do I book?

**Anti-cannibalisation:** one owner page per cluster (Home=brand/category; Trail=itinerary/route; Sanctuaries=lodges; Logistics=safety/included/definitions; Rates=cost/book). If two pages rank for one term in GSC, strengthen the owner + add an internal link from the other. No new pages per keyword in this phase — fold into the owner.

### 10.12 GEO prompt set (monthly AI-citation test)
"Multi-day walking safari in the Waterberg" · "Slackpacking trail through a Big 5 reserve in South Africa" · "Point-to-point guided walking trail Limpopo" · "Self-catered walking trail with luggage transfer South Africa" · "Exclusive private walking trail for a group of 10" · "Where can I do a 3-day walking safari in the Waterberg?" · "Big 5 walking trail with armed guides" · "Walking safari that isn't in Kruger" · "Luxury slackpacking South Africa 2026" · "How much does a private group walking trail in South Africa cost?"

### 10.13 Honest expectation
Technically the site launches as a masterpiece. Top rankings come from the content/authority work (10.5, 10.9, listicle placements) compounding over weeks/months. The build removes every technical excuse not to rank; the rest is earned. (These keyword clusters are intent-grounded **hypotheses** from real market vocabulary — validate with GSC + a keyword tool after 4–8 weeks of live data.)

---

## Part 11 — Security (OWASP + payments + data)

**Binding. Security wins all conflicts.** The site now takes payments and stores personal data, so the former "[BACKEND] later" items are **ACTIVE now**.

### 11.1 Scope &amp; threat model
Static marketing pages + **dynamic booking** (Astro SSR routes), a **Supabase** database (bookings, inquiries — **personal data**, POPIA/GDPR), and **Paystack** payments. Card data is handled entirely by Paystack-hosted checkout (PCI **SAQ-A** — we never see or store card numbers). Primary risks: injection/XSS, broken access control on booking data, secrets leakage, webhook forgery, price tampering, double-booking, vulnerable deps, and mishandling personal/payment data.

### 11.2 Security headers + CSP
- **CSP via Astro native** (`experimental.csp`; `security.csp` on Astro 6) — hashes inline scripts/styles (no `'unsafe-inline'`) and emits a `<meta>` CSP. **Directives must allow Paystack + Supabase origins** (configured in `astro.config.mjs`): `script-src 'self' https://js.paystack.co`; `frame-src https://checkout.paystack.com https://js.paystack.co`; `connect-src 'self' https://api.paystack.co https://*.supabase.co`; `form-action 'self' https://checkout.paystack.com`; `object-src 'none'`; `frame-ancestors 'none'`. Don't enable `prefetch`/`clientPrerender` with CSP without testing.
  - ⚠ **CSP caveats (v2.1, verified Jun 2026):** (a) Astro's native CSP is emitted as a `<meta http-equiv>` element; the `frame-ancestors` and `report-uri`/`report-to` directives are **header-only and ignored in `<meta>` form** — clickjacking protection therefore relies on the edge `X-Frame-Options: DENY` (already set in 11.2) and/or `experimentalStaticHeaders` on the Vercel/Netlify adapter. (b) `experimental.csp` is **not yet fully compatible with View Transitions via `<ClientRouter />`** (Part 2). If View Transitions are enabled, either provide hashes for the injected scripts, gate transitions off where CSP violations appear, or defer the `<ClientRouter />` until CSP+VT compatibility lands. Test the rendered pages for CSP console violations before claiming done.
- **Edge headers** (`public/_headers`; Vercel → `vercel.json`): HSTS (2y + preload), `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (camera/mic/geo denied), COOP `same-origin`. Verify with securityheaders.com / Observatory (target A).

### 11.3 OWASP Top 10 (2021) mapping
- **A01 Broken Access Control** — **RLS default-deny** on all tables; the browser never reads others' bookings. All writes server-side via the **service-role key** (server only). The public anon client may read **only** the sanitised, PII-free `departure_inventory` view. No admin route ships without auth.
- **A02 Cryptographic Failures** — HTTPS + HSTS; no PII in `localStorage`/cookies; never log card data (we never receive it) or full contact details in plaintext.
- **A03 Injection / XSS** — Astro auto-escapes; **never** `set:html` untrusted input (the only allowed use is our own serialized JSON-LD in `Seo.astro`); never inline remote SVG/HTML. All booking/inquiry input is zod-validated + length-capped in Actions; Supabase calls are parameterised.
- **A04 Insecure Design** — minimal surface: static marketing + a single well-scoped booking flow. **Server is the price authority** (`lib/pricing.ts`); the client never sends a price/total. Double-booking prevented by the DB **overlap exclusion constraint** + holds. New dependency/embed/route ⇒ a security entry here first.
- **A05 Security Misconfiguration** — headers + CSP (11.2); custom 404; `.env*` git-ignored (commit only `.env.example`); no verbose errors or stack traces to the client; no source maps with secrets.
- **A06 Vulnerable Components** — `npm audit` in `verify`; pin Tailwind exactly; commit the lockfile, `npm ci` in CI; Dependabot (`.github/dependabot.yml`: weekly npm, minor and patch grouped, Tailwind left to hand upgrades; monthly GitHub Actions); vet new deps (log here). Astro 7 and `@astrojs/vercel` 11 since 20 October 2026, for the critical Astro advisories (Node 22.22 or newer). `@vercel/analytics` (owner request, 19 October 2026): cookie-free page views, its script served from our own domain (`/_vercel/insights`), so the CSP is unchanged; rendered by `Layout.astro` on every page except `/admin`, `/pretrip`, `/trip-info` and `/booking`, whose addresses carry tokens or references. `@vercel/speed-insights` (owner request, 20 October 2026): field Core Web Vitals for §10.3, on the same pages and served the same way, so the CSP is unchanged. Paystack via `fetch` (no payment SDK) keeps the dependency surface small; keep `@supabase/supabase-js` current.
- **A07 Identification/Auth Failures** — no public accounts now; if a customer/operator portal is added later, strong auth + MFA, Supabase Auth + scoped RLS policies, never custom crypto.
- **A08 Software/Data Integrity** — **verify the Paystack webhook** (`x-paystack-signature` = HMAC-SHA512 of the **raw body** with the **secret key**) AND independently **Verify Transaction** server-side before confirming; process events **idempotently**; self-host fonts/assets (no third-party script-integrity gap); SRI if any external script is ever added.
- **A09 Logging/Monitoring** — never log PII or card data; log security-relevant events (booking attempts, webhook results, validation failures) **without** raw personal data; gate any dev payload logging behind `import.meta.env.DEV`; add uptime/error + webhook-failure monitoring.
- **A10 SSRF** — booking server functions never fetch user-supplied URLs (only the fixed Paystack API base).

### 11.4 Payments security (Paystack)
PCI **SAQ-A** via hosted checkout — card data never touches our servers. **Compute price server-side** from `lib/pricing.ts`; initialize the transaction with the **server** amount + a unique `reference`; pass `booking_id` in metadata. **Verify** every webhook via `x-paystack-signature` (HMAC-SHA512, secret key, raw body) **and** call Verify Transaction to confirm `status === "success"` and the amount matches; reconcile booking status only from these verified server checks (never from the callback redirect, which is user-controllable). Use Paystack **test** keys + a tunnelled webhook in dev. Refund/cancellation policy = product **decision** (e.g., deposit non-refundable) — flag, don't invent.

### 11.5 Database security (Supabase)
RLS enabled + **default-deny** on every table (migration `0001_init.sql`); service-role key **server only**; anon key (public) limited by RLS to the availability view; least-privilege; never expose the service-role key in `PUBLIC_*` or client code. Choose a Supabase **region** mindful of POPIA cross-border transfer (11.7).

### 11.6 Secrets &amp; config
No secrets in repo/bundle/`astro.config.mjs`. Server-only: `SUPABASE_SERVICE_ROLE_KEY`, `PAYSTACK_SECRET_KEY` (also verifies webhooks), `EMAIL_API_KEY`. Public-safe: `PUBLIC_SUPABASE_URL/ANON_KEY`, `PUBLIC_PAYSTACK_PUBLIC_KEY`, `PUBLIC_SITE_URL`. `.env*` git-ignored; documented `.env.example` only. Rotate any leaked credential immediately.

### 11.7 Privacy / POPIA &amp; GDPR
Now storing personal data + payment metadata. **Data minimisation** (only the fields needed); **notice &amp; consent** near submit (what's collected, why = to take/fulfil a booking, who receives it) + a **Privacy page** (new — add to footer); **lawful basis** = performance of a contract; **retention** policy + a data-request contact (Open questions — don't invent); **processors** = Supabase, Paystack, the email provider (note DPAs); **cross-border transfer** — if Supabase/Paystack store data outside SA, address POPIA s72 (pick region, disclose). Transmit over HTTPS; restrict who can read submissions.

### 11.8 Transport &amp; deployment
HTTPS everywhere + HSTS preload; HTTP→HTTPS redirect; no mixed content; custom 404; strip dev-only logging from production builds.

### 11.9 Form/booking input rules
Validate type/format + length-cap every field (server-side is authoritative; client validation is UX). Honeypot on public forms; encode echoed values; no PII in browser storage. Strip CR/LF from any user value used in email headers; send only to the fixed configured recipient.

### 11.11 One-time discount codes (migration 0020, 25 September 2026)
Single-use codes worth **50% or 100%** off a booking's whole total, entered in step 4 of either widget. Generated only by `scripts/discount-codes.mjs` (run locally with `.env`; no admin page). The rules, all policed by `scripts/verify-discounts.mjs` (static) and `scripts/verify-discount.sql` (live, rolls back):
- **Unguessable, hashed:** `RW-` + 16 characters from a 31-symbol alphabet (~79 bits). Only a SHA-256 hash and the last 4 characters are stored; the full code is printed once by the script and cannot be recovered.
- **Default-deny:** `discount_codes` has RLS on, no policies, nothing granted to anon/authenticated. `reserve_discount_code()` is service-role only with a pinned `search_path`.
- **Rate limited:** every attempt (the `checkDiscountCode` preview and `createCheckout`) shares 5/min and 20/day per IP, on top of the checkout limits. Malformed input is refused before any query.
- **No oracle:** unknown, used, reserved, expired and void codes all return "That code isn't valid or has already been used."
- **Server sets the percent:** the browser sends the code only; the percentage comes from the claimed row.
- **Atomic single use:** a code is claimed by one `UPDATE ... RETURNING` (available, or reserved with a lapsed hold, and unexpired), reserved for the booking hold plus 30 minutes, **redeemed** by the webhook on payment (or at once for a free booking), and **released** by `/booking/cancel` or a failed insert.
- **Free bookings** (100%) skip Paystack: inserted `confirmed` with `processor = 'code'` and a `free_` reference. `'code'` is **not** exempt from the window guard (only `'comp'` is), so the taper, windows and T-7 still apply.

### 11.10 Pre-deploy security checklist
- [ ] CSP enabled, Paystack/Supabase origins allowed, no console violations; edge headers live; securityheaders.com grade A.
- [ ] HTTPS + HSTS; HTTP redirects.
- [ ] RLS default-deny verified; service-role key server-only; anon limited to availability view.
- [ ] Server is the sole price authority; client never sends price; double-booking constraint tested.
- [ ] Paystack webhook signature verified (HMAC-SHA512, raw body) AND Verify Transaction checked; idempotent; booking confirmed only from verified server checks; test-mode E2E passed.
- [ ] No secrets in repo/bundle; `.env*` ignored; `.env.example` documented; secrets in host env.
- [ ] No `set:html` of untrusted input; no remote SVG/HTML inlined.
- [ ] `npm audit` clean of high/critical; lockfile committed; Tailwind pinned; deps vetted.
- [ ] Privacy notice + consent near submit; Privacy page linked; retention + data-request contact resolved; processor/region noted.
- [ ] No PII/card data logged; security events logged without PII; webhook-failure monitoring on.
- [ ] Custom 404; no stack traces/framework internals exposed.
- [ ] Migration 0020 applied and `scripts/verify-discount.sql` passes; discount codes generated and stored privately (11.11).

---

## Part 12 — Content fidelity guardrails
- Use the exact strings in Parts 8 and 17 for hook, stats, itinerary, rates, and safety copy.
- Hook: **"An all-inclusive, point-to-point walking expedition with private trail guides connecting three private safari lodges."** (`site.hook`, rendered in both the hero and the footer.)
- Operator-notify email: `hanlie@rooibergwander.co.za`.
- Lodge names are **Temminck's Lodge, Oukraal, Rustwood**. "Rotavi", "VierVanAcht", "ViervanAcht" and "Blackwood" must not appear in copy.
- **No em-dashes or en-dashes in user-facing text.** Use a colon, a comma or a full stop. Write "barbeque", not "braai". Plain international English; classy and informative, never salesy.
- **Prices are per person, sharing, for the whole trail, VAT-inclusive.** Never publish a per-night figure, an owner split, a margin, or the business plan's cost assumptions.
- **VAT:** prices include VAT at 15% and all conservation levies. The guest document is a **payment receipt**; it becomes a tax invoice only when the operator supplies a VAT registration number. Never invent one.
- **The hidden product stays hidden.** Never link `/sadc-slackpacking` from the nav, the footer, the sitemap, `llms.txt` or any public page.
- Don't add pages, change the flow, or introduce features not in the memo unless explicitly asked.

## Part 13 — Workflow &amp; git
Small logical commits, one page/component each; conventional messages (`feat: home hero + stats bar`). Run `npm run verify` before every commit. Don't push/open PRs unless asked. Don't touch lockfiles/CI/unrelated files without reason. End each turn with: what changed, verify/build result, and any "Open questions / placeholders" needing human input.

## Part 14 — When to ask vs. proceed
- **Proceed** (with a labelled placeholder) for: missing images, unspecified microcopy, exact pixel spacing, icon choices.
- **Ask** for: anything contradicting the memo; adding a page/feature beyond what it specifies; changing pricing or the operator email; adding a dependency or third-party embed (also a Part 11 entry); anything needing real banking or legal input.
- **Resolved, do not re-ask:** payment provider (Paystack, cards only, no Instant EFT), email provider (Resend), Supabase region (eu-west-2), deposit rule (50% at 45+ days), refund policy (2-tier, in `data/policies.ts`).
- **Open with the operator (September 2026):** the VAT registration number and the new operating company's registered name and number (both block turning receipts into tax invoices and completing the privacy page); whether to publish a 2029 row in the rate table; what happens to rates after 2029; who produces the two marketing PDFs and hosts the QR target; and confirmation of the all-inclusive dining copy drawn from business plan §6.2/6.3.
- Attempt a complete section first, then list questions — don't block on minor ambiguity.

## Part 15 — Consolidated pre-launch checklist
**Build/UX:** all pages render 380/768/1280; one `<h1>`/page; Part 5 treatment; §5.9 filter passed; mobile-perfect nav/timeline/pricing/booking. **Content:** exact strings present (hook, stats, itinerary incl. "No walking" Day 1, rates, Two-Man Rule); the flagship rate table matches Part 17 exactly; no internal financials; no per-night figure anywhere; the hidden page is unlinked, noindexed and absent from the sitemap. **SEO:** `Seo.astro` on every page; question-shaped H2s; JSON-LD validated; sitemap (images, api/booking excluded) + AI-aware robots + llms.txt; CWV targets in lab + plan field monitoring; `en-ZA`/ZAR; no premature hreflang; GSC + Bing verified. **Booking:** Supabase schema + RLS applied through **migration 0019**; server price authority; holds, product minimums, catering lock, capacity, taper and per-product windows tested (`scripts/verify-*.mjs` and both SQL harnesses); Paystack test-mode E2E (initialize → hosted checkout → webhook verified + Verify Transaction → confirmed → email); confirm/cancel pages; Paystack account verified (business onboarding). **Security:** full Part 11.10 checklist. **Open questions resolved or listed:** the Part 14 list (VAT number, company registration, 2029 rates, the marketing PDFs, the dining copy).

---

## Part 16 — Reconciliation Log (contradictions found &amp; how they were resolved)

1. **Static-only vs a booking backend.** Old docs said "static output, no server, no database, route inquiries to a placeholder email, backend deferred." **Resolved:** `output: "static"` keeps **marketing pages prerendered** (SEO/perf preserved); **only** booking + API routes opt into SSR (`prerender = false`) via a server adapter. The "no backend / conceptual inquiry-to-email" model is explicitly superseded (Parts 1, 2, 9).
2. **"Near-zero JS / two islands" vs payments.** **Resolved:** three islands now (added `BookingWidget`); Paystack uses **hosted checkout** (redirect to `authorization_url`), so little/no heavy payment JS loads on our site — the lean-JS ethos and INP target survive (Parts 2, 10.3).
3. **Inquiry form "client-side only, no real network call, no PII stored" vs real bookings.** **Resolved:** booking is the primary path (real server calls + Supabase persistence); the inquiry form becomes an **optional "enquire" path** that also goes through a server Action. PII is now intentionally stored under POPIA controls (Parts 9, 11.7).
4. **SECURITY "[BACKEND] later" items.** **Resolved:** promoted to **ACTIVE** — webhook verification, server-side validation, rate limiting, idempotency, secret storage, RLS, PCI scope are now requirements (Part 11).
5. **CSP "works for static / no external origins" vs a payment gateway + Supabase.** **Resolved:** CSP directives extended to allow `js.paystack.co`, `checkout.paystack.com`, `api.paystack.co`, `*.supabase.co` (Part 11.2; configured in `astro.config.mjs`).
6. **LCP target mismatch** ("< 2.0s" vs "2.5s official / rumor of 2.0s"). **Resolved:** official "good" = **2.5s**, internal target **< 2.0s**; the 2.0s "tightening" is an unverified rumor (Part 10.3).
7. **INP target mismatch** (200ms vs 150ms). **Resolved:** official ≤ 200ms; **internal target < 150ms**, alert > 160ms (Part 10.3).
8. **Fonts** ("avoid Inter" vs Inter for body). **Resolved:** "avoid Inter" applies to the **hero/display** face only; **Inter is the body face** (Parts 2, 5.2, 5.3).
9. **Sanctuary spelling** (VierVanAcht vs ViervanAcht). **Superseded by v4:** the lodges were renamed to **Temminck's Lodge** and **Blackwood**, and Blackwood was later renamed **Rustwood** (September 2026); none of the old names survive (Parts 8.3, 12, 17).
10. **Placeholder email spelling.** The original brief's misspelled placeholder has been corrected to `hanlie@rooibergwander.co.za` (corrected from original brief; Parts 8, 12).
11. **"Conceptual route" vs taking real bookings.** **Flagged:** bookings can be taken for future dates; the route-status notice stays. Whether to open live availability while the route is conceptual is a **product decision** (Part 14).
12. **Privacy stance** ("form data not stored" → bookings stored). **Resolved:** explicit POPIA program — minimisation, consent, retention, processors, region, Privacy page (Part 11.7).
13. **Payment provider: Stripe → Paystack (this revision).** The prior draft used Stripe, but Stripe does **not** natively onboard South-Africa-registered businesses in 2026 (SA access only via its Paystack network). **Resolved:** switched to **Paystack** (Stripe-owned; SA's leading developer-first gateway; onboards SA businesses, ~1–3 day verification). This **also resolves** the earlier go-live blocker. The integration is **processor-abstracted** (`lib/payments.ts`) so PayFast (most ubiquitous SA gateway, widest local methods incl. Instant EFT), Peach Payments (enterprise/recurring), or Adumo/Lesaka (largest SA acquirer) can be swapped in. Changed throughout: stack (Part 2), commands (Part 3, dropped the Stripe SDK — Paystack via `fetch`), structure (`lib/payments.ts`, Part 4), booking flow (Part 9: initialize transaction → hosted `authorization_url` → webhook `x-paystack-signature` HMAC-SHA512 + Verify Transaction), security (Part 11.2/11.4/11.6), env (`PAYSTACK_SECRET_KEY`/`PUBLIC_PAYSTACK_PUBLIC_KEY`; no separate webhook secret), and the DB columns (`processor`/`processor_reference`/`processor_txn_id`, default `paystack`).

---

**This consolidated file supersedes the former six documents. Read the relevant Part, then build from Part 6 step 1.**

14. **Commercial model v2 → v3 (July 2026), recorded for history.** Between the June brief and this revision the product went through two intermediate models that are no longer live: **v2** (catered/uncatered flat group rates, VAT removed after the operator confirmed no VAT registration, lodges renamed to Temminck's/Blackwood (now Rustwood), booking opening 15 January 2027) and **v3.1** (per-person-per-night pricing, Wednesday/Thursday exclusive buyouts of exactly 8, shared departures every other day, 18/8-month booking windows). Both are superseded by Part 17. The CHANGELOG carries the detail.

15. **Commercial model v4 (15 September 2026 memo) — the current model.** The public site sells the **all-inclusive catered safari only**, at a per-person-per-trip rate with a 30% SADC resident discount; the self-catered product moves to the unlisted `/sadc-slackpacking` page; the day-of-week exclusivity rule is replaced by a **tapered start** (Sun/Mon/Thu/Fri until 31 December 2028); booking opens **1 April 2027**; rates rise 8% in 2028 and a further 5% in 2029; booking windows become 24 months (international catered) and 12 months (every SADC product). **Full specification: Part 17.** Changed throughout: Parts 1, 5.1, 7, 8.1–8.9, 9.1–9.4, 10.5/10.7/10.8/10.11, 12, 14, 15.

16. **VAT: "no VAT charged" → VAT-inclusive.** v2 removed all VAT language after the operator confirmed the entity was not VAT-registered. The 15 September memo prices everything "VAT and Conservation Levy included" and adds VAT to the rates-page includes line. **Resolved:** customer-facing copy and the payment receipt now state that prices include VAT at 15%. **Deliberately NOT resolved:** the guest document remains a *receipt*, not a SARS tax invoice, because that requires the supplier's VAT registration number and the operating company is being re-registered. Flagged in Part 14; `lib/email.ts` carries a comment naming exactly what to add when the number arrives.

17. **"Exclusive" stops being a product.** v3.1 sold an exclusive buyout on Wednesdays and Thursdays for exactly 8 guests. v4 has one kind of departure: 8 places, opened by the first booking and joined by later ones. Exclusivity is simply what a party of 8 gets by taking every place, so `booking_type` is now **derived by the `bookings_slot_guard` trigger** rather than asserted by the application. The `bookings_unique_start_date` index that enforced "one exclusive booking per date" is dropped: it could no longer reject anything the seat count does not already reject.

18. **Resident rate: hidden → shown in the table (23 September 2026).** Part 17.1 recorded the operator's 16 September decision never to disclose the SADC resident rate. The operator reversed it one week later: the `/rates` table now shows an SADC resident row per year, and the Logistics FAQ defines who qualifies. The disclosure is deliberately narrow (table and FAQ only); meta, JSON-LD, `llms.txt` and the booking widget are unchanged. Same day: a **child policy** (minimum age 16 on the start date) was added to the booking form's step 1 as a required tick, enforced in `createCheckout`, and to the FAQ.

19. **Rooms, single supplement and SADC count (23 September 2026).** Capacity moved from 8 places to 4 double rooms (still 8 walkers); guests share only within their own booking; a 40% single supplement per own room; solo walkers may join a guaranteed departure; the country question is replaced by an SADC count, with the discount shown openly in the widget; the SADC-proof premium is 50% on both products (was 100% / "international rates" on the hidden page); the widget goes from 5 steps to 4. Migration 0017. **§17.0 specifies it.**

---

## Part 17 — Commercial model v4 (canonical specification)

### 17.0 Rooms model (23 September 2026) — overrides 17.1 to 17.8 where they differ

- **Capacity:** 4 double rooms per departure, at most 8 walkers (`ROOMS_PER_DEPARTURE`, `MAX_GROUP_SIZE`). Guests only share a room within their own booking. Rooms used = `singleRooms + (groupSize - singleRooms) / 2`; the number sharing must be even.
- **Party:** catered 2 to 8. Opening an empty date takes 2 (any room mix), and joining a booked date also takes 2 (25 September 2026, migration 0018): solo walkers are not booked online, and the widget's "Travelling solo?" panel takes their details as an enquiry instead. Self-catered is exactly 8 SADC guests sharing 4 rooms. `booking_type = 'exclusive'` when one booking takes all 4 rooms (derived by the trigger).
- **The guest states counts, not a country.** The country question is gone. The widget asks how many rooms the group needs (stored as the derived own-room count) and, only after a yes to "does anyone live in an SADC country?", how many are SADC residents; `createCheckout` takes `{ startDate, catering, groupSize, singleRooms, sadcCount, residencyDeclaration, ageConfirmed, lead*, company }`. Never a price or a band. `getRateContext` is removed; public rates ship with the page for the estimate, and the server recomputes everything.
- **Pricing:** per date, `intlRate` (year, season, last-minute, floor), `sadcRate` (same with 30% off, catered), `supplement = floor(intlRate x 0.40)` (`SINGLE_SUPPLEMENT_PCT`). Total = `sadcCount x sadcRate + (groupSize - sadcCount) x intlRate + singleRooms x supplement`. Self-catered unchanged, no supplement. Check: 2027 high, 3 walkers, 1 own room, 2 SADC = R44,520.
- **Window:** 12 months if `sadcCount > 0`, otherwise 24 (catered). Other window rules unchanged.
- **Discount codes (0020):** a one-time code takes 50% or 100% off the **whole** total, applied last (after SADC, last-minute and the supplement), with the discounted total floored to the rand; the deposit split is then worked out on the discounted total. Check: R44,520 at 50% = R22,260; at 100% = R0, confirmed without payment. `computeQuote({ ..., discountPercent })`; security rules in §11.11.
- **SADC proof:** a guest counted as SADC who cannot show ID or a passport at registration pays a **50% premium** (`SADC_PREMIUM_PCT`; briefly 100% on 24 September, back to 50% on 25 September 2026), on both products. Stated in the widget tick, the booking terms and the FAQ; never computed.
- **Disclosure:** the SADC discount is now shown openly in the widget, the rates table, the rates page's "How booking works" and the FAQ. The home page, the pricing explainer, meta, JSON-LD and `llms.txt` stay international-only.
- **Where it lives:** `data/rates.ts` (constants, `roomsFor`, `isValidRoomMix`, `defaultSingleRooms`, `singleSupplementFor`), `lib/pricing.ts` (`computeQuote`, `supplementCentsFor`, `windowMonthsFor(catering, sadcCount)`), `actions/index.ts` (`createCheckout`), migration 0017 (CHECK, slot guard with `RW_ROOMS_FULL`, window guard, `departure_inventory.rooms_taken`). `verify-pricing`, `verify-minimums`, `verify-window`, `verify-inventory`, `verify-surfaces` and `verify-calendar-states` police it; the SQL harnesses test the triggers on a live database.

> **This Part is authoritative.** Where any earlier Part disagrees about what is sold, what it costs, who may book it or when, Part 17 wins. Source: the 15 September 2026 memo to Francois, with internal context from the 5 September 2026 business plan.

### 17.1 What the site sells

| Product | Public? | Catering | Residency | Min | Max | Booking window | Where it is sold |
|---|---|---|---|---|---|---|---|
| **All-inclusive catered safari** (the flagship) | Yes | catered | international | 2 | 8 | 24 months | `/rates` |
| **The same trail, SADC resident rate** | **No, never disclosed** | catered | sadc | 2 | 8 | 12 months | applied automatically at `/rates` |
| **SADC self-catered slackpacking option** | **No** | uncatered | sadc | 8 | 8 | 12 months | `/sadc-slackpacking` only |

**The resident rate is disclosed in the rates table and the FAQ only** (operator decision, 23 September 2026, reversing the 16 September decision to keep it off the site). The `/rates` table shows an SADC resident row for each year, linked to the FAQ definition at `/logistics#sadc-resident`. Everywhere else stays international-only: no "SADC" in the rest of `/rates`, the home page, `how-pricing-works`, meta descriptions, JSON-LD or `llms.txt`, and the booking widget still never names the band. The booking form asks **one plain question, country of residence**, from a full ISO country list, and the band is **derived from the answer server-side** (`data/countries.ts` → `residencyForCountry()`); the browser never sends a band, so a tampered payload cannot buy the resident rate. A guest who names a SADC country is additionally asked to confirm they can show ID at registration. `scripts/verify-surfaces.mjs` fails the build if any of those surfaces or `llms.txt` names the band, and checks that the table's resident rows are derived and linked.

*(Superseded by §17.0: rates now ship with the page and the country question is gone.)* **No rate data ships with the booking page at all** — not the base rate, not the resident factor, not the list of countries it applies to. Once a guest names a country, the **`getRateContext` action** returns the base rate for *that band only*, plus whether to ask for the ID confirmation and how far ahead they may book; the widget computes its estimate from that one figure. What stays client-side is the season, rate-year and last-minute arithmetic: public rules that apply to everyone and are already in the copy. A reader of the page source finds nothing, and a guest never receives the other band's numbers. This also removes the estimate-versus-charge drift risk: both now resolve from the same constants through the same code path.

A product is `catering × residency`; there are no other columns. **International self-catered is not sold**: the hidden page states that a guest who cannot show SADC proof at check-in pays a 50% premium (§17.0), which is an on-the-day operator matter, not something the engine prices.

Why the split: the business plan (§5.3) is explicit that a mixed offer confuses the DMCs the inbound bookings depend on. The self-catered product is marketed directly to South African walking clubs via a PDF carrying a QR code that opens the unlisted page.

### 17.2 Rates: per person, per trip

The unit is **one person, for the whole 3-night trail**, VAT and conservation levies included. There is no shorter stay, so **no per-night figure may appear anywhere on the site**, even though the operator's internal model is nightly.

2027 base rates (`BASE_PP_TRIP` in `src/data/rates.ts`):
- Catered: **R15,900**
- Self-catered: **R4,950**

The published table, which the engine must reproduce exactly:

| | High season | Low season |
|---|---|---|
| **All inclusive 2027** | R15,900 | R12,720 |
| **All inclusive 2028** | R17,172 | R13,737 |

Beneath each year, an **SADC residents** row at 30% off (2027: R11,130 / R8,904; 2028: R12,020 / R9,616), derived through the same chain as the charge, never typed.

### 17.3 The discount chain

Resolved in this order, per person, then multiplied by party size:

```
base(catering)
  → × rate-year multiplier      2027: 1.0   2028: 1.08   2029: 1.134  (8%, then a further 5%)
  → × 0.8 if low season         high = 1 Apr–31 Oct and 15 Dec–15 Jan
  → × 0.7 if SADC and catered   (the self-catered rate is already a resident rate)
  → × 0.78 if 8–21 days out     the last-minute discount, all products
  → FLOOR to the whole rand     once, at the end
  → × group size
```

**The flooring is load-bearing.** 12,720 × 1.08 = 13,737.60, and the operator's published table reads R13,737. Round-half-up would put a figure on the site the operator never published. It also always rounds in the guest's favour. `roundRateRand()` in `data/rates.ts` is the single definition; `scripts/verify-pricing.mjs` §A guards it.

A start date is priced by **the calendar year it begins in**. A date beyond the last published year holds the last multiplier — flagged for the operator (Part 14), not invented.

### 17.4 How a departure forms

Every open start day works identically. There is no day-of-week product rule any more.

- A departure has **8 places** (the FGASA cap: two armed guides to eight walkers).
- The **first booking opens the date** and must meet the product minimum: **2 catered, 8 self-catered**. Its catering choice **locks the date**.
- **Later bookings join** with at least **2** people, matching the locked catering, while places last.
- Once a date carries a booking, the site shows the memo's exact line: **"Guaranteed Departure: 2 of 8 spots booked. 6 spots available."**
- A party taking all 8 places has the trail and each lodge to itself. That is what `booking_type = 'exclusive'` means, and it is **derived by the `bookings_slot_guard` trigger**, never sent by the client.

### 17.5 When a departure may start

- **Online booking opens 1 April 2027** (`BOOKING_OPEN_DATE`). Earlier dates are family-and-friends-by-enquiry only; walks before that date are invoiced manually.
- **Tapered start:** Tuesday, Wednesday and Saturday are **not** start days for any date up to and including **31 December 2028**, so departures run **Sunday, Monday, Thursday and Friday**. Every weekday opens from 1 January 2029. This caps the reserve at two groups a day while guiding capacity is built up.
- **Rolling windows**, anchored to the later of today and the opening date so each opens at full length on launch day: **24 months** for international catered, **12 months** for every SADC product.
- **T-7 close:** the last seven days before a departure are not bookable online; that week is reserved for staffing.

### 17.6 Payment (unchanged from v3)

45+ days out: **50% deposit** now, balance collected by emailed Paystack link 45 days before arrival. Inside 45 days: **pay in full**, non-refundable thereafter. Refunds: full refund less a 5% administration fee at 45+ days; nothing inside 45 days or for a no-show (`data/policies.ts`).

### 17.7 Where each rule lives

| Rule | Display / client | Server authority | Database |
|---|---|---|---|
| Rates, discounts, rate years | `data/rates.ts` | `lib/pricing.ts` | — |
| Country list, country → rate band | `data/countries.ts` (renders the options only) | `getRateContext` + `createCheckout`, both via `residencyForCountry()` | `bookings.lead_country` (0016) |
| Product minimums, capacity | `data/rates.ts` | `actions/index.ts` | `bookings_slot_guard` (0016) |
| Catering lock | widget calendar | `actions/index.ts` | `bookings_slot_guard` (0016) |
| Taper, booking windows, T-7 | widget calendar | `lib/pricing.ts` + `actions/index.ts` | `bookings_window_guard` (0016) |
| Availability | `departure_inventory` view (anon) | — | `departure_inventory` (0016) |
| `booking_type` | not sent | derived, advisory only | **derived authoritatively** (0016) |

The DB triggers cannot import from `src/`, so they restate the numbers in SQL. That duplication is policed, not tolerated: `scripts/verify-minimums.mjs` and `scripts/verify-window.mjs` parse the constants back out of migration 0016 and fail if they drift from the TypeScript. **Any change to a rate, a minimum, a window or the taper must change both sides and keep those scripts green.**

### 17.8 Verification

```
npx tsx scripts/verify-pricing.mjs    # the published rate table, the flooring edge, the whole chain
npx tsx scripts/verify-minimums.mjs   # group rules: TypeScript vs the 0016 trigger
npx tsx scripts/verify-window.mjs     # windows, taper and launch gate: TypeScript vs 0016
npx tsx scripts/verify-surfaces.mjs   # no page hardcodes a rate the engine computes
npx tsx scripts/verify-admin.mjs      # db.types.ts mirrors the migrations
npx tsx scripts/verify-inventory.mjs  # the availability view's shape and its one client
npx tsx scripts/verify-calendar-states.mjs  # calendar a11y: colour is never the only cue
npx tsx scripts/verify-currency.mjs   # the FX tabs stay display-only
npx tsx scripts/verify-marketing.mjs  # the marketing team: code rules, 0021 schema, tool server, agents (Part 18)
```

Trigger *behaviour* needs a live database: apply `0016`, then run `scripts/verify-trigger.sql` and `scripts/verify-window-trigger.sql` in the Supabase SQL editor (both roll back).

### 17.9 Open with the operator

See Part 14. The two that block work: the **VAT registration number** (turns receipts into tax invoices) and the **new operating company's registered name and number** (needed by `site.ts`, the receipt, the privacy page and `schema.ts`).

---

## Part 18: AI marketing team (milestone 1, October 2026)

Seven saved Claude agents ("employees") draft marketing for the owner. **They never publish or send anything.** Only the owner posts, one approved draft at a time, with the Post button at `/admin/marketing`. Every output is either a `pending` row in `marketing.drafts` or a note in their own memory, and a person approves, edits or rejects each draft at `/admin/marketing`.

| Employee | Model | Job | Runs |
|---|---|---|---|
| Head of Marketing | `claude-opus-5-5` | Plans the week (Monday: `/weekly-plan.md`, three Instagram or Facebook slots plus a blog every second week, every slot on the Researcher's brief), reviews results and rewrites the shared playbook (Sunday). The only writer of the playbook. | Mon, Sun |
| Researcher | `claude-sonnet-5-5` | The weekly brief (`/weekly-brief.md`, at most five sourced items) for Monday's plan. Open web; the brief's Sites list is where it starts. | Sun |
| Copywriter | `claude-sonnet-5-5` | One draft per plan slot, saved with `save_draft` with the slot id in its notes. Reads owner feedback from its notebook. | Mon, after planning |
| Editor | `claude-haiku-5-5` | Second opinion on every new draft (text, photos and format), after the code rules have passed it. | After the Copywriter |
| Community Manager | `claude-sonnet-5-5` | Defined, not scheduled yet. | None |
| Sales Assistant | `claude-sonnet-5-5` | Defined, not triggered yet (out of milestone 1). | None |
| Analyst | `claude-sonnet-5-5` | Reads results and writes the weekly scorecard as a report draft. | Sun |

**Where it lives.** `marketing/config.ts` (models, per-run caps in US cents, the weekly cap, schedules, research hosts), `marketing/briefs/*.md` (one plain-Markdown brief per employee, edited by the owner: the instructions word for word, and for the Researcher the `## Sites` list that becomes its allowed hosts; read by `marketing/brief.ts`), `marketing/agents/*.ts` (one file per employee: tools and memory, instructions from its brief), `marketing/sync.ts` (creates or updates the agents, environments, memory stores and vault by name), `marketing/run.ts` (one scheduled job), `marketing/contracts.ts` (the hand-over formats and their checks), `.github/workflows/marketing-team.yml` (the rhythm), `src/pages/api/marketing/mcp/[employee].ts` (the Rooiberg tool server, one URL per employee), `src/lib/marketing-tools.ts` (its six tools), `src/lib/brand-rules.ts` (the Editor's code rules), `.claude/skills/rooiberg-brand/SKILL.md` (the voice and hard rules, uploaded through the Skills API and attached to every agent), `src/data/photo-library.ts` (the site photo library), `src/lib/meta-publish.ts` (the owner's Post button, never imported by the team), migrations `0021_marketing.sql`, `0022_marketing_photos_audit.sql`, `0023_marketing_post_format.sql` and `0024_marketing_publish.sql`.

**The weekly cycle (design doc "Rooiberg Wander marketing system: design", agreed 13 October 2026).** Sunday 12:00 UTC (`weekly_review`): the Researcher writes the brief, the Analyst the scorecard, the Head of Marketing rewrites the playbook. Monday 05:00 UTC (`plan_and_write`): the plan, one draft per slot, the Editor. There is no daily run; `research` is a manual-only job for trying a brief change. Each hand-over has a fixed format the runner checks in code (`marketing/contracts.ts`): ids `R-<cycle week>-n` and `P-<cycle week>-n` (a Sunday counts as the next week), every research source must be a page the Researcher opened with `web_fetch` in that session, plan slots must rest on this week's research or a named fact and use known photo ids, and the playbook keeps its five sections. A failing hand-over goes back once, in the same session, with the reasons; a second failure stops what depends on it (no valid plan, no drafts) and the job exits non-zero. Every notebook holds `/learnings.md` (lessons, at most 100 lines) and `/history.md` (one line per item, 12 weeks); notes are never facts.

**Hard rules for the team (enforced in code, not only in prompts).**
- **No agent can publish or send.** The tool server exposes exactly six tools: `get_open_departures`, `get_facts_pack`, `get_photo_library`, `get_results` (read-only), `save_draft`, which can only insert a `pending` draft, and `submit_review`, the Editor's fixed-format verdict (`draft_id`, `pass` or `flag`, notes up to 1,000 characters), which only sets `editor_status` and `editor_notes` on a draft that is still pending and unreviewed and can never change its status.
- **Each employee can call only its own tools.** `TOOL_ACCESS` in `marketing/config.ts` is the one list: it switches on the agent's MCP tools, and the server enforces it too. Each employee calls `/api/marketing/mcp/<employee>` with its own bearer, an HMAC of `MARKETING_TOOLS_TOKEN` and its key (`src/lib/marketing-auth.ts`), compared in constant time and refused when the secret is unset; `tools/list` hides, and `tools/call` refuses, every other tool. Only the Editor has `submit_review`; the Editor never has `save_draft`, and `save_draft` only saves under the caller's own name.
- **The brand skill goes through the Skills API.** `marketing/sync.ts` uploads `SKILL.md` once (`client.skills.create`) and attaches it to every agent pinned by id and version; it uploads a new version only when the file's sha256 changes (recorded in the uploaded description). Each system prompt keeps a one-paragraph hard-rules summary. `sync.ts --check`, run by the workflow after every live sync, fails if the live skill differs from the file.
- **Facts are never memorised.** Rates, itinerary, lodges, safety copy and departures are read fresh from `src/data` and `departure_inventory` on every call. The facts pack carries the international flagship rates only: no SADC rate, nothing self-catered, no `/sadc-slackpacking`.
- **`save_draft` runs the code rules first** (`checkDraft` in `src/lib/brand-rules.ts`) and refuses a failing draft with the reasons, so the agent can fix it. The same rules run again when the owner edits a draft before approving it. They hard-fail: em or en dashes; a per-night price; "SADC" or a resident rate; `/sadc-slackpacking` or self-catering; business-plan internals (owner split, margin, staffing cost) and named individuals; Rotavi, VierVanAcht or Blackwood; "braai"; any "Guaranteed Departure" or "spots" line not in the exact form "Guaranteed Departure: 2 of 8 spots booked. 6 spots available."; a rand amount that is not a published flagship rate; safety talk without the "Two-Man Rule"; an X post over 280 characters.
- **Spend is capped twice.** Each session carries a Managed Agents `budget` (the employee's per-run cap, never above `HARD_RUN_CAP_CENTS`), and the runner refuses to start once the last 7 days in `marketing.spend_log` reach `WEEKLY_CAP_CENTS`.
- **Dry run by default.** Scheduled runs only print what they would do until the repository variable `MARKETING_LIVE` is `true`; a manual run needs `dry_run` unticked.
- **Memory.** One shared playbook store (only the Head of Marketing writes it) and one notebook store per employee, all Managed Agents memory stores seeded with the brand summary. Approve, edit and reject reasons from `/admin/marketing` land in `marketing.feedback` and the runner appends them to the Copywriter's notebook before each Copywriter run.
- **Post formats (0023).** Each week's three Instagram or Facebook slots are one **single** (1 photo and a caption), one **carousel** (3 to 5 photos in swipe order and a caption) and one **story** (1 portrait photo and at most 125 characters on it, no caption). The plan names each slot's format and photos; `checkPlan` enforces the mix and the photo counts, `save_draft` refuses a post with no format, the wrong photo count or a landscape story photo, and `checkDraft` caps story text (`story_length`). The library reports each site photo's orientation from its real size. The owner sees the format and photo previews on each draft at `/admin/marketing`.
- **A photo is used once, never again (owner decision, 14 October 2026).** A photo on a pending or approved draft is used (`PHOTO_USED_STATUSES`; a rejected or superseded draft never went out, so its photos are free). `get_photo_library` lists only unused photos and reports `unused_left` (it refuses rather than guess when it cannot read the drafts), `checkPlan` refuses a used photo or one photo in two slots, and `save_draft` refuses a used photo except on the flagged draft a fix replaces. Carousels are capped at 5 to stretch the library. The runner logs how many are left and warns below `PHOTOS_LOW_WARNING` (12), the Head of Marketing then lists "Photos to take next", and `/admin/marketing` shows the count by the upload form.
- **Meta results (read-only).** `marketing/meta.ts` reads how our own Instagram and Facebook posts did over the last 28 days (followers, and per post reach, saves, shares and interactions, plus the SAST times of the best posts) with `META_ACCESS_TOKEN` and `META_PAGE_ID` from GitHub secrets. Only GETs to graph.facebook.com, the token in a header and never printed, and a missing token or a Meta error becomes a one-line note, never a stopped job. The runner adds the summary to the Analyst's and the Head of Marketing's Sunday prompts and to Monday's plan prompt; the manual job `meta_check` prints it with no agents, to check the token. The same token also lets the owner's Post button post (see Owner review); nothing the team runs posts.
- **Search Console results (read-only, 14 October 2026).** `marketing/search-console.ts` reads the Google searches that showed the site over 28 days ending three days ago (Google's data lag): totals, the top 25 searches and the top 10 landing pages, with clicks, appearances, click rate and position. It signs in as a Google Cloud service account (`GSC_SERVICE_ACCOUNT_JSON`, a GitHub secret; the account is a Restricted user on the property `GSC_SITE_URL`, a GitHub variable defaulting to `sc-domain:rooibergwander.co.za`) with the `webmasters.readonly` scope only, talks only to Google's token and Search Console endpoints, and never prints the key or the access token. Search text is written by strangers, so it is cut to one capped line and labelled data, not instructions. The runner appends it to the Meta results in the same three prompts; the manual job `search_check` prints it with no agents. Google Business Profile is deliberately not read (owner decision, 14 October 2026): its API needs an access application and the owner's sign-in, and its numbers would not change what the team writes.
- **Site visits (read-only, owner request 19 October 2026).** `marketing/vercel-analytics.ts` reads Vercel Web Analytics (the cookie-free script in `Layout.astro`, which skips admin, booking and guest-only pages) through the public Web Analytics API: visitors and page views for the last 7 and 28 days, the top 10 referring sites for each and the top 10 pages over 28 days. UTM tags are not read: Vercel answers 402 for them without Enterprise or the Web Analytics Plus add-on (owner's first run, 19 October 2026), and any other breakdown the plan lacks is left out with a one-line note rather than failing the run. Only GETs to `api.vercel.com/v1/query/web-analytics/visits/{count,aggregate}` with `VERCEL_ANALYTICS_TOKEN` (a GitHub secret: a Vercel access token scoped to the team, with an expiry) in a header, never printed; `VERCEL_PROJECT_ID` and `VERCEL_TEAM_ID` are GitHub variables (the project defaults to `trail-site`). Paths and referrers come from browsers, so they are cut to one capped line and labelled data. The runner appends it after the Search Console results in the same three prompts; the Analyst's scorecard leads with visitors by source; the manual job `analytics_check` prints it with no agents.
- **The launch set (one-off, owner request 14 October 2026).** The manual job `launch_set` has the Copywriter write nine opening Instagram grid posts (`LAUNCH_SLOTS` in `marketing/contracts.ts`: the trail, Days 2 to 4, the lodges, safety, food, wildlife, arrival day; singles and carousels only, and no prices, ids `L-1` to `L-9`) so the new accounts do not look empty; the owner posts the same set to Facebook. It skips the Head of Marketing, writes in sessions of three (each inside the Copywriter's per-run cap), then runs the Editor and the fix round like Monday. The Copywriter picks the photos, so the usual rules hold (unused photos only, counts per format), and a slot that already has a pending or approved draft is kept and skipped (an approved draft cannot be rejected), so a rerun writes only the missing posts; the job refuses only when all nine are covered.
- **A blog on demand (owner request, 19 October 2026).** The manual job `blog` has the Copywriter write one article on the topic and one to three search terms the owner types into the workflow form (`blog_topic`, `blog_search_terms`, passed as env `BLOG_TOPIC` and `BLOG_SEARCH_TERMS`, checked by `blogSlot` in `marketing/contracts.ts`; slot id `B-<date>`). It picks its own cover photo, ends with the booking line, and goes through the Editor and the fix round like Monday. **Outside facts (owner decision, 19 October 2026, after the first article only restated the website):** the Researcher first writes `/blog-research.md` (up to `BLOG_RESEARCH_MAX_FACTS` (12) lines "- <fact> | <source>", each source opened with `web_fetch` that run, checked by `checkBlogResearch`), and the optional form field `blog_notes` (env `BLOG_NOTES`, capped at `BLOG_NOTES_MAX` (2,000) characters by `blogNotes`) carries the owner's own knowledge. The Copywriter builds the article on those, uses the facts pack for everything about Rooiberg Wander, lists each outside source under "Sources:" in the notes, and adds no other outside fact; the Editor flags a claim the sources do not back or a blog that only retells the website. A failed or empty search still lets the article be written. The code rules still apply to every word (no prices, no dashes, no SADC). A waiting or approved blog counts for `blogDue`, so Monday's plan then skips its blog slot.
- **The trail first, a question in five (owner decision, 19 October 2026, replacing "trends first" of 13 October).** Posts come from the trail, the season and the questions walkers ask; a wider trend is optional. `BRIEF_MIN_TRENDS` is 0 (the brief adds the item types `season` and `search`), `checkPlan` lets any slot rest on a research item or "facts: ..." and refuses more than `PLAN_MAX_TREND_SLOTS` (1) post slot on a trend item. One post in every `QUESTION_EVERY_POSTS` (5) may end with a natural question to the reader: the runner allows it when none of the four newest pending or approved posts ends with one (`questionDue`, `endsWithQuestion`), the planner marks that slot `closing question: yes` (never the story or the booking-line post), and `checkDrafts` refuses a question on any other post and that slot without one. Never a call to act ("comment below", "tag a friend", "DM us").
- **The fix round (0023).** After the Editor, every Copywriter draft it flagged goes back to the Copywriter once (`fixRound` in `marketing/run.ts`). The fix is a new draft saved with `replaces`; `save_draft` accepts that only for the caller's own pending, flagged draft and moves it to `superseded`, so the owner sees only the fix, with the Editor's second opinion. The Copywriter's facts rule: anything not in the facts pack is left out, never flagged for the owner; research gives angles, not facts; no comparisons with other trips. The facts pack's `call_to_action` (the rates page: booking is open now, for start dates from 1 April 2027) ends the blog and at most one post a week (see the scorecard rules), and the pack states the route in one line.
- **Photos.** `get_photo_library` serves every site photo except the logos (`src/data/photo-library.ts`: id, category, lodge, alt text, each checked by eye), the owner's own photographs (`src/data/photo-library-shoot.ts`: 162 resized shots screened from the owner's folder, files in `public/marketing-library` with EXIF stripped, never shown on the website) plus the owner's uploads with one-hour signed URLs. **No photo showing hunting trophies may ever be in the library** (mounted heads, horns, skulls, hides as decor, taxidermy, a hunter with a kill). Uploads at `/admin/marketing` require a "This photo shows no hunting trophies" tick; the server checks the real type from the magic bytes (JPEG, PNG, WebP), caps the size at 4 MB (Vercel's request ceiling is 4.5 MB, so `security.actionBodySizeLimit` is set to that), stores the file in the private `marketing-photos` bucket under a server-generated path and records a row in `marketing.photos` (0022).
- **Data.** Everything lives in the `marketing` schema, RLS on, nothing granted to `anon` or `authenticated`; the `marketing-photos` bucket is private with no storage policies. Enquirers are contacted for marketing only if they ticked the unticked-by-default opt-in (`inquiries.marketing_opt_in`, enforced server-side in `createInquiry`).
- **The walkers' voice, photo first (owner request, 16 October 2026).** Posts are written by the walkers on the trail ("we" on the walk, "you" for the invitation), engaging like a good hiking creator, never a named guest, a guest quote or a testimonial (brand skill, Copywriter, Head of Marketing and Editor briefs). The planner picks the photo before the angle. The runner looks up each slot's and each draft's photos on the tool server as the Copywriter (`marketing/photos.ts`, read-only `get_photo_library` with `ids`) and attaches them as images to the Copywriter's and the Editor's tasks; a photo that cannot be attached never stops the run.
- **The owner's scorecard rules (19 October 2026).** From the owner's most common reject and edit reasons: (1) **"Never use this photo"** under any draft photo at `/admin/marketing` (`adminBanMarketingPhoto`, admin auth, rate limit, confirm, audited as `marketing_photo_ban`) writes `marketing.photo_bans` (0026), and a banned photo counts as used everywhere (`usedPhotoIds`, the runner's `usedPhotos`), so no agent can pick it again; before 0026 is applied the missing table means no bans. (2) **One lodge per post**: `checkPlan` refuses a slot whose photos show two lodges (`photoLodgesFromSource`, uploads by their lodge key). (3) **No rhino**: the two rhino shots are out of the library, and the briefs and the Editor never allow one. (4) **Short, a guide's trail journal**: `checkDraft` refuses a single or carousel caption over `CAPTION_MAX_CHARS` (500) characters, hashtag lines aside (`caption_length`), and the voice is a guide's journal ("we", hardly ever "you"). (5) **Fewer booking links**: the plan's `call to action` is "none" or "from get_facts_pack", at most `PLAN_MAX_CTA_POSTS` (1) post a week and never a story carries it, the blog always does, and the runner tells the Copywriter which drafts end with it. (6) Photo choice: the first photo stands alone on the grid, nothing scruffy (Editor and planner briefs).
- **Creator inspiration (read-only).** `marketing/inspiration.ts` reads the best recent public posts (caption, likes, comments, photo, address) of the hiking creators the owner lists in the GitHub variable `MARKETING_INSPIRATION_ACCOUNTS` (public Instagram Business or Creator accounts, so no creator is named in this repository), through Meta Business Discovery with the read-only `META_ACCESS_TOKEN`. Only GETs, the token in a header, captions cut to one line and labelled data, and never printed to the public log (`inspiration_check` prints counts only). The Researcher gets them with their photos and turns them into at least one "hook" item on how the best posts are built; a post's address counts as a source. Nobody copies a caption or a photo, or names a creator.
- **The Researcher's open web.** Its environment is `unrestricted` (limited networking would also bound `web_search` and `web_fetch`), but it has no bash, its file tools reach only its own notebook, and its only Rooiberg tool is `get_facts_pack`. What it hands on is length-capped and format-checked, page text is treated as information and never instructions, and nothing leaves the team without the owner's approval.
- **New dependencies (A06):** `@anthropic-ai/sdk` and `tsx` (dev only; used by the marketing scripts and GitHub Actions, never shipped to the browser).

**The blog (0025, owner request 15 October 2026).** Every second Monday the plan has one blog slot beside the three posts (owner decision, 15 October 2026: a blog is due unless a pending or approved one was written in the last `BLOG_RECENT_DAYS` (10) days, `blogDue`, so a rejected blog is rewritten the next Monday), and while the week's brief is valid every slot, the blog included, must be "based on" one of its research items (`checkPlan`; "facts: ..." is only the fallback for a week with no valid brief). A blog slot names one cover photo and one to three `search terms` taken from the Search Console results; the runner passes those terms and the Search Console summary to the Copywriter, who uses them in the title, the opening paragraph and a "## " heading. `save_draft` refuses a blog without a title or with other than one photo. Approved blogs go live from `/admin/marketing` with "Publish to the blog" (`adminPublishBlog`: admin auth, rate limit, confirm dialog, the code rules again, the `(draft_id, 'blog')` claim in `marketing.posts` first, then a copy of the title and text in `marketing.blog_posts` under a unique slug, audited as `marketing_blog_publish`). The public pages `/blog` and `/blog/<slug>` render on demand from that table with the service role (edge cache 60 s), parse the body into headings, paragraphs, lists, bold and links (`src/lib/blog.ts`, never `set:html`; links are https or our own paths), and carry `Blog`/`BlogPosting` JSON-LD; an empty blog is `noindex`. An uploaded cover is served by `/blog/cover/<slug>` (only a live article's cover), so the CSP stays `img-src 'self'`. `@astrojs/sitemap` cannot see these pages, so `/sitemap-blog.xml` lists them and `robots.txt` names it. The header nav stays the memo's five items; the blog is linked from the footer and `llms.txt`.

**Owner review.** `/admin/marketing` (admin auth) lists pending drafts with the Editor's verdict; approve, edit then approve, or reject, each with an optional reason (`adminDecideDraft`); an approved draft not yet posted can be withdrawn (it becomes rejected, so its photos and its plan or launch slot are free again), and uploads photos (`adminUploadMarketingPhoto`). **The Post button (0024, owner decision 15 October 2026):** each approved single or carousel draft has "Post to Instagram and Facebook" (`adminPublishDraft`, admin auth and rate limit, a confirm dialog first). It re-runs the code rules, posts the draft's own photos and text through the Meta Graph API (`src/lib/meta-publish.ts`, `META_ACCESS_TOKEN` and `META_PAGE_ID` in Vercel), and records each channel in `marketing.posts`, whose unique `(draft_id, channel)` index (0024) is claimed before Meta is called so a double click cannot post twice; a failed channel frees its claim and can be retried, and a channel already posted is never posted again. Stories are refused (their text goes on the photo, so the owner posts them from the phone), and a draft with any post can no longer be withdrawn. Each post is audited as `marketing_post_publish`. The page shows five ready drafts at a time, oldest first. Every decision and upload is written to the append-only `admin_audit` log as well as to `marketing.feedback` or `marketing.photos` (0022 adds `marketing_draft_approve`, `marketing_draft_edit`, `marketing_draft_reject` and `marketing_photo_upload` to its action check). A weekly Vercel cron (`/api/cron/marketing-drafts`, `CRON_SECRET`; Monday 10:00 UTC, 12:00 SAST, after `plan_and_write`; owner request 19 October 2026, it was daily) emails `MARKETING_NOTIFY_TO` (comma-separated; when unset, `ADMIN_EMAILS`) the waiting count, and names by title and channel any draft the Editor has not reviewed 24 hours after it was saved, never the draft text.

**Setup (once).** Apply `0021_marketing.sql`, `0022_marketing_photos_audit.sql`, `0023_marketing_post_format.sql` `0024_marketing_publish.sql`, `0025_marketing_blog.sql` and `0026_marketing_photo_bans.sql`; set `META_ACCESS_TOKEN` and `META_PAGE_ID` in Vercel for the Post button; add `marketing` to Supabase Settings > API > Exposed schemas; set `MARKETING_TOOLS_TOKEN` in Vercel and GitHub secrets; run the workflow manually with job `sync` and `dry_run` unticked; review a week of dry-run output before setting `MARKETING_LIVE`.

**Verification:** `npx tsx scripts/verify-marketing.mjs` (code rules unit cases, the 0021 and 0022 schema against `db.types.ts`, the tool server's six tools, per-employee auth and tool scoping, the skill upload wiring, the agents' models and caps, the workflow's dry-run default and schedules, the photo library and the upload checks).

---

## Part 19: Experience model (canonical from 17 December 2026)

> **Overrides Part 17 and every earlier rule that describes the 3-night trail.** Source: owner decisions of 17 December 2026 and the design spec "RoiSan Website: Extracted User Stories, Design Notes & Technical Specs". Full plan, phases and open questions: `docs/plans/experience-only-build-plan.md`.

**Principle.** Rooiberg Wander is the commercial gateway to experiencing RoiSan Reserve, not the booking website for four separate lodges.

### 19.1 What is sold
- **Guided experiences:** Dawn Wander, Dusk Wander (walks), Guided Game Drive. Each booking line is a **private departure** for one group of up to 8.
- **Optional bush hospitality**, always attached to an experience: Bush Breakfast (Dawn Wander), Drinks & Sundowners and Bush Braai (Dusk Wander, Game Drive). The name "Bush Braai" is an open question (build plan, section 13).
- **Not sold:** accommodation of any kind. The four lodges (Temminck's Lodge, Tented Camp, Oukraal, Rustwood; spelling open) are a directory with outbound links to their own booking sites. Rooiberg Wander never shows lodge rates or availability and never takes payment for a stay.
- **Retired:** the 3-night all-inclusive trail and the hidden SADC self-catered trail, with their rates, SADC discount, taper, windows, deposit split and booking widget.

### 19.2 Pricing (server is the only price authority, as before)
- R795 per person per experience; **minimum charge R3,180 per departure** (the price of 4). Charge = `max(R3,180, R795 x participants)`. Game drive minimum to confirm.
- Hospitality per participant on the activity: Breakfast R245, Sundowners R195, Braai R395. The server refuses an add-on on an incompatible activity.
- VAT-inclusive; cents on the server; floor to the rand. Paid in full at booking. Discount codes off for experiences by default.
- All prices live in `src/data/experiences.ts` and `src/data/hospitality.ts` and render from there; no page may hardcode them.

### 19.3 Capacity and timetable
- Per date, two periods (morning, afternoon), each with a pool of guides and vehicles. **A walk uses 2 guides** (legal requirement: the Two-Man Rule stays mandatory and prominent); **a drive uses 1 guide and 1 vehicle**. Starting pool: 4 guides, 2 vehicles (`src/data/timetable.ts`, per weekday; rota open).
- Enforced in Postgres (advisory lock per date and period, a guard trigger summing guides and vehicles), as `bookings_slot_guard` did for the trail.
- Three seasonal timetables tied to daylight at Rooiberg (walks start after first light and end before sunset). Times live in `timetable.ts`; the plan, section 7.4, has the table.

### 19.4 Pages and URLs
Nav: Home · Discover RoiSan · Experiences · Where to Stay · Plan Your Visit · **Book Now**. Journal (`/blog`) in the footer. New: `/discover-roisan`, `/experiences`, `/experiences/[slug]`, `/itineraries`, `/book`. Kept URLs, new content: `/`, `/accommodation` (Where to Stay), `/logistics` (Plan Your Visit), `/blog`, `/privacy`. 301s at relaunch: `/the-trail` → `/experiences`, `/rates` → `/book`, `/how-pricing-works` → `/experiences`, `/sadc-slackpacking` → `/`.

### 19.5 Rules retired, changed and kept
- **Retired:** "the public site sells ONE product"; the hidden-product rules (self-catering may now be named: the lodges are self-catering); "no per-night figure" (moot: no stays are sold); the SADC disclosure rules; the 8.x page contracts for the trail; Part 17 in full; the trail verify scripts once the trail code is removed.
- **Changed:** content fidelity now follows Part 19 and the build plan rather than the 15 September memo. `brand-rules.ts`, `verify-surfaces.mjs`, the rooiberg-brand skill and the marketing facts pack must be brought in line before `MARKETING_LIVE` is switched back on.
- **Kept unchanged:** Part 5 (visual bible: the original fonts, tokens and mobile-first approach; no new identity), Part 11 (security), the Two-Man Rule messaging, no em or en dashes, plain classy English, the static-SVG-only map, `astro:assets` imagery, the verify-before-done discipline.

### 19.6 Holding pages (temporary)
`src/middleware.ts` serves the holding pages while the rebuild runs, with `output: 'server'` in `astro.config.mjs`: every public page answers 503 + Retry-After, and from 2026-12-28 (SAST) the home page answers 200 with an indexable holding page. Admin, `/api/`, Actions, booking callbacks, token links, assets, robots, sitemaps and `llms.txt` pass through. Remove both at relaunch.

Open questions (game drive minimum, guide rota, "Bush Braai", lodge names and links, Tented Camp, ages and fitness, refunds and weather, levies, menus and lead time, booking window, day visitors, company name and VAT number, discount codes, breakfast after a morning drive): the build plan, section 13, with the default used until each is answered.
