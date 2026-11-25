import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import SEO from '@/components/common/SEO';
import FAQSection, { DEFAULT_FAQ_ITEMS } from '@/components/sections/FAQSection';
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
    <div className="bg-[#f8fafc] min-h-screen text-[#0f172a] pb-24">
      <SEO
        title={`Frequently Asked Questions | ${BRAND.name}`}
        description={`Frequently asked questions about verified companion bookings, 24/7 hotel outcall, rates, and discretion at ${BRAND.name} in Noida & NCR.`}
        schema={pageSchema}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <nav className="flex items-center gap-2 text-xs text-slate-500 mb-2 font-medium">
          <Link to="/" className="hover:text-amber-600 transition-colors">Home</Link>
          <ChevronRight size={13} />
          <span className="text-amber-600 font-bold">FAQ</span>
        </nav>
      </div>

      <FAQSection customFaqs={DEFAULT_FAQ_ITEMS} />
    </div>
  );
};

export default FaqPage;
