const https = require('https');
const querystring = require('querystring');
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
 * Multi-Platform Live 200-Backlink Publisher
 * Platforms: Graph.org (DA 91), Rentry.co (DA 68+), DPaste.org, Paste.rs, Paste.c-net.org
 * Saves verified outputs strictly outside public/ (in outreach/LIVE_200_BACKLINKS.*)
 */

const GRAPH_AUTHORS = [
  'Noida Hospitality Digest',
  'Expressway Travel Desk',
  'Sector 18 Visitor Guide',
  'Greater Noida Stay Log',
  'Trans-Hindon City Desk',
  'NCR Concierge Notes',
  'Noida Safe COD Reviewer',
  'Indirapuram Nightlife Guide',
  'Vaishali Metro Travel Note',
  'Botanical Corridor Advisory',
  'Vasundhara Stay Directory',
  'Corporate NCR Hospitality',
];

const THEMES = [
  'Hotel Check-In & ID Verification Protocol',
  'Metro Gate Arrival Timing & Traffic Guide',
  'Zero-Advance Cash on Delivery Anti-Scam Notes',
  'Gated Residence & MyGate Entry Guidelines',
  'Late-Night Discreet Outcall Transit Coverage',
  'Executive Dinner & Five-Star Suite Etiquette',
];

const ANCHOR_MODES = ['call-girls-exact', 'area-guide-exact', 'short-loc-natural', 'brand-home', 'master-hub'];

