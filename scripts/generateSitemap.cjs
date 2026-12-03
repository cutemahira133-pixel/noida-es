const fs = require('fs');
const path = require('path');

const DOMAIN = 'https://wenoidaescorts.com';
const BRAND = 'Escorts Hub Noida';
const PHONE = '+91 8218125815';
const uniqueCatalog = require('../src/data/uniqueSeoCatalog.json');

const categories = ['call-girls', 'vip-escorts', 'russian-escorts', 'transsexual', 'adult-meetings'];
const localities = [
  'sector-18', 'sector-62', 'sector-50', 'sector-137', 'sector-18-film-city',
  'sector-76-78', 'sector-128', 'sector-142', 'pari-chowk', 'noida-extension',
  'knowledge-park', 'indirapuram', 'vaishali', 'vasundhara', 'crossings-republik',
  'kaushambi', 'mayur-vihar', 'botanical-garden'
];

const today = new Date().toISOString().split('T')[0];

function toSitemapDate(raw, fallback = '2026-11-15') {
  if (!raw) return fallback;
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return fallback;
  const iso = parsed.toISOString().split('T')[0];
  return iso > today ? today : iso;
}

const urls = new Map();
const add = (route, priority, changefreq, lastmod = today) => {
  const clean = `${DOMAIN}/${route}`.replace(/([^:]\/\/)\/+/, '$1');
  const finalUrl = clean.endsWith('/') ? clean : `${clean}/`;
  urls.set(finalUrl, { priority, changefreq, lastmod });
};

[
  ['', '1.0', 'daily', today],
  ['noida-escorts', '0.95', 'daily', today],
  ['gallery', '0.85', 'weekly', '2026-11-28'],
  ['about', '0.7', 'monthly', '2026-11-15'],
  ['contact', '0.8', 'monthly', '2026-11-15'],
  ['booking', '0.9', 'weekly', '2026-11-28'],
  ['faq', '0.8', 'weekly', '2026-11-25'],
  ['safety-guide', '0.8', 'weekly', '2026-11-25'],
  ['noida-areas', '0.85', 'weekly', '2026-11-29'],
  ['blog', '0.85', 'daily', today]
].forEach(([route, priority, changefreq, lastmod]) => add(route, priority, changefreq, lastmod));

const blogMod = require('./blogData.cjs');
const ALL_BLOGS = blogMod.BLOGS || blogMod.BLOG_POSTS || [];
const { getReleasedBlogs } = require('./blogFilter.cjs');
const includeScheduled = process.argv.includes('--include-scheduled') || process.env.INCLUDE_SCHEDULED_BLOGS === 'true';
const BLOGS = getReleasedBlogs(ALL_BLOGS, new Date(), includeScheduled);
BLOGS.forEach((blog) =>
  add(`blog/${blog.slug}`, '0.85', 'daily', toSitemapDate(blog.scheduledPublishTime || blog.date, '2026-11-15'))
);

categories.forEach((category) => {
  add(category, category === 'call-girls' ? '0.95' : '0.85', 'daily', today);
  localities.forEach((locality) => add(`${category}/${locality}`, '0.85', 'daily', '2026-11-30'));
});

localities.forEach((locality) => {
  add(`area/${locality}`, '0.9', 'daily', today);
});

// Include all 100 Verified Profile URLs directly in sitemap.xml with realistic staggered lastmod
try {
  const { CLASSIFIED_ADS } = require('./portalData.cjs');
  const profileDates = ['2026-11-22', '2026-11-24', '2026-11-26', '2026-11-28', '2026-11-29', '2026-11-30', '2026-12-01'];
  CLASSIFIED_ADS.forEach((ad, idx) => {
    const dt = profileDates[idx % profileDates.length];
    add(`${ad.categorySlug}/${ad.localitySlug}/${ad.slug}`, '0.8', 'weekly', dt > today ? today : dt);
  });
} catch (e) {
  console.warn('Profile URLs loading warning:', e.message);
}

const nowIso = new Date().toISOString();
const nowRfc822 = new Date().toUTCString();

const body = [...urls.entries()]
  .map(([url, meta]) => `  <url><loc>${url}</loc><lastmod>${meta.lastmod}</lastmod><changefreq>${meta.changefreq}</changefreq><priority>${meta.priority}</priority></url>`)
  .join('\n');
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;

