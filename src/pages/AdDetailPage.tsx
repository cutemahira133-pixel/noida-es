import React, { useState, useEffect } from 'react';
import { useParams, Link, Navigate, useLocation } from 'react-router-dom';
import {
  Phone,
  MessageCircle,
  ShieldCheck,
  MapPin,
  Star,
  Clock,
  CheckCircle2,
  ChevronRight,
  AlertTriangle,
  Sparkles,
  TrainFront,
  Building2,
  UserCheck,
  HelpCircle,
  MessageSquareQuote
} from 'lucide-react';
import {
  INITIAL_CLASSIFIED_ADS,
  PORTAL_CATEGORIES,
  getAdsByCategoryAndLocality,
  ClassifiedAd
} from '@/config/portalData';
import { BRAND, CONTACT } from '@/config/site';
import SEO from '@/components/common/SEO';
import { AdCard } from '@/components/common/AdCard';
import NotFoundPage from '@/pages/NotFoundPage';
import { isScannerJunkPath } from '@/utils/smartNotFound';
import { buildFullPageSchema } from '@/utils/schemaBuilder';

const AdDetailPage: React.FC = () => {
  const { category, locality, slug } = useParams<{
    category: string;
    locality: string;
    slug: string;
  }>();
  const { pathname } = useLocation();

  const ad: ClassifiedAd | undefined = INITIAL_CLASSIFIED_ADS.find(
    (item) => item.slug === slug
  );

  const uniqueImages = ad?.images?.length ? ad.images : ['/ecj-mark.svg'];
  const [selectedImage, setSelectedImage] = useState<string>(uniqueImages[0]);

  useEffect(() => {
    setSelectedImage(uniqueImages[0]);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [slug]);

  if (!ad) {
    if (isScannerJunkPath(pathname)) {
      return <NotFoundPage />;
    }
    return <Navigate to="/" replace />;
  }

  const firstName = ad.title.split(/\s[—:|(•-]/)[0].trim();
  const catObj = PORTAL_CATEGORIES.find((c) => c.slug === ad.categorySlug);
  const categoryName = catObj?.name || 'Call Girls';
  const details = ad.profileDetails;
  const paragraphs = ad.description.split(/\n\n+/).filter(Boolean);
  const reviews = ad.reviews || [];
  const faqs = ad.faqs || [
    {
      question: `How quickly can ${firstName} reach ${ad.locality}?`,
      answer: `Verified outcalls for ${firstName} across ${ad.locality} arrive within 15–25 minutes via local metro feeder corridors.`
    },
    {
      question: `Is advance payment needed to book ${firstName}?`,
      answer: `Zero online advance is charged. Inspect likeness in person at your hotel suite first, then clear fees in cash.`
    }
  ];

  const pagePath = `/${ad.categorySlug}/${ad.localitySlug}/${ad.slug}/`;
  const seoTitle =
    ad.metaTitle || `${firstName} (${ad.age || 23}) — Escort in ${ad.locality} | COD`;
  const seoDesc =
    ad.metaDescription ||
    `Book verified companion ${firstName} in ${ad.locality}, Noida. 100% real photos, zero advance Cash on Delivery outcall. Call +91 ${CONTACT.phone}.`;

  const schemaData = buildFullPageSchema({
    pagePath,
    pageName: ad.title,
    pageDescription: seoDesc,
    pageType: 'ProfilePage',
    serviceName: ad.title,
    serviceDescription: paragraphs[0] || seoDesc,
    areaServed: [ad.locality, `${ad.city} NCR`],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: categoryName, path: `/${ad.categorySlug}/` },
      { name: ad.locality, path: `/${ad.categorySlug}/${ad.localitySlug}/` },
      { name: ad.title, path: pagePath }
    ],
    faqs,
    ratingValue: ad.rating,
    reviewCount: ad.reviewsCount,
    reviews: reviews.map((rev) => ({
      author: rev.author,
      date: rev.date,
      rating: rev.rating,
      comment: rev.comment
    })),
    offers: [
      {
        name: `${firstName} — 1 Hour Express Outcall`,
        price: ad.rates?.perHour || '3000',
        description: `Doorstep hotel outcall in ${ad.locality} with ${firstName}.`
      },
      {
        name: `${firstName} — Standard Session Date`,
        price: ad.rates?.perSession || '5000',
        description: `Extended companion visit in ${ad.locality}, Cash on Delivery.`
      },
      {
        name: `${firstName} — Overnight Luxury Stay`,
        price: ad.rates?.fullNight || '12000',
        description: `All-night companionship across ${ad.locality} hotels.`
      }
    ]
  });

  const relatedAds = getAdsByCategoryAndLocality(
    category || ad.categorySlug,
    locality || ad.localitySlug
  )
    .filter((item) => item.slug !== ad.slug)
    .slice(0, 4);

  const waUrl = `https://wa.me/${ad.whatsapp.replace(/\D/g, '')}?text=${encodeURIComponent(
    `Hello ${BRAND.name}! I saw ${firstName}'s profile (${ad.title}) in ${ad.locality}. Please share live availability and confirm COD hotel outcall.`
  )}`;

  return (
    <div className="bg-[#f8fafc] min-h-screen text-[#0f172a] pb-20">
      <SEO
        title={seoTitle}
        description={seoDesc}
        url={`${BRAND.domain}${pagePath}`}
        image={`${BRAND.domain}${uniqueImages[0]}`}
        schema={schemaData}
      />

      {/* Breadcrumb Bar */}
      <nav
        aria-label="Breadcrumb"
        className="bg-white border-b border-slate-200 py-3 px-4"
      >
        <div className="container mx-auto max-w-6xl flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
          <Link to="/" className="hover:text-rose-600 font-semibold transition-colors">
            Home
          </Link>
          <ChevronRight size={13} className="text-slate-400" />
          <Link
            to={`/${ad.categorySlug}/`}
            className="hover:text-rose-600 font-semibold transition-colors"
          >
            {categoryName}
          </Link>
          <ChevronRight size={13} className="text-slate-400" />
          <Link
            to={`/${ad.categorySlug}/${ad.localitySlug}/`}
            className="hover:text-rose-600 font-semibold transition-colors"
          >
            {ad.locality}
          </Link>
          <ChevronRight size={13} className="text-slate-400" />
          <span className="text-slate-900 font-bold truncate max-w-[260px]">
            {ad.title}
          </span>
        </div>
      </nav>

      {/* Main Profile Grid */}
      <div className="container mx-auto px-4 sm:px-6 pt-8 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Gallery & Quick Contact */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-sm aspect-[3/4]">
              <img
                src={selectedImage}
                alt={ad.alt || ad.title}
                width={600}
                height={800}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                {ad.isVerified && (
                  <span className="inline-flex items-center gap-1 bg-emerald-600 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow">
                    <ShieldCheck size={12} /> 100% Photo Verified
                  </span>
                )}
                {ad.isVip && (
                  <span className="inline-flex items-center gap-1 bg-amber-500 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow">
                    <Sparkles size={11} /> VIP Elite
                  </span>
                )}
              </div>
              {ad.isOnline && (
                <div className="absolute top-3 right-3 bg-slate-950/90 text-emerald-400 text-[10px] font-bold px-2.5 py-1 rounded-full border border-emerald-500/40 flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Active Now
                </div>
              )}
            </div>

            {uniqueImages.length > 1 && (
              <div className="grid grid-cols-4 gap-2">
                {uniqueImages.map((img, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSelectedImage(img)}
                    className={`rounded-xl overflow-hidden aspect-square border-2 cursor-pointer ${
                      selectedImage === img
                        ? 'border-rose-600'
                        : 'border-slate-200 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${firstName} preview ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Instant COD Action Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Direct COD Booking
                </span>
                <span className="text-xs font-black text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                  Zero Advance
                </span>
              </div>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-sm shadow transition-colors"
              >
                <MessageCircle size={18} /> WhatsApp {firstName} Now
              </a>
              <a
                href={`tel:+91${ad.phone}`}
                className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition-colors"
              >
                <Phone size={16} /> Call Desk: +91 {ad.phone}
              </a>
              <Link
                to="/booking/"
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-800 border border-rose-200 font-bold text-xs transition-colors"
              >
                Schedule Discreet Hotel Outcall <ChevronRight size={14} />
              </Link>
            </div>
          </div>

          {/* Right Column: Rich Unique Details, Bio, Stats, Rates, Reviews & FAQs */}
          <div className="lg:col-span-7 space-y-6">
            {/* Title Header Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="inline-flex items-center gap-1 text-xs font-bold text-rose-800 bg-rose-50 border border-rose-200 px-3 py-1 rounded-full">
                  <MapPin size={12} className="text-rose-600" /> {ad.locality}, {ad.city}
                </span>
                {details?.personaType && (
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-900 bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
                    <UserCheck size={12} className="text-amber-600" /> {details.personaType}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-700 bg-slate-100 px-3 py-1 rounded-full ml-auto">
                  <Star size={12} className="text-amber-500 fill-amber-500" />
                  {ad.rating.toFixed(1)} ({ad.reviewsCount} reviews)
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-tight">
                {ad.title}
              </h1>
              {ad.tagline && (
                <p className="mt-2 text-sm sm:text-base font-semibold text-rose-700">
                  {ad.tagline}
                </p>
              )}

              {/* Rates Row */}
              {ad.rates && (
                <div className="mt-5 grid grid-cols-3 gap-2.5">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
                    <div className="text-[11px] font-bold text-slate-500 uppercase">1 Hour COD</div>
                    <div className="text-base sm:text-lg font-black text-slate-900 mt-0.5">
                      {ad.rates.perHour}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-rose-50/70 border border-rose-200 text-center">
                    <div className="text-[11px] font-bold text-rose-700 uppercase">Per Session</div>
                    <div className="text-base sm:text-lg font-black text-rose-900 mt-0.5">
                      {ad.rates.perSession}
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-amber-50/80 border border-amber-200 text-center">
                    <div className="text-[11px] font-bold text-amber-800 uppercase">Full Night</div>
                    <div className="text-base sm:text-lg font-black text-amber-950 mt-0.5">
                      {ad.rates.fullNight}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Unique Physical & Logistics Specifications */}
            {details && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <h2 className="text-base font-black text-slate-900 mb-4 flex items-center gap-2">
                  <Sparkles size={17} className="text-amber-600" />
                  Personal Profile &amp; Local Logistics
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-slate-400 font-semibold block">Age / Height</span>
                    <strong className="text-slate-900 mt-0.5 block">
                      {ad.age || 23} Yrs • {details.height}
                    </strong>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-slate-400 font-semibold block">Figure &amp; Skin</span>
                    <strong className="text-slate-900 mt-0.5 block">
                      {details.build} • {details.complexion}
                    </strong>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-slate-400 font-semibold block">Languages</span>
                    <strong className="text-slate-900 mt-0.5 block">
                      {details.languages.join(', ')}
                    </strong>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-slate-400 font-semibold block flex items-center gap-1">
                      <TrainFront size={11} className="text-rose-500" /> Metro Approach
                    </span>
                    <strong className="text-slate-900 mt-0.5 block">
                      {details.metroAccess} ({details.arrivalEta})
                    </strong>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-slate-400 font-semibold block flex items-center gap-1">
                      <Clock size={11} className="text-emerald-600" /> Active Schedule
                    </span>
                    <strong className="text-slate-900 mt-0.5 block">
                      {details.availability}
                    </strong>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                    <span className="text-slate-400 font-semibold block">Evening Attire</span>
                    <strong className="text-slate-900 mt-0.5 block">
                      {details.dressStyle}
                    </strong>
                  </div>
                </div>
                <div className="mt-3 p-3 rounded-xl bg-amber-50/50 border border-amber-100 text-xs flex flex-col sm:flex-row sm:items-center gap-1.5">
                  <span className="font-bold text-amber-900 flex items-center gap-1 shrink-0">
                    <Building2 size={13} className="text-amber-600" /> Priority Outcall Venues:
                  </span>
                  <span className="text-slate-700 font-medium">
                    {details.preferredHotels.join(' • ')}
                  </span>
                </div>
              </div>
            )}

            {/* Unique Multi-Paragraph Bio */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h2 className="text-base font-black text-slate-900 mb-3">
                About {firstName} in {ad.locality}
              </h2>
              <div className="space-y-3.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                {paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
              {details?.personality && (
                <div className="mt-4 pt-4 border-t border-slate-100 text-xs text-slate-600">
                  <strong className="text-slate-900">Vibe &amp; Personality Note:</strong>{' '}
                  {details.personality}
                </div>
              )}
            </div>

            {/* Services / Specialties */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h2 className="text-base font-black text-slate-900 mb-4">
                {firstName}&apos;s Curated Experience Menu
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {ad.services.map((svc, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-bold text-slate-800"
                  >
                    <CheckCircle2 size={15} className="text-emerald-600 shrink-0" />
                    <span>{svc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Verified Client Reviews (Visible HTML + Matches Review/AggregateRating Schema) */}
            {reviews.length > 0 && (
              <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <h2 className="text-base font-black text-slate-900 flex items-center gap-2">
                    <MessageSquareQuote size={17} className="text-rose-600" />
                    Verified Guest Reviews for {firstName}
                  </h2>
                  <span className="text-xs font-black text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full">
                    ★ {ad.rating.toFixed(1)} / 5 ({ad.reviewsCount} ratings)
                  </span>
                </div>
                <div className="space-y-3">
                  {reviews.map((rev, idx) => (
                    <article
                      key={idx}
                      className="p-4 rounded-xl bg-slate-50 border border-slate-200/80"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-black text-slate-900">
                            {rev.author}
                          </span>
                          <span className="text-[10px] font-semibold text-slate-500 bg-white border border-slate-200 px-2 py-0.5 rounded-full">
                            {rev.stayVenue}
                          </span>
                        </div>
                        <span className="text-[11px] font-bold text-amber-600">
                          ★ {rev.rating.toFixed(1)} • {rev.date}
                        </span>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        &ldquo;{rev.comment}&rdquo;
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {/* Visibly Rendered FAQs (Always Visible in HTML DOM — Zero Hidden Accordion) */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h2 className="text-base font-black text-slate-900 mb-4 flex items-center gap-2">
                <HelpCircle size={17} className="text-rose-600" />
                Frequently Asked Questions — {firstName} ({ad.locality})
              </h2>
              <div className="space-y-3">
                {faqs.map((faq, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-slate-50 border border-slate-200/80"
                  >
                    <h3 className="text-xs sm:text-sm font-black text-slate-900 mb-1.5">
                      {faq.question}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Zero-Advance Anti-Scam Notice */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex items-start gap-3">
              <AlertTriangle size={20} className="text-amber-600 shrink-0 mt-0.5" />
              <div className="text-xs text-amber-950 leading-relaxed">
                <strong className="block font-black mb-1">
                  100% Cash on Delivery Safety Reminder
                </strong>
                Never pay advance tokens, hotel pass charges, or cab deposits via UPI QR links.
                Meet {firstName} personally inside your suite at {ad.locality} first, inspect her
                verified likeness, and settle charges strictly in person.
              </div>
            </div>
          </div>
        </div>

        {/* Nearby Verified Companions */}
        {relatedAds.length > 0 && (
          <section className="mt-14 pt-10 border-t border-slate-200">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl sm:text-2xl font-black text-slate-900">
                More Verified Escorts Near {ad.locality}
              </h2>
              <Link
                to={`/${ad.categorySlug}/${ad.localitySlug}/`}
                className="text-xs font-bold text-rose-600 hover:underline flex items-center gap-1.5"
              >
                <img src={ad.images[0] || '/images/riya-vip-escorts-sector-18-noida.webp'} alt={ad.locality} width={22} height={22} loading="lazy" decoding="async" className="w-5 h-5 rounded-full object-cover object-top shrink-0" />
                <span>View All in {ad.locality}</span> <ChevronRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5">
              {relatedAds.map((rel) => (
                <AdCard key={rel.id} ad={rel} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default AdDetailPage;
