// Accommodation partners — Where to Stay (CLAUDE.md Part 19; build plan §6.5).
//
// Rooiberg Wander does not sell accommodation. Each lodge is booked and paid for on its own site;
// this file holds only what the directory shows and the outbound link. No rates, no room counts,
// no availability: those are each owner's business and would go stale here.
//
// A partner card renders only when `published` is true, and its booking link only when
// `bookingUrl` is set, so a missing detail never produces a dead link. Outbound links open in a
// new tab and carry `referralTag` so each lodge's referrals can be counted (lodge_click event).
//
// Spelling: Temminck's Lodge and Oukraal, as on the original site (owner, 17 December 2026).
// OPEN 5: Tented Camp profile and photo; it shows a labelled placeholder until they arrive.
// OPEN 6: all four booking URLs; cards say "booking link coming soon" until then.
import type { ImageMetadata } from 'astro';

import temminckImg from '../assets/images/temmnicks-hero.jpg';
import oukraalImg from '../assets/images/oukraal-hero.jpg';
import rustwoodImg from '../assets/images/rustwood-lodge-hero.jpg';
// Stand-in for Tented Camp until its own photo arrives (OPEN 5): a reserve landscape, not the camp.
import tentedCampStandIn from '../assets/images/rooiberg-dusk-panorama.jpg';

export type PartnerSlug = 'temmincks-lodge' | 'tented-camp' | 'oukraal' | 'rustwood';

export interface Partner {
  slug: PartnerSlug;
  name: string;
  profile: string; // two or three sentences, no rates
  image: ImageMetadata | null;
  alt: string;
  bookingUrl: string | null; // OPEN 6
  referralTag: string; // appended as ?ref= where the lodge's site accepts it
  published: boolean;
  // True while the profile and photo are stand-ins; the card says so, so a guest never mistakes
  // the stand-in photo for the lodge.
  placeholder: boolean;
}

export const partners: Partner[] = [
  {
    slug: 'temmincks-lodge',
    name: "Temminck's Lodge",
    profile:
      'A comfortable, established safari lodge low in the Waterberg valley, with thatched cottages set among the trees and a pool beside the lapa.',
    image: temminckImg,
    alt: "The thatched main lodge at Temminck's Lodge, at the foot of the Rooiberg.",
    bookingUrl: null,
    referralTag: 'rooibergwander',
    published: true,
    placeholder: false,
  },
  {
    slug: 'tented-camp',
    name: 'Tented Camp',
    // OPEN 5: placeholder profile and stand-in photo (owner, 17 December 2026).
    profile:
      'A tented camp in RoiSan Reserve. Its full profile and photographs are on their way.',
    image: tentedCampStandIn,
    alt: 'The Rooiberg range at dusk, seen across RoiSan Reserve. A stand-in photograph, not the camp.',
    bookingUrl: null,
    referralTag: 'rooibergwander',
    published: true,
    placeholder: true,
  },
  {
    slug: 'oukraal',
    name: 'Oukraal',
    profile:
      'A private bush lodge deep in the thick Limpopo bushveld, with a garden pool, a fire-side lapa and a hide overlooking a wetland.',
    image: oukraalImg,
    alt: 'The entrance to Oukraal, a private bush lodge in the Limpopo bushveld.',
    bookingUrl: null,
    referralTag: 'rooibergwander',
    published: true,
    placeholder: false,
  },
  {
    slug: 'rustwood',
    name: 'Rustwood',
    profile:
      'The highest of the lodges, up on the ridges with long views across the Waterberg and a pool that faces north over the range.',
    image: rustwoodImg,
    alt: "The thatched entrance to Rustwood's main lodge, overlooking the Waterberg.",
    bookingUrl: null,
    referralTag: 'rooibergwander',
    published: true,
    placeholder: false,
  },
];

export const publishedPartners = (): Partner[] => partners.filter((p) => p.published);

export function partnerBySlug(slug: string): Partner | undefined {
  return partners.find((p) => p.slug === slug);
}

// The outbound link with the referral tag, or null when the lodge has not supplied a URL yet.
export function partnerBookingHref(p: Partner): string | null {
  if (!p.bookingUrl) return null;
  const url = new URL(p.bookingUrl);
  url.searchParams.set('ref', p.referralTag);
  return url.href;
}
