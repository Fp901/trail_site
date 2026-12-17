// verify-experience-pricing.mjs — experience prices, add-on rules and itineraries.
// Run: npx tsx scripts/verify-experience-pricing.mjs
//
// The worked examples are the design spec's own table (17 December 2026). If a price changes on
// purpose, change the data AND these expectations together, with the owner's sign-off.
import {
  EXPERIENCE_PRICE_PP,
  MIN_CHARGE,
  MAX_PARTICIPANTS,
  RESOURCES,
  experiences,
  activityCharge,
  effectivePricePp,
  isValidParticipants,
} from '../src/data/experiences.ts';
import { hospitality, fits, eligibleExperiences } from '../src/data/hospitality.ts';
import { itineraries } from '../src/data/itineraries.ts';

let failures = 0;
const eq = (label, got, want) => {
  if (JSON.stringify(got) !== JSON.stringify(want)) {
    failures++;
    console.error(`  FAIL ${label}: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`);
  }
};

console.log('Base figures');
eq('price per person', EXPERIENCE_PRICE_PP, 795);
eq('minimum charge', MIN_CHARGE, 3180);
eq('max participants', MAX_PARTICIPANTS, 8);
eq('walk resources', RESOURCES.walk, { guides: 2, vehicles: 0 });
eq('drive resources', RESOURCES.drive, { guides: 1, vehicles: 1 });

console.log("The spec's price table");
for (const [n, charge, pp] of [
  [1, 3180, 3180],
  [2, 3180, 1590],
  [3, 3180, 1060],
  [4, 3180, 795],
  [5, 3975, 795],
  [6, 4770, 795],
  [8, 6360, 795],
]) {
  eq(`${n} participants: charge`, activityCharge(n), charge);
  eq(`${n} participants: per person`, effectivePricePp(n), pp);
}

console.log('Participant limits');
eq('0 refused', isValidParticipants(0), false);
eq('9 refused', isValidParticipants(9), false);
eq('2.5 refused', isValidParticipants(2.5), false);
eq('8 allowed', isValidParticipants(8), true);

console.log('Hospitality');
eq('prices', Object.fromEntries(hospitality.map((h) => [h.slug, h.pricePp])), {
  'bush-breakfast': 245,
  sundowners: 195,
  'bush-braai': 395,
});
eq('breakfast fits', eligibleExperiences('bush-breakfast'), ['dawn-wander']);
eq('sundowners fit', eligibleExperiences('sundowners'), ['dusk-wander', 'game-drive']);
eq('braai fits', eligibleExperiences('bush-braai'), ['dusk-wander', 'game-drive']);
eq('breakfast refused on a dusk walk', fits('bush-breakfast', 'dusk-wander'), false);

console.log('Experiences');
eq(
  'periods',
  Object.fromEntries(experiences.map((e) => [e.slug, e.periods])),
  { 'dawn-wander': ['morning'], 'dusk-wander': ['afternoon'], 'game-drive': ['morning', 'afternoon'] },
);
eq('unique slugs', new Set(experiences.map((e) => e.slug)).size, experiences.length);

console.log('Itineraries only use what exists and fits');
for (const it of itineraries) {
  for (const day of it.days) {
    for (const a of day.activities) {
      const exp = experiences.find((e) => e.slug === a.experience);
      if (!exp) {
        failures++;
        console.error(`  FAIL ${it.slug} day ${day.day}: unknown experience ${a.experience}`);
        continue;
      }
      if (!exp.periods.includes(a.period)) {
        failures++;
        console.error(`  FAIL ${it.slug} day ${day.day}: ${a.experience} does not run in the ${a.period}`);
      }
      for (const h of a.hospitality ?? []) {
        if (!fits(h, a.experience)) {
          failures++;
          console.error(`  FAIL ${it.slug} day ${day.day}: ${h} does not fit ${a.experience}`);
        }
      }
    }
    const periods = day.activities.map((a) => a.period);
    if (new Set(periods).size !== periods.length) {
      failures++;
      console.error(`  FAIL ${it.slug} day ${day.day}: two activities in one period`);
    }
  }
  eq(`${it.slug}: days = nights + 1`, it.days.length, it.nights + 1);
}

if (failures) {
  console.error(`\nverify-experience-pricing: ${failures} failure(s)`);
  process.exit(1);
}
console.log('\nverify-experience-pricing: all checks pass');
