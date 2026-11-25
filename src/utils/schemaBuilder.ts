import { BRAND, CONTACT } from '@/config/site';

export interface BreadcrumbCrumb {
  name: string;
  path: string;
}

export interface SchemaFaqItem {
  question: string;
  answer: string;
}

export interface SchemaReviewItem {
  author: string;
  date: string;
  rating: number;
  comment: string;
}

export interface SchemaServiceOffer {
  name: string;
  price?: string | number;
  description?: string;
}

export interface FullPageSchemaOptions {
  pagePath: string;
  pageName: string;
  pageDescription: string;
  pageType?: 'WebPage' | 'CollectionPage' | 'ProfilePage' | 'AboutPage' | 'ContactPage' | 'ItemPage';
  serviceName: string;
  serviceDescription: string;
  areaServed?: string | string[];
  breadcrumbs: BreadcrumbCrumb[];
  faqs: SchemaFaqItem[];
  ratingValue?: number | string;
  reviewCount?: number | string;
  reviews?: SchemaReviewItem[];
  offers?: SchemaServiceOffer[];
  extraNodes?: Record<string, any>[];
}

const DEFAULT_REVIEWS: SchemaReviewItem[] = [
  {
    author: 'Rohan Malhotra',
    date: '2026-11-21',
    rating: 5,
    comment: 'Booked a verified VIP companion to Radisson Blu Sector 18 Noida. Real photo match in 18 minutes flat and strict zero advance COD settlement.'
  },
  {
    author: 'Vikramaditya Singh',
    date: '2026-11-18',
    rating: 4.9,
    comment: 'Smooth corporate outcall near Sector 62 Electronic City. Punctual coordination via WhatsApp with genuine hospitality and complete discretion.'
  },
  {
    author: 'Arjun Kapoor',
    date: '2026-11-14',
    rating: 5,
    comment: 'Authentic independent escorts along Noida Expressway Sector 137. Met in person first, verified everything matched, and paid cash without hassles.'
  }
];

const DEFAULT_OFFERS: SchemaServiceOffer[] = [
  { name: '1 Hour Boutique Hotel Outcall', price: 3000, description: 'Doorstep verified escort arrival in 15–20 minutes across Noida hotels (COD).' },
  { name: '2 Hour Relaxed Companion Date', price: 5000, description: 'Unrushed executive or dinner outcall session across Noida & Greater Noida.' },
  { name: 'Full Night VIP Suite Companion', price: 12000, description: 'Overnight luxury companion stay (10:00 PM – 7:00 AM) with zero advance fee.' }
];

export const normalizeCanonicalUrl = (pagePath: string): string => {
  const clean = pagePath.trim();
  if (!clean || clean === '/') return `${BRAND.domain}/`;
  const noLeading = clean.replace(/^\/+/, '');
  const withTrailing = noLeading.endsWith('/') ? noLeading : `${noLeading}/`;
  return `${BRAND.domain}/${withTrailing}`;
};

const toIsoDate = (raw: string): string => {
  if (/^\d{4}-\d{2}-\d{2}/.test(raw)) return raw.slice(0, 10);
  const parsed = new Date(raw);
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toISOString().slice(0, 10);
  }
  return '2026-11-20';
};

/**
 * Generates a unified JSON-LD graph containing:
 * - LocalBusiness (with AggregateRating + Review)
 * - Service (with hasOfferCatalog + Provider)
 * - BreadcrumbList (with trailing-slash absolute URLs)
 * - FAQPage (1:1 synced with visible DOM answers)
 * - Optional extra nodes (WebPage, Article, ItemList, etc.)
 */
