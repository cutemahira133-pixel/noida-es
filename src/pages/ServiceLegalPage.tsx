import React, { useEffect } from 'react';
import { PageData, PageId } from '@/types';
import { ArrowLeft, Shield, FileText } from 'lucide-react';
import SEO from '@/components/common/SEO';
import FeaturedHomeCompanions from '@/components/common/FeaturedHomeCompanions';
import { BRAND } from '@/config/site';
import { buildFullPageSchema } from '@/utils/schemaBuilder';

interface LegalPageProps {
  data: PageData;
  onBack?: (pageId: PageId) => void;
}

const ServiceLegalPage: React.FC<LegalPageProps> = ({ data, onBack }) => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [data]);

  const slugPath = data.title.toLowerCase().includes('privacy')
    ? '/privacy/'
    : data.title.toLowerCase().includes('refund')
    ? '/refund/'
    : '/terms/';

  const legalFaqs = [
    {
      question: `How does ${BRAND.name} enforce its ${data.title} in Noida?`,
      answer: `${data.subtitle} Strict consenting-adult compliance, photo authenticity, and zero-advance settlement govern all outcall requests across Noida.`,
    },
    {
      question: 'Are personal chat transcripts stored under these policies?',
      answer: 'No. Client booking metadata is purged immediately after completion to ensure zero digital trace and complete discretion.',
    },
  ];

  return (
    <div className="w-full font-body text-[#0f172a] bg-[#f8fafc] min-h-screen pb-24">
      <SEO
        title={`${data.title} | ${BRAND.name}`}
        description={`${data.subtitle} Official policies and terms of service for ${BRAND.name}.`}
        noIndex={true}
        schema={buildFullPageSchema({
          pagePath: slugPath,
          pageName: `${data.title} | ${BRAND.name}`,
          pageDescription: `${data.subtitle} Official policies and terms of service for ${BRAND.name}.`,
          pageType: 'WebPage',
          serviceName: `${BRAND.name} Verified Companion Policy`,
          serviceDescription: data.subtitle,
          breadcrumbs: [
            { name: 'Home', path: '/' },
            { name: data.title, path: slugPath },
          ],
          faqs: legalFaqs,
        })}
      />
      {/* Hero Section */}
      <div className="pt-4 pb-6 px-3 sm:px-4 bg-gradient-to-b from-slate-100 to-[#f8fafc] border-b border-slate-200 text-center">
        <div className="container mx-auto max-w-4xl relative z-10">
          {onBack && (
            <div className="flex justify-center mb-3">
              <button
                type="button"
                onClick={() => onBack('home')}
                className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-rose-600 uppercase tracking-wider transition-colors cursor-pointer"
              >
                <ArrowLeft size={14} /> Back to Home
              </button>
            </div>
          )}
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-rose-300 bg-rose-50 text-rose-900 text-[10px] sm:text-xs font-black uppercase tracking-wider mb-2 shadow-sm">
            <FileText size={13} className="text-rose-600" /> Legal Information
          </span>
          <h1 className="text-2xl sm:text-4xl md:text-5xl font-black text-slate-900 mb-2 leading-tight tracking-tight">
            {data.title}
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto leading-relaxed">
            {data.subtitle}
          </p>
        </div>
      </div>

      <FeaturedHomeCompanions
        placement="top"
        title="Verified Noida Girls (100% Real Photos)"
        subtitle="Explore verified profiles active across Sector 18, Sector 62, and Expressway."
      />

      <div className="container mx-auto px-3 sm:px-6 py-6 sm:py-10 max-w-4xl">
        <div className="space-y-8">
          {data.sections.map((section, index) => {
            const SectionIcon = (section as any).icon;
            const content = (section as any).content;
            return (
              <div key={index} className="flex flex-col md:flex-row gap-6 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm">
                <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-700 shrink-0">
                  {SectionIcon ? <SectionIcon size={20} /> : <Shield size={20} />}
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-black text-slate-900 mb-3">{section.title}</h3>
                  {Array.isArray(content) ? (
                    <ul className="space-y-2.5">
                      {content.map((item, i) => (
                        <li key={i} className="text-slate-600 text-xs sm:text-sm leading-relaxed flex items-start gap-2.5">
                          <span className="text-rose-600 mt-0.5">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">{content}</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Policy FAQs (Visibly Rendered) */}
        <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm">
          <h2 className="text-lg font-black text-slate-900 mb-4">{data.title} — Key Clarifications</h2>
          <div className="space-y-3">
            {legalFaqs.map((faq, i) => (
              <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
                <h3 className="text-xs sm:text-sm font-black text-slate-900 mb-1">{faq.question}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceLegalPage;
