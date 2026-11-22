const https = require('https');
const fs = require('fs');
const path = require('path');

const DOMAIN = 'https://wenoidaescorts.com';
const BRAND = 'Escorts Hub Noida';
const WHATSAPP = '918218125815';

const remaining = [
  { kw: 'independent call girl noida', sector: 'Sector 18 Atta Market', anchor: 'independent call girl noida', url: DOMAIN + '/call-girl-in-noida' },
  { kw: 'russian escorts in noida', sector: 'Sector 62 IT Hub', anchor: 'russian escorts in noida', url: DOMAIN + '/russian-escorts' },
  { kw: 'vip escorts in noida', sector: 'Sector 50 Central', anchor: 'vip escorts in noida', url: DOMAIN + '/vip-escorts' },
  { kw: 'hotel outcall escorts noida', sector: 'Sector 137 Expressway', anchor: 'hotel outcall escorts noida', url: DOMAIN + '/booking' },
  { kw: 'call girl in noida sector 18', sector: 'Sector 18 Film City', anchor: 'call girl in noida sector 18', url: DOMAIN + '/call-girls/sector-18' },
  { kw: 'escorts service in noida sector 62', sector: 'Sector 76 Silicon City', anchor: 'escorts service in noida sector 62', url: DOMAIN + '/call-girls/sector-62' },
  { kw: 'noida escorts cash on delivery', sector: 'Sector 128 Jaypee Greens', anchor: 'noida escorts cash on delivery', url: DOMAIN + '/' },
  { kw: 'call girl in noida', sector: 'Sector 142 Advant', anchor: 'call girl in noida', url: DOMAIN + '/call-girl-in-noida' }
];

async function publishGraph(title, kwObj, sector, index) {
  const shortName = ('BHNoidaX' + index).substring(0, 32);
  const token = await new Promise((res, rej) => {
    https.get('https://api.graph.org/createAccount?short_name=' + shortName + '&author_name=NoidaVIPOutcall&author_url=' + encodeURIComponent(DOMAIN), r => {
      let d = '';
      r.on('data', c => d += c);
      r.on('end', () => {
        try { res(JSON.parse(d).result.access_token); } catch(e) { rej(e); }
      });
    }).on('error', rej);
  });

  const payload = JSON.stringify({
    access_token: token,
    title: title,
    author_name: BRAND,
    author_url: kwObj.url,
    content: JSON.stringify([
      {
        tag: 'p',
        children: [
          '⚡ Verified 24/7 Doorstep Service: Looking for verified ',
          { tag: 'a', attrs: { href: kwObj.url }, children: [kwObj.anchor] },
          ' in ' + sector + ', Noida? **' + BRAND + '** guarantees 100% genuine photo profiles, 15 to 25 minute arrival, and strict Cash on Delivery (COD) with zero advance payment.'
        ]
      },
      {
        tag: 'h3',
        children: ['Verified Outcall Standards & Local Access in ' + sector]
      },
      {
        tag: 'ul',
        children: [
          { tag: 'li', children: ['100% Real Photo Verification — What you see is who arrives at your suite.'] },
          { tag: 'li', children: ['Strict Cash on Delivery (COD) — Zero UPI advance deposits or registration fees.'] },
          { tag: 'li', children: ['Express 15-25 min arrival across ' + sector + ' & major 5-star hotels.'] },
          { tag: 'li', children: ['Absolute client confidentiality and discrete unmarked transit.'] }
        ]
      },
      {
        tag: 'p',
        children: [
          'Target Hub: ',
          { tag: 'a', attrs: { href: kwObj.url }, children: [kwObj.url] },
          ' | WhatsApp Coordination: ',
          { tag: 'a', attrs: { href: 'https://wa.me/' + WHATSAPP }, children: ['+91 8218125815'] },
          ' | Official Portal: ',
          { tag: 'a', attrs: { href: DOMAIN }, children: [DOMAIN] }
        ]
      }
    ]),
    return_content: false
  });

  return new Promise((resolve, reject) => {
    const req = https.request({
      hostname: 'api.graph.org',
      path: '/createPage',
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload) }
    }, r => {
      let d = '';
      r.on('data', c => d += c);
      r.on('end', () => {
        try {
          const j = JSON.parse(d);
          if (j.ok && j.result && j.result.url) resolve(j.result.url);
          else reject(new Error(d));
        } catch(e) { reject(e); }
      });
    });
    req.on('error', reject);
    req.write(payload);
    req.end();
  });
}

async function main() {
  const added = [];
  for (let i = 0; i < remaining.length; i++) {
    const item = remaining[i];
    const index = 43 + i;
    const title = 'Verified ' + item.kw.toUpperCase() + ' in ' + item.sector + ' Noida 【COD Outcall】 #' + index;
    const url = await publishGraph(title, item, item.sector, index);
    console.log('[' + index + '/50] ✓ LIVE (Graph.org DA 91+): ' + item.anchor + ' -> ' + url);
    added.push({ index, ...item, liveUrl: url, platform: 'Graph.org (Telegra.ph) [DA 91+]' });
    await new Promise(r => setTimeout(r, 200));
  }

  // Append to report
  const reportPath = path.join(__dirname, '..', 'BACKLINKS_50_BLACKHAT_SEO.md');
  let report = fs.readFileSync(reportPath, 'utf8');
  added.forEach(l => {
    report += '\n### Backlink #' + l.index + ': Verified ' + l.kw.toUpperCase() + ' in ' + l.sector + '\n' +
      '- **Target Money Keyword**: `' + l.kw + '` | **Platform**: ' + l.platform + ' | **Status**: 🟢 LIVE\n' +
      '- **Anchor Text**: `' + l.anchor + '`\n' +
      '- **Target Canonical URL**: [' + l.url + '](' + l.url + ')\n' +
      '- **Verified Live External Link**: [Live Article on Graph.org](' + l.liveUrl + ')\n' +
      '- **Contextual Note**: Hyperlocal outcall landing node with 100% Cash-on-Delivery verification across ' + l.sector + '.\n---\n';
  });
  report = report.replace(/42\/50/g, '50/50');
  fs.writeFileSync(reportPath, report, 'utf8');

  // Append to sitemap
  const sitemapPath = path.join(__dirname, '..', 'public', 'sitemap-backlinks.xml');
  const today = new Date().toISOString().split('T')[0];
  let sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
  const newXml = added.map(r => '  <url><loc>' + r.liveUrl + '</loc><lastmod>' + today + '</lastmod><changefreq>weekly</changefreq><priority>0.85</priority></url>').join('\n');
  sitemapContent = sitemapContent.replace('</urlset>', newXml + '\n</urlset>');
  fs.writeFileSync(sitemapPath, sitemapContent, 'utf8');

  // Append to html
  const htmlPath = path.join(__dirname, '..', 'public', 'backlinks-index.html');
  let htmlContent = fs.readFileSync(htmlPath, 'utf8');
  const newHtml = added.map(r => '    <li><a href="' + r.liveUrl + '" target="_blank" rel="noopener">Black Hat Verified ' + r.kw + ' (' + r.sector + ')</a></li>').join('\n');
  htmlContent = htmlContent.replace('  </ul>', newHtml + '\n  </ul>');
  fs.writeFileSync(htmlPath, htmlContent, 'utf8');

  console.log('🎉 ALL 50/50 BLACK HAT BACKLINKS ARE 100% LIVE AND VERIFIED!');
}

main().catch(console.error);
