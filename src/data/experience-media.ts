// Photos for the experiences, kept apart from experiences.ts so that file stays plain data the
// Node check scripts can import (image imports only resolve inside the Astro build).
// Stand-ins from the site's own photography until experience-specific shots arrive.
import type { ImageMetadata } from 'astro';
import type { ExperienceSlug } from './experiences';
import dawnImg from '../assets/images/walking-route-3.jpg';
import duskImg from '../assets/images/walking-route-1.jpg';
import driveImg from '../assets/images/lodges/temmincks-giraffe.jpg';
// Landscape photos for the full-width page headers: the card photos for the walks are portrait,
// and cropping them wide cut people's heads off.
import dawnHero from '../assets/images/walking-route-2.jpg';
import duskHero from '../assets/images/rooiberg-dusk-panorama.jpg';

export const experienceMedia: Record<
  ExperienceSlug,
  { image: ImageMetadata; alt: string; hero: ImageMetadata; heroAlt: string }
> = {
  'dawn-wander': {
    image: dawnImg,
    alt: 'A trail guide crouches to point out fresh spoor on the path while guests look on.',
    hero: dawnHero,
    heroAlt: 'Guests following a guide along a footpath through dry Waterberg bushveld, hills on the horizon.',
  },
  'dusk-wander': {
    image: duskImg,
    alt: 'Walkers in single file through a rocky ravine in warm late-afternoon light.',
    hero: duskHero,
    heroAlt: 'The Rooiberg range at dusk, seen across RoiSan Reserve.',
  },
  'game-drive': {
    image: driveImg,
    alt: "A giraffe browsing among the trees beside a thatched chalet at Temminck's Lodge.",
    hero: driveImg,
    heroAlt: "A giraffe browsing among the trees beside a thatched chalet at Temminck's Lodge.",
  },
};
