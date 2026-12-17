// Short FAQs for each experience page (owner request, 17 December 2026). Question-shaped, answered
// in the first sentence (CLAUDE.md Part 10.5), and built from the data so prices, times, ages and
// add-ons can never drift from what the booking form charges (verify-surfaces: no literal prices).
import {
  EXPERIENCE_MIN_AGE,
  EXPERIENCE_PRICE_PP,
  MAX_PARTICIPANTS,
  MIN_CHARGE,
  MIN_CHARGED_PARTICIPANTS,
  formatRand,
  type Experience,
  type Period,
} from './experiences';
import { hospitalityBySlug } from './hospitality';
import { seasons } from './timetable';
import { safety, whatToBring } from './visit';
import type { Faq } from './logistics';

const list = (items: string[]) =>
  items.length > 1 ? `${items.slice(0, -1).join(', ')} or ${items.at(-1)}` : (items[0] ?? '');

// "05:30 in November to January, 06:15 in February to April, September and October, ..."
function startTimes(e: Experience, p: Period): string {
  return seasons
    .map((s) => `${(p === 'morning' ? s.morning : s.afternoon)[e.kind].start} from ${s.label}`)
    .join('; ');
}

export function experienceFaqs(e: Experience): Faq[] {
  const short = e.name.replace(/^The /, '');
  const faqs: Faq[] = [
    {
      id: `${e.slug}-cost`,
      q: `How much does the ${short} cost?`,
      a: `${formatRand(MIN_CHARGE)} for your private group of up to ${MIN_CHARGED_PARTICIPANTS}. Each extra guest is ${formatRand(EXPERIENCE_PRICE_PP)}, up to ${MAX_PARTICIPANTS}. VAT included, paid in full at booking.`,
    },
    {
      id: `${e.slug}-times`,
      q: `What time does the ${short} start?`,
      a:
        e.periods.length > 1
          ? `Times follow the daylight. Mornings start at ${startTimes(e, 'morning')}. Afternoons start at ${startTimes(e, 'afternoon')}.`
          : `Times follow the daylight: ${startTimes(e, e.periods[0])}.`,
    },
  ];

  if (e.kind === 'walk') {
    faqs.push(
      {
        id: `${e.slug}-safety`,
        q: 'Is it safe to walk in Big Five country?',
        a: `Yes, with two trail guides on every walk. ${safety.body} You follow their instructions at all times.`,
      },
      {
        id: `${e.slug}-fitness`,
        q: 'How fit do I need to be?',
        a: `${e.fitness} Every walker must be ${e.minAge ?? EXPERIENCE_MIN_AGE} or older on the day.`,
      },
      {
        id: `${e.slug}-bring`,
        q: 'What should I wear and bring?',
        a: `${whatToBring.slice(0, 5).map((s, i) => (i ? s[0].toLowerCase() + s.slice(1) : s)).join(', ')}.`,
      },
    );
  } else {
    faqs.push(
      {
        id: `${e.slug}-children`,
        q: 'Can children come on a game drive?',
        a: `Yes. Game drives take all ages, with anyone under ${EXPERIENCE_MIN_AGE} accompanied by a parent or guardian. Every guest counts towards the group of up to ${MAX_PARTICIPANTS}.`,
      },
      {
        id: `${e.slug}-vehicle`,
        q: 'Do we share the vehicle with other guests?',
        a: `No. The open safari vehicle and your guide are for your group only.`,
      },
    );
  }

  const addOns = e.hospitality.map(hospitalityBySlug).filter((h) => h !== undefined);
  if (addOns.length) {
    faqs.push({
      id: `${e.slug}-extras`,
      q: `Can we add food or drinks to the ${short}?`,
      a: `Yes, optionally: ${list(addOns.map((h) => `${h.name} (${formatRand(h.pricePp)} per guest)`))}.${e.kind === 'drive' ? ' These follow an afternoon drive.' : ''}`,
    });
  }
  return faqs;
}

export const faqAnswerPlain = (f: Faq): string => (typeof f.a === 'string' ? f.a : f.a.map((p) => (typeof p === 'string' ? p : p.text)).join(''));
