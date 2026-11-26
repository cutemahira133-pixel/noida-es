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

interface FeaturedHomeCompanionsProps {
  placement?: 'top' | 'bottom';
  title?: string;
  subtitle?: string;
}

const FeaturedHomeCompanions: React.FC<FeaturedHomeCompanionsProps> = ({
  placement = 'bottom',
  title = 'Verified Noida Call Girl Photos (Live Today)',
  subtitle = '100% real independent companions ready for 20-min hotel outcall in Noida & NCR.',
}) => {
  const isTop = placement === 'top';
  return (
    <section
      aria-labelledby={`featured-home-companions-${placement}`}
      className={
        isTop
          ? 'max-w-7xl mx-auto px-3 sm:px-6 pt-3 pb-4 sm:py-6'
          : 'max-w-7xl mx-auto px-3 sm:px-6 my-6 sm:my-8'
      }
      style={isTop ? undefined : { contentVisibility: 'auto', containIntrinsicSize: '0 420px' }}
    >
      <div className="bg-white border border-slate-200 rounded-2xl p-3 sm:p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3 mb-3 sm:mb-4">
          <div className="min-w-0">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-rose-700 bg-rose-50 border border-rose-200 px-2.5 py-0.5 rounded-full mb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Real Photo Verified • ₹0 Advance
            </span>
            <h2
              id={`featured-home-companions-${placement}`}
              className="text-base sm:text-xl font-black text-slate-900 tracking-tight leading-snug"
            >
              {title}
            </h2>
            {isTop && (
              <p className="text-[11px] sm:text-xs text-slate-600 mt-0.5 line-clamp-2">
                {subtitle}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/gallery/"
              className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-900 font-bold text-[11px] sm:text-xs transition-colors"
            >
              <img
                src="/images/pooja-vip-escorts-sector-18-noida.webp"
                alt="Noida gallery preview"
                width={20}
                height={20}
                loading={isTop ? 'eager' : 'lazy'}
                decoding="async"
                className="w-5 h-5 rounded-md object-cover object-top"
              />
              <span>All Gallery</span>
            </Link>
            <a
              href={CONTACT.phoneHref}
              className="inline-flex items-center justify-center px-3.5 py-2 min-h-[38px] rounded-xl bg-rose-700 hover:bg-rose-800 text-white font-bold text-[11px] sm:text-xs transition-colors"
            >
              Call Now
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 sm:gap-3">
          {HOME_COMPANION_PREVIEWS.map((girl, idx) => (
            <Link
              key={girl.id}
              to={girl.href}
              title={girl.title}
              className="group bg-slate-50 border border-slate-200 hover:border-amber-400 rounded-xl overflow-hidden flex flex-col transition-all hover:shadow-md active:scale-[0.98]"
            >
              <div className="relative aspect-[3/4] bg-slate-200 overflow-hidden">
                <img
                  src={girl.image}
                  alt={girl.alt}
                  width={300}
                  height={400}
                  loading={isTop && idx < 2 ? 'eager' : 'lazy'}
                  fetchPriority={isTop && idx < 2 ? 'high' : 'auto'}
                  decoding="async"
                  className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute top-1.5 left-1.5 bg-emerald-600/95 text-white text-[9px] font-black uppercase px-1.5 py-0.5 rounded">
                  Verified
                </span>
                <span className="absolute bottom-1.5 right-1.5 bg-slate-900/90 text-amber-300 text-[10px] font-black px-1.5 py-0.5 rounded">
                  {girl.perHour}/hr
                </span>
              </div>
              <div className="p-2 sm:p-2.5 flex-1 flex flex-col justify-between">
                <p className="text-xs font-extrabold text-slate-900 truncate">
                  {girl.name} ({girl.age})
                </p>
                <p className="text-[10px] sm:text-[11px] font-medium text-slate-500 truncate mt-0.5">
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
