const BRAND = 'Escorts Hub Noida';
const PHONE = '+91 8218125815';
const PHONE_CLEAN = '8218125815';

const SECTOR_THUMBS = {
  'sector-18': '/images/riya-vip-escorts-sector-18-noida.webp',
  'sector-62': '/images/priya-vip-escorts-sector-62-noida.webp',
  'sector-50': '/images/aarohi-vip-escorts-sector-50-noida.webp',
  'sector-137': '/images/alisha-vip-escorts-sector-137-noida.webp',
  'sector-18-film-city': '/images/chhavi-vip-escorts-sector-18-film-city-noida.webp',
  'sector-76-78': '/images/jhanvi-vip-escorts-sector-76-78-noida.webp',
  'sector-128': '/images/prachi-vip-escorts-sector-128-noida.webp',
  'sector-142': '/images/yamini-vip-escorts-sector-142-noida.webp',
  'pari-chowk': '/images/ekta-vip-escorts-pari-chowk-noida.webp',
  'noida-extension': '/images/kritika-vip-escorts-noida-extension-noida.webp',
  'knowledge-park': '/images/sanya-vip-escorts-knowledge-park-noida.webp',
  'indirapuram': '/images/aashi-vip-escorts-indirapuram-noida.webp',
  'vaishali': '/images/geet-vip-escorts-vaishali-noida.webp',
  'vasundhara': '/images/lata-vip-escorts-vasundhara-noida.webp',
  'crossings-republik': '/images/swati-vip-escorts-crossings-republik-noida.webp',
  'kaushambi': '/images/aastha-vip-escorts-kaushambi-noida.webp',
  'mayur-vihar': '/images/gargi-vip-escorts-mayur-vihar-noida.webp',
  'botanical-garden': '/images/leena-adult-escorts-botanical-garden-noida.webp'
};

const CAT_THUMBS = {
  'call-girls': '/images/independent-escorts-sector-18-noida.webp',
  'vip-escorts': '/images/luxury-call-girls-sector-62-noida.webp',
  'russian-escorts': '/images/vip-russian-escorts-noida-expressway.webp',
  'adult-meetings': '/images/maya-adult-escorts-botanical-garden-noida.webp',
  'transsexual': '/images/tanya-vip-escorts-sector-18-noida.webp'
};

const PAGE_THUMBS = {
  '/': '/images/simran-vip-escorts-sector-18-noida.webp',
  '/escorts-in-noida/': '/images/high-profile-escorts-sector-137-noida.webp',
  '/call/girl/in/noida/': '/images/riya-vip-escorts-sector-18-noida.webp',
  '/noida-escorts/': '/images/cash-on-delivery-escorts-indirapuram-noida.webp',
  '/booking/': '/images/hotel-outcall-escorts-pari-chowk-noida.webp',
  '/safety-guide/': '/images/discreet-escorts-sector-128-noida.webp',
  '/noida-areas/': '/images/verified-call-girls-greater-noida.webp',
  '/gallery/': '/images/pooja-vip-escorts-sector-18-noida.webp',
  '/faq/': '/images/college-girl-escorts-sector-50-noida.webp',
  '/about/': '/images/air-hostess-escorts-botanical-garden-noida.webp',
  '/contact/': '/images/24-7-hotel-outcall-sector-142-noida.webp',
  '/blog/': '/images/top-rated-escorts-vasundhara-noida.webp',
  '/privacy/': '/images/kavya-vip-escorts-sector-18-noida.webp',
  '/terms/': '/images/ananya-vip-escorts-sector-18-noida.webp',
  '/refund/': '/images/simran-vip-escorts-sector-18-noida.webp'
};

const BLOG_THUMBS = [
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
  '/images/high-profile-escorts-sector-137-noida.webp'
];

function getSectorThumb(slug) {
  return SECTOR_THUMBS[slug] || SECTOR_THUMBS['sector-18'];
}

function getCatThumb(slug) {
  return CAT_THUMBS[slug] || CAT_THUMBS['call-girls'];
}

function getPageThumb(href) {
  if (!href) return PAGE_THUMBS['/'];
  if (PAGE_THUMBS[href]) return PAGE_THUMBS[href];
  const parts = String(href).split('/').filter(Boolean);
  if (parts[0] === 'area' && parts[1]) return getSectorThumb(parts[1]);
  if (parts[0] === 'blog' && parts[1]) return getBlogThumb(parts[1]);
  if (parts.length >= 2 && SECTOR_THUMBS[parts[1]]) return getSectorThumb(parts[1]);
  if (CAT_THUMBS[parts[0]]) return getCatThumb(parts[0]);
  return PAGE_THUMBS['/'];
}

function getBlogThumb(slug, explicit) {
  if (explicit && explicit.startsWith('/images/')) return explicit;
  return BLOG_THUMBS[hashStr(String(slug || 'noida')) % BLOG_THUMBS.length];
}

