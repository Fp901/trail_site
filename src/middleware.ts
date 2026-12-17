// TEMPORARY: holding pages while the site is rebuilt as the experience-only site
// Preview branch preview/experience-site: a throwaway copy of main so Vercel builds a preview of the rebuild.
// (docs/plans/experience-only-build-plan.md). Remove this file, and `output: 'server'` in
// astro.config.mjs, at relaunch.
//
// Two stages, switched automatically by date so nobody has to remember it over the holidays:
//
//   1. Until LONG_STAY_FROM: every public page answers 503 Service Unavailable + Retry-After,
//      Google's signal for a short outage (pages and rankings kept for about two weeks).
//   2. From LONG_STAY_FROM: the HOME PAGE answers 200 with a real holding page (who we are, where,
//      what we offer), so the brand search keeps a live, indexable result for as long as the
//      rebuild takes. Every other public page stays 503: those URLs are rewritten or 301-redirected
//      at relaunch anyway, so nothing is gained by serving them a thin 200 (a soft 404).
//
// Never noindex, never a robots.txt Disallow. Everything that runs the business passes straight
// through: admin, the Paystack webhook and crons, Astro Actions, the booking callback, guest
// token links, the marketing tool server, assets, robots.txt, sitemaps and llms.txt.
//
// Every page is a fixed string: no user input is ever echoed into it.
import { defineMiddleware } from 'astro:middleware';
import { site } from './data/site';

const PASS_THROUGH = [
  '/admin',
  '/api/',
  '/_actions',
  '/_astro/',
  '/_image',
  '/_server-islands',
  '/_vercel/',
  '/booking/',
  '/pretrip/',
  '/trip-info/',
  '/images/',
  '/marketing-library/',
  '/favicon',
  '/robots.txt',
  '/sitemap',
  '/llms.txt',
];

const { social } = site;

// From this date (SAST) the home page switches to the long-stay 200 holding page.
const LONG_STAY_FROM = '2026-12-28';

const STYLE = `<style>
  :root { --earth:#3D2B1F; --ochre:#C19A6B; --cream:#F5F0E6; --charcoal:#2C2C2C; }
  * { box-sizing:border-box; }
  html,body { margin:0; }
  body {
    min-height:100vh; min-height:100dvh; display:flex; align-items:center; justify-content:center;
    background:var(--earth); color:var(--cream); padding:2rem 1rem;
    font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif; line-height:1.6;
  }
  main { width:100%; max-width:34rem; }
  img { display:block; width:11rem; height:auto; margin-bottom:2.5rem; }
  .eyebrow { margin:0; font-size:.75rem; letter-spacing:.2em; text-transform:uppercase; color:var(--ochre); }
  h1 {
    margin:.75rem 0 1rem; font-family:Georgia,"Times New Roman",serif; font-weight:400;
    font-size:clamp(2.1rem,7vw,3.25rem); line-height:1.08; letter-spacing:-.01em;
  }
  p { margin:0 0 1rem; color:rgba(245,240,230,.88); }
  hr { border:0; border-top:1px solid rgba(193,154,107,.45); margin:2rem 0 1.5rem; width:4rem; margin-left:0; }
  ul { list-style:none; margin:0; padding:0; display:flex; flex-wrap:wrap; gap:.5rem 1.5rem; }
  a {
    display:inline-flex; align-items:center; min-height:44px; color:var(--cream);
    text-decoration:underline; text-decoration-color:var(--ochre); text-underline-offset:.3em;
  }
  a:hover { color:var(--ochre); }
  a:focus-visible { outline:2px solid var(--ochre); outline-offset:3px; border-radius:2px; }
</style>`;

const socialLinks = `
    ${social.instagram ? `<li><a href="${social.instagram}">Instagram</a></li>` : ''}
    ${social.facebook ? `<li><a href="${social.facebook}">Facebook</a></li>` : ''}`;

