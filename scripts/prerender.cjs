const fs = require('fs');
const path = require('path');
const esbuild = require('esbuild');

const distDir = path.join(__dirname, '..', 'dist');
const indexPath = path.join(distDir, 'index.html');
const DOMAIN = 'https://wenoidaescorts.com';
const BRAND = 'Escorts Hub Noida';
const PHONE = '+91 8218125815';
const PHONE_CLEAN = '8218125815';

if (!fs.existsSync(indexPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(indexPath, 'utf8');
const uniqueCatalog = require('../src/data/uniqueSeoCatalog.json');

// Load Single Source of Truth: src/data/noidaAreasData.ts
function loadNoidaAreasData() {
  const tsPath = path.join(__dirname, '..', 'src', 'data', 'noidaAreasData.ts');
  const tsSource = fs.readFileSync(tsPath, 'utf8');
  const transformed = esbuild.transformSync(tsSource, { loader: 'ts', format: 'cjs' });
  const mod = { exports: {} };
  new Function('exports', 'module', 'require', transformed.code)(mod.exports, mod, require);
  return mod.exports.NOIDA_AREAS_DATA;
}

const NOIDA_AREAS_DATA = loadNoidaAreasData();

function escHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escAttr(str) {
  return String(str || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;');
}

function pickMetaDesc(candidates, maxLen = 158) {
  for (const raw of candidates) {
    const clean = String(raw || '')
      .replace(/[🟢⚡【】✅🔥]/g, '')
      .replace(/\s+/g, ' ')
      .replace(/\.{2,}$/, '.')
      .trim();
    if (clean && clean.length <= maxLen) return clean;
  }
  const fallback = String(candidates[candidates.length - 1] || '')
    .replace(/[🟢⚡【】✅🔥]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (fallback.length <= maxLen) return fallback;
  const sliced = fallback.slice(0, maxLen - 1).replace(/\s+\S*$/, '').replace(/[,;:.&\s]+$/, '');
  return `${sliced}.`;
}

// ── Categories Silo ───────────────────────────────────────────
const CATEGORIES = [
  {
    slug: 'call-girls',
    name: 'Call Girls',
    keyword: 'call girls and VIP escort models',
    h1: 'Call Girls in Noida',
    title: uniqueCatalog.categoryTitles['call-girls'],
    desc: 'Book verified call girls in Noida with 100% real photos. 24/7 hotel outcall, prompt 20-min arrival & Cash on Delivery. Call 8218125815.'
  },
  {
    slug: 'vip-escorts',
    name: 'VIP Escorts',
    keyword: 'VIP escort models, cabin crew and luxury companions',
    h1: 'VIP Escorts in Noida',
    title: uniqueCatalog.categoryTitles['vip-escorts'],
    desc: 'Verified VIP escorts, air hostesses & luxury models in Noida. Doorstep 24/7 5-star hotel outcall, real photos & Cash on Delivery. Call 8218125815.'
  },
  {
    slug: 'russian-escorts',
    name: 'Russian Escorts',
    keyword: 'Russian escorts and foreign VIP models',
    h1: 'Russian Escorts in Noida',
    title: uniqueCatalog.categoryTitles['russian-escorts'],
    desc: 'Verified Russian escorts and foreign VIP models in Noida. 24/7 5-star hotel outcall, real photos & 35-min transfer. Call 8218125815.'
  },
  {
    slug: 'transsexual',
    name: 'Transsexual',
    keyword: 'transsexual companions and verified TS models',
    h1: 'Transsexual Escorts in Noida',
    title: uniqueCatalog.categoryTitles['transsexual'],
    desc: 'Verified transsexual & TS companions in Noida. Discreet 24/7 hotel outcalls, real photos & zero advance COD. Call 8218125815.'
  },
  {
    slug: 'adult-meetings',
    name: 'Adult Meetings',
    keyword: 'casual adult meetings and discreet evening dates',
    h1: 'Adult Meetings in Noida',
    title: uniqueCatalog.categoryTitles['adult-meetings'],
    desc: 'Discreet adult meetings and casual dating in Noida. Verified independent companions, full privacy & 20-min hotel outcall. Call 8218125815.'
  }
];

const LOCALITIES = Object.values(NOIDA_AREAS_DATA);
const { CLASSIFIED_ADS } = require('./portalData.cjs');
const blogMod = require('./blogData.cjs');
const ALL_BLOG_POSTS = blogMod.BLOG_POSTS || blogMod.BLOGS || [];
const { getReleasedBlogs } = require('./blogFilter.cjs');
const includeScheduled = process.argv.includes('--include-scheduled') || process.env.INCLUDE_SCHEDULED_BLOGS === 'true';
const BLOG_POSTS = getReleasedBlogs(ALL_BLOG_POSTS, new Date(), includeScheduled);

const CURRENT_DATE_ISO = new Date().toISOString();
const CURRENT_DATE_DISPLAY = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

function renderProfileCardsGrid(ads) {
  const list = (ads || []).slice(0, 6);
  if (!list.length) return '';
  return `
    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-4">
      ${list.map((ad, idx) => {
        const firstName = ad.title.split(/\s[—:|(•-]/)[0].trim();
        const imgSrc = (ad.images && ad.images[0]) || '/ecj-mark.svg';
        return `
        <a href="/${ad.categorySlug}/${ad.localitySlug}/${ad.slug}/" class="group bg-slate-50 border border-slate-200 hover:border-amber-400 rounded-xl overflow-hidden flex flex-col justify-between transition-all">
          <div class="relative aspect-[3/4] bg-slate-200 overflow-hidden">
            <img src="${escAttr(imgSrc)}" alt="${escAttr(ad.alt || ad.title)}" width="300" height="400" loading="${idx < 2 ? 'eager' : 'lazy'}" decoding="async" class="w-full h-full object-cover object-top" />
            <span class="absolute top-1.5 left-1.5 bg-emerald-600 text-white text-[9px] font-black uppercase px-1.5 py-0.5 rounded">Verified</span>
            <span class="absolute bottom-1.5 right-1.5 bg-slate-900/90 text-amber-300 text-[10px] font-black px-1.5 py-0.5 rounded">${escHtml(ad.rates?.perHour || '₹3,000')}/hr</span>
          </div>
          <div class="p-2 flex-1 flex flex-col justify-between">
            <h3 class="font-black text-xs text-slate-900 truncate">${escHtml(firstName)} (${ad.age || 23})</h3>
            <p class="text-[11px] text-slate-500 truncate mt-0.5">${escHtml(ad.locality)}</p>
          </div>
        </a>`;
      }).join('')}
    </div>`;
}

// Builds genuinely unique per-area HTML directly from NOIDA_AREAS_DATA
function buildUniqueAreaBodyHtml(area, categoryObj) {
  const isDedicatedArea = !categoryObj;
  const catSlug = categoryObj ? categoryObj.slug : 'call-girls';
  const catName = categoryObj ? categoryObj.name : 'Verified Companions';
  const localAds = CLASSIFIED_ADS.filter((a) => a.localitySlug === area.slug);
  const matchingAds = isDedicatedArea
    ? localAds
    : localAds.filter((a) => a.categorySlug === catSlug);
  const displayAds = matchingAds.length > 0 ? matchingAds : localAds.length > 0 ? localAds : CLASSIFIED_ADS.slice(0, 6);

  const catAngleMap = {
    'call-girls': {
      heading: `Independent Call Girls & Doorstep Screening in ${area.name}`,
      lead: `Clients arranging verified independent call girls in ${area.name} prioritize live photo alignment, punctual arrival near ${area.metro}, and direct Cash on Delivery settlement inside ${area.hotels[0]?.name || area.landmarks[0]} or private gated residences.`
    },
    'vip-escorts': {
      heading: `Elite VIP Models & Executive Suite Companions in ${area.name}`,
      lead: `Executives and founders hosted at ${area.hotels[0]?.name || area.name} choose articulated runway talent and cabin crew hostesses fluent in fine-dining protocol around ${area.landmarks[0]} with discreet elevator check-ins.`
    },
    'russian-escorts': {
      heading: `Authentic Russian & Foreign VIP Companions Servicing ${area.name}`,
      lead: `Vetted Eastern European and continental companions travel across NCR corridors to meet guests at ${area.hotels[0]?.name || area.name}. Allow 35–45 minutes cab transfer via ${area.metro} for unhurried two-hour or overnight bookings.`
    },
    'transsexual': {
      heading: `Discreet Transsexual & TS Companionship in ${area.name}`,
      lead: `Inclusive, non-judgmental TS companion appointments around ${area.landmarks[0]} and ${area.metro} focus on private solo cab arrivals, mutual comfort boundaries, and straightforward Cash on Delivery terms.`
    },
    'adult-meetings': {
      heading: `Consenting Adult Meetings & Relaxed Evening Dates in ${area.name}`,
      lead: `Designed for spontaneous evening drinks around ${area.landmarks[0]} transitioning smoothly into private relaxation at ${area.hotels[0]?.name || area.name} without agency pressure or subscription fees.`
    }
  };

  const overviewHtml = (area.overview || []).map((p) => `<p>${escHtml(p)}</p>`).join('\n');
  const hotelsHtml = (area.hotels || []).map((h) => `
    <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
      <div class="flex items-center justify-between mb-1">
        <span class="text-[11px] font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">${escHtml(h.stars)}</span>
        <span class="text-[11px] font-bold text-emerald-700">${escHtml(area.eta)}</span>
      </div>
      <h3 class="font-bold text-slate-900 text-sm mb-1">${escHtml(h.name)}</h3>
      <p class="text-xs text-slate-600 leading-relaxed">${escHtml(h.notes)}</p>
    </div>`).join('\n');

  const pricingHtml = (area.pricing || []).map((pr) => `
    <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
      <div class="text-xs font-bold text-rose-700 uppercase">${escHtml(pr.tier)}</div>
      <div class="text-lg font-black text-slate-900 my-1">${escHtml(pr.rate)}</div>
      <div class="text-xs font-semibold text-slate-700 mb-1">${escHtml(pr.duration)}</div>
      <p class="text-xs text-slate-600">${escHtml(pr.includes)}</p>
    </div>`).join('\n');

  const reviewsHtml = (area.reviews || []).map((rev) => `
    <div class="p-4 rounded-xl bg-white border border-slate-200">
      <div class="flex items-center justify-between text-xs font-bold text-slate-900 mb-1">
        <span>${escHtml(rev.clientName)} — ${escHtml(rev.hotelOrLocation)}</span>
        <span class="text-amber-600">★ ${rev.rating}/5 • ${escHtml(rev.date)}</span>
      </div>
      <p class="text-xs text-slate-600 italic leading-relaxed">"${escHtml(rev.reviewText)}"</p>
    </div>`).join('\n');

  const faqsHtml = (area.faqs || []).map((faq) => `
    <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
      <h3 class="text-xs sm:text-sm font-black text-slate-900 mb-1">${escHtml(faq.question)}</h3>
      <p class="text-xs text-slate-600 leading-relaxed">${escHtml(faq.answer)}</p>
    </div>`).join('\n');

  const adjHtml = (area.adjacentSectors || []).map((adj) => `
    <a href="/${isDedicatedArea ? 'area' : catSlug}/${adj.slug}/" class="p-3 rounded-xl bg-slate-50 hover:bg-amber-50 border border-slate-200 hover:border-amber-400 text-xs font-bold text-slate-900 hover:text-amber-700 block">
      ${escHtml(isDedicatedArea ? `${adj.name} Guide` : `${catName} in ${adj.name}`)} →
    </a>`).join('\n');

  const catAngle = categoryObj ? catAngleMap[categoryObj.slug] : null;

  return `
    <article class="space-y-6 text-slate-700 leading-relaxed text-sm">
      ${catAngle ? `
      <section class="bg-white border border-rose-200 rounded-2xl p-6 shadow-sm">
        <h2 class="text-xl font-black text-slate-900 mb-2">${escHtml(catAngle.heading)}</h2>
        <p>${escHtml(catAngle.lead)}</p>
      </section>` : ''}

      <section class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
        <h2 class="text-xl font-black text-slate-900">Neighborhood Overview &amp; Verified Outcall Guide for ${escHtml(area.name)}</h2>
        ${overviewHtml}
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-slate-100 text-xs">
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <strong class="block text-slate-900 mb-1">Metro &amp; Transit Hub</strong>
            <span>${escHtml(area.metro)}</span>
          </div>
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <strong class="block text-slate-900 mb-1">Key Landmarks</strong>
            <span>${escHtml((area.landmarks || []).join(', '))}</span>
          </div>
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <strong class="block text-slate-900 mb-1">Dispatch Speed</strong>
            <span>${escHtml(area.eta)} (${escHtml(area.driveTime)})</span>
          </div>
        </div>
      </section>

      <section class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h2 class="text-lg font-black text-slate-900 mb-2">Active Verified Profiles in ${escHtml(area.name)}</h2>
        <p class="text-xs text-slate-600">Stationed closest to ${escHtml(area.landmarks[0] || area.name)} for prompt doorstep arrival:</p>
        ${renderProfileCardsGrid(displayAds)}
      </section>

      <section class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
        <h2 class="text-lg font-black text-slate-900">Recommended 4-Star &amp; 5-Star Hotels in ${escHtml(area.name)}</h2>
        <p class="text-xs sm:text-sm text-slate-600">${escHtml(area.hotelOutcallGuide)}</p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">
          ${hotelsHtml}
        </div>
        <div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-slate-700 mt-3">
          <strong class="text-emerald-900">Discretion &amp; Entry Protocol:</strong> ${escHtml(area.discretionNotice)}
        </div>
      </section>

      <section class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h2 class="text-lg font-black text-slate-900 mb-3">Local Session Rates in ${escHtml(area.name)} (COD)</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
          ${pricingHtml}
        </div>
      </section>

      <section class="bg-slate-50 border border-slate-200 rounded-2xl p-6">
        <h2 class="text-lg font-black text-slate-900 mb-3">Verified Guest Feedback — ${escHtml(area.name)}</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          ${reviewsHtml}
        </div>
      </section>

      <section class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h2 class="text-lg font-black text-slate-900 mb-3">Frequently Asked Questions — ${escHtml(area.name)}</h2>
        <div class="space-y-3">
          ${faqsHtml}
        </div>
      </section>

      <section class="bg-slate-50 border border-slate-200 rounded-2xl p-5">
        <h2 class="text-sm font-black text-slate-900 mb-3">Compare Categories &amp; Nearby Sectors Around ${escHtml(area.name)}</h2>
        <div class="flex flex-wrap gap-2 mb-4 text-xs">
          ${CATEGORIES.map((c) => `
            <a href="/${c.slug}/${area.slug}/" class="px-3 py-1.5 rounded-lg border ${categoryObj && c.slug === categoryObj.slug ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-800 border-slate-200 hover:border-amber-400'} font-semibold">
              ${escHtml(c.name)} in ${escHtml(area.name)}
            </a>
          `).join('')}
          <a href="/area/${area.slug}/" class="px-3 py-1.5 rounded-lg border ${isDedicatedArea ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-rose-700 border-rose-200'} font-bold">
            ${escHtml(area.name)} Area Guide
          </a>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          ${adjHtml}
        </div>
      </section>
    </article>
  `;
}

// ── Build Routes Collection ───────────────────────────────────
const subRoutes = [];

// 0. Homepage
subRoutes.push({
  path: '',
  title: uniqueCatalog.staticTitles[''],
  desc: 'Verified Call Girl Noida & Escorts Service Noida with real photos. Fast 20-min hotel outcall across Sector 18, 62 & Expressway. Cash on Delivery, zero advance!',
  h1: 'Escorts in Noida & Verified Call Girls',
  h2: 'Doorstep 24/7 verified VIP hotel outcalls near DLF Mall of India & Noida Expressway',
  isHome: true
});

// 1. Category Hubs (5 Silos)
CATEGORIES.forEach((cat) => {
  subRoutes.push({
    path: cat.slug,
    title: cat.title,
    desc: cat.desc,
    h1: cat.h1,
    h2: 'Verified 24/7 Doorstep Service Across All 18 Noida & NCR Sectors',
    locName: 'Noida & NCR',
    catName: cat.name,
    keyword: cat.keyword,
    landmark: 'all 18 prime sectors across Central Noida, Expressway & Greater Noida',
    isCategoryHub: true,
    catObj: cat
  });
});

// 2. Category × Locality Combinations (90 Hyperlocal Landing Pages)
CATEGORIES.forEach((cat) => {
  LOCALITIES.forEach((area) => {
    const isCallGirl = cat.slug === 'call-girls';
    const key = `${cat.slug}/${area.slug}`;
    const pageTitle = uniqueCatalog.catLocTitles[key] || `${cat.name} in ${area.name}`;
    const metaDesc = pickMetaDesc([
      `Book verified ${isCallGirl ? 'call girls' : cat.name.toLowerCase()} in ${area.name} near ${area.landmarks[0]}. Real photos, ${area.eta} outcall & Cash on Delivery. Call 8218125815.`,
      `Verified ${isCallGirl ? 'call girls' : cat.name.toLowerCase()} in ${area.name} with real photos. ${area.eta} outcall near ${area.landmarks[0]}. Zero advance COD.`
    ]);

    subRoutes.push({
      path: key,
      title: pageTitle,
      desc: metaDesc,
      h1: `${cat.name} in ${area.name}`,
      h2: `100% Real Photo Verified Profiles & ${area.eta} Outcall near ${area.landmarks[0]}`,
      locName: `${area.name}, Noida NCR`,
      catName: cat.name,
      keyword: cat.keyword,
      landmark: area.landmarks.join(', '),
      areaObj: area,
      catObj: cat,
      isLocalityPage: true
    });
  });
});

// 2b. Dedicated Hyperlocal Area Hubs (/area/:slug/)
LOCALITIES.forEach((area) => {
  const areaTitle = uniqueCatalog.areaTitles[area.slug] || area.metaTitle;
  const areaDesc = pickMetaDesc([
    area.metaDescription,
    `Complete ${area.name} outcall guide covering ${area.hotels[0]?.name || area.landmarks[0]}, ${area.metro.split('(')[0].trim()} & COD terms. Call 8218125815.`
  ]);

  subRoutes.push({
    path: `area/${area.slug}`,
    title: areaTitle,
    desc: areaDesc,
    h1: area.h1,
    h2: `Complete Hotel Guide, ${area.metro.split('(')[0].trim()} & ${area.eta} Arrival near ${area.landmarks[0]}`,
    locName: `${area.name}, Noida NCR`,
    catName: 'Area Guide',
    keyword: (area.keywords || []).join(', '),
    landmark: area.landmarks.join(', '),
    areaObj: area,
    catObj: null,
    isLocalityPage: true,
    isDedicatedAreaPage: true
  });
});

// 3. Info & Legal Pages
const INFO_PAGES = [
  {
    path: 'booking',
    title: uniqueCatalog.staticTitles['booking'],
    desc: 'Book verified outcall escorts in Noida with complete privacy. Fast 20-min hotel arrival in Sector 18, 62 & Expressway. Call or WhatsApp 8218125815 now.',
    h1: 'Fast 24/7 Companion Booking in Noida',
    h2: 'Instant 20-Minute Hotel Outcall Dispatch Across All 18 Noida Sectors'
  },
  {
    path: 'safety-guide',
    title: uniqueCatalog.staticTitles['safety-guide'],
    desc: 'Mandatory scam prevention tips, safety guidelines, and direct booking safety protocols in Noida & NCR with complete privacy. Call 8218125815.',
    h1: 'Safety Guidelines & Scam Prevention',
    h2: 'Verified 24/7 Dispatch & 100% Discreet Verification Protocols in Noida'
  },
  {
    path: 'noida-areas',
    title: uniqueCatalog.staticTitles['noida-areas'],
    desc: 'Browse verified escort services, call girls, and companion hubs across all 18 localities in Noida, Greater Noida & Ghaziabad. Call 8218125815.',
    h1: 'Noida & NCR Localities Directory',
    h2: 'Hyperlocal Escort Service & VIP Companions Coverage Across 18 Sectors',
    isAreasHub: true
  },
  {
    path: 'about',
    title: uniqueCatalog.staticTitles['about'],
    desc: 'Learn about Escorts Hub Noida, the premier verified adult classifieds and companion directory in Noida and surrounding NCR. 100% real photos.',
    h1: 'About Escorts Hub Noida',
    h2: 'NCR Premier Verified Companion Network with Strict Photo Verification Policy'
  },
  {
    path: 'contact',
    title: uniqueCatalog.staticTitles['contact'],
    desc: 'Get in touch with Escorts Hub Noida 24/7 support for outcall bookings, advertiser onboarding, and companion inquiries. Call or WhatsApp 8218125815.',
    h1: 'Contact Escorts Hub Noida',
    h2: '24/7 Direct WhatsApp & Phone Helpline: +91 8218125815'
  },
  {
    path: 'faq',
    title: uniqueCatalog.staticTitles['faq'],
    desc: 'Common questions about escort services, outcall hotel visits, pricing, payment safety, and discretion in Noida. Verified companion payment. Call 8218125815.',
    h1: 'Frequently Asked Questions (FAQ)',
    h2: 'Clear, Transparent Answers on Booking, Hotel Outcalls & Discretion'
  },
  {
    path: 'gallery',
    title: uniqueCatalog.staticTitles['gallery'],
    desc: 'Explore 100% genuine photo verified VIP models, college girls, and luxury suite companions across all 18 Noida & NCR sectors. Call +91 8218125815.',
    h1: 'VIP Companions & Outcall Gallery',
    h2: '100% Genuine Photo Verified Profiles in Noida Sector 18, 62 & Expressway'
  },
  {
    path: 'terms',
    title: uniqueCatalog.staticTitles['terms'],
    desc: 'Terms of Service, age verification (18+), and advertising guidelines for Escorts Hub Noida. Read our user policies and safety standards.',
    h1: 'Terms and Conditions',
    h2: 'Strict 18+ Age Compliance & Terms of Use for Escorts Hub Noida',
    noIndex: true
  },
  {
    path: 'privacy',
    title: uniqueCatalog.staticTitles['privacy'],
    desc: 'Privacy Notice and data protection guidelines ensuring 100% confidentiality, zero tracking, and safe browsing for Escorts Hub Noida users.',
    h1: 'Privacy Policy',
    h2: '100% Client Confidentiality & Personal Data Protection',
    noIndex: true
  },
  {
    path: 'refund',
    title: uniqueCatalog.staticTitles['refund'],
    desc: 'Read the official refund and cancellation policy of Escorts Hub Noida. Because we operate on direct hotel outcall, you have zero risk.',
    h1: 'Refund & Cancellation Policy',
    h2: 'Transparent Right of Refusal at the Door with Full Discretion Guarantee',
    noIndex: true
  },
  {
    path: 'noida-escorts',
    title: uniqueCatalog.staticTitles['noida-escorts'],
    desc: 'Official 2026 Noida escorts price list and step-by-step hotel outcall booking guide. Transparent per-hour rates, zero advance, 20-min arrival in Noida & NCR.',
    h1: 'Noida Escorts Price List & Booking Guide (2026)',
    h2: 'Transparent Pricing Tiers, Exact Inclusions & 4-Step Outcall Sequence',
    locName: 'Noida',
    keyword: 'noida escorts price list and booking guide',
    landmark: 'Sector 18, Sector 62, Expressway and Radisson Blu Hotel Noida'
  }
];

subRoutes.push(...INFO_PAGES);

// Blog Hub & Articles
subRoutes.push({
  path: 'blog',
  title: uniqueCatalog.staticTitles['blog'],
  desc: 'Read comprehensive guides, safety protocols, hotel outcall recommendations, and advice for verified companions in Noida & NCR. Call 8218125815.',
  h1: 'Noida Companion Insights & Guides',
  h2: 'Expert Guides, Anti-Scam Protocols & 5-Star Hotel Outcall Recommendations',
  locName: 'Noida & NCR',
  catName: 'Blog',
  isBlogHub: true
});

BLOG_POSTS.forEach((post) => {
  subRoutes.push({
    path: `blog/${post.slug}`,
    title: (post.metaTitle || post.title).slice(0, 62).trim(),
    desc: pickMetaDesc([post.metaDescription || post.excerpt]),
    h1: post.title,
    h2: post.excerpt,
    catName: post.category,
    locName: 'Noida',
    isArticle: true,
    articleContent: post.content,
    datePublished: post.date,
    keywords: post.keywords ? post.keywords.join(', ') : 'escorts in noida, hotel outcall'
  });
});

// 100 Classified Profiles
CLASSIFIED_ADS.forEach((ad) => {
  subRoutes.push({
    path: `${ad.categorySlug}/${ad.localitySlug}/${ad.slug}`,
    title: (ad.metaTitle || ad.title).slice(0, 62).trim(),
    desc: pickMetaDesc([
      ad.metaDescription,
      `Book ${ad.title} (${ad.age} Yrs) in ${ad.locality}. 100% verified real photos, 20-min hotel outcall & Cash on Delivery. Call 8218125815.`
    ]),
    h1: ad.title,
    h2: ad.tagline || `${ad.services ? ad.services.join(' • ') : 'Verified VIP Outcall'} | ${ad.locality}`,
    catName: ad.categorySlug,
    locName: ad.locality,
    adObj: ad,
    isProfile: true
  });
});

// Remove any stale pre-rendered dirs for rolled-back Noida hub pages
['escorts-in-noida', 'noida', 'call-girl-in-noida', 'escorts-service-in-noida', 'call'].forEach((stale) => {
  const p = path.join(distDir, stale);
  if (fs.existsSync(p)) {
    fs.rmSync(p, { recursive: true, force: true });
  }
});

console.log(`Starting SSG Pre-rendering script for ${subRoutes.length} programmatic routes...`);

let count = 0;
subRoutes.forEach((route) => {
  const routeDir = path.join(distDir, route.path);
  if (!fs.existsSync(routeDir)) {
    fs.mkdirSync(routeDir, { recursive: true });
  }

  let routeHtml = baseHtml;
  const canonicalUrl = `${DOMAIN}/${route.path ? (route.path.endsWith('/') ? route.path : `${route.path}/`) : ''}`;
  const cleanDesc = pickMetaDesc([route.desc], 155);
  const safeTitle = escAttr(route.title);
  const safeDesc = escAttr(cleanDesc);

  routeHtml = routeHtml.replace(/<title>.*?<\/title>/, `<title>${escHtml(route.title)}</title>`);
  routeHtml = routeHtml.replace(/<meta name="description" content=".*?" \/>/, `<meta name="description" content="${safeDesc}" />`);
  routeHtml = routeHtml.replace(/<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${canonicalUrl}" />`);

  if (route.noIndex) {
    routeHtml = routeHtml
      .replace(/<meta name="robots" content=".*?" \/>/, '<meta name="robots" content="noindex, follow" />')
      .replace(/<meta name="googlebot" content=".*?" \/>/, '<meta name="googlebot" content="noindex, follow" />');
  }

  routeHtml = routeHtml.replace(/<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${safeTitle}" />`);
  routeHtml = routeHtml.replace(/<meta property="og:description" content=".*?" \/>/, `<meta property="og:description" content="${safeDesc}" />`);
  routeHtml = routeHtml.replace(/<meta property="og:url" content=".*?" \/>/, `<meta property="og:url" content="${canonicalUrl}" />`);
  routeHtml = routeHtml.replace(/<meta name="twitter:title" content=".*?" \/>/, `<meta name="twitter:title" content="${safeTitle}" />`);
  routeHtml = routeHtml.replace(/<meta name="twitter:description" content=".*?" \/>/, `<meta name="twitter:description" content="${safeDesc}" />`);

  routeHtml = routeHtml.replace(/"dateModified":\s*".*?"/, `"dateModified": "${CURRENT_DATE_ISO}"`);
  routeHtml = routeHtml.replace(/"headline":\s*".*?"/, `"headline": "${route.title.replace(/"/g, '\\"')}"`);

  const routeKeywords = route.keywords || 'escorts in noida, noida escorts, call girls in noida, sector 18 escorts, hotel outcall noida';
  routeHtml = routeHtml.replace(/<meta name="keywords" content=".*?" \/>/, `<meta name="keywords" content="${escAttr(routeKeywords)}" />`);

  // Structured Data
  let schemaTags = '';
  if (route.isArticle) {
    schemaTags = `<script type="application/ld+json" id="static-page-schema">${JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BlogPosting',
          headline: route.h1,
          description: route.desc,
          datePublished: route.datePublished || '2026-01-15T10:00:00+05:30',
          dateModified: CURRENT_DATE_ISO,
          author: { '@type': 'Person', name: 'Noida Hospitality & Nightlife Reviewer', url: `${DOMAIN}/about/` },
          publisher: { '@type': 'Organization', name: BRAND, url: `${DOMAIN}/`, logo: { '@type': 'ImageObject', url: `${DOMAIN}/ecj-logo.svg` } },
          mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${DOMAIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: `${DOMAIN}/blog/` },
            { '@type': 'ListItem', position: 3, name: route.h1, item: canonicalUrl }
          ]
        }
      ]
    })}</script>`;
  } else if (route.isLocalityPage) {
    const area = route.areaObj;
    const faqSchema = {
      '@type': 'FAQPage',
      '@id': `${canonicalUrl}#faq`,
      mainEntity: (area.faqs || []).map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: f.answer }
      }))
    };
    const bcItems = route.isDedicatedAreaPage
      ? [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${DOMAIN}/` },
          { '@type': 'ListItem', position: 2, name: 'Noida Areas', item: `${DOMAIN}/noida-areas/` },
          { '@type': 'ListItem', position: 3, name: area.name, item: canonicalUrl }
        ]
      : [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${DOMAIN}/` },
          { '@type': 'ListItem', position: 2, name: route.catName, item: `${DOMAIN}/${route.catObj.slug}/` },
          { '@type': 'ListItem', position: 3, name: area.name, item: canonicalUrl }
        ];
    schemaTags = `<script type="application/ld+json" id="static-page-schema">${JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: route.title,
          description: route.desc
        },
        faqSchema,
        { '@type': 'BreadcrumbList', itemListElement: bcItems }
      ]
    })}</script>`;
  } else if (route.isCategoryHub) {
    schemaTags = `<script type="application/ld+json" id="static-page-schema">${JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ItemList',
          name: `${route.h1} - Localities Directory`,
          description: route.desc,
          url: canonicalUrl,
          itemListElement: LOCALITIES.map((loc, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: `${route.catName} in ${loc.name}`,
            url: `${DOMAIN}/${route.catObj.slug}/${loc.slug}/`
          }))
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${DOMAIN}/` },
            { '@type': 'ListItem', position: 2, name: route.catName, item: canonicalUrl }
          ]
        }
      ]
    })}</script>`;
  } else if (route.isProfile) {
    const ad = route.adObj;
    schemaTags = `<script type="application/ld+json" id="static-page-schema">${JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: ad.title,
          description: route.desc,
          url: canonicalUrl,
          provider: {
            '@type': 'LocalBusiness',
            '@id': `${DOMAIN}/#business`,
            name: BRAND,
            telephone: `+91${PHONE_CLEAN}`
          },
          areaServed: { '@type': 'City', name: `${ad.locality}, Noida` }
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${DOMAIN}/` },
            { '@type': 'ListItem', position: 2, name: ad.categorySlug, item: `${DOMAIN}/${ad.categorySlug}/` },
            { '@type': 'ListItem', position: 3, name: ad.locality, item: `${DOMAIN}/${ad.categorySlug}/${ad.localitySlug}/` },
            { '@type': 'ListItem', position: 4, name: ad.title, item: canonicalUrl }
          ]
        }
      ]
    })}</script>`;
  } else if (!route.isHome) {
    schemaTags = `<script type="application/ld+json" id="static-page-schema">${JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${DOMAIN}/` },
        { '@type': 'ListItem', position: 2, name: route.h1, item: canonicalUrl }
      ]
    })}</script>`;
  }

  if (schemaTags) {
    routeHtml = routeHtml.replace('</head>', `${schemaTags}\n</head>`);
  }

  // 3. Inject Full Semantic HTML directly inside <div id="root"> (visible in initial HTML DOM)
  let rootInnerHtml = '';

  if (route.isArticle) {
    rootInnerHtml = `
      <main class="min-h-screen bg-[#f8fafc] text-[#0f172a] p-4 md:p-8" style="font-family: 'Montserrat', system-ui, sans-serif;">
        <header class="max-w-4xl mx-auto mb-8 border-b border-slate-200 pb-6">
          <nav class="text-xs text-amber-700 mb-4 font-semibold">
            <a href="/" class="hover:underline">Home</a> &gt;
            <a href="/blog/" class="hover:underline">Blog</a> &gt;
            <span class="text-slate-900 font-bold">${escHtml(route.h1)}</span>
          </nav>
          <div class="inline-block bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full mb-3">${escHtml(route.catName)}</div>
          <h1 class="text-2xl md:text-4xl font-black text-slate-900 mb-3 tracking-tight">${escHtml(route.h1)}</h1>
          <p class="text-sm md:text-base text-slate-600 font-medium italic mb-2">${escHtml(route.h2)}</p>
          <div class="text-xs text-slate-500">Published by <strong>${BRAND}</strong> | Updated: <strong>${escHtml(route.datePublished || CURRENT_DATE_DISPLAY)}</strong> | Helpline: <strong>${PHONE}</strong></div>
        </header>
        <article class="max-w-4xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm">
          <div class="prose prose-slate max-w-none text-slate-700 leading-relaxed space-y-4">
            ${route.articleContent}
          </div>
          <div class="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between flex-wrap gap-4">
            <span class="text-xs text-slate-600">Direct WhatsApp Assistance: <strong class="text-slate-900">${PHONE}</strong></span>
            <a href="https://wa.me/${PHONE_CLEAN}" class="bg-[#25D366] text-white font-bold text-xs px-5 py-2.5 rounded-xl">Connect on WhatsApp →</a>
          </div>
        </article>
        <section class="max-w-4xl mx-auto mt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
          <a href="/blog/" class="bg-white border border-slate-200 p-4 rounded-xl text-xs font-semibold text-amber-800">← View All Noida Guides</a>
          <a href="/call-girls/" class="bg-white border border-slate-200 p-4 rounded-xl text-xs font-semibold text-amber-800">Browse Call Girls in Noida →</a>
        </section>
      </main>`;
  } else if (route.isBlogHub) {
    rootInnerHtml = `
      <main class="min-h-screen bg-[#f8fafc] text-[#0f172a] p-4 md:p-8" style="font-family: 'Montserrat', system-ui, sans-serif;">
        <header class="max-w-7xl mx-auto mb-8 border-b border-slate-200 pb-6">
          <nav class="text-xs text-amber-700 mb-4 font-semibold"><a href="/">Home</a> &gt; <span class="text-slate-900 font-bold">Blog &amp; Guides</span></nav>
          <h1 class="text-2xl md:text-4xl font-black text-slate-900 mb-2">${escHtml(route.h1)}</h1>
          <h2 class="text-base md:text-lg text-slate-600 font-medium">${escHtml(route.h2)}</h2>
        </header>
        <section class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          ${BLOG_POSTS.map((b) => `
            <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
              <span class="text-[11px] font-bold text-amber-800 uppercase tracking-wider">${escHtml(b.category)}</span>
              <h3 class="font-bold text-slate-900 text-base mt-2 mb-2"><a href="/blog/${b.slug}/">${escHtml(b.title)}</a></h3>
              <p class="text-xs text-slate-600 mb-3">${escHtml(b.excerpt)}</p>
              <a href="/blog/${b.slug}/" class="text-xs font-bold text-amber-700">Read Guide →</a>
            </div>
          `).join('')}
        </section>
      </main>`;
  } else if (route.isCategoryHub) {
    const catAds = CLASSIFIED_ADS.filter((a) => a.categorySlug === route.catObj.slug);
    rootInnerHtml = `
      <main class="min-h-screen bg-[#f8fafc] text-[#0f172a] p-4 md:p-8" style="font-family: 'Montserrat', system-ui, sans-serif;">
        <header class="max-w-6xl mx-auto mb-6 border-b border-slate-200 pb-5">
          <nav class="text-xs text-amber-700 mb-3 font-semibold"><a href="/">Home</a> &gt; <span class="text-slate-900 font-bold">${escHtml(route.catName)}</span></nav>
          <h1 class="text-2xl md:text-4xl font-black text-slate-900 mb-2">${escHtml(route.h1)}</h1>
          <p class="text-sm md:text-base text-slate-600">${escHtml(route.h2)}</p>
        </header>
        <section class="max-w-6xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 mb-6">
          <h2 class="text-lg font-black text-slate-900 mb-2">Verified ${escHtml(route.catName)} Profiles Across Noida &amp; NCR</h2>
          ${renderProfileCardsGrid(catAds)}
        </section>
        <section class="max-w-6xl mx-auto bg-white border border-slate-200 rounded-2xl p-6">
          <h2 class="text-lg font-black text-slate-900 mb-3">Browse ${escHtml(route.catName)} by Noida Sector</h2>
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5 text-xs font-bold">
            ${LOCALITIES.map((l) => `<a href="/${route.catObj.slug}/${l.slug}/" class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-amber-400 text-slate-900 block">${escHtml(l.name)}</a>`).join('')}
          </div>
        </section>
      </main>`;
  } else if (route.isLocalityPage) {
    const area = route.areaObj;
    rootInnerHtml = `
      <main class="min-h-screen bg-[#f8fafc] text-[#0f172a] p-4 md:p-8" style="font-family: 'Montserrat', system-ui, sans-serif;">
        <header class="max-w-5xl mx-auto mb-6 border-b border-slate-200 pb-5">
          <nav class="text-xs text-amber-700 mb-3 font-semibold">
            <a href="/" class="hover:underline">Home</a> &gt;
            ${route.isDedicatedAreaPage ? '<a href="/noida-areas/" class="hover:underline">Noida Areas</a>' : `<a href="/${route.catObj.slug}/" class="hover:underline">${escHtml(route.catName)}</a>`} &gt;
            <span class="text-slate-900 font-bold">${escHtml(area.name)}</span>
          </nav>
          <div class="inline-block bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full mb-2">${escHtml(area.zone)} • ${escHtml(area.eta)}</div>
          <h1 class="text-2xl md:text-4xl font-black text-slate-900 mb-2 tracking-tight">${escHtml(route.h1)}</h1>
          <p class="text-sm md:text-base text-slate-600 font-medium">${escHtml(route.h2)}</p>
          <div class="text-xs text-slate-500 mt-2">Updated: <strong>${escHtml(CURRENT_DATE_DISPLAY)}</strong> | Dispatch: <strong>${PHONE}</strong> | Zero Advance COD</div>
        </header>
        <div class="max-w-5xl mx-auto">
          ${buildUniqueAreaBodyHtml(area, route.catObj)}
        </div>
      </main>`;
  } else if (route.isProfile) {
    const ad = route.adObj;
    const details = ad.profileDetails || {};
    rootInnerHtml = `
      <main class="min-h-screen bg-[#f8fafc] text-[#0f172a] p-4 md:p-8" style="font-family: 'Montserrat', system-ui, sans-serif;">
        <header class="max-w-4xl mx-auto mb-6 border-b border-slate-200 pb-5">
          <nav class="text-xs text-amber-700 mb-3 font-semibold">
            <a href="/">Home</a> &gt;
            <a href="/${ad.categorySlug}/">${escHtml(ad.categorySlug)}</a> &gt;
            <a href="/${ad.categorySlug}/${ad.localitySlug}/">${escHtml(ad.locality)}</a> &gt;
            <span class="text-slate-900 font-bold">${escHtml(ad.title)}</span>
          </nav>
          <h1 class="text-2xl md:text-4xl font-black text-slate-900 mb-2">${escHtml(ad.title)}</h1>
          <p class="text-sm text-rose-700 font-semibold">${escHtml(route.h2)}</p>
          <div class="text-xs text-slate-500 mt-2">Location: <strong>${escHtml(ad.locality)}</strong> | Age: <strong>${ad.age || 23}</strong> | WhatsApp: <strong>${PHONE}</strong></div>
        </header>
        <article class="max-w-4xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
          <img src="${escAttr((ad.images && ad.images[0]) || '/ecj-mark.svg')}" alt="${escAttr(ad.alt || ad.title)}" width="400" height="533" class="rounded-2xl max-w-sm mx-auto object-cover" />
          <div class="prose prose-slate max-w-none text-slate-700 space-y-3">
            ${(ad.description || '').split(/\n\n+/).filter(Boolean).map((p) => `<p>${escHtml(p)}</p>`).join('')}
          </div>
          ${details.preferredHotels ? `<p class="text-xs text-slate-600"><strong>Priority Venues:</strong> ${escHtml(details.preferredHotels.join(' • '))}</p>` : ''}
          <div class="pt-4 border-t border-slate-200 flex items-center justify-between flex-wrap gap-3">
            <span class="text-xs text-slate-600">Direct WhatsApp Confirmation: <strong>${PHONE}</strong></span>
            <a href="https://wa.me/${PHONE_CLEAN}" class="bg-[#25D366] text-white font-bold text-xs px-5 py-2.5 rounded-xl">Book on WhatsApp →</a>
          </div>
        </article>
      </main>`;
  } else if (route.isHome) {
    rootInnerHtml = `
      <main class="min-h-screen bg-[#f8fafc] text-[#0f172a] p-4 md:p-8" style="font-family: 'Montserrat', system-ui, sans-serif;">
        <header class="max-w-5xl mx-auto mb-6 border-b border-slate-200 pb-5 text-center">
          <div class="inline-block bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full mb-2">Escorts Hub Noida • Verified 24/7 Dispatch</div>
          <h1 class="text-3xl md:text-5xl font-black text-slate-900 mb-3">${escHtml(route.h1)}</h1>
          <p class="text-sm md:text-base text-slate-600 max-w-3xl mx-auto">${escHtml(route.h2)}</p>
          <div class="text-xs text-slate-500 mt-2">Helpline: <strong>${PHONE}</strong> | Real Photo Verification | Zero Advance COD</div>
        </header>
        <section class="max-w-6xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 mb-6">
          <h2 class="text-xl font-black text-slate-900 mb-2">Featured Verified Companions in Noida</h2>
          ${renderProfileCardsGrid(CLASSIFIED_ADS)}
        </section>
        <section class="max-w-6xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 mb-6 space-y-3 text-sm text-slate-700">
          <h2 class="text-xl font-black text-slate-900">Noida &amp; NCR 24/7 Verified Outcall Directory</h2>
          <p>Escorts Hub Noida connects clients across Sector 18, Sector 62, Sector 50, Expressway Sector 137, Greater Noida, and Ghaziabad NCR with photo-verified companions and transparent Cash on Delivery hotel visits.</p>
          <p>Browse our <a href="/noida-areas/" class="text-amber-700 font-bold hover:underline">18 Noida Sectors Directory</a>, explore the <a href="/noida-escorts/" class="text-amber-700 font-bold hover:underline">2026 Tariff &amp; Booking Guide</a>, or select any area below.</p>
        </section>
        <section class="max-w-6xl mx-auto bg-white border border-slate-200 rounded-2xl p-6">
          <h2 class="text-lg font-black text-slate-900 mb-3">Explore All 18 Noida &amp; NCR Sector Guides</h2>
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5 text-xs font-bold">
            ${LOCALITIES.map((l) => `<a href="/area/${l.slug}/" class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-amber-400 text-slate-900 block">${escHtml(l.name)}</a>`).join('')}
          </div>
        </section>
      </main>`;
  } else {
    rootInnerHtml = `
      <main class="min-h-screen bg-[#f8fafc] text-[#0f172a] p-4 md:p-8" style="font-family: 'Montserrat', system-ui, sans-serif;">
        <header class="max-w-5xl mx-auto mb-6 border-b border-slate-200 pb-5">
          <nav class="text-xs text-amber-700 mb-3 font-semibold"><a href="/">Home</a> &gt; <span class="text-slate-900 font-bold">${escHtml(route.h1)}</span></nav>
          <h1 class="text-2xl md:text-4xl font-black text-slate-900 mb-2">${escHtml(route.h1)}</h1>
          <h2 class="text-base text-slate-600 font-medium">${escHtml(route.h2)}</h2>
        </header>
        <section class="max-w-5xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 space-y-4 text-sm text-slate-700">
          <p>${escHtml(route.desc)}</p>
          ${route.isAreasHub ? `<div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5 text-xs font-bold">${LOCALITIES.map((l) => `<a href="/area/${l.slug}/" class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 block">${escHtml(l.name)}</a>`).join('')}</div>` : ''}
          <div class="pt-4 border-t border-slate-100 flex items-center justify-between flex-wrap gap-3">
            <span class="text-xs text-slate-600">24/7 Helpline: <strong>${PHONE}</strong></span>
            <a href="https://wa.me/${PHONE_CLEAN}" class="bg-[#25D366] text-white font-bold text-xs px-5 py-2.5 rounded-xl">WhatsApp Desk →</a>
          </div>
        </section>
      </main>`;
  }

  routeHtml = routeHtml.replace(/<div id="root">[\s\S]*?(?=<\/body>)/, `<div id="root">${rootInnerHtml.trim()}</div>\n  `);
  fs.writeFileSync(path.join(routeDir, 'index.html'), routeHtml, 'utf8');
  count++;
});

console.log(`✓ Successfully pre-rendered ALL ${count} routes with unique titles, canonicals, and full HTML inside #root!`);
