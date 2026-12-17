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
// OPEN 4: final spelling (Temminck's Lodge or Temminck's; Oukraal or Ou Kraal). Current site
// spelling is used until decided. OPEN 5: Tented Camp profile and photo. OPEN 6: all four URLs.
import type { ImageMetadata } from 'astro';

import temminckImg from '../assets/images/temmnicks-hero.jpg';
import oukraalImg from '../assets/images/oukraal-hero.jpg';
import rustwoodImg from '../assets/images/rustwood-lodge-hero.jpg';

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
  },
  {
    slug: 'tented-camp',
    name: 'Tented Camp',
    profile: '', // OPEN 5
    image: null, // OPEN 5
    alt: '',
    bookingUrl: null,
    referralTag: 'rooibergwander',
    published: false, // hidden until its profile, photo and link arrive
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
