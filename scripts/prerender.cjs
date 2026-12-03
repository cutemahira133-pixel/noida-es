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

function haversineKm(lat1, lng1, lat2, lng2) {
  const toRad = (deg) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 10) / 10;
}

function getRankedAdsForLocality(localitySlug, catSlug, limit = 6) {
  const originArea = NOIDA_AREAS_DATA[localitySlug];
  const oLat = originArea?.geo ? parseFloat(originArea.geo.lat) : 28.5708;
  const oLng = originArea?.geo ? parseFloat(originArea.geo.lng) : 77.3261;

  const scored = CLASSIFIED_ADS.map((ad, idx) => {
    const isExactArea = ad.localitySlug === localitySlug;
    const tArea = NOIDA_AREAS_DATA[ad.localitySlug];
    let distKm = 0.7 + ((idx % 5) * 0.25);
    if (!isExactArea) {
      distKm = tArea?.geo
        ? Math.max(1.2, haversineKm(oLat, oLng, parseFloat(tArea.geo.lat), parseFloat(tArea.geo.lng)))
        : 9.5;
    }
    const isPrimary = isExactArea || distKm <= 6.5;
    return {
      ...ad,
      distanceKm: distKm,
      distanceLabel: isExactArea ? `< ${distKm.toFixed(1)} km` : `${distKm.toFixed(1)} km away`,
      isExactArea,
      isPrimary
    };
  });

  scored.sort((a, b) => {
    if (a.isExactArea !== b.isExactArea) return a.isExactArea ? -1 : 1;
    if (catSlug) {
      const aCat = a.categorySlug === catSlug;
      const bCat = b.categorySlug === catSlug;
      if (aCat !== bCat) return aCat ? -1 : 1;
    }
    if (a.isPrimary !== b.isPrimary) return a.isPrimary ? -1 : 1;
    if (a.distanceKm !== b.distanceKm) return a.distanceKm - b.distanceKm;
    return (b.rating || 4.9) - (a.rating || 4.9);
  });

  return scored.slice(0, limit);
}

function renderProfileCardsGrid(ads, maxCount = 6) {
  const list = (ads || []).slice(0, maxCount);
  if (!list.length) return '';
  return `
    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-4">
      ${list.map((ad, idx) => {
        const firstName = ad.title.split(/\s[—:|(•-]/)[0].trim();
        const imgSrc = (ad.images && ad.images[0]) || '/favicon-96x96.png';
        const distBadge = ad.distanceLabel || 'Real Photo';
        return `
        <a href="/${ad.categorySlug}/${ad.localitySlug}/${ad.slug}/" class="group bg-slate-50 border border-slate-200 hover:border-amber-400 rounded-xl overflow-hidden flex flex-col justify-between transition-all">
          <div class="relative aspect-[3/4] bg-slate-200 overflow-hidden">
            <img src="${escAttr(imgSrc)}" alt="${escAttr(ad.alt || ad.title)}" width="300" height="400" loading="${idx < 2 ? 'eager' : 'lazy'}" decoding="async" class="w-full h-full object-cover object-top" />
            <span class="absolute top-1.5 left-1.5 bg-emerald-600 text-white text-[9px] font-black uppercase px-1.5 py-0.5 rounded">Verified</span>
            <span class="absolute bottom-1.5 right-1.5 bg-slate-900/90 text-amber-300 text-[10px] font-black px-1.5 py-0.5 rounded">${escHtml(distBadge)}</span>
          </div>
          <div class="p-2 flex-1 flex flex-col justify-between">
            <h3 class="font-black text-xs text-slate-900 truncate">${escHtml(firstName)} (${ad.age || 23})</h3>
            <p class="text-[11px] text-slate-500 truncate mt-0.5">${escHtml(ad.locality)}</p>
          </div>
        </a>`;
      }).join('')}
    </div>`;
}

