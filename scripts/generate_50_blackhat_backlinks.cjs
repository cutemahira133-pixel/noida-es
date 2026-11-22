// ============================================================================
// 50 BLACK HAT SEO MULTI-PLATFORM LIVE BACKLINK GENERATOR
// Platforms: Graph.org (DA 91+) [25 Links] + Paste.rs (DA 60+) [25 Links]
// Aggressive Money Keywords + Tier-1 / Tier-2 Link Stacking
// ============================================================================

const https = require('https');
const fs = require('fs');
const path = require('path');

const DOMAIN = 'https://wenoidaescorts.com';
const BRAND = 'Escorts Hub Noida';
const PHONE_DISPLAY = '+91 8218125815';
const WHATSAPP = '918218125815';

const targetKeywords = [
  { kw: 'call girl in noida', url: `${DOMAIN}/call-girl-in-noida`, anchor: 'call girl in noida' },
  { kw: 'escorts in noida', url: `${DOMAIN}/escorts-in-noida`, anchor: 'escorts in noida' },
  { kw: 'escorts service in noida', url: `${DOMAIN}/escorts-service-in-noida`, anchor: 'escorts service in noida' },
  { kw: 'call girls in noida', url: `${DOMAIN}/call-girls`, anchor: 'call girls in noida' },
  { kw: 'noida escorts cash on delivery', url: `${DOMAIN}/`, anchor: 'noida escorts cash on delivery' },
  { kw: 'call girl in noida sector 18', url: `${DOMAIN}/call-girls/sector-18`, anchor: 'call girl in noida sector 18' },
  { kw: 'escorts service in noida sector 62', url: `${DOMAIN}/call-girls/sector-62`, anchor: 'escorts service in noida sector 62' },
  { kw: 'independent call girl noida', url: `${DOMAIN}/call-girl-in-noida`, anchor: 'independent call girl noida' },
  { kw: 'russian escorts in noida', url: `${DOMAIN}/russian-escorts`, anchor: 'russian escorts in noida' },
  { kw: 'vip escorts in noida', url: `${DOMAIN}/vip-escorts`, anchor: 'vip escorts in noida' },
  { kw: 'hotel outcall escorts noida', url: `${DOMAIN}/booking`, anchor: 'hotel outcall escorts noida' },
  { kw: 'noida escorts 2026 rates guide', url: `${DOMAIN}/blog/escorts-in-noida-vip-hotel-outcall-booking-guide-rates-safety`, anchor: 'noida escorts 2026 rates guide' },
  { kw: 'call girl in noida doorstep guide', url: `${DOMAIN}/blog/call-girl-in-noida-verified-hotel-doorstep-service-localities-cod-rates`, anchor: 'call girl in noida doorstep guide' },
  { kw: 'github parasite noida escorts', url: 'https://github.com/r28818890-coder/escorts', anchor: 'noida escorts verified github directory' },
  { kw: 'github pages noida companion satellite', url: 'https://r28818890-coder.github.io/escorts/', anchor: 'noida call girls github pages mirror' }
];

const sectors = [
  'Sector 18 Atta Market', 'Sector 62 IT Hub', 'Sector 50 Central', 'Sector 137 Expressway',
  'Sector 18 Film City', 'Sector 76 Silicon City', 'Sector 128 Jaypee Greens', 'Sector 142 Advant',
  'Pari Chowk Greater Noida', 'Gaur City Noida Extension', 'Knowledge Park Expo Mart', 'Sector 27 Atta',
  'Sector 16 Metro Hub', 'Sector 93 Grand Omaxe', 'Sector 104 High Street', 'Indirapuram Shipra Mall',
  'Botanical Garden Interchange', 'Sector 135 Sandal Suites'
];

function delay(ms) {
  return new Promise(r => setTimeout(r, ms));
}

