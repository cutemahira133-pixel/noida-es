import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, AlertTriangle, CheckCircle, Phone, Lock, Eye, AlertOctagon, ChevronRight } from 'lucide-react';
import SEO from '@/components/common/SEO';
import FeaturedHomeCompanions from '@/components/common/FeaturedHomeCompanions';
import { SAFETY_TIPS } from '@/config/portalData';
import { BRAND, CONTACT } from '@/config/site';
import { buildFullPageSchema } from '@/utils/schemaBuilder';

const SAFETY_FAQS = [
  {
    question: 'How do I avoid online escort UPI deposit scams in Noida?',
    answer: 'Never send token advance, registration fees, or taxi deposits over UPI or QR links. Verified outcalls operate strictly on Cash on Delivery inside your hotel suite.',
  },
  {
    question: 'Can guests verify photos before confirming an arrival?',
    answer: 'Yes. Message +91 8218125815 for real preview photographs and exercise your free right of refusal if expectations differ upon doorstep meeting.',
  },
];

export const SafetyGuidePage: React.FC = () => {
  const safetySchema = buildFullPageSchema({
    pagePath: '/safety-guide/',
    pageName: `Safety Guidelines & Scam Prevention – ${BRAND.name}`,
    pageDescription: 'Learn essential safety advice, fraud prevention tips, and verified booking protocols for adult classifieds in Noida & NCR.',
    pageType: 'WebPage',
    serviceName: `${BRAND.name} Client Safety & Anti-Fraud Desk`,
    serviceDescription: 'Zero advance COD companion verification standards and hotel safety guidelines for Noida & NCR.',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Safety Guide', path: '/safety-guide/' },
    ],
    faqs: SAFETY_FAQS,
  });

  return (
    <div className="bg-[#f8fafc] min-h-screen text-[#0f172a] pt-6 pb-20">
      <SEO
        title={`Safety Guidelines & Scam Prevention – ${BRAND.name}`}
        description={`Learn essential safety advice, fraud prevention tips, and verified booking protocols for adult classifieds in Noida & NCR.`}
        schema={safetySchema}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center gap-2 text-xs text-slate-500 mb-3 font-medium">
          <Link to="/" className="hover:text-amber-600 transition-colors">Home</Link>
          <ChevronRight size={13} />
          <span className="text-amber-600 font-bold">Safety Guide</span>
        </nav>
        
        <div className="text-center max-w-2xl mx-auto mb-5">
          <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-emerald-50 border border-emerald-300 flex items-center justify-center text-emerald-600 shadow-sm">
            <ShieldCheck size={24} />
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-slate-900 mb-2 tracking-tight">
            Safety &amp; Anti-Scam Guidelines
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Mandatory Cash on Delivery and real-photo verification protocols before booking any companion in Noida &amp; NCR.
          </p>
        </div>

        <FeaturedHomeCompanions
          placement="top"
          title="100% Photo-Verified Companions (Zero Advance COD)"
          subtitle="Pay cash only after verifying the companion in person at your hotel door."
        />

        {/* 4 Core Pillars */}
        <div className="space-y-4 mb-12">
          {SAFETY_TIPS.map((tip, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-white border border-slate-200 shadow-sm flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 font-black text-sm shrink-0">
                0{idx + 1}
              </div>
              <div className="space-y-1">
                <h2 className="text-base sm:text-lg font-black text-slate-900">{tip.title}</h2>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{tip.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Red Flags Section */}
        <div className="bg-rose-50 border border-rose-200 rounded-3xl p-6 sm:p-8 mb-12 shadow-sm">
          <h3 className="text-lg sm:text-xl font-black text-rose-900 mb-4 flex items-center gap-2">
            <AlertOctagon size={22} className="text-rose-600" />
            Common Scams & Red Flags to Avoid
          </h3>
          <ul className="space-y-3 text-xs sm:text-sm text-rose-950">
            <li className="flex items-start gap-2">
              <span className="text-rose-600 font-bold">•</span>
              <span><strong>Advance Taxi / Hotel Deposit:</strong> Never send UPI payments for "fuel charges", "cab fare", or "hotel room booking" in advance.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-rose-600 font-bold">•</span>
              <span><strong>Fake Verification Codes:</strong> Never share OTPs or click on unverified payment verification links.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-rose-600 font-bold">•</span>
              <span><strong>Unrealistic Cheap Rates:</strong> Be cautious of profiles advertising luxury 5-star models for abnormally low prices.</span>
            </li>
          </ul>
        </div>

        {/* Verification Hotline CTA */}
        <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-rose-600 via-rose-700 to-indigo-700 text-white shadow-md text-center space-y-3">
          <h3 className="text-xl font-black">Report a Suspicious Profile or Number</h3>
          <p className="text-xs sm:text-sm text-rose-100 max-w-lg mx-auto">
            If any advertiser demands unauthorized fee or sends unfamiliar links, notify our verification team immediately on WhatsApp.
          </p>
          <a
            href={CONTACT.whatsapp1Href + '?text=' + encodeURIComponent('Hello Escorts Hub Noida, I want to report a suspicious number or verify a profile.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-slate-950 font-bold text-xs uppercase tracking-wider hover:bg-slate-100 transition-colors shadow-sm"
          >
            <Phone size={15} /> Contact Verification Hotline
          </a>
        </div>

        {/* Safety FAQs (Visibly Rendered in HTML) */}
        <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
          <h2 className="text-lg font-black text-slate-900">Safety &amp; Scam Verification FAQs</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {SAFETY_FAQS.map((faq, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80">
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

export default SafetyGuidePage;
