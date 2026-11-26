const fs = require('fs');
const path = require('path');
const {
  PHONE,
  PRIORITY_AREA_ORDER,
  getShortLocName,
  getLocalityBySlug,
} = require('./noidaLocalitiesData.cjs');

/**
 * Safe Feeder Blog Generator (Through 2027-01-31, 3 blogs/day @ 09:00, 10:00, 11:00 IST)
 * - Preserves all 132 existing legacy blogs intact (no existing URL removals)
 * - Adds 3 immediate priority posts today (2026-11-26 20:00/21:00/22:00 IST)
 *   + 198 drip-scheduled posts (2026-11-27 to 2027-01-31, 66 days × 3/day, 1-hour apart)
 * - Every feeder blog targets non-cannibalizing hotel/transit/safety long-tail queries
 *   and links UP to BOTH /call-girls/<area>/ ("Call Girls in <Area>") and
 *   /area/<area>/ ("<Area> Escorts Guide").
 */

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/[\s-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function formatDisplayDate(year, month1Based, day) {
  return `${MONTHS[month1Based - 1]} ${String(day).padStart(2, '0')}, ${year}`;
}

function formatIsoDate(year, month1Based, day, hour24) {
  const mm = String(month1Based).padStart(2, '0');
  const dd = String(day).padStart(2, '0');
  const hh = String(hour24).padStart(2, '0');
  return `${year}-${mm}-${dd}T${hh}:00:00+05:30`;
}

function capStr(text, maxLen) {
  const clean = String(text || '').trim();
  if (clean.length <= maxLen) return clean;
  const cut = clean.slice(0, maxLen - 1);
  const idx = cut.lastIndexOf(' ');
  return `${(idx > maxLen * 0.6 ? cut.slice(0, idx) : cut).trim()}.`;
}

const ANGLES = [
  {
    id: 'hotel-checkin',
    category: 'Hotel Outcall Guide',
    titleFn: (l, s) => `${l.hotels[0].name} Check-In & ID Rules for Guests in ${s}`,
    metaTitleFn: (l, s) => `${l.hotels[0].name.split(' ').slice(0, 3).join(' ')} ${s} ID Check-In Guide`,
    metaDescFn: (l, s) => capStr(`Check-in rules, guest ID requirements & smooth elevator arrival at ${l.hotels[0].name} near ${l.landmarks[0]} in ${s}. Zero-advance COD tips.`, 156),
    kwFn: (l, s) => [`${l.hotels[0].name.toLowerCase()} outcall guide`, `${s.toLowerCase()} hotel check in rules`, `visitor id policy ${s.toLowerCase()}`],
    introFn: (l, s) => `Booking an evening companion into <strong>${l.hotels[0].name}</strong> (${l.hotels[0].stars}) in <strong>${s}</strong> goes effortlessly when reception policies and valid government ID norms are clear upfront.`,
    sectionsFn: (l, s) => [
      {
        h2: `Front-Desk Registration Norms at ${l.hotels[0].name}`,
        p: `Reputed hospitality properties along <strong>${l.road}</strong> follow standard Uttar Pradesh guest visitor compliance. Every adult guest accompanying a resident presents an original Aadhaar Card or Passport politely at the concierge desk before taking elevator access.`,
      },
      {
        h2: `Arrival Timing via ${l.metro}`,
        p: `Positioned close to <strong>${l.landmarks[0]}</strong>, locally staged companions cover approaches across ${l.metro} within <strong>${l.driveTime}</strong>, timing basement cab drops cleanly so lobby transitions remain relaxed and understated.`,
      },
    ],
  },
  {
    id: 'metro-transit',
    category: 'Transit & Dispatch',
    titleFn: (l, s) => `${l.metro.split('(')[0].trim()} Outcall Timing & Traffic Guide for ${s}`,
    metaTitleFn: (l, s) => `${s} Metro Outcall Timing & Route Guide`,
    metaDescFn: (l, s) => capStr(`Real evening travel times from ${l.metro.split('(')[0].trim()} toward ${l.landmarks[0]} and ${l.hotels[0].name} in ${s}. Avoid rush delays.`, 156),
    kwFn: (l, s) => [`${s.toLowerCase()} metro outcall eta`, `${l.metro.split(' ')[0].toLowerCase()} transit ${s.toLowerCase()}`, `${s.toLowerCase()} peak traffic guide`],
    introFn: (l, s) => `Accurate ETA planning in <strong>${s}</strong> depends on real local routing around <strong>${l.metro}</strong> and peak-hour patterns along ${l.road}.`,
    sectionsFn: (l, s) => [
      {
        h2: `Bypassing Peak Congestion Near ${l.landmarks[0]}`,
        p: `Evening office surges between 6:30 PM and 9:00 PM slow intersections beside ${l.landmarks.join(' and ')}. Choosing companions already stationed within ${l.zone} holds actual suite arrival inside a dependable <strong>${l.driveTime}</strong> window.`,
      },
      {
        h2: `Smooth Gate & Lobby Handoff Along ${l.road}`,
        p: `Sharing exact tower gate numbers or hotel wing names near <strong>${l.hotels[1]?.name || l.hotels[0].name}</strong> over WhatsApp (${PHONE}) prevents last-mile driver detours around Pin ${l.pincode}.`,
      },
    ],
  },
  {
    id: 'society-gatepass',
    category: 'Residential Outcalls',
    titleFn: (l, s) => `MyGate & Gated Residence Visitor Protocol Near ${l.landmarks[0]} (${s})`,
    metaTitleFn: (l, s) => `${s} Gated Residence MyGate Visitor Checklist`,
    metaDescFn: (l, s) => capStr(`Discreet residential apartment & tower entry tips near ${l.landmarks[0]} in ${s}. MyGate OTP setup, cab drops & Cash on Delivery safety.`, 156),
    kwFn: (l, s) => [`${s.toLowerCase()} apartment visitor pass`, `mygate outcall ${s.toLowerCase()}`, `residential privacy ${s.toLowerCase()}`],
    introFn: (l, s) => `Private residence visits around <strong>${l.landmarks[0]}</strong> in <strong>${s}</strong> run smoothly when society digital gate apps and parking protocols are coordinated ahead of arrival.`,
    sectionsFn: (l, s) => [
      {
        h2: `Local Tower & Society Security Reality in ${s}`,
        p: `Noticeably across ${s}, ${l.residentialRule}. Generating a temporary guest OTP five minutes before the <strong>${l.driveTime}</strong> arrival ETA avoids guardroom verification holds.`,
      },
      {
        h2: `Smart Casual Arrival & Neighbor Discretion`,
        p: `Independent companions visiting residences along ${l.road} arrive solo in unmarked cabs wearing everyday smart-casual attire, preserving total household privacy from lobby entry to departure.`,
      },
    ],
  },
  {
    id: 'cod-scam-defense',
    category: 'Anti-Scam Safety',
    titleFn: (l, s) => `Zero-Advance COD Verification Checklist for ${s} Visitors`,
    metaTitleFn: (l, s) => `${s} Zero-Advance COD Anti-Scam Safety Rules`,
    metaDescFn: (l, s) => capStr(`Protect yourself from fake advance QR scams when arranging hotel companions near ${l.landmarks[0]} in ${s}. Face-to-face Cash on Delivery steps.`, 156),
    kwFn: (l, s) => [`zero advance safety ${s.toLowerCase()}`, `avoid fake booking scams ${s.toLowerCase()}`, `cash on delivery verification ${s.toLowerCase()}`],
    introFn: (l, s) => `First-time visitors staying near <strong>${l.hotels[0].name}</strong> in <strong>${s}</strong> often encounter fraudulent online ads demanding pre-arrival deposits; strict Cash on Delivery rules eliminate that risk completely.`,
    sectionsFn: (l, s) => [
      {
        h2: `Five Red Flags Around ${s} Ads to Reject Immediately`,
        p: `Never transfer cab petrol fees, security room tokens, hotel entry passes, or identity-card deposits via UPI QR before meeting in person inside ${s}. Legitimate bookings never charge a single rupee online beforehand.`,
      },
      {
        h2: `Doorstep Portrait Confirmation Before Settlement`,
        p: `When confirming arrival near <strong>${l.metro}</strong>, welcome your companion inside your room at ${l.hotels[0].name} or private suite first—retaining unconditional right of refusal if natural likeness differs.`,
      },
    ],
  },
  {
    id: 'secondary-hotel',
    category: 'Hotel Outcall Guide',
    titleFn: (l, s) => `${l.hotels[1].name} Evening Companion & Suite Guide in ${s}`,
    metaTitleFn: (l, s) => `${l.hotels[1].name.split(' ').slice(0, 3).join(' ')} ${s} Stay & Outcall Tips`,
    metaDescFn: (l, s) => capStr(`Guide to boutique stays, parking access & timely 20-min arrival at ${l.hotels[1].name} near ${l.landmarks[1] || l.landmarks[0]} in ${s}.`, 156),
    kwFn: (l, s) => [`${l.hotels[1].name.toLowerCase()} guest policy`, `boutique hotels ${s.toLowerCase()}`, `${s.toLowerCase()} executive suite stay`],
    introFn: (l, s) => `While large flagship hotels draw crowds, frequent visitors to <strong>${s}</strong> often prefer the calmer lobby flow at <strong>${l.hotels[1].name}</strong> (${l.hotels[1].stars}).`,
    sectionsFn: (l, s) => [
      {
        h2: `Why Boutique Reception Desks Move Faster in ${s}`,
        p: `Conveniently positioned near <strong>${l.landmarks[1] || l.landmarks[0]}</strong>, ${l.hotels[1].name} features compact concierge desks where pre-intimated registered visitors complete photo-ID verification in under two minutes.`,
      },
      {
        h2: `Room Extension & Late Evening Coordination`,
        p: `Because ${s} centers on ${l.vibe}, late-evening arrival from ${l.metro} averages <strong>${l.driveTime}</strong>, giving business travelers flexible two-hour and overnight comfort without noisy crowds.`,
      },
    ],
  },
  {
    id: 'late-night-transit',
    category: 'Late Night Protocol',
    titleFn: (l, s) => `Late-Night 11 PM to 3 AM Discreet Arrivals Across ${s}`,
    metaTitleFn: (l, s) => `${s} Late-Night 11 PM–3 AM Arrival Protocol`,
    metaDescFn: (l, s) => capStr(`What to expect for post-11 PM outcall dispatches along ${l.road} in ${s}. Smooth security clearance, travel windows & direct COD settlement.`, 156),
    kwFn: (l, s) => [`late night outcall ${s.toLowerCase()}`, `24 hour hospitality ${s.toLowerCase()}`, `${s.toLowerCase()} midnight transit`],
    introFn: (l, s) => `Late-flight arrivals and post-midnight unwinding in <strong>${s}</strong> follow quieter security procedures along <strong>${l.road}</strong> compared to busy dinner hours.`,
    sectionsFn: (l, s) => [
      {
        h2: `Post-Midnight Security Gates in ${s}`,
        p: `After 11:00 PM, residential clusters and hotels near <strong>${l.landmarks[0]}</strong> lock outer barrier gates. Confirming concierge intercom clearance or pre-approving society apps ahead of the <strong>${l.driveTime}</strong> trip keeps midnight entry seamless.`,
      },
      {
        h2: `Zero Extra Night-Surcharge Policy`,
        p: `Even during late-night shifts between ${l.hotels[0].name} and ${l.hotels[1].name}, agreed hourly or overnight COD compensation stays locked when confirmed at WhatsApp desk ${PHONE}.`,
      },
    ],
  },
  {
    id: 'corporate-dining',
    category: 'Corporate Hospitality',
    titleFn: (l, s) => `Executive Dinner-to-Suite Hospitality Near ${l.landmarks[0]} (${s})`,
    metaTitleFn: (l, s) => `${s} Executive Dinner & Business Travel Tips`,
    metaDescFn: (l, s) => capStr(`Planning refined evening dining dates & hotel lounge company near ${l.landmarks[0]} in ${s}. Wardrobe etiquette & discreet zero-trace billing.`, 156),
    kwFn: (l, s) => [`executive dinner companion ${s.toLowerCase()}`, `corporate hospitality ${s.toLowerCase()}`, `${s.toLowerCase()} business stay`],
    introFn: (l, s) => `Corporate consultants and trade visitors checking into <strong>${s}</strong> frequently pair an unhurried fine-dining evening around <strong>${l.landmarks[0]}</strong> with private relaxation afterward.`,
    sectionsFn: (l, s) => [
      {
        h2: `Articulate Conversation & Lounge Etiquette`,
        p: `With ${s} anchored by ${l.vibe}, executive companions matched to this corridor arrive in tailored evening attire—comfortable holding poised dinner table conversation across ${l.hotels[0].name}.`,
      },
      {
        h2: `Strict Zero Paper Trail for Traveling Executives`,
        p: `Direct in-room Cash on Delivery leaves zero corporate card entries, zero agency receipts, and zero retained contact logs once the booking concludes cleanly.`,
      },
    ],
  },
  {
    id: 'hotel-vs-residence',
    category: 'Area Logistics',
    titleFn: (l, s) => `4-Star Hotel vs Private Flat Hosting in ${s}: Key Differences`,
    metaTitleFn: (l, s) => `${s} Hotel vs Private Apartment Outcall Comparison`,
    metaDescFn: (l, s) => capStr(`Comparing 4-star hotel suite entry at ${l.hotels[0].name} against gated flat visits near ${l.landmarks[0]} in ${s} for privacy & speed.`, 156),
    kwFn: (l, s) => [`hotel vs apartment outcall ${s.toLowerCase()}`, `best privacy venue ${s.toLowerCase()}`, `${s.toLowerCase()} room hosting`],
    introFn: (l, s) => `Guests in <strong>${s}</strong> often weigh whether booking a 4-star or 5-star hotel room near <strong>${l.landmarks[0]}</strong> offers smoother convenience than hosting at a private flat.`,
    sectionsFn: (l, s) => [
      {
        h2: `Hotel Suite Speed & Reception Simplicity`,
        p: `At <strong>${l.hotels[0].name}</strong> and <strong>${l.hotels[1].name}</strong>, guest entry relies purely on standard visitor ID recording, eliminating neighbor visibility entirely while cutting delivery times down to <strong>${l.driveTime}</strong>.`,
      },
      {
        h2: `Private Residence Comfort Rules in ${s}`,
        p: `In residential societies around ${l.metro}, ${l.residentialRule}. Hosting at home excels for multi-hour relaxed bookings when parking and visitor pass clearances are sorted beforehand.`,
      },
    ],
  },
  {
    id: 'real-photo-check',
    category: 'Verification Guide',
    titleFn: (l, s) => `How Live Photo Verification Protects First-Time Guests in ${s}`,
    metaTitleFn: (l, s) => `${s} Real Photo Verification Standard Explained`,
    metaDescFn: (l, s) => capStr(`How natural portrait screening & doorstep match rights prevent bait-and-switch profiles in ${s} hotels. Verify first, pay cash after.`, 156),
    kwFn: (l, s) => [`real photo verification ${s.toLowerCase()}`, `verified portraits ${s.toLowerCase()}`, `no fake catalog ${s.toLowerCase()}`],
    introFn: (l, s) => `Catalog impersonation ruins trust quickly on unmoderated web portals. In <strong>${s}</strong>, strict portrait screening ensures the companion greeting you at <strong>${l.hotels[0].name}</strong> matches her gallery naturally.`,
    sectionsFn: (l, s) => [
      {
        h2: `Pre-Dispatch Likeness & Availability Confirmation`,
        p: `Before cab dispatch leaves hubs beside <strong>${l.metro}</strong>, coordinators confirm real current availability along ${l.road} and verify exact wardrobe and ETA timing transparently.`,
      },
      {
        h2: `100% Unconditional Right of Refusal`,
        p: `Should the arriving model ever look noticeably different from her listed gallery inside ${s}, guests owe zero cancellation charges or cab fares—walk away freely before any settlement begins.`,
      },
    ],
  },
  {
    id: 'interchange-corridor',
    category: 'Transit & Dispatch',
    titleFn: (l, s) => `Expressway & Link Road Bypass Routes Reaching ${s} in ${l.driveTime}`,
    metaTitleFn: (l, s) => `${s} Fastest Arrival Corridors & Landmarks`,
    metaDescFn: (l, s) => capStr(`How locally positioned companions navigate ${l.road} and ${l.metro.split('(')[0].trim()} to reach ${s} landmarks inside ${l.driveTime}.`, 156),
    kwFn: (l, s) => [`fastest outcall route ${s.toLowerCase()}`, `${l.road.split('&')[0].trim().toLowerCase()} access`, `landmarks near ${s.toLowerCase()}`],
    introFn: (l, s) => `Decentralized local staging means bookings in <strong>${s}</strong> never rely on two-hour cross-city drives from West Delhi or Gurugram.`,
    sectionsFn: (l, s) => [
      {
        h2: `Connecting Adjacent NCR Neighborhoods Smoothly`,
        p: `Proximity to <strong>${l.adjacent.map((a) => a.name).join(', ')}</strong> lets coordinators dispatch the nearest available companion directly along ${l.road} toward ${l.landmarks[2] || l.landmarks[0]}.`,
      },
      {
        h2: `Live WhatsApp Tracking Until Concierge Arrival`,
        p: `Guests receive accurate milestone updates from metro departure through final drop beside ${l.hotels[0].name}, eliminating vague holding excuses.`,
      },
    ],
  },
  {
    id: 'privacy-digital-hygiene',
    category: 'Privacy & Hygiene',
    titleFn: (l, s) => `Health Screening & Discreet Chat Hygiene Standards in ${s}`,
    metaTitleFn: (l, s) => `${s} Privacy, Discretion & Hygiene Protocols`,
    metaDescFn: (l, s) => capStr(`Personal hygiene screening, encrypted WhatsApp privacy & zero-retention policies for confidential adult hospitality across ${s}.`, 156),
    kwFn: (l, s) => [`discreet hospitality ${s.toLowerCase()}`, `privacy hygiene rules ${s.toLowerCase()}`, `confidential booking ${s.toLowerCase()}`],
    introFn: (l, s) => `Complete discretion and personal cleanliness matter just as much as punctuality for executive visitors staying around <strong>${l.landmarks[0]}</strong> in <strong>${s}</strong>.`,
    sectionsFn: (l, s) => [
      {
        h2: `Zero Client Database & Chat Purge Commitment`,
        p: `Inquiries routed through WhatsApp desk ${PHONE} in ${s} never enter email newsletters, CRM retargeting lists, or third-party broker spreadsheets—threads purge cleanly after meeting completion.`,
      },
      {
        h2: `Clean Presentation & Mutual Respect`,
        p: `Registered companions follow strict grooming standards and polite suite etiquette across ${l.hotels[0].name} and ${l.hotels[1].name}, ensuring comfortable unhurried relaxation.`,
      },
    ],
  },
  {
    id: 'session-pricing-guide',
    category: 'Pricing & Formats',
    titleFn: (l, s) => `1-Hour vs Two-Hour vs Full-Night Session Guide in ${s}`,
    metaTitleFn: (l, s) => `${s} Session Durations & Transparent COD Rates`,
    metaDescFn: (l, s) => capStr(`Compare 1-hour quick visits, two-hour dinner dates & overnight hotel packages in ${s} near ${l.hotels[0].name}. Clear zero-advance COD rates.`, 156),
    kwFn: (l, s) => [`session duration guide ${s.toLowerCase()}`, `overnight cod booking ${s.toLowerCase()}`, `transparent rates ${s.toLowerCase()}`],
    introFn: (l, s) => `Choosing between a focused 60-minute hotel call, an unhurried two-hour date, or a restful full-night stay in <strong>${s}</strong> starts with transparent package expectations.`,
    sectionsFn: (l, s) => [
      {
        h2: `Matching Duration to Your ${s} Itinerary`,
        p: `Short business layovers near <strong>${l.metro}</strong> suit 1-hour express visits, while evening hospitality around <strong>${l.hotels[0].name}</strong> and ${l.landmarks[0]} benefits from two-hour or full-night relaxed pacing without clock pressure.`,
      },
      {
        h2: `Clear In-Room Settlement Without Hidden Add-Ons`,
        p: `Whether opting for independent college models or VIP air hostess tiers in ${s}, the confirmed COD quote covers everything agreed upfront with zero surprise room-protection fees.`,
      },
    ],
  },
];

function buildArticleRecord({ loc, angle, slotIndex, publishYear, publishMonth, publishDay, publishHour }) {
  const shortLoc = getShortLocName(loc.name);
  const title = angle.titleFn(loc, shortLoc);
  const metaTitle = capStr(angle.metaTitleFn(loc, shortLoc), 60).replace(/\.$/, '');
  const metaDescription = angle.metaDescFn(loc, shortLoc);
  const pubIso = formatIsoDate(publishYear, publishMonth, publishDay, publishHour);
  const displayDate = formatDisplayDate(publishYear, publishMonth, publishDay);
  const slug = slugify(`${title}-${loc.slug}`).slice(0, 88).replace(/-+$/, '');
  const adj0 = loc.adjacent[0];

  const sections = angle.sectionsFn(loc, shortLoc);
  const sectionsHtml = sections
    .map((sec) => `<h2>${sec.h2}</h2>\n<p>${sec.p}</p>`)
    .join('\n\n');

  const content = [
    `<p>${angle.introFn(loc, shortLoc)}</p>`,
    sectionsHtml,
    `<div class="overflow-x-auto my-5">`,
    `  <table class="w-full text-left text-xs sm:text-sm border-collapse border border-slate-200 bg-white rounded-xl">`,
    `    <thead>`,
    `      <tr class="bg-slate-100 font-bold text-slate-900">`,
    `        <th class="p-2.5">Sector Reference</th>`,
    `        <th class="p-2.5">Key Venue / Hub</th>`,
    `        <th class="p-2.5">Estimated Arrival</th>`,
    `        <th class="p-2.5">Payment Rule</th>`,
    `      </tr>`,
    `    </thead>`,
    `    <tbody class="divide-y divide-slate-200 text-slate-600">`,
    `      <tr>`,
    `        <td class="p-2.5 font-semibold text-slate-900">${loc.name} (${loc.pincode})</td>`,
    `        <td class="p-2.5">${loc.hotels[0].name} (${loc.hotels[0].stars})</td>`,
    `        <td class="p-2.5">${loc.driveTime}</td>`,
    `        <td class="p-2.5 font-bold text-emerald-700">100% COD (Zero Advance)</td>`,
    `      </tr>`,
    `      <tr>`,
    `        <td class="p-2.5 font-semibold text-slate-900">Metro Access</td>`,
    `        <td class="p-2.5">${loc.metro}</td>`,
    `        <td class="p-2.5">${loc.landmarks[0]}</td>`,
    `        <td class="p-2.5 font-bold text-emerald-700">In-Room Verification</td>`,
    `      </tr>`,
    `    </tbody>`,
    `  </table>`,
    `</div>`,
    `<h3>Related Verified Directories for ${shortLoc}</h3>`,
    `<p>Ready to view verified profiles or compare local hotels in <strong>${loc.name}</strong>? Visit <a href="/call-girls/${loc.slug}/" class="text-rose-600 font-bold hover:underline">Call Girls in ${loc.name}</a> for live portrait profiles, read our complete <a href="/area/${loc.slug}/" class="text-amber-700 font-bold hover:underline">${loc.name} Escorts Guide</a>, or check nearby <a href="/area/${adj0.slug}/" class="text-slate-800 font-bold hover:underline">${adj0.name} Escorts Guide</a> and our <a href="/safety-guide/" class="text-rose-600 font-bold hover:underline">zero-advance COD safety policy</a>.</p>`,
    `<div style="margin-top: 1.25rem; padding: 1rem; background: #fdf2f8; border-left: 4px solid #e11d48; border-radius: 0.5rem;">`,
    `  <p style="margin: 0; font-weight: bold; color: #881337;">Direct ${shortLoc} Dispatch Desk (${PHONE}):</p>`,
    `  <p style="margin: 0.3rem 0 0 0; font-size: 0.875rem; color: #4c0519;">Confirm genuine availability near ${loc.landmarks[0]} or <a href="/booking/" style="color: #e11d48; text-decoration: underline;">schedule 24/7 outcall booking</a> with zero upfront transfer.</p>`,
    `</div>`,
  ].join('\n');

  return {
    id: `blog-plan-${String(slotIndex + 1).padStart(3, '0')}-${loc.slug}`,
    slug,
    title,
    metaTitle,
    metaDescription,
    category: angle.category,
    primaryKeyword: angle.kwFn(loc, shortLoc)[0],
    tag: `${shortLoc} Guide`,
    date: displayDate,
    scheduledPublishTime: pubIso,
    releaseGated: true,
    readTime: '5 min read',
    excerpt: metaDescription,
    content,
    relatedPosts: [],
    keywords: [
      ...angle.kwFn(loc, shortLoc),
      `${shortLoc.toLowerCase()} hotel outcall`,
      `cash on delivery ${loc.slug}`,
    ],
    author: 'Noida Hospitality & Nightlife Reviewer',
  };
}

function generateAll() {
  const { BLOG_POSTS } = require('./blogData.cjs');
  // Preserve strictly legacy non-gated posts cleanly (idempotent on re-run)
  const legacyBlogs = BLOG_POSTS.filter((b) => !b.releaseGated && !String(b.id || '').startsWith('blog-plan-'));
  const usedSlugs = new Set(legacyBlogs.map((b) => b.slug));

  const newPosts = [];
  const perAreaAngleIdx = Object.fromEntries(PRIORITY_AREA_ORDER.map((s) => [s, 0]));
  let slotIdx = 0;

  function addPost(year, month, day, hour, areaSlug) {
    const loc = getLocalityBySlug(areaSlug);
    const angleIdx = perAreaAngleIdx[areaSlug] % ANGLES.length;
    perAreaAngleIdx[areaSlug] += 1;
    const angle = ANGLES[angleIdx];
    const post = buildArticleRecord({
      loc,
      angle,
      slotIndex: slotIdx,
      publishYear: year,
      publishMonth: month,
      publishDay: day,
      publishHour: hour,
    });
    // Guarantee unique slug across entire 333-article corpus
    let uniqueSlug = post.slug;
    let suffix = 2;
    while (usedSlugs.has(uniqueSlug)) {
      uniqueSlug = `${post.slug}-${suffix}`;
      suffix += 1;
    }
    post.slug = uniqueSlug;
    usedSlugs.add(uniqueSlug);
    newPosts.push(post);
    slotIdx += 1;
  }

  // Batch A (3 immediate priority feeder posts today, 1 hour apart: 20:00, 21:00, 22:00 IST)
  addPost(2026, 11, 26, 20, 'vasundhara');
  addPost(2026, 11, 26, 21, 'sector-137');
  addPost(2026, 11, 26, 22, 'indirapuram');

  // Batch B (2026-11-27 through 2027-01-31: 66 days × 3/day @ 09:00, 10:00, 11:00 IST = 198 posts)
  const startUtc = Date.UTC(2026, 10, 27); // Nov 27, 2026
  const endUtc = Date.UTC(2027, 0, 31);    // Jan 31, 2027
  let areaCursor = 3; // Next after vasundhara, sector-137, indirapuram -> starts with vaishali, botanical-garden, mayur-vihar!

  for (let t = startUtc; t <= endUtc; t += 86400000) {
    const dt = new Date(t);
    const y = dt.getUTCFullYear();
    const m = dt.getUTCMonth() + 1;
    const d = dt.getUTCDate();
    for (const hour of [9, 10, 11]) {
      const slug = PRIORITY_AREA_ORDER[areaCursor % PRIORITY_AREA_ORDER.length];
      addPost(y, m, d, hour, slug);
      areaCursor += 1;
    }
  }

  // Wire contextual relatedPosts cleanly inside new feeder posts
  for (let i = 0; i < newPosts.length; i += 1) {
    const next1 = newPosts[(i + 1) % newPosts.length].slug;
    const next2 = newPosts[(i + 3) % newPosts.length].slug;
    newPosts[i].relatedPosts = [next1, next2];
  }

  const combined = [...legacyBlogs, ...newPosts];

  const tsOut = [
    `import { BlogPost } from '@/types';`,
    ``,
    `/**`,
    ` * ${combined.length} Deduplicated Area & Hospitality Blogs`,
    ` * - ${legacyBlogs.length} Core & Sector Guides + ${newPosts.length} Time-Gated Area Feeder Blogs (2026-11-26 through 2027-01-31)`,
    ` * - Drip Schedule: 3/day @ 09:00, 10:00, 11:00 IST (1-hour gap) across all 18 Noida & NCR sectors`,
    ` */`,
    `export const SCHEDULED_BLOGS: BlogPost[] = ${JSON.stringify(combined, null, 2)};`,
    ``,
  ].join('\n');

  const cjsOut = [
    `// CommonJS Export of All ${combined.length} Blogs (Core + Jan 31 Drip Plan)`,
    `const BLOG_POSTS = ${JSON.stringify(combined, null, 2)};`,
    ``,
    `module.exports = {`,
    `  BLOG_POSTS,`,
    `  BLOGS: BLOG_POSTS,`,
    `};`,
    ``,
  ].join('\n');

  fs.writeFileSync(path.join(__dirname, '..', 'src', 'data', 'scheduledBlogs.ts'), tsOut, 'utf8');
  fs.writeFileSync(path.join(__dirname, 'blogData.cjs'), cjsOut, 'utf8');

  console.log(`Generated ${newPosts.length} feeder blogs (${legacyBlogs.length} legacy kept, ${combined.length} total).`);
  console.log(`First drip post: ${newPosts[0].scheduledPublishTime} (${newPosts[0].slug})`);
  console.log(`Last drip post: ${newPosts[newPosts.length - 1].scheduledPublishTime} (${newPosts[newPosts.length - 1].slug})`);
}

generateAll();
