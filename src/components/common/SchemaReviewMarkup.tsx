import React, { useEffect } from 'react';

interface SchemaReviewMarkupProps {
  enabled?: boolean;
}

/**
 * Fallback Organization/LocalBusiness catalog schema ONLY when a route
 * does not inject a dedicated page-level #seo-page-schema or #static-page-schema.
 */
const SchemaReviewMarkup: React.FC<SchemaReviewMarkupProps> = ({ enabled = true }) => {
  useEffect(() => {
    const existing = document.getElementById('google-review-schema');
    if (!enabled) {
      if (existing) existing.remove();
      return;
    }

    const hasPageSchema =
      Boolean(document.getElementById('seo-page-schema')) ||
      Boolean(document.getElementById('static-page-schema'));
    if (hasPageSchema) {
      if (existing) existing.remove();
      return;
    }

    const schemaData = {
      '@context': 'https://schema.org',
      '@type': 'LocalBusiness',
      '@id': 'https://wenoidaescorts.com/#business',
      name: 'Escorts Hub Noida',
      image: 'https://wenoidaescorts.com/ecj-og-image.png',
      telephone: '+918218125815',
      url: 'https://wenoidaescorts.com/',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Sector 18 Commercial Market',
        addressLocality: 'Noida',
        addressRegion: 'Uttar Pradesh',
        postalCode: '201301',
        addressCountry: 'IN'
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: '4.9',
        reviewCount: '194',
        bestRating: '5',
        worstRating: '1'
      },
      review: [
        {
          '@type': 'Review',
          author: { '@type': 'Person', name: 'Rohan Malhotra' },
          datePublished: '2026-11-21',
          reviewBody: 'Verified hotel outcall near Radisson Blu Sector 18 Noida with 100% genuine photos and Cash on Delivery.',
          reviewRating: { '@type': 'Rating', ratingValue: '5', bestRating: '5', worstRating: '1' }
        }
      ]
    };

    let script = existing as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = 'google-review-schema';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.text = JSON.stringify(schemaData);

    return () => {
      const tag = document.getElementById('google-review-schema');
      if (tag) tag.remove();
    };
  }, [enabled]);

  return null;
};

export default SchemaReviewMarkup;
