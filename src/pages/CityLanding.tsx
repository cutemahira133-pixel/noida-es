import React, { useState } from 'react';
import { useParams, Link, Navigate, useLocation } from 'react-router-dom';
import { 
  MapPin, 
  Clock, 
  Phone, 
  Sparkles, 
  CheckCircle2, 
  MessageCircle, 
  ShieldCheck, 
  Star, 
  HelpCircle, 
  ChevronDown, 
  Hotel, 
  Navigation, 
  Flame, 
  ArrowRight,
  ChevronRight,
  Shield,
  CreditCard
} from 'lucide-react';
import { BRAND, CONTACT } from '@/config/site';
import { NOIDA_AREAS_DATA, getNoidaAreaDetail, getAllAreaKeywords } from '@/data/noidaAreasData';
import { INITIAL_CLASSIFIED_ADS } from '@/config/portalData';
import AdCard from '@/components/common/AdCard';
import { buildFullPageSchema } from '@/utils/schemaBuilder';
import SEO from '@/components/common/SEO';
import SimilarKeywordsCloud from '@/components/common/SimilarKeywordsCloud';
import NotFoundPage from '@/pages/NotFoundPage';
import { isScannerJunkPath } from '@/utils/smartNotFound';
import { getSectorVisual } from '@/config/routeVisuals';

