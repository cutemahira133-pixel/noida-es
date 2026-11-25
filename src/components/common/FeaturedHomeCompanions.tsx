import React from 'react';
import { Link } from 'react-router-dom';
import { CONTACT } from '../../config/site';

interface HomeCompanionPreview {
  id: string;
  name: string;
  age: number;
  title: string;
  locality: string;
  href: string;
  image: string;
  alt: string;
  perHour: string;
}

const HOME_COMPANION_PREVIEWS: HomeCompanionPreview[] = [
  {
    id: 'ad-cg-001',
    name: 'Riya',
    age: 23,
    title: 'Riya — Editorial Lounge Companion, Sector 18',
    locality: 'Sector 18 Noida',
    href: '/call-girls/sector-18/riya-verified-vip-model-sector-18/',
    image: '/images/riya-vip-escorts-sector-18-noida.webp',
    alt: 'Riya (23) Editorial Model in Sector 18 Noida',
    perHour: '₹3,000',
  },
  {
    id: 'ad-cg-002',
    name: 'Ananya',
    age: 26,
    title: 'Ananya: Verified Air Hostess VIP in Sector 18',
    locality: 'Sector 18 Noida',
    href: '/call-girls/sector-18/ananya-verified-vip-model-sector-18/',
    image: '/images/ananya-vip-escorts-sector-18-noida.webp',
    alt: 'Ananya (26) Air Hostess VIP in Sector 18 Noida',
    perHour: '₹3,500',
  },
  {
    id: 'ad-cg-003',
    name: 'Pooja',
    age: 22,
    title: 'Pooja | Nightlife Party VIP (Sector 18)',
    locality: 'Sector 18 Noida',
    href: '/call-girls/sector-18/pooja-verified-vip-model-sector-18/',
    image: '/images/pooja-vip-escorts-sector-18-noida.webp',
    alt: 'Pooja (22) Nightlife VIP in Sector 18 Noida',
    perHour: '₹4,000',
  },
  {
    id: 'ad-cg-004',
    name: 'Kavya',
    age: 25,
    title: 'Meet Kavya — Air Hostess VIP, Sector 18',
    locality: 'Sector 18 Noida',
    href: '/call-girls/sector-18/kavya-verified-vip-model-sector-18/',
    image: '/images/kavya-vip-escorts-sector-18-noida.webp',
    alt: 'Kavya (25) Air Hostess VIP in Sector 18 Noida',
    perHour: '₹2,500',
  },
  {
    id: 'ad-cg-005',
    name: 'Simran',
    age: 21,
    title: 'Simran (Sector 18) — Nightlife Party VIP',
    locality: 'Sector 18 Noida',
    href: '/call-girls/sector-18/simran-verified-vip-model-sector-18/',
    image: '/images/simran-vip-escorts-sector-18-noida.webp',
    alt: 'Simran (21) Nightlife VIP in Sector 18 Noida',
    perHour: '₹3,000',
  },
  {
    id: 'ad-cg-006',
    name: 'Tanya',
    age: 24,
    title: 'Tanya • Exclusive Runway VIP in Sector 18',
    locality: 'Sector 18 Noida',
    href: '/call-girls/sector-18/tanya-verified-vip-model-sector-18/',
    image: '/images/tanya-vip-escorts-sector-18-noida.webp',
    alt: 'Tanya (24) Runway VIP in Sector 18 Noida',
    perHour: '₹3,500',
  },
];

const FeaturedHomeCompanions: React.FC = () => {
  return (
    <section
      aria-labelledby="featured-home-companions-heading"
      className="max-w-7xl mx-auto px-3 sm:px-6 my-8"
      style={{ contentVisibility: 'auto', containIntrinsicSize: '0 420px' }}
    >
      <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <span className="inline-block text-[10px] font-black uppercase tracking-widest text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full mb-1.5">
              Verified Noida Home Gallery
            </span>
            <h2
              id="featured-home-companions-heading"
              className="text-lg sm:text-xl font-black text-slate-900 tracking-tight"
            >
              Featured Noida Call Girl Profiles (100% Real Photos)
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/"
              className="px-3.5 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs transition-colors"
            >
              All 100+ Profiles →
            </Link>
            <a
              href={CONTACT.phoneHref}
              className="px-3.5 py-1.5 rounded-lg bg-rose-700 hover:bg-rose-800 text-white font-bold text-xs transition-colors"
            >
              Call {CONTACT.phoneDisplay}
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {HOME_COMPANION_PREVIEWS.map((girl) => (
            <Link
              key={girl.id}
              to={girl.href}
              title={girl.title}
              className="group bg-slate-50 border border-slate-200 hover:border-amber-400 rounded-xl overflow-hidden flex flex-col transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-[3/4] bg-slate-200 overflow-hidden">
                <img
                  src={girl.image}
                  alt={girl.alt}
                  width={300}
                  height={400}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute top-2 left-2 bg-emerald-600/95 text-white text-[9px] font-black uppercase px-1.5 py-0.5 rounded">
                  Verified
                </span>
                <span className="absolute bottom-2 right-2 bg-slate-900/85 text-amber-300 text-[10px] font-black px-2 py-0.5 rounded">
                  {girl.perHour}/hr
                </span>
              </div>
              <div className="p-2.5 flex-1 flex flex-col justify-between">
                <p className="text-xs font-extrabold text-slate-900 truncate">
                  {girl.name} ({girl.age} Yrs)
                </p>
                <p className="text-[11px] font-medium text-slate-500 truncate mt-0.5">
                  {girl.locality}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedHomeCompanions;