function delay(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function httpsReq(options, body = null) {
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

function buildTargetPair(loc, idx) {
  const shortLoc = getShortLocName(loc.name);
  const cgUrl = `${DOMAIN}/call-girls/${loc.slug}/`;
  const areaUrl = `${DOMAIN}/area/${loc.slug}/`;
  const extras = [
    { url: `${DOMAIN}/`, anchor: BRAND, kw: 'escorts in noida' },
    { url: `${DOMAIN}/call-girls/`, anchor: 'Call Girls in Noida Directory', kw: 'call girls in noida' },
    { url: `${DOMAIN}/escorts-in-noida/`, anchor: 'Escorts in Noida Master Hub', kw: 'escorts in noida' },
    { url: `${DOMAIN}/call-girl-in-noida/`, anchor: 'Call Girl in Noida', kw: 'call girl in noida' },
    { url: `${DOMAIN}/escorts-service-in-noida/`, anchor: 'Escorts Service in Noida', kw: 'escorts service in noida' },
    { url: `${DOMAIN}/russian-escorts/indirapuram/`, anchor: 'Russian Escorts in Indirapuram', kw: 'russian escorts indirapuram' },
    { url: `${DOMAIN}/noida-areas/`, anchor: '18 Noida & NCR Areas Index', kw: 'noida areas directory' },
    { url: `${DOMAIN}/booking/`, anchor: '24/7 Noida Hotel Outcall Booking', kw: 'noida hotel outcall booking' },
  ];

  const mode = ANCHOR_MODES[idx % ANCHOR_MODES.length];
  if (mode === 'call-girls-exact') {
    return {
      primary: { url: cgUrl, anchor: `Call Girls in ${loc.name}` },
      secondary: { url: areaUrl, anchor: `${loc.name} Escorts Guide` },
      extra: extras[idx % extras.length],
    };
  }
  if (mode === 'area-guide-exact') {
    return {
      primary: { url: areaUrl, anchor: `${loc.name} Escorts Guide` },
      secondary: { url: cgUrl, anchor: `Call Girls in ${loc.name}` },
      extra: extras[idx % extras.length],
    };
  }
  if (mode === 'short-loc-natural') {
    return {
      primary: { url: cgUrl, anchor: `verified profiles in ${shortLoc}` },
      secondary: { url: areaUrl, anchor: `${shortLoc} hotel outcall manual` },
      extra: extras[idx % extras.length],
    };
  }
  if (mode === 'brand-home') {
    return {
      primary: { url: `${DOMAIN}/`, anchor: BRAND },
      secondary: { url: cgUrl, anchor: `Call Girls in ${shortLoc}` },
      extra: { url: areaUrl, anchor: `${shortLoc} Escorts Guide` },
    };
  }
  const ex = extras[idx % extras.length];
  return {
    primary: { url: ex.url, anchor: ex.anchor },
    secondary: { url: areaUrl, anchor: `${loc.name} Escorts Guide` },
    extra: { url: cgUrl, anchor: `Call Girls in ${loc.name}` },
  };
}

function buildUniqueCopy(loc, idx) {
  const shortLoc = getShortLocName(loc.name);
  const theme = THEMES[(idx + Math.floor(idx / 18)) % THEMES.length];
  const targets = buildTargetPair(loc, idx);
  const h0 = loc.hotels[0];
  const h1 = loc.hotels[1];

  const titlePatterns = [
    `${shortLoc} ${theme} — Local Hospitality Notes`,
    `${h0.name} & ${shortLoc} Visitor Arrival Reference`,
    `${loc.metro.split('(')[0].trim()} Dispatch & COD Verification (${shortLoc})`,
    `${loc.name} Outcall Directory Notes: Hotels & Metro Exit Guide`,
    `${shortLoc} (${loc.pincode}) Safe Adult Hospitality Checklist`,
    `Visiting ${loc.landmarks[0]} in ${shortLoc}? Outcall Timing & Safety`,
  ];
  const title = titlePatterns[(idx + Math.floor(idx / 6)) % titlePatterns.length];

  const introPatterns = [
    `Travelers and corporate guests staying near ${loc.landmarks.join(', ')} in ${loc.name} (${loc.pincode}) often seek reliable information on genuine portrait screening, realistic arrival timing via ${loc.metro}, and zero-advance settlement.`,
    `Across ${loc.zone}, properties such as ${h0.name} (${h0.stars}) and ${h1.name} accommodate registered adult visitors when original ID rules and calm concierge etiquette are followed along ${loc.road}.`,
    `Because traffic around ${loc.landmarks[0]} fluctuates in the evening, staging companions close to ${loc.metro} keeps arrival windows consistently within ${loc.driveTime} for private hotel suites in ${shortLoc}.`,
    `First-time guests in ${loc.name} (${loc.vibe}) should strictly avoid online UPI deposits and verify physical likeness in person before settling any agreed Cash on Delivery fee.`,
  ];
  const intro = introPatterns[(idx * 3 + loc.pincode.charCodeAt(4)) % introPatterns.length];

  return { title, theme, intro, targets, h0, h1, shortLoc };
}

// ── Platform 1: Graph.org (DA 91) ──
const graphTokenCache = {};
async function getGraphToken(idx) {
  const personaIdx = idx % GRAPH_AUTHORS.length;
  const authorName = GRAPH_AUTHORS[personaIdx];
  const shortName = `NoidaCity${personaIdx + 1}`;
  if (graphTokenCache[shortName]) return { token: graphTokenCache[shortName], authorName };

  const qs = `short_name=${encodeURIComponent(shortName)}&author_name=${encodeURIComponent(authorName)}&author_url=${encodeURIComponent(DOMAIN)}`;
  const res = await httpsReq({ hostname: 'api.graph.org', path: `/createAccount?${qs}`, method: 'GET' });
  const parsed = JSON.parse(res.data);
  if (!parsed.ok || !parsed.result?.access_token) {
    throw new Error(`Graph account failed: ${res.data}`);
  }
  graphTokenCache[shortName] = parsed.result.access_token;
  return { token: parsed.result.access_token, authorName };
}

async function publishGraph(loc, copy, idx) {
  const { token, authorName } = await getGraphToken(idx);
  const { title, theme, intro, targets, h0, h1, shortLoc } = copy;
  const nodes = [
    {
      tag: 'p',
      children: [
        `${intro} For updated verified details in ${loc.name}, check `,
        { tag: 'a', attrs: { href: targets.primary.url }, children: [targets.primary.anchor] },
        '.',
      ],
    },
    { tag: 'h3', children: [`${theme} — ${loc.name}`] },
    {
      tag: 'ul',
      children: [
        { tag: 'li', children: [`Metro Hub: ${loc.metro} (${loc.driveTime} arrival)`] },
        { tag: 'li', children: [`Hotels: ${h0.name} (${h0.stars}) & ${h1.name}`] },
        { tag: 'li', children: [`Local Corridor: ${loc.road} (PIN ${loc.pincode})`] },
        { tag: 'li', children: [`Access Note: ${loc.residentialRule}`] },
      ],
    },
    {
      tag: 'p',
      children: [
        `Explore `,
        { tag: 'a', attrs: { href: targets.secondary.url }, children: [targets.secondary.anchor] },
        ` or `,
        { tag: 'a', attrs: { href: targets.extra.url }, children: [targets.extra.anchor] },
        `. Helpline: ${PHONE} | ${BRAND}, Sector 18 Noida 201301 (Entry #${idx + 1}).`,
      ],
    },
  ];

  const payload = JSON.stringify({
    access_token: token,
    title: `${title} [#${idx + 1}]`,
    author_name: authorName,
    author_url: targets.primary.url,
    content: JSON.stringify(nodes),
    return_content: false,
  });

  const res = await httpsReq(
    {
      hostname: 'api.graph.org',
      path: '/createPage',
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload) },
    },
    payload,
  );
  const parsed = JSON.parse(res.data);
  if (!parsed.ok || !parsed.result?.url) {
    throw new Error(`Graph createPage error: ${res.data}`);
  }
  return parsed.result.url;
}

