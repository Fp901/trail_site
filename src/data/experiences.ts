// Guided experiences — the experience model (CLAUDE.md Part 19; docs/plans/experience-only-build-plan.md §7).
//
// Rooiberg Wander sells guided experiences and optional hospitality only. Every booking line is a
// PRIVATE DEPARTURE for one group: R795 per person, never less than the price of 4 people (R3,180),
// at most 8. The minimum is DERIVED from the per-person price, never retyped, so a price change
// moves the minimum with it.
//
// Display and the server price authority (src/lib/experience-pricing.ts, Phase 1b) both read these
// constants, so the advertised price and the charge cannot drift. Pages render prices from here;
// none may hardcode them (verify-surfaces).
//
// Fields marked OPEN are placeholders for the owner's answers (build plan §13); the number is the
// open question it waits on.
import type { HospitalitySlug } from './hospitality';
// Photos live in experience-media.ts, so this file stays importable by the Node check scripts.

export type ExperienceSlug = 'dawn-wander' | 'dusk-wander' | 'game-drive';
export type ExperienceKind = 'walk' | 'drive';
export type Period = 'morning' | 'afternoon';

// --- Pricing ------------------------------------------------------------------------------------
export const EXPERIENCE_PRICE_PP = 795; // rand per person, VAT-inclusive
export const MIN_CHARGED_PARTICIPANTS = 4; // a departure is never charged for fewer than 4
export const MIN_CHARGE = EXPERIENCE_PRICE_PP * MIN_CHARGED_PARTICIPANTS; // R3,180
export const MAX_PARTICIPANTS = 8; // per departure: 2 guides : 8 walkers; 8 seats on a drive
export const MIN_PARTICIPANTS = 1; // a single guest may book, paying the minimum charge

// --- Resources each departure uses (capacity pool per date and period, see timetable.ts) --------
// A walk is always led by two guides: the legal requirement behind the Two-Man Rule.
export const RESOURCES: Record<ExperienceKind, { guides: number; vehicles: number }> = {
  walk: { guides: 2, vehicles: 0 },
  drive: { guides: 1, vehicles: 1 },
};

export interface Experience {
  slug: ExperienceSlug;
  name: string;
  kind: ExperienceKind;
  periods: Period[]; // when it runs; times come from timetable.ts
  summary: string; // one line, for cards
  description: string[]; // product page paragraphs
  hospitality: HospitalitySlug[]; // add-ons that fit after it (server-checked)
  accent: 'day2' | 'day3' | 'day4'; // reuses the original per-day accent tokens
  minAge: number | null; // OPEN 7
  fitness: string | null; // OPEN 7
  childPricing: string | null; // OPEN 7
}

export const experiences: Experience[] = [
  {
    slug: 'dawn-wander',
    name: 'The Dawn Wander',
    kind: 'walk',
    periods: ['morning'],
    summary: 'A guided walk through RoiSan at first light, when the bush is coolest and most alive.',
    description: [
      'Set out on foot as the light comes up over the Waterberg, with two qualified trail guides leading the way.',
      'Walking lets you read the bush closely: tracks in the sand, birdsong, the smaller life a vehicle passes by.',
    ],
    hospitality: ['bush-breakfast'],
    accent: 'day2', // ochre
    minAge: null,
    fitness: null,
    childPricing: null,
  },
  {
    slug: 'dusk-wander',
    name: 'The Dusk Wander',
    kind: 'walk',
    periods: ['afternoon'],
    summary: 'A guided afternoon walk that ends as the sun goes down over the reserve.',
    description: [
      'Walk out in the late afternoon with two qualified trail guides, as the heat eases and the animals begin to move.',
      'The walk finishes before sunset, ready for sundowners or a Bush Braai if you add one.',
    ],
    hospitality: ['sundowners', 'bush-braai'],
    accent: 'day4', // terracotta
    minAge: null,
    fitness: null,
    childPricing: null,
  },
  {
    slug: 'game-drive',
    name: 'Guided Game Drive',
    kind: 'drive',
    periods: ['morning', 'afternoon'],
    summary: 'A guided drive across RoiSan in an open vehicle, morning or afternoon.',
    description: [
      'Cover more ground across the reserve in an open safari vehicle with a qualified guide.',
      'Afternoon drives end in time for sundowners or a Bush Braai if you add one.',
    ],
    // Breakfast after a MORNING drive is OPEN 15; the spec lists the Dawn Wander only.
    hospitality: ['sundowners', 'bush-braai'],
    accent: 'day3', // green
    minAge: null,
    fitness: null,
    childPricing: null,
  },
];

export function experienceBySlug(slug: string): Experience | undefined {
  return experiences.find((e) => e.slug === slug);
}

// --- Charge per departure (display helpers; the server recomputes in cents) ----------------------
export function isValidParticipants(n: number): boolean {
  return Number.isInteger(n) && n >= MIN_PARTICIPANTS && n <= MAX_PARTICIPANTS;
}

// max(R3,180, R795 x participants). Whole rands already, so no rounding is needed here.
export function activityCharge(participants: number): number {
  return Math.max(MIN_CHARGE, EXPERIENCE_PRICE_PP * participants);
}

// What each person effectively pays, floored to the rand (always in the guest's favour).
export function effectivePricePp(participants: number): number {
  return Math.floor(activityCharge(participants) / participants);
}

// Format ZAR with comma thousands separators ("R3,180"). Kept here so the experience pages do not
// depend on the retired trail rates module.
export function formatRand(amount: number): string {
  return 'R' + Math.round(amount).toLocaleString('en-US');
}

// How each experience is taken, for card labels.
export function modeLabel(e: Experience): string {
  const when = e.periods.length > 1 ? 'Morning or afternoon' : e.periods[0] === 'morning' ? 'Morning' : 'Afternoon';
  return `${e.kind === 'walk' ? 'On foot' : 'Open vehicle'} · ${when}`;
}

// The honest price line for cards and the booking card: a departure is private, so a couple does
// not pay R795 each. "R795 per person · your group only, minimum R3,180".
export function priceLine(): string {
  return `${formatRand(EXPERIENCE_PRICE_PP)} per person · your group only, minimum ${formatRand(MIN_CHARGE)}`;
}
