// Plan Your Visit & FAQ content (/logistics): experience model, CLAUDE.md Part 19; plan §6.7.
//
// Reuses the confirmed practical content from logistics.ts (getting here, the Waterberg seasons)
// and adds experience-model FAQs. Every price and number is derived from the data files, never
// retyped. Questions still open with the owner (cancellations and weather, ages and fitness,
// conservation levies: plan §13) are deliberately left out rather than guessed.
import {
  EXPERIENCE_PRICE_PP,
  MIN_CHARGE,
  MIN_CHARGED_PARTICIPANTS,
  MAX_PARTICIPANTS,
  formatRand,
} from './experiences';
import { hospitality } from './hospitality';
import { transfers as trailTransfers, seasons as trailSeasons, type Faq } from './logistics';

export type { Faq } from './logistics';

// Getting here: the confirmed transfer details, with the trail-only wording taken out.
export const transfers = {
  ...trailTransfers,
  booking:
    'Arrange your pick-up times, vehicle and rates with them directly, before your trip. The destination point is the reserve access gate. Before your visit, please contact us on WhatsApp for the gate access codes.',
  disclaimer:
    'All transport arrangements, bookings, payments and itineraries are strictly between you and EZ Shuttle. Rooiberg Wander operates independently of all transit providers and takes no responsibility for scheduling, delays, vehicle safety, service quality, cancellations, or any incident on your way to or from the reserve.',
};

// The Waterberg seasons (client-supplied copy), with the one trail-only reference generalised.
export const seasons = trailSeasons.map((s) => ({
  ...s,
  pack: s.pack.replace(' for the early-morning briefings at Temminck\'s Lodge', ' for the early mornings'),
}));

export const seasonsIntro =
  'Walk times follow the daylight. Malaria-free all year.';

// What to bring on an outing: a subset of the confirmed trail kit list (logistics.ts).
export const whatToBring = [
  'Closed walking shoes',
  'A hat and sun protection',
  'A water bottle',
  'Insect repellent',
  'Neutral colours for the game areas',
  'A warm layer for winter mornings',
  'A light raincoat in summer',
  'Any personal medication',
];

export const safety = {
  title: 'Two trail guides on every walk',
  body: 'FGASA-qualified, under the Two-Man Rule: the standard for walking safaris in Big Five country.',
};

const hospitalityNames = hospitality.map((h) => h.name);
const hospitalityList = `${hospitalityNames.slice(0, -1).join(', ')} or a ${hospitalityNames.at(-1)}`;

export const visitFaqs: Faq[] = [
  {
    id: 'how-booking-works',
    q: 'How does booking work?',
    a: 'Choose an experience, a date and your group size on the Book Now page, plus any extras. Or WhatsApp us.',
  },
  {
    id: 'accommodation',
    q: 'Is accommodation included?',
    a: 'No. Stay at a self-catering lodge on the reserve, booked directly with the lodge. See Where to Stay.',
  },
  {
    id: 'pricing',
    q: 'How much does an experience cost?',
    a: `${formatRand(EXPERIENCE_PRICE_PP)} per person, VAT included. Private departures take up to ${MAX_PARTICIPANTS} people, minimum ${formatRand(MIN_CHARGE)} (the price of ${MIN_CHARGED_PARTICIPANTS}). Paid in full at booking.`,
  },
  {
    id: 'group-size',
    q: 'How many people can join one experience?',
    a: `Up to ${MAX_PARTICIPANTS}, all from your own group. Larger groups book two departures.`,
  },
  {
    id: 'hospitality',
    q: 'Is the bush hospitality optional?',
    a: `Yes. Add ${hospitalityList}, or book the experience on its own. Extras are charged per guest.`,
  },
  {
    id: 'routes',
    q: 'Where do the walks go?',
    a: 'Your guides choose on the day: mountain bushveld, ravines, plains or wetlands, by weather, season and game.',
  },
  {
    id: 'safety',
    q: 'Is a walking safari in a Big Five reserve safe?',
    a: 'Yes. Two FGASA-qualified, armed trail guides lead every walk under the Two-Man Rule and stay with your group throughout.',
  },
  {
    id: 'malaria',
    q: 'Is the area malaria-free?',
    a: 'Yes. RoiSan Reserve is 100% malaria-free.',
  },
  {
    id: 'where',
    q: 'Where is RoiSan Reserve?',
    a: 'Near Rooiberg in the Waterberg, Limpopo, 2.5 hours by road from Johannesburg and OR Tambo.',
  },
  {
    id: 'day-visitors',
    q: 'Can I visit for the day without staying on the reserve?',
    a: 'Possibly, depending on the reserve’s access rules. Send an enquiry with your date and group size.',
  },
];
