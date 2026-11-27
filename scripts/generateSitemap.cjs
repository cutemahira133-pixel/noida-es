const fs = require('fs');
const path = require('path');

const DOMAIN = 'https://wenoidaescorts.com';
const BRAND = 'Escorts Hub Noida';
const PHONE = '+91 8218125815';
const categories = ['call-girls', 'vip-escorts', 'russian-escorts', 'transsexual', 'adult-meetings'];
const localities = [
  'sector-18', 'sector-62', 'sector-50', 'sector-137', 'sector-18-film-city',
  'sector-76-78', 'sector-128', 'sector-142', 'pari-chowk', 'noida-extension',
  'knowledge-park', 'indirapuram', 'vaishali', 'vasundhara', 'crossings-republik',
  'kaushambi', 'mayur-vihar', 'botanical-garden'
];

const urls = new Map();
const add = (route, priority, changefreq) => urls.set(`${DOMAIN}/${route}`.replace(/([^:]\/\/)\/+/, '$1'), { priority, changefreq });

[
  ['', '1.0', 'daily'],
  ['escorts-in-noida', '1.0', 'daily'],
  ['call/girl/in/noida', '1.0', 'daily'],
  ['noida-escorts', '1.0', 'daily'],
  ['gallery', '0.85', 'daily'],
  ['about', '0.7', 'monthly'], ['contact', '0.8', 'monthly'],
  ['booking', '0.9', 'daily'],
  ['faq', '0.8', 'weekly'], ['safety-guide', '0.8', 'weekly'],
  ['noida-areas', '0.85', 'weekly'],
  ['blog', '0.85', 'daily']
].forEach(([route, priority, changefreq]) => add(route, priority, changefreq));

const { BLOGS: ALL_BLOGS } = require('./blogData.cjs');
const { getReleasedBlogs } = require('./blogFilter.cjs');
const includeScheduled = process.argv.includes('--include-scheduled') || process.env.INCLUDE_SCHEDULED_BLOGS === 'true';
const BLOGS = getReleasedBlogs(ALL_BLOGS, new Date(), includeScheduled);
// Add only currently released blog URLs to sitemap (future scheduled drip articles unlock automatically on cron builds)
BLOGS.forEach((blog) => add(`blog/${blog.slug}`, '0.85', 'daily'));

categories.forEach((category) => {
  add(category, category === 'call-girls' ? '0.95' : '0.85', 'daily');
  localities.forEach((locality) => add(`${category}/${locality}`, '0.85', 'daily'));
});

// Dedicated Hyperlocal Area Guides
localities.forEach((locality) => {
  add(`area/${locality}`, '0.9', 'daily');
});

const today = new Date().toISOString().split('T')[0];
const nowIso = new Date().toISOString();
const nowRfc822 = new Date().toUTCString();

const body = [...urls.entries()].map(([url, meta]) => `  <url><loc>${url.endsWith('/') ? url : `${url}/`}</loc><lastmod>${today}</lastmod><changefreq>${meta.changefreq}</changefreq><priority>${meta.priority}</priority></url>`).join('\n');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;

const publicPath = path.join(__dirname, '..', 'public', 'sitemap.xml');
fs.writeFileSync(publicPath, sitemap, 'utf8');

const distDir = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distDir)) {
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap, 'utf8');
}

console.log(`Generated sitemap with ${urls.size} canonical URLs (lastmod: ${today}).`);