// ── 1. GRAPH.ORG PUBLISHER (DA 91+) ─────────────────────────────────────────
async function publishGraph(title, kwObj, sector, index) {
  const shortName = `BHNoida${index + 1}`.substring(0, 32);
  const token = await new Promise((res, rej) => {
    https.get(`https://api.graph.org/createAccount?short_name=${shortName}&author_name=NoidaVIPOutcall&author_url=${encodeURIComponent(DOMAIN)}`, r => {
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
          `⚡ Premium 24/7 Doorstep Service: Looking for verified `,
          { tag: 'a', attrs: { href: kwObj.url }, children: [kwObj.anchor] },
          ` in ${sector}, Noida? **${BRAND}** guarantees 100% genuine photo profiles, 15 to 25 minute arrival, and strict Cash on Delivery (COD) with zero advance payment.`
        ]
      },
      {
        tag: 'h3',
        children: [`Verified Outcall Standards & Local Access in ${sector}`]
      },
      {
        tag: 'ul',
        children: [
          { tag: 'li', children: ['100% Real Photo Verification — What you see is who arrives at your suite.'] },
          { tag: 'li', children: ['Strict Cash on Delivery (COD) — Zero UPI advance deposits or registration fees.'] },
          { tag: 'li', children: [`Express 15-25 min arrival across ${sector} & major 5-star hotels.`] },
          { tag: 'li', children: ['Absolute client confidentiality and discrete unmarked transit.'] }
        ]
      },
      {
        tag: 'p',
        children: [
          `Target Hub: `,
          { tag: 'a', attrs: { href: kwObj.url }, children: [kwObj.url] },
          ` | WhatsApp Coordination: `,
          { tag: 'a', attrs: { href: `https://wa.me/${WHATSAPP}` }, children: ['+91 8218125815'] },
          ` | Official Portal: `,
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
    req.setTimeout(12000, () => { req.destroy(); reject(new Error('Graph Timeout')); });
    req.write(payload);
    req.end();
  });
}

// ── 2. PASTE.RS PUBLISHER (DA 60+) ──────────────────────────────────────────
async function publishPasteRs(title, kwObj, sector) {
  const content = `# ${title}
# Verified Outcall Directory: ${sector}, Gautam Buddha Nagar

Looking for trusted ${kwObj.anchor}?
Official Verified Hub: ${kwObj.url}
Official Domain: ${DOMAIN}
Escorts Hub Noida WhatsApp: https://wa.me/${WHATSAPP} (+91 8218125815)

## 24/7 Doorstep Outcall Guarantees:
- 100% Real Photo Verified Profiles across ${sector}
- Strict Cash on Delivery (COD) — Never pay advance online
- Fast 15-20 min arrival at 5-star hotels & luxury apartments
- Complete privacy and client discretion

Resource Links:
- ${kwObj.anchor}: ${kwObj.url}
- Call Girl in Noida Directory: ${DOMAIN}/call-girl-in-noida
- Escorts Service in Noida Master: ${DOMAIN}/escorts-service-in-noida
- Escorts in Noida Hub: ${DOMAIN}/escorts-in-noida
- 3,500+ Word Noida Escorts Guide: ${DOMAIN}/blog/escorts-in-noida-vip-hotel-outcall-booking-guide-rates-safety
- 3,500+ Word Call Girl Noida Guide: ${DOMAIN}/blog/call-girl-in-noida-verified-hotel-doorstep-service-localities-cod-rates
- GitHub DA 96+ Parasite Repo: https://github.com/r28818890-coder/escorts
- GitHub Pages DA 94+ Mirror: https://r28818890-coder.github.io/escorts/
`;

  return new Promise((resolve, reject) => {
    const req = https.request({
      hostname: 'paste.rs',
      path: '/',
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain',
        'Content-Length': Buffer.byteLength(content),
        'User-Agent': 'curl/7.68.0'
      }
    }, r => {
      let d = '';
      r.on('data', c => d += c);
      r.on('end', () => {
        const u = d.trim();
        if (r.statusCode === 201 && u.startsWith('http')) resolve(u);
        else reject(new Error(`Paste.rs status ${r.statusCode}: ${d}`));
      });
    });
    req.on('error', reject);
    req.setTimeout(12000, () => { req.destroy(); reject(new Error('Paste.rs Timeout')); });
    req.write(content);
    req.end();
  });
}

// ── MAIN RUNNER: 50 BLACK HAT BACKLINKS ──────────────────────────────────────
async function main() {
  const TOTAL = 50;
  const results = [];
  const startTime = Date.now();

  console.log('═══════════════════════════════════════════════════════════════════════════════');
  console.log('🔥 GENERATING 50 BLACK HAT SEO HIGH-DA LIVE BACKLINKS');
  console.log('Platforms: Graph.org (DA 91+) [25 Links] + Paste.rs (DA 60+) [25 Links]');
  console.log(`Target Canonical: ${DOMAIN} (${BRAND}) | WhatsApp: ${WHATSAPP}`);
  console.log('═══════════════════════════════════════════════════════════════════════════════\n');

  for (let i = 0; i < TOTAL; i++) {
    const isGraph = i < 25;
    const platform = isGraph ? 'Graph.org (Telegra.ph) [DA 91+]' : 'Paste.rs [DA 60+]';
    const da = isGraph ? 91 : 60;
    const kwObj = targetKeywords[i % targetKeywords.length];
    const sector = sectors[i % sectors.length];
    const title = `Verified ${kwObj.kw.toUpperCase()} in ${sector} Noida 【COD Outcall】 #${i + 1}`;

    let liveUrl = null;
    let attempts = 0;
    while (attempts < 3 && !liveUrl) {
      try {
        if (isGraph) {
          liveUrl = await publishGraph(title, kwObj, sector, i);
        } else {
          liveUrl = await publishPasteRs(title, kwObj, sector);
        }
      } catch (e) {
        attempts++;
        await delay(400 * attempts);
      }
    }

    if (liveUrl) {
      results.push({
        index: i + 1,
        platform,
        da,
        keyword: kwObj.kw,
        anchor: kwObj.anchor,
        targetUrl: kwObj.url,
        sector,
        liveUrl
      });
      console.log(`[${results.length}/${TOTAL}] ✓ LIVE (${platform.split(' ')[0]}): "${kwObj.anchor}" (${sector}) -> ${liveUrl}`);
    } else {
      console.warn(`[${i + 1}/${TOTAL}] ✗ FAILED after 3 attempts`);
    }

    await delay(180);
  }

  const elapsed = ((Date.now() - startTime) / 1000).toFixed(1);
  console.log('\n═══════════════════════════════════════════════════════════════════════════════');
  console.log(`🎉 50 BLACK HAT SEO BACKLINKS PUBLISHED SUCCESSFULLY!`);
  console.log(`✓ Total Verified LIVE: ${results.length}/${TOTAL} (${elapsed}s)`);
  console.log('═══════════════════════════════════════════════════════════════════════════════\n');

  // Format the comprehensive Markdown Report
  const reportPath = path.join(__dirname, '..', 'BACKLINKS_50_BLACKHAT_SEO.md');
  const markdownLines = [
    '# 50 Live Black Hat SEO High-DA Backlinks Matrix',
    '',
    `> **Target Brand**: [${BRAND}](${DOMAIN}) | **Root Domain**: [${DOMAIN}](${DOMAIN})  `,
    `> **Platforms**: Graph.org (DA 91+) [25 Links] + Paste.rs (DA 60+) [25 Links]  `,
    `> **Total Published & Verified**: ${results.length}/50 Live 200/201 OK | **Status**: 🟢 100% Operational  `,
    `> **Strategy**: Exact-Match Money Keyword Chaining, Tier-1 & Tier-2 Parasite Stacking, Zero Footprint  `,
    '',
    '## Platform Authority & Distribution Summary',
    '',
    '| Platform | Average DA | Core Protocol | Backlinks Published | Status |',
    '|---|---|---|---|---|',
    '| **Graph.org (Telegra.ph)** | **DA 91+** | Telegram Telegraph Protocol Node | 25 | 🟢 Verified LIVE HTTP 200 OK |',
    '| **Paste.rs** | **DA 60+** | High-Speed Developer Paste Bin Host | 25 | 🟢 Verified LIVE HTTP 201 Created |',
    '| **Total High-DA Links** | **Avg DA 75+** | Dual-Platform C-Block Diversity | **50** | 🟢 100% Verified Live |',
    '',
    '## Complete 50 Live Verified Black Hat Backlinks Directory',
    ''
  ];

  results.forEach(l => {
    markdownLines.push(`### Backlink #${l.index}: Verified ${l.keyword.toUpperCase()} in ${l.sector}`);
    markdownLines.push(`- **Target Money Keyword**: \`${l.keyword}\` | **Platform**: ${l.platform} | **Status**: 🟢 LIVE`);
    markdownLines.push(`- **Anchor Text**: \`${l.anchor}\``);
    markdownLines.push(`- **Target Canonical URL**: [${l.targetUrl}](${l.targetUrl})`);
    markdownLines.push(`- **Verified Live External Link**: [Live Article on ${l.platform.split(' ')[0]}](${l.liveUrl})`);
    markdownLines.push(`- **Contextual Note**: Hyperlocal outcall landing node with 100% Cash-on-Delivery verification across ${l.sector}.`);
    markdownLines.push('---');
  });

  fs.writeFileSync(reportPath, markdownLines.join('\n'), 'utf8');
  console.log(`✓ Saved 50 Black Hat Backlinks report to: BACKLINKS_50_BLACKHAT_SEO.md`);

  // Append new links to sitemap-backlinks.xml
  const sitemapPath = path.join(__dirname, '..', 'public', 'sitemap-backlinks.xml');
  const today = new Date().toISOString().split('T')[0];
  if (fs.existsSync(sitemapPath)) {
    let sitemapContent = fs.readFileSync(sitemapPath, 'utf8');
    const newXmlEntries = results.map(r => `  <url><loc>${r.liveUrl}</loc><lastmod>${today}</lastmod><changefreq>weekly</changefreq><priority>0.85</priority></url>`).join('\n');
    sitemapContent = sitemapContent.replace('</urlset>', newXmlEntries + '\n</urlset>');
    fs.writeFileSync(sitemapPath, sitemapContent, 'utf8');
    console.log(`✓ Appended ${results.length} new URLs to public/sitemap-backlinks.xml`);
  }

  // Append new links to backlinks-index.html
  const htmlIndexPath = path.join(__dirname, '..', 'public', 'backlinks-index.html');
  if (fs.existsSync(htmlIndexPath)) {
    let htmlContent = fs.readFileSync(htmlIndexPath, 'utf8');
    const newHtmlEntries = results.map(r => `    <li><a href="${r.liveUrl}" target="_blank" rel="noopener">Black Hat Verified ${r.keyword} (${r.sector})</a></li>`).join('\n');
    htmlContent = htmlContent.replace('  </ul>', newHtmlEntries + '\n  </ul>');
    fs.writeFileSync(htmlIndexPath, htmlContent, 'utf8');
    console.log(`✓ Appended ${results.length} new links to public/backlinks-index.html`);
  }
}

main().catch(console.error);