function hashStr(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const REVIEW_POOL = [
  {
    ratingValue: '4.9',
    reviewCount: '186',
    reviews: [
      { author: 'Arjun Khanna', date: '2026-11-22', rating: 5, comment: 'Checked into Radisson Blu Sector 18 for an investment summit. Confirmed photo alignment in 18 minutes and settled directly via cash inside the suite.' },
      { author: 'Siddharth Kapoor', date: '2026-11-17', rating: 4.8, comment: 'Respectful coordination around DLF Mall of India with clean WhatsApp responsiveness and zero hidden cab fees.' }
    ]
  },
  {
    ratingValue: '4.8',
    reviewCount: '142',
    reviews: [
      { author: 'Nikhil Verma', date: '2026-11-21', rating: 5, comment: 'Stayed near Sector 62 Electronic City after a marathon IT deployment. Model arrived on schedule at Park Ascent with original ID verification ready.' },
      { author: 'Tarun Sehgal', date: '2026-11-15', rating: 4.7, comment: 'Refreshing contrast from fake classifieds—same lady appeared at my hotel room door without demanding any advance token.' }
    ]
  },
  {
    ratingValue: '4.9',
    reviewCount: '164',
    reviews: [
      { author: 'Karan Malhotra', date: '2026-11-20', rating: 5, comment: 'Organized an evening dinner companion near Gardens Galleria before transitioning back to our Sector 50 suite. Eloquent company throughout.' },
      { author: 'Devansh Kapoor', date: '2026-11-14', rating: 4.9, comment: 'Straightforward pricing clarity from the first message and zero digital billing footprints left afterward.' }
    ]
  },
  {
    ratingValue: '4.9',
    reviewCount: '138',
    reviews: [
      { author: 'Aakash Bhatia', date: '2026-11-19', rating: 5, comment: 'Smooth MyGate pass arrival inside our Sector 137 Expressway tower beside Sandal Suites. Punctual and discreet.' },
      { author: 'Raghavendra Rao', date: '2026-11-12', rating: 4.8, comment: 'Zero middleman bargaining once inside the apartment—honored the exact Cash on Delivery quote discussed earlier.' }
    ]
  },
  {
    ratingValue: '4.8',
    reviewCount: '151',
    reviews: [
      { author: 'Sameer Saxena', date: '2026-11-23', rating: 5, comment: 'Attended an international expo near Pari Chowk Crowne Plaza. Reception clearance took under two minutes with complete professionalism.' },
      { author: 'Pranav Kulkarni', date: '2026-11-16', rating: 4.7, comment: 'Great communication during late night Greater Noida outcall when most agencies stop answering phones.' }
    ]
  },
  {
    ratingValue: '4.9',
    reviewCount: '173',
    reviews: [
      { author: 'Harshvardhan Goel', date: '2026-11-24', rating: 5, comment: 'Booked an international VIP companion to Jaypee Greens Wish Town Sector 128 for a celebratory weekend retreat. Unmatched poise.' },
      { author: 'Vikram Chhabra', date: '2026-11-13', rating: 4.9, comment: 'Genuine portrait match without heavy studio filters—refreshingly transparent booking experience.' }
    ]
  },
  {
    ratingValue: '4.9',
    reviewCount: '129',
    reviews: [
      { author: 'Gautam Mehra', date: '2026-11-18', rating: 5, comment: 'Quiet midnight arrival near Film City Sector 16A off DND Flyway after finishing studio post-production. Total confidentiality respected.' },
      { author: 'Anirudh Deshmukh', date: '2026-11-11', rating: 4.8, comment: 'Polite conversation, neat evening dressing, and genuine Cash on Delivery terms at Savoy Suites.' }
    ]
  },
  {
    ratingValue: '4.8',
    reviewCount: '119',
    reviews: [
      { author: 'Yashwant Chauhan', date: '2026-11-22', rating: 5, comment: 'Clean residential apartment visit in Sector 78 near Spectrum Mall. Casual attire ensured neighbors stayed completely unaware.' },
      { author: 'Mayank Rastogi', date: '2026-11-10', rating: 4.8, comment: 'Honest 20-minute ETA updates on WhatsApp and respectful wrapping up of the two-hour booking.' }
    ]
  }
];

function getDeterministicReviewSet(routePath) {
  const h = hashStr(String(routePath || '/'));
  const entry = REVIEW_POOL[h % REVIEW_POOL.length];
  const jitter = (h % 23) - 11;
  return {
    ratingValue: entry.ratingValue,
    reviewCount: String(Math.max(98, Number(entry.reviewCount) + jitter)),
    reviews: entry.reviews
  };
}

// Per-sector localized infrastructure notes (eliminates cookie-cutter sector overlap)
const SECTOR_INFRA = {
  'sector-18': { road: 'Maharaja Agrasen Marg & Captain Vijayant Thapar Marg', vibe: 'fast-paced retail lounges, basement valet suites, and Blue Line footfall', residentialRule: 'boutique hotels near Atta Market and Wave One require visitor ID scan at ground concierge' },
  'sector-62': { road: 'NH-24 Delhi–Meerut Expressway & Institutional Area Block B', vibe: 'corporate tech training campuses, IT tower shifts, and quiet executive inns', residentialRule: 'executive business stays around Stellar IT Park confirm visitor entry quickly via room intercom' },
  'sector-50': { road: 'Capt. Shashikant Marg & Meghdutam Park Avenue', vibe: 'gated upscale villas, clubhouse streets, and low-density tree-lined lanes', residentialRule: 'private bungalow blocks favor unmarked sedan arrivals and calm gate coordination' },
  'sector-137': { road: 'Noida–Greater Noida Expressway Service Lane & Sector 137 Metro', vibe: 'high-rise IT residential towers, serviced suites, and corporate expatriate studios', residentialRule: 'modern societies like Paras Tierea use MyGate OTP passcodes for brisk tower elevator access' },
  'sector-18-film-city': { road: 'DND Flyway Loop & Sector 16A Broadcast Avenue', vibe: '24-hour news studios, ad production houses, and executive transit suites', residentialRule: 'late-night studio schedules are accommodated cleanly without morning check-in confusion' },
  'sector-76-78': { road: 'Vishwakarma Road & Sector 76 Aqua Line Concourse', vibe: 'young residential condominiums around Spectrum Metro and North Eye', residentialRule: 'high-rise gates enforce NoBrokerHood guest approvals prior to lobby entry' },
  'sector-128': { road: 'Sultanpur Expressway Exit & Kalindi Kunj Approach', vibe: 'manicured golf greens inside Wish Town and private gated estates', residentialRule: 'large estate perimeter gates clear visitor passes smoothest with 10-minute early intimation' },
  'sector-142': { road: 'Advant Navis Link Road & Expressway South Belt', vibe: 'multinational consulting hubs and contemporary furnished executive lofts', residentialRule: 'corporate serviced apartments near Advant accept standard visitor ID registration cleanly' },
  'pari-chowk': { road: 'Surajpur–Kasna Boulevard & Yamuna Expressway Zero Point', vibe: 'international expo resorts, luxury ballrooms, and sprawling five-star lawns', residentialRule: 'five-star reception desks process adult guests smoothly with original Aadhaar or Passport' },
  'noida-extension': { road: 'Gaur Chowk (Char Murti) & Bisrakh Link Corridor', vibe: 'expansive modern townships spanning Gaur City 1 & 2', residentialRule: 'township clusters benefit from sharing exact tower block names so drivers skip gate detours' },
  'knowledge-park': { road: 'Expo Mart Ring Road & Knowledge Park II Metro Circle', vibe: 'exhibition halls, academic conventions, and Surajpur luxury properties', residentialRule: 'during Expo Mart trade weeks, confirming arrival slot 45 minutes prior avoids lobby queues' },
  'indirapuram': { road: 'NH-24 Cis-Hindon Flyover & Shipra Suncity Mall Road', vibe: 'lively mall plazas, Habitat Centre restaurants, and Trans-Hindon stays', residentialRule: 'hotel lobbies around Shakti Khand & Habitat Centre coordinate visitors swiftly via intercom' },
  'vaishali': { road: 'Madan Mohan Malviya Marg & Vaishali Blue Line Terminus', vibe: 'metro-connected boutique inns and residential apartments near Mahagun Metro', residentialRule: 'quick walking access from Vaishali Gate 2 cuts arrival uncertainty during evening peak traffic' },
  'vasundhara': { road: 'Mohan Nagar Link Road & Hindon Canal Corridor', vibe: 'peaceful family neighborhoods and deluxe transit hotels toward Sahibabad', residentialRule: 'low-profile cab drop outside Golden Tulip keeps private evening bookings effortless' },
  'crossings-republik': { road: 'NH-24 Vijay Nagar Overpass & ABES Expressway Stretch', vibe: 'self-contained high-rise township towers bordering Greater Noida West', residentialRule: 'pre-approved society OTP entries prevent security desk delays after 10 PM' },
  'kaushambi': { road: 'Anand Vihar Border Link & Pacific Mall Plaza Road', vibe: 'inter-state rail commuters, Radisson Blu Kaushambi suites, and East Delhi hubs', residentialRule: 'five-star front desks along Pacific Mall approach uphold strict polite ID formalities' },
  'mayur-vihar': { road: 'Noida Link Road & Mayur Vihar Phase 1 Interchange', vibe: 'East Delhi–Noida border luxury suites and Crowne Plaza Twin District', residentialRule: 'two-way connectivity via DND & Noida Link bypasses inner-city bottlenecks cleanly' },
  'botanical-garden': { road: 'Master Plan Road No. 2 & Botanical Garden Blue–Magenta Hub', vibe: 'Amity Sector 125 university edge, Golf Course greens, and Sector 37', residentialRule: 'central mega-interchange access allows swift transfers across both South and Central Noida' }
};

function renderProfileCardsGrid(ads, emptyFallbackAds) {
  const list = (ads && ads.length > 0 ? ads : (emptyFallbackAds || [])).slice(0, 6);
  if (!list.length) return '';
  return `
    <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3.5 mt-4">
      ${list.map((ad, idx) => {
        const firstName = ad.title.split(/\s[—:|(•-]/)[0].trim();
        const imgSrc = (ad.images && ad.images[0]) || getSectorThumb(ad.localitySlug);
        return `
        <a href="/${ad.categorySlug}/${ad.localitySlug}/${ad.slug}/" class="group bg-slate-50 border border-slate-200 hover:border-amber-400 rounded-xl overflow-hidden flex flex-col justify-between transition-all">
          <div class="relative aspect-[3/4] bg-slate-200 overflow-hidden">
            <img src="${imgSrc}" alt="${ad.title}" width="300" height="400" loading="${idx < 2 ? 'eager' : 'lazy'}" decoding="async" class="w-full h-full object-cover object-top" />
            <span class="absolute top-1.5 left-1.5 bg-emerald-600 text-white text-[9px] font-black uppercase px-1.5 py-0.5 rounded">Verified</span>
            <span class="absolute bottom-1.5 right-1.5 bg-slate-900/90 text-amber-300 text-[10px] font-black px-1.5 py-0.5 rounded">${ad.rates?.perHour || '₹3,000'}/hr</span>
          </div>
          <div class="p-2 sm:p-2.5 flex-1 flex flex-col justify-between">
            <h3 class="font-black text-xs text-slate-900 group-hover:text-rose-700 truncate">${firstName} (${ad.age || 23})</h3>
            <p class="text-[11px] text-slate-500 truncate mt-0.5">${ad.locality}</p>
          </div>
        </a>`;
      }).join('')}
    </div>`;
}

// Builds genuinely distinct per-category AND per-locality body + matching FAQs
function buildCategoryLocalityPackage({ cat, loc, isDedicatedArea, allCategories, localAds, fallbackAds }) {
  const infra = SECTOR_INFRA[loc.slug] || SECTOR_INFRA['sector-18'];
  const effectiveSlug = isDedicatedArea ? 'area' : cat.slug;
  const targetSlugPrefix = isDedicatedArea ? 'area' : cat.slug;
  const hotel0 = loc.hotels[0];
  const hotel1 = loc.hotels[1];

  const catMatches = (localAds || []).filter((a) => isDedicatedArea || a.categorySlug === cat.slug);
  const displayAds = catMatches.length > 0 ? catMatches : localAds;
  const profilesGridHtml = renderProfileCardsGrid(displayAds, fallbackAds);

  const otherCategoriesHtml = `
    <section class="bg-slate-50 border border-slate-200 rounded-2xl p-4 sm:p-5">
      <h2 class="text-sm sm:text-base font-black text-slate-900 mb-3">Compare All Companion Categories in ${loc.name}</h2>
      <div class="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 text-xs">
        ${allCategories.map((c) => `
          <a href="/${c.slug}/${loc.slug}/" class="px-2.5 py-2 rounded-xl border ${!isDedicatedArea && c.slug === cat.slug ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-800 border-slate-200 hover:border-amber-400'} font-semibold flex items-center gap-1.5">
            <img src="${getCatThumb(c.slug)}" alt="${c.name}" width="22" height="22" loading="lazy" decoding="async" class="w-5 h-5 rounded-full object-cover object-top shrink-0" />
            <span class="truncate">${c.name} in ${loc.name}</span>
          </a>
        `).join('')}
        <a href="/area/${loc.slug}/" class="px-2.5 py-2 rounded-xl border ${isDedicatedArea ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-rose-700 border-rose-200 hover:border-rose-400'} font-bold flex items-center gap-1.5">
          <img src="${getSectorThumb(loc.slug)}" alt="${loc.name} Escorts Guide" width="22" height="22" loading="lazy" decoding="async" class="w-5 h-5 rounded-full object-cover object-top shrink-0" />
          <span class="truncate">${loc.name} Escorts Guide →</span>
        </a>
      </div>
    </section>`;

  const nearbyHtml = `
    <section class="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm">
      <h2 class="text-sm sm:text-base font-black text-slate-900 mb-3">Nearby Sectors Along ${infra.road}</h2>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-3">
        ${loc.adjacent.map((adj) => `
          <a href="/${targetSlugPrefix}/${adj.slug}/" class="p-2.5 rounded-xl bg-slate-50 hover:bg-amber-50 border border-slate-200 hover:border-amber-400 flex items-center gap-2.5 text-xs font-bold text-slate-900 hover:text-amber-700">
            <img src="${getSectorThumb(adj.slug)}" alt="${adj.name} girls" width="36" height="44" loading="lazy" decoding="async" class="w-9 h-11 rounded-lg object-cover object-top shrink-0" />
            <span class="truncate">${isDedicatedArea ? `${adj.name} Escorts Guide` : `${cat.name} in ${adj.name}`} →</span>
          </a>
        `).join('')}
      </div>
    </section>`;

  let mainSectionsHtml = '';
  let faqs = [];

  if (effectiveSlug === 'call-girls') {
    faqs = [
      { q: `How do I verify an independent call girl portrait in ${loc.name}?`, a: `Browse verified profiles on ${BRAND}, choose a model stationed near ${loc.metro}, and verify physical likeness at your hotel door before cash changes hands.` },
      { q: `What is the COD tariff structure for call girls in ${loc.name}?`, a: `Hourly outcalls start at ₹3,000–₹6,000 for college models and ₹7,000+ for air hostess tiers with strictly zero advance UPI payment.` },
      { q: `Can call girls reach private residences near ${loc.landmarks[0]}?`, a: `Yes, ${infra.residentialRule}. Expect ${loc.driveTime} transit once booking details lock in.` },
      { q: `Which local hotels near ${loc.name} work smoothly for outcall bookings?`, a: `Both ${hotel0.name} and ${hotel1.name} accommodate adult room guests who carry valid Govt photo ID at reception.` }
    ];
    mainSectionsHtml = `
      <section class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h2 class="text-xl font-black text-slate-900 mb-3">Independent Call Girls Screening &amp; Doorstep COD in ${loc.name}</h2>
        <p class="mb-3">Seeking direct companionship around <strong>${loc.name}</strong> centers on certainty: real unedited portraits, honest local arrival times via <strong>${loc.metro}</strong>, and zero online advance transfers. Travelers and local professionals near ${loc.landmarks.join(', ')} prefer streamlined scheduling with ${infra.vibe}.</p>
        <p>Companions listed here maintain active identity checks and accept payment solely inside your suite or apartment after you confirm face-to-face alignment.</p>
      </section>
      <section class="bg-slate-50 border border-slate-200 rounded-2xl p-6">
        <h2 class="text-lg font-black text-slate-900 mb-3">Verified Active Profiles in ${loc.name}</h2>
        <p class="text-xs text-slate-600 mb-2">Available independent &amp; hotel outcall profiles stationed closest to ${loc.landmarks[0]}:</p>
        ${profilesGridHtml}
      </section>
      <section class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h2 class="text-lg font-black text-slate-900 mb-3">Hotel &amp; Residence Entry Notes (${infra.road})</h2>
        <p class="mb-3">Because ${infra.residentialRule}, our coordinator shares realistic <strong>${loc.driveTime}</strong> windows based on live traffic along ${infra.road}.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-3">
          <div class="p-4 rounded-xl bg-amber-50/50 border border-amber-200">
            <h3 class="font-bold text-slate-900 text-sm">${hotel0.name} (${hotel0.stars})</h3>
            <p class="text-xs text-slate-600 mt-1">Smooth intercom clearance and central elevator access for registered guests.</p>
          </div>
          <div class="p-4 rounded-xl bg-amber-50/50 border border-amber-200">
            <h3 class="font-bold text-slate-900 text-sm">${hotel1.name} (${hotel1.stars})</h3>
            <p class="text-xs text-slate-600 mt-1">Discreet boutique reception desk located minutes from ${loc.landmarks[1] || loc.landmarks[0]}.</p>
          </div>
        </div>
      </section>`;
  } else if (effectiveSlug === 'vip-escorts') {
    faqs = [
      { q: `What differentiates VIP escorts from standard listings in ${loc.name}?`, a: `VIP escorts in ${loc.name} include aviation cabin crew, runway fashion talent, and fluent corporate hostesses curated for 5-star hotel suites like ${hotel0.name}.` },
      { q: `Do VIP companions accompany guests to upscale dinners near ${loc.landmarks[0]}?`, a: `Yes, executive dinner-to-suite bookings are common around ${loc.name} with polished evening wardrobe styling included upon request.` },
      { q: `Are luxury suite VIP outcalls still Cash on Delivery in ${loc.name}?`, a: `Every booking strictly retains Cash on Delivery settlement in person upon suite greeting, typically ₹7,000–₹11,000 per session.` },
      { q: `How much notice do airline or runway VIPs require for ${loc.name}?`, a: `Standard 25–35 minute window covers dispatch from central hubs via ${loc.metro}, or reserve 2 hours ahead for bespoke dinner styling.` }
    ];
    mainSectionsHtml = `
      <section class="bg-slate-900 text-white rounded-2xl p-6 shadow-sm">
        <h2 class="text-xl font-black text-amber-400 mb-3">Elite VIP Escorts, Runway Talent &amp; Air Hostess Companions in ${loc.name}</h2>
        <p class="text-slate-300 mb-3">Discerning founders, NRI visitors, and senior executives hosted across <strong>${hotel0.name}</strong> and <strong>${hotel1.name}</strong> expect elevated intellectual chemistry and poise beyond standard casual encounters. Our VIP tier curates articulated airline hostesses, editorial lookbook models, and multilingual social partners fluent in fine-dining protocol.</p>
        <p class="text-amber-200 text-xs font-bold">Executive Wardrobe Standard • 5-Star Concierge Etiquette • Strictly Confidential Guest Billing</p>
      </section>
      <section class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h2 class="text-lg font-black text-slate-900 mb-3">Featured Luxury Models Covering ${loc.name}</h2>
        <p class="text-xs text-slate-600 mb-2">Direct profile pages with transparent hourly, two-hour, and overnight luxury suite rates:</p>
        ${profilesGridHtml}
      </section>
      <section class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h2 class="text-lg font-black text-slate-900 mb-3">VIP Hospitality Tailored for ${loc.clientProfile}</h2>
        <ul class="list-disc pl-5 space-y-2 text-xs sm:text-sm text-slate-700">
          <li><strong>Executive Suite Timing:</strong> Synchronized discreet elevator check-ins around ${infra.road} with ${loc.driveTime} positioning.</li>
          <li><strong>Social &amp; Dinner Dates:</strong> Polished evening styling suited to luxury lounges near ${loc.landmarks[0]} and ${loc.landmarks[2] || loc.landmarks[1]}.</li>
          <li><strong>ID &amp; Zero-Trace Billing:</strong> Original identification carried for ${hotel0.stars} front-desk entry; zero credit-card paper trail.</li>
        </ul>
      </section>`;
  } else if (effectiveSlug === 'russian-escorts') {
    faqs = [
      { q: `How genuine are Russian & European escort profiles for ${loc.name}?`, a: `We authenticate genuine foreign and Slavic models currently residing across Delhi NCR, sharing real natural portraits prior to cab dispatch to ${loc.name}.` },
      { q: `Why is a 40-minute arrival window recommended for Russian escorts in ${loc.name}?`, a: `Many international models reside in South Delhi and Noida luxury enclaves, so routing across ${infra.road} realistically takes 35–45 minutes.` },
      { q: `What are standard session tariffs for foreign models at ${hotel0.name}?`, a: `International companion tiers generally start around ₹10,000–₹14,000 hourly or ₹16,000–₹20,000 for unhurried two-hour dates via COD.` },
      { q: `Can Russian companions communicate smoothly in English in ${loc.name}?`, a: `Yes, models selected for executive hospitality carry comfortable conversational English alongside gracious international charm.` }
    ];
    mainSectionsHtml = `
      <section class="bg-white border border-rose-200 rounded-2xl p-6 shadow-sm">
        <h2 class="text-xl font-black text-slate-900 mb-3">Authentic Russian &amp; Foreign VIP Escorts Servicing ${loc.name}</h2>
        <p class="mb-3">Finding authentic Eastern European, Russian, and continental companions near <strong>${loc.landmarks[0]}</strong> requires avoiding recycled catalog scams. Rather than mislabeling local models, ${BRAND} stages genuinely vetted international talent accustomed to upscale stays at <strong>${hotel0.name}</strong> and <strong>${hotel1.name}</strong>.</p>
        <p>Because foreign companions prioritize clean luxury settings and unhurried conversation, two-hour and overnight suite reservations offer the smoothest pacing across ${loc.name}.</p>
      </section>
      <section class="bg-slate-50 border border-slate-200 rounded-2xl p-6">
        <h2 class="text-lg font-black text-slate-900 mb-3">International &amp; Nearby Verified Companions for ${loc.name}</h2>
        ${profilesGridHtml}
      </section>
      <section class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h2 class="text-lg font-black text-slate-900 mb-3">International Etiquette &amp; Cross-NCR Transfer Logistics</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-700 mt-3">
          <div class="p-4 rounded-xl bg-rose-50 border border-rose-200">
            <h3 class="font-bold text-rose-900 mb-1">40-Min Cab Transfer Allowance</h3>
            <p>Allow 35–45 minutes transit along ${infra.road} and ${loc.metro} when scheduling foreign models into ${loc.name}.</p>
          </div>
          <div class="p-4 rounded-xl bg-amber-50 border border-amber-200">
            <h3 class="font-bold text-amber-900 mb-1">Suite Preparation &amp; Passport Norms</h3>
            <p>${hotel0.name} (${hotel0.stars}) handles international guest check-ins politely when valid registration documents accompany entry.</p>
          </div>
        </div>
      </section>`;
  } else if (effectiveSlug === 'transsexual') {
    faqs = [
      { q: `Are transsexual and TS escort services discreet in ${loc.name}?`, a: `Yes, our TS companion network emphasizes absolute non-judgmental privacy, casual discreet arrival attire, and encrypted coordination around ${loc.name}.` },
      { q: `Can TS companions visit private apartments as well as hotels in ${loc.name}?`, a: `Both private residences (${infra.residentialRule}) and accommodating hotels near ${loc.metro} are covered cleanly via COD.` },
      { q: `How are TS profiles verified to guarantee real photos in ${loc.name}?`, a: `Every listed TS talent undergoes fresh portrait screening prior to publication, and clients retain full verification rights upon doorstep arrival.` },
      { q: `What communication details help ensure a great TS meetup in ${loc.name}?`, a: `Share preferred pacing, gentle comfort expectations, and suite landmark clearly via WhatsApp (+91 8218125815) ahead of ${loc.driveTime} dispatch.` }
    ];
    mainSectionsHtml = `
      <section class="bg-white border border-purple-200 rounded-2xl p-6 shadow-sm">
        <h2 class="text-xl font-black text-slate-900 mb-3">Verified Transsexual &amp; Inclusive TS Companionship in ${loc.name}</h2>
        <p class="mb-3">LGBTQ+-affirming adult hospitality in <strong>${loc.name}</strong> deserves transparency, dignity, and zero stigma. Clients residing or staying near <strong>${loc.landmarks[0]}</strong> appreciate connecting directly with vetted, confident TS companions without wading through anonymous internet spam or judgment.</p>
        <p>Every TS session around ${hotel0.name} and private residences near ${loc.metro} honors clear mutual boundaries, unhurried relaxation, and strict cash-on-delivery fairness.</p>
      </section>
      <section class="bg-slate-50 border border-slate-200 rounded-2xl p-6">
        <h2 class="text-lg font-black text-slate-900 mb-3">Local Verified Profiles &amp; Discreet Availability in ${loc.name}</h2>
        ${profilesGridHtml}
      </section>
      <section class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h2 class="text-lg font-black text-slate-900 mb-3">Respectful Boundaries &amp; Private Entry Around ${infra.road}</h2>
        <p class="text-xs sm:text-sm text-slate-700 mb-2">Privacy protocol stays rock-solid across both residential enclaves (${infra.residentialRule}) and executive stays like ${hotel1.name}.</p>
        <p class="text-xs text-slate-600">Discreet solo cab drop-offs ensure zero unnecessary attention along building entrances near ${loc.landmarks.join(', ')}.</p>
      </section>`;
  } else if (effectiveSlug === 'adult-meetings') {
    faqs = [
      { q: `How do casual adult meetings differ from formal VIP escorts in ${loc.name}?`, a: `Adult meetings focus on relaxed, organic dating energy—such as evening lounge drinks near ${loc.landmarks[0]} followed by unhurried private suite time.` },
      { q: `Can same-day late evening adult meetings be scheduled in ${loc.name}?`, a: `Yes, companions stationed close to ${loc.metro} regularly accept spontaneous evening and late-night meetings within ${loc.driveTime}.` },
      { q: `Do adult meetings require online club memberships or advance tokens?`, a: `Zero memberships, zero app subscriptions, and zero advance deposits—only simple Cash on Delivery settlement upon meeting in ${loc.name}.` },
      { q: `Which venues near ${loc.name} suit relaxed first-time adult meetings?`, a: `Boutique hotels including ${hotel0.name} and ${hotel1.name}, or quiet private apartments along ${infra.road}, provide relaxed settings.` }
    ];
    mainSectionsHtml = `
      <section class="bg-white border border-amber-200 rounded-2xl p-6 shadow-sm">
        <h2 class="text-xl font-black text-slate-900 mb-3">Discreet Consenting Adult Meetings &amp; Casual Dates in ${loc.name}</h2>
        <p class="mb-3">Busy urban schedules leave little space for endless dating-app messaging. Adults across <strong>${loc.name}</strong> seeking spontaneous, respectful company around ${infra.vibe} choose direct verified scheduling—moving smoothly from a relaxed drink near <strong>${loc.landmarks[0]}</strong> to comfortable private time.</p>
        <p>Unlike impersonal escort ads, adult-meeting dates prioritize genuine rapport, playful humor, and zero rushed clock-watching across ${loc.name}.</p>
      </section>
      <section class="bg-slate-50 border border-slate-200 rounded-2xl p-6">
        <h2 class="text-lg font-black text-slate-900 mb-3">Verified Companions Open for Casual Meetings in ${loc.name}</h2>
        ${profilesGridHtml}
      </section>
      <section class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h2 class="text-lg font-black text-slate-900 mb-3">Spontaneous Evening Logistics Via ${loc.metro}</h2>
        <p class="text-xs sm:text-sm text-slate-700">With companions active within <strong>${loc.driveTime}</strong> of ${hotel0.name} and ${hotel1.name}, scheduling an unhurried two-hour meetup or relaxing night over WhatsApp (${PHONE}) stays simple and confidential.</p>
      </section>`;
  } else {
    // Dedicated /area/:slug/ manual: deeply focused on metro gates, road corridors, hospitality venues, & category links
    faqs = [
      { q: `What is the fastest metro gate for companion dispatch into ${loc.name}?`, a: `Routing via ${loc.metro} along ${infra.road} yields consistent ${loc.driveTime} arrival to nearby hotels and private towers.` },
      { q: `Which hotels in ${loc.name} have smooth guest visitor reception policies?`, a: `${hotel0.name} (${hotel0.stars}) and ${hotel1.name} (${hotel1.stars}) accommodate registered guests smoothly when visitors carry government photo ID.` },
      { q: `How do gated residential societies in ${loc.name} approve outcall visitors?`, a: `Notably, ${infra.residentialRule}. Pre-approving a digital gate OTP 5 minutes before ETA prevents security desk holds.` },
      { q: `Which companion types are stationed around ${loc.name}?`, a: `All five categories—Call Girls, VIP Escorts, Russian Models, Adult Meetings, and TS Companions—operate across ${loc.name} under strict Cash on Delivery verification.` }
    ];
    mainSectionsHtml = `
      <section class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h2 class="text-xl font-black text-slate-900 mb-3">${loc.name} Neighborhood Transit, Landmarks &amp; Outcall Logistics</h2>
        <p class="mb-3">Positioned strategically across <strong>${infra.road}</strong>, <strong>${loc.name}</strong> combines ${loc.specialty}. Whether visiting ${loc.landmarks.join(', ')} or residing locally, prompt companion arrival depends on staging talent directly beside <strong>${loc.metro}</strong>.</p>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4 text-xs">
          <div class="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <strong class="block text-slate-900 mb-1">Nearest Metro</strong>
            <span class="text-slate-600">${loc.metro}</span>
          </div>
          <div class="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <strong class="block text-slate-900 mb-1">Travel Window</strong>
            <span class="text-slate-600">${loc.driveTime}</span>
          </div>
          <div class="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <strong class="block text-slate-900 mb-1">Typical Clientele</strong>
            <span class="text-slate-600">${loc.clientProfile}</span>
          </div>
        </div>
      </section>
      <section class="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h2 class="text-lg font-black text-slate-900 mb-3">Hospitality &amp; Residential Entry Protocol in ${loc.name}</h2>
        <p class="text-xs sm:text-sm text-slate-700 mb-3"><strong>Local Building Note:</strong> In ${loc.name}, ${infra.residentialRule}. For commercial hotel guests, ${hotel0.name} (${hotel0.stars}) and ${hotel1.name} (${hotel1.stars}) remain preferred destinations.</p>
      </section>
      <section class="bg-slate-50 border border-slate-200 rounded-2xl p-6">
        <h2 class="text-lg font-black text-slate-900 mb-3">Stationed Verified Profiles in ${loc.name}</h2>
        ${profilesGridHtml}
      </section>`;
  }

  const bodyHtml = `
    <article class="space-y-6 text-slate-700 leading-relaxed text-sm">
      ${mainSectionsHtml}
      ${otherCategoriesHtml}
      ${nearbyHtml}
      <section class="p-6 rounded-2xl bg-gradient-to-r from-amber-600 to-amber-500 text-slate-950 font-bold flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h2 class="text-base sm:text-lg font-black">Instant Booking in ${loc.name} (24/7 COD)</h2>
          <p class="text-xs text-slate-900 font-medium">Real photo match verified at door • ${loc.driveTime} dispatch • Strictly zero advance UPI.</p>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <a href="tel:+91${PHONE_CLEAN}" class="px-4 py-2.5 bg-slate-950 text-white rounded-xl text-xs font-black uppercase tracking-wider">Call ${PHONE_CLEAN}</a>
          <a href="https://wa.me/91${PHONE_CLEAN}?text=${encodeURIComponent(`Hello ${BRAND}! Need verified companion details in ${loc.name}.`)}" class="px-4 py-2.5 bg-[#25D366] text-white rounded-xl text-xs font-black uppercase tracking-wider">WhatsApp</a>
        </div>
      </section>
    </article>`;

  return { bodyHtml, faqs };
}

function buildMasterHubHtml({ variant, categories, localities, ads, routeFaqs }) {
  const topProfiles = renderProfileCardsGrid(ads.slice(0, 6), ads);

  if (variant === 'call/girl/in/noida' || variant === 'call-girl-in-noida') {
    const cgProfiles = renderProfileCardsGrid(ads.filter((a) => a.categorySlug === 'call-girls').slice(0, 6), ads);
    return `
      <section class="max-w-7xl mx-auto my-8 bg-white border border-rose-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-5">
        <h2 class="text-xl md:text-2xl font-black text-slate-900">Noida Call Girl Verification Standards: Photo Match Before Cash Changes Hands</h2>
        <p class="text-sm text-slate-700 leading-relaxed">Searching for a genuine <strong>noida call girl</strong> or reliable <strong>call girl in noida</strong> should never involve wire fraud risks. Random web classifieds commonly circulate edited glamour photos and push aggressive advance token transfers before sending anyone. On ${BRAND}, every independent model agrees to live physical verification upon arrival inside your hotel suite or private apartment.</p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div class="p-4 rounded-xl bg-rose-50 border border-rose-200">
            <h3 class="font-bold text-rose-900 mb-1">1. Natural Portrait Verification</h3>
            <p class="text-slate-600">Browse unedited independent model cards matching real Sector 18, Sector 62, and Expressway availability.</p>
          </div>
          <div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
            <h3 class="font-bold text-emerald-900 mb-1">2. ₹0 Online Advance Deposit</h3>
            <p class="text-slate-600">Never scan pre-arrival QR codes, cab petrol links, or fake hotel gate-pass invoices anywhere in Noida.</p>
          </div>
          <div class="p-4 rounded-xl bg-amber-50 border border-amber-200">
            <h3 class="font-bold text-amber-900 mb-1">3. Direct Doorstep Settlement</h3>
            <p class="text-slate-600">Inspect identity cleanly at the door and settle agreed Cash on Delivery directly with complete discretion.</p>
          </div>
        </div>
      </section>

      <section class="max-w-7xl mx-auto my-8 bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm">
        <h2 class="text-xl md:text-2xl font-black text-slate-900 mb-2">Verified Independent Noida Call Girl Profiles Ready Today</h2>
        <p class="text-xs text-slate-600 mb-3">Direct sector listings covering boutique hotels, PG residences, and metro corridors:</p>
        ${cgProfiles}
      </section>

      <section class="max-w-7xl mx-auto my-6 bg-white border border-slate-200 rounded-2xl p-4 sm:p-8 shadow-sm">
        <h2 class="text-lg md:text-2xl font-black text-slate-900 mb-4">Call Girl Delivery Corridors Across 18 Noida &amp; NCR Localities</h2>
        <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5 text-xs">
          ${localities.map((l) => `
            <a href="/call-girls/${l.slug}/" class="p-2.5 rounded-xl bg-slate-50 hover:bg-rose-50 border border-slate-200 hover:border-rose-300 font-bold text-slate-900 hover:text-rose-700 text-center flex flex-col items-center gap-1.5">
              <img src="${getSectorThumb(l.slug)}" alt="${l.name} call girls" width="48" height="60" loading="lazy" decoding="async" class="w-12 h-14 rounded-lg object-cover object-top" />
              <span class="truncate w-full">${l.name}</span>
            </a>
          `).join('')}
        </div>
      </section>

      <section class="max-w-7xl mx-auto my-8 bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-4">
        <h2 class="text-xl md:text-2xl font-black text-slate-900">Noida Call Girl Zone-by-Zone Hotel Dispatch &amp; COD Guide</h2>
        <p class="text-sm text-slate-700 leading-relaxed">Whether checking into a luxury property off the DND Flyway or staying at a serviced apartment near IT parks, our local call girl network stages companions near major Blue Line and Aqua Line Metro nodes so travel stays discreet and reliable round the clock:</p>
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs sm:text-sm border-collapse border border-slate-200">
            <thead>
              <tr class="bg-slate-100 font-bold text-slate-900">
                <th class="p-3">Noida Hub</th>
                <th class="p-3">Landmark Hotels</th>
                <th class="p-3">Typical ETA</th>
                <th class="p-3">Verification Rule</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200 text-slate-700">
              <tr><td class="p-3 font-bold"><a href="/call-girls/sector-18/" class="text-rose-700 hover:underline">Sector 18 Central</a></td><td class="p-3">Radisson Blu, Mosaic Hotel, Savoy Suites</td><td class="p-3">15–20 mins</td><td class="p-3">Original ID + COD at Suite</td></tr>
              <tr><td class="p-3 font-bold"><a href="/call-girls/sector-62/" class="text-rose-700 hover:underline">Sector 62 IT Hub</a></td><td class="p-3">Ginger Noida, Hotel Saffron, NH-24 Suites</td><td class="p-3">18–25 mins</td><td class="p-3">Live Portrait Match First</td></tr>
              <tr><td class="p-3 font-bold"><a href="/call-girls/sector-137/" class="text-rose-700 hover:underline">Sector 137 Expressway</a></td><td class="p-3">Sandal Suites, Lemon Tree, Advant Towers</td><td class="p-3">20–25 mins</td><td class="p-3">Zero Advance Deposit</td></tr>
              <tr><td class="p-3 font-bold"><a href="/call-girls/pari-chowk/" class="text-rose-700 hover:underline">Pari Chowk Greater Noida</a></td><td class="p-3">Crowne Plaza, Radisson Blu Gr. Noida, Jaypee Greens</td><td class="p-3">25–30 mins</td><td class="p-3">Concierge Check-In Ready</td></tr>
            </tbody>
          </table>
        </div>
        <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">Guests booking late-night or early-morning sessions may confirm live availability directly via WhatsApp (<a href="https://wa.me/918218125815" class="text-rose-700 font-bold underline">+91 8218125815</a>) without sharing bank cards or advance QR deposits. Review <a href="/noida-escorts/" class="text-rose-700 font-semibold underline">transparent 2026 tariffs</a> and our <a href="/safety-guide/" class="text-rose-700 font-semibold underline">anti-scam verification guide</a> before scheduling.</p>
      </section>

      <section class="max-w-7xl mx-auto my-8 bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm">
        <h2 class="text-xl font-bold text-slate-900 mb-4">Frequently Asked Questions — Call Girl in Noida</h2>
        <div class="space-y-3">
          ${routeFaqs.map((faq) => `
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <h3 class="font-bold text-slate-900 text-sm mb-1">${faq.q || faq.question}</h3>
            <p class="text-xs text-slate-600 leading-relaxed">${faq.a || faq.answer}</p>
          </div>`).join('')}
        </div>
      </section>`;
  }

  if (variant === 'escorts-service-in-noida') {
    return `
      <section class="max-w-7xl mx-auto my-8 bg-slate-900 text-white rounded-2xl p-6 md:p-8 shadow-sm space-y-4">
        <h2 class="text-xl md:text-2xl font-black text-amber-400">Corporate Hospitality &amp; 5-Star Hotel Escorts Service Across Gautam Buddha Nagar</h2>
        <p class="text-sm text-slate-300 leading-relaxed">Visiting multinational directors, Expo Mart delegates, and executive guests expect punctual poise and polished front-desk protocol. Our <strong>escorts service in noida</strong> specializes in seamless luxury hotel coordination—handling original Government ID registration calmly while preserving absolute personal confidentiality.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
          <div class="p-4 rounded-xl bg-slate-800 border border-slate-700">
            <h3 class="font-bold text-amber-300 mb-1">Radisson Blu &amp; Mosaic Hotel (Sector 18)</h3>
            <p class="text-slate-300">15-minute Blue Line staging from Sector 18 Gate 2 for executive lounges and upscale private suites.</p>
          </div>
          <div class="p-4 rounded-xl bg-slate-800 border border-slate-700">
            <h3 class="font-bold text-amber-300 mb-1">Crowne Plaza &amp; Jaypee Greens (Greater Noida)</h3>
            <p class="text-slate-300">Pre-arranged evening dinner, golf-resort, and overnight accompaniment tailored for international expos.</p>
          </div>
          <div class="p-4 rounded-xl bg-slate-800 border border-slate-700">
            <h3 class="font-bold text-amber-300 mb-1">Park Ascent &amp; Fortis IT Corridor (Sector 62)</h3>
            <p class="text-slate-300">Late-shift executive scheduling accommodating multinational tech teams near NH-24 Electronic City.</p>
          </div>
          <div class="p-4 rounded-xl bg-slate-800 border border-slate-700">
            <h3 class="font-bold text-amber-300 mb-1">Sandal Suites &amp; Advant Navis (Sector 137 / 142)</h3>
            <p class="text-slate-300">Expressway high-rise service covering business travellers across Lemon Tree Suites and Wish Town.</p>
          </div>
        </div>
      </section>

      <section class="max-w-7xl mx-auto my-8 bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm">
        <h2 class="text-xl md:text-2xl font-black text-slate-900 mb-3">Executive Hostesses, VIP Models &amp; International Companions</h2>
        ${topProfiles}
      </section>

      <section class="max-w-7xl mx-auto my-6 bg-white border border-slate-200 rounded-2xl p-4 sm:p-8 shadow-sm">
        <h2 class="text-lg md:text-2xl font-black text-slate-900 mb-4">Service Categories &amp; Detailed Neighborhood Guides</h2>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
          ${localities.slice(0, 12).map((l) => `
            <a href="/area/${l.slug}/" class="p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-indigo-400 flex items-center justify-between gap-2 font-bold text-slate-900">
              <span class="flex items-center gap-2 min-w-0">
                <img src="${getSectorThumb(l.slug)}" alt="${l.name}" width="36" height="44" loading="lazy" decoding="async" class="w-9 h-11 rounded-lg object-cover object-top shrink-0" />
                <span class="truncate">${l.name} — ${l.hotels[0].name}</span>
              </span>
              <span class="text-indigo-700 shrink-0">Guide →</span>
            </a>
          `).join('')}
        </div>
      </section>

      <section class="max-w-7xl mx-auto my-8 bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm">
        <h2 class="text-xl font-bold text-slate-900 mb-4">Executive Hospitality FAQs</h2>
        <div class="space-y-3">
          ${routeFaqs.map((faq) => `
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <h3 class="font-bold text-slate-900 text-sm mb-1">${faq.q || faq.question}</h3>
            <p class="text-xs text-slate-600 leading-relaxed">${faq.a || faq.answer}</p>
          </div>`).join('')}
        </div>
      </section>`;
  }

  // Default: escorts-in-noida (Regional Noida Hub linking ALL 5 Categories & 18 Area Pages cleanly)
  return `
    <section class="max-w-7xl mx-auto my-6 bg-white border border-slate-200 rounded-2xl p-4 sm:p-8 shadow-sm">
      <h2 class="text-lg md:text-2xl font-black text-slate-900 mb-2">Master NCR Geography Matrix: 18 Sectors Across 4 Urban Zones</h2>
      <p class="text-xs sm:text-sm text-slate-600 mb-5">Explore dedicated local hospitality manuals, metro exit routing, and verified companion availability across Noida &amp; NCR:</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-4">
        ${localities.map((loc) => `
          <div class="p-3.5 sm:p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-rose-300">
            <div class="flex items-center gap-3 mb-2">
              <a href="/area/${loc.slug}/" class="shrink-0">
                <img src="${getSectorThumb(loc.slug)}" alt="${loc.name}" width="44" height="54" loading="lazy" decoding="async" class="w-11 h-14 rounded-lg object-cover object-top" />
              </a>
              <div class="min-w-0">
                <h3 class="font-bold text-slate-900 text-sm mb-0.5 truncate">
                  <a href="/area/${loc.slug}/" class="hover:text-rose-600 text-rose-700">${loc.name} Escorts Guide →</a>
                </h3>
                <p class="text-[11px] text-slate-500 truncate">${loc.metro} • ${loc.driveTime}</p>
              </div>
            </div>
            <div class="flex flex-wrap gap-1.5 text-[11px] text-slate-600 pt-2 border-t border-slate-200">
              <a href="/call-girls/${loc.slug}/" class="px-2 py-0.5 rounded bg-white border border-slate-200 hover:underline">Call Girls</a>
              <a href="/vip-escorts/${loc.slug}/" class="px-2 py-0.5 rounded bg-white border border-slate-200 hover:underline">VIP</a>
              <a href="/russian-escorts/${loc.slug}/" class="px-2 py-0.5 rounded bg-white border border-slate-200 hover:underline">Russian</a>
              <a href="/adult-meetings/${loc.slug}/" class="px-2 py-0.5 rounded bg-white border border-slate-200 hover:underline">Meetings</a>
              <a href="/transsexual/${loc.slug}/" class="px-2 py-0.5 rounded bg-white border border-slate-200 hover:underline">TS</a>
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="max-w-7xl mx-auto my-6 bg-white border border-slate-200 rounded-2xl p-4 sm:p-8 shadow-sm">
      <h2 class="text-lg md:text-2xl font-black text-slate-900 mb-4">All 5 Companion Categories Across Noida Sectors</h2>
      <div class="space-y-5">
        ${categories.map((cat) => `
          <div>
            <h3 class="font-bold text-xs uppercase tracking-wider text-rose-700 mb-2 flex items-center gap-2">
              <img src="${getCatThumb(cat.slug)}" alt="${cat.name}" width="22" height="22" loading="lazy" decoding="async" class="w-5 h-5 rounded-full object-cover object-top" />
              <a href="/${cat.slug}/" class="hover:underline">${cat.name} in Noida →</a>
            </h3>
            <div class="flex flex-wrap gap-2 text-xs">
              ${localities.map((loc) => `
                <a href="/${cat.slug}/${loc.slug}/" class="px-2.5 py-1 bg-slate-100 rounded-lg hover:bg-rose-50 hover:text-rose-700 text-slate-700 border border-slate-200 inline-flex items-center gap-1.5">
                  <img src="${getSectorThumb(loc.slug)}" alt="${cat.name} in ${loc.name}" width="16" height="16" loading="lazy" decoding="async" class="w-4 h-4 rounded-full object-cover object-top" />
                  <span>${cat.name} ${loc.name.replace(' Noida', '')}</span>
                </a>
              `).join('')}
            </div>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="max-w-7xl mx-auto my-8 bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm">
      <h2 class="text-xl font-bold text-slate-900 mb-4">Master Directory FAQs</h2>
      <div class="space-y-3">
        ${routeFaqs.map((faq) => `
        <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
          <h3 class="font-bold text-slate-900 text-sm mb-1">${faq.q || faq.question}</h3>
          <p class="text-xs text-slate-600 leading-relaxed">${faq.a || faq.answer}</p>
        </div>`).join('')}
      </div>
    </section>`;
}

function buildCategoryHubHtml({ route, localities, ads, routeFaqs, topStripHtml = '' }) {
  const slug = route.catObj.slug;
  const catDescriptions = {
    'call-girls': {
      badge: 'Independent & Verified Directory',
      lead: 'Looking for a genuine Noida call girl with zero online advance tricks? Browse live-vetted independent profiles active across Central Noida, Sector 62, Noida Expressway, and Greater Noida—every booking settles via Cash on Delivery after greeting your chosen companion at your door.',
      points: [
        'Verified natural portraits paired cleanly with real active local phone desks.',
        '20-minute average outcall transit from Sector 18, Electronic City, and Pari Chowk hubs.',
        'Full right of refusal at doorstep check-in—zero fuel tokens or registration cards.'
      ]
    },
    'vip-escorts': {
      badge: 'Executive & Airline Cabin Roster',
      lead: 'Curated for senior founders, luxury hotel suite guests, and formal evening hospitality. Our VIP escorts showcase poised airline hostesses, fashion lookbook models, and fluent social companions comfortable at Radisson Blu, Crowne Plaza, and Jaypee Greens Resort.',
      points: [
        'Articulate English & Hindi conversation tailored for corporate dinners and gala evenings.',
        'Original photo ID carried reliably for polite 5-star hotel concierge elevator clearance.',
        'Zero digital billing trail with direct suite settlement across short and overnight slots.'
      ]
    },
    'russian-escorts': {
      badge: 'International & Slavic VIP Models',
      lead: 'Verified Russian, Ukrainian, and European companions residing across Delhi NCR available for private hotel suites in Noida. Unlike spam portals relabeling stock catalog shots, we confirm real availability, honest 35–45 minute transfer ETAs, and gracious luxury etiquette.',
      points: [
        'Unedited current portraits confirmed via WhatsApp before South Delhi-to-Noida cab departure.',
        'Transparent international hourly and two-hour Cash on Delivery tariffs.',
        'Fluent basic conversational English suited to cosmopolitan guests at 5-star Noida properties.'
      ]
    },
    'transsexual': {
      badge: 'Inclusive & Respectful TS Companions',
      lead: 'Dedicated, discreet directory connecting consenting adults across Noida with authentic TS and transgender companions. Experience stigma-free, warmly attentive outcalls to luxury hotel rooms and quiet private apartments with rock-solid confidentiality.',
      points: [
        'Verified TS portraits with open pre-visit communication on mutual expectations.',
        'Discreet casual streetwear arrivals ensuring calm neighbor and hotel-lobby privacy.',
        'Zero pre-arrival advance payment requests across every sector in Gautam Buddha Nagar.'
      ]
    },
    'adult-meetings': {
      badge: 'Casual Private Dating & Companionship',
      lead: 'Designed for consenting professionals in Noida seeking organic, low-pressure adult company without stiff agency formality. Enjoy lounge cocktails, dinner dates, or unhurried in-suite relaxation arranged quickly along Blue and Aqua Line Metro corridors.',
      points: [
        'Warm social chemistry suited to solo dining companionships and late-evening stays.',
        'Flexible one-hour, two-hour, and relaxed overnight intervals on transparent COD terms.',
        'Immediate chat purging and zero spam follow-ups safeguarding your personal number.'
      ]
    }
  };
  const info = catDescriptions[slug] || catDescriptions['call-girls'];
  const catAds = ads.filter((a) => slug === 'vip-escorts' ? a.isVip : a.categorySlug === slug).slice(0, 9);
  const profilesHtml = renderProfileCardsGrid(catAds, ads);

  return `
    <div id="root">
      <main class="min-h-screen bg-[#f8fafc] text-[#0f172a] p-3 sm:p-4 md:p-8" style="font-family: 'Montserrat', system-ui, sans-serif;">
        <header class="max-w-7xl mx-auto mb-5 border-b border-slate-200 pb-4">
          <nav class="text-xs text-amber-700 mb-2.5 font-semibold">
            <a href="/" class="hover:underline">Home</a> &gt;
            <span class="text-slate-900 font-bold">${route.catName}</span>
          </nav>
          <span class="inline-block bg-amber-100 text-amber-900 text-xs font-bold px-3 py-1 rounded-full mb-2">${info.badge}</span>
          <h1 class="text-2xl md:text-4xl font-black text-slate-900 mb-2 tracking-tight">${route.h1}</h1>
          <p class="text-xs sm:text-base text-slate-600 font-medium">${route.h2}</p>
        </header>

        ${topStripHtml}

        <section class="max-w-7xl mx-auto my-5 bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm">
          <h2 class="text-lg sm:text-xl font-black text-slate-900 mb-2">Featured Verified ${route.catName} Profiles</h2>
          ${profilesHtml}
        </section>

        <section class="max-w-7xl mx-auto my-5 bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm space-y-4">
          <h2 class="text-lg sm:text-xl font-black text-slate-900">Verified ${route.catName} Standards Across Noida &amp; NCR</h2>
          <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${info.lead}</p>
          <p class="text-xs sm:text-sm text-slate-600 leading-relaxed">Whether booking into a five-star executive room at Radisson Blu Sector 18, a business residence along Sector 62 NH-24, or a quiet private apartment across the Noida-Greater Noida Expressway (Sectors 128, 137, 142) and Pari Chowk, every ${route.catName.toLowerCase()} listing prioritizes punctuality, valid original ID compliance at hotel lobbies, and total privacy. Guests always confirm natural photo accuracy face-to-face prior to settlement with unconditional right of refusal.</p>
          <ul class="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700">
            ${info.points.map((pt) => `<li>${pt}</li>`).join('')}
          </ul>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 text-xs">
            <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <strong class="block text-slate-900 mb-1">1. Instant Dispatch Check</strong>
              <p class="text-slate-600">Confirm live sector staging across Central Noida, Expressway, or Greater Noida via direct desk coordination (${PHONE}).</p>
            </div>
            <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <strong class="block text-slate-900 mb-1">2. Hotel Lobby Compliance</strong>
              <p class="text-slate-600">Companions carry valid Aadhaar or Passport for smooth 4-star and 5-star concierge check-in alongside the registered guest.</p>
            </div>
            <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <strong class="block text-slate-900 mb-1">3. Direct COD Guarantee</strong>
              <p class="text-slate-600">Zero pre-arrival QR or cab charges—verify portrait match inside your suite first and settle cash directly.</p>
            </div>
          </div>
        </section>

        <section class="max-w-7xl mx-auto my-5 bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm">
          <h2 class="text-lg sm:text-xl font-black text-slate-900 mb-2">Browse ${route.catName} Across All 18 Noida &amp; NCR Sectors</h2>
          <p class="text-xs text-slate-500 mb-4">Select your nearest hotel sector or residential corridor for verified doorstep dispatch:</p>
          <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5 text-xs">
            ${localities.map((loc) => `
              <a href="/${slug}/${loc.slug}/" class="p-2.5 rounded-xl bg-slate-50 hover:bg-amber-50 border border-slate-200 hover:border-amber-400 font-bold text-slate-900 hover:text-amber-700 text-center flex flex-col items-center gap-1.5">
                <img src="${getSectorThumb(loc.slug)}" alt="${loc.name}" width="44" height="54" loading="lazy" decoding="async" class="w-11 h-14 rounded-lg object-cover object-top" />
                <span class="truncate w-full">${loc.name}</span>
              </a>
            `).join('')}
          </div>
        </section>

        <section class="max-w-7xl mx-auto my-8 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h2 class="text-lg font-bold text-slate-900 mb-4">Frequently Asked Questions — ${route.catName}</h2>
          <div class="space-y-3">
            ${routeFaqs.map((faq) => `
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <h3 class="font-bold text-slate-900 text-sm mb-1">${faq.q || faq.question}</h3>
              <p class="text-xs text-slate-600 leading-relaxed">${faq.a || faq.answer}</p>
            </div>`).join('')}
          </div>
        </section>
      </main>
    </div>`;
}

function buildRichInfoOrGuideHtml({ route, localities, ads, routeFaqs, currentDateDisplay, topStripHtml = '' }) {
  const pathKey = route.path;

  if (route.isRedirectAlias) {
    return `
      <div id="root">
        <main class="min-h-screen bg-[#f8fafc] text-[#0f172a] p-6 md:p-12" style="font-family: 'Montserrat', system-ui, sans-serif;">
          <div class="max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl p-8 text-center shadow-sm space-y-4">
            <h1 class="text-2xl font-black text-slate-900">Consolidated Noida Escorts Master Directory</h1>
            <p class="text-sm text-slate-600">All 18 Noida sector guides, luxury hotel instructions, and verified profiles have been consolidated onto our primary Noida directory page.</p>
            <a href="/escorts-in-noida/" class="inline-block px-6 py-3 rounded-xl bg-rose-700 text-white font-bold text-sm">Continue to Escorts in Noida Hub →</a>
          </div>
        </main>
      </div>`;
  }

  let sectionsHtml = '';

  if (pathKey === 'noida-escorts') {
    sectionsHtml = `
      <section class="max-w-7xl mx-auto my-6 bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-5">
        <h2 class="text-xl md:text-2xl font-black text-slate-900">2026 Transparent Noida Escorts Tariff &amp; COD Package Matrix</h2>
        <p class="text-sm text-slate-700 leading-relaxed">Clear package expectations protect first-time travelers and repeat executive clients alike. Every listed fee across ${BRAND} excludes advance deposits—clients verify likeness physically at arrival before any cash changes hands.</p>
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs sm:text-sm border-collapse border border-slate-200">
            <thead>
              <tr class="bg-slate-100 font-bold text-slate-900">
                <th class="p-3">Session Package</th>
                <th class="p-3">College &amp; Independent</th>
                <th class="p-3">Air Hostess &amp; VIP</th>
                <th class="p-3">Russian / Foreign</th>
                <th class="p-3">Settlement Rule</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-slate-200 text-slate-700">
              <tr><td class="p-3 font-bold">1 Hour Express</td><td class="p-3">₹3,000 – ₹6,000</td><td class="p-3">₹7,000 – ₹9,000</td><td class="p-3">₹10,000 – ₹14,000</td><td class="p-3 text-emerald-700 font-bold">100% COD at Door</td></tr>
              <tr><td class="p-3 font-bold">2 Hours Relaxed</td><td class="p-3">₹6,000 – ₹10,000</td><td class="p-3">₹11,000 – ₹14,000</td><td class="p-3">₹16,000 – ₹20,000</td><td class="p-3 text-emerald-700 font-bold">100% COD at Door</td></tr>
              <tr><td class="p-3 font-bold">Full Night (8–10 Hrs)</td><td class="p-3">₹15,000 – ₹22,000</td><td class="p-3">₹22,000 – ₹30,000</td><td class="p-3">₹35,000 – ₹50,000</td><td class="p-3 text-emerald-700 font-bold">Zero Token Required</td></tr>
            </tbody>
          </table>
        </div>
        <h2 class="text-lg font-black text-slate-900 pt-2">4-Step Zero-Risk Booking Workflow Across Noida Hotels</h2>
        <ol class="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-slate-700">
          <li><strong>Browse Real Portraits:</strong> Pick a verified companion profile stationed closest to your hotel sector.</li>
          <li><strong>Confirm Over WhatsApp (${PHONE}):</strong> Share your property name (e.g., Radisson Blu Sector 18, Crowne Plaza, Park Ascent) and preferred slot.</li>
          <li><strong>Receive Live Transit ETA:</strong> Locally staged companions travel within 15–25 minutes directly with valid physical Govt ID for reception check-in.</li>
          <li><strong>Verify at Door &amp; Settle COD:</strong> Welcome your date inside your room first and pay the agreed fee in cash directly.</li>
        </ol>
        <h2 class="text-lg font-black text-slate-900 pt-2">Hotel Etiquette, Overtime Policy &amp; Regional NCR Transfers</h2>
        <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">All listed rates across Noida Sectors 18, 50, 62, 76, 128, and 137 include local cab transport with zero surprise fuel surcharges. Outer NCR dispatches to Greater Noida Pari Chowk, Knowledge Park, or Ghaziabad Vaishali/Indirapuram confirm exact flat cab allowance upfront prior to dispatch so suite settlement remains 100% predictable. Extensions beyond the initial booked slot depend solely on companion schedule availability and mutual agreement inside the suite. Standard 4-star and 5-star properties in Gautam Buddha Nagar allow registered guests to host verified adult visitors smoothly by presenting original photo identification at reception desks.</p>
      </section>
      <section class="max-w-7xl mx-auto my-6 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h2 class="text-lg font-black text-slate-900 mb-3">Compare Categories &amp; Active Profiles</h2>
        ${renderProfileCardsGrid(ads.slice(0, 6), ads)}
      </section>`;
  } else if (pathKey === 'noida-areas') {
    sectionsHtml = `
      <section class="max-w-7xl mx-auto my-6 bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm">
        <h2 class="text-lg sm:text-xl font-black text-slate-900 mb-2">Complete Directory of All 18 Verified Noida &amp; NCR Service Localities</h2>
        <p class="text-xs sm:text-sm text-slate-600 mb-5">Click any locality below for metro exit instructions, recommended 4-star &amp; 5-star outcall hotels, and sector-specific verified profiles:</p>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          ${localities.map((l) => `
            <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between">
              <div>
                <div class="flex items-center gap-3 mb-2">
                  <a href="/area/${l.slug}/" class="shrink-0">
                    <img src="${getSectorThumb(l.slug)}" alt="${l.name}" width="48" height="60" loading="lazy" decoding="async" class="w-12 h-15 rounded-xl object-cover object-top border border-amber-200" />
                  </a>
                  <div class="min-w-0">
                    <h3 class="font-black text-sm text-slate-900 mb-0.5 truncate"><a href="/area/${l.slug}/" class="hover:text-rose-700">${l.name} Escorts Guide →</a></h3>
                    <p class="text-[11px] text-slate-600 truncate">${l.metro} • ${l.driveTime}</p>
                  </div>
                </div>
                <p class="text-[11px] text-slate-500 mb-3">Hotels: ${l.hotels.map((h) => h.name).join(', ')}</p>
              </div>
              <div class="flex flex-wrap gap-1.5 text-[11px] pt-2 border-t border-slate-200">
                <a href="/call-girls/${l.slug}/" class="px-2 py-0.5 rounded bg-white border border-slate-200 text-rose-700 font-semibold">Call Girls</a>
                <a href="/vip-escorts/${l.slug}/" class="px-2 py-0.5 rounded bg-white border border-slate-200 text-amber-800 font-semibold">VIP</a>
                <a href="/russian-escorts/${l.slug}/" class="px-2 py-0.5 rounded bg-white border border-slate-200 text-indigo-700 font-semibold">Russian</a>
                <a href="/adult-meetings/${l.slug}/" class="px-2 py-0.5 rounded bg-white border border-slate-200 text-slate-700 font-semibold">Meetings</a>
                <a href="/transsexual/${l.slug}/" class="px-2 py-0.5 rounded bg-white border border-slate-200 text-purple-700 font-semibold">TS</a>
              </div>
            </div>
          `).join('')}
        </div>
      </section>`;
  } else if (pathKey === 'gallery') {
    sectionsHtml = `
      <section class="max-w-7xl mx-auto my-6 bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm space-y-4">
        <h2 class="text-xl font-black text-slate-900">100% Real-Photo Verified Companion Portfolio Across Noida &amp; NCR</h2>
        <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">Inspect verified authentic portraits across Sector 18, Sector 62 Electronic City, Sector 50, Expressway Sector 137, Pari Chowk, and Indirapuram hospitality hubs. Every portrait displayed in this gallery represents an active independent model, cabin crew hostess, or college companion ready for discreet doorstep hotel outcall visits with zero advance UPI token demands. Before booking, guests may request fresh current selfies via WhatsApp (${PHONE}) so arrival likeness always matches your expectation cleanly across all major luxury properties, serviced suites, private bungalows, corporate retreats, and residential apartments.</p>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
            <strong class="block text-emerald-900 mb-0.5">Live Natural Photo Screening</strong>
            <span class="text-slate-700">Original unedited captures verified prior to publication across all 18 NCR corridors.</span>
          </div>
          <div class="p-3 rounded-xl bg-amber-50 border border-amber-200">
            <strong class="block text-amber-900 mb-0.5">Face-to-Face COD Rule</strong>
            <span class="text-slate-700">Confirm identical physical appearance inside your suite before paying cash directly.</span>
          </div>
          <div class="p-3 rounded-xl bg-rose-50 border border-rose-200">
            <strong class="block text-rose-900 mb-0.5">20-Min Hotel Arrival</strong>
            <span class="text-slate-700">Direct room visits to Radisson Blu, Crowne Plaza, Sandal Suites, and Park Ascent.</span>
          </div>
        </div>
        <h2 class="text-lg font-black text-slate-900 pt-2">4-Stage Portrait Verification Protocol Before Listing Publication</h2>
        <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">Online classified portals frequently reuse celebrity or influencer pictures to trap travelers into advance transfers. ${BRAND} enforces strict four-step gallery moderation: first, every independent model submits natural unretouched indoor photos alongside live date timestamps; second, zone coordinators confirm real physical residency near Central Noida, Expressway, or Greater Noida corridors; third, guest feedback monitors arrival-likeness consistency after every hotel visit; fourth, mismatched listings are immediately delisted. Check <a href="/noida-escorts/" class="text-rose-700 font-semibold underline">current 2026 tariffs</a> or confirm real-time WhatsApp selfies on <strong>${PHONE}</strong> before booking.</p>
        ${renderProfileCardsGrid(ads.slice(0, 12), ads)}
      </section>`;
  } else if (pathKey === 'booking') {
    sectionsHtml = `
      <section class="max-w-7xl mx-auto my-6 bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-5">
        <h2 class="text-xl font-black text-slate-900">Fast 24/7 Outcall Reservation Desk — Sector 18, Sector 62 &amp; Expressway</h2>
        <p class="text-sm text-slate-700 leading-relaxed">Scheduling a verified evening or overnight companion takes under three minutes without web checkout forms, registration fees, or advance UPI tokens. Reach our active dispatch coordinators directly on WhatsApp or voice line <strong>${PHONE}</strong> and share your location, desired timing, and companion category preference.</p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <h3 class="font-bold text-slate-900 mb-1">Step 1: Share Location &amp; Tier</h3>
            <p class="text-slate-600">Specify your luxury hotel or gated society tower across Sector 18, Sector 62, Sector 137 Expressway, or Greater Noida along with your chosen companion profile.</p>
          </div>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <h3 class="font-bold text-slate-900 mb-1">Step 2: Front-Desk Ready Check-In</h3>
            <p class="text-slate-600">Confirmed models bring valid original Government ID so 4-star and 5-star hotel lobbies complete standard visitor entry cleanly within minutes.</p>
          </div>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <h3 class="font-bold text-slate-900 mb-1">Step 3: Pay Cash Only at Doorstep</h3>
            <p class="text-slate-600">Zero pre-visit deposits ever requested; inspect photo match comfortably inside your suite before settling agreed COD compensation directly.</p>
          </div>
        </div>
        <h2 class="text-lg font-black text-slate-900 pt-2">Average Dispatch ETAs Across Noida Transit Corridors</h2>
        <p class="text-sm text-slate-700 leading-relaxed">Central hubs near Sector 18 Metro Gate 2 arrive at Radisson Blu and Mosaic Hotel in 15–20 minutes. Electronic City Sector 62 and NH-24 corridors average 20 minutes, while Expressway Sector 137, Pari Chowk Crowne Plaza, and Jaypee Greens estates operate within 20–30 minutes round the clock. International guests staying on multi-day corporate itineraries can pre-schedule synchronized evening dinner or full-night hotel slots with valid reception check-in ID included.</p>
        <h2 class="text-lg font-black text-slate-900 pt-2">Rescheduling, Privacy &amp; Hotel Visitor Etiquette Rules</h2>
        <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">Plans shift frequently during corporate flights and late-evening meetings along DND Flyway and Yamuna Expressway. Notify your desk coordinator at least 15 minutes prior to departure to shift your time window cleanly without any cancellation fee. Because we never charge online advances, clients retain unconditional freedom to adjust schedules, upgrade to <a href="/vip-escorts/" class="text-rose-700 font-semibold underline">VIP executive models</a>, or confirm alternate <a href="/call-girls/" class="text-rose-700 font-semibold underline">independent call girls</a> stationed nearby.</p>
        <div class="flex flex-wrap gap-3 pt-2">
          <a href="tel:+91${PHONE_CLEAN}" class="px-5 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs">Call Helpline ${PHONE_CLEAN}</a>
          <a href="https://wa.me/91${PHONE_CLEAN}" class="px-5 py-2.5 rounded-xl bg-[#25D366] text-white font-bold text-xs">Message on WhatsApp →</a>
          <a href="/noida-escorts/" class="px-3.5 py-2 rounded-xl bg-amber-100 text-amber-900 font-bold text-xs inline-flex items-center gap-1.5">
            <img src="${getPageThumb('/noida-escorts/')}" alt="Rate card" width="20" height="20" loading="lazy" decoding="async" class="w-5 h-5 rounded-full object-cover object-top" />
            <span>View Full Rate Card</span>
          </a>
        </div>
      </section>`;
  } else if (pathKey === 'safety-guide') {
    sectionsHtml = `
      <section id="editorial-policy" class="max-w-7xl mx-auto my-6 bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-5">
        <h2 class="text-xl font-black text-slate-900">Noida Scam Defense &amp; Verified Hospitality Editorial Policy</h2>
        <p class="text-sm text-slate-700 leading-relaxed">Predatory scam rings clone classified ads using stolen Instagram portraits and demand urgent QR transfers under false stories like hotel visitor gate-pass fees, petrol advances, security tokens, or girl insurance cards. ${BRAND} enforces strict zero-advance consumer governance across every verified listing:</p>
        <ul class="list-disc pl-5 space-y-2 text-xs sm:text-sm text-slate-700">
          <li><strong>Zero Prepayment Policy:</strong> Never transfer even ₹500 online prior to physical arrival inside your hotel suite across Sector 18, Sector 62, or Greater Noida.</li>
          <li><strong>Fake Hotel Pass Myth:</strong> Reputable hospitality brands including Radisson Blu, Crowne Plaza, Park Ascent, and Jaypee Greens never charge visitor pass fees.</li>
          <li><strong>Right of Refusal Guarantee:</strong> Inspect portrait likeness at arrival with zero obligation if expectations are not met—zero cancellation penalties apply.</li>
          <li><strong>Immediate Thread Deletion:</strong> Dispatch messages clear promptly after booking completion leaving zero stored contact databases or billing paper trails.</li>
        </ul>
        <h2 class="text-lg font-black text-slate-900 pt-2">5 Common Online Scam Tactics in Delhi NCR &amp; How to Spot Them</h2>
        <ol class="list-decimal pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700">
          <li><strong>QR Gate-Pass or Security Deposit Requests:</strong> Legitimate local Noida coordinators settle cash in person inside your hotel room; anyone demanding a UPI barcode before entering your lobby is fraudulent.</li>
          <li><strong>Refusal to Confirm Exact Hotel Name &amp; Metro ETA:</strong> Genuine local teams quote real Sector 18, Sector 62, or Sector 137 driving times immediately.</li>
          <li><strong>Unrealistically Low Hourly Quotes with Token Traps:</strong> Scammers quote ₹1,000 flat offers solely to harvest initial ₹500–₹2,000 advance transfers.</li>
          <li><strong>Fake Receptionist Follow-Up Calls:</strong> Con artists sometimes place spoofed second calls pretending to be hotel managers requesting entry clearance payments.</li>
          <li><strong>Pressuring Urgent Transfers Within Five Minutes:</strong> Authentic hospitality respects unhurried discretion and clear terms verified directly upon arrival.</li>
        </ol>
        <h2 class="text-lg font-black text-slate-900 pt-2">How Our Editorial Team Screens Listings Before Publication</h2>
        <p class="text-sm text-slate-700 leading-relaxed">Our Noida Hospitality &amp; Nightlife review desk verifies natural current portraits, local metro station proximity, accurate hourly COD tiers, and active consent compliance prior to indexing any profile. Suspected impersonators or advance-demanding numbers are permanently blacklisted. Guests experiencing pushy payment demands before room arrival should hang up promptly and report the offender directly on WhatsApp (+91 8218125815) so city travelers stay protected from advance-fee fraud rings.</p>
      </section>`;
  } else if (pathKey === 'faq') {
    sectionsHtml = `
      <section class="max-w-7xl mx-auto my-6 bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-4">
        <h2 class="text-xl font-black text-slate-900">Complete Help Center: Booking, Privacy, Hotel IDs &amp; Cash Payment</h2>
        <p class="text-sm text-slate-700 leading-relaxed">Clear answers covering every practical question visiting executives, solo leisure guests, and Noida residents ask before scheduling a verified outcall visit across Gautam Buddha Nagar and Ghaziabad NCR. From understanding typical 20-minute metro-corridor dispatch windows to confirming exact original ID formalities at luxury 5-star hotels near Sector 18, Sector 62, Pari Chowk, and Noida Expressway, reviewing these operational standards guarantees calm, zero-surprise hospitality from arrival to completion.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-2">
          <div class="p-4 rounded-xl bg-amber-50/70 border border-amber-200">
            <h3 class="font-bold text-slate-900 mb-1">100% Cash on Delivery Rule</h3>
            <p class="text-slate-600">Every scheduled session verifies likeness in person first—zero upfront QR scans, wallet reloads, or booking tokens requested online.</p>
          </div>
          <div class="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200">
            <h3 class="font-bold text-slate-900 mb-1">5-Star Lobby ID Compliance</h3>
            <p class="text-slate-600">Standard Indian hospitality rules require registered guests and adult visitors to present physical Aadhaar, Passport, or Driving Licence calmly at concierge desks.</p>
          </div>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <h3 class="font-bold text-slate-900 mb-1">Right to Decline at Arrival</h3>
            <p class="text-slate-600">If live physical likeness ever differs from selected photos, guests may politely cancel at the doorstep with zero financial penalty.</p>
          </div>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <h3 class="font-bold text-slate-900 mb-1">Outcall Coverage &amp; Late-Night Slots</h3>
            <p class="text-slate-600">Active 24/7 dispatch reaches Central Noida, Expressway Sector 137, Pari Chowk, and Indirapuram typically within 15–30 minutes.</p>
          </div>
        </div>
        <h2 class="text-lg font-black text-slate-900 pt-2">Preparing Your Hotel Room for Smooth Visitor Entry</h2>
        <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">First-time travelers booking 4-star or 5-star properties in Sector 18, Sector 62, or Greater Noida should double-check that the room reservation covers double occupancy and keep their original ID handy at reception if accompanying a guest upward. Independent serviced suites along Sector 137 Expressway and boutique business hotels near Botanical Garden Metro typically complete routine visitor register sign-in within two minutes without fuss.</p>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <a href="/noida-escorts/" class="p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-amber-400 flex items-center gap-2.5 text-xs font-bold text-rose-700">
            <img src="${getPageThumb('/noida-escorts/')}" alt="2026 Tariff Guide" width="32" height="38" loading="lazy" decoding="async" class="w-8 h-9 rounded-lg object-cover object-top shrink-0" />
            <span>2026 Tariff Guide →</span>
          </a>
          <a href="/noida-areas/" class="p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-amber-400 flex items-center gap-2.5 text-xs font-bold text-rose-700">
            <img src="${getPageThumb('/noida-areas/')}" alt="18 Localities" width="32" height="38" loading="lazy" decoding="async" class="w-8 h-9 rounded-lg object-cover object-top shrink-0" />
            <span>18 Covered Noida Localities →</span>
          </a>
          <a href="/safety-guide/" class="p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-amber-400 flex items-center gap-2.5 text-xs font-bold text-rose-700">
            <img src="${getPageThumb('/safety-guide/')}" alt="Safety Guide" width="32" height="38" loading="lazy" decoding="async" class="w-8 h-9 rounded-lg object-cover object-top shrink-0" />
            <span>Anti-Scam Protocol →</span>
          </a>
        </div>
      </section>`;
  } else if (pathKey === 'about') {
    sectionsHtml = `
      <section class="max-w-7xl mx-auto my-6 bg-white border border-slate-200 rounded-2xl p-4 sm:p-8 shadow-sm space-y-4">
        <h2 class="text-lg sm:text-xl font-black text-slate-900">Editorial Standards, Photo Verification &amp; Local E-E-A-T Governance</h2>
        <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">${BRAND} operates out of Sector 18, Noida (Gautam Buddha Nagar, Uttar Pradesh 201301) as a trusted verified adult companion directory dedicated to real-photo screening, strict consenting 18+ compliance, and transparent Cash on Delivery coordination across all 18 NCR hubs including Greater Noida, Noida Extension, Vaishali, Kaushambi, and Indirapuram. Every profile listed receives identity checks and arrival punctuality verification before appearing online.</p>
        <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">Founded to solve the rampant fake-picture and advance-fee scam epidemic across NCR classifieds, our platform maintains zero tolerance for middleman token schemes. Every hospitality guide, metro exit checklist, and hotel access overview published on this domain is audited by our <strong>Noida Hospitality &amp; Nightlife Reviewer</strong> team to eliminate cloned boilerplate misinformation. Guests browse <a href="/call/girl/in/noida/" class="text-rose-700 font-semibold underline">verified Call Girl in Noida portfolios</a> knowing every rate, transit ETA, and hotel policy reflects active ground conditions.</p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs pt-1">
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <h3 class="font-bold text-slate-900 mb-1">Verified Editorial Office</h3>
            <p class="text-slate-600">Sector 18 Commercial Belt, Near DLF Mall of India, Noida, UP 201301 • Open 24 Hours Daily</p>
          </div>
          <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <h3 class="font-bold text-slate-900">Consumer Trust Charter</h3>
            <div class="flex flex-wrap gap-2">
              <a href="/safety-guide/#editorial-policy" class="inline-flex items-center gap-1.5 text-rose-700 font-bold hover:underline">
                <img src="${getPageThumb('/safety-guide/')}" alt="Safety Governance" width="18" height="18" loading="lazy" decoding="async" class="w-4 h-4 rounded-full object-cover object-top" />
                <span>Safety Governance</span>
              </a>
              <a href="/noida-escorts/" class="inline-flex items-center gap-1.5 text-rose-700 font-bold hover:underline">
                <img src="${getPageThumb('/noida-escorts/')}" alt="Tariff Matrix" width="18" height="18" loading="lazy" decoding="async" class="w-4 h-4 rounded-full object-cover object-top" />
                <span>2026 Tariff Matrix</span>
              </a>
            </div>
          </div>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 text-xs pt-2">
          ${localities.slice(0, 8).map((l) => `
            <a href="/call-girls/${l.slug}/" class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-amber-400 font-bold text-slate-800 flex items-center gap-2">
              <img src="${getSectorThumb(l.slug)}" alt="${l.name}" width="28" height="32" loading="lazy" decoding="async" class="w-7 h-8 rounded-lg object-cover object-top shrink-0" />
              <span class="truncate">${l.name} →</span>
            </a>
          `).join('')}
        </div>
      </section>`;
  } else if (pathKey === 'contact') {
    sectionsHtml = `
      <section class="max-w-7xl mx-auto my-6 bg-white border border-slate-200 rounded-2xl p-4 sm:p-8 shadow-sm space-y-4">
        <h2 class="text-lg sm:text-xl font-black text-slate-900">24/7 Dispatch Desk, Sector 18 Headquarters &amp; Direct Support</h2>
        <p class="text-xs sm:text-sm text-slate-700 leading-relaxed">Need immediate outcall confirmation, hotel arrival ETA checks, or confidential assistance reporting an advance-payment scammer impersonating our brand? Reach local dispatch coordinators directly 24 hours a day on voice line <strong>${PHONE}</strong>, WhatsApp (<a href="https://wa.me/91${PHONE_CLEAN}" class="text-rose-700 font-bold underline">+91 ${PHONE_CLEAN}</a>), or email <strong>contact@wenoidaescorts.com</strong>. Typical WhatsApp response times average under three minutes across Sector 18, Sector 62 Electronic City, Noida Expressway Sector 137, Pari Chowk Greater Noida, and Indirapuram Ghaziabad.</p>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div class="p-4 rounded-xl bg-emerald-50 border border-emerald-200">
            <h3 class="font-bold text-emerald-900 mb-1">24/7 WhatsApp Dispatch</h3>
            <p class="text-slate-700">Direct real-photo verification &amp; hotel arrival coordination on <strong>+91 ${PHONE_CLEAN}</strong> with zero advance deposit requests.</p>
          </div>
          <div class="p-4 rounded-xl bg-amber-50 border border-amber-200">
            <h3 class="font-bold text-amber-900 mb-1">Central Noida Support Office</h3>
            <p class="text-slate-700">Sector 18 Commercial Belt, Gautam Buddha Nagar, Noida, UP 201301 • Active Daily 00:00–23:59 IST.</p>
          </div>
          <div class="p-4 rounded-xl bg-rose-50 border border-rose-200">
            <h3 class="font-bold text-rose-900 mb-1">Abuse &amp; Impersonator Reporting</h3>
            <p class="text-slate-700">Email <strong>contact@wenoidaescorts.com</strong> immediately if any third-party number demands QR advance tokens or hotel gate passes.</p>
          </div>
        </div>
        <h2 class="text-lg font-black text-slate-900 pt-2">Fast Zone Dispatch Corridors Covered by Our Local Desk</h2>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 text-xs pt-1">
          ${localities.slice(0, 8).map((l) => `
            <a href="/call-girls/${l.slug}/" class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-amber-400 font-bold text-slate-800 flex items-center gap-2">
              <img src="${getSectorThumb(l.slug)}" alt="${l.name}" width="28" height="32" loading="lazy" decoding="async" class="w-7 h-8 rounded-lg object-cover object-top shrink-0" />
              <span class="truncate">${l.name} →</span>
            </a>
          `).join('')}
        </div>
      </section>`;
  } else {
    // Legal pages (/privacy/, /terms/, /refund/) - marked noindex, follow cleanly
    sectionsHtml = `
      <section class="max-w-7xl mx-auto my-6 bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm space-y-4">
        <h2 class="text-xl font-black text-slate-900">${route.h1} — Compliance Summary</h2>
        <p class="text-sm text-slate-700 leading-relaxed">${route.desc} All platform users confirm 18+ adult eligibility. ${BRAND} serves solely as an adult companion advertising directory; strict voluntary consent, local hospitality ID rules, and doorstep right of refusal apply uniformly across Sector 18 Noida (201301) and NCR.</p>
      </section>`;
  }

  return `
    <div id="root">
      <main class="min-h-screen bg-[#f8fafc] text-[#0f172a] p-3 sm:p-4 md:p-8" style="font-family: 'Montserrat', system-ui, sans-serif;">
        <header class="max-w-7xl mx-auto mb-5 border-b border-slate-200 pb-4">
          <nav class="text-xs text-amber-700 mb-2.5 font-semibold">
            <a href="/" class="hover:underline">Home</a> &gt;
            <span class="text-slate-900 font-bold">${route.h1}</span>
          </nav>
          <h1 class="text-2xl md:text-4xl font-black text-slate-900 mb-2 tracking-tight">${route.h1}</h1>
          <p class="text-xs sm:text-base md:text-lg text-slate-600 font-medium">${route.h2}</p>
          <div class="text-xs text-slate-500 mt-2">Last Updated: <strong>${currentDateDisplay}</strong> | Helpline: <strong>${PHONE}</strong></div>
        </header>
        ${topStripHtml}
        ${sectionsHtml}
        <section class="max-w-7xl mx-auto my-8 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
          <h2 class="text-xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
          <div class="space-y-3">
            ${routeFaqs.map((faq) => `
            <div class="bg-slate-50 border border-slate-200 p-4 rounded-xl">
              <h3 class="font-bold text-slate-900 text-sm mb-1">${faq.q || faq.question}</h3>
              <p class="text-xs text-slate-600 leading-relaxed">${faq.a || faq.answer}</p>
            </div>`).join('')}
          </div>
        </section>
      </main>
    </div>`;
}

function buildStaticFooterHtml() {
  const footerLinks = [
    { href: '/', label: 'Escorts Service Noida' },
    { href: '/call-girls/', label: 'Call Girls Directory' },
    { href: '/vip-escorts/', label: 'VIP Escorts' },
    { href: '/russian-escorts/', label: 'Russian Escorts' },
    { href: '/adult-meetings/', label: 'Adult Meetings' },
    { href: '/transsexual/', label: 'Transsexual' },
    { href: '/escorts-in-noida/', label: 'Escorts in Noida' },
    { href: '/call/girl/in/noida/', label: 'Call Girl in Noida' },
    { href: '/noida-escorts/', label: 'Rate List' },
    { href: '/noida-areas/', label: '18 Noida Areas' },
    { href: '/blog/', label: 'Editorial Blog' },
    { href: '/booking/', label: 'Booking' },
    { href: '/safety-guide/', label: 'Safety Guide' },
    { href: '/faq/', label: 'FAQ' },
    { href: '/gallery/', label: 'Gallery' },
    { href: '/about/', label: 'About' },
    { href: '/contact/', label: 'Contact' },
    { href: '/privacy/', label: 'Privacy', rel: 'nofollow' },
    { href: '/terms/', label: 'Terms', rel: 'nofollow' },
    { href: '/refund/', label: 'Refund', rel: 'nofollow' }
  ];
  return `
    <footer class="max-w-7xl mx-auto mt-10 pt-6 pb-8 border-t border-slate-200 text-xs text-slate-600">
      <div class="flex flex-wrap gap-2 font-semibold text-slate-700 mb-3">
        ${footerLinks.map((lnk) => `
          <a href="${lnk.href}"${lnk.rel ? ` rel="${lnk.rel}"` : ''} class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-slate-200 hover:border-rose-300 hover:text-rose-700">
            <img src="${getPageThumb(lnk.href)}" alt="${lnk.label} — Escorts Hub Noida" width="16" height="16" loading="lazy" decoding="async" class="w-4 h-4 rounded-full object-cover object-top shrink-0" />
            <span>${lnk.label}</span>
          </a>
        `).join('')}
      </div>
      <p class="text-[11px] text-slate-500">${BRAND} • Sector 18, Noida, Uttar Pradesh 201301 • Direct 24/7 Helpline: ${PHONE}</p>
    </footer>`;
}

module.exports = {
  getDeterministicReviewSet,
  buildCategoryLocalityPackage,
  buildMasterHubHtml,
  buildCategoryHubHtml,
  buildRichInfoOrGuideHtml,
  buildStaticFooterHtml,
  getSectorThumb,
  getCatThumb,
  getPageThumb,
  getBlogThumb
};
