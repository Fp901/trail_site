// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import { readdirSync } from 'node:fs';

// Build target:
//   - default (Vercel / local): SSR adapter, full booking backend.
//   - BUILD_TARGET=static (GitHub Pages): static-only export; the booking backend is excluded
//     by the Pages workflow (GitHub Pages cannot run servers). See README "Deploying".
const isStatic = process.env.BUILD_TARGET === 'static';

// sharp ships both glibc and musl Linux binaries, npm installs both, and the function bundler
// copies both (~17 MB of the ~36 MB function). Vercel functions run on glibc (Amazon Linux), so
// the musl copies are dead weight stored with every deployment. Excluded file by file because the
// adapter's excludeFiles matches exact paths only.
/** @param {string} dir */
const listFiles = (dir) => {
  try {
    return readdirSync(dir, { recursive: true, withFileTypes: true })
      .filter((d) => d.isFile())
      .map((d) => `${d.parentPath}/${d.name}`);
  } catch {
    return [];
  }
};
const muslSharp = ['sharp-linuxmusl-x64', 'sharp-libvips-linuxmusl-x64'].flatMap((pkg) =>
  listFiles(`./node_modules/@img/${pkg}`),
);

// On the custom domain (www.rooibergwander.co.za) the site is served from the root, so base is
// undefined. For a GitHub Pages *project* subpath (e.g. /trail_site, before the domain is wired)
// the workflow passes PAGES_BASE/SITE_URL from configure-pages, which read the configured domain.
const base = process.env.PAGES_BASE || undefined;
// Non-www is the production canonical (per the Vercel domain setup) — keeps the sitemap consistent
// with the canonical/og:url tags emitted by Seo.astro. SITE_URL (e.g. GitHub Pages) still overrides.
const site = process.env.SITE_URL || 'https://rooibergwander.co.za';

// https://astro.build/config
export default defineConfig({
  site,
  base,

  // 301: the old /sanctuaries route is now /accommodation (content carried forward). Permanent so
  // search engines transfer ranking to the new URL.
  redirects: {
    '/sanctuaries': { status: 301, destination: '/accommodation' },
    // Experience model (Part 19.4): the retired trail pages, so their links and rankings carry over.
    '/the-trail': { status: 301, destination: '/experiences' },
    '/rates': { status: 301, destination: '/book' },
    '/how-pricing-works': { status: 301, destination: '/experiences' },
    '/sadc-slackpacking': { status: 301, destination: '/' },
  },

  // Content-Security-Policy (Part 11.2). Astro auto-hashes the inline <script>/<style> it emits and
  // writes a <meta http-equiv> CSP.
  //
  // style-src no longer lists 'unsafe-inline', and this is a FIX rather than a tightening: Astro
  // always appends its own 'sha256-…' style hashes, and per CSP2+ the presence of any hash or nonce
  // makes browsers IGNORE 'unsafe-inline' entirely. So the previous
  //   style-src 'self' 'unsafe-inline' 'sha256-…' 'sha256-…'
  // did not permit inline styles at all — every style="" attribute on the site was blocked in
  // production while working fine in dev (which emits no CSP). That silently killed the --accent
  // custom property on day cards, sanctuary cards and the route-map legend. All six inline style
  // attributes are now driven by [data-accent] / utility classes instead, so nothing needs
  // 'unsafe-inline' and listing it only made the policy look more permissive than it was.
  // (Runtime CSSOM writes like el.style.overflow in MobileMenu are unaffected — CSP governs style
  // ATTRIBUTES and <style> elements, not CSSOM property assignment.)
  //
  // NB: <meta> CSP cannot set frame-ancestors — clickjacking is covered by X-Frame-Options: DENY
  // (vercel.json). Paystack is a full-page REDIRECT (not an iframe/inline script), so it needs no
  // script-src/frame-src entry; connect-src allows Supabase (availability read) + 'self' (Actions).
  security: {
    // Actions read at most this many bytes of request body (Astro's default is 1 MB). Raised to
    // Vercel's own 4.5 MB serverless request ceiling so an operator can upload a marketing photo
    // (capped at 4 MB in lib/marketing-photos.ts and by the bucket). Every public action still
    // validates and length-caps its fields with zod, so this only moves the outer bound.
    actionBodySizeLimit: 4.5 * 1024 * 1024,
    csp: {
      directives: [
        "default-src 'self'",
        "base-uri 'self'",
        "object-src 'none'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self' https://*.supabase.co",
        "form-action 'self'",
      ],
      styleDirective: {
        resources: ["'self'"],
      },
    },
  },

  // Marketing pages stay prerendered (static); booking + API routes opt into SSR via
  // `export const prerender = false`. SSR needs a server adapter (Part 2).
  // Adapter = Vercel (swap to @astrojs/netlify in one line if preferred). Omitted for static.
  // maxDuration: the owner's Post button waits on Meta while a carousel is processed (up to ~30s).
  // TEMPORARY (coming-soon holding page, December 2026): every page renders on demand so
  // src/middleware.ts can answer 503 in front of it. Remove `output: 'server'` with the middleware
  // at relaunch.
  ...(isStatic
    ? {}
    : { output: 'server', adapter: vercel({ maxDuration: 60, excludeFiles: muslSharp }) }),

  // Inline the site stylesheet into each page instead of a separate render-blocking request
  // (PageSpeed: "Render-blocking requests", ~300ms on the 25 KB Section.css). The native CSP hashes
  // inlined styles like any other, so no 'unsafe-inline' is needed.
  build: {
    inlineStylesheets: 'always',
  },

  integrations: [
    sitemap({
      // Exclude transactional API + booking routes (Part 10.1), and the redirect stubs of the
      // retired trail pages (Part 19.4), which must never be listed as pages.
      filter: (page) =>
        !page.includes('/api/') &&
        !page.includes('/booking/') &&
        !page.includes('/pretrip') &&
        !page.includes('/trip-info') &&
        !/\/(the-trail|rates|how-pricing-works|sadc-slackpacking|sanctuaries)\/?$/.test(page) &&
        !page.includes('/admin'),
      // List each page exactly as its canonical tag names it (Seo.astro: no trailing slash,
      // except the home page). Both forms load, and a sitemap that lists the slash form while
      // the page declares the other makes Search Console report every entry as "Alternate page
      // with proper canonical" and index none of them from the sitemap.
      serialize(item) {
        const u = new URL(item.url);
        if (u.pathname !== '/' && u.pathname.endsWith('/')) u.pathname = u.pathname.slice(0, -1);
        item.url = u.href;
        return item;
      },
    }),
  ],

  // Tailwind v4 via the Vite plugin ONLY (Part 2 / Part 3).
  // Do NOT add @astrojs/tailwind or a tailwind.config.* — that is the deprecated v3 path.
  vite: {
    plugins: [tailwindcss()],
    // True only in the GitHub Pages demo build: no Vercel scripts, no Journal link, noindex.
    define: { 'import.meta.env.STATIC_DEMO': JSON.stringify(isStatic) },
  },
});
