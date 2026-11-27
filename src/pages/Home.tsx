import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, 
  MapPin, 
  ShieldCheck, 
  ArrowRight, 
  Flame, 
  Heart, 
  UserCheck, 
  Users, 
  MessageCircle, 
  Phone,
  CheckCircle,
  Star,
  Clock,
  Lock,
  Building,
  Award,
  ChevronDown,
  Navigation
} from 'lucide-react';
import { 
  PORTAL_CATEGORIES, 
  NOIDA_LOCALITIES, 
  INITIAL_CLASSIFIED_ADS, 
  SAFETY_TIPS,
  ClassifiedAd 
} from '@/config/portalData';
import { BRAND, CONTACT } from '@/config/site';
import SEO from '@/components/common/SEO';
import { buildFullPageSchema } from '@/utils/schemaBuilder';
import NoidaSearchBar from '@/components/common/NoidaSearchBar';
import AdCard from '@/components/common/AdCard';
import LiveActivityToast from '@/components/common/LiveActivityToast';
import { getCategoryVisual, getRouteVisual, getSectorVisual } from '@/config/routeVisuals';
import SimilarKeywordsCloud from '@/components/common/SimilarKeywordsCloud';

const getCategoryIcon = (iconName: string) => {
  switch (iconName) {
    case 'Heart': return <Heart size={20} className="text-amber-500" />;
    case 'UserCheck': return <UserCheck size={20} className="text-emerald-500" />;
    case 'Users': return <Users size={20} className="text-indigo-500" />;
    case 'Flame': return <Flame size={20} className="text-rose-500" />;
    default: return <Sparkles size={20} className="text-amber-500" />;
  }
};

const ZONES = ['All NCR', 'Central Noida', 'Noida Expressway', 'Greater Noida', 'Ghaziabad NCR'] as const;

const HOME_KEYWORD_GROUPS = [
  {
    groupName: 'Core Local Searches',
    keywords: [
      'call girl noida',
      'escorts service noida',
      'call girl in noida',
      'noida call girl',
      'escorts in noida',
      'escort service in noida',
      'independent escorts noida',
      'russian escorts in noida'
    ]
  },
  {
    groupName: 'Hyperlocal Sector Hubs',
    keywords: [
      'sector 18 escorts noida',
      'sector 62 call girls noida',
      'sector 50 noida escorts',
      'noida expressway escorts',
      'pari chowk call girls',
      'noida extension escorts',
      'indirapuram escorts ghaziabad',
      'knowledge park escorts'
    ]
  },
  {
    groupName: 'Hotel Outcall Corridors',
    keywords: [
      'hotel outcall escorts in noida',
      'radisson blu noida escorts',
      'mosaic hotel call girls',
      'crowne plaza greater noida escorts',
      'jaypee greens golf resort outcall',
      '5 star hotel escorts noida',
      '24 hours room service escorts'
    ]
  },
  {
    groupName: 'Zero Advance & COD Terms',
    keywords: [
      'cash on delivery escorts noida',
      'zero advance escorts in noida',
      'no advance call girls noida',
      'genuine escorts in noida',
      '100% real photo escorts noida',
      'cheap call girls in noida',
      'verified doorstep outcall noida'
    ]
  }
];

