// Bush hospitality — optional add-ons (CLAUDE.md Part 19; build plan §7.2).
//
// An add-on always belongs to an experience on a booking: it is never sold on its own. When chosen,
// it is charged for EVERY participant on that activity. The server refuses an add-on on an
// activity it does not fit (the `hospitality` list on each experience in experiences.ts is the
// single source of which fits where; `eligible` below is derived from it, never retyped).
//
// Prices are proposed and VAT-inclusive. OPEN 10: menus, inclusions and dietary policy.
// OPEN 3: whether the name "Bush Braai" stays (the copy rules elsewhere prefer "barbeque").
import { experiences, type ExperienceSlug } from './experiences';

export type HospitalitySlug = 'bush-breakfast' | 'sundowners' | 'bush-braai';

export interface HospitalityItem {
  slug: HospitalitySlug;
  name: string;
  pricePp: number; // rand per participant
  summary: string;
  inclusions: string[] | null; // OPEN 10
  dietaryNote: string | null; // OPEN 10
}

export const hospitality: HospitalityItem[] = [
  {
    slug: 'bush-breakfast',
    name: 'Bush Breakfast',
    pricePp: 245,
    summary: 'Breakfast laid out in the bush at the end of your morning walk.',
    inclusions: null,
    dietaryNote: null,
  },
  {
    slug: 'sundowners',
    name: 'Drinks & Sundowners',
    pricePp: 195,
    summary: 'Drinks and light snacks at a viewpoint as the sun goes down.',
    inclusions: null,
    dietaryNote: null,
  },
  {
    slug: 'bush-braai',
    name: 'Bush Braai', // OPEN 3
    pricePp: 395,
    summary: 'A barbeque dinner around the fire under the bush sky.',
    inclusions: null,
    dietaryNote: null,
  },
];

export function hospitalityBySlug(slug: string): HospitalityItem | undefined {
  return hospitality.find((h) => h.slug === slug);
}

// Which experiences an add-on fits, derived from experiences.ts.
export function eligibleExperiences(slug: HospitalitySlug): ExperienceSlug[] {
  return experiences.filter((e) => e.hospitality.includes(slug)).map((e) => e.slug);
}

export function fits(addOn: HospitalitySlug, experience: ExperienceSlug): boolean {
  return eligibleExperiences(addOn).includes(experience);
}