// ── Platform 2: Rentry.co (DA 68-75) ──
async function publishRentry(loc, copy, idx) {
  const getRes = await httpsReq({
    hostname: 'rentry.co',
    path: '/',
    method: 'GET',
    headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' },
  });
  const cookie = (getRes.headers['set-cookie'] || []).join('; ');
  const csrf = cookie.match(/csrftoken=([^;]+)/)?.[1];
  if (!csrf) throw new Error(`Rentry CSRF missing (${getRes.statusCode})`);

  const { title, theme, intro, targets, h0, h1, shortLoc } = copy;
  const md = [
    `# ${title} (#${idx + 1})`,
    '',
    intro,
    '',
    `## ${theme} (${loc.name})`,
    `- **Primary Directory:** [${targets.primary.anchor}](${targets.primary.url})`,
    `- **Companion Resource:** [${targets.secondary.anchor}](${targets.secondary.url})`,
    `- **Main Hub:** [${targets.extra.anchor}](${targets.extra.url})`,
    `- **Transit:** ${loc.metro} (${loc.driveTime})`,
    `- **Key Hotels:** ${h0.name} & ${h1.name}`,
    `- **Access Note:** ${loc.residentialRule}`,
    '',
    `Contact: ${BRAND} | ${PHONE} | Sector 18, Noida, UP ${loc.pincode} | https://wa.me/${WHATSAPP}`,
  ].join('\n');

  const postData = `csrfmiddlewaretoken=${csrf}&text=${encodeURIComponent(md)}`;
  const postRes = await httpsReq(
    {
      hostname: 'rentry.co',
      path: '/api/new',
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(postData),
        'Cookie': cookie,
        'Referer': 'https://rentry.co/',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
      },
    },
    postData,
  );
  const parsed = JSON.parse(postRes.data);
  if (parsed.status === '200' && parsed.url) return parsed.url;
  throw new Error(`Rentry post failed: ${postRes.statusCode} ${postRes.data.slice(0, 120)}`);
}

// ── Platform 3: DPaste.org (_markdown) ──
async function publishDPasteOrg(loc, copy, idx) {
  const { title, theme, intro, targets, h0, h1 } = copy;
  const md = [
    `# ${title} [#${idx + 1}]`,
    '',
    intro,
    '',
    `### ${theme}`,
    `- [${targets.primary.anchor}](${targets.primary.url})`,
    `- [${targets.secondary.anchor}](${targets.secondary.url})`,
    `- [${targets.extra.anchor}](${targets.extra.url})`,
    `- Transit: ${loc.metro} (${loc.driveTime})`,
    `- Hotels: ${h0.name}, ${h1.name}`,
    `- Rule: ${loc.residentialRule}`,
    '',
    `NAP: ${BRAND} | ${PHONE} | Sector 18, Noida 201301 | ${DOMAIN}/`,
  ].join('\n');

  const body = querystring.stringify({ content: md, lexer: '_markdown', expires: 2592000 });
  const res = await httpsReq(
    {
      hostname: 'dpaste.org',
      path: '/api/',
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'Content-Length': Buffer.byteLength(body),
        'User-Agent': 'Mozilla/5.0',
      },
    },
    body,
  );
  const cleanUrl = res.data.replace(/["\s]/g, '').trim();
  if ((res.statusCode === 200 || res.statusCode === 201) && cleanUrl.startsWith('http')) {
    return cleanUrl;
  }
  throw new Error(`DPaste.org failed: ${res.statusCode} ${res.data.slice(0, 100)}`);
}

// ── Platform 4: Paste.rs ──
async function publishPasteRs(loc, copy, idx) {
  const { title, theme, intro, targets, h0, h1 } = copy;
  const txt = [
    `${title} (#${idx + 1})`,
    `================================================`,
    intro,
    ``,
    `${theme} (${loc.name}, PIN ${loc.pincode})`,
    `* ${targets.primary.anchor}: ${targets.primary.url}`,
    `* ${targets.secondary.anchor}: ${targets.secondary.url}`,
    `* ${targets.extra.anchor}: ${targets.extra.url}`,
    `* Metro: ${loc.metro} | Drive Window: ${loc.driveTime}`,
    `* Hotels: ${h0.name} & ${h1.name}`,
    `* Directory NAP: ${BRAND} | ${PHONE} | Sector 18, Noida`,
  ].join('\n');

  const res = await httpsReq(
    {
      hostname: 'paste.rs',
      path: '/',
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain',
        'Content-Length': Buffer.byteLength(txt),
        'User-Agent': 'curl/8.0',
      },
    },
    txt,
  );
  const cleanUrl = res.data.trim();
  if ((res.statusCode === 200 || res.statusCode === 201 || res.statusCode === 206) && cleanUrl.startsWith('http')) {
    return cleanUrl;
  }
  throw new Error(`Paste.rs failed: ${res.statusCode} ${res.data.slice(0, 100)}`);
}

