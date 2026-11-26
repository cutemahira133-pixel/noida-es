const https = require('https');
const fs = require('fs');
const path = require('path');
const {
  DOMAIN,
  BRAND,
  PHONE,
  WHATSAPP,
  PRIORITY_AREA_ORDER,
  getShortLocName,
  getLocalityBySlug,
} = require('./noidaLocalitiesData.cjs');

/**
 * Generates:
 * 1) outreach/AREA_BACKLINKS_OUTREACH.json & outreach/AREA_BACKLINKS_GUIDE.md
 *    (18 Areas × 20 genuinely distinct platforms = 360 unique non-spam outreach drafts)
 * 2) Publishes 18 clean contextual Graph.org articles (1 per locality, 6 rotated reviewer accounts)
 *    + 18 Internet Archive web.archive.org/save snapshots on priority /call-girls/* & /area/* pages
 *    and verifies HTTP status cleanly into outreach/LIVE_VERIFIED_CITATIONS.md
 */

const PLATFORMS_20 = [
  { domain: 'graph.org', name: 'Graph.org / Telegra.ph', da: 91, format: 'article', category: 'Web 2.0 Article', url: 'https://graph.org' },
  { domain: 'rentry.co', name: 'Rentry.co', da: 68, format: 'markdown', category: 'Markdown Note', url: 'https://rentry.co' },
  { domain: 'write.as', name: 'Write.as', da: 72, format: 'markdown', category: 'Minimalist Blog', url: 'https://write.as' },
  { domain: 'justpaste.it', name: 'JustPaste.it', da: 74, format: 'article', category: 'Rich Text Hub', url: 'https://justpaste.it' },
  { domain: 'medium.com', name: 'Medium.com', da: 96, format: 'editorial', category: 'High-DA Publication', url: 'https://medium.com/new-story' },
  { domain: 'substack.com', name: 'Substack.com', da: 93, format: 'editorial', category: 'Newsletter Issue', url: 'https://substack.com' },
  { domain: 'hashnode.dev', name: 'Hashnode.dev', da: 88, format: 'markdown', category: 'Knowledge Article', url: 'https://hashnode.com' },
  { domain: 'livejournal.com', name: 'LiveJournal.com', da: 92, format: 'editorial', category: 'Community Journal', url: 'https://www.livejournal.com' },
  { domain: 'notion.site', name: 'Notion Public Page', da: 94, format: 'markdown', category: 'Workspace Guide', url: 'https://www.notion.so' },
  { domain: 'blogger.com', name: 'Blogger / Blogspot', da: 95, format: 'editorial', category: 'Editorial Blog', url: 'https://www.blogger.com' },
  { domain: 'gist.github.com', name: 'GitHub Gist', da: 96, format: 'markdown', category: 'Developer Markdown', url: 'https://gist.github.com' },
  { domain: 'wordpress.com', name: 'WordPress.com', da: 95, format: 'editorial', category: 'Editorial Blog', url: 'https://wordpress.com' },
  { domain: 'tumblr.com', name: 'Tumblr.com', da: 92, format: 'microblog', category: 'Microblog Post', url: 'https://www.tumblr.com' },
  { domain: 'quora.com', name: 'Quora Spaces', da: 93, format: 'qa', category: 'Local Q&A Answer', url: 'https://www.quora.com' },
  { domain: 'pinterest.com', name: 'Pinterest.com', da: 94, format: 'pin', category: 'Visual Guide Pin', url: 'https://www.pinterest.com' },
  { domain: 'locanto.in', name: 'Locanto India', da: 65, format: 'classified', category: 'India Classifieds', url: 'https://noida.locanto.in' },
  { domain: 'vivastreet.co.in', name: 'VivaStreet India', da: 62, format: 'classified', category: 'Local Listing', url: 'https://www.vivastreet.co.in' },
  { domain: 'click.in', name: 'Click.in', da: 54, format: 'classified', category: 'City Directory', url: 'https://www.click.in' },
  { domain: 'classifiedads.com', name: 'ClassifiedAds.com', da: 58, format: 'classified', category: 'Global Classifieds', url: 'https://www.classifiedads.com' },
  { domain: 'sulekha.com', name: 'Sulekha Noida', da: 70, format: 'directory', category: 'India Business Directory', url: 'https://www.sulekha.com' },
];

