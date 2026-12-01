import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { BRAND, CONTACT } from '@/config/site';
import SchemaReviewMarkup from '@/components/common/SchemaReviewMarkup';
import GeoSeoEngine from '@/components/common/GeoSeoEngine';

interface SEOProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: 'website' | 'article';
  schema?: object | object[];
  breadcrumbs?: { name: string; url: string }[];
  keywords?: string;
  noIndex?: boolean;
}

const defaultImage = BRAND.ogImage;

function trimAtWord(text: string, maxLen: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const cut = clean.slice(0, maxLen);
  const lastSpace = cut.lastIndexOf(' ');
  return (lastSpace > maxLen * 0.6 ? cut.slice(0, lastSpace) : cut).trim();
}

const SEO: React.FC<SEOProps> = ({
  title,
  description,
  image = defaultImage,
  url,
  type = 'website',
  schema,
  breadcrumbs,
  keywords,
  noIndex = false,
}) => {
  const location = useLocation();
  const cleanPath = location.pathname.endsWith('/') ? location.pathname : `${location.pathname}/`;
  const rawCanonical = url ? url.split('#')[0].split('?')[0] : `${BRAND.domain}${cleanPath}`;
  const canonical = rawCanonical.endsWith('/') ? rawCanonical : `${rawCanonical}/`;
  const fullTitle = trimAtWord(title || 'Call Girl Noida & Escorts Service Noida — Real Photo COD', 65);
  const fullDesc = trimAtWord(
    description ||
      'Verified Call Girl Noida & Escorts Service Noida with real photos. 20-min hotel outcall across Sector 18, 62 & Expressway. Cash on Delivery COD. Zero advance!',
    160
  );

  useEffect(() => {
    // ── Title ─────────────────────────────────────────────────
    document.title = fullTitle;

    // ── Helper ────────────────────────────────────────────────
    const setMeta = (name: string, content: string, attr: string = 'name') => {
      let el = document.querySelector(`meta[${attr}="${name}"]`);
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute('content', content);
    };

    const setLink = (rel: string, href: string) => {
      let el = document.querySelector(`link[rel="${rel}"]`);
      if (!el) {
        el = document.createElement('link');
        el.setAttribute('rel', rel);
        document.head.appendChild(el);
      }
      el.setAttribute('href', href);
    };

    // ── Standard SEO ──────────────────────────────────────────
    setMeta('description', fullDesc);
    if (keywords) setMeta('keywords', keywords);
    setMeta('robots', noIndex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1');
    setLink('canonical', canonical);

    // ── Open Graph ────────────────────────────────────────────
    setMeta('og:title', fullTitle, 'property');
    setMeta('og:description', fullDesc, 'property');
    setMeta('og:type', type, 'property');
    setMeta('og:url', canonical, 'property');
    setMeta('og:image', image, 'property');
    setMeta('og:image:width', '1200', 'property');
    setMeta('og:image:height', '630', 'property');
    setMeta('og:site_name', BRAND.name, 'property');
    setMeta('og:locale', 'en_IN', 'property');

    // ── Twitter Card ──────────────────────────────────────────
    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', fullTitle);
    setMeta('twitter:description', fullDesc);
    setMeta('twitter:image', image);

    // ── Breadcrumb Schema ─────────────────────────────────────
    const removeSchema = (id: string) => {
      const existing = document.getElementById(id);
      if (existing) existing.remove();
    };

    removeSchema('seo-breadcrumb-schema');
    if (breadcrumbs && breadcrumbs.length > 0) {
      const filteredBreadcrumbs = breadcrumbs.filter(
        (b) => b.name.toLowerCase() !== 'home' && b.url !== '/' && b.url !== `${BRAND.domain}/` && b.url !== BRAND.domain
      );
      const bcList = [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${BRAND.domain}/` },
        ...filteredBreadcrumbs.map((b, i) => {
          let itemUrl = b.url;
          if (!itemUrl.startsWith('http')) {
            const sub = itemUrl.startsWith('/') ? itemUrl : `/${itemUrl}`;
            itemUrl = `${BRAND.domain}${sub.endsWith('/') ? sub : `${sub}/`}`;
          } else if (!itemUrl.endsWith('/')) {
            itemUrl = `${itemUrl}/`;
          }
          return {
            '@type': 'ListItem',
            position: i + 2,
            name: b.name,
            item: itemUrl,
          };
        }),
      ];
      const bcSchema = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: bcList,
      };
      const script = document.createElement('script');
      script.id = 'seo-breadcrumb-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(bcSchema);
      document.head.appendChild(script);
    }

    // ── Custom Schema ─────────────────────────────────────────
    removeSchema('seo-page-schema');
    if (schema) {
      removeSchema('static-page-schema');
      const payload =
        !Array.isArray(schema) && typeof schema === 'object' && '@graph' in schema
          ? schema
          : {
              '@context': 'https://schema.org',
              '@graph': Array.isArray(schema) ? schema : [schema],
            };
      const script = document.createElement('script');
      script.id = 'seo-page-schema';
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(payload);
      document.head.appendChild(script);
    }

    return () => {
      removeSchema('seo-breadcrumb-schema');
      removeSchema('seo-page-schema');
    };
  }, [fullTitle, fullDesc, canonical, image, type, schema, breadcrumbs, keywords, noIndex]);

  return (
    <>
      <SchemaReviewMarkup />
      <GeoSeoEngine />
    </>
  );
};

export default SEO;
