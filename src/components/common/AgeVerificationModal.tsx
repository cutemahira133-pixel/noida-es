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

  const handleDecline = () => {
    window.location.href = 'https://www.google.com';
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[999999] flex items-center justify-center p-4 bg-black/95 backdrop-blur-md animate-fade-in font-sans">
      <div className="relative w-full max-w-md bg-[#0a0a0c] border border-zinc-800 rounded-2xl p-6 sm:p-8 shadow-[0_0_60px_rgba(244,63,94,0.25)] text-center text-white">
        
        {/* Header: 18+ / Adults Only */}
        <h2 className="text-2xl sm:text-3xl font-extrabold mb-4 tracking-tight flex items-center justify-center gap-2 flex-wrap">
          <span className="text-[#ff3b69] font-black drop-shadow-[0_0_12px_rgba(255,59,105,0.6)]">18+</span>
          <span className="text-zinc-500">/</span>
          <span className="italic font-serif text-[#ff4d6d] drop-shadow-[0_0_15px_rgba(255,77,109,0.5)]">Adults Only</span>
        </h2>

        {/* Warning Statement */}
        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed mb-6 font-normal">
          This site contains explicit adult material and is strictly for users{' '}
          <strong className="text-white font-bold">18 years of age or older</strong> (or the legal age in your jurisdiction).
        </p>

        {/* 3 Affirmations */}
        <div className="space-y-3 mb-6 text-xs sm:text-sm text-zinc-300 font-medium">
          <p className="transition-colors hover:text-white">
            I confirm that I am at least 18 years old
          </p>
          <p className="transition-colors hover:text-white">
            Adult content is permitted where I am currently located
          </p>
          <p className="transition-colors hover:text-white">
            I am entering this website of my own free will
          </p>
        </div>

        {/* Divider */}
        <hr className="border-t border-zinc-800/80 my-5 w-full" />

        {/* Important Notice */}
        <div className="mb-6 text-xs text-zinc-400 leading-relaxed">
          <strong className="block text-white font-bold mb-1 text-xs uppercase tracking-wider">Important:</strong>
          <span>This is an adult companionship listing service for consenting adults only.</span>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            onClick={handleAccept}
            className="w-full py-3.5 px-4 rounded-xl bg-[#e11d48] hover:bg-[#f43f5e] active:scale-[0.98] text-white font-bold text-sm tracking-wide transition-all shadow-lg shadow-rose-900/40 cursor-pointer"
          >
            I'm 18+ — Enter Site
          </button>
          <button
            onClick={handleDecline}
            className="w-full py-3.5 px-4 rounded-xl bg-[#18181b] hover:bg-[#27272a] active:scale-[0.98] border border-zinc-800 text-zinc-200 hover:text-white font-bold text-sm tracking-wide transition-all cursor-pointer"
          >
            Leave / Exit
          </button>
        </div>

      </div>
    </div>
  );
};

export default AgeVerificationModal;
