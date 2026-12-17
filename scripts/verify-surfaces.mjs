// Supporting surfaces, experience model (CLAUDE.md Part 19; build plan §11): every page and
// component that quotes an experience or hospitality price must READ it from
// src/data/experiences.ts / hospitality.ts rather than repeat the number, the retired trail pages
// stay retired, and llms.txt (static, read by AI crawlers) states the current figures.
// Run: npx tsx scripts/verify-surfaces.mjs
//
// The failure this guards against is drift, not breakage: a hardcoded price keeps rendering
// perfectly while quietly advertising a number we no longer honour.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  EXPERIENCE_PRICE_PP,
  MIN_CHARGE,
  MAX_PARTICIPANTS,
  activityCharge,
  effectivePricePp,
  experiences,
  formatRand,
} from '../src/data/experiences.ts';
import { hospitality } from '../src/data/hospitality.ts';

let failed = 0;
function assert(label, cond, detail) {
  console.log(`${cond ? 'PASS' : 'FAIL'}  ${label}`);
  if (!cond) {
    if (detail) console.log(`        ${detail}`);
    failed++;
  }
}
const section = (t) => console.log(`\n--- ${t} ${'-'.repeat(Math.max(0, 66 - t.length))}`);
const ROOT = fileURLToPath(new URL('..', import.meta.url));
const read = (p) => readFileSync(join(ROOT, p), 'utf8');

function walk(dir, out = []) {
  for (const name of readdirSync(join(ROOT, dir))) {
    const p = join(dir, name);
    if (statSync(join(ROOT, p)).isDirectory()) walk(p, out);
    else if (/\.(astro|ts|tsx|md)$/.test(name)) out.push(p);
  }
  return out;
}

// Code that belongs to the retired trail and is removed with the old booking engine in Phase 1b
// (build plan §10.3). It can no longer be reached from a public page.
const RETIRING = new Set([
  'src/components/BookingWidget.astro',
  'src/components/RatesTable.astro',
  'src/components/RefundPolicySection.astro',
  'src/components/PaymentTrust.astro',
  'src/components/InclusionsSection.astro',
  'src/components/BetaBanner.astro',
  'src/components/ItineraryTimeline.astro',
  'src/components/DayCard.astro',
  'src/components/RouteMap.astro',
  'src/components/ElevationChart.astro',
  'src/components/SanctuaryCard.astro',
  'src/components/PretripForm.astro',
]);
const isRetiring = (p) =>
  RETIRING.has(p) || p.startsWith('src/pages/pretrip/') || p.startsWith('src/pages/trip-info/');

// Public surfaces: pages (not admin or the API) and components.
const publicFiles = [...walk('src/pages'), ...walk('src/components')]
  .map((p) => relative(ROOT, join(ROOT, p)))
  .filter((p) => !p.startsWith('src/pages/admin/') && !p.startsWith('src/pages/api/') && !isRetiring(p));

// Tested against what SHIPS: comments are stripped first.
const shipped = (src) =>
  src.replace(/\{\/\*[\s\S]*?\*\/\}/g, '').replace(/^\s*\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '');

section('1. No public page or component hardcodes an experience or extras price');
const figures = new Set([formatRand(EXPERIENCE_PRICE_PP), formatRand(MIN_CHARGE)]);
for (let n = 1; n <= MAX_PARTICIPANTS; n++) {
  figures.add(formatRand(activityCharge(n)));
  figures.add(formatRand(effectivePricePp(n)));
}
for (const h of hospitality) figures.add(formatRand(h.pricePp));
// Bare numbers too ("795", "3,180", "3180"), not only the R-prefixed form.
const bare = new Set([...figures].map((f) => f.slice(1)));
for (const f of [...bare]) bare.add(f.replace(/,/g, ''));
const bareRe = new RegExp(`(?<![\\d.,#-])(${[...bare].map((b) => b.replace(/,/g, ',')).join('|')})(?![\\d])`);
for (const p of publicFiles) {
  const src = shipped(read(p));
  const hit = [...figures].filter((f) => src.includes(f));
  const bareHit = src.match(bareRe);
  // Image widths and similar (widths={[400, 600, 800]}) are not prices; only flag a bare number
  // that sits next to a price word.
  const priced = bareHit && new RegExp(`(R\\s?|rand\\s?)${bareHit[1]}|${bareHit[1]}\\s?(per person|pp)`, 'i').test(src);
  assert(`${p} quotes no price as a literal`, hit.length === 0 && !priced, [...hit, priced ? bareHit[1] : ''].filter(Boolean).join(', '));
}

