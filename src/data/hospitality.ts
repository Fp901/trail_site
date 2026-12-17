// Bush hospitality — optional add-ons (CLAUDE.md Part 19; build plan §7.2).
//
// An add-on always belongs to an experience on a booking: it is never sold on its own. When chosen,
// it is charged for EVERY participant on that activity. The server refuses an add-on on an
// activity it does not fit (the `hospitality` list on each experience in experiences.ts is the
// single source of which fits where; `eligible` below is derived from it, never retyped).
//
// Prices are proposed and VAT-inclusive. OPEN 10: menus, inclusions and dietary policy.
// "Bush Braai" is kept as the product name (owner, 17 December 2026).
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
    name: 'Bush Braai',
    pricePp: 395,
    summary: 'Dinner cooked over the coals around the fire, under the bush sky.',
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

// When an add-on is served, inferred from the single-period experiences it fits (the Dawn Wander
// is morning only, the Dusk Wander afternoon only), so a drive that runs both is named by period.
export function hospitalityPeriod(slug: HospitalitySlug): 'morning' | 'afternoon' | null {
  const single = experiences.filter((e) => e.hospitality.includes(slug) && e.periods.length === 1);
  return single[0]?.periods[0] ?? null;
}

// "Goes with the Dusk Wander or an afternoon game drive", in sentence case, from the data.
export function goesWith(slug: HospitalitySlug): string {
  const period = hospitalityPeriod(slug);
  const names = experiences
    .filter((e) => e.hospitality.includes(slug))
    .map((e) =>
      e.periods.length > 1 && period ? `${period === 'afternoon' ? 'an' : 'a'} ${period} ${e.kind === 'drive' ? 'game drive' : 'walk'}` : `the ${e.name.replace(/^The /, '')}`,
    );
  const list = names.length > 1 ? `${names.slice(0, -1).join(', ')} or ${names.at(-1)}` : names[0];
  return `Goes with ${list}`;
}
