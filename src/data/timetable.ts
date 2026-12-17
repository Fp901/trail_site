// Timetable and resources — the experience model (CLAUDE.md Part 19; build plan §7.4 and §8).
//
// Three seasonal timetables tied to daylight at Rooiberg (24.77°S, 27.73°E). The rule they follow:
// walks start after first light (civil dawn) and finish before sunset, so nobody walks in Big 5
// terrain in the dark, and both periods avoid the midday heat. scripts/verify-timetable.mjs checks
// every season against the computed daylight for EVERY day of the year it covers.
//
// Capacity is a pool per date and period (morning, afternoon): guides and vehicles. A walk uses 2
// guides, a drive 1 guide and 1 vehicle (experiences.ts RESOURCES). The database guard (Phase 1b)
// enforces the same numbers; any change here must change the migration too.
import type { Period } from './experiences';

export interface Slot {
  start: string; // 'HH:MM' SAST
  end: string;
}

export interface Season {
  id: 'high-summer' | 'shoulder' | 'winter';
  label: string;
  months: number[]; // 1 = January
  morning: { walk: Slot; drive: Slot; breakfastUntil: string };
  afternoon: { walk: Slot; drive: Slot; sundownersUntil: string; braai: Slot };
}

export const seasons: Season[] = [
  {
    id: 'high-summer',
    label: 'November to January',
    months: [11, 12, 1],
    morning: { walk: { start: '05:30', end: '08:30' }, drive: { start: '05:30', end: '08:30' }, breakfastUntil: '09:30' },
    afternoon: {
      walk: { start: '15:45', end: '18:15' },
      drive: { start: '15:30', end: '18:15' },
      sundownersUntil: '19:00',
      braai: { start: '19:00', end: '21:00' },
    },
  },
  {
    id: 'shoulder',
    label: 'February to April, September and October',
    months: [2, 3, 4, 9, 10],
    morning: { walk: { start: '06:15', end: '09:15' }, drive: { start: '06:15', end: '09:15' }, breakfastUntil: '10:15' },
    afternoon: {
      walk: { start: '15:00', end: '17:30' },
      drive: { start: '14:45', end: '17:30' },
      sundownersUntil: '18:15',
      braai: { start: '18:15', end: '20:15' },
    },
  },
  {
    id: 'winter',
    label: 'May to August',
    months: [5, 6, 7, 8],
    morning: { walk: { start: '06:45', end: '09:30' }, drive: { start: '06:45', end: '09:30' }, breakfastUntil: '10:30' },
    afternoon: {
      walk: { start: '14:30', end: '16:45' },
      drive: { start: '14:15', end: '16:45' },
      sundownersUntil: '17:30',
      braai: { start: '17:30', end: '19:30' },
    },
  },
];

export const PERIODS: Period[] = ['morning', 'afternoon'];

// --- Resources ----------------------------------------------------------------------------------
// Guides and vehicles on duty per period, by ISO weekday (1 = Monday ... 7 = Sunday).
// Starting pool (owner, 17 December 2026): 4 guides, 2 vehicles. OPEN 2: the weekly rota. Guides
// need a weekly rest day, so in practice some days will have 3 guides: set them here when known.
export interface ResourcePool {
  guides: number;
  vehicles: number;
}
export const DEFAULT_POOL: ResourcePool = { guides: 4, vehicles: 2 };
export const POOL_BY_WEEKDAY: Record<number, ResourcePool> = {
  1: DEFAULT_POOL,
  2: DEFAULT_POOL,
  3: DEFAULT_POOL,
  4: DEFAULT_POOL,
  5: DEFAULT_POOL,
  6: DEFAULT_POOL,
  7: DEFAULT_POOL,
};

// --- Booking rules ------------------------------------------------------------------------------
export const BOOKING_CUTOFF_TIME = '12:00'; // SAST, the day before (catering lead time). OPEN 10
export const BOOKING_WINDOW_MONTHS = 12; // how far ahead a date can be booked. OPEN 11

// --- Helpers ------------------------------------------------------------------------------------
export function seasonFor(isoDate: string): Season {
  const month = Number(isoDate.slice(5, 7));
  const season = seasons.find((s) => s.months.includes(month));
  if (!season) throw new Error(`No season covers month ${month}`);
  return season;
}

export function isoWeekday(isoDate: string): number {
  const d = new Date(`${isoDate}T00:00:00Z`).getUTCDay(); // 0 = Sunday
  return d === 0 ? 7 : d;
}

export function poolFor(isoDate: string): ResourcePool {
  return POOL_BY_WEEKDAY[isoWeekday(isoDate)] ?? DEFAULT_POOL;
}

// Minutes between two 'HH:MM' times, for "about 3 hours" style durations on the pages.
export function minutesBetween(slot: Slot): number {
  const toMin = (t: string) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
  return toMin(slot.end) - toMin(slot.start);
}

// --- Duration --------------------------------------------------------------------------------
const hm = (m: number) => (m % 60 ? `${Math.floor(m / 60)} h ${m % 60}` : `${m / 60} h`);
// The shortest to longest outing across every season and period it runs, e.g. "2 h 45 to 3 h".
export function durationLabel(kind: 'walk' | 'drive', periods: Period[]): string {
  const mins = seasons.flatMap((s) => periods.map((p) => minutesBetween(p === 'morning' ? s.morning[kind] : s.afternoon[kind])));
  const lo = Math.min(...mins);
  const hi = Math.max(...mins);
  return lo === hi ? hm(lo) : `${hm(lo)} to ${hm(hi)}`;
}