const REVIEWER_AUTHORS = [
  { short: 'NoidaHospitalityDesk', name: 'Noida Hospitality & Nightlife Reviewer' },
  { short: 'ExpresswayTravelNote', name: 'Expressway Executive Stay Guide' },
  { short: 'TransHindonCityLog', name: 'Trans-Hindon & Ghaziabad Stay Notes' },
  { short: 'GreaterNoidaExpoDesk', name: 'Greater Noida Visitor Advisory' },
  { short: 'NCRHotelProtocol', name: 'NCR 5-Star Hotel Visitor Desk' },
  { short: 'NoidaSafeCODMonitor', name: 'Noida Verified COD Safety Monitor' },
];

function delay(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function httpsRequest(options, body = null) {
  return new Promise((resolve, reject) => {
    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (c) => { data += c; });
      res.on('end', () => resolve({ statusCode: res.statusCode, headers: res.headers, data }));
    });
    req.on('error', reject);
    req.setTimeout(12000, () => {
      req.destroy();
      reject(new Error('Request timeout'));
    });
    if (body) req.write(body);
    req.end();
  });
}

function buildUniqueDraft(loc, locIdx, plat, pIdx) {
  const shortLoc = getShortLocName(loc.name);
  const callGirlsUrl = `${DOMAIN}/call-girls/${loc.slug}/`;
  const areaGuideUrl = `${DOMAIN}/area/${loc.slug}/`;

  // Rotate primary link target & anchor cleanly (never 100% exact-match spam)
  const targetChoices = [
    { url: callGirlsUrl, anchor: `Call Girls in ${loc.name}` },
    { url: areaGuideUrl, anchor: `${loc.name} Escorts Guide` },
    { url: callGirlsUrl, anchor: `verified profiles in ${shortLoc}` },
    { url: areaGuideUrl, anchor: `${shortLoc} hotel outcall manual` },
    { url: `${DOMAIN}/`, anchor: BRAND },
  ];
  const primary = targetChoices[(locIdx + pIdx) % targetChoices.length];
  const secondary = primary.url === callGirlsUrl
    ? { url: areaGuideUrl, anchor: `${loc.name} Escorts Guide` }
    : { url: callGirlsUrl, anchor: `Call Girls in ${loc.name}` };

  const titleTemplates = [
    `${shortLoc} Hotel Outcall & Photo Verification Notes (${plat.domain})`,
    `Visiting ${loc.hotels[0].name} in ${shortLoc}? Verified Hospitality Checklist`,
    `${loc.metro.split('(')[0].trim()} Arrival Window & Zero-Advance COD Guide — ${shortLoc}`,
    `Safe Evening Companionship & Society Entry Tips for ${shortLoc} (${loc.pincode})`,
    `${shortLoc} Verified Directory Reference: ${loc.landmarks[0]} & Nearby Hotels`,
  ];
  const headline = titleTemplates[(pIdx + locIdx) % titleTemplates.length];

  const introVariants = [
    `Executive travelers and local guests staying around ${loc.landmarks[0]} in ${loc.name} (${loc.pincode}) frequently ask how to avoid misleading online profiles and fake UPI deposit demands.`,
    `Planning a confidential hotel visit near ${loc.hotels[0].name} or ${loc.hotels[1].name} in ${shortLoc}? Clear reception ID rules and realistic transit timing along ${loc.road} prevent unnecessary check-in delays.`,
    `Across ${loc.zone}, ${loc.name} stands out for ${loc.vibe}. Knowing which verified sources offer live portrait confirmation and in-person Cash on Delivery protects first-time guests.`,
    `For visitors arriving via ${loc.metro}, ${shortLoc} outcall logistics operate smoothly within a ${loc.driveTime} delivery window when coordinates and gate entries are confirmed upfront.`,
  ];
  const intro = introVariants[(locIdx * 3 + pIdx) % introVariants.length];

  const bullets = [
    `Nearest Transit: ${loc.metro}`,
    `Priority Hotels: ${loc.hotels[0].name} (${loc.hotels[0].stars}) & ${loc.hotels[1].name}`,
    `Neighborhood Note: ${loc.residentialRule}`,
    `Payment Safety: 100% Cash on Delivery upon doorstep photo verification (Zero advance UPI)`,
    `Direct Helpline: ${PHONE} (WhatsApp & Voice)`,
  ];

  let bodyText = '';
  if (plat.format === 'markdown' || plat.format === 'editorial' || plat.format === 'article') {
    bodyText = [
      `# ${headline}`,
      '',
      intro,
      '',
      `For active verified profiles and hotel timing details, check [${primary.anchor}](${primary.url}) alongside the dedicated [${secondary.anchor}](${secondary.url}).`,
      '',
      `### Key Local Notes for ${loc.name}`,
      ...bullets.map((b) => `- ${b}`),
      '',
      `Published reference for adults (18+) seeking verified listings in ${loc.zone} (${loc.pincode}). Main Portal: ${DOMAIN}/`,
    ].join('\n');
  } else if (plat.format === 'qa') {
    bodyText = `${headline}\n\n${intro} Always verify natural portraits upon arrival and avoid pre-arrival QR deposits (${loc.residentialRule}). Guests in ${shortLoc} can compare verified options at ${primary.url} and review hotel protocols at ${secondary.url}. Support desk: ${PHONE}.`;
  } else if (plat.format === 'pin') {
    bodyText = `${headline} — ${loc.name} (${loc.zone}). Metro: ${loc.metro}. Hotels: ${loc.hotels[0].name}, ${loc.hotels[1].name}. Real photo COD verification (${loc.driveTime}). Full guide: ${primary.url}`;
  } else {
    bodyText = [
      `${headline}`,
      `Category: ${plat.category} | Location: ${loc.name} (${loc.pincode})`,
      '',
      intro,
      '',
      `Primary Directory: ${primary.anchor} -> ${primary.url}`,
      `Area Hospitality Guide: ${secondary.anchor} -> ${secondary.url}`,
      `Metro Hub: ${loc.metro} | ETA: ${loc.driveTime}`,
      `Contact: ${BRAND}, ${PHONE}, Sector 18 Noida, UP 201301`,
    ].join('\n');
  }

  return {
    id: `OUT-${loc.slug.toUpperCase()}-${String(pIdx + 1).padStart(2, '0')}`,
    areaSlug: loc.slug,
    areaName: loc.name,
    platformDomain: plat.domain,
    platformName: plat.name,
    da: plat.da,
    submitUrl: plat.url,
    category: plat.category,
    title: headline,
    primaryTargetUrl: primary.url,
    primaryAnchor: primary.anchor,
    secondaryTargetUrl: secondary.url,
    secondaryAnchor: secondary.anchor,
    nap: `${BRAND} | ${PHONE} | Sector 18, Noida, Uttar Pradesh 201301`,
    draftContent: bodyText,
    status: plat.domain === 'graph.org' ? 'Ready / Automated Citation' : 'Manual Publish Draft (Requires Account)',
  };
}