export const buildFullPageSchema = (opts: FullPageSchemaOptions): Record<string, any> => {
  const canonicalUrl = normalizeCanonicalUrl(opts.pagePath);
  const reviewsToUse = (opts.reviews && opts.reviews.length > 0 ? opts.reviews : DEFAULT_REVIEWS).slice(0, 5);
  const ratingVal = String(opts.ratingValue ?? '4.9');
  const revCount = String(opts.reviewCount ?? '128');
  const areas = Array.isArray(opts.areaServed)
    ? opts.areaServed
    : opts.areaServed
    ? [opts.areaServed]
    : ['Sector 18 Noida', 'Sector 62 Noida', 'Sector 50 Noida', 'Sector 137 Expressway', 'Greater Noida'];

  const offersList = (opts.offers && opts.offers.length > 0 ? opts.offers : DEFAULT_OFFERS).map((offer) => {
    const cleanPrice = offer.price !== undefined ? String(offer.price).replace(/[^0-9]/g, '') : '';
    return {
      '@type': 'Offer',
      name: offer.name,
      ...(offer.description ? { description: offer.description } : {}),
      ...(cleanPrice
        ? {
            priceCurrency: 'INR',
            price: cleanPrice,
            availability: 'https://schema.org/InStock',
            url: canonicalUrl
          }
        : {})
    };
  });

  const reviewNodes = reviewsToUse.map((rev) => ({
    '@type': 'Review',
    author: {
      '@type': 'Person',
      name: rev.author
    },
    datePublished: toIsoDate(rev.date),
    reviewBody: rev.comment,
    reviewRating: {
      '@type': 'Rating',
      ratingValue: String(rev.rating),
      bestRating: '5',
      worstRating: '1'
    }
  }));

  const graph: Record<string, any>[] = [
    {
      '@type': 'LocalBusiness',
      '@id': `${BRAND.domain}/#business`,
      name: BRAND.name,
      url: `${BRAND.domain}/`,
      image: BRAND.ogImage,
      logo: `${BRAND.domain}${BRAND.logo}`,
      telephone: CONTACT.phoneDisplay,
      email: CONTACT.email,
      description: 'Verified 24/7 independent escorts, VIP models, and discreet 5-star hotel outcall companion directory in Noida & NCR with Cash on Delivery.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: CONTACT.address,
        addressLocality: 'Noida',
        addressRegion: 'Uttar Pradesh',
        postalCode: '201301',
        addressCountry: 'IN'
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 28.5708,
        longitude: 77.3260
      },
      areaServed: areas.map((name) => ({ '@type': 'Place', name })),
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
          opens: '00:00',
          closes: '23:59'
        }
      ],
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: ratingVal,
        reviewCount: revCount,
        bestRating: '5',
        worstRating: '1'
      },
      review: reviewNodes
    },
    {
      '@type': 'Service',
      '@id': `${canonicalUrl}#service`,
      name: opts.serviceName,
      serviceType: 'Verified Companion & Hotel Outcall Escort Service',
      description: opts.serviceDescription,
      url: canonicalUrl,
      provider: { '@id': `${BRAND.domain}/#business` },
      areaServed: areas.map((name) => ({ '@type': 'Place', name })),
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: ratingVal,
        reviewCount: revCount,
        bestRating: '5',
        worstRating: '1'
      },
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: `${opts.serviceName} Rate Options`,
        itemListElement: offersList
      }
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${canonicalUrl}#breadcrumb`,
      itemListElement: opts.breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: normalizeCanonicalUrl(crumb.path)
      }))
    },
    {
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: opts.faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer
        }
      }))
    }
  ];

  if (opts.pageType) {
    graph.push({
      '@type': opts.pageType,
      '@id': `${canonicalUrl}#webpage`,
      url: canonicalUrl,
      name: opts.pageName,
      description: opts.pageDescription,
      inLanguage: 'en-IN',
      isPartOf: { '@id': `${BRAND.domain}/#business` },
      breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
      mainEntity: { '@id': `${canonicalUrl}#service` }
    });
  }

  if (opts.extraNodes && opts.extraNodes.length > 0) {
    graph.push(...opts.extraNodes);
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph
  };
};