export const Home: React.FC = () => {
  const [allAds, setAllAds] = useState<ClassifiedAd[]>(INITIAL_CLASSIFIED_ADS);
  const [filteredAds, setFilteredAds] = useState<ClassifiedAd[]>(INITIAL_CLASSIFIED_ADS);
  const [visibleCount, setVisibleCount] = useState<number>(18);
  const [activeZone, setActiveZone] = useState<string>('All NCR');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('noida_user_ads') || '[]');
      if (Array.isArray(stored) && stored.length > 0) {
        setAllAds([...stored, ...INITIAL_CLASSIFIED_ADS]);
        setFilteredAds([...stored, ...INITIAL_CLASSIFIED_ADS]);
      }
    } catch (e) {
      console.error(e);
    }

    const handleAdCreated = (e: Event) => {
      const customEvent = e as CustomEvent<ClassifiedAd>;
      if (customEvent.detail) {
        setAllAds((prev) => [customEvent.detail, ...prev.filter((a) => a.id !== customEvent.detail.id)]);
        setFilteredAds((prev) => [customEvent.detail, ...prev.filter((a) => a.id !== customEvent.detail.id)]);
      }
    };

    window.addEventListener('noida-ad-created', handleAdCreated);
    return () => {
      window.removeEventListener('noida-ad-created', handleAdCreated);
    };
  }, []);

  const handleZoneSelect = (zone: string) => {
    setActiveZone(zone);
    setVisibleCount(18);
    if (zone === 'All NCR') {
      setFilteredAds(allAds);
      return;
    }

    const matchingLocalitySlugs = NOIDA_LOCALITIES
      .filter((loc) => loc.zone === zone)
      .map((loc) => loc.slug);

    setFilteredAds(allAds.filter((ad) => matchingLocalitySlugs.includes(ad.localitySlug)));
  };

  const handleFilterChange = (category: string, locality: string, query: string, activeChips: string[] = []) => {
    let result = [...allAds];

    if (category && category !== 'all') {
      result = result.filter((ad) => ad.categorySlug === category);
    }
    if (locality && locality !== 'all') {
      result = result.filter((ad) => ad.localitySlug === locality);
    }
    if (query && query.trim() !== '') {
      const q = query.toLowerCase();
      result = result.filter(
        (ad) =>
          ad.title.toLowerCase().includes(q) ||
          ad.description.toLowerCase().includes(q) ||
          ad.services.some((s) => s.toLowerCase().includes(q))
      );
    }

    if (activeChips.includes('verified')) {
      result = result.filter((ad) => ad.isVerified);
    }
    if (activeChips.includes('online')) {
      result = result.filter((ad) => ad.isOnline);
    }
    if (activeChips.includes('outcall')) {
      result = result.filter((ad) => ad.services.some((s) => s.toLowerCase().includes('outcall')));
    }
    if (activeChips.includes('incall')) {
      result = result.filter((ad) => ad.services.some((s) => s.toLowerCase().includes('in-call') || s.toLowerCase().includes('incall')));
    }
    if (activeChips.includes('top-rated')) {
      result = result.filter((ad) => ad.rating >= 4.8);
    }

    setFilteredAds(result);
    setVisibleCount(18);
  };

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const homeFaqs = [
    {
      q: 'How can I safely book verified escorts in Noida hotels?',
      a: 'At Escorts Hub Noida, we operate under a strict photo-verified companion protocol. You browse verified profiles, choose your preferred companion, confirm the arrival details via direct call or WhatsApp at +91 8218125815, and welcome your companion directly in person at your luxury hotel room or private residence.'
    },
    {
      q: 'What is the average outcall arrival time to 5-star hotels in Noida Sector 18 and Expressway?',
      a: 'For major luxury hotels in Sector 18 (such as Radisson Blu, Mosaic Hotel, and Savoy Suites), outcall arrival time is typically 15 to 25 minutes. For properties along the Noida-Greater Noida Expressway (including Sandal Suites by Lemon Tree, Jaypee Greens Golf & Spa Resort, and Crowne Plaza Greater Noida), average travel time is 20 to 35 minutes depending on traffic on the DND Flyway or expressway.'
    },
    {
      q: 'Are all companion profiles on Escorts Hub Noida 100% photo verified?',
      a: 'Yes. Every companion listed on Escorts Hub Noida undergoes strict multi-point biometric ID verification and real-time photo matching before publication. We do not use commercial stock imagery or misleading web graphics. What you see on the profile card is the exact companion who arrives at your location.'
    },
    {
      q: 'Which hotels in Noida and NCR allow private guest visits and outcall companions?',
      a: 'Reputed luxury and 4-star/5-star business hotels across Noida—including Radisson Blu Sector 18, Crowne Plaza Greater Noida, Jaypee Greens Golf & Spa Resort, Fortune Sector 27, Mosaic Hotel Sector 18, and Savoy Suites—routinely accommodate registered adult guests provided visitors present a valid government-issued photo ID (Aadhaar Card, Passport, or Driving Licence) at the hotel reception in accordance with local hospitality regulations.'
    },
    {
      q: 'What sectors and areas across Noida and NCR are covered for 24/7 outcalls?',
      a: 'We provide comprehensive 24/7 doorstep companion outcall services across all 18 prime sectors and hubs: Sector 18, Sector 62 Electronic City, Sector 50, Sector 137 Expressway, Film City Sector 16, Sector 76 & 78, Jaypee Wish Town Sector 128, Sector 142 Advant Navis, Pari Chowk Greater Noida, Noida Extension (Gaur City), Knowledge Park, Indirapuram, Vaishali, Vasundhara, Crossings Republik, Kaushambi, Mayur Vihar, and Botanical Garden.'
    },
    {
      q: 'How is client privacy, anonymity, and confidentiality safeguarded?',
      a: 'Discretion is our foremost principle. We maintain zero call logs, zero marketing databases, and never share client telephone numbers or booking details with third parties. All WhatsApp interactions at +91 8218125815 are end-to-end encrypted, and our team adheres to complete nondisclosure agreements.'
    },
    {
      q: 'What payment methods are supported for companionship services in Noida?',
      a: 'Clients may settle payments directly in person upon the companion’s verified arrival. For corporate clients or travelers who prefer digital settlement, direct peer-to-peer UPI or bank transfer may be completed upon mutual agreement in person. No online prepayments or digital wallet transfers are ever required prior to meeting.'
    },
    {
      q: 'What should I do if a model arriving does not match her website photograph?',
      a: 'In the rare event of any discrepancy, you maintain full right of refusal at the door with zero financial liability or cancellation charge. Simply notify our central dispatcher immediately at +91 8218125815, and we will either dispatch an alternate verified companion or cancel the visit without hesitation.'
    }
  ];

  // Full Unified Schema JSON-LD for Homepage: LocalBusiness + Service + BreadcrumbList + FAQPage + Review + AggregateRating
  const homeSchema = buildFullPageSchema({
    pagePath: '/',
    pageName: 'Call Girl Noida | Escorts Service Noida — Real Photo COD',
    pageDescription: 'Premier verified portal for Call Girl Noida & 24/7 Escorts Service Noida featuring real photos and instant 5-star hotel outcalls across NCR.',
    pageType: 'CollectionPage',
    serviceName: 'Call Girl Noida & Escorts Service Noida',
    serviceDescription: 'Verified 24/7 Call Girl Noida & Escorts Service Noida outcall companionship across Sector 18, Sector 62, Sector 50, Noida Expressway, and Greater Noida.',
    areaServed: NOIDA_LOCALITIES.map((loc) => `${loc.name}, Noida NCR`),
    breadcrumbs: [{ name: 'Home', path: '/' }],
    faqs: homeFaqs.map((f) => ({ question: f.q, answer: f.a })),
    ratingValue: '4.9',
    reviewCount: '194',
    extraNodes: [
      {
        '@type': 'WebSite',
        '@id': 'https://wenoidaescorts.com/#website',
        url: 'https://wenoidaescorts.com/',
        name: 'Escorts Hub Noida',
        description: 'Premier verified directory for independent call girls, VIP models, and 24/7 hotel outcall companions in Noida & NCR.',
        publisher: { '@id': 'https://wenoidaescorts.com/#business' },
        inLanguage: 'en-IN'
      }
    ]
  });

  return (
    <div className="bg-[#f8fafc] min-h-screen text-[#0f172a]">
      
      {/* Real-Time Live Activity Toast */}
      <LiveActivityToast />

      {/* Primary Technical SEO Meta Tags (Capped strictly to <=60 chars) */}
      <SEO
        title="Call Girl Noida | Escorts Service Noida — Real Photo COD"
        description="Verified Call Girl Noida & Escorts Service Noida with real photos. Fast 20-min hotel outcall across Sector 18, 62 & Expressway. Cash on Delivery, zero advance!"
        schema={homeSchema}
        keywords="call girl noida, escorts service noida, call girl in noida, escorts in noida, noida call girl, noida escorts, escort service in noida, independent call girl noida, russian escorts noida, sector 18 call girls, sector 62 escorts, cash on delivery escorts noida"
      />

      {/* ── 1. HERO SECTION (Targeting Primary Keywords: "call girl noida" & "escorts service noida") ── */}
      <section className="relative overflow-hidden bg-slate-950 text-white pt-5 pb-7 sm:pt-10 sm:pb-12 px-3 sm:px-6 border-b border-amber-500/20">
        
        {/* Alluring Hot Model Background Image with Cinematic Vignette Overlay */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden select-none">
          <picture>
            <source media="(max-width: 768px)" srcSet="/images/hero-hot-model-bg-mobile.webp" type="image/webp" />
            <img
              src="/images/hero-hot-model-bg.webp"
              alt="VIP Escorts in Noida verified companions"
              width={1920}
              height={1080}
              className="w-full h-full object-cover object-center opacity-85 filter brightness-100 contrast-115 transform scale-105"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
          </picture>
          {/* Subtle luxury vignette preserving hot model visual visibility while maintaining WCAG AA contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/75 via-slate-950/25 to-slate-950/90" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(168,85,247,0.15),_transparent_75%)]" />
        </div>

        {/* Ambient Backlight Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-6xl mx-auto text-center z-10">
          
          {/* Top Radar & Trust Badge */}
          <div className="inline-flex items-center gap-1.5 mb-2.5 sm:mb-4 px-3 py-1 rounded-full border border-amber-500/40 bg-amber-500/10 backdrop-blur-md shadow-inner">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-[10px] sm:text-xs font-black uppercase tracking-wider sm:tracking-widest text-amber-300">
              Escorts Hub Noida • 24/7 Dispatch
            </span>
            <span className="text-[9px] sm:text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded-full border border-emerald-500/30">
              Live
            </span>
          </div>

          {/* EXACTLY ONE H1: Targets both "Call Girl Noida" & "Escorts Service Noida" */}
          <h1 className="font-black text-2xl sm:text-5xl md:text-6xl tracking-tight leading-tight mb-2.5 sm:mb-4 drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)]">
            Call Girl Noida &amp; Escorts Service Noida
          </h1>

          {/* Light-colored luxury glass card for subhead */}
          <div className="max-w-3xl mx-auto mb-3.5 sm:mb-5 p-3 sm:p-5 rounded-xl sm:rounded-2xl bg-white/95 backdrop-blur-md border border-amber-200/80 shadow-[0_8px_30px_rgba(0,0,0,0.18)] text-slate-800 text-center">
            <p className="text-[11px] sm:text-sm text-slate-800 leading-relaxed font-semibold">
              Verified Call Girl Noida &amp; 24/7 Escorts Service Noida with real photos near DLF Mall of India, Sector 18 Metro, Sector 62 &amp; Expressway. Zero advance COD outcalls.
            </p>
          </div>

          {/* Trust Chips Row — Strictly ONE single horizontal line (No vertical wrapping) */}
          <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto no-scrollbar py-1 px-1 mb-4 sm:mb-6 text-[10px] sm:text-xs font-semibold flex-nowrap w-full max-w-3xl mx-auto">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-700 text-slate-200 shrink-0 whitespace-nowrap shadow-sm">
              <ShieldCheck size={13} className="text-emerald-400 shrink-0" /> 100% Real Photos
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-700 text-slate-200 shrink-0 whitespace-nowrap shadow-sm">
              <Lock size={13} className="text-amber-400 shrink-0" /> 100% Privacy Verified
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-700 text-slate-200 shrink-0 whitespace-nowrap shadow-sm">
              <Clock size={13} className="text-sky-400 shrink-0" /> 20-Min Fast Outcall
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 border border-slate-700 text-slate-200 shrink-0 whitespace-nowrap shadow-sm">
              <CheckCircle size={13} className="text-emerald-400 shrink-0" /> Direct Hotel Outcall
            </span>
          </div>

          {/* Dual Call-to-Action Buttons (Side by Side Left-Right on Mobile) */}
          <div className="grid grid-cols-2 gap-2 sm:gap-4 max-w-xs sm:max-w-md mx-auto mb-8">
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 sm:px-6 sm:py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider shadow-md hover:scale-105 active:scale-95 transition-all min-h-[44px]"
            >
              <Phone size={15} />
              <span>Call Helpline</span>
            </a>

            <a
              href={`https://wa.me/918218125815?text=${encodeURIComponent('Hello Escorts Hub Noida! I want to book a verified companion in Noida Sector 18 / NCR.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 sm:px-6 sm:py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-md hover:scale-105 active:scale-95 transition-all min-h-[44px]"
            >
              <MessageCircle size={15} />
              <span>WhatsApp VIP</span>
            </a>
          </div>

          {/* Search & Filter Bar (Single search bar on page) */}
          <NoidaSearchBar onFilterChange={handleFilterChange} />
        </div>
      </section>

      {/* ── 2. PROFILE GRID (Photos First - Featured Verified Companions) ── */}
      <section className="py-10 sm:py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header with Zone Filter Tabs */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-7">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 shadow-sm shrink-0">
                <Flame size={22} />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
                  Featured Verified Companions in Noida
                </h2>
                <p className="text-xs text-slate-500">
                  100% Real photos & 24/7 doorstep hotel outcall across Noida & NCR
                </p>
              </div>
            </div>

            {/* NCR Region Zone Filter Pills */}
            <div className="flex items-center gap-1.5 flex-wrap">
              {ZONES.map((zone) => (
                <button
                  key={zone}
                  type="button"
                  onClick={() => handleZoneSelect(zone)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                    activeZone === zone
                      ? 'bg-amber-600 text-white border-amber-600 shadow-sm'
                      : 'bg-slate-100 text-slate-700 border-slate-200 hover:border-amber-400 hover:text-slate-900'
                  }`}
                >
                  {zone}
                </button>
              ))}
            </div>
          </div>

          {/* Profile Cards Grid (Optimized for Mobile/Slow Networks) */}
          {filteredAds.length === 0 ? (
            <div className="text-center py-12 bg-slate-50 rounded-2xl border border-slate-200 p-6">
              <p className="text-sm font-bold text-slate-800 mb-1">No profiles matched your current filter.</p>
              <p className="text-xs text-slate-500">Click "All NCR" or search another sector.</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-2 sm:gap-3 lg:gap-4">
                {filteredAds.slice(0, visibleCount).map((ad, idx) => (
                  <AdCard key={ad.id} ad={ad} featured={idx < 2} />
                ))}
              </div>

              {filteredAds.length > visibleCount && (
                <div className="text-center mt-8">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((prev) => prev + 18)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs sm:text-sm uppercase tracking-wider shadow-md hover:scale-105 active:scale-95 transition-all cursor-pointer"
                  >
                    <span>Load More Verified Models ({filteredAds.length - visibleCount} More)</span>
                    <ChevronDown size={16} />
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* ── 3. CATEGORY GRID (5 Silo Hubs - Now Below Photos) ───────── */}
      <section className="py-10 sm:py-14 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs font-black text-amber-600 uppercase tracking-widest block mb-1">
              Category Directory
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Explore Noida Companionship Silos
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-2">
              Browse our five verified companion categories across Noida, Greater Noida, and the NCR corridor.
            </p>
          </div>

          {/* Category Cards (Compact with Verified Visual Thumbnails) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 sm:gap-3">
            {PORTAL_CATEGORIES.map((cat) => {
              const vis = getCategoryVisual(cat.slug);
              return (
              <Link
                key={cat.id}
                to={`/${cat.slug}/`}
                className="group p-2.5 sm:p-3.5 rounded-xl bg-white border border-slate-200 hover:border-amber-500 hover:bg-amber-50/20 hover:shadow-md transition-all duration-200 flex flex-col justify-between active:scale-95"
              >
                <div>
                  <div className="flex items-center gap-2.5 mb-2">
                    <img
                      src={vis.image}
                      alt={vis.alt}
                      width={48}
                      height={60}
                      loading="lazy"
                      decoding="async"
                      className="w-11 h-14 rounded-lg object-cover object-top border border-amber-200 shrink-0 group-hover:scale-105 transition-transform"
                    />
                    <div className="w-7 h-7 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0">
                      {getCategoryIcon(cat.iconName)}
                    </div>
                  </div>
                  <h3 className="font-black text-xs sm:text-sm text-slate-900 group-hover:text-amber-700 transition-colors mb-1 line-clamp-1">
                    {cat.name}
                  </h3>
                  <p className="text-[10px] sm:text-[11px] text-slate-500 line-clamp-2 leading-relaxed mb-2">
                    {cat.tagline}
                  </p>
                </div>

                <div className="flex items-center justify-between text-[10px] sm:text-[11px] text-amber-700 font-bold pt-1.5 border-t border-slate-100">
                  <span>Browse</span>
                  <ArrowRight size={12} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 4. LOCALITY GRID (All 18 Prime Localities Linked) ─────── */}
      <section className="py-10 sm:py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-8">
            <span className="text-xs font-black text-amber-600 uppercase tracking-widest block mb-1">
              Hyperlocal NCR Footprint
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Verified Escorts Across All 18 Noida Sectors & NCR Hubs
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Select your hotel neighborhood or metro sector below for verified outcall companions arriving in 15 to 30 minutes.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5 sm:gap-3">
            {NOIDA_LOCALITIES.map((loc) => {
              const secVis = getSectorVisual(loc.slug);
              const shortLoc = loc.name
                .replace(/\s*\(Gr Noida West\)/i, '')
                .replace(/\s*\(Sector 37\)/i, '')
                .trim();
              return (
              <div
                key={loc.id}
                className="p-2.5 sm:p-3 rounded-2xl bg-slate-50 border border-slate-200 hover:border-amber-500 hover:shadow-md transition-all text-center flex flex-col justify-between"
              >
                <Link
                  to={`/call-girls/${loc.slug}/`}
                  className="group block cursor-pointer select-none active:scale-95 transition-transform"
                >
                  <img
                    src={secVis.image}
                    alt={`Call Girls in ${loc.name} - ${secVis.alt}`}
                    width={80}
                    height={104}
                    loading="lazy"
                    decoding="async"
                    className="w-14 h-18 mx-auto rounded-xl object-cover object-top border border-amber-200/80 mb-2 shadow-xs group-hover:scale-105 transition-transform"
                  />
                  <span className="text-xs sm:text-sm font-black text-slate-900 group-hover:text-amber-700 transition-colors block truncate">
                    {loc.name}
                  </span>
                  <span className="text-[10px] sm:text-[11px] font-bold text-rose-700 block mt-0.5 truncate">
                    Call Girls in {shortLoc} →
                  </span>
                  <span className="text-[10px] text-slate-500 line-clamp-1 mt-0.5">
                    {loc.landmark}
                  </span>
                </Link>
                <div className="mt-2 pt-2 border-t border-slate-200/80">
                  <Link
                    to={`/area/${loc.slug}/`}
                    className="w-full py-1.5 px-2 rounded-xl bg-white hover:bg-amber-50 border border-amber-200/90 hover:border-amber-400 text-[10px] sm:text-[11px] font-bold text-amber-800 transition-colors flex items-center justify-center gap-1.5 min-h-[34px] active:scale-95"
                    title={`${shortLoc} Escorts Guide`}
                  >
                    <img
                      src={secVis.image}
                      alt={`${shortLoc} Escorts Guide`}
                      width={16}
                      height={16}
                      loading="lazy"
                      decoding="async"
                      className="w-4 h-4 rounded-full object-cover object-top shrink-0"
                    />
                    <span className="truncate">{shortLoc} Escorts Guide</span>
                  </Link>
                </div>
              </div>
              );
            })}
          </div>

          <div className="mt-8 p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-amber-500/15 via-rose-500/10 to-amber-500/5 border border-amber-500/30 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 text-left">
              <img
                src={getRouteVisual('/escorts-in-noida/').image}
                alt="Escorts in Noida Master Hub"
                width={64}
                height={80}
                loading="lazy"
                decoding="async"
                className="w-14 h-18 rounded-xl object-cover object-top border border-amber-300 shrink-0 shadow-xs"
              />
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-500/20 text-amber-900 text-[11px] font-black uppercase tracking-wider">
                  ★ Noida Authority Pillar
                </div>
                <h3 className="text-sm sm:text-lg font-black text-slate-900">
                  Escorts in Noida — Master Authority Directory &amp; All 18 Sector Guides
                </h3>
                <p className="text-xs text-slate-600 max-w-2xl leading-relaxed">
                  Access our central Noida escort service directory featuring all 18 sector guides, 5 companion categories, COD verification, and 24/7 outcall rates.
                </p>
              </div>
            </div>
            <Link
              to="/escorts-in-noida/"
              className="shrink-0 w-full md:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-sm hover:scale-105 active:scale-95"
            >
              <img src={getRouteVisual('/call/girl/in/noida/').image} alt="Call Girl in Noida Hub" width={22} height={22} loading="lazy" decoding="async" className="w-5 h-5 rounded-full object-cover object-top" />
              <span>Explore Noida Hub</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="text-center mt-6">
            <Link
              to="/noida-areas/"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-200 text-xs font-bold text-amber-800 hover:bg-amber-100 transition-colors"
            >
              <img src={getRouteVisual('/noida-areas/').image} alt="Noida 18 Areas" width={22} height={22} loading="lazy" decoding="async" className="w-5 h-5 rounded-full object-cover object-top" />
              <Navigation size={13} /> View Comprehensive Noida &amp; NCR Sector Index with Metro Stations
            </Link>
          </div>
        </div>
      </section>

      {/* ── 5. TRUST, SAFETY & VERIFICATION SECTION ───────────────── */}
      <section className="py-12 sm:py-16 bg-slate-900 text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="max-w-3xl mx-auto text-center mb-10">
            <span className="text-xs font-black text-amber-400 uppercase tracking-widest block mb-2 flex items-center justify-center gap-1.5">
              <ShieldCheck size={18} /> Safety & Authenticity Protocols
            </span>
            <h2 className="text-2xl sm:text-4xl font-black mb-3">
              Verified Companion Safety Guarantee in Noida
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              We eliminate online scams completely. Enjoy verified 24/7 hotel outcall companions with real photographs and complete privacy.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SAFETY_TIPS.map((tip, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-800/90 border border-slate-700 shadow-md space-y-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 text-sm font-black">
                  0{idx + 1}
                </div>
                <h3 className="font-bold text-sm sm:text-base text-white">{tip.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 p-6 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Award size={32} className="text-amber-400 shrink-0" />
              <div>
                <h4 className="font-bold text-sm sm:text-base text-amber-300">100% Genuine Physical Meeting Protocol</h4>
                <p className="text-xs text-slate-300">Direct door arrival to your luxury hotel room or suite. No middleman deductions or fake online profiles.</p>
              </div>
            </div>
            <a
              href={CONTACT.phoneHref}
              className="shrink-0 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs uppercase tracking-wider transition-all min-h-[48px] flex items-center"
            >
              Verify on Call: {CONTACT.phoneDisplay}
            </a>
          </div>
        </div>
      </section>

      {/* ── 6. COMPREHENSIVE 1,200+ WORDS EDITORIAL CONTENT ───────── */}
      <section className="py-12 sm:py-16 bg-white border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="prose prose-slate max-w-none space-y-8 text-slate-700 text-sm sm:text-base leading-relaxed">
            
            {/* Header & Overview */}
            <div>
              <span className="text-xs font-black text-amber-600 uppercase tracking-widest block mb-1">
                Call Girl Noida &amp; Premier Escorts Service Noida
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mb-4">
                The Definitive Guide to Booking Call Girl Noida &amp; Escorts Service Noida
              </h2>
              <p>
                Noida, one of India's fastest-growing planned industrial and commercial hubs in the National Capital Region (NCR), is home to world-class corporate parks, multinational tech headquarters, and premier luxury hospitality destinations. Whether you are an executive visiting the multinational IT corridors of Sector 62 and Advant Navis on the Expressway, attending an international symposium at the India Expo Mart in Greater Noida, or staying near DLF Mall of India and Sector 18, Escorts Hub Noida delivers the most trusted <strong>Call Girl Noida</strong> and <strong>Escorts Service Noida</strong> experience in NCR.
              </p>
              <p>
                Our directory features strictly verified independent call girls, high-profile college companions, air hostess models, and elite corporate escorts available for 24/7 doorstep hotel outcall appointments. Explore our dedicated <Link to="/call/girl/in/noida/" className="text-rose-600 font-bold hover:underline">Call Girl in Noida</Link> portal or browse sector guides below with 100% real-photo Cash on Delivery guarantees.
              </p>
              <div className="not-prose grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <Link to="/call/girl/in/noida/" className="flex items-center gap-3 p-3 rounded-xl bg-rose-50/70 border border-rose-200 hover:border-rose-400 transition-all">
                  <img src={getRouteVisual('/call/girl/in/noida/').image} alt="Call Girl in Noida" width={40} height={48} loading="lazy" decoding="async" className="w-10 h-12 rounded-lg object-cover object-top shrink-0" />
                  <span className="text-xs sm:text-sm font-black text-rose-800">Call Girl in Noida Portal →</span>
                </Link>
                <Link to="/escorts-in-noida/" className="flex items-center gap-3 p-3 rounded-xl bg-amber-50/70 border border-amber-200 hover:border-amber-400 transition-all">
                  <img src={getRouteVisual('/escorts-in-noida/').image} alt="Escorts in Noida Hub" width={40} height={48} loading="lazy" decoding="async" className="w-10 h-12 rounded-lg object-cover object-top shrink-0" />
                  <span className="text-xs sm:text-sm font-black text-amber-800">Escorts in Noida Master Hub →</span>
                </Link>
                <Link to="/noida-escorts/" className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-amber-400 transition-all">
                  <img src={getRouteVisual('/noida-escorts/').image} alt="Noida Escorts Rate List" width={40} height={48} loading="lazy" decoding="async" className="w-10 h-12 rounded-lg object-cover object-top shrink-0" />
                  <span className="text-xs sm:text-sm font-black text-slate-900">2026 Price List &amp; Booking Guide →</span>
                </Link>
              </div>
            </div>

            {/* 5-Star Hotel Outcall Protocols */}
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-3 flex items-center gap-2">
                <Building size={22} className="text-amber-600" />
                24/7 Hotel Outcall Protocols for Noida's Premier Hospitality Destinations
              </h3>
              <p>
                The cornerstone of a seamless companionship experience is hotel outcall convenience. Noida boasts an array of prestigious 4-star and 5-star properties designed to accommodate discerning international business executives and domestic travelers. Our companions routinely fulfill doorstep outcall appointments across all premier hotels, including:
              </p>
              <ul className="list-disc pl-5 space-y-2 mt-3">
                <li>
                  <strong>Radisson Blu Hotel Noida (Sector 18):</strong> Located in the pulsating commercial heart of Noida opposite Gardens Galleria and DLF Mall of India, offering exceptional dining, executive suites, and prompt 15-minute outcall arrival times.
                </li>
                <li>
                  <strong>Crowne Plaza Greater Noida:</strong> A sprawling 5-star luxury retreat near Surajpur and Knowledge Park, ideal for attendees of international expos and exhibitions at the India Expo Mart.
                </li>
                <li>
                  <strong>Jaypee Greens Golf & Spa Resort (Greater Noida):</strong> An opulent golf-facing sanctuary surrounded by lush greens, offering unmatched privacy and peaceful rendezvous suites.
                </li>
                <li>
                  <strong>Mosaic Hotel (Sector 18):</strong> A boutique luxury hotel in close proximity to the Sector 18 Metro Station Gate 2 and Atta Market, favored for rapid outcall dispatch and central convenience.
                </li>
                <li>
                  <strong>Savoy Suites & Sandal Suites by Lemon Tree (Expressway):</strong> Prime executive residences on the Noida-Greater Noida Expressway near Sector 137 and Sector 142, catering to corporate leaders and IT specialists.
                </li>
              </ul>
              <p className="mt-3">
                When booking an outcall to your hotel, simply provide your hotel name, room number, and preferred arrival window. In accordance with standard hotel security and hospitality norms across Uttar Pradesh, all companions carry government-approved identification cards to ensure effortless check-in and room access.
              </p>
            </div>

            {/* Verified Outcall Protocol */}
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-3 flex items-center gap-2">
                <Lock size={22} className="text-amber-600" />
                Verified Companion Protocol: How We Shield Clients from Digital Scams
              </h3>
              <p>
                The digital adult companionship landscape is unfortunately plagued by predatory scam operations that publish misleading stock pictures or unverified profiles. Once an unsuspecting client contacts them, they often encounter impersonators or middlemen.
              </p>
              <p>
                At Escorts Hub Noida, we enforce a strict photo-verification and direct communication protocol across all 100 active profiles. We provide genuine photographs, accurate descriptions, and transparent hotel outcall coordination. Clients greet their chosen companion face-to-face in the privacy of their hotel room, guaranteeing 100% peace of mind, authentic service, and total satisfaction.
              </p>
            </div>

            {/* Hyperlocal Sector Breakdown */}
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-3 flex items-center gap-2">
                <MapPin size={22} className="text-amber-600" />
                Hyperlocal Sector Coverage: From Central Noida to Greater Noida & Ghaziabad
              </h3>
              <p>
                Noida's distinct urban grid structure allows for organized, prompt outcall fulfillment. We have stationed verified models and independent escorts within proximity to major transit arteries, guaranteeing arrival times between 15 to 30 minutes across all four NCR zones:
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <h4 className="font-bold text-slate-900 mb-1">Central Noida & Film City</h4>
                  <p className="text-xs text-slate-600">
                    Covering Sector 18, Sector 15/16 Film City, Sector 50, Sector 76/78, and the Botanical Garden Metro interchange (Blue Line and Magenta Line junction). Rapid outcall dispatch to DLF Mall of India, Wave One, and Atta Market.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <h4 className="font-bold text-slate-900 mb-1">Noida Expressway Corridor</h4>
                  <p className="text-xs text-slate-600">
                    Spanning Sector 137, Sector 128 (Jaypee Wish Town & Sultanpur), and Sector 142 (Advant Navis Business Park). Home to major multinational corporate campuses and contemporary serviced hotel suites.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <h4 className="font-bold text-slate-900 mb-1">Greater Noida & Knowledge Park</h4>
                  <p className="text-xs text-slate-600">
                    Covering Pari Chowk, Alpha 1, Ansal Plaza, Knowledge Park, India Expo Mart, and Noida Extension (Gaur City / Char Murti). Outcall coverage for grand resort retreats and academic conferences.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
                  <h4 className="font-bold text-slate-900 mb-1">Ghaziabad NCR & Trans-Hindon</h4>
                  <p className="text-xs text-slate-600">
                    Serving Indirapuram (Shipra Mall, Habitat Centre), Vaishali (Max Hospital & Metro), Vasundhara, Crossings Republik (NH-24), and Kaushambi border near Anand Vihar ISBT.
                  </p>
                </div>
              </div>
            </div>

            {/* Discretion & Privacy Assurance */}
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-3 flex items-center gap-2">
                <ShieldCheck size={22} className="text-amber-600" />
                Uncompromising Confidentiality, Discretion & Safe Dating Standards
              </h3>
              <p>
                We understand that privacy is paramount for high-profile business professionals, government dignitaries, and international travelers. Escorts Hub Noida adheres to strict data privacy measures: we do not maintain client phone databases, marketing mailing lists, or shared communication logs. All calls to +91 8218125815 and WhatsApp messages are treated with utmost confidentiality and purged regularly.
              </p>
              <p>
                Furthermore, all companions registered with our platform undergo regular health screenings and practice strict personal hygiene protocols, ensuring every rendezvous is safe, respectful, and fulfilling.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6b. POPULAR SEARCHES & SIMILAR KEYWORD CLUSTERS ───────── */}
      <section className="py-10 bg-[#f8fafc]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <SimilarKeywordsCloud
            localityName="Noida & NCR"
            categorySlug="call-girls"
            categoryName="Escorts in Noida"
            customGroups={HOME_KEYWORD_GROUPS}
          />
        </div>
      </section>

      {/* ── 7. FAQ SECTION (With FAQPage Schema Integration) ───────── */}
      <section className="py-12 sm:py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-black text-amber-600 uppercase tracking-widest block mb-1">
              Frequently Asked Questions
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              Everything You Need to Know About Escorts in Noida
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-2">
              Clear, transparent answers regarding booking procedures, outcall timing, payment safety, and hotel discretion.
            </p>
          </div>

          <div className="space-y-3.5">
            {homeFaqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm"
              >
                <h3 className="px-5 py-3.5 font-bold text-sm sm:text-base text-slate-900 bg-slate-50/70">
                  {faq.q}
                </h3>
                <div className="px-5 pb-4 pt-2 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 block">
                  {faq.a}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 8. FINAL DUAL CALL-TO-ACTION SECTION ──────────────────── */}
      <section className="py-12 sm:py-16 bg-gradient-to-r from-slate-950 via-slate-900 to-amber-950 text-white shadow-xl relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-4 text-center relative z-10">
          <span className="text-amber-400 font-black text-xs tracking-widest uppercase mb-2 block">
            Instant 24/7 Outcall Reservation
          </span>
          <h2 className="text-2xl sm:text-4xl font-black mb-4">
            Connect with Verified Companions in Noida Today
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto mb-8 font-normal leading-relaxed">
            Fast 20-minute doorstep arrival to your hotel room or private suite across Sector 18, Sector 62, Noida Expressway, Greater Noida, and Indirapuram with discreet 24/7 hotel outcall service.
          </p>

          <div className="grid grid-cols-2 gap-2 sm:gap-4 max-w-xs sm:max-w-md mx-auto">
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 sm:px-6 sm:py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider shadow-md hover:scale-105 active:scale-95 transition-all min-h-[44px]"
            >
              <Phone size={15} />
              <span>Call Helpline</span>
            </a>

            <a
              href={`https://wa.me/918218125815?text=${encodeURIComponent('Hello Escorts Hub Noida! I would like to book a verified companion in Noida Sector 18 / NCR.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 sm:px-6 sm:py-3.5 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-md hover:scale-105 active:scale-95 transition-all min-h-[44px]"
            >
              <MessageCircle size={15} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
