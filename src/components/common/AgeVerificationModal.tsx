import React, { useState, useEffect } from 'react';

export const AgeVerificationModal: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Check session storage first; fallback to localStorage
    const sessionVerified = sessionStorage.getItem('noida_18_verified');
    const localVerified = localStorage.getItem('noida_18_verified');
    if (!sessionVerified && !localVerified) {
      setIsOpen(true);
    }
  }, []);

  const handleAccept = () => {
    sessionStorage.setItem('noida_18_verified', 'true');
    localStorage.setItem('noida_18_verified', 'true');
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <aside
      role="region"
      aria-label="18+ Age Verification Notice"
      className="fixed left-3 right-3 bottom-16 sm:right-auto sm:left-4 sm:bottom-4 sm:w-[340px] z-40 animate-fade-in font-sans pointer-events-auto"
    >
      <div className="w-full bg-[#0a0a0c]/95 backdrop-blur-md border border-zinc-800 rounded-2xl p-4 sm:p-5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] text-white">
        <div className="flex items-center justify-between gap-2 mb-2">
          <p className="text-sm sm:text-base font-extrabold tracking-tight flex items-center gap-1.5">
            <span className="text-[#ff3b69] font-black">18+</span>
            <span className="text-zinc-500">/</span>
            <span className="italic font-serif text-[#ff4d6d]">Adults Only</span>
          </p>
          <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
            Consenting Adults
          </span>
        </div>

        <p className="text-xs text-zinc-300 leading-relaxed mb-3 font-normal">
          Strictly for adults <strong className="text-white font-bold">18+</strong>. Click Accept to confirm legal age and browse adult companion listings.
        </p>

        <button
          type="button"
          onClick={handleAccept}
          className="w-full py-2.5 px-3 rounded-xl bg-[#e11d48] hover:bg-[#f43f5e] active:scale-[0.98] text-white font-bold text-xs tracking-wide transition-all shadow-md shadow-rose-900/40 cursor-pointer"
        >
          I'm 18+ — Accept &amp; Enter
        </button>
      </div>
    </aside>
  );
};

export default AgeVerificationModal;