function page(opts: { title: string; description: string; head?: string; body: string }): string {
  return `<!doctype html>
<html lang="en-ZA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${opts.title}</title>
<meta name="description" content="${opts.description}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">${opts.head ?? ''}
${STYLE}
</head>
<body>
<main>
  <img src="/images/email-logo.png" alt="Rooiberg Wander" width="700" height="361">
${opts.body}
  <hr>
  <ul>${socialLinks}
  </ul>
</main>
</body>
</html>`;
}

// Stage 1, and every non-home page in stage 2.
const PAGE_503 = page({
  title: 'Rooiberg Wander | New website coming soon',
  description:
    'Rooiberg Wander: guided walking in a private Big Five reserve in the Waterberg, Limpopo. Our new website is on its way. Follow along on Instagram and Facebook.',
  body: `  <p class="eyebrow">Rooiberg, Limpopo</p>
  <h1>Our new website is on its way</h1>
  <p>Rooiberg Wander offers guided walking through a private Big Five reserve in the Waterberg. We are rebuilding our website and will be back very soon.</p>
  <p>In the meantime, follow along on Instagram and Facebook.</p>`,
});

// Stage 2 home page: indexable, with the facts the brand search should keep finding. Only facts
// the current site already publishes; no prices (the new rates are not final).
const canonical = site.canonicalUrl + '/';
const HOME_200 = page({
  title: 'Rooiberg Wander | Guided walks in RoiSan Reserve, Waterberg',
  description:
    'Rooiberg Wander offers guided bush walks at dawn and dusk and guided game drives in RoiSan Reserve, a private, malaria-free Big Five reserve in the Waterberg, Limpopo.',
  head: `
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="website">
<meta property="og:url" content="${canonical}">
<meta property="og:title" content="Rooiberg Wander | Guided walks in RoiSan Reserve, Waterberg">
<meta property="og:description" content="Guided bush walks and game drives in a private, malaria-free Big Five reserve in the Waterberg, Limpopo.">
<meta property="og:image" content="${site.canonicalUrl}${site.ogImage}">`,
  body: `  <p class="eyebrow">RoiSan Reserve · Waterberg, Limpopo</p>
  <h1>Discover RoiSan. Wander deeper.</h1>
  <p>RoiSan Reserve is around ${site.terrainHa.toLocaleString('en-US')} hectares of private, malaria-free Big Five wilderness near Rooiberg in the Waterberg, about 2.5 hours from OR Tambo International Airport.</p>
  <p>Rooiberg Wander is how you experience it: guided bush walks at dawn and dusk, always led by two qualified trail guides, and guided game drives, with an optional bush breakfast or sundowners.</p>
  <p>Our new website, with online booking, is on its way. Follow along on Instagram and Facebook in the meantime.</p>`,
});

export const onRequest = defineMiddleware((context, next) => {
  // Local development keeps working normally, so the rebuild can be built and reviewed.
  // Build-time prerendering (only the static GitHub Pages demo build has any) is left alone.
  // Vercel PREVIEW deployments show the site being built, so the rebuild can be reviewed on a
  // preview link; only production serves the holding pages.
  if (import.meta.env.DEV || context.isPrerendered || process.env.VERCEL_ENV === 'preview') {
    return next();
  }

  const path = context.url.pathname;
  if (PASS_THROUGH.some((prefix) => path.startsWith(prefix))) return next();

  const isHead = context.request.method === 'HEAD';
  const baseHeaders = {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-store',
    'Content-Security-Policy':
      "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
  };

  const today = new Date().toLocaleDateString('en-CA', { timeZone: 'Africa/Johannesburg' });
  if (path === '/' && today >= LONG_STAY_FROM) {
    return new Response(isHead ? null : HOME_200, { status: 200, headers: baseHeaders });
  }

  return new Response(isHead ? null : PAGE_503, {
    status: 503,
    headers: { ...baseHeaders, 'Retry-After': '86400' },
  });
});
