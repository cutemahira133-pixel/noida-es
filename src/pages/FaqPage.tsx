import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, HelpCircle } from 'lucide-react';
import SEO from '@/components/common/SEO';
import FAQSection, { DEFAULT_FAQ_ITEMS } from '@/components/sections/FAQSection';
import FeaturedHomeCompanions from '@/components/common/FeaturedHomeCompanions';
import { BRAND } from '@/config/site';
import { buildFullPageSchema } from '@/utils/schemaBuilder';

const FaqPage: React.FC = () => {
  const pageSchema = buildFullPageSchema({
    pagePath: '/faq/',
    pageName: `Frequently Asked Questions | ${BRAND.name}`,
    pageDescription: `Frequently asked questions about verified companion bookings, 24/7 hotel outcall, rates, and discretion at ${BRAND.name} in Noida & NCR.`,
    pageType: 'WebPage',
    serviceName: `${BRAND.name} FAQ & Booking Guide`,
    serviceDescription: 'Verified answers on real photo guarantees, 24/7 Noida hotel outcall logistics, rates, and zero advance COD rules.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'FAQ', path: '/faq/' },
    ],
    faqs: DEFAULT_FAQ_ITEMS,
  });

  return (
    <div className="bg-[#f8fafc] min-h-screen text-[#0f172a] pb-20">
      <SEO
        title={`Frequently Asked Questions | ${BRAND.name}`}
        description={`Frequently asked questions about verified companion bookings, 24/7 hotel outcall, rates, and discretion at ${BRAND.name} in Noida & NCR.`}
        schema={pageSchema}
      />

      <header className="bg-gradient-to-b from-slate-100 to-[#f8fafc] border-b border-slate-200 pt-4 pb-5 px-3 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center gap-2 text-xs text-slate-500 mb-3 font-medium">
            <Link to="/" className="hover:text-amber-600 transition-colors">Home</Link>
            <ChevronRight size={13} />
            <span className="text-amber-600 font-bold">FAQ</span>
          </nav>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full border border-amber-300 bg-amber-50 text-amber-900 text-[10px] font-black uppercase tracking-wider mb-1.5">
                <HelpCircle size={12} className="text-amber-600" /> Verified Help Desk
              </span>
              <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight leading-tight">
                Noida Escorts FAQs &amp; Booking Rules
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl leading-relaxed">
                Clear answers on 100% real photos, Cash on Delivery (zero advance), and 20-minute Noida hotel outcall visits.
              </p>
            </div>
          </div>
        </div>
      </header>

      <FeaturedHomeCompanions
        placement="top"
        title="Verified Noida Girls Ready Now"
        subtitle="Browse real-photo profiles below while reviewing our booking & safety FAQs."
      />

      <FAQSection customFaqs={DEFAULT_FAQ_ITEMS} />
    </div>
  );
};

export default FaqPage;
