// Suggested itineraries — planning guides, not packages (CLAUDE.md Part 19; build plan §6.6).
//
// Each itinerary lists EXPERIENCES by day. Accommodation is never part of it: the guest books a
// stay with any partner lodge and uses an itinerary to prefill the booking form
// (/book?itinerary=<slug>), where every activity stays optional and editable.
//
// DRAFT: the experience combinations below are a proposal built on the timetable (arrive in the
// afternoon, leave after a morning activity). OPEN: final itinerary content.
import type { ExperienceSlug, Period } from './experiences';
import type { HospitalitySlug } from './hospitality';

export interface ItineraryActivity {
  experience: ExperienceSlug;
  period: Period;
  hospitality?: HospitalitySlug[];
}

export interface ItineraryDay {
  day: number; // 1 = arrival day
  title: string;
  activities: ItineraryActivity[];
}

export interface Itinerary {
  slug: string;
  name: string;
  nights: number;
  summary: string;
  days: ItineraryDay[];
}

export const itineraries: Itinerary[] = [
  {
    slug: 'waterberg-weekend',
    name: 'The Waterberg Weekend',
    nights: 2,
    summary: 'Two nights, both walks and a game drive: the reserve on foot and by vehicle.',
    days: [
      {
        day: 1,
        title: 'Arrive and walk out at dusk',
        activities: [{ experience: 'dusk-wander', period: 'afternoon', hospitality: ['sundowners'] }],
      },
      {
        day: 2,
        title: 'First light on foot, an afternoon drive',
        activities: [
          { experience: 'dawn-wander', period: 'morning', hospitality: ['bush-breakfast'] },
          { experience: 'game-drive', period: 'afternoon', hospitality: ['bush-braai'] },
        ],
      },
      {
        day: 3,
        title: 'A last morning drive before you leave',
        activities: [{ experience: 'game-drive', period: 'morning' }],
      },
    ],
  },
  {
    slug: 'deeper-wander',
    name: 'The Deeper Wander',
    nights: 3,
    summary: 'Three nights with time to walk every landscape and slow down between outings.',
    days: [
      {
        day: 1,
        title: 'Arrive and settle in at dusk',
        activities: [{ experience: 'dusk-wander', period: 'afternoon', hospitality: ['sundowners'] }],
      },
      {
        day: 2,
        title: 'The mountain bushveld at first light',
        activities: [
          { experience: 'dawn-wander', period: 'morning', hospitality: ['bush-breakfast'] },
          { experience: 'game-drive', period: 'afternoon', hospitality: ['sundowners'] },
        ],
      },
      {
        day: 3,
        title: 'Ravines and plains, and a fire under the stars',
        activities: [
          { experience: 'dawn-wander', period: 'morning', hospitality: ['bush-breakfast'] },
          { experience: 'dusk-wander', period: 'afternoon', hospitality: ['bush-braai'] },
        ],
      },
      {
        day: 4,
        title: 'One more drive before you leave',
        activities: [{ experience: 'game-drive', period: 'morning' }],
      },
    ],
  },
];

export function itineraryBySlug(slug: string): Itinerary | undefined {
  return itineraries.find((i) => i.slug === slug);
}