// Builds genuinely distinct HTML for /area/:slug/ vs /:category/:locality/
function buildUniqueAreaBodyHtml(area, categoryObj) {
  const isDedicatedArea = !categoryObj;
  const catSlug = categoryObj ? categoryObj.slug : 'call-girls';
  const catName = categoryObj ? categoryObj.name : 'Verified Companions';
  const displayAds = getRankedAdsForLocality(area.slug, isDedicatedArea ? null : catSlug, 6);

  const hotel0 = (area.hotels && area.hotels[0]) || { name: area.landmarks[0], stars: '4-Star Hotel', notes: '' };
  const hotel1 = (area.hotels && area.hotels[1]) || hotel0;
  const shortMetro = area.metro.split('(')[0].trim();

  const otherCategoriesSection = `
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
          ${(area.adjacentSectors || []).map((adj) => `
            <a href="/${isDedicatedArea ? 'area' : catSlug}/${adj.slug}/" class="p-3 rounded-xl bg-white hover:bg-amber-50 border border-slate-200 hover:border-amber-400 text-xs font-bold text-slate-900 hover:text-amber-700 block">
              ${escHtml(isDedicatedArea ? `${adj.name} Guide` : `${catName} in ${adj.name}`)} →
            </a>
          `).join('\n')}
        </div>
      </section>`;

  if (isDedicatedArea) {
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

    return `
      <article class="space-y-6 text-slate-700 leading-relaxed text-sm">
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
          <h2 class="text-lg font-black text-slate-900 mb-2">Active Verified Girl Photos in ${escHtml(area.name)} (&lt; 2 km Proximity)</h2>
          <p class="text-xs text-slate-600">Stationed closest to ${escHtml(area.landmarks[0] || area.name)} (${escHtml(shortMetro)}) for prompt doorstep arrival:</p>
          ${renderProfileCardsGrid(displayAds)}
        </section>

        <section class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h2 class="text-lg font-black text-slate-900 mb-3">${escHtml(area.name)} Metro, Landmark &amp; Hotel Distance Matrix</h2>
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-xs">
              <thead>
                <tr class="border-b-2 border-slate-200 text-slate-900 font-black">
                  <th class="py-2 pr-3">Landmark / Hotel Hub</th>
                  <th class="py-2 px-3">Category</th>
                  <th class="py-2 px-3">Outcall ETA</th>
                  <th class="py-2 pl-3">Terms</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td class="py-2 pr-3 font-bold text-slate-900">${escHtml(area.metro)}</td>
                  <td class="py-2 px-3">Nearest Metro Hub</td>
                  <td class="py-2 px-3 font-semibold text-emerald-700">10–15 Mins</td>
                  <td class="py-2 pl-3">Active 24/7</td>
                </tr>
                ${(area.hotels || []).map((h) => `
                <tr>
                  <td class="py-2 pr-3 font-bold text-slate-900">${escHtml(h.name)}</td>
                  <td class="py-2 px-3">${escHtml(h.stars)}</td>
                  <td class="py-2 px-3 font-semibold text-emerald-700">${escHtml(area.eta)}</td>
                  <td class="py-2 pl-3">COD Verified</td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </section>

        <section class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
          <h2 class="text-lg font-black text-slate-900">Recommended 4-Star &amp; 5-Star Hotels in ${escHtml(area.name)}</h2>
          <p class="text-xs sm:text-sm text-slate-600">${escHtml(area.hotelOutcallGuide)}</p>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2">${hotelsHtml}</div>
          <div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-slate-700 mt-3">
            <strong class="text-emerald-900">Discretion &amp; Entry Protocol:</strong> ${escHtml(area.discretionNotice)}
          </div>
        </section>

        <section class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h2 class="text-lg font-black text-slate-900 mb-3">Local Session Rates in ${escHtml(area.name)} (COD)</h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">${pricingHtml}</div>
        </section>

        <section class="bg-slate-50 border border-slate-200 rounded-2xl p-6">
          <h2 class="text-lg font-black text-slate-900 mb-3">Verified Guest Feedback — ${escHtml(area.name)}</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">${reviewsHtml}</div>
        </section>

        <section class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h2 class="text-lg font-black text-slate-900 mb-3">Frequently Asked Questions — ${escHtml(area.name)}</h2>
          <div class="space-y-3">${faqsHtml}</div>
        </section>

        ${otherCategoriesSection}
      </article>
    `;
  }

  // Distinct per-category + per-locality content packages (prevents cross-category duplicate overlap)
  const catPackages = {
    'call-girls': {
      badge: 'Independent Screening & Zero-Advance COD',
      heading: `Verified Independent Call Girls in ${area.name}`,
      paras: [
        `Arranging independent call girls in ${area.name} centers on straightforward reliability: authentic selfies without studio distortion, accurate arrival estimates from ${shortMetro}, and complete cash settlement inside your hotel suite.`,
        `Companions serving ${area.landmarks.join(', ')} maintain valid government identification for smooth reception verification at ${hotel0.name} and ${hotel1.name}, while private gated residences coordinate smoothly via MyGate or intercom.`
      ],
      bullets: [
        `Express ${area.eta} doorstep arrival near ${area.landmarks[0]}`,
        `Live door likeness check before cash or peer-to-peer UPI settlement`,
        `College hostesses & independent local models covering ${area.zone}`
      ],
      tiers: [
        { name: 'Express 1-Hour COD', rate: '₹2,500 – ₹4,000', note: `Quick suite visit near ${area.landmarks[0]}` },
        { name: 'Two-Hour Extended Date', rate: '₹4,500 – ₹7,000', note: 'Unhurried conversation & private relaxation' },
        { name: 'Full Night Stay', rate: '₹12,000 – ₹16,000', note: `Overnight companionship across ${area.name}` }
      ],
      faqs: [
        { question: `How fast do independent call girls reach ${area.name}?`, answer: `Because independent companions stage close to ${shortMetro}, typical arrival to ${hotel0.name} takes ${area.eta}.` },
        { question: `Is any UPI advance required before meeting in ${area.name}?`, answer: `Never. Decline booking tokens; inspect photo likeness at your door and settle directly inside your room.` },
        { question: `Which hotels in ${area.name} permit verified guest visits?`, answer: `${hotel0.name} (${hotel0.stars}) and ${hotel1.name} accommodate registered adult visitors carrying original photo ID.` }
      ]
    },
    'vip-escorts': {
      badge: 'Runway Talent, Air Hostesses & Five-Star Concierge',
      heading: `Elite VIP Escorts & Luxury Suite Hostesses in ${area.name}`,
      paras: [
        `Senior founders, visiting executives, and NRI travelers checked into ${hotel0.name} choose our VIP companion tier for articulate conversation, refined evening wardrobe styling, and polished five-star lobby poise.`,
        `From upscale business dinners near ${area.landmarks[0]} to quiet executive suites along ${area.zone}, VIP models arrive discreetly in unmarked cabs without reception friction.`
      ],
      bullets: [
        `Articulate aviation cabin crew, fashion lookbook models & corporate hostesses`,
        `Cocktail dress & formal dinner etiquette tailored around ${area.landmarks[0]}`,
        `Zero credit-card billing trace — direct COD inside ${hotel0.name}`
      ],
      tiers: [
        { name: 'VIP 1-Hour Suite Meet', rate: '₹6,000 – ₹8,500', note: 'Runway or airline crew model visit' },
        { name: 'Fine-Dining & Suite Combo', rate: '₹10,000 – ₹14,000', note: `Dinner near ${area.landmarks[0]} + private suite` },
        { name: 'Executive Overnight', rate: '₹18,000 – ₹25,000', note: 'Unhurried all-night 5-star hospitality' }
      ],
      faqs: [
        { question: `What makes VIP escorts different in ${area.name}?`, answer: `VIP tiers feature cabin crew, editorial models, and multilingual corporate hostesses experienced with five-star etiquette at ${hotel0.name}.` },
        { question: `Can I book a VIP escort for an upscale dinner near ${area.landmarks[0]}?`, answer: `Yes, executive dinner-to-suite bookings with tailored evening attire can be scheduled two hours in advance.` },
        { question: `Do five-star hotels in ${area.name} allow VIP guest entry smoothly?`, answer: `All VIP companions carry original Aadhaar or Passport for fast, polite front-desk verification.` }
      ]
    },
    'russian-escorts': {
      badge: 'Vetted International & Slavic Models',
      heading: `Russian & Foreign VIP Companions Servicing ${area.name}`,
      paras: [
        `Finding authentic Eastern European and continental companions near ${area.landmarks[0]} requires verified NCR talent rather than mislabeled catalogs. We authenticate international models residing in South Delhi and Noida luxury enclaves.`,
        `Because foreign models travel via ${shortMetro} and expressways into ${area.name}, scheduling 35 to 45 minutes ahead ensures crisp arrival to ${hotel0.name} or ${hotel1.name}.`
      ],
      bullets: [
        `Authentic Russian, Ukrainian & European models fluent in conversational English`,
        `Ideal for clean luxury suites at ${hotel0.name} (${hotel0.stars})`,
        `35–45 minute pre-booked cab transfer across ${area.zone}`
      ],
      tiers: [
        { name: 'Single Hour International', rate: '₹10,000 – ₹14,000', note: 'Verified foreign model hotel visit' },
        { name: 'Two-Hour Luxury Session', rate: '₹16,000 – ₹21,000', note: 'Recommended unhurried pacing' },
        { name: 'Overnight Foreign VIP', rate: '₹28,000 – ₹38,000', note: 'Full-night five-star suite retreat' }
      ],
      faqs: [
        { question: `Are Russian escorts available for same-evening outcalls in ${area.name}?`, answer: `Yes, allow 35–45 minutes cab transit into ${area.name} so foreign models arrive cleanly at ${hotel0.name}.` },
        { question: `Do foreign companions speak English comfortably?`, answer: `All listed international models hold comfortable English fluency alongside courteous social manners.` },
        { question: `What documents are needed for international guest entry at ${hotel0.name}?`, answer: `Hotels follow standard foreign-national passport/FRRO registration rules at reception when guests check in.` }
      ]
    },
    'transsexual': {
      badge: 'Inclusive LGBTQ+ Affirming Privacy',
      heading: `Verified Transsexual & TS Companions in ${area.name}`,
      paras: [
        `Discreet, non-judgmental TS hospitality in ${area.name} begins with authentic portrait verification, clear boundary alignment, and casual low-profile cab arrival near ${area.landmarks[0]}.`,
        `Whether hosting in a boutique room at ${hotel1.name} or a private apartment near ${shortMetro}, every session guarantees strict privacy and respectful mutual comfort.`
      ],
      bullets: [
        `100% genuine TS portraits verified directly before listing`,
        `Casual streetwear arrival keeping residential corridors completely discreet`,
        `Clear WhatsApp boundary alignment prior to dispatch`
      ],
      tiers: [
        { name: '1-Hour Discreet Visit', rate: '₹3,500 – ₹5,500', note: `Hotel or private residence near ${area.landmarks[0]}` },
        { name: 'Extended 2-Hour Session', rate: '₹6,000 – ₹9,000', note: 'Unhurried private relaxation' },
        { name: 'Full Night TS Companion', rate: '₹14,000 – ₹18,000', note: 'Complete overnight discretion' }
      ],
      faqs: [
        { question: `How is privacy protected for TS bookings in ${area.name}?`, answer: `Companions travel solo in casual attire and never mention details at building security or reception desks.` },
        { question: `Are private residential apartments covered near ${shortMetro}?`, answer: `Yes, both accommodating hotels and private flats across ${area.name} are served via Cash on Delivery.` },
        { question: `Can preferences be discussed calmly before arrival?`, answer: `Yes, share comfort preferences on WhatsApp (${PHONE}) prior to confirmation for an effortless meetup.` }
      ]
    },
    'adult-meetings': {
      badge: 'Spontaneous NSA Evening Dates & Lounge Chemistry',
      heading: `Casual Adult Meetings & Private Dates in ${area.name}`,
      paras: [
        `Skip endless swiping and flaky dating-app matches. Professionals and travelers across ${area.name} arrange spontaneous evening meetups—from relaxed drinks near ${area.landmarks[0]} to unhurried private suite downtime.`,
        `Designed around organic chemistry and humor rather than clock-watching, adult meetings near ${hotel0.name} operate with zero agency memberships or upfront app subscriptions.`
      ],
      bullets: [
        `Zero club fees, zero paid chat credits & zero advance deposits`,
        `Friendly, educated local companions open for evening & late-night dates`,
        `Smooth transition from ${area.landmarks[0]} dining to private suite comfort`
      ],
      tiers: [
        { name: 'Quick Coffee / Suite Date', rate: '₹3,000 – ₹4,500', note: '60-minute casual meetup' },
        { name: 'Evening Lounge & Room Date', rate: '₹5,000 – ₹7,500', note: `Two-hour relaxed date near ${area.landmarks[0]}` },
        { name: 'Weekend Night Companion', rate: '₹12,000 – ₹17,000', note: 'Stress-free overnight companionship' }
      ],
      faqs: [
        { question: `How do adult meetings differ from formal escorts in ${area.name}?`, answer: `Adult meetings focus on relaxed, friendly dating energy—such as drinks near ${area.landmarks[0]} and natural conversation.` },
        { question: `Can late-night same-day dates be scheduled near ${shortMetro}?`, answer: `Yes, local companions near ${area.name} regularly accommodate evening and late-night spontaneous requests.` },
        { question: `Do casual dates require registration or online tokens?`, answer: `No registration or advance payment is required; settle directly in person upon meeting.` }
      ]
    }
  };

  const pkg = catPackages[catSlug] || catPackages['call-girls'];
  return `
    <article class="space-y-6 text-slate-700 leading-relaxed text-sm">
      <section class="bg-white border border-rose-200 rounded-2xl p-6 shadow-sm space-y-3">
        <div class="inline-block bg-rose-50 text-rose-700 border border-rose-200 text-xs font-bold px-3 py-1 rounded-full">${escHtml(pkg.badge)}</div>
        <h2 class="text-xl font-black text-slate-900">${escHtml(pkg.heading)}</h2>
        ${pkg.paras.map((p) => `<p>${escHtml(p)}</p>`).join('\n')}
        <ul class="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700 pt-2">
          ${pkg.bullets.map((b) => `<li>${escHtml(b)}</li>`).join('\n')}
        </ul>
      </section>

      <section class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h2 class="text-lg font-black text-slate-900 mb-2">Available ${escHtml(catName)} Profiles Near ${escHtml(area.name)}</h2>
        <p class="text-xs text-slate-600">Verified photographs, direct WhatsApp scheduling, and transparent hourly rates:</p>
        ${renderProfileCardsGrid(displayAds)}
      </section>

      <section class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-3">
        <h2 class="text-lg font-black text-slate-900">${escHtml(area.name)} Local Corridor, Hotels &amp; Discretion Notes</h2>
        <p>${escHtml(area.overview?.[0] || '')}</p>
        <p class="text-xs sm:text-sm text-slate-600">${escHtml(area.hotelOutcallGuide || '')}</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 text-xs">
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <strong class="block text-slate-900 mb-1">${escHtml(hotel0.name)} (${escHtml(hotel0.stars)})</strong>
            <span>${escHtml(hotel0.notes || '')}</span>
          </div>
          <div class="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <strong class="block text-slate-900 mb-1">${escHtml(hotel1.name)} (${escHtml(hotel1.stars)})</strong>
            <span>${escHtml(hotel1.notes || '')}</span>
          </div>
        </div>
        <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-slate-700">
          <strong class="text-emerald-900">Discretion Protocol (${escHtml(shortMetro)}):</strong> ${escHtml(area.discretionNotice || '')}
        </div>
      </section>

      <section class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h2 class="text-lg font-black text-slate-900 mb-3">${escHtml(catName)} Rates &amp; Logistics — ${escHtml(area.name)}</h2>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mb-4">
          ${pkg.tiers.map((t) => `
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div class="text-xs font-bold text-rose-700 uppercase">${escHtml(t.name)}</div>
              <div class="text-lg font-black text-slate-900 my-1">${escHtml(t.rate)}</div>
              <p class="text-xs text-slate-600">${escHtml(t.note)}</p>
            </div>
          `).join('\n')}
        </div>
        ${(area.reviews && area.reviews[0]) ? `
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
          <strong class="text-slate-900">Verified Guest Note (${escHtml(area.reviews[0].clientName)}, ${escHtml(area.reviews[0].hotelOrLocation)}):</strong>
          <span class="italic text-slate-600">"${escHtml(area.reviews[0].reviewText)}"</span>
        </div>` : ''}
      </section>

      <section class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h2 class="text-lg font-black text-slate-900 mb-3">${escHtml(catName)} FAQ — ${escHtml(area.name)}</h2>
        <div class="space-y-3">
          ${pkg.faqs.map((faq) => `
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <h3 class="text-xs sm:text-sm font-black text-slate-900 mb-1">${escHtml(faq.question)}</h3>
              <p class="text-xs text-slate-600 leading-relaxed">${escHtml(faq.answer)}</p>
            </div>
          `).join('\n')}
        </div>
      </section>

      ${otherCategoriesSection}
    </article>
  `;
}

// ── Build Routes Collection ───────────────────────────────────
const subRoutes = [];

// 0. Homepage
subRoutes.push({
  path: '',
  title: uniqueCatalog.staticTitles[''],
  desc: 'Verified Call Girl Noida & Escorts Service Noida with real photos. 20-min hotel outcalls in Sector 18, 62 & Expressway. Pay Cash on Delivery!',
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
    desc: 'Answers on Noida escort booking, real-photo checks, hotel outcall rules, rates, and zero-advance Cash on Delivery safety. Call +91 8218125815.',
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
  const cleanDesc = pickMetaDesc([route.desc], 160);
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

  if (route.areaObj && route.areaObj.geo) {
    const areaLat = route.areaObj.geo.lat;
    const areaLng = route.areaObj.geo.lng;
    const areaPlacename = `${route.areaObj.name}, Noida NCR, India`;
    const areaRegion = route.areaObj.slug === 'mayur-vihar' ? 'IN-DL' : 'IN-UP';
    routeHtml = routeHtml
      .replace(/<meta name="geo\.region" content=".*?" \/>/, `<meta name="geo.region" content="${areaRegion}" />`)
      .replace(/<meta name="geo\.placename" content=".*?" \/>/, `<meta name="geo.placename" content="${escAttr(areaPlacename)}" />`)
      .replace(/<meta name="geo\.position" content=".*?" \/>/, `<meta name="geo.position" content="${areaLat};${areaLng}" />`)
      .replace(/<meta name="ICBM" content=".*?" \/>/, `<meta name="ICBM" content="${areaLat}, ${areaLng}" />`);
  }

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
          publisher: { '@type': 'Organization', name: BRAND, url: `${DOMAIN}/`, logo: { '@type': 'ImageObject', url: `${DOMAIN}/icon-512.png` } },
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
    const rankedAdsForSchema = getRankedAdsForLocality(area.slug, route.isDedicatedAreaPage ? null : route.catObj?.slug, 6);
    const itemListSchema = {
      '@type': 'ItemList',
      '@id': `${canonicalUrl}#profiles`,
      name: `Verified Girl Photo Profiles in ${area.name}`,
      numberOfItems: rankedAdsForSchema.length,
      itemListElement: rankedAdsForSchema.map((ad, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: ad.title,
        url: `${DOMAIN}/${ad.categorySlug}/${ad.localitySlug}/${ad.slug}/`,
        image: `${DOMAIN}${(ad.images && ad.images[0]) || '/ecj-og-image.png'}`
      }))
    };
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
        itemListSchema,
        faqSchema,
        { '@type': 'BreadcrumbList', itemListElement: bcItems }
      ]
    })}</script>`;
  } else if (route.isHome) {
    const homeFeatured = CLASSIFIED_ADS.slice(0, 12);
    schemaTags = `<script type="application/ld+json" id="static-page-schema">${JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'ItemList',
          '@id': `${DOMAIN}/#verified-girls`,
          name: 'Featured Verified Girl Photo Profiles in Noida & NCR',
          numberOfItems: homeFeatured.length,
          itemListElement: homeFeatured.map((ad, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: ad.title,
            url: `${DOMAIN}/${ad.categorySlug}/${ad.localitySlug}/${ad.slug}/`,
            image: `${DOMAIN}${(ad.images && ad.images[0]) || '/ecj-og-image.png'}`
          }))
        },
        {
          '@type': 'FAQPage',
          '@id': `${DOMAIN}/#faq`,
          mainEntity: [
            {
              '@type': 'Question',
              name: 'How fast can a verified companion reach hotels in Sector 18 or Sector 62 Noida?',
              acceptedAnswer: { '@type': 'Answer', text: 'Verified companions stationed near Sector 18 Metro Gate 2 and Electronic City arrive at Radisson Blu, Mosaic Hotel, or Park Ascent within 15 to 25 minutes via Cash on Delivery.' }
            },
            {
              '@type': 'Question',
              name: 'Is any online advance or QR registration fee required before arrival?',
              acceptedAnswer: { '@type': 'Answer', text: 'No. Escorts Hub Noida follows a strict zero-advance Cash on Delivery rule. Verify photo match at your hotel room door before paying directly.' }
            },
            {
              '@type': 'Question',
              name: 'Are all companion photos on wenoidaescorts.com 100% genuine?',
              acceptedAnswer: { '@type': 'Answer', text: 'Yes. Every listed profile goes through live portrait verification with full right of refusal at the door if photos do not match.' }
            },
            {
              '@type': 'Question',
              name: 'Which sectors across Noida and NCR are covered 24/7?',
              acceptedAnswer: { '@type': 'Answer', text: 'We cover 18 prime corridors including Sector 18, Sector 62, Sector 50, Sector 137, Sector 142, Botanical Garden, Pari Chowk Greater Noida, Knowledge Park, Indirapuram, Vaishali, and Mayur Vihar.' }
            }
          ]
        }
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
          areaServed: { '@type': 'City', name: `${ad.locality}, Noida` },
          ...(Array.isArray(ad.reviews) && ad.reviews.length > 0 ? {
            aggregateRating: {
              '@type': 'AggregateRating',
              ratingValue: (ad.reviews.reduce((sum, review) => sum + Number(review.rating || 0), 0) / ad.reviews.length).toFixed(1),
              reviewCount: ad.reviews.length,
              bestRating: 5,
              worstRating: 1
            },
            review: ad.reviews.map((review) => ({
              '@type': 'Review',
              author: { '@type': 'Person', name: review.author },
              datePublished: review.date,
              reviewBody: review.comment,
              reviewRating: { '@type': 'Rating', ratingValue: review.rating, bestRating: 5, worstRating: 1 }
            }))
          } : {})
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
    const hubDisplayAds = catAds.length > 0 ? catAds : CLASSIFIED_ADS.slice(0, 6);
    const hubCopy = {
      'call-girls': 'Independent call girls across Noida & NCR undergo fresh photo checks and confirm appointments directly without agency middlemen. Standard hotel outcalls arrive within 15–25 minutes across Sector 18, Sector 62, Expressway, and Greater Noida.',
      'vip-escorts': 'Curated aviation cabin crew, fashion runway models, and multilingual corporate hostesses available for 5-star hotel suites, fine dining at DLF Mall of India & Gardens Galleria, and executive companionship.',
      'russian-escorts': 'Vetted Russian and Eastern European companions available for luxury suites across Noida & Greater Noida. Allow 35–45 minutes NCR cab transfer and enjoy unhurried two-hour or full-night hotel visits.',
      'transsexual': 'Discreet, LGBTQ+-affirming TS companions offering private apartment and boutique hotel outcalls across all 18 Noida sectors with clear mutual boundaries and Cash on Delivery terms.',
      'adult-meetings': 'Verified consenting adult dates and casual evening meetups without dating-app delays, paid subscriptions, or advance fees. Arrange lounge drinks or relaxed suite evenings across Noida.'
    }[route.catObj.slug] || route.desc;
    rootInnerHtml = `
      <main class="min-h-screen bg-[#f8fafc] text-[#0f172a] p-4 md:p-8" style="font-family: 'Montserrat', system-ui, sans-serif;">
        <header class="max-w-6xl mx-auto mb-6 border-b border-slate-200 pb-5">
          <nav class="text-xs text-amber-700 mb-3 font-semibold"><a href="/">Home</a> &gt; <span class="text-slate-900 font-bold">${escHtml(route.catName)}</span></nav>
          <h1 class="text-2xl md:text-4xl font-black text-slate-900 mb-2">${escHtml(route.h1)}</h1>
          <p class="text-sm md:text-base text-slate-600">${escHtml(route.h2)}</p>
        </header>
        <section class="max-w-6xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 mb-6 space-y-3 text-sm text-slate-700">
          <h2 class="text-xl font-black text-slate-900">${escHtml(route.catName)} Verification &amp; Outcall Protocol</h2>
          <p>${escHtml(hubCopy)}</p>
          <p>Every booking includes real-photo inspection at your room door prior to Cash on Delivery settlement. Direct WhatsApp coordination operates 24/7 on <strong>${PHONE}</strong> across Central Noida Sector 18, Electronic City Sector 62, Sector 50, Noida Expressway Sectors 128–142, Greater Noida Pari Chowk, Knowledge Park, Noida Extension, Indirapuram, Vaishali, Vasundhara, and Botanical Garden Metro corridors.</p>
          <p>Clients visiting 4-star and 5-star business hotels carry standard government photo identification for registered guest entry, avoid online QR deposits or registration tokens completely, and inspect genuine unedited photographs on arrival before settling agreed session fees.</p>
        </section>
        <section class="max-w-6xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 mb-6">
          <h2 class="text-lg font-black text-slate-900 mb-2">Verified ${escHtml(route.catName)} Profiles Across Noida &amp; NCR</h2>
          ${renderProfileCardsGrid(hubDisplayAds)}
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
    const firstName = ad.title.split(/\s[—:|(•-]/)[0].trim();
    const details = ad.profileDetails || {};
    const reviewsList = ad.reviews || [];
    const faqsList = ad.faqs || [];
    const nearbyAds = CLASSIFIED_ADS.filter((x) => x.localitySlug === ad.localitySlug && x.slug !== ad.slug).slice(0, 4);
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
          <div class="text-xs text-slate-500 mt-2">Location: <strong>${escHtml(ad.locality)}</strong> | Age: <strong>${ad.age || 23}</strong> | Rating: <strong>${ad.rating || 4.9}/5</strong> | WhatsApp: <strong>${PHONE}</strong></div>
        </header>
        <article class="max-w-4xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-5">
          <img src="${escAttr((ad.images && ad.images[0]) || '/favicon-96x96.png')}" alt="${escAttr(ad.alt || ad.title)}" width="400" height="533" class="rounded-2xl max-w-sm mx-auto object-cover" />
          ${ad.rates ? `
          <div class="grid grid-cols-3 gap-3 text-center text-xs">
            <div class="p-3 rounded-xl bg-slate-50 border border-slate-200"><div class="text-slate-500 font-semibold">1 Hour COD</div><strong class="text-base text-slate-900">${escHtml(ad.rates.perHour)}</strong></div>
            <div class="p-3 rounded-xl bg-rose-50 border border-rose-200"><div class="text-rose-700 font-semibold">Per Session</div><strong class="text-base text-rose-900">${escHtml(ad.rates.perSession)}</strong></div>
            <div class="p-3 rounded-xl bg-amber-50 border border-amber-200"><div class="text-amber-800 font-semibold">Full Night</div><strong class="text-base text-amber-950">${escHtml(ad.rates.fullNight)}</strong></div>
          </div>` : ''}
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
            <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200"><span class="text-slate-400 block">Height / Age</span><strong>${escHtml(details.height || '5\'5"')} • ${ad.age || 23} Yrs</strong></div>
            <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200"><span class="text-slate-400 block">Build &amp; Tone</span><strong>${escHtml(details.build || 'Slender')} • ${escHtml(details.complexion || 'Fair')}</strong></div>
            <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200"><span class="text-slate-400 block">Languages</span><strong>${escHtml((details.languages || ['English', 'Hindi']).join(', '))}</strong></div>
          </div>
          <div class="prose prose-slate max-w-none text-slate-700 space-y-3">
            <h2 class="text-lg font-black text-slate-900">About ${escHtml(firstName)} in ${escHtml(ad.locality)}</h2>
            ${(ad.description || '').split(/\n\n+/).filter(Boolean).map((p) => `<p>${escHtml(p)}</p>`).join('')}
          </div>
          ${details.preferredHotels ? `<p class="text-xs text-slate-600"><strong>Priority Venues:</strong> ${escHtml(details.preferredHotels.join(' • '))}</p>` : ''}
          ${reviewsList.length > 0 ? `
          <section class="pt-4 border-t border-slate-200">
            <h2 class="text-base font-black text-slate-900 mb-3">Verified Guest Reviews</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              ${reviewsList.map((r) => `<div class="p-3 rounded-xl bg-slate-50 border border-slate-200"><strong class="block text-slate-900">${escHtml(r.author)} (${escHtml(r.stayVenue)}) ★ ${r.rating}</strong><p class="text-slate-600 mt-1">"${escHtml(r.comment)}"</p></div>`).join('')}
            </div>
          </section>` : ''}
          ${faqsList.length > 0 ? `
          <section class="pt-4 border-t border-slate-200">
            <h2 class="text-base font-black text-slate-900 mb-3">Booking FAQs — ${escHtml(firstName)}</h2>
            <div class="space-y-2 text-xs">
              ${faqsList.map((f) => `<div class="p-3 rounded-xl bg-slate-50 border border-slate-200"><strong class="block text-slate-900">${escHtml(f.question || f.q)}</strong><p class="text-slate-600 mt-1">${escHtml(f.answer || f.a)}</p></div>`).join('')}
            </div>
          </section>` : ''}
          ${nearbyAds.length > 0 ? `
          <section class="pt-4 border-t border-slate-200">
            <h2 class="text-base font-black text-slate-900 mb-2">More Verified Companions in ${escHtml(ad.locality)}</h2>
            ${renderProfileCardsGrid(nearbyAds)}
          </section>` : ''}
          <div class="pt-4 border-t border-slate-200 flex items-center justify-between flex-wrap gap-3">
            <span class="text-xs text-slate-600">Direct WhatsApp Confirmation: <strong>${PHONE}</strong></span>
            <a href="https://wa.me/${PHONE_CLEAN}" class="bg-[#25D366] text-white font-bold text-xs px-5 py-2.5 rounded-xl">Book on WhatsApp →</a>
          </div>
        </article>
      </main>`;
  } else if (route.isHome) {
    const homeMatrixRows = [
      { slug: 'sector-18', name: 'Sector 18 Central Hub', metro: 'Sector 18 Metro Gate 2 (200m)', hotels: 'Radisson Blu MBD, Mosaic Hotel', eta: '15–20 Mins' },
      { slug: 'sector-62', name: 'Sector 62 IT Hub', metro: 'Electronic City Metro Gate 1 (400m)', hotels: 'Park Ascent Hotel, Ginger Noida', eta: '20–25 Mins' },
      { slug: 'sector-50', name: 'Sector 50 & Central Park', metro: 'Sector 50 Aqua Line (300m)', hotels: 'Wave City Suites, Private Villas', eta: '15–20 Mins' },
      { slug: 'botanical-garden', name: 'Botanical Garden (Sec 37)', metro: 'Botanical Interchange Gate 2 (250m)', hotels: 'Sector 18 Link Stays, Amity Belt', eta: '15 Mins' },
      { slug: 'sector-137', name: 'Expressway Sector 137', metro: 'Sector 137 Metro Gate 2 (350m)', hotels: 'Sandal Suites by Lemon Tree', eta: '20–25 Mins' },
      { slug: 'sector-142', name: 'Sector 142 Advant Navis', metro: 'Sector 142 Aqua Line (400m)', hotels: 'Advant Corporate Lofts', eta: '20–25 Mins' },
      { slug: 'pari-chowk', name: 'Pari Chowk Greater Noida', metro: 'Pari Chowk Metro Gate 2 (500m)', hotels: 'Crowne Plaza, Jaypee Greens', eta: '20–25 Mins' },
      { slug: 'indirapuram', name: 'Indirapuram Ghaziabad', metro: 'Vaishali Metro Gate 1 (1.5 km)', hotels: 'Shipra Mall & Habitat Suites', eta: '15–20 Mins' }
    ];
    rootInnerHtml = `
      <main class="min-h-screen bg-[#f8fafc] text-[#0f172a] p-4 md:p-8" style="font-family: 'Montserrat', system-ui, sans-serif;">
        <header class="max-w-6xl mx-auto mb-6 border-b border-slate-200 pb-5 text-center">
          <div class="inline-block bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full mb-2">Escorts Hub Noida • Verified 24/7 Dispatch • PIN 201301</div>
          <h1 class="text-3xl md:text-5xl font-black text-slate-900 mb-3">${escHtml(route.h1)}</h1>
          <p class="text-sm md:text-base text-slate-600 max-w-3xl mx-auto">${escHtml(route.h2)}</p>
          <div class="text-xs text-slate-500 mt-2">Helpline: <strong>${PHONE}</strong> | Real Girl Photos | Zero Advance Cash on Delivery | Open 24/7</div>
        </header>

        <section class="max-w-6xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 mb-6">
          <h2 class="text-xl font-black text-slate-900 mb-1">Featured Verified Girl Photos Across Noida &amp; NCR</h2>
          <p class="text-xs text-slate-600 mb-2">Browse 100% genuine photo-verified independent companions, air hostess VIPs, and evening date models ready for 15–25 minute doorstep hotel arrival across Sector 18, Sector 62, Expressway &amp; Greater Noida:</p>
          ${renderProfileCardsGrid(CLASSIFIED_ADS.slice(0, 12), 12)}
        </section>

        <section class="max-w-6xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 mb-6 space-y-4 text-sm text-slate-700">
          <h2 class="text-xl font-black text-slate-900">Transparent Companion Rate Card &amp; Outcall Packages (2026)</h2>
          <p>Escorts Hub Noida connects corporate hotel travelers, business executives, and residents across Gautam Buddha Nagar with verified independent companions under a strict zero-advance Cash on Delivery policy. Verify likeness in person at your suite door before settling agreed charges.</p>
          <div class="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <strong class="block text-slate-900 text-sm mb-1">Independent &amp; College</strong>
              <span class="text-rose-700 font-black text-base block mb-1">₹3,000 – ₹6,000 / hr</span>
              <p class="text-slate-600">Genuine local companions across Sector 18, Sector 62, Sector 50 &amp; Indirapuram arriving in 15–20 mins.</p>
            </div>
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <strong class="block text-slate-900 text-sm mb-1">VIP Air Hostess &amp; Runway</strong>
              <span class="text-rose-700 font-black text-base block mb-1">₹7,000 – ₹10,000 / hr</span>
              <p class="text-slate-600">Articulate 5-star dinner &amp; hotel suite hostesses with refined etiquette near DLF Mall &amp; Radisson Blu.</p>
            </div>
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <strong class="block text-slate-900 text-sm mb-1">Russian &amp; Foreign VIP</strong>
              <span class="text-rose-700 font-black text-base block mb-1">₹10,000 – ₹15,000 / hr</span>
              <p class="text-slate-600">Vetted international models serving Jaypee Greens, Crowne Plaza &amp; Radisson Blu suites (35-min transfer).</p>
            </div>
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <strong class="block text-slate-900 text-sm mb-1">Overnight Luxury Stay</strong>
              <span class="text-rose-700 font-black text-base block mb-1">₹12,000 – ₹35,000</span>
              <p class="text-slate-600">8–10 hours unhurried full-night outcall across Noida Expressway, Greater Noida &amp; Ghaziabad.</p>
            </div>
          </div>
          <p>Compare full session breakdowns on our <a href="/noida-escorts/" class="text-amber-700 font-bold hover:underline">2026 Noida Escorts Rate Card</a> or read the <a href="/safety-guide/" class="text-amber-700 font-bold hover:underline">Zero-Advance Safety Guide</a>.</p>
        </section>

        <section class="max-w-6xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 mb-6">
          <h2 class="text-xl font-black text-slate-900 mb-2">Geographical Noida &amp; NCR Metro, Landmark &amp; Hotel Distance Matrix</h2>
          <p class="text-xs text-slate-600 mb-4">Our verified companions are stationed near Blue Line and Aqua Line Metro hubs across Noida (PIN 201301) for predictable doorstep hotel arrivals:</p>
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse text-xs">
              <thead>
                <tr class="border-b-2 border-slate-200 text-slate-900 font-black">
                  <th class="py-2 pr-3">Sector / Hub</th>
                  <th class="py-2 px-3">Nearest Metro Gate</th>
                  <th class="py-2 px-3">Top 4★ / 5★ Hotels</th>
                  <th class="py-2 px-3">Outcall ETA</th>
                  <th class="py-2 pl-3">Area Guide</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-100 text-slate-700">
                ${homeMatrixRows.map((r) => `
                <tr>
                  <td class="py-2.5 pr-3 font-bold text-slate-900">${escHtml(r.name)}</td>
                  <td class="py-2.5 px-3">${escHtml(r.metro)}</td>
                  <td class="py-2.5 px-3">${escHtml(r.hotels)}</td>
                  <td class="py-2.5 px-3 font-semibold text-emerald-700">${escHtml(r.eta)}</td>
                  <td class="py-2.5 pl-3"><a href="/area/${r.slug}/" class="text-amber-700 font-bold hover:underline">Explore →</a></td>
                </tr>`).join('')}
              </tbody>
            </table>
          </div>
        </section>

        <section class="max-w-6xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 mb-6">
          <h2 class="text-lg font-black text-slate-900 mb-3">Explore All 5 Categories &amp; 18 Noida Sector Guides</h2>
          <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs font-bold mb-4">
            ${CATEGORIES.map((c) => `<a href="/${c.slug}/" class="p-2.5 rounded-xl bg-amber-50 border border-amber-200 hover:border-amber-500 text-slate-900 text-center block">${escHtml(c.name)}</a>`).join('')}
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5 text-xs font-bold">
            ${LOCALITIES.map((l) => `<a href="/area/${l.slug}/" class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-amber-400 text-slate-900 block">${escHtml(l.name)}</a>`).join('')}
          </div>
        </section>

        <section class="max-w-6xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 space-y-3 text-xs">
          <h2 class="text-lg font-black text-slate-900">Frequently Asked Questions — Escorts Hub Noida</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <h3 class="font-bold text-slate-900 mb-1">How fast can a companion reach hotels in Sector 18 or Sector 62?</h3>
              <p class="text-slate-600">Verified girls staged near Sector 18 Metro Gate 2 and Electronic City reach Radisson Blu, Mosaic Hotel, or Park Ascent within 15 to 25 minutes.</p>
            </div>
            <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <h3 class="font-bold text-slate-900 mb-1">Is any advance booking token required online?</h3>
              <p class="text-slate-600">Never. We enforce a strict zero-advance Cash on Delivery policy. Verify likeness in person at your hotel door before payment.</p>
            </div>
            <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <h3 class="font-bold text-slate-900 mb-1">Which hotels in Noida accommodate registered outcall guests?</h3>
              <p class="text-slate-600">Radisson Blu Sector 18, Mosaic Hotel, Savoy Suites, Sandal Suites Sector 137, Crowne Plaza, and Jaypee Greens welcome adult guests carrying Govt ID.</p>
            </div>
            <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <h3 class="font-bold text-slate-900 mb-1">How do I book directly with 100% privacy?</h3>
              <p class="text-slate-600">Select a verified girl profile above and call or WhatsApp <strong>${PHONE}</strong> with your hotel name and room details; zero call records are kept.</p>
            </div>
          </div>
        </section>
      </main>`;
  } else {
    const infoRichMap = {
      'noida-escorts': `
        <h2 class="text-xl font-black text-slate-900">2026 Verified Companion Rate Card &amp; COD Booking Sequence</h2>
        <p>Transparent Noida hotel outcall pricing eliminates middleman surprises across Central Noida, Noida Expressway, Greater Noida, and Ghaziabad NCR. Select independent college models, air hostess VIPs, or international companions with zero advance token and 100% doorstep likeness checks upon arrival.</p>
        <p>Standard hotel outcall visits arrive within 15 to 25 minutes across Sector 18, Sector 62, Sector 50, and Botanical Garden corridors, and within 20 to 35 minutes along Sector 137, Pari Chowk, and Knowledge Park hospitality venues.</p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200"><strong class="block text-slate-900">Independent &amp; College Tier</strong><span class="text-base font-black text-rose-700">₹3,000 – ₹6,000 / hr</span><p class="text-xs mt-1">Genuine local models covering Sector 18, 62, 50 &amp; Indirapuram within 20 minutes.</p></div>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200"><strong class="block text-slate-900">VIP Air Hostess &amp; Runway Tier</strong><span class="text-base font-black text-rose-700">₹7,000 – ₹10,000 / hr</span><p class="text-xs mt-1">Articulate five-star suite &amp; dinner companions with executive wardrobe etiquette.</p></div>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200"><strong class="block text-slate-900">Russian &amp; International Tier</strong><span class="text-base font-black text-rose-700">₹10,000 – ₹15,000 / hr</span><p class="text-xs mt-1">Vetted foreign companions serving Crowne Plaza, Jaypee Greens &amp; Radisson Blu.</p></div>
        </div>
        ${renderProfileCardsGrid(CLASSIFIED_ADS.slice(0, 6))}`,
      'booking': `
        <h2 class="text-xl font-black text-slate-900">4-Step Zero-Advance Hotel Outcall Dispatch</h2>
        <p>Reserve verified companionship across Sector 18, Sector 62, Expressway, and Greater Noida in four transparent steps without online UPI prepayments, registration charges, or QR deposits. Our 24/7 dispatch team coordinates real-photo availability, direct arrival timing, and discreet hotel room entry across all 18 NCR corridors.</p>
        <ol class="list-decimal pl-5 space-y-2">
          <li><strong>Browse Live Profiles:</strong> Choose your preferred companion category (<a href="/call-girls/" class="text-amber-700 underline">Call Girls</a>, <a href="/vip-escorts/" class="text-amber-700 underline">VIP Escorts</a>, or <a href="/russian-escorts/" class="text-amber-700 underline">Russian Escorts</a>) and nearby Noida sector.</li>
          <li><strong>Confirm Hotel &amp; Timing:</strong> Message WhatsApp desk (${PHONE}) with your hotel name, check-in ID readiness, and preferred time slot.</li>
          <li><strong>Verify Photo Match at Door:</strong> Inspect likeness upon arrival inside your hotel room or residence before any payment.</li>
          <li><strong>Pay Directly in Person:</strong> Complete cash or peer-to-peer UPI settlement only after confirming complete satisfaction.</li>
        </ol>
        <p>Supported hospitality zones include Radisson Blu Sector 18, Mosaic Hotel, Savoy Suites Sector 16, Park Ascent Sector 62, Sandal Suites Sector 137, Crowne Plaza Greater Noida, and Fortune Inn Grazia.</p>`,
      'safety-guide': `
        <h2 class="text-xl font-black text-slate-900">Anti-Scam Rules &amp; Client Verification Protocol</h2>
        <p>Fake escort directories demand online registration tokens, cab charges, hotel pass charges, or security deposits via QR links before sending anyone. ${BRAND} enforces an unconditional zero-advance Cash on Delivery policy across all 18 Noida and NCR localities to protect both visitors and companions.</p>
        <ul class="list-disc pl-5 space-y-2">
          <li><strong>Never Prepay Online:</strong> Decline QR codes, UPI advance requests, police clearance claims, or gift cards requested prior to physical arrival.</li>
          <li><strong>Right of Refusal at Door:</strong> If a companion does not match her posted portfolio photo, cancel immediately at your hotel door with zero cancellation fee.</li>
          <li><strong>Original Hotel ID Etiquette:</strong> Carry valid Govt photo ID (Aadhaar, Passport, or Driving Licence) for smooth 4-star and 5-star hotel guest check-in.</li>
          <li><strong>Single Published Helpline:</strong> Confirm all Sector 18, Sector 62, Expressway, and Greater Noida outcalls strictly via our verified line (${PHONE}).</li>
        </ul>`,
      'faq': `
        <h2 class="text-xl font-black text-slate-900">Clear Answers on Verification, Hotels &amp; Payment Safety</h2>
        <p>Review direct policy answers covering doorstep Cash on Delivery, hotel visitor ID rules, arrival speed across Central Noida and Expressway properties, and privacy protections before scheduling a visit.</p>
        <div class="space-y-3 text-xs sm:text-sm">
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200"><strong class="block text-slate-900 mb-1">Do you charge any booking advance or cab fee upfront?</strong><p>No. Every appointment runs strictly on Cash on Delivery upon doorstep arrival, with full right of refusal at the door if photos do not match.</p></div>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200"><strong class="block text-slate-900 mb-1">How fast do companions arrive in Sector 18 &amp; Sector 62?</strong><p>Central Noida hubs receive 15–20 minute dispatch; Noida-Greater Noida Expressway, Pari Chowk, and Ghaziabad NCR hubs average 20–30 minutes.</p></div>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200"><strong class="block text-slate-900 mb-1">Which Noida hotels allow outcall companions smoothly?</strong><p>Radisson Blu Sector 18, Mosaic Hotel, Park Ascent Sector 62, Sandal Suites Expressway, Jaypee Greens Golf Resort, and Crowne Plaza Greater Noida welcome registered guests with Govt ID.</p></div>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200"><strong class="block text-slate-900 mb-1">Is client phone number privacy protected?</strong><p>Yes. We do not store marketing contact lists or call history; coordination messages on ${PHONE} remain strictly confidential.</p></div>
        </div>`,
      'about': `
        <h2 class="text-xl font-black text-slate-900">Verified Photo Standards Across 18 Noida &amp; NCR Sectors</h2>
        <p>${BRAND} was established to eliminate fake stock catalogs, catfishing profiles, and advance-fee scams across Gautam Buddha Nagar and neighboring NCR zones. Every companion profile featured on our portal undergoes portrait authentication and location verification before going live.</p>
        <p>We connect corporate hotel travelers, business visitors, and residents across Central Noida (Sector 18, Film City Sector 16, Botanical Garden, Sector 50, Sector 62, Sector 76–78), Noida Expressway (Sector 128, Sector 137, Sector 142), Greater Noida (Pari Chowk, Knowledge Park, Noida Extension), and Trans-Hindon Ghaziabad (Indirapuram, Vaishali, Vasundhara, Crossings Republik, Kaushambi, Mayur Vihar) directly via ${PHONE}.</p>
        <p>Every visit operates on strict mutual consent, original hotel ID etiquette, clean hygiene standards, and Cash on Delivery settlement only after live verification at your suite door.</p>`,
      'contact': `
        <h2 class="text-xl font-black text-slate-900">24/7 Direct Dispatch &amp; Verification Support</h2>
        <p>Reach our central Noida coordination desk 24 hours a day, 7 days a week for real-time companion availability, five-star hotel check-in guidance, transparent COD rate quotes, and fast 15–25 minute outcall dispatch across Noida, Greater Noida, and Ghaziabad NCR.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200"><strong class="block text-slate-900 mb-1">24/7 Client Helpline &amp; WhatsApp</strong><p>Voice &amp; WhatsApp: <strong>${PHONE}</strong> — Share your preferred sector or hotel name (such as Radisson Blu Sector 18, Park Ascent Sector 62, or Sandal Suites Expressway) for instant photo confirmation.</p></div>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200"><strong class="block text-slate-900 mb-1">Partner &amp; Listing Inquiry Desk</strong><p>Partner Desk Email: <strong>r28818890<span>&#64;</span>gmail.com</strong> — For independent verification requests, listing updates, and directory partnership queries in Gautam Buddha Nagar.</p></div>
        </div>
        <p>Never respond to impersonators requesting UPI prepayments or QR deposits from any unverified phone number outside ${PHONE}.</p>`,
      'gallery': `
        <h2 class="text-xl font-black text-slate-900">Real Photo VIP Models &amp; Verified Companions</h2>
        <p>Browse unedited companion previews stationed across Sector 18, Sector 62, Sector 50, Sector 137 Expressway, Film City Sector 16, Pari Chowk Greater Noida, Knowledge Park, and Indirapuram Ghaziabad. All profiles carry 100% doorstep likeness verification and transparent COD terms.</p>
        ${renderProfileCardsGrid(CLASSIFIED_ADS.slice(0, 12))}`
    };

    rootInnerHtml = `
      <main class="min-h-screen bg-[#f8fafc] text-[#0f172a] p-4 md:p-8" style="font-family: 'Montserrat', system-ui, sans-serif;">
        <header class="max-w-5xl mx-auto mb-6 border-b border-slate-200 pb-5">
          <nav class="text-xs text-amber-700 mb-3 font-semibold"><a href="/">Home</a> &gt; <span class="text-slate-900 font-bold">${escHtml(route.h1)}</span></nav>
          <h1 class="text-2xl md:text-4xl font-black text-slate-900 mb-2">${escHtml(route.h1)}</h1>
          <h2 class="text-base text-slate-600 font-medium">${escHtml(route.h2)}</h2>
        </header>
        <section class="max-w-5xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 space-y-4 text-sm text-slate-700">
          ${infoRichMap[route.path] || `<p>${escHtml(route.desc)}</p>`}
          ${route.isAreasHub ? `<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">${LOCALITIES.map((l) => `<a href="/area/${l.slug}/" class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-amber-400 block"><strong class="text-slate-900 block mb-1">${escHtml(l.name)} (${escHtml(l.eta)})</strong><span class="text-slate-600">${escHtml(l.metro.split('(')[0].trim())} • ${escHtml(l.hotels[0]?.name || '')}</span></a>`).join('')}</div>` : ''}
          <div class="pt-4 border-t border-slate-100 flex items-center justify-between flex-wrap gap-3">
            <span class="text-xs text-slate-600">24/7 Helpline: <strong>${PHONE}</strong></span>
            <a href="https://wa.me/${PHONE_CLEAN}" class="bg-[#25D366] text-white font-bold text-xs px-5 py-2.5 rounded-xl">WhatsApp Desk →</a>
          </div>
        </section>
      </main>`;
  }

  const preFooterNavHtml = `
    <footer class="max-w-6xl mx-auto mt-8 pt-6 pb-8 px-4 border-t border-slate-200 text-xs text-slate-600">
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
        <div>
          <strong class="block text-slate-900 mb-1.5 uppercase tracking-wider text-[11px]">Categories</strong>
          <ul class="space-y-1">
            <li><a href="/call-girls/" class="hover:text-amber-700">Call Girls in Noida</a></li>
            <li><a href="/vip-escorts/" class="hover:text-amber-700">VIP Escorts Noida</a></li>
            <li><a href="/russian-escorts/" class="hover:text-amber-700">Russian Escorts</a></li>
            <li><a href="/transsexual/" class="hover:text-amber-700">TS Companions</a></li>
            <li><a href="/adult-meetings/" class="hover:text-amber-700">Adult Meetings</a></li>
          </ul>
        </div>
        <div>
          <strong class="block text-slate-900 mb-1.5 uppercase tracking-wider text-[11px]">Prime Noida Sectors</strong>
          <ul class="space-y-1">
            <li><a href="/area/sector-18/" class="hover:text-amber-700">Sector 18 Noida</a></li>
            <li><a href="/area/sector-62/" class="hover:text-amber-700">Sector 62 Noida</a></li>
            <li><a href="/area/sector-50/" class="hover:text-amber-700">Sector 50 Noida</a></li>
            <li><a href="/area/sector-137/" class="hover:text-amber-700">Sector 137 Expressway</a></li>
            <li><a href="/area/pari-chowk/" class="hover:text-amber-700">Pari Chowk Greater Noida</a></li>
            <li><a href="/noida-areas/" class="font-bold text-amber-700 hover:underline">All 18 NCR Sectors →</a></li>
          </ul>
        </div>
        <div>
          <strong class="block text-slate-900 mb-1.5 uppercase tracking-wider text-[11px]">Guides &amp; Booking</strong>
          <ul class="space-y-1">
            <li><a href="/" class="hover:text-amber-700">Home Directory</a></li>
            <li><a href="/noida-escorts/" class="hover:text-amber-700">2026 Rate Card</a></li>
            <li><a href="/booking/" class="hover:text-amber-700">24/7 COD Booking</a></li>
            <li><a href="/safety-guide/" class="hover:text-amber-700">Anti-Scam Safety Guide</a></li>
            <li><a href="/blog/" class="font-bold text-amber-700 hover:underline">Noida Blog &amp; Hotel Guides</a></li>
          </ul>
        </div>
        <div>
          <strong class="block text-slate-900 mb-1.5 uppercase tracking-wider text-[11px]">Portal &amp; Support</strong>
          <ul class="space-y-1">
            <li><a href="/gallery/" class="hover:text-amber-700">Real Photo Gallery</a></li>
            <li><a href="/faq/" class="hover:text-amber-700">Frequently Asked Questions</a></li>
            <li><a href="/about/" class="hover:text-amber-700">About Escorts Hub Noida</a></li>
            <li><a href="/contact/" class="hover:text-amber-700">Contact &amp; Helpline</a></li>
          </ul>
        </div>
      </div>
      <div class="text-[11px] text-slate-500 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
        <span>${BRAND} • 24/7 Helpline: <strong>${PHONE}</strong></span>
        <span>Strictly 18+ Verified Adults • Cash on Delivery</span>
      </div>
    </footer>`;

  routeHtml = routeHtml.replace(/<div id="root">[\s\S]*?(?=<\/body>)/, `<div id="root">${rootInnerHtml.trim()}\n${preFooterNavHtml}\n</div>\n  `);
  fs.writeFileSync(path.join(routeDir, 'index.html'), routeHtml, 'utf8');
  count++;
});

console.log(`✓ Successfully pre-rendered ALL ${count} routes with unique titles, canonicals, and full HTML inside #root!`);

// =========================================================================
// AUTOMATED BUILD-TIME SEO QUALITY GATE (Modeled on High-Ranking Local Directory Gate)
// =========================================================================
console.log('\n🔍 RUNNING AUTOMATED BUILD-TIME SEO QUALITY GATE (WENOIDAESCORTS)...');
const finalHomeHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
const homeVisibleText = finalHomeHtml
  .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, ' ')
  .replace(/\s+/g, ' ')
  .trim();
const homeWordCount = homeVisibleText.split(/\s+/).filter(Boolean).length;

const sampleAreaHtml = fs.existsSync(path.join(distDir, 'area', 'sector-18', 'index.html'))
  ? fs.readFileSync(path.join(distDir, 'area', 'sector-18', 'index.html'), 'utf8')
  : '';
const coreThinChecks = ['about', 'contact', 'faq', 'booking', 'safety-guide', 'gallery'].map((slug) => {
  const p = path.join(distDir, slug, 'index.html');
  if (!fs.existsSync(p)) return { slug, words: 0 };
  const h = fs.readFileSync(p, 'utf8')
    .replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>|<[^>]+>/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return { slug, words: h.split(/\s+/).filter(Boolean).length };
});

const seoChecks = [
  { name: 'Home H1 Tag Present', pass: /<h1[^>]*>.*<\/h1>/i.test(finalHomeHtml) },
  { name: `Home Visible Words >= 700 (Actual: ${homeWordCount})`, pass: homeWordCount >= 700 },
  { name: 'Home ItemList + FAQPage Schema Present', pass: finalHomeHtml.includes('"ItemList"') && finalHomeHtml.includes('"FAQPage"') },
  { name: 'Area Page ItemList (Girls Photos) Schema Present', pass: sampleAreaHtml.includes('"ItemList"') && sampleAreaHtml.includes('Verified Girl Photo Profiles') },
  { name: 'Phone Helpline Verification (8218125815)', pass: finalHomeHtml.includes('8218125815') },
  { name: 'Pincode Verification (201301)', pass: finalHomeHtml.includes('201301') },
  { name: 'Core Info Pages >= 200 Words', pass: coreThinChecks.every((c) => c.words >= 200) }
];

let gatePassed = true;
seoChecks.forEach((chk) => {
  console.log(`${chk.pass ? '✅ PASS' : '❌ FAIL'} | ${chk.name}`);
  if (!chk.pass) gatePassed = false;
});
console.log('Core Page Word Counts:', coreThinChecks.map((c) => `${c.slug}:${c.words}`).join(', '));
if (!gatePassed) {
  console.error('⚠️ SEO Quality Gate reported warning(s) — check output above.');
  process.exitCode = 1;
} else {
  console.log('🚀 ALL BUILD-TIME SEO QUALITY GATE CHECKS PASSED!\n');
}
