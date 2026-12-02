import React, { useEffect, useState } from 'react';
import { Sparkles, Cookie, Check } from 'lucide-react';
import { BRAND } from '@/config/site';

export const setCookie = (name: string, value: string, days: number = 365) => {
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  const expires = `; expires=${date.toUTCString()}`;
  document.cookie = `${name}=${encodeURIComponent(value)}${expires}; path=/; SameSite=Lax`;
};

export const getCookie = (name: string): string | null => {
  const nameEQ = `${name}=`;
  const ca = document.cookie.split(';');
  for (let i = 0; i < ca.length; i++) {
    const c = ca[i].trim();
    if (c.indexOf(nameEQ) === 0) return decodeURIComponent(c.substring(nameEQ.length, c.length));
  }
  return null;
};

export const VisitorCookieManager: React.FC = () => {
  const [showCookieConsent, setShowCookieConsent] = useState<boolean>(false);

  useEffect(() => {
    try {
      const consentCookie = getCookie('noida_portal_cookie_consent') || localStorage.getItem('noida_portal_cookie_consent');
      const existingVisitorId = getCookie('noida_portal_visitor_id');
      const storedVisits = parseInt(localStorage.getItem('noida_portal_visit_count') || '0', 10);
      const newCount = storedVisits + 1;

      localStorage.setItem('noida_portal_visit_count', newCount.toString());
      localStorage.setItem('noida_portal_last_visit', new Date().toISOString());

      if (!existingVisitorId) {
        const randomId = 'v_' + Math.random().toString(36).substring(2, 10);
        setCookie('noida_portal_visitor_id', randomId, 365);
        setCookie('noida_portal_first_visit', new Date().toISOString(), 365);
      }

      setCookie('noida_portal_visit_count', newCount.toString(), 365);

      if (consentCookie !== 'accepted') {
        setShowCookieConsent(true);
      }
    } catch {
      setShowCookieConsent(true);
    }
  }, []);

  const handleAcceptCookies = () => {
    try {
      setCookie('noida_portal_cookie_consent', 'accepted', 365);
      localStorage.setItem('noida_portal_cookie_consent', 'accepted');
    } catch {}
    setShowCookieConsent(false);
  };

  if (!showCookieConsent) return null;

  return (
    <aside
      role="region"
      aria-label="Cookie Consent Notice"
      className="fixed bottom-[210px] left-3 right-3 sm:left-auto sm:right-24 sm:bottom-4 sm:w-[340px] z-[45] bg-slate-900/95 border border-rose-500/40 rounded-2xl p-3.5 sm:p-4 shadow-2xl backdrop-blur-md text-white pointer-events-auto"
    >
      <div className="flex items-start gap-2.5">
        <div className="p-2 rounded-lg bg-rose-500/20 text-rose-400 shrink-0 mt-0.5">
          <Cookie className="w-4 h-4 sm:w-5 sm:h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-bold text-rose-300 text-xs sm:text-sm flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-rose-400 shrink-0" /> Cookies Notice
          </h4>
          <p className="text-[11px] sm:text-xs text-slate-300 mt-1 leading-relaxed">
            {BRAND.name} uses cookies for smooth browsing, preferences, and verified directory analytics.
          </p>

          <button
            type="button"
            onClick={handleAcceptCookies}
            className="mt-2.5 w-full py-2 px-3 rounded-xl bg-gradient-to-r from-rose-600 to-indigo-600 hover:brightness-110 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow transition cursor-pointer"
          >
            <Check className="w-3.5 h-3.5" /> Accept Cookies
          </button>
        </div>
      </div>
    </aside>
  );
};

export default VisitorCookieManager;
