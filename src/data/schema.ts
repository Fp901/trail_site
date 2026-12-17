// JSON-LD builders (Part 8.8 / 10.4). Emitted via Seo.astro. Only our own serialized
// data is ever passed to set:html (Part 11.3). Keep values faithful — no invented facts.
import { site } from './site';

const ORG_ID = `${site.canonicalUrl}/#organization`;

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': ORG_ID,
  name: site.name,
  // legalName intentionally omitted — the registered company is being formed and its formal
  // name is not yet known (no invented facts; add legalName once confirmed).
  url: site.canonicalUrl,
  description: site.defaultDescription,
  areaServed: 'Waterberg, Limpopo, South Africa',
  // The brand's other official pages, so search engines treat them and the site as one entity.
  sameAs: [site.googleBusinessUrl, site.social.instagram, site.social.facebook].filter(Boolean),
  address: {
    '@type': 'PostalAddress',
    addressRegion: 'Limpopo',
    addressCountry: 'ZA',
  },
};

export function webPageSchema(opts: { path: string; name: string; description: string }) {
  const url = new URL(opts.path, site.canonicalUrl).href;
  return {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: opts.name,
    description: opts.description,
    inLanguage: site.locale,
    isPartOf: { '@type': 'WebSite', name: site.name, url: site.canonicalUrl },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: new URL(it.path, site.canonicalUrl).href,
    })),
  };
}

// Offer — Part 8.8. Public rate in ZAR. No VAT is charged; price is the full amount.
export function offerSchema(opts: { price: number; name: string; description?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Offer',
    name: opts.name,
    price: opts.price,
    priceCurrency: 'ZAR',
    description: opts.description,
    availability: 'https://schema.org/InStock',
    areaServed: 'Waterberg, Limpopo, South Africa',
    seller: { '@id': ORG_ID },
  };
}

// FAQPage — Part 10.4. Google deprecated the FAQ rich result, but Bing/AI still parse this and
// it is harmless to rankings. Answers must be plain text (no HTML).
export function faqPageSchema(items: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: it.a },
    })),
  };
}

// TouristAttraction — one per sanctuary (Part 8.8). Strong entity signal; no Google rich result.
export function touristAttractionSchema(opts: { name: string; description: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    name: opts.name,
    description: opts.description,
    address: {
      '@type': 'PostalAddress',
      addressRegion: 'Limpopo',
      addressCountry: 'ZA',
    },
    isPartOf: { '@id': ORG_ID },
  };
}

// RoiSan Reserve as a place (Part 19; plan §11): the entity the experiences sit in.
export const touristDestinationSchema = {
  '@context': 'https://schema.org',
  '@type': 'TouristDestination',
  '@id': `${site.canonicalUrl}/discover-roisan#destination`,
  name: 'RoiSan Reserve',
  description:
    'A private, malaria-free Big Five reserve of about 15,000 ha near Rooiberg in the Waterberg, Limpopo, about 2.5 hours from OR Tambo International Airport.',
  url: `${site.canonicalUrl}/discover-roisan`,
  touristType: ['Guided bush walks', 'Game drives', 'Birding'],
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Rooiberg',
    addressRegion: 'Limpopo',
    addressCountry: 'ZA',
  },
};

// One guided experience with its per-person Offer (Part 19; plan §6.4). The minimum charge is
// stated in the description rather than modelled, since schema.org has no clean field for it.
export function experienceTripSchema(opts: {
  slug: string;
  name: string;
  description: string;
  kind: 'walk' | 'drive';
  pricePp: number;
  minChargeText: string;
}) {
  const url = `${site.canonicalUrl}/experiences/${opts.slug}`;
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    '@id': `${url}#trip`,
    name: opts.name,
    description: opts.description,
    url,
    touristType: opts.kind === 'walk' ? ['Guided bush walk', 'Walking safari'] : ['Game drive', 'Wildlife viewing'],
    provider: { '@id': ORG_ID },
    itinerary: { '@id': `${site.canonicalUrl}/discover-roisan#destination` },
    offers: {
      '@type': 'Offer',
      price: opts.pricePp,
      priceCurrency: 'ZAR',
      description: `Per person, VAT included. ${opts.minChargeText}`,
      availability: 'https://schema.org/InStock',
      url: `${site.canonicalUrl}/book`,
      seller: { '@id': ORG_ID },
    },
  };
}

// A partner lodge (Part 19; plan §6.5). Its own site is its url; we never state rates or rooms.
export function lodgingBusinessSchema(opts: { name: string; description: string; url: string | null }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    name: opts.name,
    description: opts.description,
    ...(opts.url ? { url: opts.url } : {}),
    containedInPlace: { '@id': `${site.canonicalUrl}/discover-roisan#destination` },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Rooiberg',
      addressRegion: 'Limpopo',
      addressCountry: 'ZA',
    },
  };
}

// BlogPosting for one published article on /blog (CLAUDE.md Part 18, migration 0025). Built only
// from the article's own published fields; the publisher is the Organization above.
export function blogPostingSchema(opts: { path: string; headline: string; description: string; datePublished: string; image?: string }) {
  const url = new URL(opts.path, site.canonicalUrl).href;
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    mainEntityOfPage: url,
    url,
    headline: opts.headline,
    description: opts.description,
    datePublished: opts.datePublished,
    dateModified: opts.datePublished,
    inLanguage: site.locale,
    ...(opts.image ? { image: new URL(opts.image, site.canonicalUrl).href } : {}),
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    isPartOf: { '@id': `${new URL('/blog', site.canonicalUrl).href}#blog` },
  };
}

// The blog itself, listing its articles.
export function blogSchema(opts: { description: string; posts: { path: string; headline: string; datePublished: string }[] }) {
  const url = new URL('/blog', site.canonicalUrl).href;
  return {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    '@id': `${url}#blog`,
    url,
    name: `${site.name} blog`,
    description: opts.description,
    inLanguage: site.locale,
    publisher: { '@id': ORG_ID },
    blogPost: opts.posts.map((p) => ({
      '@type': 'BlogPosting',
      headline: p.headline,
      url: new URL(p.path, site.canonicalUrl).href,
      datePublished: p.datePublished,
    })),
  };
}
