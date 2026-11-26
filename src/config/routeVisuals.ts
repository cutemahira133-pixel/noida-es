export interface RouteVisual {
  image: string;
  alt: string;
}

export const SECTOR_VISUALS: Record<string, RouteVisual> = {
  'sector-18': { image: '/images/riya-vip-escorts-sector-18-noida.webp', alt: 'Riya VIP escort in Sector 18 Noida' },
  'sector-62': { image: '/images/priya-vip-escorts-sector-62-noida.webp', alt: 'Priya VIP companion in Sector 62 Noida' },
  'sector-50': { image: '/images/aarohi-vip-escorts-sector-50-noida.webp', alt: 'Aarohi verified call girl in Sector 50 Noida' },
  'sector-137': { image: '/images/alisha-vip-escorts-sector-137-noida.webp', alt: 'Alisha expressway model in Sector 137 Noida' },
  'sector-18-film-city': { image: '/images/chhavi-vip-escorts-sector-18-film-city-noida.webp', alt: 'Chhavi verified companion in Film City Sector 18 Noida' },
  'sector-76-78': { image: '/images/jhanvi-vip-escorts-sector-76-78-noida.webp', alt: 'Jhanvi hotel outcall model in Sector 76-78 Noida' },
  'sector-128': { image: '/images/prachi-vip-escorts-sector-128-noida.webp', alt: 'Prachi discreet companion in Sector 128 Noida' },
  'sector-142': { image: '/images/yamini-vip-escorts-sector-142-noida.webp', alt: 'Yamini Advant corridor model in Sector 142 Noida' },
  'pari-chowk': { image: '/images/ekta-vip-escorts-pari-chowk-noida.webp', alt: 'Ekta verified escort in Pari Chowk Greater Noida' },
  'noida-extension': { image: '/images/kritika-vip-escorts-noida-extension-noida.webp', alt: 'Kritika call girl in Noida Extension' },
  'knowledge-park': { image: '/images/sanya-vip-escorts-knowledge-park-noida.webp', alt: 'Sanya Expo Mart companion in Knowledge Park' },
  'indirapuram': { image: '/images/aashi-vip-escorts-indirapuram-noida.webp', alt: 'Aashi runway companion in Indirapuram' },
  'vaishali': { image: '/images/geet-vip-escorts-vaishali-noida.webp', alt: 'Geet metro hub model in Vaishali' },
  'vasundhara': { image: '/images/lata-vip-escorts-vasundhara-noida.webp', alt: 'Lata verified model in Vasundhara' },
  'crossings-republik': { image: '/images/swati-vip-escorts-crossings-republik-noida.webp', alt: 'Swati GFE partner in Crossings Republik' },
  'kaushambi': { image: '/images/aastha-vip-escorts-kaushambi-noida.webp', alt: 'Aastha Radisson outcall escort in Kaushambi' },
  'mayur-vihar': { image: '/images/gargi-vip-escorts-mayur-vihar-noida.webp', alt: 'Gargi executive companion near Mayur Vihar' },
  'botanical-garden': { image: '/images/leena-adult-escorts-botanical-garden-noida.webp', alt: 'Leena verified companion at Botanical Garden Noida' },
};

export const CATEGORY_VISUALS: Record<string, RouteVisual> = {
  'call-girls': { image: '/images/independent-escorts-sector-18-noida.webp', alt: 'Verified Call Girls in Noida' },
  'vip-escorts': { image: '/images/luxury-call-girls-sector-62-noida.webp', alt: 'VIP Escorts in Noida 5-Star Hotels' },
  'russian-escorts': { image: '/images/vip-russian-escorts-noida-expressway.webp', alt: 'Foreign & Russian Models in Noida' },
  'adult-meetings': { image: '/images/maya-adult-escorts-botanical-garden-noida.webp', alt: 'Discreet Adult Meetings in Noida' },
  'transsexual': { image: '/images/tanya-vip-escorts-sector-18-noida.webp', alt: 'Verified TS Escorts in Noida' },
};

