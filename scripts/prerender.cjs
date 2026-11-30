const fs = require('fs');
const path = require('path');
const {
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
} = require('./prerenderTemplates.cjs');

let CLASSIFIED_ADS = [];
try {
  CLASSIFIED_ADS = require('./portalData.cjs').CLASSIFIED_ADS || [];
} catch (e) {
  console.warn('Could not load portalData.cjs:', e.message);
}

const distDir = path.join(__dirname, '..', 'dist');
const indexPath = path.join(distDir, 'index.html');
const DOMAIN = 'https://wenoidaescorts.com';
const BRAND = 'Escorts Hub Noida';
const PHONE = '+91 8218125815';
const PHONE_CLEAN = '8218125815';
const WHATSAPP = '+91 8218125815';
const WHATSAPP_CLEAN = '8218125815';

if (!fs.existsSync(indexPath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(indexPath, 'utf8');

// ── Categories Silo ───────────────────────────────────────────
const CATEGORIES = [
  { 
    slug: 'call-girls', 
    name: 'Call Girls', 
    keyword: 'call girls directory, sector call girls and verified VIP companions', 
    h1: 'Call Girls Directory in Noida — All 18 Sectors',
    title: 'Call Girls Directory Noida | 18 Sectors Real Photo COD',
    desc: 'Browse the verified Call Girls Directory across 18 Noida & NCR sectors. 100% real photos, 20-min 5-star hotel outcall & zero advance COD.'
  },
  { 
    slug: 'vip-escorts', 
    name: 'VIP Escorts', 
    keyword: 'VIP escort models, verified luxury companions and elite independent call girls', 
    h1: 'VIP Escorts in Noida',
    title: 'VIP Escorts in Noida | Elite Models & Companions',
    desc: 'Verified VIP escorts and luxury models in Noida. Doorstep 24/7 hotel outcall, 100% real photo verification, direct outcall. Call 8218125815 now.'
  },
  { 
    slug: 'russian-escorts', 
    name: 'Russian Escorts', 
    keyword: 'Russian escorts, VIP foreign models and elite international companions', 
    h1: 'Russian Escorts in Noida',
    title: 'Russian Escorts in Noida | VIP Foreign Models & Companions',
    desc: 'Verified Russian escorts and foreign VIP models in Noida. Doorstep 24/7 hotel outcall, 100% real photos, 20-min arrival. Call 8218125815 now.'
  },
  { 
    slug: 'transsexual', 
    name: 'Transsexual', 
    keyword: 'transsexual companions, TS models and independent shemale escorts', 
    h1: 'Transsexual Escorts in Noida',
    title: 'Transsexual Escorts in Noida | Verified TS Models',
    desc: 'Verified transsexual escorts and TS models in Noida. Doorstep 24/7 hotel outcall, 100% real photo verification, direct outcall. Call 8218125815 now.'
  },
  { 
    slug: 'adult-meetings', 
    name: 'Adult Meetings', 
    keyword: 'casual adult meetings, discreet dating and VIP private encounters', 
    h1: 'Adult Meetings in Noida',
    title: 'Adult Meetings in Noida | Discreet 24/7 Encounters',
    desc: 'Discreet adult meetings and casual dating in Noida. Verified independent companions, complete privacy, fast 20-min hotel outcall. Call 8218125815.'
  },
];

// ── Noida Detail Bank (18 Prime Localities) ───────────────────
const LOCALITIES = [
  {
    slug: 'sector-18',
    name: 'Sector 18 Noida',
    metro: 'Sector 18 Metro Station Gate 2 (Blue Line)',
    landmarks: ['DLF Mall of India', 'Atta Market', 'Gardens Galleria'],
    hotels: [
      { name: 'Radisson Blu Hotel Noida', stars: '5-Star Luxury' },
      { name: 'Mosaic Hotel Noida', stars: '4-Star Boutique' }
    ],
    driveTime: '0 min (Central Epicenter)',
    clientProfile: 'High-net-worth corporate executives, luxury shoppers, and upscale hotel guests seeking refined companionship.',
    adjacent: [
      { slug: 'sector-18-film-city', name: 'Sector 16 & Film City' },
      { slug: 'botanical-garden', name: 'Botanical Garden' },
      { slug: 'sector-50', name: 'Sector 50 Noida' }
    ],
    specialty: 'commercial nightlife, fine dining at Gardens Galleria, and rapid 15-minute 5-star hotel outcall visits'
  },
  {
    slug: 'sector-62',
    name: 'Sector 62 Noida',
    metro: 'Noida Electronic City Metro Station Gate 1 (Blue Line)',
    landmarks: ['Fortis Hospital Sector 62', 'Stellar IT Park', 'Symbiosis Law School'],
    hotels: [
      { name: 'Park Ascent Hotel', stars: '4-Star Executive' },
      { name: 'Ginger Hotel Sector 62', stars: '3-Star Deluxe' }
    ],
    driveTime: '12 min drive from Sector 18',
    clientProfile: 'IT directors, software architects, corporate trainers, and multinational delegates visiting tech campuses.',
    adjacent: [
      { slug: 'indirapuram', name: 'Indirapuram Ghaziabad' },
      { slug: 'sector-50', name: 'Sector 50 Noida' },
      { slug: 'sector-76-78', name: 'Sector 76 & 78 Noida' }
    ],
    specialty: 'software campus business executives, institutional summits, and quiet discreet hotel room visits'
  },
  {
    slug: 'sector-50',
    name: 'Sector 50 Noida',
    metro: 'Sector 50 Metro Station Gate 2 (Aqua Line)',
    landmarks: ['Central Market Sector 50', 'Wave City Center', 'Ramagya Sports Complex'],
    hotels: [
      { name: 'Fortune Inn Grazia Sector 27', stars: '4-Star Business' },
      { name: 'The Fern Residency Noida', stars: '4-Star Deluxe' }
    ],
    driveTime: '8 min drive from Sector 18',
    clientProfile: 'Upscale residential apartment residents, local entrepreneurs, and visiting trade delegates.',
    adjacent: [
      { slug: 'sector-18', name: 'Sector 18 Noida' },
      { slug: 'sector-76-78', name: 'Sector 76 & 78 Noida' },
      { slug: 'sector-62', name: 'Sector 62 Noida' }
    ],
    specialty: 'peaceful residential avenues, elite clubhouses, and doorstep executive companion visits'
  },
  {
    slug: 'sector-137',
    name: 'Sector 137 Noida',
    metro: 'Sector 137 Metro Station Gate 1 (Aqua Line)',
    landmarks: ['Felix Hospital', 'Paras Tierea Boulevard', 'Noida Expressway Green Belt'],
    hotels: [
      { name: 'Sandal Suites by Lemon Tree', stars: '4-Star Serviced Suites' },
      { name: 'Regenta Central Noida', stars: '4-Star Business' }
    ],
    driveTime: '14 min drive from Sector 18',
    clientProfile: 'Expressway IT professionals, pharmaceutical executives, and corporate apartment residents.',
    adjacent: [
      { slug: 'sector-128', name: 'Sector 128 Noida' },
      { slug: 'sector-142', name: 'Sector 142 Noida' },
      { slug: 'sector-76-78', name: 'Sector 76 & 78 Noida' }
    ],
    specialty: 'modern expressway condominiums, corporate serviced residences, and fast outcalls along the corridor'
  },
  {
    slug: 'sector-18-film-city',
    name: 'Sector 16 & Film City',
    metro: 'Sector 16 Metro Station Gate 2 (Blue Line)',
    landmarks: ['Film City Media Studios', 'World Trade Tower (WTT)', 'DND Flyway Toll Plaza'],
    hotels: [
      { name: 'Savoy Suites Noida', stars: '4-Star Luxury Serviced' },
      { name: 'Marigold Sarovar Portico', stars: '4-Star Deluxe' }
    ],
    driveTime: '4 min drive from Sector 18',
    clientProfile: 'Broadcast journalists, entertainment producers, media executives, and corporate leaders.',
    adjacent: [
      { slug: 'sector-18', name: 'Sector 18 Noida' },
      { slug: 'mayur-vihar', name: 'Mayur Vihar' },
      { slug: 'botanical-garden', name: 'Botanical Garden' }
    ],
    specialty: 'national news studios, television production crews, executive dining dates, and VIP meetings'
  },
  {
    slug: 'sector-76-78',
    name: 'Sector 76 & 78 Noida',
    metro: 'Sector 76 Metro Station Gate 2 (Aqua Line)',
    landmarks: ['Silicon City High-Rise', 'Mahagun Moderne Plaza', 'Amrapali Silicon Market'],
    hotels: [
      { name: 'Radisson Noida Sector 55', stars: '4-Star Business' },
      { name: 'PK Boutique Hotel Sector 72', stars: '3-Star Deluxe' }
    ],
    driveTime: '10 min drive from Sector 18',
    clientProfile: 'Tech startup leaders, corporate consultants, and young professionals in luxury towers.',
    adjacent: [
      { slug: 'sector-50', name: 'Sector 50 Noida' },
      { slug: 'sector-137', name: 'Sector 137 Noida' },
      { slug: 'sector-62', name: 'Sector 62 Noida' }
    ],
    specialty: 'rapidly expanding residential townships, vibrant neighborhood cafes, and discreet private visits'
  },
  {
    slug: 'sector-128',
    name: 'Sector 128 Noida',
    metro: 'Okhla Bird Sanctuary / Kalindi Kunj Metro Gate 1 (Magenta Line)',
    landmarks: ['Jaypee Wish Town', 'Jaypee Multi-Specialty Hospital', 'Sultanpur Expressway Belt'],
    hotels: [
      { name: 'Jaypee Greens Golf & Spa Resort', stars: '5-Star Golf Retreat' },
      { name: 'Treebo Trend Sector 128', stars: '3-Star Deluxe' }
    ],
    driveTime: '12 min drive from Sector 18',
    clientProfile: 'Golf club members, medical tourism families, luxury villa owners, and executive delegates.',
    adjacent: [
      { slug: 'sector-137', name: 'Sector 137 Noida' },
      { slug: 'sector-142', name: 'Sector 142 Noida' },
      { slug: 'botanical-garden', name: 'Botanical Garden' }
    ],
    specialty: 'gated golf course villas, ultra-luxury suites, serene landscaped environs, and utmost privacy'
  },
  {
    slug: 'sector-142',
    name: 'Sector 142 Noida',
    metro: 'Sector 142 Metro Station Gate 1 (Aqua Line)',
    landmarks: ['Advant Navis Business Park', 'KPMG Global Campus', 'Oxygen IT SEZ Park'],
    hotels: [
      { name: 'Sandal Suites Serviced Residences', stars: '4-Star Luxury' },
      { name: 'Golden Tulip Expressway', stars: '4-Star Executive' }
    ],
    driveTime: '16 min drive from Sector 18',
    clientProfile: 'Multinational software developers, global audit directors, and corporate project teams.',
    adjacent: [
      { slug: 'sector-137', name: 'Sector 137 Noida' },
      { slug: 'sector-128', name: 'Sector 128 Noida' },
      { slug: 'pari-chowk', name: 'Pari Chowk Greater Noida' }
    ],
    specialty: 'multinational IT office parks, high-end pubs at Advant Navis, and evening hotel rendezvous'
  },
  {
    slug: 'pari-chowk',
    name: 'Pari Chowk Greater Noida',
    metro: 'Pari Chowk Metro Station Gate 2 (Aqua Line)',
    landmarks: ['Alpha 1 Commercial Complex', 'Ansal Plaza Mall', 'The Grand Venice Mall'],
    hotels: [
      { name: 'Crowne Plaza Greater Noida', stars: '5-Star Luxury' },
      { name: 'Radisson Blu Hotel Greater Noida', stars: '5-Star International' }
    ],
    driveTime: '22 min drive from Sector 18',
    clientProfile: 'Industrialists, foreign automotive delegates, trade show exhibitors, and university dignitaries.',
    adjacent: [
      { slug: 'knowledge-park', name: 'Knowledge Park Greater Noida' },
      { slug: 'noida-extension', name: 'Noida Extension' },
      { slug: 'sector-142', name: 'Sector 142 Noida' }
    ],
    specialty: 'grand gateway to Greater Noida, upscale resort hotels, and international trade fair visitors'
  },
  {
    slug: 'noida-extension',
    name: 'Noida Extension (Gr Noida West)',
    metro: 'Sector 52 Metro Station Gate 3 (connecting Blue Line to Gaur City)',
    landmarks: ['Gaur City Mall', 'Char Murti Chowk', 'Kisan Chowk Commercial Belt'],
    hotels: [
      { name: 'The Gaurs Sarovar Portico', stars: '4-Star Business' },
      { name: 'Hotel Hyphen Gaur City', stars: '3-Star Deluxe' }
    ],
    driveTime: '15 min drive from Sector 18',
    clientProfile: 'Young tech entrepreneurs, residential township residents, and weekend leisure travelers.',
    adjacent: [
      { slug: 'crossings-republik', name: 'Crossings Republik' },
      { slug: 'pari-chowk', name: 'Pari Chowk' },
      { slug: 'sector-62', name: 'Sector 62 Noida' }
    ],
    specialty: 'sprawling residential skyscrapers, bustling retail avenues, and convenient evening outcalls'
  },
  {
    slug: 'knowledge-park',
    name: 'Knowledge Park Greater Noida',
    metro: 'Knowledge Park II Metro Station Gate 1 (Aqua Line)',
    landmarks: ['India Expo Mart & Centre', 'Galgotias University Boulevard', 'Sharda University Campus'],
    hotels: [
      { name: 'Crowne Plaza Surajpur', stars: '5-Star Convention' },
      { name: 'Savoy Suites Greater Noida', stars: '4-Star Serviced' }
    ],
    driveTime: '25 min drive from Sector 18',
    clientProfile: 'International expo keynote speakers, trade delegates, academic researchers, and exhibitors.',
    adjacent: [
      { slug: 'pari-chowk', name: 'Pari Chowk Greater Noida' },
      { slug: 'sector-142', name: 'Sector 142 Noida' },
      { slug: 'sector-128', name: 'Sector 128 Noida' }
    ],
    specialty: 'global trade fairs at India Expo Mart, sprawling academic estates, and serene resort retreats'
  },
  {
    slug: 'indirapuram',
    name: 'Indirapuram Ghaziabad',
    metro: 'Vaishali Metro Station Gate 1 (Blue Line / 5 min cab)',
    landmarks: ['Shipra Mall', 'Habitat Centre Indirapuram', 'Swarna Jayanti Park'],
    hotels: [
      { name: 'Country Inn & Suites Sahibabad', stars: '5-Star Deluxe' },
      { name: 'Hotel Maiden Residency', stars: '3-Star Boutique' }
    ],
    driveTime: '12 min drive from Sector 18',
    clientProfile: 'NCR business traders, retail entrepreneurs, and upscale Ghaziabad condominium owners.',
    adjacent: [
      { slug: 'vaishali', name: 'Vaishali Ghaziabad' },
      { slug: 'vasundhara', name: 'Vasundhara Ghaziabad' },
      { slug: 'sector-62', name: 'Sector 62 Noida' }
    ],
    specialty: 'bustling commercial plazas, Trans-Hindon residential luxury, and prompt cross-border outcall visits'
  },
  {
    slug: 'vaishali',
    name: 'Vaishali Ghaziabad',
    metro: 'Vaishali Metro Station Gate 2 (Blue Line Terminus)',
    landmarks: ['Max Super Speciality Hospital Vaishali', 'Shopprix Mall', 'Mahagun Metro Mall'],
    hotels: [
      { name: 'Radisson Blu Kaushambi', stars: '5-Star Business' },
      { name: 'Fortune Inn Grazia', stars: '4-Star Corporate' }
    ],
    driveTime: '14 min drive from Sector 18',
    clientProfile: 'Visiting medical consultants, retail executives, and Delhi-Noida transit business travelers.',
    adjacent: [
      { slug: 'indirapuram', name: 'Indirapuram' },
      { slug: 'kaushambi', name: 'Kaushambi' },
      { slug: 'vasundhara', name: 'Vasundhara' }
    ],
    specialty: 'direct Delhi Blue Line connectivity, major medical healthcare hubs, and boutique hotel outcalls'
  },
  {
    slug: 'vasundhara',
    name: 'Vasundhara Ghaziabad',
    metro: 'Mohan Nagar Metro Station Gate 2 (Red Line) & Vaishali link',
    landmarks: ['Mewar Institute of Management', 'Sector 10 Vasundhara Market', 'Olive County'],
    hotels: [
      { name: 'Golden Tulip Vasundhara', stars: '4-Star Deluxe' },
      { name: 'Clark Greens Hotel', stars: '3-Star Business' }
    ],
    driveTime: '16 min drive from Sector 18',
    clientProfile: 'Corporate training directors, small business owners, and residential township executives.',
    adjacent: [
      { slug: 'indirapuram', name: 'Indirapuram' },
      { slug: 'vaishali', name: 'Vaishali' },
      { slug: 'sector-62', name: 'Sector 62 Noida' }
    ],
    specialty: 'quiet residential sectors, institutional campuses, and convenient doorstep companion visits'
  },
  {
    slug: 'crossings-republik',
    name: 'Crossings Republik',
    metro: 'Noida Electronic City Gate 2 (via NH-24 / 10 min)',
    landmarks: ['NH-24 Expressway Corridor', 'ABES Engineering Campus', 'Panchsheel Wellington Plaza'],
    hotels: [
      { name: 'Mahagun Sarovar Portico', stars: '4-Star Deluxe' },
      { name: 'Hotel Royal Palace NH-24', stars: '3-Star Executive' }
    ],
    driveTime: '18 min drive from Sector 18',
    clientProfile: 'Interstate highway travelers, logistics directors, and sub-city condominium residents.',
    adjacent: [
      { slug: 'noida-extension', name: 'Noida Extension' },
      { slug: 'indirapuram', name: 'Indirapuram' },
      { slug: 'sector-62', name: 'Sector 62 Noida' }
    ],
    specialty: 'modern sub-city towers along Delhi-Meerut Expressway NH-24 with straightforward highway access'
  },
  {
    slug: 'kaushambi',
    name: 'Kaushambi',
    metro: 'Kaushambi Metro Station Gate 1 (Blue Line)',
    landmarks: ['Anand Vihar ISBT Border', 'Wave Cinemas Kaushambi', 'Pacific Mall Trans-Hindon'],
    hotels: [
      { name: 'Radisson Blu Kaushambi Delhi NCR', stars: '5-Star Luxury' },
      { name: 'Hotel The Raso Kaushambi', stars: '3-Star Deluxe' }
    ],
    driveTime: '15 min drive from Sector 18',
    clientProfile: 'Delhi-Noida transit passengers, interstate business traders, and luxury shoppers.',
    adjacent: [
      { slug: 'vaishali', name: 'Vaishali' },
      { slug: 'mayur-vihar', name: 'Mayur Vihar' },
      { slug: 'sector-18-film-city', name: 'Sector 16 & Film City' }
    ],
    specialty: 'border crossing between East Delhi and Ghaziabad, Anand Vihar transit, and 5-star Radisson outcalls'
  },
  {
    slug: 'mayur-vihar',
    name: 'Mayur Vihar',
    metro: 'Mayur Vihar Phase 1 Metro Station Gate 1 (Pink & Blue Line interchange)',
    landmarks: ['DND Flyway Toll Border', 'Chilla Regulator Green', 'Star City Mall'],
    hotels: [
      { name: 'Crowne Plaza New Delhi Mayur Vihar', stars: '5-Star International' },
      { name: 'Holiday Inn Mayur Vihar', stars: '4-Star Corporate' }
    ],
    driveTime: '8 min drive from Sector 18',
    clientProfile: 'Delhi corporate leaders visiting Noida offices, embassy officials, and affluent travelers.',
    adjacent: [
      { slug: 'sector-18-film-city', name: 'Sector 16 & Film City' },
      { slug: 'sector-18', name: 'Sector 18 Noida' },
      { slug: 'kaushambi', name: 'Kaushambi' }
    ],
    specialty: 'prime DND corridor linking New Delhi to Noida with swift 5-star hotel companion dispatch'
  },
  {
    slug: 'botanical-garden',
    name: 'Botanical Garden (Sector 37)',
    metro: 'Botanical Garden Metro Station Gate 2 (Blue & Magenta Mega Interchange)',
    landmarks: ['Amity University Campus (Sector 125)', 'Noida Golf Course', 'Sector 37 Commercial Complex'],
    hotels: [
      { name: 'Radisson Blu Hotel Noida', stars: '5-Star Premier' },
      { name: 'Sandal Suites Executive', stars: '4-Star Serviced' }
    ],
    driveTime: '5 min drive from Sector 18',
    clientProfile: 'Metro commuters, Golf course members, university visiting lecturers, and executive guests.',
    adjacent: [
      { slug: 'sector-18', name: 'Sector 18 Noida' },
      { slug: 'sector-18-film-city', name: 'Sector 16 & Film City' },
      { slug: 'sector-128', name: 'Sector 128 Noida' }
    ],
    specialty: 'major metro transit hub, Amity University institutional belt, and quick access to Central Noida'
  }
];

const HOME_FEATURED_GIRLS = [
  {
    name: 'Riya',
    age: 23,
    locality: 'Sector 18 Noida',
    href: '/call-girls/sector-18/riya-verified-vip-model-sector-18/',
    image: '/images/riya-vip-escorts-sector-18-noida.webp',
    alt: 'Riya (23) Editorial Model in Sector 18 Noida',
    perHour: '₹3,000'
  },
  {
    name: 'Ananya',
    age: 26,
    locality: 'Sector 18 Noida',
    href: '/call-girls/sector-18/ananya-verified-vip-model-sector-18/',
    image: '/images/ananya-vip-escorts-sector-18-noida.webp',
    alt: 'Ananya (26) Air Hostess VIP in Sector 18 Noida',
    perHour: '₹3,500'
  },
  {
    name: 'Pooja',
    age: 22,
    locality: 'Sector 18 Noida',
    href: '/call-girls/sector-18/pooja-verified-vip-model-sector-18/',
    image: '/images/pooja-vip-escorts-sector-18-noida.webp',
    alt: 'Pooja (22) Nightlife VIP in Sector 18 Noida',
    perHour: '₹4,000'
  },
  {
    name: 'Kavya',
    age: 25,
    locality: 'Sector 18 Noida',
    href: '/call-girls/sector-18/kavya-verified-vip-model-sector-18/',
    image: '/images/kavya-vip-escorts-sector-18-noida.webp',
    alt: 'Kavya (25) Air Hostess VIP in Sector 18 Noida',
    perHour: '₹2,500'
  },
  {
    name: 'Simran',
    age: 21,
    locality: 'Sector 18 Noida',
    href: '/call-girls/sector-18/simran-verified-vip-model-sector-18/',
    image: '/images/simran-vip-escorts-sector-18-noida.webp',
    alt: 'Simran (21) Nightlife VIP in Sector 18 Noida',
    perHour: '₹3,000'
  },
  {
    name: 'Tanya',
    age: 24,
    locality: 'Sector 18 Noida',
    href: '/call-girls/sector-18/tanya-verified-vip-model-sector-18/',
    image: '/images/tanya-vip-escorts-sector-18-noida.webp',
    alt: 'Tanya (24) Runway VIP in Sector 18 Noida',
    perHour: '₹3,500'
  }
];

function buildFeaturedHomeGirlsStripHtml({ placement = 'bottom' } = {}) {
  const isTop = placement === 'top';
  return `
          <section data-featured-companions-strip="true" class="max-w-7xl mx-auto ${isTop ? 'pt-3 pb-4 my-4' : 'px-3 sm:px-6 my-6 sm:my-8'}"${isTop ? '' : ' style="content-visibility:auto;contain-intrinsic-size:0 420px;"'}>
            <div class="bg-white border border-slate-200 rounded-2xl p-3 sm:p-5 shadow-sm">
              <div class="flex flex-wrap items-center justify-between gap-2 sm:gap-3 mb-3 sm:mb-4">
                <div>
                  <span class="inline-block text-[10px] font-black uppercase tracking-wider text-rose-700 bg-rose-50 border border-rose-200 px-2.5 py-0.5 rounded-full mb-1">Verified Real Photos • ₹0 Advance</span>
                  <h2 class="text-base sm:text-xl font-black text-slate-900 tracking-tight">Featured Noida Call Girl Profiles (Live Today)</h2>
                </div>
                <div class="flex items-center gap-2">
                  <a href="/gallery/" class="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs inline-flex items-center gap-1.5">
                    <img src="/images/pooja-vip-escorts-sector-18-noida.webp" alt="Gallery" width="18" height="18" loading="${isTop ? 'eager' : 'lazy'}" decoding="async" class="w-4 h-4 rounded-full object-cover object-top" />
                    <span>All Photos</span>
                  </a>
                  <a href="tel:+91${PHONE}" class="px-3 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white font-bold text-xs transition-colors">Call ${PHONE}</a>
                </div>
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
                ${HOME_FEATURED_GIRLS.map((girl, idx) => `
                <a href="${girl.href}" title="${girl.name} (${girl.age} Yrs) - ${girl.locality}" class="group bg-slate-50 border border-slate-200 hover:border-amber-400 rounded-xl overflow-hidden flex flex-col">
                  <div class="relative aspect-[3/4] bg-slate-200 overflow-hidden">
                    <img src="${girl.image}" alt="${girl.alt}" width="300" height="400" loading="${isTop && idx < 2 ? 'eager' : 'lazy'}" decoding="async" fetchpriority="${isTop && idx < 2 ? 'high' : 'low'}" class="w-full h-full object-cover object-top" />
                    <span class="absolute top-1.5 left-1.5 bg-emerald-600 text-white text-[9px] font-black uppercase px-1.5 py-0.5 rounded">Verified</span>
                    <span class="absolute bottom-1.5 right-1.5 bg-slate-900/90 text-amber-300 text-[10px] font-black px-1.5 py-0.5 rounded">${girl.perHour}/hr</span>
                  </div>
                  <div class="p-2 sm:p-2.5 flex-1 flex flex-col justify-between">
                    <p class="text-xs font-extrabold text-slate-900 truncate">${girl.name} (${girl.age} Yrs)</p>
                    <p class="text-[11px] font-medium text-slate-500 truncate mt-0.5">${girl.locality}</p>
                  </div>
                </a>`).join('')}
              </div>
            </div>
          </section>`;
}

// Helper to construct unique, rich 850-1,100 word content for locality pages
function buildLocalityHtml(cat, loc) {
  const isCallGirl = cat.slug === 'call-girls';
  const primaryKw = isCallGirl 
    ? (loc.slug === 'sector-62' ? `call girls in ${loc.name.toLowerCase()}` : `escorts in ${loc.name.toLowerCase()}`)
    : `${cat.name.toLowerCase()} in ${loc.name.toLowerCase()}`;
  
  const h1Text = isCallGirl
    ? (loc.slug === 'sector-62' ? `Call Girls in ${loc.name}` : `Escorts in ${loc.name}`)
    : `${cat.name} in ${loc.name}`;

  return `
    <article class="locality-content space-y-8 text-slate-700 leading-relaxed text-sm">
      <section class="overview-box bg-slate-50 border border-slate-200 rounded-2xl p-6">
        <h2 class="text-xl font-black text-slate-900 mb-3">Overview: Verified Companions &amp; Outcall Services in ${loc.name}</h2>
        <p class="mb-3">
          Located in the thriving Gautam Buddha Nagar district, <strong>${loc.name}</strong> represents one of the National Capital Region's most strategic zones for business, upscale residences, and executive hospitality. Whether you are staying for a corporate conference, enjoying an evening date near ${loc.landmarks[0]}, or unwinding in a luxury suite after a day of meetings, finding 100% verified, discreet adult companionship should be smooth, safe, and transparent.
        </p>
        <p>
          At <strong>${BRAND}</strong>, we provide exclusive, authentic ${cat.keyword} in ${loc.name} with strict direct hotel outcall terms. Our models and hostesses undergo rigorous real-photo matching and identity authentication, guaranteeing that the companion who arrives at your doorstep matches her profile photographs exactly.
        </p>
      </section>

      <section class="transit-box bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h3 class="text-lg font-black text-slate-900 mb-3">Transit &amp; Key Landmarks in ${loc.name}</h3>
        <p class="mb-3">
          Seamless navigation is essential for prompt companion dispatch. Here are the essential geographic reference points for ${loc.name}:
        </p>
        <ul class="list-disc pl-5 space-y-2 mb-4">
          <li><strong>Nearest Metro Station:</strong> ${loc.metro} provides effortless connectivity for rapid outcalls.</li>
          <li><strong>Prominent Local Landmarks:</strong> ${loc.landmarks.join(', ')} serve as prominent urban waypoints.</li>
          <li><strong>Drive Time from Sector 18:</strong> Approximately ${loc.driveTime}, allowing verified models to reach your hotel room within 15 to 25 minutes of confirmation.</li>
          <li><strong>Local Urban Profile:</strong> Known for ${loc.specialty}.</li>
        </ul>
        <p>
          Our field dispatch coordinators maintain real-time contact with drivers across Gautam Buddha Nagar to ensure punctual arrival without traffic disruptions.
        </p>
      </section>

      <section class="hotel-box bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h3 class="text-lg font-black text-slate-900 mb-3">Recommended 4-Star &amp; 5-Star Hotels for Outcalls in ${loc.name}</h3>
        <p class="mb-3">
          Privacy, security, and discreet guest reception are vital for an unhurried companionship experience. In and around ${loc.name}, our companions routinely fulfill 24/7 outcall visits to premier hospitality destinations, including:
        </p>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
          ${loc.hotels.map(h => `
            <div class="p-4 rounded-xl bg-amber-50/50 border border-amber-200">
              <h4 class="font-bold text-slate-900 text-sm">${h.name} (${h.stars})</h4>
              <p class="text-xs text-slate-600 mt-1">Excellent guest discretion, swift elevator access, and accommodating visitor policies with standard ID verification.</p>
            </div>
          `).join('')}
        </div>
        <p class="text-xs text-slate-500">
          Note: In accordance with hospitality norms across Uttar Pradesh and the NCR, registered adult guests are advised to carry a government-approved photo ID (Aadhaar or Passport) to ensure effortless check-in.
        </p>
      </section>

      <section class="client-box bg-slate-50 border border-slate-200 rounded-2xl p-6">
        <h3 class="text-lg font-black text-slate-900 mb-3">Clientele Profile &amp; Custom Experiences in ${loc.name}</h3>
        <p class="mb-3">
          <strong>Typical Visitors &amp; Residents:</strong> ${loc.clientProfile}
        </p>
        <p class="mb-3">
          Whether you require an elegant dinner companion for an evening at an upscale bistro, a charming partner for corporate networking, or an unhurried private overnight rendezvous in your luxury suite, our roster features independent models, corporate hostesses, air hostess companions, and charming college graduates tailored to your preferences.
        </p>
        <p>
          Each booking is handled with utmost confidentiality. We do not store telephone records or market to client numbers, guaranteeing that your personal affairs remain entirely private.
        </p>
      </section>

      <section class="anti-scam-box bg-slate-900 text-white rounded-2xl p-6">
        <h3 class="text-lg font-black text-amber-400 mb-2">Verified Photos &amp; Privacy Protocol</h3>
        <p class="text-xs sm:text-sm text-slate-300 mb-3 leading-relaxed">
          Online classified portals often publish fake stock pictures or unverified profiles. At ${BRAND}, we operate with a <strong>100% Real Photo Verification Guarantee</strong>. Every model is verified in advance with genuine photos. You welcome your chosen companion in person upon her arrival at your hotel room door.
        </p>
        <div class="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 bg-emerald-950/80 border border-emerald-800 px-3 py-1.5 rounded-full">
          ✓ Verified Doorstep Physical Arrival • Direct Outcall • 100% Discretion
        </div>
      </section>

      <section class="adjacent-mesh-box bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h3 class="text-lg font-black text-slate-900 mb-3">Explore Nearby Noida &amp; NCR Sectors</h3>
        <p class="text-xs text-slate-600 mb-3">
          Need companions in neighboring sectors? Our network seamlessly covers all adjacent NCR localities:
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
          ${loc.adjacent.map(adj => `
            <a href="/call-girls/${adj.slug}/" class="p-3 rounded-xl bg-slate-50 hover:bg-amber-50 border border-slate-200 hover:border-amber-400 transition-all text-center block text-xs font-bold text-slate-900 hover:text-amber-700">
              ${adj.name} Escorts →
            </a>
          `).join('')}
        </div>
      </section>

      <section class="keywords-cloud-box bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h3 class="text-lg font-black text-slate-900 mb-2">Popular Searches &amp; Similar Keywords in ${loc.name}</h3>
        <p class="text-xs text-slate-500 mb-4">Frequently searched queries, hotel outcall corridors, companion types, and verified payment terms:</p>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div class="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <h4 class="font-bold text-slate-900 mb-2 uppercase text-[10px] text-amber-700">Core Searches</h4>
            <ul class="space-y-1 text-slate-600 text-[11px]">
              <li>• Escorts in ${loc.name}</li>
              <li>• Call Girls in ${loc.name}</li>
              <li>• ${loc.name} Escort Service</li>
              <li>• ${loc.name} Call Girl Number</li>
              <li>• Female Escorts ${loc.name}</li>
            </ul>
          </div>
          <div class="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <h4 class="font-bold text-slate-900 mb-2 uppercase text-[10px] text-purple-700">Companion Types</h4>
            <ul class="space-y-1 text-slate-600 text-[11px]">
              <li>• Independent Escorts in ${loc.name}</li>
              <li>• Russian Escorts in ${loc.name}</li>
              <li>• VIP Companions ${loc.name}</li>
              <li>• College Girl Call Girls ${loc.name}</li>
              <li>• High Profile Models ${loc.name}</li>
            </ul>
          </div>
          <div class="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <h4 class="font-bold text-slate-900 mb-2 uppercase text-[10px] text-indigo-700">Hotels &amp; Landmarks</h4>
            <ul class="space-y-1 text-slate-600 text-[11px]">
              <li>• Hotel Outcall in ${loc.name}</li>
              <li>• Escorts near ${loc.landmarks[0]}</li>
              <li>• ${loc.hotels[0].name} Outcall</li>
              <li>• Call Girls near Metro Gate</li>
              <li>• 24/7 Room Service Escorts</li>
            </ul>
          </div>
          <div class="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <h4 class="font-bold text-slate-900 mb-2 uppercase text-[10px] text-emerald-700">Safety &amp; Pricing</h4>
            <ul class="space-y-1 text-slate-600 text-[11px]">
              <li>• Cash on Delivery Escorts</li>
              <li>• Zero Advance Call Girls</li>
              <li>• No Advance Payment ${loc.name}</li>
              <li>• 100% Real Photo Escorts</li>
              <li>• Cheap Call Girls ${loc.name}</li>
            </ul>
          </div>
        </div>
      </section>

      <section class="faq-box bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
        <h3 class="text-lg font-black text-slate-900 mb-4">Frequently Asked Questions in ${loc.name}</h3>
        <div class="space-y-3 text-xs sm:text-sm">
          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <h4 class="font-bold text-slate-900 mb-1">Q1: How quickly can a verified companion reach my hotel in ${loc.name}?</h4>
            <p class="text-slate-600">A: Because our companions are stationed locally across Gautam Buddha Nagar, average outcall arrival time to hotels in ${loc.name} is between 15 to 25 minutes after WhatsApp confirmation.</p>
          </div>
          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <h4 class="font-bold text-slate-900 mb-1">Q2: Do I have to pay any advance deposit before meeting?</h4>
            <p class="text-slate-600">A: No. We strictly prohibit advance payments. You settle the service amount in cash directly to your companion only after she arrives in person at your door.</p>
          </div>
          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <h4 class="font-bold text-slate-900 mb-1">Q3: Which hotels in ${loc.name} are safest for guest visits?</h4>
            <p class="text-slate-600">A: Properties like ${loc.hotels[0].name} and ${loc.hotels[1].name} provide professional, secure environments that respect guest privacy and follow standard visitor entry procedures.</p>
          </div>
          <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <h4 class="font-bold text-slate-900 mb-1">Q4: How do I book an outcall session in ${loc.name}?</h4>
            <p class="text-slate-600">A: Simply select your preferred profile from our directory, click the WhatsApp button, or call our dispatcher directly at +91 8218125815 with your hotel details.</p>
          </div>
        </div>
      </section>

      <section class="cta-box p-6 rounded-2xl bg-gradient-to-r from-amber-600 to-amber-500 text-slate-950 font-bold flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 class="text-base sm:text-lg font-black">Ready to Book in ${loc.name}?</h4>
          <p class="text-xs text-slate-900 font-medium">100% real photo verified models • 20-min hotel doorstep outcall • Complete privacy.</p>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <a href="tel:+918218125815" class="px-4 py-2.5 bg-slate-950 text-white rounded-xl text-xs font-black uppercase tracking-wider hover:bg-slate-900 transition-all">
            Call 8218125815
          </a>
          <a href="https://wa.me/918218125815?text=${encodeURIComponent(`Hello Escorts Hub Noida! I want to book a verified companion in ${loc.name}.`)}" class="px-4 py-2.5 bg-[#25D366] text-white rounded-xl text-xs font-black uppercase tracking-wider hover:bg-[#20bd5a] transition-all">
            WhatsApp
          </a>
        </div>
      </section>
    </article>
  `;
}

const NOW_DATE = new Date();
const CURRENT_DATE_ISO = NOW_DATE.toISOString();
const CURRENT_DATE_DISPLAY = NOW_DATE.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

// ── Build Routes Collection ───────────────────────────────────
const subRoutes = [];

// 0. Homepage
subRoutes.push({
  path: '',
  title: 'Call Girl Noida | Escorts Service Noida — Real Photo COD',
  desc: 'Verified Call Girl Noida & Escorts Service Noida with real photos. Fast 20-min hotel outcall across Sector 18, 62 & Expressway. Cash on Delivery, zero advance!',
  h1: 'Call Girl Noida & Escorts Service Noida',
  h2: 'Doorstep 24/7 verified VIP hotel outcalls near DLF Mall of India & Noida Expressway',
  isHome: true
});

function pickMetaDesc(candidates, maxLen = 158) {
  for (const raw of candidates) {
    const clean = String(raw || '').replace(/\s+/g, ' ').replace(/\.{2,}$/, '.').trim();
    if (clean && clean.length <= maxLen) return clean;
  }
  const fallback = String(candidates[candidates.length - 1] || '').replace(/\s+/g, ' ').trim();
  if (fallback.length <= maxLen) return fallback;
  const sliced = fallback.slice(0, maxLen - 1).replace(/\s+\S*$/, '').replace(/[,;:.&\s]+$/, '');
  return `${sliced}.`;
}

// 1. Category Hubs (5 Silos)
CATEGORIES.forEach((cat) => {
  const isCallGirls = cat.slug === 'call-girls';
  subRoutes.push({
    path: cat.slug,
    title: isCallGirls ? cat.title : `${cat.name} in Noida | Real Photo VIP COD`,
    desc: isCallGirls
      ? cat.desc
      : pickMetaDesc([
          `Verified ${cat.name} in Noida with 100% real photos. 20-min 5-star hotel outcall, Cash on Delivery & zero advance. Call +91 8218125815.`,
          `Verified ${cat.name} in Noida with 100% real photos. 20-min hotel outcall & zero advance Cash on Delivery. Call 8218125815.`
        ]),
    h1: cat.h1,
    h2: isCallGirls
      ? 'Verified Noida Call Girl Profiles & 24/7 Doorstep Service Across All 18 Sectors'
      : 'Verified 24/7 Doorstep Service Across All 18 Noida & NCR Sectors',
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
  LOCALITIES.forEach((loc) => {
    const isCallGirl = cat.slug === 'call-girls';
    const shortLoc = loc.name
      .replace(/\s*\(Gr Noida West\)/i, '')
      .replace(/\s*\(Sector 37\)/i, '')
      .trim();

    const primaryKw = isCallGirl
      ? `call girls in ${shortLoc.toLowerCase()}`
      : `${cat.name.toLowerCase()} in ${shortLoc.toLowerCase()}`;

    const h1Text = isCallGirl
      ? `Call Girls in ${loc.name}`
      : `${cat.name} in ${loc.name}`;

    const shortH1 = isCallGirl
      ? `Call Girls in ${shortLoc}`
      : `${cat.name} in ${shortLoc}`;

    let pageTitle = isCallGirl
      ? `${shortH1} | 100% Real Photo COD`
      : `${shortH1} | Real Photo VIP COD`;

    if (pageTitle.length > 63) {
      pageTitle = isCallGirl
        ? `${shortH1} | Real Photo COD`
        : `${shortH1} | Verified COD`;
    }
    if (pageTitle.length > 63) {
      pageTitle = `${shortH1} | Real Photo COD`.slice(0, 63).trim();
    }

    const catLabel = isCallGirl ? 'call girls' : cat.name;
    const metaDesc = pickMetaDesc([
      `Book verified ${catLabel} in ${shortLoc} with 100% real photos. 20-min hotel outcall near ${loc.landmarks[0]}. Zero-advance COD. Call 8218125815.`,
      `Book verified ${catLabel} in ${shortLoc} with 100% real photos. 20-min hotel outcall near ${loc.landmarks[0]}. 100% Cash on Delivery, zero advance.`,
      `Verified ${catLabel} in ${shortLoc} with 100% real photos. Fast 20-min hotel outcall, zero-advance Cash on Delivery. Call 8218125815.`
    ]);

    subRoutes.push({
      path: `${cat.slug}/${loc.slug}`,
      title: pageTitle,
      desc: metaDesc,
      h1: h1Text,
      h2: isCallGirl
        ? `100% Real Photo Verified Call Girls & 20-Min Outcall near ${loc.landmarks[0]}`
        : `100% Real Photo Verified Profiles & 20-Min Outcall near ${loc.landmarks[0]}`,
      locName: `${loc.name}, Noida NCR`,
      catName: cat.name,
      keyword: cat.keyword,
      landmark: loc.landmarks.join(', '),
      locObj: loc,
      catObj: cat,
      isLocalityPage: true
    });
  });
});

// 2b. Dedicated Hyperlocal Area Hubs (/area/:slug)
LOCALITIES.forEach((loc) => {
  const shortLoc = loc.name
    .replace(/\s*\(Gr Noida West\)/i, '')
    .replace(/\s*\(Sector 37\)/i, '')
    .trim();
  const shortMetro = loc.metro.split('(')[0].trim();
  const areaTitle = `${shortLoc} Escorts Guide | Hotels & COD Manual`;
  const areaDesc = pickMetaDesc([
    `Complete ${shortLoc} escorts guide covering ${loc.hotels[0].name}, ${shortMetro}, local tariffs & 20-min COD outcall. Call 8218125815.`,
    `Complete ${shortLoc} escorts guide covering ${loc.hotels[0].name}, ${shortMetro}, local tariffs & 20-min zero-advance COD outcall.`,
    `Complete ${shortLoc} escorts guide covering ${loc.hotels[0].name}, hotel check-in rules, rates & 20-min COD outcall. Call 8218125815.`
  ]);
  subRoutes.push({
    path: `area/${loc.slug}`,
    title: areaTitle.length > 63 ? `${shortLoc} Escorts Guide | Hotels & COD` : areaTitle,
    desc: areaDesc,
    h1: `${loc.name} Escorts Guide`,
    h2: `Complete Hotel Check-In Guide, Nearest Metro & 20-Min Arrival near ${loc.landmarks[0]}`,
    locName: `${loc.name}, Noida NCR`,
    catName: 'Escorts Guide',
    keyword: `${shortLoc.toLowerCase()} escorts guide`,
    landmark: loc.landmarks.join(', '),
    locObj: loc,
    catObj: { slug: 'call-girls', name: 'Call Girls', keyword: 'call girls' },
    isLocalityPage: true,
    isDedicatedAreaPage: true
  });
});

// 3. Info & Legal Pages (Noida areas + booking)
const INFO_PAGES = [
  { 
    path: 'booking', 
    title: 'Fast 24/7 Outcall Booking in Noida | Escorts Hub', 
    desc: 'Book verified outcall escorts in Noida with complete privacy. Fast 20-min hotel arrival in Sector 18, 62 & Expressway. Call or WhatsApp 8218125815 now.', 
    h1: 'Fast 24/7 Companion Booking in Noida', 
    h2: 'Instant 20-Minute Hotel Outcall Dispatch Across All 18 Noida Sectors' 
  },
  { 
    path: 'safety-guide', 
    title: 'Safety Guidelines & Scam Prevention | Escorts Hub', 
    desc: 'Mandatory scam prevention tips, safety guidelines, and direct booking safety protocols in Noida & NCR with complete privacy. Call 8218125815.', 
    h1: 'Safety Guidelines & Scam Prevention', 
    h2: 'Verified 24/7 Dispatch & 100% Discreet Verification Protocols in Noida' 
  },
  { 
    path: 'noida-areas', 
    title: 'Noida & NCR Sectors Directory | 18 Localities Index', 
    desc: 'Browse verified escort services, call girls, and companion hubs across all 18 localities in Noida, Greater Noida & Ghaziabad. Call 8218125815.', 
    h1: 'Noida & NCR Localities Directory', 
    h2: 'Hyperlocal Escort Service & VIP Companions Coverage Across 18 Sectors' 
  },
  { 
    path: 'about', 
    title: 'About Escorts Hub Noida | #1 Verified VIP Directory', 
    desc: 'Learn about Escorts Hub Noida, the premier verified adult classifieds and companion directory in Noida and surrounding NCR. 100% real photos.', 
    h1: 'About Escorts Hub Noida', 
    h2: 'NCR Premier Verified Companion Network with Strict Photo Verification Policy' 
  },
  { 
    path: 'contact', 
    title: 'Contact Escorts Hub Noida | 24/7 Helpline & Desk', 
    desc: 'Get in touch with Escorts Hub Noida 24/7 support for outcall bookings, advertiser onboarding, and companion inquiries. Call or WhatsApp 8218125815.', 
    h1: 'Contact Escorts Hub Noida', 
    h2: '24/7 Direct WhatsApp & Phone Helpline: +91 8218125815' 
  },
  { 
    path: 'faq', 
    title: 'Frequently Asked Questions | Escorts Hub Noida', 
    desc: 'Common questions about escort services, outcall hotel visits, pricing, payment safety, and discretion in Noida. Verified companion payment. Call 8218125815.', 
    h1: 'Frequently Asked Questions (FAQ)', 
    h2: 'Clear, Transparent Answers on Booking, Hotel Outcalls & Discretion' 
  },
  { 
    path: 'terms', 
    title: 'Terms and Conditions (18+) | Escorts Hub Noida', 
    desc: 'Terms of Service, age verification (18+), and advertising guidelines for Escorts Hub Noida. Read our user policies and safety standards.', 
    h1: 'Terms and Conditions', 
    h2: 'Strict 18+ Age Compliance & Terms of Use for Escorts Hub Noida',
    noIndex: true
  },
  { 
    path: 'privacy', 
    title: 'Privacy Policy & Data Security | Escorts Hub Noida', 
    desc: 'Privacy Notice and data protection guidelines ensuring 100% confidentiality, zero tracking, and safe browsing for Escorts Hub Noida users.', 
    h1: 'Privacy Policy', 
    h2: '100% Client Confidentiality & Personal Data Protection',
    noIndex: true
  },
  { 
    path: 'gallery', 
    title: 'VIP Companions Photo Gallery Noida | 100% Real', 
    desc: 'Explore 100% genuine photo verified VIP models, college girls, and luxury suite companions across all 18 Noida & NCR sectors. Call +91 8218125815.', 
    h1: 'VIP Companions & Outcall Gallery', 
    h2: '100% Genuine Photo Verified Profiles in Noida Sector 18, 62 & Expressway' 
  },
  { 
    path: 'refund', 
    title: 'Refund & Cancellation Policy | Escorts Hub Noida', 
    desc: 'Read the official refund and cancellation policy of Escorts Hub Noida. Because we operate on direct hotel outcall, you have zero risk.', 
    h1: 'Refund & Cancellation Policy', 
    h2: 'Transparent Right of Refusal at the Door with Full Discretion Guarantee',
    noIndex: true
  },
];

subRoutes.push(...INFO_PAGES);

// Dedicated Master Pillar Page (Price List & Booking Guide)
const MASTER_SEO_ROUTES = [
  {
    path: 'escorts-in-noida',
    title: 'Escorts in Noida | 24/7 Verified Models & All 18 Sectors',
    desc: 'Master directory for Escorts in Noida across 18 NCR sectors. Genuine real photos, 20-min 5-star hotel outcall, Cash on Delivery & zero advance. Call 8218125815.',
    h1: 'Escorts in Noida — Verified Models & VIP 24/7 Hotel Outcalls',
    h2: 'Doorstep 24/7 Verified Companion Service Across All 18 Noida Sectors & Expressways',
    locName: 'Noida',
    keyword: 'escorts in noida, noida escorts, escort service in noida, sector 18 escorts, greater noida escorts',
    landmark: 'Sector 18, Sector 62, Expressway, and Greater Noida',
    isMasterNoidaHub: true
  },
  {
    path: 'noida',
    title: 'Redirecting to Escorts in Noida Hub | Escorts Hub Noida',
    desc: 'Consolidated Noida Escorts Directory covering all 18 NCR sectors, 24/7 luxury hotel outcalls, real portraits, and zero advance COD terms.',
    h1: 'Consolidated Noida Escorts Directory',
    h2: 'Redirecting to Primary Escorts in Noida Hub',
    locName: 'Noida',
    keyword: 'noida escorts, noida escort directory',
    landmark: 'Sector 18, Sector 62, Expressway, and Greater Noida',
    isRedirectAlias: true,
    noIndex: true,
    canonicalTarget: `${DOMAIN}/escorts-in-noida/`
  },
  {
    path: 'call/girl/in/noida',
    title: 'Call Girl in Noida | Verified 24/7 Real Photo COD Outcall',
    desc: 'Genuine Call Girl in Noida with real photos and 20-min hotel outcall across Sector 18, 62 & Expressway. Zero advance Cash on Delivery. Call +91 8218125815.',
    h1: 'Call Girl in Noida — Verified Models & 24/7 COD Hotel Outcall',
    h2: 'Doorstep 20-30 min hotel room visits across Sector 18, 62, 50, 137 & Greater Noida. Zero advance token COD!',
    locName: 'Noida',
    keyword: 'call girl in noida, noida call girl, independent call girl in noida, hotel outcall call girl',
    landmark: 'Sector 18, Sector 62, Expressway, and Greater Noida',
    isMasterNoidaHub: true
  },
  {
    path: 'call-girl-in-noida',
    title: 'Redirecting to Call Girl in Noida | Escorts Hub Noida',
    desc: 'Consolidated Call Girl in Noida directory at /call/girl/in/noida/.',
    h1: 'Call Girl in Noida',
    h2: 'Redirecting to /call/girl/in/noida/',
    locName: 'Noida',
    keyword: 'call girl in noida',
    landmark: 'Sector 18, Sector 62, Expressway, and Greater Noida',
    isRedirectAlias: true,
    noIndex: true,
    canonicalTarget: `${DOMAIN}/call/girl/in/noida/`
  },
  {
    path: 'escorts-service-in-noida',
    title: 'Redirecting to Escorts Service Noida | Escorts Hub Noida',
    desc: 'Consolidated Escorts Service Noida portal on Homepage.',
    h1: 'Call Girl Noida & Escorts Service Noida',
    h2: 'Redirecting to Primary Escorts Service Noida Homepage',
    locName: 'Noida',
    keyword: 'escorts service noida, escorts service in noida',
    landmark: 'Sector 18, Sector 62, Expressway, and Greater Noida',
    isRedirectAlias: true,
    noIndex: true,
    canonicalTarget: `${DOMAIN}/`
  },
  {
    path: 'noida-escorts',
    title: 'Noida Escorts Rate List 2026 | Verified COD Hotel Outcall',
    desc: 'Official 2026 Noida escorts price list and step-by-step hotel outcall booking guide. Transparent per-hour rates, zero advance, 20-min arrival in Noida & NCR.',
    h1: 'Noida Escorts Price List & Booking Guide (2026)',
    h2: 'Transparent Pricing Tiers, Exact Inclusions & 4-Step Outcall Sequence',
    locName: 'Noida',
    keyword: 'noida escorts price list and booking guide',
    landmark: 'Sector 18, Sector 62, Expressway and Radisson Blu Hotel Noida',
  }
];

subRoutes.push(...MASTER_SEO_ROUTES);

// 4. Blog Posts from blogData.cjs (time-gated for newly scheduled drip plan articles)
const { BLOG_POSTS: ALL_BLOG_POSTS } = require('./blogData.cjs');
const { getReleasedBlogs } = require('./blogFilter.cjs');
const includeScheduled = process.argv.includes('--include-scheduled') || process.env.INCLUDE_SCHEDULED_BLOGS === 'true';
const BLOG_POSTS = getReleasedBlogs(ALL_BLOG_POSTS, new Date(), includeScheduled);

// Blog Hub
subRoutes.push({
  path: 'blog',
  title: 'Noida Escort Guides & Insights | Escorts Hub',
  desc: 'Read comprehensive guides, safety protocols, hotel outcall recommendations, and advice for verified companions in Noida & NCR. Call 8218125815.',
  h1: 'Noida Companion Insights & Guides',
  h2: 'Expert Guides, Anti-Scam Protocols & 5-Star Hotel Outcall Recommendations',
  locName: 'Noida & NCR',
  catName: 'Blog',
  isBlogHub: true
});

// Individual Blog Posts (Unique Deduplicated Articles)
BLOG_POSTS.forEach((post, postIdx) => {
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
    postObj: post,
    postIdx,
    keywords: post.keywords ? post.keywords.join(', ') : 'escorts in noida, hotel outcall'
  });
});

// 5. Classified Profiles (100 Verified Profiles)
try {
  const { CLASSIFIED_ADS } = require('./portalData.cjs');
  CLASSIFIED_ADS.forEach((ad) => {
    const firstName = ad.title.split(/\s[—:|(•-]/)[0].trim();
    subRoutes.push({
      path: `${ad.categorySlug}/${ad.localitySlug}/${ad.slug}`,
      title: ad.metaTitle || `${firstName} (${ad.age}) Escort ${ad.locality} | Zero Advance COD`.slice(0, 62),
      desc: ad.metaDescription || `Book ${firstName} (${ad.age}) in ${ad.locality}. 100% verified real photos, 20-min hotel outcall, Cash on Delivery COD. Call +91 8218125815.`.slice(0, 158),
      h1: ad.title,
      h2: ad.tagline || `${ad.services ? ad.services.join(' • ') : 'Verified VIP Outcall'} | ${ad.locality}`,
      catName: ad.categorySlug,
      locName: ad.locality,
      adObj: ad,
      isProfile: true
    });
  });
} catch (e) {
  console.warn('Could not load classified profiles for SSG:', e.message);
}

console.log(`Starting SSG Pre-rendering script for ${subRoutes.length} programmatic routes...`);

let count = 0;
subRoutes.forEach((route) => {
  const routeDir = path.join(distDir, route.path);
  if (route.isRedirectAlias) {
    // Do NOT emit static HTML for 301 aliases so Cloudflare _redirects returns real HTTP 301
    if (route.path && fs.existsSync(routeDir)) {
      fs.rmSync(routeDir, { recursive: true, force: true });
    }
    return;
  }
  if (!fs.existsSync(routeDir)) {
    fs.mkdirSync(routeDir, { recursive: true });
  }

  let routeHtml = baseHtml;

  // 1. Meta Updates (HTML-attribute escaped)
  const canonicalUrl = route.canonicalTarget || `${DOMAIN}/${route.path ? (route.path.endsWith('/') ? route.path : `${route.path}/`) : ''}`;
  const escAttr = (str) => String(str || '').replace(/"/g, '&quot;');
  const safeTitle = escAttr(route.title);
  const safeDesc = escAttr(route.desc);
  routeHtml = routeHtml.replace(/<title>.*?<\/title>/, `<title>${route.title}</title>`);
  routeHtml = routeHtml.replace(/<meta name="description" content=".*?" \/>/, `<meta name="description" content="${safeDesc}" />`);
  routeHtml = routeHtml.replace(/<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${canonicalUrl}" />`);
  if (route.noIndex) {
    routeHtml = routeHtml
      .replace(/<meta name="robots" content=".*?" \/>/, '<meta name="robots" content="noindex, follow" />')
      .replace(/<meta name="googlebot" content=".*?" \/>/, '<meta name="googlebot" content="noindex, follow" />');
    if (route.isRedirectAlias) {
      routeHtml = routeHtml.replace('</head>', `  <meta http-equiv="refresh" content="0;url=${canonicalUrl}" />\n</head>`);
    }
  }

  // High-CTR Social Card updates
  routeHtml = routeHtml.replace(/<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${safeTitle}" />`);
  routeHtml = routeHtml.replace(/<meta property="og:description" content=".*?" \/>/, `<meta property="og:description" content="${safeDesc}" />`);
  routeHtml = routeHtml.replace(/<meta property="og:url" content=".*?" \/>/, `<meta property="og:url" content="${canonicalUrl}" />`);
  routeHtml = routeHtml.replace(/<meta name="twitter:title" content=".*?" \/>/, `<meta name="twitter:title" content="${safeTitle}" />`);
  routeHtml = routeHtml.replace(/<meta name="twitter:description" content=".*?" \/>/, `<meta name="twitter:description" content="${safeDesc}" />`);

  // Dynamic Google SERP Freshness Snippet (dateModified)
  routeHtml = routeHtml.replace(/"dateModified":\s*".*?"/, `"dateModified": "${CURRENT_DATE_ISO}"`);
  routeHtml = routeHtml.replace(/"headline":\s*".*?"/, `"headline": "${route.title.replace(/"/g, '\\"')}"`);

  const routeKeywords = route.keywords || (route.locObj ? [
    `escorts in ${route.locObj.name.toLowerCase()}`,
    `call girls in ${route.locObj.name.toLowerCase()}`,
    `${route.locObj.name.toLowerCase()} escorts service`,
    `${route.locObj.name.toLowerCase()} call girl number`,
    `independent escorts in ${route.locObj.name.toLowerCase()}`,
    `russian escorts in ${route.locObj.name.toLowerCase()}`,
    `vip escorts in ${route.locObj.name.toLowerCase()}`,
    `hotel outcall escorts in ${route.locObj.name.toLowerCase()}`,
    `cash on delivery escorts ${route.locObj.name.toLowerCase()}`,
    `zero advance call girls ${route.locObj.name.toLowerCase()}`,
    `escorts near ${route.locObj.landmarks[0] ? route.locObj.landmarks[0].toLowerCase() : route.locObj.name.toLowerCase()}`
  ].join(', ') : 'escorts in noida, noida escorts, call girls in noida, escort service in noida, independent escorts noida, russian escorts noida, vip companions noida');
  routeHtml = routeHtml.replace(/<meta name="keywords" content=".*?" \/>/, `<meta name="keywords" content="${routeKeywords}" />`);

  // 2. Unified Structured Data (Schema JSON-LD: LocalBusiness + Service + BreadcrumbList + FAQPage + Review + AggregateRating)
  const buildUnifiedSchemaGraph = ({
    pageName,
    pageDesc,
    pageType = 'WebPage',
    serviceName,
    serviceDesc,
    areaServed,
    breadcrumbs,
    faqs,
    ratingValue,
    reviewCount,
    reviews,
    offers,
    extraNodes = []
  }) => {
    const defaultRevSet = getDeterministicReviewSet(route.path);
    const effectiveRatingValue = ratingValue || defaultRevSet.ratingValue;
    const effectiveReviewCount = reviewCount || defaultRevSet.reviewCount;
    const reviewItems = (reviews && reviews.length > 0 ? reviews : defaultRevSet.reviews).map((rev) => ({
      "@type": "Review",
      "author": { "@type": "Person", "name": rev.author },
      "datePublished": /^\d{4}-\d{2}-\d{2}/.test(rev.date || '') ? rev.date.slice(0, 10) : (!isNaN(Date.parse(rev.date)) ? new Date(rev.date).toISOString().slice(0, 10) : '2026-11-20'),
      "reviewBody": rev.comment,
      "reviewRating": { "@type": "Rating", "ratingValue": String(rev.rating || 5), "bestRating": "5", "worstRating": "1" }
    }));

    const offerItems = (offers && offers.length > 0 ? offers : [
      { name: '1 Hour Boutique Hotel Outcall', price: '4000' },
      { name: 'Overnight VIP Escort Companion', price: '15000' }
    ]).map((o) => ({
      "@type": "Offer",
      "itemOffered": { "@type": "Service", "name": o.name },
      "price": String(o.price).replace(/[^0-9]/g, '') || '4000',
      "priceCurrency": "INR"
    }));

    const areaList = Array.isArray(areaServed)
      ? areaServed
      : areaServed
      ? [areaServed]
      : ['Sector 18 Noida', 'Sector 62 Noida', 'Sector 50 Noida', 'Sector 137 Noida', 'Greater Noida'];

    const graph = [
      {
        "@type": ["LocalBusiness", "Organization"],
        "@id": `${DOMAIN}/#business`,
        "name": BRAND,
        "url": `${DOMAIN}/`,
        "image": `${DOMAIN}/ecj-og-image.png`,
        "logo": { "@type": "ImageObject", "url": `${DOMAIN}/icon-512.png`, "width": 512, "height": 512 },
        "telephone": `+91${PHONE_CLEAN.replace(/^91/, '')}`,
        "email": "contact@wenoidaescorts.com",
        "currenciesAccepted": "INR",
        "paymentAccepted": "Cash, UPI",
        "foundingDate": "2023-06-15",
        "publishingPrinciples": `${DOMAIN}/safety-guide/#editorial-policy`,
        "correctionsPolicy": `${DOMAIN}/safety-guide/`,
        "knowsAbout": [
          "Noida VIP Companion Verification",
          "5-Star Hotel Outcall Etiquette Noida",
          "Anti-Scam Cash on Delivery Guidelines",
          "Sector 18 Noida Hospitality Logistics"
        ],
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": `+91${PHONE_CLEAN.replace(/^91/, '')}`,
          "contactType": "customer service",
          "areaServed": "IN",
          "availableLanguage": ["English", "Hindi"]
        },
        "description": "Verified 24/7 independent escorts, VIP models, and discreet 5-star hotel outcall companion directory in Noida & NCR with Cash on Delivery.",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Sector 18 Commercial Belt",
          "addressLocality": "Noida",
          "addressRegion": "Uttar Pradesh",
          "postalCode": "201301",
          "addressCountry": "IN"
        },
        "geo": { "@type": "GeoCoordinates", "latitude": "28.5355", "longitude": "77.3910" },
        "areaServed": areaList,
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          "opens": "00:00",
          "closes": "23:59"
        },
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": String(effectiveRatingValue),
          "reviewCount": String(effectiveReviewCount),
          "bestRating": "5",
          "worstRating": "1"
        },
        "review": reviewItems
      },
      {
        "@type": "Service",
        "@id": `${canonicalUrl}#service`,
        "name": serviceName,
        "serviceType": "VIP Hotel Outcall & Verified Companion Service",
        "description": serviceDesc,
        "url": canonicalUrl,
        "provider": { "@id": `${DOMAIN}/#business` },
        "areaServed": areaList.map((name) => ({ "@type": "Place", "name": name })),
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": `${serviceName} Rate Options`,
          "itemListElement": offerItems
        }
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${canonicalUrl}#breadcrumb`,
        "itemListElement": breadcrumbs.map((b, i) => ({
          "@type": "ListItem",
          "position": i + 1,
          "name": b.name,
          "item": b.item
        }))
      },
      {
        "@type": "FAQPage",
        "@id": `${canonicalUrl}#faq`,
        "mainEntity": faqs.map((f) => ({
          "@type": "Question",
          "name": f.q || f.question,
          "acceptedAnswer": { "@type": "Answer", "text": f.a || f.answer }
        }))
      },
      {
        "@type": pageType,
        "@id": `${canonicalUrl}#webpage`,
        "url": canonicalUrl,
        "name": pageName,
        "description": pageDesc,
        "inLanguage": "en-IN",
        "isPartOf": { "@id": `${DOMAIN}/#business` },
        "breadcrumb": { "@id": `${canonicalUrl}#breadcrumb` }
      },
      ...extraNodes
    ];

    return `<script type="application/ld+json" id="static-page-schema">${JSON.stringify({
      "@context": "https://schema.org",
      "@graph": graph
    })}</script>`;
  };

  let routeFaqs = [];
  let schemaTags = '';
  const locPkg = route.isLocalityPage
    ? buildCategoryLocalityPackage({
        cat: route.catObj,
        loc: route.locObj,
        isDedicatedArea: !!route.isDedicatedAreaPage,
        allCategories: CATEGORIES,
        localAds: CLASSIFIED_ADS.filter((a) => a.localitySlug === route.locObj.slug),
        fallbackAds: CLASSIFIED_ADS
      })
    : null;

  if (route.isHome) {
    routeFaqs = [
      { q: "How can I safely book verified escorts in Noida hotels?", a: "At Escorts Hub Noida, we operate under a strict photo-verified companion protocol. You browse verified profiles, choose your preferred companion, confirm the arrival details via direct call or WhatsApp at +91 8218125815, and welcome your companion directly in person at your luxury hotel room or private residence." },
      { q: "What is the average outcall arrival time to 5-star hotels in Noida Sector 18?", a: "For major luxury hotels in Sector 18 (such as Radisson Blu, Mosaic Hotel, and Savoy Suites), outcall arrival time is typically 15 to 25 minutes. For properties along the Expressway, arrival is 20 to 35 minutes." },
      { q: "Which hotels in Noida permit verified guest visits and outcall companions?", a: "Reputed luxury hotels across Noida—including Radisson Blu Sector 18, Crowne Plaza Greater Noida, Jaypee Greens Resort, and Sandal Suites—routinely accommodate registered adult guests provided visitors present a valid government-issued photo ID at reception." },
      { q: "What payment methods are supported for companionship services in Noida?", a: "Clients may settle payments directly in person upon the companion’s verified arrival. Peer-to-peer UPI or bank transfer may be completed upon mutual agreement in person." }
    ];
    schemaTags = buildUnifiedSchemaGraph({
      pageName: route.title,
      pageDesc: route.desc,
      pageType: 'CollectionPage',
      serviceName: 'Call Girl Noida & Escorts Service Noida',
      serviceDesc: route.desc,
      areaServed: LOCALITIES.map((l) => `${l.name}, Noida NCR`),
      breadcrumbs: [{ name: 'Home', item: `${DOMAIN}/` }],
      faqs: routeFaqs,
      ratingValue: '4.9',
      reviewCount: '194',
      extraNodes: [{
        "@type": "WebSite",
        "@id": `${DOMAIN}/#website`,
        "url": `${DOMAIN}/`,
        "name": BRAND,
        "description": route.desc,
        "publisher": { "@id": `${DOMAIN}/#business` },
        "inLanguage": "en-IN"
      }]
    });
  } else if (route.isArticle) {
    routeFaqs = [
      { q: `How can I book verified escorts featured in this ${route.catName || 'Noida'} guide?`, a: `Connect directly via WhatsApp at ${PHONE} for real catalog photos and 20-minute arrival across Noida & Greater Noida hotels.` },
      { q: "Do Noida hotel outcalls follow a strict zero-advance COD policy?", a: "Yes. Never send advance token money via UPI. Inspect photo match first inside your suite and settle payment solely in person." }
    ];
    schemaTags = buildUnifiedSchemaGraph({
      pageName: route.h1,
      pageDesc: route.desc,
      serviceName: `${route.catName || 'Escorts in Noida'} — Noida City Guide`,
      serviceDesc: route.desc,
      breadcrumbs: [
        { name: 'Home', item: `${DOMAIN}/` },
        { name: 'Blog', item: `${DOMAIN}/blog/` },
        { name: route.h1, item: canonicalUrl }
      ],
      faqs: routeFaqs,
      extraNodes: [{
        "@type": "BlogPosting",
        "headline": route.h1,
        "description": route.desc,
        "datePublished": route.postObj?.scheduledPublishTime || "2026-01-15T10:00:00+05:30",
        "dateModified": CURRENT_DATE_ISO,
        "author": {
          "@type": "Person",
          "@id": `${DOMAIN}/about/#editorial-reviewer`,
          "name": "Noida Hospitality & Nightlife Reviewer",
          "jobTitle": "Senior Hospitality & Nightlife Reviewer",
          "worksFor": { "@id": `${DOMAIN}/#business` },
          "url": `${DOMAIN}/about/`
        },
        "publisher": {
          "@type": "Organization",
          "name": BRAND,
          "url": DOMAIN,
          "logo": { "@type": "ImageObject", "url": `${DOMAIN}/ecj-logo.svg` }
        },
        "mainEntityOfPage": { "@type": "WebPage", "@id": canonicalUrl }
      }]
    });
  } else if (route.isBlogHub) {
    routeFaqs = [
      { q: "How often are Escorts Hub Noida city guides updated?", a: "Verified guides covering Noida hotels, sector safety protocols, and outcall rates update daily at 6:00 AM and 7:00 PM IST." },
      { q: "Are all booking numbers in the city guides Cash on Delivery verified?", a: `Yes, contact ${PHONE} directly with zero online advance fees or middleman QR codes.` }
    ];
    schemaTags = buildUnifiedSchemaGraph({
      pageName: `${BRAND} Insights & Guides`,
      pageDesc: route.desc,
      pageType: 'CollectionPage',
      serviceName: 'Noida VIP Hospitality & Companion City Guides',
      serviceDesc: route.desc,
      breadcrumbs: [
        { name: 'Home', item: `${DOMAIN}/` },
        { name: 'Blog & Guides', item: canonicalUrl }
      ],
      faqs: routeFaqs,
      extraNodes: [{
        "@type": "Blog",
        "name": `${BRAND} Insights & Guides`,
        "description": route.desc,
        "url": canonicalUrl,
        "publisher": { "@id": `${DOMAIN}/#business` }
      }]
    });
  } else if (route.isCategoryHub) {
    routeFaqs = [
      { q: `How do I choose and book ${route.catName} in Noida?`, a: `Browse verified profiles under ${route.catName}, select your nearest Noida sector, and confirm via WhatsApp (${PHONE}) with Cash on Delivery.` },
      { q: `Are ${route.catName} profiles photo verified across all 18 sectors?`, a: "Yes, all companions pass live photo screening and carry valid government ID for 4-star and 5-star hotel check-ins." }
    ];
    schemaTags = buildUnifiedSchemaGraph({
      pageName: route.h1,
      pageDesc: route.desc,
      pageType: 'CollectionPage',
      serviceName: `${route.catName} in Noida & NCR`,
      serviceDesc: route.desc,
      breadcrumbs: [
        { name: 'Home', item: `${DOMAIN}/` },
        { name: route.catName, item: canonicalUrl }
      ],
      faqs: routeFaqs,
      extraNodes: [{
        "@type": "ItemList",
        "name": `${route.h1} - Localities Directory`,
        "description": route.desc,
        "url": canonicalUrl,
        "itemListElement": LOCALITIES.map((loc, idx) => ({
          "@type": "ListItem",
          "position": idx + 1,
          "name": `${route.catName} in ${loc.name}`,
          "url": `${DOMAIN}/${route.catObj.slug}/${loc.slug}/`
        }))
      }]
    });
  } else if (route.isLocalityPage) {
    routeFaqs = locPkg.faqs;
    schemaTags = buildUnifiedSchemaGraph({
      pageName: route.h1,
      pageDesc: route.desc,
      pageType: 'CollectionPage',
      serviceName: route.isDedicatedAreaPage
        ? `${route.locObj.name} Escorts Guide`
        : `${route.catName || 'VIP Escorts'} in ${route.locObj.name}`,
      serviceDesc: route.desc,
      areaServed: [route.locObj.name, 'Noida NCR'],
      breadcrumbs: route.isDedicatedAreaPage ? [
        { name: 'Home', item: `${DOMAIN}/` },
        { name: 'Noida Areas', item: `${DOMAIN}/noida-areas/` },
        { name: route.locObj.name, item: canonicalUrl }
      ] : [
        { name: 'Home', item: `${DOMAIN}/` },
        { name: route.catName, item: `${DOMAIN}/${route.catObj.slug}/` },
        { name: route.locObj.name, item: canonicalUrl }
      ],
      faqs: routeFaqs
    });
  } else if (route.isProfile) {
    const ad = route.adObj;
    const firstName = ad.title.split(/\s[—:|(•-]/)[0].trim();
    routeFaqs = ad.faqs || [
      { question: `How fast does ${firstName} reach ${ad.locality}?`, answer: `Positioned nearby in Noida, ${firstName} arrives within 15–25 minutes with zero advance COD.` },
      { question: `Is advance UPI needed to book ${firstName}?`, answer: `Zero online advance is charged; verify likeness inside your room first and pay directly.` }
    ];
    schemaTags = buildUnifiedSchemaGraph({
      pageName: ad.title,
      pageDesc: route.desc,
      pageType: 'ProfilePage',
      serviceName: ad.title,
      serviceDesc: (ad.description || '').split(/\n\n+/)[0] || route.desc,
      areaServed: [ad.locality, 'Noida NCR'],
      breadcrumbs: [
        { name: 'Home', item: `${DOMAIN}/` },
        { name: ad.categorySlug, item: `${DOMAIN}/${ad.categorySlug}/` },
        { name: ad.locality, item: `${DOMAIN}/${ad.categorySlug}/${ad.localitySlug}/` },
        { name: route.h1, item: canonicalUrl }
      ],
      faqs: routeFaqs,
      ratingValue: ad.rating || 4.9,
      reviewCount: ad.reviewsCount || 25,
      reviews: ad.reviews,
      offers: [
        { name: `${firstName} — 1 Hour Express Outcall`, price: ad.rates?.perHour || '3000' },
        { name: `${firstName} — Per Session Date`, price: ad.rates?.perSession || '5000' },
        { name: `${firstName} — Full Night Luxury Stay`, price: ad.rates?.fullNight || '12000' }
      ]
    });
  } else {
    routeFaqs = route.path === 'faq' ? [
      { q: 'How do I confirm a real-photo verified outcall without paying advance?', a: `Browse verified profiles on ${BRAND}, confirm hotel details via WhatsApp (${PHONE}), greet your companion at the door first, and pay cash inside your suite.` },
      { q: 'Which luxury Noida hotels routinely permit adult guest entry?', a: 'Radisson Blu Sector 18, Crowne Plaza Greater Noida, Jaypee Greens Wish Town, Park Ascent Sector 62, and Sandal Suites Expressway smoothly allow registered adult visitors carrying Govt ID.' },
      { q: 'What are standard hourly and full-night COD rates in Noida?', a: 'Independent and college models begin around ₹3,000–₹6,000 hourly; air hostess VIPs range ₹7,000–₹9,000 hourly; international models run ₹10,000–₹14,000 hourly.' },
      { q: 'How quickly can companions arrive across Sector 18, 62 & Expressway?', a: 'Locally positioned bases ensure 15–20 minute dispatch in Sector 18 and 20–30 minutes along Sector 62, Expressway Sector 137, and Greater Noida.' }
    ] : [
      { q: `How do I book verified escorts in ${route.locName || 'Noida'}?`, a: `Browse authentic profile cards with verified pictures, select your preferred companion, and click the direct WhatsApp button (${PHONE}) for instant, discreet confirmation with complete privacy.` },
      { q: `Is outcall available near ${route.landmark || 'Noida'}?`, a: `Yes, all models offer doorstep outcall services to 5-star hotels, private suites, and villas across ${route.locName || 'Noida'} with complete confidentiality.` }
    ];
    schemaTags = buildUnifiedSchemaGraph({
      pageName: route.h1,
      pageDesc: route.desc,
      pageType: 'WebPage',
      serviceName: route.h1,
      serviceDesc: route.desc,
      areaServed: route.locName ? [route.locName, 'Noida NCR'] : undefined,
      breadcrumbs: [
        { name: 'Home', item: `${DOMAIN}/` },
        { name: route.h1, item: canonicalUrl }
      ],
      faqs: routeFaqs
    });
  }

  if (/<script type="application\/ld\+json" id="static-page-schema">[\s\S]*?<\/script>/.test(routeHtml)) {
    routeHtml = routeHtml.replace(/<script type="application\/ld\+json" id="static-page-schema">[\s\S]*?<\/script>/, schemaTags);
  } else {
    routeHtml = routeHtml.replace('</head>', `${schemaTags}\n</head>`);
  }

  // 3. Inject Semantic Pre-rendered Content directly inside <div id="root"> for Wave-1 SEO & Instant FCP (replaced cleanly when React mounts)
  let preRenderedBody = '';

  if (route.isArticle) {
    const relatedSlugs = route.postObj?.relatedPosts || [];
    const relCards = relatedSlugs
      .map((s) => BLOG_POSTS.find((p) => p.slug === s))
      .filter(Boolean);
    let offset = 1;
    while (relCards.length < 3 && offset < BLOG_POSTS.length) {
      const candidate = BLOG_POSTS[(route.postIdx + offset) % BLOG_POSTS.length];
      if (candidate && candidate.slug !== route.postObj?.slug && !relCards.some((r) => r.slug === candidate.slug)) {
        relCards.push(candidate);
      }
      offset++;
    }
    preRenderedBody = `
      <div id="root">
        <main class="min-h-screen bg-[#f8fafc] text-[#0f172a] p-3 sm:p-4 md:p-8" style="font-family: 'Montserrat', system-ui, sans-serif;">
          <header class="max-w-4xl mx-auto mb-5 border-b border-slate-200 pb-4">
            <nav class="text-xs text-amber-700 mb-2.5 font-semibold">
              <a href="/" class="hover:underline">Home</a> &gt; 
              <a href="/blog/" class="hover:underline">Blog</a> &gt; 
              <span class="text-slate-900 font-bold">${route.h1}</span>
            </nav>
            <div class="inline-block bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full mb-2">${route.catName}</div>
            <h1 class="text-2xl md:text-4xl font-black text-slate-900 mb-2 tracking-tight">${route.h1}</h1>
            <p class="text-xs sm:text-base text-slate-600 font-medium italic mb-2">${route.h2}</p>
            <div class="text-xs text-slate-500">Published by <strong>${BRAND}</strong> | Last Updated: <strong>${route.datePublished || CURRENT_DATE_DISPLAY}</strong> | Helpline: <strong>${PHONE}</strong></div>
          </header>

          ${buildFeaturedHomeGirlsStripHtml({ placement: 'top' })}

          <article class="max-w-4xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm">
            <div class="prose prose-slate max-w-none text-slate-700 leading-relaxed space-y-4">
              ${route.articleContent}
            </div>
            
            <div class="my-6 p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-600 font-bold text-sm">NH</div>
              <div class="text-xs">
                <strong class="block text-slate-900">Reviewed by: Noida Hospitality &amp; Nightlife Reviewer</strong>
                <span class="text-slate-500">Specialist in Gautam Buddha Nagar luxury hotel standards and verified companionship safety.</span>
              </div>
            </div>

            <div class="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between flex-wrap gap-4">
              <span class="text-xs text-slate-600">Direct WhatsApp Assistance: <strong class="text-slate-900">${WHATSAPP}</strong></span>
              <a href="https://wa.me/${WHATSAPP_CLEAN}" class="bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs px-5 py-2.5 rounded-xl shadow-sm">
                Connect on WhatsApp →
              </a>
            </div>
          </article>

          <section class="max-w-4xl mx-auto mt-8 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h2 class="text-lg font-bold text-slate-900 mb-4">Quick Booking &amp; Safety FAQs</h2>
            <div class="space-y-3">
              ${routeFaqs.map(faq => `
                <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <h3 class="text-xs sm:text-sm font-black text-slate-900 mb-1">${faq.q || faq.question}</h3>
                  <p class="text-xs text-slate-600 leading-relaxed">${faq.a || faq.answer}</p>
                </div>
              `).join('')}
            </div>
          </section>

          <section class="max-w-4xl mx-auto mt-8">
            <h2 class="text-lg font-bold text-slate-900 mb-4">Related Noida Guides &amp; Verified Directories</h2>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              ${relCards.map((rel) => `
              <a href="/blog/${rel.slug}/" class="bg-white border border-slate-200 rounded-xl shadow-sm hover:border-amber-400 overflow-hidden flex flex-col">
                <div class="aspect-[16/10] bg-slate-100 overflow-hidden">
                  <img src="${getBlogThumb(rel.slug, rel.image)}" alt="${rel.title}" width="360" height="225" loading="lazy" decoding="async" class="w-full h-full object-cover object-top" />
                </div>
                <div class="p-3.5">
                  <span class="text-[10px] font-bold uppercase text-rose-700">${rel.category}</span>
                  <h3 class="text-xs font-bold text-slate-900 mt-1 line-clamp-2">${rel.title}</h3>
                </div>
              </a>`).join('')}
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <a href="/blog/" class="bg-white border border-slate-200 p-3 rounded-xl shadow-sm hover:border-amber-400 flex items-center gap-3 text-xs font-semibold text-amber-800">
                <img src="${getPageThumb('/blog/')}" alt="Editorial Blog" width="36" height="44" loading="lazy" decoding="async" class="w-9 h-11 rounded-lg object-cover object-top shrink-0" />
                <span>← View All Noida Editorial Guides &amp; Advisories</span>
              </a>
              <a href="/call-girls/" class="bg-white border border-slate-200 p-3 rounded-xl shadow-sm hover:border-amber-400 flex items-center gap-3 text-xs font-semibold text-amber-800">
                <img src="${getCatThumb('call-girls')}" alt="Call Girls Noida" width="36" height="44" loading="lazy" decoding="async" class="w-9 h-11 rounded-lg object-cover object-top shrink-0" />
                <span>Browse Verified Call Girls in Noida →</span>
              </a>
            </div>
          </section>
        </main>
      </div>
    `;
  } else if (route.isBlogHub) {
    preRenderedBody = `
      <div id="root">
        <main class="min-h-screen bg-[#f8fafc] text-[#0f172a] p-3 sm:p-4 md:p-8" style="font-family: 'Montserrat', system-ui, sans-serif;">
          <header class="max-w-7xl mx-auto mb-5 border-b border-slate-200 pb-4">
            <nav class="text-xs text-amber-700 mb-2.5 font-semibold">
              <a href="/" class="hover:underline">Home</a> &gt; 
              <span class="text-slate-900 font-bold">Blog &amp; Guides</span>
            </nav>
            <h1 class="text-2xl md:text-4xl font-black text-slate-900 mb-2 tracking-tight">${route.h1}</h1>
            <h2 class="text-sm md:text-lg text-slate-600 font-medium">${route.h2}</h2>
          </header>

          ${buildFeaturedHomeGirlsStripHtml({ placement: 'top' })}

          <section class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
            ${BLOG_POSTS.map(b => `
              <div class="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition flex flex-col">
                <a href="/blog/${b.slug}/" class="block aspect-[16/10] bg-slate-100 overflow-hidden">
                  <img src="${getBlogThumb(b.slug, b.image)}" alt="${b.title}" width="440" height="275" loading="lazy" decoding="async" class="w-full h-full object-cover object-top" />
                </a>
                <div class="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <span class="text-[10px] font-bold text-amber-800 uppercase tracking-wider">${b.category}</span>
                    <h3 class="font-bold text-slate-900 text-sm mt-1.5 mb-2 leading-snug">
                      <a href="/blog/${b.slug}/" class="hover:text-amber-700">${b.title}</a>
                    </h3>
                  </div>
                  <a href="/blog/${b.slug}/" class="text-xs font-bold text-amber-700 hover:underline mt-2 inline-block">Read Guide →</a>
                </div>
              </div>
            `).join('')}
          </section>

          <section class="max-w-7xl mx-auto mt-10 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h2 class="text-lg font-bold text-slate-900 mb-4">Editorial &amp; City Guide FAQs</h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              ${routeFaqs.map(faq => `
                <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <h3 class="text-xs sm:text-sm font-black text-slate-900 mb-1">${faq.q || faq.question}</h3>
                  <p class="text-xs text-slate-600 leading-relaxed">${faq.a || faq.answer}</p>
                </div>
              `).join('')}
            </div>
          </section>
        </main>
      </div>
    `;
  } else if (route.isCategoryHub) {
    preRenderedBody = buildCategoryHubHtml({
      route,
      localities: LOCALITIES,
      ads: CLASSIFIED_ADS,
      routeFaqs,
      topStripHtml: buildFeaturedHomeGirlsStripHtml({ placement: 'top' })
    });
  } else if (route.isLocalityPage) {
    preRenderedBody = `
      <div id="root">
        <main class="min-h-screen bg-[#f8fafc] text-[#0f172a] p-3 sm:p-4 md:p-8" style="font-family: 'Montserrat', system-ui, sans-serif;">
          <header class="max-w-5xl mx-auto mb-5 border-b border-slate-200 pb-4">
            <nav class="text-xs text-amber-700 mb-2.5 font-semibold">
              <a href="/" class="hover:underline">Home</a> &gt; 
              ${route.isDedicatedAreaPage ? `<a href="/noida-areas/" class="hover:underline">Areas</a>` : `<a href="/${route.catObj.slug}/" class="hover:underline">${route.catName}</a>`} &gt; 
              <span class="text-slate-900 font-bold">${route.locObj.name}</span>
            </nav>
            <div class="inline-block bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full mb-2">Verified 24/7 Hotel Outcall</div>
            <h1 class="text-2xl md:text-4xl font-black text-slate-900 mb-2 tracking-tight">${route.h1}</h1>
            <p class="text-xs sm:text-base text-slate-600 font-medium">${route.h2}</p>
            <div class="text-xs text-slate-500 mt-2">Last Updated: <strong>${CURRENT_DATE_DISPLAY}</strong> | Dispatch: <strong>${PHONE}</strong> | COD Verified</div>
          </header>

          ${buildFeaturedHomeGirlsStripHtml({ placement: 'top' })}

          <div class="max-w-5xl mx-auto">
            ${locPkg.bodyHtml}
          </div>

          <section class="max-w-5xl mx-auto mt-8 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h2 class="text-lg font-black text-slate-900 mb-4">Frequently Asked Questions — ${route.locObj.name}</h2>
            <div class="space-y-3">
              ${routeFaqs.map(faq => `
                <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <h3 class="text-xs sm:text-sm font-black text-slate-900 mb-1">${faq.q || faq.question}</h3>
                  <p class="text-xs text-slate-600 leading-relaxed">${faq.a || faq.answer}</p>
                </div>
              `).join('')}
            </div>
          </section>
        </main>
      </div>
    `;
  } else if (route.isProfile) {
    const ad = route.adObj;
    const firstName = ad.title.split(/\s[—:|(•-]/)[0].trim();
    const details = ad.profileDetails || {};
    const bioParas = (ad.description || '').split(/\n\n+/).filter(Boolean);
    const reviewsList = ad.reviews || [];
    const faqsList = ad.faqs || routeFaqs;
    const nearbyAds = (() => {
      try {
        const { CLASSIFIED_ADS } = require('./portalData.cjs');
        return CLASSIFIED_ADS.filter(x => x.localitySlug === ad.localitySlug && x.slug !== ad.slug).slice(0, 4);
      } catch {
        return [];
      }
    })();

    preRenderedBody = `
      <div id="root">
        <main class="min-h-screen bg-[#f8fafc] text-[#0f172a] p-3 sm:p-4 md:p-8" style="font-family: 'Montserrat', system-ui, sans-serif;">
          <header class="max-w-5xl mx-auto mb-5 border-b border-slate-200 pb-4">
            <nav class="text-xs text-amber-700 mb-2.5 font-semibold">
              <a href="/" class="hover:underline">Home</a> &gt; 
              <a href="/${ad.categorySlug}/" class="hover:underline">${ad.categorySlug}</a> &gt; 
              <a href="/${ad.categorySlug}/${ad.localitySlug}/" class="hover:underline">${ad.locality}</a> &gt; 
              <span class="text-slate-900 font-bold">${ad.title}</span>
            </nav>
            <div class="inline-block bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full mb-2">100% Photo Verified • ${details.personaType || 'VIP Companion'} • ${ad.locality}</div>
            <h1 class="text-2xl md:text-4xl font-black text-slate-900 mb-2 tracking-tight">${ad.title}</h1>
            <p class="text-xs sm:text-base text-rose-700 font-semibold">${ad.tagline || route.h2}</p>
            <div class="text-xs text-slate-500 mt-2">Location: <strong>${ad.locality}</strong> | Age: <strong>${ad.age || 23}</strong> | Rating: <strong>${ad.rating || 4.9}/5 (${ad.reviewsCount || 25} reviews)</strong> | WhatsApp: <strong>${PHONE}</strong></div>
          </header>

          <article class="max-w-5xl mx-auto bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 md:p-8 shadow-sm space-y-6">
            <div class="grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-6 items-start">
              <div class="md:col-span-5 text-center">
                <img 
                  src="${ad.images && ad.images[0] ? ad.images[0] : '/ecj-mark.svg'}" 
                  alt="${ad.alt || ad.title}" 
                  class="rounded-2xl shadow-md object-cover object-top w-full aspect-[3/4]" 
                  width="400" 
                  height="533" 
                  loading="eager" 
                  fetchpriority="high" 
                  decoding="async" 
                />
                <div class="mt-4 space-y-2">
                  <a href="https://wa.me/${PHONE_CLEAN}?text=${encodeURIComponent(`Hello ${BRAND}, interested in booking ${firstName} (${ad.title}) in ${ad.locality}.`)}" class="block w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold text-xs px-5 py-3 rounded-xl shadow-sm">
                    Book ${firstName} on WhatsApp →
                  </a>
                  <a href="/booking/" class="w-full bg-slate-900 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center justify-center gap-2">
                    <img src="${getPageThumb('/booking/')}" alt="Booking" width="20" height="20" loading="lazy" decoding="async" class="w-5 h-5 rounded-full object-cover object-top" />
                    <span>Schedule Discreet Hotel Outcall</span>
                  </a>
                </div>
              </div>

              <div class="md:col-span-7 space-y-5">
                ${ad.rates ? `
                <div class="grid grid-cols-3 gap-2.5 text-center text-xs">
                  <div class="p-3 rounded-xl bg-slate-50 border border-slate-200"><div class="text-slate-500 font-semibold">1 Hour COD</div><strong class="text-base text-slate-900">${ad.rates.perHour}</strong></div>
                  <div class="p-3 rounded-xl bg-rose-50 border border-rose-200"><div class="text-rose-700 font-semibold">Per Session</div><strong class="text-base text-rose-900">${ad.rates.perSession}</strong></div>
                  <div class="p-3 rounded-xl bg-amber-50 border border-amber-200"><div class="text-amber-800 font-semibold">Full Night</div><strong class="text-base text-amber-950">${ad.rates.fullNight}</strong></div>
                </div>` : ''}

                <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
                  <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200"><span class="text-slate-400 block">Height / Age</span><strong>${details.height || '5\'5"'} • ${ad.age || 23} Yrs</strong></div>
                  <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200"><span class="text-slate-400 block">Build &amp; Tone</span><strong>${details.build || 'Slender'} • ${details.complexion || 'Wheatish'}</strong></div>
                  <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200"><span class="text-slate-400 block">Languages</span><strong>${(details.languages || ['English', 'Hindi']).join(', ')}</strong></div>
                  <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200"><span class="text-slate-400 block">Metro &amp; ETA</span><strong>${details.metroAccess || ad.locality} (${details.arrivalEta || '15–20 mins'})</strong></div>
                  <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200"><span class="text-slate-400 block">Availability</span><strong>${details.availability || '24/7 Outcall'}</strong></div>
                  <div class="p-2.5 rounded-lg bg-slate-50 border border-slate-200"><span class="text-slate-400 block">Attire</span><strong>${details.dressStyle || 'Cocktail Dress'}</strong></div>
                </div>

                <div>
                  <h2 class="text-base font-black text-slate-900 mb-2">About ${firstName} in ${ad.locality}</h2>
                  <div class="space-y-3 text-slate-700 text-sm leading-relaxed">
                    ${bioParas.map(p => `<p>${p}</p>`).join('')}
                  </div>
                </div>

                <div>
                  <h2 class="text-base font-black text-slate-900 mb-2">${firstName}&apos;s Specialties &amp; Priority Venues</h2>
                  <div class="flex flex-wrap gap-2 mb-2">
                    ${(ad.services || []).map(s => `<span class="bg-slate-100 text-slate-800 text-xs font-semibold px-2.5 py-1 rounded-lg border border-slate-200">${s}</span>`).join(' ')}
                  </div>
                  ${details.preferredHotels ? `<p class="text-xs text-slate-600"><strong>Priority Venues:</strong> ${details.preferredHotels.join(' • ')}</p>` : ''}
                </div>
              </div>
            </div>

            ${reviewsList.length > 0 ? `
            <section class="pt-6 border-t border-slate-200">
              <h2 class="text-base font-black text-slate-900 mb-3">Verified Guest Reviews (${ad.rating || 4.9}/5 across ${ad.reviewsCount || 25} ratings)</h2>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                ${reviewsList.map(r => `
                  <div class="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs">
                    <div class="flex items-center justify-between font-bold text-slate-900 mb-1">
                      <span>${r.author} (${r.stayVenue})</span>
                      <span class="text-amber-600">★ ${r.rating} • ${r.date}</span>
                    </div>
                    <p class="text-slate-700">"${r.comment}"</p>
                  </div>
                `).join('')}
              </div>
            </section>` : ''}

            <section class="pt-6 border-t border-slate-200">
              <h2 class="text-base font-black text-slate-900 mb-3">Frequently Asked Questions — ${firstName} (${ad.locality})</h2>
              <div class="space-y-3">
                ${faqsList.map(faq => `
                  <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
                    <h3 class="text-xs sm:text-sm font-black text-slate-900 mb-1">${faq.question || faq.q}</h3>
                    <p class="text-xs text-slate-700 leading-relaxed">${faq.answer || faq.a}</p>
                  </div>
                `).join('')}
              </div>
            </section>

            ${nearbyAds.length > 0 ? `
            <section class="pt-6 border-t border-slate-200">
              <h2 class="text-base font-black text-slate-900 mb-3">More Verified Companions Near ${ad.locality}</h2>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                ${nearbyAds.map(rel => `
                  <a href="/${rel.categorySlug}/${rel.localitySlug}/${rel.slug}/" class="rounded-xl bg-slate-50 border border-slate-200 hover:border-amber-400 overflow-hidden flex flex-col font-bold text-slate-900">
                    <div class="aspect-[3/4] bg-slate-200 overflow-hidden">
                      <img src="${(rel.images && rel.images[0]) || getSectorThumb(rel.localitySlug)}" alt="${rel.title}" width="300" height="400" loading="lazy" decoding="async" class="w-full h-full object-cover object-top" />
                    </div>
                    <div class="p-2.5">
                      <span class="block truncate">${rel.title}</span>
                      <span class="text-[11px] font-medium text-slate-500 truncate block mt-0.5">${rel.locality}</span>
                    </div>
                  </a>
                `).join('')}
              </div>
            </section>` : ''}
          </article>
        </main>
      </div>
    `;
  } else if (route.isHome) {
    preRenderedBody = `
      <div id="root">
        <main class="min-h-screen bg-[#f8fafc] text-[#0f172a] p-3 sm:p-4 md:p-8" style="font-family: 'Montserrat', system-ui, sans-serif;">
          <header class="max-w-5xl mx-auto mb-5 border-b border-slate-200 pb-4 text-center">
            <div class="inline-block bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1 rounded-full mb-2">Escorts Hub Noida • Verified 24/7 Dispatch</div>
            <h1 class="text-2xl sm:text-3xl md:text-5xl font-black text-slate-900 mb-2 tracking-tight">${route.h1}</h1>
            <p class="text-xs sm:text-sm md:text-base text-slate-600 max-w-3xl mx-auto leading-relaxed">
              Doorstep 24/7 verified VIP hotel outcalls near DLF Mall of India, Sector 18 Metro, Botanical Garden, and Noida Expressway.
            </p>
            <div class="text-xs text-slate-500 mt-2">Helpline: <strong>${PHONE}</strong> | WhatsApp VIP: <strong>+91 8218125815</strong> | Real Photos</div>
          </header>

          ${buildFeaturedHomeGirlsStripHtml({ placement: 'top' })}

          <section class="max-w-5xl mx-auto my-6 bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm">
            <h2 class="text-xl md:text-2xl font-black text-slate-900 mb-4">The Definitive Guide to Booking Verified Escorts in Noida &amp; NCR</h2>
            <div class="prose prose-slate max-w-none text-slate-700 leading-relaxed space-y-4 text-sm">
              <p>
                Noida, one of India's fastest-growing planned industrial and commercial hubs in the National Capital Region (NCR), is home to world-class corporate parks, multinational tech headquarters, and premier luxury hospitality destinations. Whether you are an executive visiting the multinational IT corridors of Sector 62 and Advant Navis on the Expressway, attending an international symposium at the India Expo Mart in Greater Noida, or enjoying a leisurely stay near DLF Mall of India and Sector 18, Escorts Hub Noida offers the most discreet, reliable, and verified adult companionship directory in the region.
              </p>
              <p>
                Our directory features strictly verified independent escorts, high-profile college companions, air hostess models, and elite corporate call girls available for 24/7 doorstep hotel outcall appointments. Operating with a verified-photo standard, we prioritize client security, personal confidentiality, and transparent real-photo authenticity above all else. For step-by-step reservation procedures and VIP companion booking protocols, review our official <a href="/escorts-in-noida/" class="text-amber-700 font-bold hover:underline">Escorts in Noida Master Hub</a> and <a href="/noida-escorts/" class="text-amber-700 font-bold hover:underline">Price List &amp; Booking Guide</a>.
              </p>

              <h3 class="text-lg font-black text-slate-900 mt-6 mb-2">24/7 Hotel Outcall Protocols for Noida's Premier Hospitality Destinations</h3>
              <p>
                The cornerstone of a seamless companionship experience is hotel outcall convenience. Noida boasts an array of prestigious 4-star and 5-star properties designed to accommodate discerning international business executives and domestic travelers. Our companions routinely fulfill doorstep outcall appointments across all premier hotels, including:
              </p>
              <ul class="list-disc pl-5 space-y-1.5 my-3">
                <li><strong>Radisson Blu Hotel Noida (Sector 18):</strong> Located in the pulsating commercial heart of Noida opposite Gardens Galleria and DLF Mall of India, offering exceptional dining, executive suites, and prompt 15-minute outcall arrival times.</li>
                <li><strong>Crowne Plaza Greater Noida:</strong> A sprawling 5-star luxury retreat near Surajpur and Knowledge Park, ideal for attendees of international expos and exhibitions at the India Expo Mart.</li>
                <li><strong>Jaypee Greens Golf &amp; Spa Resort (Greater Noida):</strong> An opulent golf-facing sanctuary surrounded by lush greens, offering unmatched privacy and peaceful rendezvous suites.</li>
                <li><strong>Mosaic Hotel (Sector 18):</strong> A boutique luxury hotel in close proximity to the Sector 18 Metro Station Gate 2 and Atta Market, favored for rapid outcall dispatch and central convenience.</li>
                <li><strong>Savoy Suites &amp; Sandal Suites by Lemon Tree (Expressway):</strong> Prime executive residences on the Noida-Greater Noida Expressway near Sector 137 and Sector 142, catering to corporate leaders and IT specialists.</li>
              </ul>

              <h3 class="text-lg font-black text-slate-900 mt-6 mb-2">Verified Outcall Protocol: How We Shield Clients from Digital Scams</h3>
              <p>
                The digital adult companionship landscape is unfortunately plagued by predatory scam operations that publish misleading stock pictures or unverified profiles. Once an unsuspecting client contacts them, they often encounter impersonators or middlemen.
              </p>
              <p>
                At Escorts Hub Noida, we enforce a strict photo-verification and direct communication protocol across all 100 active profiles. We provide genuine photographs, accurate descriptions, and transparent hotel outcall coordination. Clients greet their chosen companion face-to-face in the privacy of their hotel room, guaranteeing 100% peace of mind, authentic service, and total satisfaction.
              </p>

              <h3 class="text-lg font-black text-slate-900 mt-6 mb-2">Hyperlocal Sector Coverage: From Central Noida to Greater Noida &amp; Ghaziabad</h3>
              <p>
                Noida's distinct urban grid structure allows for organized, prompt outcall fulfillment. We have stationed verified models and independent escorts within proximity to major transit arteries, guaranteeing arrival times between 15 to 30 minutes across all four NCR zones:
              </p>
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4 my-4">
                <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <h4 class="font-bold text-slate-900 text-sm mb-1">Central Noida &amp; Film City</h4>
                  <p class="text-xs text-slate-600">Covering Sector 18, Sector 15/16 Film City, Sector 50, Sector 76/78, and the Botanical Garden Metro interchange (Blue Line and Magenta Line junction). Rapid outcall dispatch to DLF Mall of India, Wave One, and Atta Market.</p>
                </div>
                <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <h4 class="font-bold text-slate-900 text-sm mb-1">Noida Expressway Corridor</h4>
                  <p class="text-xs text-slate-600">Spanning Sector 137, Sector 128 (Jaypee Wish Town &amp; Sultanpur), and Sector 142 (Advant Navis Business Park). Home to major multinational corporate campuses and contemporary serviced hotel suites.</p>
                </div>
                <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <h4 class="font-bold text-slate-900 text-sm mb-1">Greater Noida &amp; Knowledge Park</h4>
                  <p class="text-xs text-slate-600">Covering Pari Chowk, Alpha 1, Ansal Plaza, Knowledge Park, India Expo Mart, and Noida Extension (Gaur City / Char Murti). Outcall coverage for grand resort retreats and academic conferences.</p>
                </div>
                <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <h4 class="font-bold text-slate-900 text-sm mb-1">Ghaziabad NCR &amp; Trans-Hindon</h4>
                  <p class="text-xs text-slate-600">Serving Indirapuram (Shipra Mall, Habitat Centre), Vaishali (Max Hospital &amp; Metro), Vasundhara, Crossings Republik (NH-24), and Kaushambi border near Anand Vihar ISBT.</p>
                </div>
              </div>

              <h3 class="text-lg font-black text-slate-900 mt-6 mb-2">Uncompromising Confidentiality, Discretion &amp; Safe Dating Standards</h3>
              <p>
                We understand that privacy is paramount for high-profile business professionals, government dignitaries, and international travelers. Escorts Hub Noida adheres to strict data privacy measures: we do not maintain client phone databases, marketing mailing lists, or shared communication logs. All calls to +91 8218125815 and WhatsApp messages are treated with utmost confidentiality and purged regularly.
              </p>
              <p>
                Furthermore, all companions registered with our platform undergo regular health screenings and practice strict personal hygiene protocols, ensuring every rendezvous is safe, respectful, and fulfilling.
              </p>

              <h3 class="text-lg font-black text-slate-900 mt-6 mb-2">Diverse Companion Profiles &amp; Custom Experiences Available</h3>
              <p>
                Our roster encompasses a wide array of sophisticated independent companions tailored to diverse client requirements across Noida and the National Capital Region:
              </p>
              <ul class="list-disc pl-5 space-y-1.5 my-3">
                <li><strong>VIP Independent Models:</strong> Refined, glamorous companions ideal for red-carpet events, executive suite dinners, and luxury hotel outcalls near DLF Mall of India.</li>
                <li><strong>Corporate Hostesses:</strong> Educated, articulate companions capable of accompanying business executives to formal dinners, international conferences, and corporate hospitality suites.</li>
                <li><strong>College Graduates &amp; Charming Models:</strong> Youthful, energetic companions residing near institutional belts such as Sector 125 (Amity University) and Sector 62.</li>
                <li><strong>Full-Night &amp; Weekend Companions:</strong> Dedicated companions available for extended retreats, weekend golf holidays at Jaypee Greens Resort, and unhurried relaxation.</li>
              </ul>
              <p>
                Whatever your companionship preference, our team guarantees transparent cash-on-delivery arrangements, verified real photographs, and prompt 20-minute dispatch across all 18 Noida sectors.
              </p>

              <h2 class="text-xl md:text-2xl font-black text-slate-900 mt-8 mb-3">Call Girl in Noida — 100% Real Photo Verified Doorstep Outcalls</h2>
              <p>
                When organizing companionship in Gautam Buddha Nagar, nothing rivals the comfort and safety of verified <strong><a href="/call/girl/in/noida/" class="text-rose-600 font-bold hover:underline">call girl in noida</a></strong> services. From executive suites at Radisson Blu Sector 18 to quiet private residences in Sector 137 along the Expressway, our models deliver punctual 20-minute arrival with zero advance token deposits. Browse our certified photo galleries, pick your preferred college model or elite hostess, and settle payment 100% in cash upon arrival.
              </p>

              <h2 class="text-xl md:text-2xl font-black text-slate-900 mt-8 mb-3">Escorts Service Noida — VIP 5-Star Corporate Hospitality</h2>
              <p>
                For corporate directors, multinational delegates, and business travelers visiting the tech hubs of Sector 62 and India Expo Mart, our <strong><a href="/" class="text-indigo-600 font-bold hover:underline">escorts service noida</a></strong> portal provides unmatched sophistication, fluent conversational etiquette, and discreet accompaniment for luxury dinners and overnight hotel stays.
              </p>

              <h3 class="text-lg font-black text-slate-900 mt-6 mb-2">2026 Official Cash-on-Delivery (COD) Tariff Matrix</h3>
              <div class="overflow-x-auto my-4">
                <table class="w-full text-left text-xs border-collapse border border-slate-200 bg-white rounded-xl">
                  <thead>
                    <tr class="bg-slate-100 font-bold text-slate-800">
                      <th class="p-2.5">Duration</th>
                      <th class="p-2.5">College VIP Models</th>
                      <th class="p-2.5">Corporate &amp; Air Hostess</th>
                      <th class="p-2.5">Russian &amp; Foreign Escorts</th>
                      <th class="p-2.5">Payment Terms</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-200 text-slate-600">
                    <tr>
                      <td class="p-2.5 font-bold text-slate-900">1 Hour (Quick Refresh)</td>
                      <td class="p-2.5">₹4,000 – ₹6,000</td>
                      <td class="p-2.5">₹7,000 – ₹9,000</td>
                      <td class="p-2.5">₹10,000 – ₹14,000</td>
                      <td class="p-2.5 font-bold text-emerald-700">100% Cash on Delivery</td>
                    </tr>
                    <tr>
                      <td class="p-2.5 font-bold text-slate-900">2 Hours (Relaxed Session)</td>
                      <td class="p-2.5">₹7,000 – ₹10,000</td>
                      <td class="p-2.5">₹11,000 – ₹14,000</td>
                      <td class="p-2.5">₹16,000 – ₹20,000</td>
                      <td class="p-2.5 font-bold text-emerald-700">100% Cash on Delivery</td>
                    </tr>
                    <tr>
                      <td class="p-2.5 font-bold text-slate-900">Full Night (Overnight 8–10 Hrs)</td>
                      <td class="p-2.5">₹15,000 – ₹22,000</td>
                      <td class="p-2.5">₹22,000 – ₹30,000</td>
                      <td class="p-2.5">₹35,000 – ₹50,000</td>
                      <td class="p-2.5 font-bold text-emerald-700">Zero Advance Token</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          <section class="max-w-5xl mx-auto my-8 bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm">
            <h3 class="text-lg font-black text-slate-900 mb-4">Browse All 18 Prime Noida &amp; NCR Sectors</h3>
            <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5 text-xs text-center font-bold">
              ${LOCALITIES.map(l => {
                const shortLocName = l.name
                  .replace(/\s*\(Gr Noida West\)/i, '')
                  .replace(/\s*\(Sector 37\)/i, '')
                  .trim();
                return `
                <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-amber-400 flex flex-col justify-between gap-2">
                  <a href="/call-girls/${l.slug}/" class="text-slate-900 hover:text-amber-700 flex flex-col items-center gap-1.5">
                    <img src="${getSectorThumb(l.slug)}" alt="Call Girls in ${l.name}" width="48" height="60" loading="lazy" decoding="async" class="w-12 h-14 rounded-lg object-cover object-top" />
                    <span class="truncate w-full">${l.name}</span>
                    <span class="text-[10px] text-rose-700 font-bold truncate w-full">Call Girls in ${shortLocName} →</span>
                  </a>
                  <a href="/area/${l.slug}/" class="w-full py-1 px-2 rounded-lg bg-white border border-amber-200 text-amber-800 hover:bg-amber-50 text-[10px] font-bold flex items-center justify-center gap-1">
                    <img src="${getSectorThumb(l.slug)}" alt="${shortLocName} Escorts Guide" width="16" height="16" loading="lazy" decoding="async" class="w-4 h-4 rounded-full object-cover object-top shrink-0" />
                    <span class="truncate">${shortLocName} Escorts Guide</span>
                  </a>
                </div>`;
              }).join('')}
            </div>

            <!-- Contextual Authority Callout to Master Noida Pages & 3000+ Word Deep Guides -->
            <div class="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
              <div class="p-4 rounded-xl bg-rose-50 border border-rose-200 flex items-start gap-3">
                <a href="/escorts-in-noida/" class="shrink-0">
                  <img src="${getPageThumb('/escorts-in-noida/')}" alt="Escorts in Noida" width="48" height="60" loading="lazy" decoding="async" class="w-12 h-15 rounded-lg object-cover object-top" />
                </a>
                <div>
                  <span class="text-[10px] font-black uppercase tracking-wider text-rose-800 bg-rose-200/80 px-2 py-0.5 rounded-full inline-block mb-1">Primary Money Hub</span>
                  <h4 class="font-black text-slate-900 text-sm mb-1"><a href="/escorts-in-noida/" class="hover:text-rose-600 hover:underline">Escorts in Noida</a></h4>
                  <p class="text-xs text-slate-600 mb-2">Master authority directory, 18 sector logistics, and genuine photo-verified models.</p>
                  <a href="/escorts-in-noida/" class="text-xs font-bold text-rose-700 hover:underline">Explore Escorts in Noida →</a>
                </div>
              </div>
              <div class="p-4 rounded-xl bg-pink-50 border border-pink-200 flex items-start gap-3">
                <a href="/call/girl/in/noida/" class="shrink-0">
                  <img src="${getPageThumb('/call/girl/in/noida/')}" alt="Call Girl in Noida" width="48" height="60" loading="lazy" decoding="async" class="w-12 h-15 rounded-lg object-cover object-top" />
                </a>
                <div>
                  <span class="text-[10px] font-black uppercase tracking-wider text-pink-800 bg-pink-200/80 px-2 py-0.5 rounded-full inline-block mb-1">Doorstep Outcalls</span>
                  <h4 class="font-black text-slate-900 text-sm mb-1"><a href="/call/girl/in/noida/" class="hover:text-pink-600 hover:underline">Call Girl in Noida</a></h4>
                  <p class="text-xs text-slate-600 mb-2">Verified 24/7 hotel doorstep service, transparent COD rates, zero advance token.</p>
                  <a href="/call/girl/in/noida/" class="text-xs font-bold text-pink-700 hover:underline">Explore Call Girl in Noida →</a>
                </div>
              </div>
              <div class="p-4 rounded-xl bg-indigo-50 border border-indigo-200 flex items-start gap-3">
                <a href="/" class="shrink-0">
                  <img src="${getPageThumb('/')}" alt="Escorts Service Noida" width="48" height="60" loading="lazy" decoding="async" class="w-12 h-15 rounded-lg object-cover object-top" />
                </a>
                <div>
                  <span class="text-[10px] font-black uppercase tracking-wider text-indigo-800 bg-indigo-200/80 px-2 py-0.5 rounded-full inline-block mb-1">VIP Corporate Hospitality</span>
                  <h4 class="font-black text-slate-900 text-sm mb-1"><a href="/" class="hover:text-indigo-600 hover:underline">Escorts Service Noida</a></h4>
                  <p class="text-xs text-slate-600 mb-2">Five-star executive companionship, air hostess models, and discrete hotel room visits.</p>
                  <a href="/" class="text-xs font-bold text-indigo-700 hover:underline">Explore Escorts Service Noida →</a>
                </div>
              </div>
              <div class="p-4 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-3">
                <a href="/blog/escorts-in-noida-vip-hotel-outcall-booking-guide-rates-safety/" class="shrink-0">
                  <img src="${getBlogThumb('escorts-in-noida-vip-hotel-outcall-booking-guide-rates-safety')}" alt="Noida Escorts VIP Guide" width="48" height="60" loading="lazy" decoding="async" class="w-12 h-15 rounded-lg object-cover object-top" />
                </a>
                <div>
                  <span class="text-[10px] font-black uppercase tracking-wider text-amber-800 bg-amber-200/80 px-2 py-0.5 rounded-full inline-block mb-1">2026 Deep Authority Guides</span>
                  <h4 class="font-black text-slate-900 text-sm mb-1"><a href="/blog/escorts-in-noida-vip-hotel-outcall-booking-guide-rates-safety/" class="hover:text-amber-700 hover:underline">Noida Escorts 3500+ Word VIP Guide</a></h4>
                  <p class="text-xs text-slate-600 mb-2">Hotel check-in protocols, anti-scam defense manual, realistic pricing tables.</p>
                  <a href="/blog/escorts-in-noida-vip-hotel-outcall-booking-guide-rates-safety/" class="text-xs font-bold text-amber-800 hover:underline">Read Deep Guide →</a>
                </div>
              </div>
            </div>
          </section>

          <section class="max-w-5xl mx-auto my-8 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h3 class="text-xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h3>
            <div class="space-y-3 text-xs sm:text-sm">
              <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h4 class="font-bold text-slate-900 mb-1">How can I safely book verified escorts in Noida hotels?</h4>
                <p class="text-slate-600">At Escorts Hub Noida, we operate under a strict photo-verified companion protocol. You browse verified profiles, choose your preferred companion, confirm the arrival details via direct call or WhatsApp at +91 8218125815, and welcome your companion directly in person at your luxury hotel room or private residence.</p>
              </div>
              <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h4 class="font-bold text-slate-900 mb-1">What is the average outcall arrival time to 5-star hotels in Noida Sector 18?</h4>
                <p class="text-slate-600">For major luxury hotels in Sector 18 (such as Radisson Blu, Mosaic Hotel, and Savoy Suites), outcall arrival time is typically 15 to 25 minutes. For properties along the Expressway, arrival is 20 to 35 minutes.</p>
              </div>
              <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h4 class="font-bold text-slate-900 mb-1">Which hotels in Noida permit verified guest visits and outcall companions?</h4>
                <p class="text-slate-600">Reputed luxury hotels across Noida—including Radisson Blu Sector 18, Crowne Plaza Greater Noida, Jaypee Greens Resort, and Sandal Suites—routinely accommodate registered adult guests provided visitors present a valid government-issued photo ID at reception.</p>
              </div>
              <div class="p-4 rounded-xl bg-slate-50 border border-slate-200">
                <h4 class="font-bold text-slate-900 mb-1">What payment methods are supported for companionship services in Noida?</h4>
                <p class="text-slate-600">Clients may settle payments directly in person upon the companion’s verified arrival. Peer-to-peer UPI or bank transfer may be completed upon mutual agreement in person.</p>
              </div>
            </div>
          </section>

          <section class="max-w-5xl mx-auto my-8 p-6 rounded-2xl bg-gradient-to-r from-amber-600 to-amber-500 text-slate-950 font-bold flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h4 class="text-lg font-black">Book Verified Escorts in Noida (24/7)</h4>
              <p class="text-xs text-slate-900 font-medium">100% Real photo verified models • 20-min hotel doorstep outcall • Complete privacy.</p>
            </div>
            <div class="flex items-center gap-2 shrink-0">
              <a href="tel:+918218125815" class="px-5 py-2.5 bg-slate-950 text-white rounded-xl text-xs font-black uppercase tracking-wider hover:bg-slate-900 transition-all">
                Call 8218125815
              </a>
              <a href="https://wa.me/918218125815?text=${encodeURIComponent('Hello Escorts Hub Noida! I want to book a verified companion.')}" class="px-5 py-2.5 bg-[#25D366] text-white rounded-xl text-xs font-black uppercase tracking-wider hover:bg-[#20bd5a] transition-all">
                WhatsApp VIP
              </a>
            </div>
          </section>
        </main>
      </div>
    `;
  } else if (route.isMasterNoidaHub) {
    preRenderedBody = `
      <div id="root">
        <main class="min-h-screen bg-[#f8fafc] text-[#0f172a] p-3 sm:p-4 md:p-8" style="font-family: 'Montserrat', system-ui, sans-serif;">
          <header class="max-w-7xl mx-auto mb-5 border-b border-slate-200 pb-4">
            <nav class="text-xs text-rose-700 mb-2.5 font-semibold">
              <a href="/" class="hover:underline">Home</a> &gt; 
              <span class="text-slate-900 font-bold">${route.h1.split(' — ')[0] || 'Escorts in Noida'}</span>
            </nav>
            <h1 class="text-2xl sm:text-3xl md:text-5xl font-black text-slate-900 mb-2 tracking-tight">${route.h1}</h1>
            <p class="text-xs sm:text-base md:text-lg text-slate-600 font-medium">${route.h2}</p>
            <div class="text-xs text-slate-500 mt-2">100% Real Photo Verified • 20-30 Min Hotel Outcalls • Helpline: <strong>${PHONE}</strong></div>
          </header>

          <!-- Featured Verified Companions (WebP Images + Exact Locality Alt Tags) -->
          ${buildFeaturedHomeGirlsStripHtml({ placement: 'top' })}

          ${buildMasterHubHtml({ variant: route.path, categories: CATEGORIES, localities: LOCALITIES, ads: CLASSIFIED_ADS, routeFaqs })}
        </main>
      </div>
    `;
  } else {
    preRenderedBody = buildRichInfoOrGuideHtml({
      route,
      localities: LOCALITIES,
      ads: CLASSIFIED_ADS,
      routeFaqs,
      currentDateDisplay: CURRENT_DATE_DISPLAY,
      topStripHtml: route.path === 'gallery' ? '' : buildFeaturedHomeGirlsStripHtml({ placement: 'top' })
    });
  }

  if (!route.isRedirectAlias) {
    const featuredBlock = route.isProfile ? `${buildFeaturedHomeGirlsStripHtml({ placement: 'bottom' })}\n` : '';
    preRenderedBody = preRenderedBody.replace('</main>', `${featuredBlock}${buildStaticFooterHtml()}\n        </main>`);
  }

  routeHtml = routeHtml.replace(/<div id="root">[\s\S]*?<\/body>/, `${preRenderedBody.trim()}\n  </body>`);

  fs.writeFileSync(path.join(routeDir, 'index.html'), routeHtml, 'utf8');
  count++;
});

console.log(`✓ Successfully pre-rendered ALL ${count} programmatic routes with semantic H1/H2, Schema LD+JSON, and full SEO body content!`);
