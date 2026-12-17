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

// Who can take part (owner, 17 December 2026: as on the previous site). On a WALK every guest must
// be at least this old on the day; the booking form asks the guest to confirm it, and the server
// refuses a walk request without that confirmation. Game drives take all ages (owner, 17 December
// 2026), with anyone under this age accompanied by a parent or guardian.
export const EXPERIENCE_MIN_AGE = 16;
const WALK_FITNESS = 'Moderate to challenging, over rocky kloofs and uneven bushveld. A good level of fitness is needed.';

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
  bestFor: string; // one line: who or what it suits best
  description: string[]; // product page paragraphs
  hospitality: HospitalitySlug[]; // add-ons that fit after it (server-checked)
  accent: 'day2' | 'day3' | 'day4'; // reuses the original per-day accent tokens
  minAge: number | null; // null: all ages, under-16s with a parent or guardian
  fitness: string;
  childPricing: string | null; // OPEN 7
}

export const experiences: Experience[] = [
  {
    slug: 'dawn-wander',
    name: 'The Dawn Wander',
    kind: 'walk',
    periods: ['morning'],
    summary: 'A guided bush walk at first light, when the bush is cool and most active.',
    description: ['Fresh tracks, birdsong and Big Five country on foot, with two trail guides and your group only.'],
    bestFor: 'The most animal activity, cool air and fresh tracks.',
    hospitality: ['bush-breakfast'],
    accent: 'day2', // ochre
    minAge: EXPERIENCE_MIN_AGE,
    fitness: WALK_FITNESS,
    childPricing: null,
  },
  {
    slug: 'dusk-wander',
    name: 'The Dusk Wander',
    kind: 'walk',
    periods: ['afternoon'],
    summary: 'A guided afternoon bush walk that ends before sunset.',
    description: ['Walk as the heat eases and the game starts to move. End with sundowners or a Bush Braai.'],
    bestFor: 'Golden-hour light, ending with sundowners or a Bush Braai.',
    hospitality: ['sundowners', 'bush-braai'],
    accent: 'day4', // terracotta
    minAge: EXPERIENCE_MIN_AGE,
    fitness: WALK_FITNESS,
    childPricing: null,
  },
  {
    slug: 'game-drive',
    name: 'Guided Game Drive',
    kind: 'drive',
    periods: ['morning', 'afternoon'],
    summary: 'A guided game drive in an open safari vehicle, morning or afternoon.',
    description: ['Cover more of the reserve in search of the Big Five. Afternoon drives can end with sundowners or a Bush Braai.'],
    // Breakfast after a MORNING drive is OPEN 15; the spec lists the Dawn Wander only.
    bestFor: 'Covering more ground, and guests who prefer not to walk.',
    hospitality: ['sundowners', 'bush-braai'],
    accent: 'day3', // green
    minAge: null,
    fitness: 'Easy: you stay seated in the vehicle.',
    childPricing: null,
  },
];

// "16 and over", or "All ages" for a drive. One wording everywhere.
export function agesLabel(e: Experience): string {
  return e.minAge === null ? `All ages; under ${EXPERIENCE_MIN_AGE}s with a parent or guardian` : `${e.minAge} and over`;
}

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

// The group price, said the way it works (17 December 2026 audit): the minimum covers up to 4,
// and each guest after that adds the per-person price. Every figure comes from the constants.
// "R3,180 for your private group of up to 4. Each extra guest R795, up to 8."
export function groupPrice(): string {
  return `${formatRand(MIN_CHARGE)} for up to ${MIN_CHARGED_PARTICIPANTS}`;
}
export function extraGuestPrice(): string {
  return `Each extra guest ${formatRand(EXPERIENCE_PRICE_PP)}, up to ${MAX_PARTICIPANTS}`;
}
export function priceLine(): string {
  return `${formatRand(MIN_CHARGE)} for your private group of up to ${MIN_CHARGED_PARTICIPANTS}. ${extraGuestPrice()}.`;
}
