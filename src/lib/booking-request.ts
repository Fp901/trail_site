// A booking request from the /book form (experience model, CLAUDE.md Part 19), until the booking
// engine (Phase 1b) takes payment. The guest picks an experience, a period, a date, a group size
// and extras; this turns that into a checked summary for the operator, with the SERVER's estimate
// (the browser's running total is display only and never sent).
//
// Pure (no I/O), so scripts/verify-experience-pricing.mjs can test it.
import {
  EXPERIENCE_MIN_AGE,
  experienceBySlug,
  activityCharge,
  formatRand,
  isValidParticipants,
  type Period,
} from '../data/experiences';
import { hospitalityBySlug, fits, hospitalityPeriod } from '../data/hospitality';

export interface BookingRequestInput {
  experience: string;
  period?: string;
  date: string; // YYYY-MM-DD
  participants: number;
  extras?: string[];
  ageConfirmed?: boolean; // walks: every guest is at least EXPERIENCE_MIN_AGE on the day
}

export type BookingRequestResult =
  | { ok: true; summary: string; date: string; groupSize: string; totalRand: number }
  | { ok: false; message: string };

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export function buildBookingRequest(input: BookingRequestInput, todayIso: string): BookingRequestResult {
  const e = experienceBySlug(input.experience);
  if (!e) return { ok: false, message: 'Please choose an experience.' };

  const period: Period | undefined =
    e.periods.length === 1 ? e.periods[0] : e.periods.find((p) => p === input.period);
  if (!period) return { ok: false, message: 'Please choose morning or afternoon.' };

  if (!ISO_DATE.test(input.date) || Number.isNaN(Date.parse(`${input.date}T00:00:00Z`))) {
    return { ok: false, message: 'Please choose a date.' };
  }
  if (input.date <= todayIso) return { ok: false, message: 'Please choose a date from tomorrow onwards.' };

  if (!isValidParticipants(input.participants)) {
    return { ok: false, message: 'Please choose how many people are coming.' };
  }
  const n = input.participants;
  // Walks have a minimum age; game drives take all ages (minAge null).
  if (e.minAge !== null && input.ageConfirmed !== true) {
    return { ok: false, message: `Please confirm everyone will be ${e.minAge} or older on the day.` };
  }

  const extras = [...new Set(input.extras ?? [])];
  const items = [];
  for (const slug of extras) {
    const h = hospitalityBySlug(slug);
    const when = h ? hospitalityPeriod(h.slug) : null;
    if (!h || !fits(h.slug, e.slug) || (when && when !== period)) {
      return { ok: false, message: 'One of the extras does not go with that experience.' };
    }
    items.push(h);
  }

  const totalRand = activityCharge(n) + items.reduce((sum, h) => sum + h.pricePp * n, 0);
  const extrasText = items.length ? items.map((h) => h.name).join(', ') : 'none';
  const summary =
    `Booking request: ${e.name}, ${period}, ${input.date}, ${n} ${n === 1 ? 'person' : 'people'}. ` +
    `Extras: ${extrasText}. Estimate: ${formatRand(totalRand)}, VAT included. ` +
    (e.minAge !== null
      ? `All guests ${e.minAge} or older: confirmed.`
      : `All ages; any guest under ${EXPERIENCE_MIN_AGE} comes with a parent or guardian.`);

  return { ok: true, summary, date: input.date, groupSize: String(n), totalRand };
}