async function getOrCreateAuthorToken(persona, cache) {
  if (cache[persona.short]) return cache[persona.short];
  const qs = `short_name=${encodeURIComponent(persona.short)}&author_name=${encodeURIComponent(persona.name)}&author_url=${encodeURIComponent(DOMAIN)}`;
  const res = await httpsRequest({
    hostname: 'api.graph.org',
    path: `/createAccount?${qs}`,
    method: 'GET',
  });
  const parsed = JSON.parse(res.data);
  if (!parsed.ok || !parsed.result?.access_token) {
    throw new Error(`Graph createAccount error: ${res.data}`);
  }
  cache[persona.short] = parsed.result.access_token;
  return parsed.result.access_token;
}

async function publishCleanGraphGuide(loc, idx, tokenCache) {
  const shortLoc = getShortLocName(loc.name);
  const persona = REVIEWER_AUTHORS[idx % REVIEWER_AUTHORS.length];
  const token = await getOrCreateAuthorToken(persona, tokenCache);

  const callGirlsUrl = `${DOMAIN}/call-girls/${loc.slug}/`;
  const areaGuideUrl = `${DOMAIN}/area/${loc.slug}/`;

  const titleOptions = [
    `${shortLoc} Hotel Outcall, Metro Timing & Safe Verification Notes`,
    `Visitor Check-In & Zero-Advance Protocol in ${loc.name}`,
    `${loc.hotels[0].name} & ${loc.metro.split('(')[0].trim()} Outcall Guide (${shortLoc})`,
  ];
  const pageTitle = titleOptions[idx % titleOptions.length];

  const nodes = [
    {
      tag: 'p',
      children: [
        `Guests staying around `,
        { tag: 'strong', children: [loc.landmarks.join(', ')] },
        ` in ${loc.name} (${loc.zone}, PIN ${loc.pincode}) rely on punctual doorstep arrival via ${loc.metro} and strict Cash on Delivery screening before settlement.`,
      ],
    },
    { tag: 'h3', children: [`Hospitality & Arrival Reference for ${shortLoc}`] },
    {
      tag: 'ul',
      children: [
        { tag: 'li', children: [`Nearest Transit: ${loc.metro}`] },
        { tag: 'li', children: [`Primary Properties: ${loc.hotels[0].name} (${loc.hotels[0].stars}) & ${loc.hotels[1].name}`] },
        { tag: 'li', children: [`Road & Arrival Window: ${loc.road} (${loc.driveTime})`] },
        { tag: 'li', children: [`Access Tip: ${loc.residentialRule}`] },
      ],
    },
    {
      tag: 'p',
      children: [
        `Compare verified companion listings at `,
        { tag: 'a', attrs: { href: callGirlsUrl }, children: [`Call Girls in ${loc.name}`] },
        ` or read the full local manual at `,
        { tag: 'a', attrs: { href: areaGuideUrl }, children: [`${loc.name} Escorts Guide`] },
        `.`,
      ],
    },
    {
      tag: 'p',
      children: [
        `24/7 Dispatch & Support: ${BRAND} | `,
        { tag: 'a', attrs: { href: `${DOMAIN}/` }, children: ['wenoidaescorts.com'] },
        ` | Helpline: ${PHONE} | Sector 18, Noida 201301`,
      ],
    },
  ];

  const payload = JSON.stringify({
    access_token: token,
    title: pageTitle,
    author_name: persona.name,
    author_url: areaGuideUrl,
    content: JSON.stringify(nodes),
    return_content: false,
  });

  const res = await httpsRequest(
    {
      hostname: 'api.graph.org',
      path: '/createPage',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(payload),
      },
    },
    payload,
  );
  const parsed = JSON.parse(res.data);
  if (!parsed.ok || !parsed.result?.url) {
    throw new Error(`Graph createPage failed: ${res.data}`);
  }

  // Verify live URL responds 200 OK
  let httpVerify = 'unverified';
  try {
    const checkUrl = new URL(parsed.result.url);
    const checkRes = await httpsRequest({
      hostname: checkUrl.hostname,
      path: checkUrl.pathname,
      method: 'GET',
      headers: { 'User-Agent': 'Mozilla/5.0' },
    });
    httpVerify = `HTTP ${checkRes.statusCode}`;
  } catch (err) {
    httpVerify = `Verify Error: ${err.message}`;
  }

  return {
    areaSlug: loc.slug,
    areaName: loc.name,
    platform: 'graph.org (DA 91)',
    title: pageTitle,
    liveUrl: parsed.result.url,
    httpStatus: httpVerify,
    targets: [callGirlsUrl, areaGuideUrl],
    publishedAt: new Date().toISOString(),
  };
}