// ── Platform 5: Paste.c-net.org ──
async function publishPasteCNet(loc, copy, idx) {
  const { title, theme, intro, targets, h0 } = copy;
  const txt = [
    `# ${title} (#${idx + 1})`,
    intro,
    ``,
    `Theme: ${theme}`,
    `Location: ${loc.name} (${loc.zone}) near ${loc.landmarks[0]}`,
    `Primary Resource: ${targets.primary.url} (${targets.primary.anchor})`,
    `Secondary Resource: ${targets.secondary.url} (${targets.secondary.anchor})`,
    `Hub: ${targets.extra.url} | Hotel Ref: ${h0.name} | Transit: ${loc.metro}`,
    `Helpline: ${PHONE} | ${BRAND}, Sector 18 Noida 201301`,
    '',
  ].join('\n');

  const res = await httpsReq(
    {
      hostname: 'paste.c-net.org',
      path: '/',
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain',
        'Content-Length': Buffer.byteLength(txt),
        'User-Agent': 'curl/8.0',
      },
    },
    txt,
  );
  const cleanUrl = res.data.trim().split(/\s+/)[0];
  if ((res.statusCode === 200 || res.statusCode === 201) && cleanUrl.startsWith('http')) {
    return cleanUrl;
  }
  throw new Error(`Paste.c-net.org failed: ${res.statusCode} ${res.data.slice(0, 100)}`);
}

async function verifyUrl(liveUrl) {
  try {
    const u = new URL(liveUrl);
    const res = await httpsReq({
      hostname: u.hostname,
      path: `${u.pathname}${u.search || ''}`,
      method: 'GET',
      headers: { 'User-Agent': 'Mozilla/5.0' },
    });
    return res.statusCode;
  } catch (err) {
    return `ERR:${err.message}`;
  }
}