export const CityLanding: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const { pathname } = useLocation();
  const area = slug ? getNoidaAreaDetail(slug) : undefined;
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  if (!area) {
    if (isScannerJunkPath(pathname)) {
      return <NotFoundPage />;
    }
    return <Navigate to="/" replace />;
  }

  // Filter verified classified ads for this locality
  const localAds = INITIAL_CLASSIFIED_ADS.filter(ad => ad.localitySlug === area.slug);

  const shortAreaName = area.name
    .replace(/\s*\(Gr Noida West\)/i, '')
    .replace(/\s*\(Sector 37\)/i, '')
    .trim();
  const rawAreaTitle = `${shortAreaName} Escorts Guide | Hotels & COD Manual`;
  const areaMetaTitle = rawAreaTitle.length > 63
    ? `${shortAreaName} Escorts Guide | Hotels & COD`
    : rawAreaTitle;
  const areaH1 = `${area.name} Escorts Guide`;
  const shortMetro = area.metro.split('(')[0].trim();
  const areaDescCandidates = [
    `Complete ${shortAreaName} escorts guide covering ${area.hotels[0]?.name || area.landmarks[0]}, ${shortMetro}, local tariffs & 20-min COD outcall. Call 8218125815.`,
    `Complete ${shortAreaName} escorts guide covering ${area.hotels[0]?.name || area.landmarks[0]}, ${shortMetro}, local tariffs & 20-min zero-advance COD outcall.`,
    `Complete ${shortAreaName} escorts guide covering ${area.hotels[0]?.name || area.landmarks[0]}, hotel check-in rules, rates & 20-min COD outcall. Call 8218125815.`,
  ];
  const areaMetaDescription =
    areaDescCandidates.find((d) => d.length <= 158) ||
    `${areaDescCandidates[areaDescCandidates.length - 1].slice(0, 155).replace(/\s+\S*$/, '').replace(/[,;:.&\s]+$/, '')}.`;

  const schema = buildFullPageSchema({
    pagePath: `/area/${area.slug}/`,
    pageName: areaMetaTitle,
    pageDescription: areaMetaDescription,
    pageType: 'CollectionPage',
    serviceName: areaH1,
    serviceDescription: areaMetaDescription,
    areaServed: [area.name, 'Noida NCR'],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Noida Areas', path: '/noida-areas/' },
      { name: area.name, path: `/area/${area.slug}/` },
    ],
    faqs: area.faqs,
    ratingValue: '4.9',
    reviewCount: '128',
  });

  return (
    <div className="bg-[#f8fafc] min-h-screen text-[#0f172a] font-sans pb-20">
      <SEO
        title={areaMetaTitle}
        description={areaMetaDescription}
        schema={schema}
        keywords={getAllAreaKeywords(area).join(', ')}
      />

      {/* Top Breadcrumb Nav */}
      <div className="bg-slate-100/80 border-b border-slate-200 py-3">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-slate-500 font-medium">
            <Link to="/" className="hover:text-rose-600 transition-colors">Home</Link>
            <ChevronRight size={12} />
            <Link to="/noida-areas/" className="hover:text-rose-600 transition-colors">Noida Areas</Link>
            <ChevronRight size={12} />
            <span className="text-rose-600 font-bold">{area.name}</span>
          </nav>
        </div>
      </div>

      {/* Hero Header */}
      <div className="relative pt-4 pb-6 sm:pt-8 sm:pb-10 px-3 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-b from-slate-100 via-white to-[#f8fafc] border-b border-slate-200">
        <div className="max-w-6xl mx-auto relative z-10">
          
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 mb-2.5 sm:mb-4">
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 sm:py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-[10px] sm:text-xs font-bold uppercase tracking-wider">
              <MapPin size={12} className="text-rose-600" /> {area.zone} • {area.name}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 sm:py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] sm:text-xs font-bold">
              <ShieldCheck size={12} className="text-emerald-600" /> Real Photos
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 sm:py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[10px] sm:text-xs font-bold">
              <Clock size={12} className="text-amber-600" /> {area.eta}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-slate-900 mb-2 sm:mb-4 leading-tight tracking-tight">
            {areaH1}
          </h1>

          <p className="text-xs sm:text-base text-slate-600 max-w-3xl mb-3 sm:mb-6 leading-relaxed line-clamp-2 sm:line-clamp-none">
            {area.overview[0]}
          </p>

          <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3">
            <a
              href={`${CONTACT.whatsapp1Href}?text=${encodeURIComponent(`Hello ${BRAND.name}, I want to book a verified companion in ${area.name}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2.5 sm:px-6 sm:py-3 min-h-[42px] bg-gradient-to-r from-rose-600 via-rose-700 to-indigo-700 text-white font-bold uppercase tracking-wider text-[11px] sm:text-xs rounded-xl shadow-md hover:brightness-110 transition-transform flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <MessageCircle size={15} /> <span>WhatsApp ({area.eta})</span>
            </a>
            <a
              href={CONTACT.phoneHref}
              className="px-3 py-2.5 sm:px-6 sm:py-3 min-h-[42px] bg-white border border-slate-300 text-slate-900 font-bold uppercase tracking-wider text-[11px] sm:text-xs rounded-xl flex items-center justify-center gap-1.5 hover:bg-slate-50 transition-colors shadow-sm cursor-pointer"
            >
              <Phone size={15} className="text-rose-600" />
              <span>Call Hotline</span>
            </a>
          </div>

          {/* Quick Metrics Strip */}
          <div className="hidden sm:grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3 mt-5 pt-4 border-t border-slate-200/80">
            <div className="p-3 bg-white border border-slate-200 rounded-xl">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Outcall Speed</span>
              <span className="text-sm sm:text-base font-black text-slate-900">{area.eta}</span>
            </div>
            <div className="p-3 bg-white border border-slate-200 rounded-xl">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Nearest Metro</span>
              <span className="text-xs sm:text-sm font-bold text-slate-900 truncate block">{area.metro.split('(')[0]}</span>
            </div>
            <div className="p-3 bg-white border border-slate-200 rounded-xl">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Active Verified Models</span>
              <span className="text-sm sm:text-base font-black text-emerald-600">{localAds.length} Profiles Available</span>
            </div>
            <div className="p-3 bg-white border border-slate-200 rounded-xl">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Payment Policy</span>
              <span className="text-sm sm:text-base font-black text-indigo-600">Zero Advance (COD)</span>
            </div>
          </div>

        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-12">

        {/* 1. Verified Model Classifieds for this Area */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-600 uppercase tracking-wider mb-1">
                <Flame size={14} /> 100% Real Photo Verified
              </div>
              <h2 className="text-xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Verified Companions in {area.name}
              </h2>
            </div>
            <a
              href={`${CONTACT.whatsapp1Href}?text=${encodeURIComponent(`Hello ${BRAND.name}, please share currently active profiles in ${area.name}.`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-sm transition-colors"
            >
              <MessageCircle size={14} /> Live WhatsApp Catalog
            </a>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3">
            {localAds.map((ad, idx) => (
              <AdCard key={ad.id} ad={ad} featured={idx < 2} />
            ))}
          </div>
        </section>

        {/* 2. Detailed Localized Content Narrative */}
        <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-2">
              Executive Companion &amp; Outcall Guide for {area.name}
            </h2>
            <p className="text-xs text-slate-500">
              Verified local information, transit nodes, and high-profile hospitality standards across {area.name}, Noida.
            </p>
          </div>

          <div className="prose prose-slate max-w-none text-slate-600 text-sm sm:text-base leading-relaxed space-y-4">
            {area.overview.slice(1).map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Navigation size={16} className="text-rose-600" /> Transit &amp; Landmarks
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong>Metro Hub:</strong> {area.metro}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong>Key Waypoints:</strong> {area.landmarks.join(', ')}
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                <strong>Travel Time:</strong> {area.driveTime} ({area.eta} doorstep dispatch).
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-rose-50/50 border border-rose-200 space-y-2">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <ShieldCheck size={16} className="text-emerald-600" /> Strict Zero-Advance Guarantee
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                {area.discretionNotice}
              </p>
              <p className="text-xs text-rose-700 font-bold">
                ✓ Pay 100% in cash directly to your companion upon arrival at your room door.
              </p>
            </div>
          </div>
        </section>

        {/* 3. Recommended 4-Star & 5-Star Hotels for Outcalls */}
        <section>
          <div className="mb-6">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1">
              <Hotel size={14} /> Luxury Outcall Hospitality
            </div>
            <h2 className="text-xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Recommended 4-Star &amp; 5-Star Hotels in {area.name}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              {area.hotelOutcallGuide}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {area.hotels.map((h, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2 hover:border-indigo-400 transition-colors">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                    {h.stars}
                  </span>
                  <div className="flex text-amber-500">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={12} fill="currentColor" />
                    ))}
                  </div>
                </div>
                <h3 className="text-base font-bold text-slate-900 pt-1">{h.name}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{h.notes}</p>
                <div className="pt-2 text-[11px] text-emerald-600 font-bold">
                  ✓ Doorstep Outcall ETA: {area.eta}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 4. Transparent Rates & Session Formats */}
        <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm space-y-6">
          <div>
            <span className="text-xs font-bold text-rose-600 uppercase tracking-wider block mb-1">Honest &amp; Clear Pricing</span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Transparent Session Rates in {area.name}
            </h2>
            <p className="text-xs text-slate-500 mt-1">
              No hidden room protection tokens, no advance payments, and zero surprise fees.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {area.pricing.map((p, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <span className="text-xs font-bold text-rose-600 uppercase tracking-wider block">{p.tier}</span>
                <div className="text-2xl font-black text-slate-900">{p.rate}</div>
                <span className="text-xs font-bold text-slate-700 block">{p.duration}</span>
                <p className="text-xs text-slate-500 pt-2 border-t border-slate-200 leading-relaxed">{p.includes}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Client Reviews for this Sector */}
        <section>
          <div className="mb-6">
            <span className="text-xs font-bold text-amber-600 uppercase tracking-wider block mb-1">Authentic Client Feedback</span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Recent Client Reviews in {area.name}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {area.reviews.map((rev, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-bold text-sm text-slate-900">{rev.clientName}</h3>
                    <span className="text-xs text-slate-500">{rev.hotelOrLocation}</span>
                  </div>
                  <div className="flex text-amber-500">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" />
                    ))}
                  </div>
                </div>
                <p className="text-xs sm:text-sm text-slate-600 italic leading-relaxed">
                  "{rev.reviewText}"
                </p>
                <div className="text-[10px] text-slate-400 pt-2 border-t border-slate-100 flex items-center justify-between">
                  <span>Verified Hotel Outcall</span>
                  <span>{rev.date}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Popular Searches & Similar Keyword Cloud */}
        <SimilarKeywordsCloud area={area} />

        {/* 7. Localized FAQ Accordion */}
        <section>
          <div className="flex items-center gap-2 mb-6">
            <HelpCircle size={22} className="text-rose-600" />
            <h2 className="text-xl sm:text-2xl font-black text-slate-900">
              Frequently Asked Questions in {area.name}
            </h2>
          </div>

          <div className="space-y-3">
            {area.faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm"
              >
                <h3 className="p-5 pb-3 font-bold text-sm text-slate-900 bg-slate-50/60">
                  {faq.question}
                </h3>
                <div className="px-5 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3 block">
                  {faq.answer}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 7. Nearby Noida Areas Cross-Linking Mesh */}
        <section className="p-4 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm space-y-4">
          <h3 className="text-sm sm:text-base font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <MapPin size={16} className="text-rose-600 shrink-0" />
            Explore Neighboring Noida &amp; NCR Escorts Guides:
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 text-xs">
            {area.adjacentSectors.map((adj, idx) => {
              const adjVis = getSectorVisual(adj.slug);
              return (
              <Link
                key={idx}
                to={`/area/${adj.slug}/`}
                className="p-2.5 sm:p-3 rounded-xl bg-slate-50 border border-slate-200 hover:border-rose-400 text-slate-700 hover:text-rose-600 transition-colors group flex items-center justify-between gap-2 font-semibold min-h-[52px]"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <img
                    src={adjVis.image}
                    alt={`${adj.name} companions`}
                    width={36}
                    height={44}
                    loading="lazy"
                    decoding="async"
                    className="w-9 h-11 rounded-lg object-cover object-top shrink-0 border border-slate-200"
                  />
                  <span className="truncate">{adj.name}</span>
                </span>
                <ArrowRight size={12} className="text-slate-400 group-hover:text-rose-600 shrink-0" />
              </Link>
              );
            })}
          </div>
        </section>

      </div>
    </div>
  );
};

export default CityLanding;
