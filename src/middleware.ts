// TEMPORARY: "coming soon" holding page while the site is rebuilt (December 2026).
// Remove this file, and `output: 'server'` in astro.config.mjs, at relaunch.
//
// Every public page answers 503 Service Unavailable with Retry-After: Google's documented signal
// for a short outage. It keeps the indexed pages and their rankings and retries later, as long as
// the outage stays short (about two weeks at most). Never a 200 holding page (soft 404s), never
// noindex, never a robots.txt Disallow.
//
// Everything that serves existing guests or runs the business passes straight through: admin,
// the Paystack webhook and crons, Astro Actions, the booking callback, the pretrip and trip-info
// links already emailed to guests, the marketing tool server, assets, robots.txt and sitemaps.
//
// The page is a fixed string: no user input is ever echoed into it.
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

const { contact, social } = site;
const telHref = 'tel:' + contact.phone.replace(/\s+/g, '');

const PAGE = `<!doctype html>
<html lang="en-ZA">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Rooiberg Wander | New website coming soon</title>
<meta name="description" content="Rooiberg Wander: guided walking in a private Big Five reserve in the Waterberg, Limpopo. Our new website is on its way. Contact us by WhatsApp, email or phone.">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<style>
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
</style>
</head>
<body>
<main>
  <img src="/images/email-logo.png" alt="Rooiberg Wander" width="700" height="361">
  <p class="eyebrow">Rooiberg, Limpopo</p>
  <h1>Our new website is on its way</h1>
  <p>Rooiberg Wander offers guided walking through a private Big Five reserve in the Waterberg. We are rebuilding our website and will be back very soon.</p>
  <p>In the meantime, we would love to hear from you.</p>
  <hr>
  <ul>
    <li><a href="${contact.whatsappUrl}">WhatsApp</a></li>
    <li><a href="mailto:${contact.email}">${contact.email}</a></li>
    <li><a href="${telHref}">${contact.phone}</a></li>
    ${social.instagram ? `<li><a href="${social.instagram}">Instagram</a></li>` : ''}
    ${social.facebook ? `<li><a href="${social.facebook}">Facebook</a></li>` : ''}
  </ul>
</main>
</body>
</html>`;

export const onRequest = defineMiddleware((context, next) => {
  // Local development keeps working normally, so the rebuild can be built and reviewed.
  // Build-time prerendering (only the static GitHub Pages demo build has any) is left alone.
  if (import.meta.env.DEV || context.isPrerendered) return next();

  const path = context.url.pathname;
  if (PASS_THROUGH.some((prefix) => path.startsWith(prefix))) return next();

  return new Response(context.request.method === 'HEAD' ? null : PAGE, {
    status: 503,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Retry-After': '86400',
      'Cache-Control': 'no-store',
      'Content-Security-Policy':
        "default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
    },
  });
});