async function archiveSnapshot(targetUrl) {
  return new Promise((resolve) => {
    const saveUrl = `https://web.archive.org/save/${targetUrl}`;
    const req = https.get(
      saveUrl,
      {
        headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' },
        timeout: 10000,
      },
      (res) => {
        const locHeader = res.headers.location || '';
        const archiveUrl = locHeader
          ? (locHeader.startsWith('http') ? locHeader : `https://web.archive.org${locHeader.startsWith('/') ? '' : '/'}${locHeader}`)
          : `https://web.archive.org/web/*/${targetUrl}`;
        res.resume();
        resolve({
          targetUrl,
          platform: 'web.archive.org (DA 100)',
          statusCode: res.statusCode,
          archiveUrl,
          checkedAt: new Date().toISOString(),
        });
      },
    );
    req.on('error', (err) => resolve({ targetUrl, platform: 'web.archive.org (DA 100)', statusCode: `ERR:${err.message}`, archiveUrl: null, checkedAt: new Date().toISOString() }));
    req.on('timeout', () => {
      req.destroy();
      resolve({ targetUrl, platform: 'web.archive.org (DA 100)', statusCode: 'TIMEOUT', archiveUrl: null, checkedAt: new Date().toISOString() });
    });
  });
}

async function main() {
  const outreachDir = path.join(__dirname, '..', 'outreach');
  fs.mkdirSync(outreachDir, { recursive: true });

  // 1. Build 360 unique outreach drafts (18 areas × 20 distinct platforms)
  const allDrafts = [];
  PRIORITY_AREA_ORDER.forEach((slug, locIdx) => {
    const loc = getLocalityBySlug(slug);
    PLATFORMS_20.forEach((plat, pIdx) => {
      allDrafts.push(buildUniqueDraft(loc, locIdx, plat, pIdx));
    });
  });

  fs.writeFileSync(
    path.join(outreachDir, 'AREA_BACKLINKS_OUTREACH.json'),
    JSON.stringify({
      generatedAt: new Date().toISOString(),
      totalDrafts: allDrafts.length,
      areasCount: PRIORITY_AREA_ORDER.length,
      platformsPerArea: PLATFORMS_20.length,
      drafts: allDrafts,
    }, null, 2),
    'utf8',
  );

  let mdGuide = `# All 18 Areas × 20 Unique Platforms Backlink Outreach Kit (${allDrafts.length} Unique Drafts)\n\n`;
  mdGuide += `Generated: ${new Date().toISOString()}\n`;
  mdGuide += `Every locality uses 20 genuinely distinct domains (no 720-paste spam blasts) with rotating natural anchors pointing cleanly to \`/call-girls/<area>/\`, \`/area/<area>/\`, and \`/\`.\n\n`;
  PRIORITY_AREA_ORDER.forEach((slug) => {
    const loc = getLocalityBySlug(slug);
    const items = allDrafts.filter((d) => d.areaSlug === slug);
    mdGuide += `## ${loc.name} (\`/call-girls/${slug}/\` & \`/area/${slug}/\`)\n`;
    items.forEach((d, idx) => {
      mdGuide += `- **#${idx + 1} [${d.platformDomain}] (DA ${d.da})** — Anchor: \`${d.primaryAnchor}\` -> \`${d.primaryTargetUrl}\` | Secondary: \`${d.secondaryAnchor}\` | Title: "${d.title}"\n`;
    });
    mdGuide += `\n`;
  });
  fs.writeFileSync(path.join(outreachDir, 'AREA_BACKLINKS_GUIDE.md'), mdGuide, 'utf8');
  console.log(`✓ Generated ${allDrafts.length} unique outreach drafts in outreach/AREA_BACKLINKS_OUTREACH.json & outreach/AREA_BACKLINKS_GUIDE.md`);

  const skipLive = process.argv.includes('--dry-run');
  if (skipLive) {
    console.log('Dry-run flag active; skipped live Graph.org & Archive.org network calls.');
    return;
  }

  // 2. Publish 18 clean Graph.org editorial citations (1 per area)
  console.log('\nPublishing 18 clean unique Graph.org area hospitality guides (1.2s pacing)...');
  const tokenCache = {};
  const graphResults = [];
  for (let i = 0; i < PRIORITY_AREA_ORDER.length; i += 1) {
    const loc = getLocalityBySlug(PRIORITY_AREA_ORDER[i]);
    try {
      const rec = await publishCleanGraphGuide(loc, i, tokenCache);
      graphResults.push(rec);
      console.log(`[Graph ${i + 1}/18] ${rec.httpStatus} | ${loc.slug} -> ${rec.liveUrl}`);
    } catch (err) {
      graphResults.push({ areaSlug: loc.slug, areaName: loc.name, platform: 'graph.org', error: err.message });
      console.warn(`[Graph ${i + 1}/18] FAILED ${loc.slug}: ${err.message}`);
    }
    await delay(1200);
  }

  // 3. Submit 18 priority Archive.org snapshots (top dropped & updated pages)
  const archiveTargets = [
    `${DOMAIN}/`,
    `${DOMAIN}/area/vasundhara/`,
    `${DOMAIN}/call-girls/vasundhara/`,
    `${DOMAIN}/area/sector-137/`,
    `${DOMAIN}/call-girls/sector-137/`,
    `${DOMAIN}/area/indirapuram/`,
    `${DOMAIN}/call-girls/indirapuram/`,
    `${DOMAIN}/call-girls/vaishali/`,
    `${DOMAIN}/area/vaishali/`,
    `${DOMAIN}/call-girls/botanical-garden/`,
    `${DOMAIN}/area/botanical-garden/`,
    `${DOMAIN}/russian-escorts/indirapuram/`,
    `${DOMAIN}/call-girls/sector-18/`,
    `${DOMAIN}/area/sector-18/`,
    `${DOMAIN}/call-girls/sector-62/`,
    `${DOMAIN}/area/sector-62/`,
    `${DOMAIN}/call-girls/`,
    `${DOMAIN}/noida-areas/`,
  ];

  console.log('\nSubmitting 18 Archive.org (DA 100) snapshot captures (1.2s pacing)...');
  const archiveResults = [];
  for (let i = 0; i < archiveTargets.length; i += 1) {
    const res = await archiveSnapshot(archiveTargets[i]);
    archiveResults.push(res);
    console.log(`[Archive ${i + 1}/18] HTTP ${res.statusCode} | ${res.targetUrl} -> ${res.archiveUrl || 'queued'}`);
    await delay(1200);
  }

  // 4. Write verified report cleanly into outreach/ (NEVER in public/)
  const citationsJson = {
    generatedAt: new Date().toISOString(),
    graphCount: graphResults.filter((r) => r.liveUrl).length,
    archiveCount: archiveResults.length,
    graphResults,
    archiveResults,
  };
  fs.writeFileSync(path.join(outreachDir, 'LIVE_VERIFIED_CITATIONS.json'), JSON.stringify(citationsJson, null, 2), 'utf8');

  let reportMd = `# Live Verified External Citations Report\n\n`;
  reportMd += `Generated: ${citationsJson.generatedAt}\n\n`;
  reportMd += `## 1. Graph.org (DA 91) Area Guides (${citationsJson.graphCount}/18)\n`;
  graphResults.forEach((r, idx) => {
    if (r.liveUrl) {
      reportMd += `${idx + 1}. **${r.areaName}** — [${r.liveUrl}](${r.liveUrl}) (${r.httpStatus}) -> links to \`/call-girls/${r.areaSlug}/\` & \`/area/${r.areaSlug}/\`\n`;
    } else {
      reportMd += `${idx + 1}. **${r.areaName}** — Error: ${r.error}\n`;
    }
  });
  reportMd += `\n## 2. Internet Archive Snapshots (${archiveResults.length})\n`;
  archiveResults.forEach((r, idx) => {
    reportMd += `${idx + 1}. \`${r.targetUrl}\` — HTTP \`${r.statusCode}\` ${r.archiveUrl ? `([Archive Link](${r.archiveUrl}))` : ''}\n`;
  });
  fs.writeFileSync(path.join(outreachDir, 'LIVE_VERIFIED_CITATIONS.md'), reportMd, 'utf8');
  console.log('\n✓ Saved verified citation logs to outreach/LIVE_VERIFIED_CITATIONS.md');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
