import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '@/components/common/SEO';
import { BRAND } from '@/config/site';
import { Camera, ShieldCheck, MapPin } from 'lucide-react';
import { INITIAL_CLASSIFIED_ADS } from '@/config/portalData';
import { buildFullPageSchema } from '@/utils/schemaBuilder';

const GALLERY_FAQS = [
  {
    question: 'Are photos shown in the Escorts Hub Noida gallery 100% genuine?',
    answer: 'Yes. Every visual gallery preview belongs to a verified independent companion active in Noida & NCR, backed by free replacement guarantees upon arrival.',
  },
  {
    question: 'How do I book a model seen inside the gallery page?',
    answer: 'Click any profile card to view full measurements, rates, client reviews, and FAQs, then message +91 8218125815 on WhatsApp with zero advance deposit.',
  },
];

const galleryItems = INITIAL_CLASSIFIED_ADS.slice(0, 18).map(ad => ({
  url: ad.images[0],
  title: ad.title,
  alt: ad.alt || `${ad.title.split(' - ')[0]} ${ad.age} Yrs VIP Escort in ${ad.locality}`,
  locality: ad.locality,
  age: ad.age,
  link: `/${ad.categorySlug}/${ad.localitySlug}/${ad.slug}/`
}));

const GalleryPage: React.FC = () => {
  return (
    <div className="bg-[#f8fafc] min-h-screen text-[#0f172a] pb-24">
      <SEO
        title={`VIP Gallery & Verified Model Visuals | ${BRAND.name}`}
        description={`Explore verified photos and luxury suite ambiance at ${BRAND.name}, Noida. 100% genuine photo verified companion directory.`}
        schema={buildFullPageSchema({
          pagePath: '/gallery/',
          pageName: `VIP Gallery & Verified Model Visuals | ${BRAND.name}`,
          pageDescription: `Explore verified photos and luxury suite ambiance at ${BRAND.name}, Noida. 100% genuine photo verified companion directory.`,
          pageType: 'CollectionPage',
          serviceName: 'Verified Noida VIP Model Photo Gallery',
          serviceDescription: 'Real-photo verified independent escort showcase covering Sector 18, Sector 62, Expressway, and Greater Noida.',
          breadcrumbs: [
            { name: 'Home', path: '/' },
            { name: 'VIP Gallery', path: '/gallery/' },
          ],
          faqs: GALLERY_FAQS,
        })}
      />

      {/* Hero */}
      <div className="pt-4 pb-6 sm:pt-8 sm:pb-10 px-3 sm:px-4 bg-gradient-to-b from-slate-100 to-[#f8fafc] border-b border-slate-200 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-amber-300 bg-amber-50 text-amber-900 text-[10px] sm:text-xs font-black uppercase tracking-wider mb-2 shadow-sm">
            <Camera size={13} className="text-amber-600" /> 100% Verified HD Visuals
          </span>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-slate-900 mb-2 leading-tight tracking-tight">
            VIP Companions &amp; Outcall Gallery
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Discover real-photo verified independent models across all 18 Noida &amp; NCR sectors.
          </p>
        </div>
      </div>

      {/* HD Photo Grid */}
      <div className="container mx-auto px-3 sm:px-6 py-5 sm:py-10 max-w-7xl">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-5">
          {galleryItems.map((item, index) => (
            <Link 
              to={item.link} 
              key={index} 
              className="group overflow-hidden rounded-xl sm:rounded-2xl border border-slate-200 bg-white shadow-sm hover:border-amber-400 hover:shadow-lg transition-all flex flex-col justify-between active:scale-[0.98]"
            >
              <div className="aspect-[3/4] overflow-hidden bg-slate-100 relative">
                <img 
                  src={item.url} 
                  alt={item.alt} 
                  width={400} 
                  height={533} 
                  className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105" 
                  loading={index < 2 ? 'eager' : 'lazy'}
                  fetchPriority={index < 2 ? 'high' : 'auto'}
                  decoding="async" 
                />
                <div className="absolute top-2 right-2 bg-emerald-600 text-white text-[9px] sm:text-[10px] font-black uppercase px-2 py-0.5 rounded-full shadow flex items-center gap-1">
                  <ShieldCheck size={10} /> 100% Real
                </div>
              </div>
              <div className="p-2.5 sm:p-4 space-y-1">
                <span className="text-[10px] uppercase tracking-wider text-amber-900 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full font-bold inline-flex items-center gap-1">
                  <MapPin size={9} className="text-amber-600" /> {item.locality}
                </span>
                <p className="text-xs sm:text-sm text-slate-900 font-bold leading-tight group-hover:text-amber-700 transition-colors line-clamp-2">
                  {item.title}
                </p>
                <p className="text-[10px] sm:text-[11px] text-slate-500 line-clamp-1">
                  {item.alt}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* Gallery FAQs (Visibly Rendered) */}
        <div className="mt-12 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <h2 className="text-lg font-black text-slate-900 mb-4">Gallery Verification FAQs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {GALLERY_FAQS.map((faq, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                <h3 className="text-xs sm:text-sm font-black text-slate-900 mb-1.5">{faq.question}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GalleryPage;