const publicPath = path.join(__dirname, '..', 'public', 'sitemap.xml');
fs.writeFileSync(publicPath, sitemap, 'utf8');

const distDir = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distDir)) {
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap, 'utf8');
}

console.log(`Generated single unified sitemap.xml with ${urls.size} canonical URLs (lastmod: ${today}).`);

const escXml = (s) => String(s || '')
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&apos;');

const feedEntries = [
  {
    title: uniqueCatalog.staticTitles[''],
    url: `${DOMAIN}/`,
    desc: `Verified Call Girl Noida & Escorts Service Noida with 100% real photos, 20-min 5-star hotel outcall across Sector 18, 62 & Expressway, and Cash on Delivery. Call ${PHONE}.`
  },
  {
    title: uniqueCatalog.categoryTitles['call-girls'],
    url: `${DOMAIN}/call-girls/`,
    desc: `Browse photo-verified independent call girls across all 18 Noida & NCR sectors with 24/7 doorstep delivery.`
  },
  {
    title: uniqueCatalog.categoryTitles['vip-escorts'],
    url: `${DOMAIN}/vip-escorts/`,
    desc: `Elite VIP models, air hostesses, and corporate companions for 5-star hotel outcalls in Noida with zero advance deposit.`
  },
  {
    title: uniqueCatalog.categoryTitles['russian-escorts'],
    url: `${DOMAIN}/russian-escorts/`,
    desc: `Verified Russian and European models residing in Noida & NCR available for 24/7 luxury hotel outcall visits.`
  },
  ...BLOGS.slice(0, 20).map((b) => ({
    title: b.metaTitle || b.title,
    url: `${DOMAIN}/blog/${b.slug}/`,
    desc: b.metaDescription || b.excerpt || b.title
  }))
];

const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escXml(BRAND)} — Verified Noida &amp; NCR Directory</title>
    <link>${DOMAIN}/</link>
    <description>${escXml(`Verified Call Girl Noida & Escorts Service Noida with 100% real photos, 20-min 5-star hotel outcall and Cash on Delivery. Call ${PHONE}.`)}</description>
    <language>en-IN</language>
    <lastBuildDate>${nowRfc822}</lastBuildDate>
    <atom:link href="${DOMAIN}/rss.xml" rel="self" type="application/rss+xml" />
${feedEntries.map((e) => `    <item>
      <title>${escXml(e.title)}</title>
      <link>${escXml(e.url)}</link>
      <guid isPermaLink="true">${escXml(e.url)}</guid>
      <pubDate>${nowRfc822}</pubDate>
      <description>${escXml(e.desc)}</description>
    </item>`).join('\n')}
  </channel>
</rss>
`;

const atomXml = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <title>${escXml(BRAND)} — Verified Noida &amp; NCR Directory</title>
  <subtitle>${escXml(`Verified Call Girl Noida, VIP models, and 24/7 hotel outcall across all 18 Noida & NCR sectors.`)}</subtitle>
  <link href="${DOMAIN}/atom.xml" rel="self" type="application/atom+xml" />
  <link href="${DOMAIN}/" rel="alternate" type="text/html" />
  <id>${DOMAIN}/</id>
  <updated>${nowIso}</updated>
  <author>
    <name>${escXml(BRAND)}</name>
  </author>
${feedEntries.map((e) => `  <entry>
    <title>${escXml(e.title)}</title>
    <link href="${escXml(e.url)}" />
    <id>${escXml(e.url)}</id>
    <updated>${nowIso}</updated>
    <summary>${escXml(e.desc)}</summary>
  </entry>`).join('\n')}
</feed>
`;

fs.writeFileSync(path.join(__dirname, '..', 'public', 'rss.xml'), rssXml, 'utf8');
fs.writeFileSync(path.join(__dirname, '..', 'public', 'atom.xml'), atomXml, 'utf8');
if (fs.existsSync(distDir)) {
  fs.writeFileSync(path.join(distDir, 'rss.xml'), rssXml, 'utf8');
  fs.writeFileSync(path.join(distDir, 'atom.xml'), atomXml, 'utf8');
}
console.log(`Generated clean Noida rss.xml & atom.xml feeds (${feedEntries.length} entries each).`);
