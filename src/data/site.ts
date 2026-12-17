// Global site strings — Part 8 (verbatim where specified) + a few derived defaults.
// Single source for SEO, Nav and Footer. Page-specific copy lives in its own data file.

export const site = {
  name: 'Rooiberg Wander',
  // Display form used as the logo's alt text (nav + footer render the full logo lockup, no
  // text wordmark). `name` stays the formal/SEO form used in titles, schema, emails and body copy.
  brandName: 'Rooiberg Wander',
  // The prior registered entity (Franili Investments) is being wound down; a new company will
  // be formed to operate the trail and its name is not yet known. Using the trading name here
  // until the new entity is registered — OPERATOR: update with the formal company name + reg
  // number once available (site.ts, and re-check email.ts / privacy.astro for the same).
  operator: 'Rooiberg Wander',
  operatorTradingAs: 'Rooiberg Wander',
  // The operator is not VAT-registered — no VAT number, no VAT charged or shown anywhere.
  location: 'Rooiberg, Limpopo, South Africa',
  region: 'Waterberg, Limpopo',
  terrainHa: 15000,
  // Sitewide tagline (footer + hero + llms.txt). Experience model (Part 19): Rooiberg Wander is
  // the guide to RoiSan Reserve, not an accommodation seller.
  // Non-breaking space in "Big\u00A0Five": the hero caps this line at 40ch.
  hook: 'Guided bush walks and game drives in RoiSan, a private Big\u00A0Five reserve in the Waterberg.',

  // The home hero's promise (owner-approved audit, 17 December 2026): what you do, where, the
  // safety and privacy that set it apart, and how far it is. Malaria-free lives in the stats band.
  heroPromise:
    'Private guided bush walks at dawn and dusk in a malaria-free Waterberg reserve, led by two armed trail guides. 2.5 hours from Johannesburg.',

  // Enquiries / bookings email.
  notifyEmail: 'hanlie@rooibergwander.co.za',

  // Contact (shown in header + footer).
  contact: {
    name: 'Hanlie',
    email: 'hanlie@rooibergwander.co.za',
    phone: '+27 82 905 8832',
    whatsapp: '27829058832',
    whatsappUrl:
      'https://wa.me/27829058832?text=Hi%20Hanlie%2C%20I%27d%20like%20to%20enquire%20about%20The%20Rooiberg%20Wander.',
    officeHours: '08h00 to 17h00',
  },

  // Google review link. Empty until the Google Business Profile is live. When set (paste the
  // "write a review" URL, e.g. https://g.page/r/XXXX/review), the homepage review band appears.
  googleReviewUrl: '',

  // The Google Business Profile (its Google Maps share link). Shown in the footer and listed in the
  // Organization schema's sameAs, so Google ties the profile and the site together.
  googleBusinessUrl: 'https://maps.app.goo.gl/UPdAGfH6o8KnfUzD6',

  // Social profiles. Empty until the pages exist. Each footer icon renders only when its URL is
  // set, so no dead links are ever shown. Paste the full profile URL to switch each one on.
  social: {
    instagram: 'https://www.instagram.com/rooibergwander/',
    facebook: 'https://www.facebook.com/rooibergwander',
  },

  locale: 'en-ZA',

  // Backend URL fallback (server-side URL construction reads PUBLIC_SITE_URL ?? site.url). Left as-is.
  url: 'https://www.rooibergwander.co.za',

  // Canonical PUBLIC domain (non-www) — the production canonical per the Vercel domain setup. Used
  // ONLY for SEO canonical + og:url + og:image (Seo.astro). Kept separate from `url` so this SEO
  // change never touches server-side URL construction.
  canonicalUrl: 'https://rooibergwander.co.za',

  // Sitewide SEO fallback description (pages pass their own per Part 8.8).
  defaultDescription:
    'Guided bush walks at dawn and dusk and guided game drives in RoiSan Reserve, 15,000 ha of private, malaria-free Big Five wilderness near Rooiberg in the Waterberg, Limpopo, 2.5 hours from OR Tambo.',

  // Social-card fallback.
  ogImage: '/images/og-default.jpg',
} as const;

// Stats bar: four items (Part 19).
// One band of four facts under the hero (the separate trust strip was merged in, 17 Dec 2026).
export const stats = [
  { value: '2', label: 'Armed guides on every walk' },
  { value: '8', label: 'Guests at most, your group only' },
  { value: '100%', label: 'Malaria-free' },
  { value: '2.5 h', label: 'From OR Tambo' },
] as const;

// Prefix a root-relative path with the configured base (Astro `base`), so internal links work
// when the site is served from a subpath (e.g. GitHub project Pages at /repo/). External links,
// mailto: and #anchors pass through unchanged. Root deploys (base "/") are a no-op.
export function withBase(path: string): string {
  if (!path.startsWith('/')) return path;
  const raw = import.meta.env.BASE_URL || '/';
  const base = raw.endsWith('/') ? raw.slice(0, -1) : raw;
  return base + path;
}

// Primary navigation (Part 19.4). "Book Now" is the separate CTA in Nav and MobileMenu.
export const nav = [
  { label: 'Home', href: '/' },
  { label: 'Discover RoiSan', href: '/discover-roisan' },
  { label: 'Experiences', href: '/experiences' },
  { label: 'Where to Stay', href: '/accommodation' },
  { label: 'Plan Your Visit', href: '/logistics' },
] as const;

// The one booking entry point.
export const bookHref = '/book';
