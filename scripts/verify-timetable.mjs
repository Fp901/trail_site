// verify-timetable.mjs — the seasonal timetable against daylight at Rooiberg, every day of the year.
// Run: npx tsx scripts/verify-timetable.mjs
//
// The rule (CLAUDE.md Part 19.3, build plan §7.4): walks and morning drives start after first light
// (civil dawn, sun 6° below the horizon); walks and afternoon drives finish before sunset. Daylight
// is computed with the standard NOAA sunrise equation for 24.77°S, 27.73°E, SAST (UTC+2, no DST),
// accurate to a minute or two; a 5-minute safety margin is required on every check.
import { seasons, POOL_BY_WEEKDAY, seasonFor } from '../src/data/timetable.ts';

const LAT = -24.77;
const LON = 27.73;
const MARGIN_MIN = 5;
let failures = 0;
const fail = (msg) => {
  failures++;
  console.error('  FAIL ' + msg);
};

const rad = (d) => (d * Math.PI) / 180;
const deg = (r) => (r * 180) / Math.PI;

// Returns minutes after midnight SAST for the sun at `zenith` degrees, rising or setting.
function sunEvent(dayOfYear, rising, zenith) {
  const lngHour = LON / 15;
  const t = dayOfYear + ((rising ? 6 : 18) - lngHour) / 24;
  const M = 0.9856 * t - 3.289;
  let L = M + 1.916 * Math.sin(rad(M)) + 0.02 * Math.sin(rad(2 * M)) + 282.634;
  L = ((L % 360) + 360) % 360;
  let RA = deg(Math.atan(0.91764 * Math.tan(rad(L))));
  RA = ((RA % 360) + 360) % 360;
  RA = (RA + (Math.floor(L / 90) * 90 - Math.floor(RA / 90) * 90)) / 15;
  const sinDec = 0.39782 * Math.sin(rad(L));
  const cosDec = Math.cos(Math.asin(sinDec));
  const cosH = (Math.cos(rad(zenith)) - sinDec * Math.sin(rad(LAT))) / (cosDec * Math.cos(rad(LAT)));
  const H = (rising ? 360 - deg(Math.acos(cosH)) : deg(Math.acos(cosH))) / 15;
  const T = H + RA - 0.06571 * t - 6.622;
  const ut = (((T - lngHour) % 24) + 24) % 24;
  return (((ut + 2) % 24) * 60);
}

const toMin = (hhmm) => Number(hhmm.slice(0, 2)) * 60 + Number(hhmm.slice(3, 5));
const fmt = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(Math.round(m % 60)).padStart(2, '0')}`;

// 1. Seasons cover every month exactly once.
console.log('Seasons cover the year');
const covered = seasons.flatMap((s) => s.months).sort((a, b) => a - b);
if (covered.join(',') !== '1,2,3,4,5,6,7,8,9,10,11,12') fail(`months covered: ${covered.join(',')}`);

// 2. Each season's slots are well-formed and hospitality follows its activity.
console.log('Slots are well-formed');
for (const s of seasons) {
  const { morning: m, afternoon: a } = s;
  for (const [name, slot] of [
    ['morning walk', m.walk],
    ['morning drive', m.drive],
    ['afternoon walk', a.walk],
    ['afternoon drive', a.drive],
    ['braai', a.braai],
  ]) {
    if (toMin(slot.end) <= toMin(slot.start)) fail(`${s.id} ${name}: ends before it starts`);
  }
  if (toMin(m.breakfastUntil) <= toMin(m.walk.end)) fail(`${s.id}: breakfast must follow the morning walk`);
  const afternoonEnd = Math.max(toMin(a.walk.end), toMin(a.drive.end));
  if (toMin(a.sundownersUntil) <= afternoonEnd) fail(`${s.id}: sundowners must follow the afternoon activities`);
  if (a.braai.start !== a.sundownersUntil) fail(`${s.id}: the braai should start as sundowners end`);
  if (toMin(m.breakfastUntil) > toMin(a.drive.start)) fail(`${s.id}: morning overlaps the afternoon`);
}

// 3. Every day of a non-leap year: start after first light, finish before sunset, with margin.
console.log('Every day of the year against daylight (5-minute margin)');
let checked = 0;
for (let doy = 1; doy <= 365; doy++) {
  const date = new Date(Date.UTC(2027, 0, doy));
  const iso = date.toISOString().slice(0, 10);
  const s = seasonFor(iso);
  const firstLight = sunEvent(doy, true, 96);
  const sunset = sunEvent(doy, false, 90.833);
  const earliestStart = Math.min(toMin(s.morning.walk.start), toMin(s.morning.drive.start));
  const latestEnd = Math.max(toMin(s.afternoon.walk.end), toMin(s.afternoon.drive.end));
  if (earliestStart < firstLight + MARGIN_MIN)
    fail(`${iso} (${s.id}): morning starts ${fmt(earliestStart)}, first light ${fmt(firstLight)}`);
  if (latestEnd > sunset - MARGIN_MIN)
    fail(`${iso} (${s.id}): afternoon ends ${fmt(latestEnd)}, sunset ${fmt(sunset)}`);
  checked++;
}
console.log(`  ${checked} days checked`);

// 4. Resource pool sanity: every weekday set, enough guides for at least one walk.
console.log('Resource pool');
for (let d = 1; d <= 7; d++) {
  const p = POOL_BY_WEEKDAY[d];
  if (!p) fail(`weekday ${d} has no pool`);
  else if (p.guides < 2) fail(`weekday ${d}: fewer than 2 guides cannot run a walk`);
}

if (failures) {
  console.error(`\nverify-timetable: ${failures} failure(s)`);
  process.exit(1);
}
console.log('\nverify-timetable: all checks pass');
