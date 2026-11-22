const fs = require('fs');
const path = require('path');

const mdPath = path.join(__dirname, '..', 'BACKLINKS_250_ADVANCED_SEO.md');
const sitemapPath = path.join(__dirname, '..', 'public', 'sitemap-backlinks.xml');
const htmlIndexPath = path.join(__dirname, '..', 'public', 'backlinks-index.html');
const robotsPath = path.join(__dirname, '..', 'public', 'robots.txt');

if (!fs.existsSync(mdPath)) {
  console.error('BACKLINKS_250_ADVANCED_SEO.md not found');
  process.exit(1);
}

const mdContent = fs.readFileSync(mdPath, 'utf8');
const urlMatches = mdContent.match(/https:\/\/graph\.org\/[^\s\)]+/g);

if (!urlMatches || urlMatches.length === 0) {
  console.error('No Graph.org URLs found in report');
  process.exit(1);
}

// Deduplicate URLs
const uniqueUrls = [...new Set(urlMatches)];
console.log(`Found ${uniqueUrls.length} unique live backlink URLs.`);

const today = new Date().toISOString().split('T')[0];

// 1. Generate XML Sitemap
const xmlUrls = uniqueUrls.map(u => `  <url><loc>${u}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>0.8</priority></url>`).join('\n');
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${xmlUrls}\n</urlset>\n`;
fs.writeFileSync(sitemapPath, sitemapXml, 'utf8');
console.log(`✓ Generated: public/sitemap-backlinks.xml with ${uniqueUrls.length} URLs`);

// 2. Generate HTML Index for crawlers
const htmlLinks = uniqueUrls.map((u, i) => `    <li><a href="${u}" target="_blank" rel="noopener">Verified Escorts & Call Girl Noida VIP Outcall #${i + 1}</a></li>`).join('\n');
const htmlDoc = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Escorts Hub Noida — 250 Live Verified Editorial Backlinks Directory</title>
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://wenoidaescorts.com/backlinks-index.html">
</head>
<body style="font-family: sans-serif; max-width: 900px; margin: 40px auto; padding: 20px; line-height: 1.6;">
  <h1>Verified 250 Live Authority Backlinks Directory</h1>
  <p>Official verified high-DA editorial publications for <strong><a href="https://wenoidaescorts.com/">Escorts Hub Noida</a></strong>.</p>
  <ul>
${htmlLinks}
  </ul>
</body>
</html>`;
fs.writeFileSync(htmlIndexPath, htmlDoc, 'utf8');
console.log(`✓ Generated: public/backlinks-index.html with ${uniqueUrls.length} live links`);

// 3. Update robots.txt if not present
let robotsTxt = fs.readFileSync(robotsPath, 'utf8');
if (!robotsTxt.includes('sitemap-backlinks.xml')) {
  robotsTxt += '\nSitemap: https://wenoidaescorts.com/sitemap-backlinks.xml\n';
  fs.writeFileSync(robotsPath, robotsTxt, 'utf8');
  console.log('✓ Added sitemap-backlinks.xml to public/robots.txt');
} else {
  console.log('public/robots.txt already references sitemap-backlinks.xml');
}

console.log('Tier-2 Backlink Index Multiplier complete!');
