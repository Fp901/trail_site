// Photos for the experiences, kept apart from experiences.ts so that file stays plain data the
// Node check scripts can import (image imports only resolve inside the Astro build).
// Stand-ins from the site's own photography until experience-specific shots arrive.
import type { ImageMetadata } from 'astro';
import type { ExperienceSlug } from './experiences';
import dawnImg from '../assets/images/walking-route-3.jpg';
import duskImg from '../assets/images/walking-route-1.jpg';
import driveImg from '../assets/images/lodges/temmincks-giraffe.jpg';

export const experienceMedia: Record<ExperienceSlug, { image: ImageMetadata; alt: string }> = {
  'dawn-wander': {
    image: dawnImg,
    alt: 'A trail guide crouches to point out fresh spoor on the path while guests look on.',
  },
  'dusk-wander': {
    image: duskImg,
    alt: 'Walkers in single file through a rocky ravine in warm late-afternoon light.',
  },
  'game-drive': {
    image: driveImg,
    alt: "A giraffe browsing among the trees beside a thatched chalet at Temminck's Lodge.",
  },
};
