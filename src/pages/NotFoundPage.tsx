import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Home, Sparkles } from 'lucide-react';
import SEO from '@/components/common/SEO';
import FeaturedHomeCompanions from '@/components/common/FeaturedHomeCompanions';
import { BRAND } from '@/config/site';

const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 px-3 sm:px-4 py-6 font-body">
      <SEO
        title={`Page Not Found | 404 - ${BRAND.name}`}
        description="The page you are looking for does not exist."
        noIndex={true}
      />
      
      <div className="max-w-md w-full mx-auto text-center relative z-10 p-6 sm:p-8 rounded-3xl bg-white border border-slate-200 shadow-sm mb-6">
        <div className="w-14 h-14 rounded-full bg-rose-50 border border-rose-200 flex items-center justify-center mx-auto mb-3 text-rose-600">
          <Sparkles className="w-7 h-7" />
        </div>
        
        <h1 className="text-5xl sm:text-6xl font-black text-slate-900 mb-2 tracking-tight">404</h1>
        <h2 className="text-lg sm:text-xl font-bold text-slate-800 mb-2">Page Not Found</h2>
        <p className="text-slate-500 text-xs sm:text-sm mb-5 leading-relaxed">
          The listing or page you are trying to access might have been moved or is no longer active on {BRAND.name}.
        </p>

        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[40px] bg-gradient-to-r from-rose-600 to-indigo-600 text-white font-bold uppercase tracking-wider text-xs rounded-full hover:brightness-110 transition-all shadow-sm"
        >
          <Home size={15} />
          Return to Home
        </Link>
      </div>

      <FeaturedHomeCompanions placement="top" />
    </div>
  );
};

export default NotFoundPage;