async function main() {
  const TARGET_COUNT = 200;
  // Balanced multi-platform schedule totaling 200 slots across 5 working domains
  const plan = [];
  for (let i = 0; i < 80; i++) plan.push('graph.org');
  for (let i = 0; i < 40; i++) plan.push('rentry.co');
  for (let i = 0; i < 40; i++) plan.push('dpaste.org');
  for (let i = 0; i < 20; i++) plan.push('paste.rs');
  for (let i = 0; i < 20; i++) plan.push('paste.c-net.org');

  // Interleave platforms smoothly instead of pounding one host 80 times in a row
  const interleaved = [];
  const buckets = {
    'graph.org': 80,
    'rentry.co': 40,
    'dpaste.org': 40,
    'paste.rs': 20,
    'paste.c-net.org': 20,
  };
  const order = ['graph.org', 'rentry.co', 'graph.org', 'dpaste.org', 'graph.org', 'paste.rs', 'rentry.co', 'dpaste.org', 'graph.org', 'paste.c-net.org'];
  let guard = 0;
  while (interleaved.length < TARGET_COUNT && guard < 1000) {
    for (const p of order) {
      if (buckets[p] > 0 && interleaved.length < TARGET_COUNT) {
        interleaved.push(p);
        buckets[p] -= 1;
      }
    }
    guard += 1;
  }

  const publishers = {
    'graph.org': publishGraph,
    'rentry.co': publishRentry,
    'dpaste.org': publishDPasteOrg,
    'paste.rs': publishPasteRs,
    'paste.c-net.org': publishPasteCNet,
  };
  const daMap = {
    'graph.org': 91,
    'rentry.co': 68,
    'dpaste.org': 55,
    'paste.rs': 55,
    'paste.c-net.org': 58,
  };

  const disabledPlatforms = new Set();
  const consecutiveFails = {};
  const liveLinks = [];
  const failures = [];

  console.log(`Starting multi-platform 200 backlink publish across 5 root domains...`);

  for (let i = 0; i < TARGET_COUNT; i += 1) {
    const loc = getLocalityBySlug(PRIORITY_AREA_ORDER[i % PRIORITY_AREA_ORDER.length]);
    const copy = buildUniqueCopy(loc, i);
    const preferred = interleaved[i];

    // Pick preferred if healthy, otherwise try remaining healthy platforms cleanly
    const tryOrder = [
      preferred,
      'graph.org',
      'dpaste.org',
      'rentry.co',
      'paste.rs',
      'paste.c-net.org',
    ].filter((p, pos, arr) => !disabledPlatforms.has(p) && arr.indexOf(p) === pos);

    let published = false;
    for (const plat of tryOrder) {
      try {
        const liveUrl = await publishers[plat](loc, copy, i);
        const verifyCode = await verifyUrl(liveUrl);
        consecutiveFails[plat] = 0;
        liveLinks.push({
          index: liveLinks.length + 1,
          platform: plat,
          da: daMap[plat],
          areaSlug: loc.slug,
          areaName: loc.name,
          title: copy.title,
          primaryAnchor: copy.targets.primary.anchor,
          primaryTargetUrl: copy.targets.primary.url,
          secondaryTargetUrl: copy.targets.secondary.url,
          liveUrl,
          httpVerifyStatus: verifyCode,
          publishedAt: new Date().toISOString(),
        });
        console.log(`[${liveLinks.length}/${TARGET_COUNT}] ✓ ${plat} (${verifyCode}) | ${loc.slug} -> ${liveUrl}`);
        published = true;
        break;
      } catch (err) {
        failures.push({ slot: i + 1, platform: plat, error: err.message });
        consecutiveFails[plat] = (consecutiveFails[plat] || 0) + 1;
        console.warn(`[Slot ${i + 1}] ${plat} failed (${consecutiveFails[plat]}): ${err.message}`);
        if (consecutiveFails[plat] >= 2 || /429|Too Many|banned/i.test(err.message)) {
          disabledPlatforms.add(plat);
        }
        await delay(500);
      }
    }

    if (!published) {
      console.error(`Slot ${i + 1}: all healthy platforms failed!`);
    }

    // Natural pacing to avoid aggressive burst rate limits
    await delay(250);
  }

  const byPlatform = {};
  const byVerify = {};
  for (const l of liveLinks) {
    byPlatform[l.platform] = (byPlatform[l.platform] || 0) + 1;
    const vk = String(l.httpVerifyStatus);
    byVerify[vk] = (byVerify[vk] || 0) + 1;
  }

  const outreachDir = path.join(__dirname, '..', 'outreach');
  fs.mkdirSync(outreachDir, { recursive: true });

  const jsonPayload = {
    generatedAt: new Date().toISOString(),
    totalPublished: liveLinks.length,
    platformBreakdown: byPlatform,
    httpVerificationSummary: byVerify,
    fallbackFailuresCount: failures.length,
    links: liveLinks,
    failures,
  };
  fs.writeFileSync(path.join(outreachDir, 'LIVE_200_BACKLINKS.json'), JSON.stringify(jsonPayload, null, 2), 'utf8');

  let md = `# 200 Live Published Multi-Platform Backlinks Report\n\n`;
  md += `Generated: ${jsonPayload.generatedAt}\n`;
  md += `Total Published: **${liveLinks.length} / ${TARGET_COUNT}**\n\n`;
  md += `## Platform Breakdown\n`;
  Object.entries(byPlatform).forEach(([k, v]) => {
    md += `- **${k}** (DA ${daMap[k]}): **${v}** live backlinks\n`;
  });
  md += `\n## HTTP Verification Summary\n`;
  Object.entries(byVerify).forEach(([k, v]) => {
    md += `- \`HTTP ${k}\`: **${v}**\n`;
  });
  md += `\n## Complete Verified Backlinks List\n`;
  liveLinks.forEach((l) => {
    md += `${l.index}. **[${l.platform}]** (${l.areaName}) — [${l.liveUrl}](${l.liveUrl}) [Verify: \`${l.httpVerifyStatus}\`] -> Anchor \`${l.primaryAnchor}\` -> \`${l.primaryTargetUrl}\` & \`${l.secondaryTargetUrl}\`\n`;
  });
  fs.writeFileSync(path.join(outreachDir, 'LIVE_200_BACKLINKS.md'), md, 'utf8');

  console.log('\n=== FINAL 200 BACKLINKS SUMMARY ===');
  console.log('Total Published:', liveLinks.length);
  console.log('By Platform:', byPlatform);
  console.log('Verify Statuses:', byVerify);
  console.log('Saved to outreach/LIVE_200_BACKLINKS.json & outreach/LIVE_200_BACKLINKS.md');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