// Generate Dedicated Profile Sitemap for 100 Verified Profiles
try {
  const { CLASSIFIED_ADS } = require('./portalData.cjs');
  const profileUrls = new Map();
  CLASSIFIED_ADS.forEach((ad) => {
    const pUrl = `${DOMAIN}/${ad.categorySlug}/${ad.localitySlug}/${ad.slug}/`;
    profileUrls.set(pUrl, { priority: '0.8', changefreq: 'weekly' });
  });
  const profileBody = [...profileUrls.entries()].map(([url, meta]) => `  <url><loc>${url}</loc><lastmod>${today}</lastmod><changefreq>${meta.changefreq}</changefreq><priority>${meta.priority}</priority></url>`).join('\n');
  const profileSitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${profileBody}\n</urlset>\n`;
  fs.writeFileSync(path.join(__dirname, '..', 'public', 'sitemap-profiles.xml'), profileSitemap, 'utf8');
  if (fs.existsSync(distDir)) {
    fs.writeFileSync(path.join(distDir, 'sitemap-profiles.xml'), profileSitemap, 'utf8');
  }
  console.log(`Generated profile sitemap with ${profileUrls.size} verified profiles (lastmod: ${today}).`);
} catch (e) {
  console.warn('Profile sitemap generation warning:', e.message);
}

// Escape XML entities safely
const escXml = (s) => String(s || '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&apos;');

// Generate Clean Noida RSS 2.0 & Atom Feeds (Zero Legacy Jaipur URLs)
const feedEntries = [
  {
    title: 'Call Girl Noida | Escorts Service Noida — Real Photo COD',
    url: `${DOMAIN}/`,
    desc: `Verified Call Girl Noida & Escorts Service Noida with 100% real photos, 20-min 5-star hotel outcall across Sector 18, 62 & Expressway, and Cash on Delivery. Call ${PHONE}.`
  },
  {
    title: 'Call Girl in Noida | Verified 24/7 Real Photo COD Outcall',
    url: `${DOMAIN}/call/girl/in/noida/`,
    desc: `Genuine Call Girl in Noida with real photos and 20-min hotel outcall across Sector 18, 62 & Expressway. Zero advance Cash on Delivery.`
  },
  {
    title: 'Call Girls Directory in Noida — All 18 Sectors',
    url: `${DOMAIN}/call-girls/`,
    desc: `Browse photo-verified independent call girls across all 18 Noida & NCR sectors with 24/7 doorstep delivery.`
  },
  {
    title: 'VIP Escorts in Noida — Elite Models & 5-Star Hotel Outcall',
    url: `${DOMAIN}/vip-escorts/`,
    desc: `Elite VIP models, air hostesses, and corporate companions for 5-star hotel outcalls in Noida with zero advance deposit.`
  },
  {
    title: 'Russian Escorts in Noida — Foreign Models & VIP Companions',
    url: `${DOMAIN}/russian-escorts/`,
    desc: `Verified Russian and European models residing in Noida & NCR available for 24/7 luxury hotel outcall visits.`
  },
  ...BLOGS.slice(0, 20).map((b) => ({
    title: b.metaTitle || b.title,
    url: `${DOMAIN}/blog/${b.slug}/`,
    desc: b.metaDescription || b.excerpt
  }))
];

const rssItems = feedEntries.map((e) => `    <item>
      <title>${escXml(e.title)}</title>
      <link>${escXml(e.url)}</link>
      <guid>${escXml(e.url)}</guid>
      <pubDate>${nowRfc822}</pubDate>
      <description>${escXml(e.desc)}</description>
    </item>`).join('\n');

const rssXml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escXml(BRAND)} - Verified Escorts in Noida &amp; NCR Directory</title>
    <link>${DOMAIN}/</link>
    <description>Premier verified classifieds portal for independent escorts, call girls, and VIP companions across Sector 18, Sector 62, Greater Noida &amp; Expressway (201301).</description>
    <language>en-IN</language>
    <lastBuildDate>${nowRfc822}</lastBuildDate>
    <atom:link href="${DOMAIN}/rss.xml" rel="self" type="application/rss+xml" />
${rssItems}
  </channel>
</rss>
`;

const atomEntries = feedEntries.map((e) => `  <entry>
    <title>${escXml(e.title)}</title>
    <link href="${escXml(e.url)}" />
    <id>${escXml(e.url)}</id>
    <updated>${nowIso}</updated>
    <summary>${escXml(e.desc)}</summary>
  </entry>`).join('\n');

const atomXml = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>${escXml(BRAND)} Official Feed</title>
  <link href="${DOMAIN}/" />
  <link href="${DOMAIN}/atom.xml" rel="self" />
  <updated>${nowIso}</updated>
  <id>${DOMAIN}/</id>
  <author>
    <name>${escXml(BRAND)}</name>
    <email>contact@wenoidaescorts.com</email>
  </author>
${atomEntries}
</feed>
`;

fs.writeFileSync(path.join(__dirname, '..', 'public', 'rss.xml'), rssXml, 'utf8');
fs.writeFileSync(path.join(__dirname, '..', 'public', 'atom.xml'), atomXml, 'utf8');
if (fs.existsSync(distDir)) {
  fs.writeFileSync(path.join(distDir, 'rss.xml'), rssXml, 'utf8');
  fs.writeFileSync(path.join(distDir, 'atom.xml'), atomXml, 'utf8');
}
console.log(`Generated clean Noida rss.xml & atom.xml feeds (${feedEntries.length} entries each).`);