section('2. The pages that quote prices read the constants');
const xp = read('src/pages/experiences/index.astro');
assert('Experiences renders the example table from activityCharge()/effectivePricePp()',
  /activityCharge\(n\)/.test(xp) && /effectivePricePp\(n\)/.test(xp));
assert('Experiences reads EXPERIENCE_PRICE_PP and MIN_CHARGE', /EXPERIENCE_PRICE_PP/.test(xp) && /MIN_CHARGE/.test(xp));
assert('the hospitality card reads pricePp', /item\.pricePp/.test(read('src/components/HospitalityCard.astro')));
assert('the experience card reads EXPERIENCE_PRICE_PP', /EXPERIENCE_PRICE_PP/.test(read('src/components/ExperienceCard.astro')));
assert('the FAQ reads the constants', /EXPERIENCE_PRICE_PP/.test(read('src/data/visit.ts')) && /MIN_CHARGE/.test(read('src/data/visit.ts')));
assert('MIN_CHARGE is derived from the per-person price', MIN_CHARGE === EXPERIENCE_PRICE_PP * 4);

section('3. Accommodation is never sold or priced (Part 19.1)');
const partners = read('src/data/partners.ts');
assert('partners.ts has no price or rate field', !/\b(price|rate|tariff)\w*\s*:/i.test(shipped(partners)));
const accom = shipped(read('src/pages/accommodation.astro')) + shipped(read('src/components/PartnerCard.astro'));
assert('Where to Stay and the partner card show no rand amount', !/R\d/.test(accom));
assert('partner booking links open in a new tab', /target="_blank"/.test(read('src/components/PartnerCard.astro')));

section('4. The retired trail pages stay retired (Part 19.4)');
const config = read('astro.config.mjs');
for (const [from, to] of [
  ['/the-trail', '/experiences'],
  ['/rates', '/book'],
  ['/how-pricing-works', '/experiences'],
  ['/sadc-slackpacking', '/'],
]) {
  assert(`${from} is gone`, !existsSync(join(ROOT, `src/pages${from}.astro`)));
  assert(`${from} 301s to ${to}`, config.includes(`'${from}': { status: 301, destination: '${to}' }`));
}
const deadLink = /(['"(])\/(the-trail|rates|how-pricing-works|sadc-slackpacking)(['"#?)/])/;
for (const p of publicFiles) {
  const m = shipped(read(p)).match(deadLink);
  assert(`${p} links no retired page`, !m, m?.[0]);
}
const site = read('src/data/site.ts');
assert('the nav is the Part 19.4 set',
  ['/discover-roisan', '/experiences', '/accommodation', '/logistics'].every((h) => site.includes(`href: '${h}'`)) &&
  /export const bookHref = '\/book'/.test(site));

section('5. llms.txt states the current model (static, read by AI crawlers)');
const llms = read('public/llms.txt');
for (const [label, needle] of [
  ['the per-person price', formatRand(EXPERIENCE_PRICE_PP)],
  ['the minimum charge', formatRand(MIN_CHARGE)],
  ['the group cap', `up to ${MAX_PARTICIPANTS} people`],
  ...hospitality.map((h) => [`${h.name}`, `${formatRand(h.pricePp)} per person`]),
  ...experiences.map((e) => [e.name, e.name.replace(/^The /, '')]),
  ['the Two-Man Rule', 'Two-Man Rule'],
]) {
  assert(`llms.txt states ${label} (${needle})`, llms.includes(needle));
}
assert('llms.txt links no retired page', !/the-trail|\/rates|how-pricing-works|sadc-slackpacking/.test(llms));
assert('llms.txt says accommodation is booked with the lodge', /booked directly with the lodge/.test(llms));

console.log(`\n${failed === 0 ? 'ALL SURFACE CHECKS PASSED' : `${failed} CHECK(S) FAILED`}`);
process.exit(failed === 0 ? 0 : 1);
