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
  'RoiSan changes with the seasons, and so do the walking times: walks start after first light and finish before sunset. The reserve is 100% malaria-free all year.';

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
  title: 'Two qualified trail guides on every walk',
  body: 'Every walk is led by two qualified, armed trail guides who stay with you at all times. This is the Two-Man Rule, the standard for walking in a Big Five reserve, and it is never relaxed. Your guides read the terrain and animal behaviour and adjust the route and pace as they go.',
};

const hospitalityNames = hospitality.map((h) => h.name);
const hospitalityList = `${hospitalityNames.slice(0, -1).join(', ')} or a ${hospitalityNames.at(-1)}`;

export const visitFaqs: Faq[] = [
  {
    id: 'how-booking-works',
    q: 'How does booking work?',
    a: 'Choose an experience, a date and how many of you are coming on the Book Now page, then add any bush hospitality. Each booking is a private departure for your group only. You can also message us on WhatsApp and we will help you plan.',
  },
  {
    id: 'accommodation',
    q: 'Is accommodation included?',
    a: 'No. Rooiberg Wander offers the guided experiences only. You stay at one of the private lodges on the reserve, all self-catering, and book your stay directly with the lodge. See Where to Stay for the lodges and their booking links.',
  },
  {
    id: 'pricing',
    q: 'How much does an experience cost?',
    a: `${formatRand(EXPERIENCE_PRICE_PP)} per person, VAT included. Because every departure is private, the smallest charge is the price of ${MIN_CHARGED_PARTICIPANTS} people, ${formatRand(MIN_CHARGE)}, and up to ${MAX_PARTICIPANTS} people can join. You pay in full when you book.`,
  },
  {
    id: 'group-size',
    q: 'How many people can join one experience?',
    a: `Up to ${MAX_PARTICIPANTS} people on one departure, all from your own group. A larger group books two departures.`,
  },
  {
    id: 'hospitality',
    q: 'Is the bush hospitality optional?',
    a: `Yes. You can add ${hospitalityList} to an experience, or book the experience on its own. An extra is charged for everyone on that experience.`,
  },
  {
    id: 'routes',
    q: 'Where do the walks go?',
    a: 'Your guides choose the route on the day, from the reserve’s mountain bushveld, shaded ravines, plains and wetlands, depending on the weather, the season and where the animals are.',
  },
  {
    id: 'safety',
    q: 'Is walking in a Big Five reserve safe?',
    a: 'Yes. Two qualified, armed trail guides are with you at all times under the Two-Man Rule. Walking in Big Five country carries risk, and your guides are trained to manage it: they read the terrain and animal behaviour and adjust the route and pace throughout.',
  },
  {
    id: 'malaria',
    q: 'Is the area malaria-free?',
    a: 'Yes. RoiSan Reserve is 100% malaria-free.',
  },
  {
    id: 'where',
    q: 'Where is RoiSan Reserve?',
    a: 'Near Rooiberg in the Waterberg, Limpopo, about 2.5 hours by road from OR Tambo International Airport.',
  },
  {
    id: 'day-visitors',
    q: 'Can I visit for the day without staying on the reserve?',
    a: 'Possibly. Day visits depend on the reserve’s access rules, so send us an enquiry with your date, your group size and what you would like to do, and we will let you know.',
  },
];