export const PAGE_VISUALS: Record<string, RouteVisual> = {
  '/': { image: '/images/simran-vip-escorts-sector-18-noida.webp', alt: 'Escorts Hub Noida Home Gallery' },
  '/escorts-in-noida/': { image: '/images/high-profile-escorts-sector-137-noida.webp', alt: 'Escorts in Noida Master Hub' },
  '/call-girl-in-noida/': { image: '/images/riya-vip-escorts-sector-18-noida.webp', alt: 'Call Girl in Noida Verified Profiles' },
  '/escorts-service-in-noida/': { image: '/images/ananya-vip-escorts-sector-18-noida.webp', alt: 'Escorts Service in Noida Directory' },
  '/noida-escorts/': { image: '/images/cash-on-delivery-escorts-indirapuram-noida.webp', alt: 'Noida Escorts Rate List & Booking Guide' },
  '/booking/': { image: '/images/hotel-outcall-escorts-pari-chowk-noida.webp', alt: '24/7 Noida Hotel Outcall Booking' },
  '/safety-guide/': { image: '/images/discreet-escorts-sector-128-noida.webp', alt: 'Anti-Scam & Cash on Delivery Safety Guide' },
  '/noida-areas/': { image: '/images/verified-call-girls-greater-noida.webp', alt: '18 Noida & NCR Outcall Sectors' },
  '/gallery/': { image: '/images/pooja-vip-escorts-sector-18-noida.webp', alt: 'HD Real Photos Gallery Noida' },
  '/faq/': { image: '/images/college-girl-escorts-sector-50-noida.webp', alt: 'Noida Escorts Help & FAQs' },
  '/about/': { image: '/images/air-hostess-escorts-botanical-garden-noida.webp', alt: 'About Escorts Hub Noida' },
  '/contact/': { image: '/images/24-7-hotel-outcall-sector-142-noida.webp', alt: '24/7 Concierge Helpline Noida' },
  '/blog/': { image: '/images/top-rated-escorts-vasundhara-noida.webp', alt: 'Noida City Guides & Hotel Journal' },
  '/call-girls/': CATEGORY_VISUALS['call-girls'],
  '/vip-escorts/': CATEGORY_VISUALS['vip-escorts'],
  '/russian-escorts/': CATEGORY_VISUALS['russian-escorts'],
  '/adult-meetings/': CATEGORY_VISUALS['adult-meetings'],
  '/transsexual/': CATEGORY_VISUALS['transsexual'],
};

const BLOG_IMAGE_POOL: string[] = [
  '/images/riya-vip-escorts-sector-18-noida.webp',
  '/images/ananya-vip-escorts-sector-18-noida.webp',
  '/images/priya-vip-escorts-sector-62-noida.webp',
  '/images/aarohi-vip-escorts-sector-50-noida.webp',
  '/images/alisha-vip-escorts-sector-137-noida.webp',
  '/images/vip-russian-escorts-noida-expressway.webp',
  '/images/hotel-outcall-escorts-pari-chowk-noida.webp',
  '/images/luxury-call-girls-sector-62-noida.webp',
  '/images/air-hostess-escorts-botanical-garden-noida.webp',
  '/images/cash-on-delivery-escorts-indirapuram-noida.webp',
  '/images/foreign-models-escorts-knowledge-park-noida.webp',
  '/images/high-profile-escorts-sector-137-noida.webp',
];

export function getSectorVisual(slug?: string): RouteVisual {
  if (slug && SECTOR_VISUALS[slug]) return SECTOR_VISUALS[slug];
  return SECTOR_VISUALS['sector-18'];
}

export function getCategoryVisual(slug?: string): RouteVisual {
  if (slug && CATEGORY_VISUALS[slug]) return CATEGORY_VISUALS[slug];
  return CATEGORY_VISUALS['call-girls'];
}

export function getRouteVisual(href: string): RouteVisual {
  const normalized = href.startsWith('/') ? (href.endsWith('/') ? href : `${href}/`) : `/${href}/`;
  if (PAGE_VISUALS[normalized]) return PAGE_VISUALS[normalized];

  const parts = normalized.split('/').filter(Boolean);
  if (parts[0] === 'area' || parts[0] === 'location') {
    return getSectorVisual(parts[1]);
  }
  if (parts[0] === 'blog' && parts[1]) {
    return { image: getBlogVisual(parts[1]), alt: 'Noida Verified Hospitality Guide' };
  }
  if (parts.length >= 2 && SECTOR_VISUALS[parts[1]]) {
    return getSectorVisual(parts[1]);
  }
  if (CATEGORY_VISUALS[parts[0]]) {
    return getCategoryVisual(parts[0]);
  }
  return PAGE_VISUALS['/'];
}

export function getBlogVisual(slug: string, explicitImage?: string): string {
  if (explicitImage && explicitImage.startsWith('/images/')) return explicitImage;
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = ((hash << 5) - hash + slug.charCodeAt(i)) | 0;
  }
  return BLOG_IMAGE_POOL[Math.abs(hash) % BLOG_IMAGE_POOL.length];
}
