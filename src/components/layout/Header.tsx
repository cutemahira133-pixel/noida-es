import React, { useState, useEffect, useRef, Suspense, lazy } from 'react';
import { Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CONTACT } from '@/config/site';

const SecretAdminDashboard = lazy(() => import('@/components/admin/SecretAdminDashboard'));

interface HeaderProps {
  onOpenPostAd?: () => void;
}

export const Header: React.FC<HeaderProps> = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [adminDashboardOpen, setAdminDashboardOpen] = useState(false);
  const lastLogoTapRef = useRef<number>(0);

  const handleLogoDoubleTap = (e: React.MouseEvent) => {
    const now = Date.now();
    if (now - lastLogoTapRef.current < 400) {
      e.preventDefault();
      e.stopPropagation();
      setAdminDashboardOpen(true);
    }
    lastLogoTapRef.current = now;
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* ── Top Announcement Bar: Partner & Listing Desk (Non-snippet) ── */}
      <div
        data-nosnippet="true"
        className="fixed top-0 left-0 right-0 z-[60] bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 text-amber-50 h-7 sm:h-8 flex items-center justify-between px-2 sm:px-4 md:px-6 border-b border-amber-500/35 shadow-xs tracking-tight"
      >
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-1.5 sm:gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="bg-amber-500 text-slate-950 text-[8px] sm:text-[9px] font-black uppercase px-1.5 py-0.5 rounded shadow-xs tracking-wider shrink-0 leading-tight">
              <span className="sm:hidden">PARTNER</span>
              <span className="hidden sm:inline">PARTNER DESK</span>
            </span>
            <span className="text-[11px] sm:text-[13px] font-bold text-slate-100 tracking-tight truncate flex items-center gap-1">
              <a
                href="mailto:r28818890@gmail.com?subject=Advertising%20%26%20Partnership%20Inquiry%20-%20wenoidaescorts.com"
                rel="nofollow"
                className="text-white hover:text-amber-300 underline underline-offset-2 transition-colors font-extrabold"
              >
                r28818890@gmail.com
              </a>
            </span>
          </div>

          <div className="flex items-center shrink-0">
            <a
              href="mailto:r28818890@gmail.com?subject=Advertising%20%26%20Partnership%20Inquiry%20-%20wenoidaescorts.com"
              rel="nofollow"
              className="bg-amber-500/15 hover:bg-amber-500 text-amber-300 hover:text-slate-950 px-2.5 py-0.5 rounded-full text-[9px] sm:text-[10px] font-bold transition-all border border-amber-400/50 shrink-0 whitespace-nowrap shadow-xs"
            >
              <span className="sm:hidden">✉ Inquire</span>
              <span className="hidden sm:inline">Partner Inquiry ✉</span>
            </a>
          </div>
        </div>
      </div>

      {/* ── Main Compact Sticky Header ─────────────────────────────── */}
      <header
        className={`fixed top-7 sm:top-8 left-0 right-0 z-50 transition-all duration-200 bg-white/95 backdrop-blur-md border-b ${
          isScrolled
            ? 'py-2 border-slate-200 shadow-md'
            : 'py-2.5 sm:py-3 border-slate-200/80 shadow-sm'
        }`}
      >
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-2 px-3 md:px-6">
          {/* Logo & Brand Name */}
          <Link
            to="/"
            onClick={handleLogoDoubleTap}
            className="flex items-center gap-2.5 z-50 group min-w-0 select-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 rounded-lg p-0.5"
            title="Double-tap for Secret Admin Mode"
            aria-label="Escorts Hub Noida - Home"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full p-0.5 bg-gradient-to-tr from-amber-500 via-amber-300 to-amber-600 shadow-[0_0_14px_rgba(245,158,11,0.35)] group-hover:scale-105 group-hover:shadow-[0_0_20px_rgba(245,158,11,0.55)] transition-all shrink-0 flex items-center justify-center overflow-hidden">
              <img
                src="/favicon-96x96.png"
                alt="Escorts Hub Noida official logo"
                width={44}
                height={44}
                decoding="async"
                fetchPriority="high"
                className="w-full h-full object-cover rounded-full"
              />
            </div>
            <div className="flex flex-col shrink-0">
              <div className="flex items-center gap-1.5">
                <span className="font-black text-slate-950 tracking-tight text-base sm:text-lg leading-none group-hover:text-amber-600 transition-colors whitespace-nowrap">
                  Escorts Hub <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 via-rose-600 to-amber-600">Noida</span>
                </span>
                <span className="bg-gradient-to-r from-rose-600 to-red-600 text-white text-[8px] font-black uppercase px-1.5 py-0.2 rounded-full shrink-0 shadow-sm">
                  18+
                </span>
              </div>
              <span className="text-[7.5px] sm:text-[9px] font-bold tracking-widest text-amber-700 uppercase mt-0.5 flex items-center gap-1 whitespace-nowrap">
                <MapPin size={9} className="text-amber-600 shrink-0" /> NOIDA &amp; NCR VIP COMPANIONS
              </span>
            </div>
          </Link>

          {/* Direct Call Helpline CTA */}
          <div className="flex items-center shrink-0">
            <a
              href={`tel:+91${CONTACT.phone}`}
              className="flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-all shadow-sm active:scale-95"
              title="Call Helpline"
            >
              <Phone size={13} className="text-slate-950 shrink-0" />
              <span className="hidden sm:inline font-black">{CONTACT.phoneDisplay}</span>
              <span className="sm:hidden font-black">Call</span>
            </a>
          </div>
        </div>
      </header>

      {/* Secret Double-Tap Admin Dashboard Modal (loaded only when opened) */}
      {adminDashboardOpen && (
        <Suspense fallback={null}>
          <SecretAdminDashboard
            isOpen={adminDashboardOpen}
            onClose={() => setAdminDashboardOpen(false)}
          />
        </Suspense>
      )}
    </>
  );
};

export default Header;
