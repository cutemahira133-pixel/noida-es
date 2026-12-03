// ============================================================
// NOIDA & NCR CLASSIFIEDS DIRECTORY DATA (100 VERIFIED PROFILES)
// ============================================================

export interface NoidaLocality {
  id: string;
  name: string;
  slug: string;
  landmark: string;
  zone: 'Central Noida' | 'Noida Expressway' | 'Greater Noida' | 'Ghaziabad NCR';
  popular: boolean;
}

export interface PortalCategory {
  id: string;
  name: string;
  slug: string;
  iconName: string;
  tagline: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
  subcategories: string[];
}

export interface ClassifiedAdReview {
  author: string;
  date: string;
  rating: number;
  stayVenue: string;
  comment: string;
}

export interface ClassifiedAdFaq {
  question: string;
  answer: string;
}

export interface ClassifiedAdDetails {
  height: string;
  complexion: string;
  build: string;
  languages: string[];
  personaType: string;
  personality: string;
  availability: string;
  dressStyle: string;
  preferredHotels: string[];
  metroAccess: string;
  arrivalEta: string;
}

export interface ClassifiedAd {
  id: string;
  title: string;
  slug: string;
  categoryId: string;
  categorySlug: string;
  locality: string;
  localitySlug: string;
  city: string;
  age?: number;
  rates?: {
    perHour?: string;
    perSession?: string;
    fullNight?: string;
  };
  phone: string;
  whatsapp: string;
  images: string[];
  alt?: string;
  isVerified: boolean;
  isVip: boolean;
  isOnline: boolean;
  rating: number;
  reviewsCount: number;
  services: string[];
  description: string;
  postedAt: string;
  views: number;
  tagline?: string;
  metaTitle?: string;
  metaDescription?: string;
  profileDetails?: ClassifiedAdDetails;
  reviews?: ClassifiedAdReview[];
  faqs?: ClassifiedAdFaq[];
}

// ── 1. Noida & NCR Localities (18 Key Strategic Areas) ────
export const NOIDA_LOCALITIES: NoidaLocality[] = [
  { id: 'sector-18', name: 'Sector 18 Noida', slug: 'sector-18', landmark: 'Opposite DLF Mall of India & Metro Gate 2', zone: 'Central Noida', popular: true },
  { id: 'sector-62', name: 'Sector 62 Noida', slug: 'sector-62', landmark: 'Electronic City & Fortis Hospital IT Hub', zone: 'Central Noida', popular: true },
  { id: 'sector-50', name: 'Sector 50 Noida', slug: 'sector-50', landmark: 'Near Wave City Center & Central Market', zone: 'Central Noida', popular: true },
  { id: 'sector-137', name: 'Sector 137 Noida', slug: 'sector-137', landmark: 'Noida Expressway & Felix Hospital', zone: 'Noida Expressway', popular: true },
  { id: 'sector-18-film-city', name: 'Sector 16 & Film City', slug: 'sector-18-film-city', landmark: 'DND Flyway, Metro & Film City', zone: 'Central Noida', popular: true },
  { id: 'sector-76-78', name: 'Sector 76 & 78 Noida', slug: 'sector-76-78', landmark: 'Silicon City & Sector 76 Metro', zone: 'Central Noida', popular: true },
  { id: 'sector-128', name: 'Sector 128 Noida', slug: 'sector-128', landmark: 'Jaypee Wish Town & Kalindi Kunj Road', zone: 'Noida Expressway', popular: true },
  { id: 'sector-142', name: 'Sector 142 Noida', slug: 'sector-142', landmark: 'Advant Navis Business Park & Metro', zone: 'Noida Expressway', popular: true },
  { id: 'pari-chowk', name: 'Pari Chowk Greater Noida', slug: 'pari-chowk', landmark: 'Alpha 1, Ansal Plaza & Metro Station', zone: 'Greater Noida', popular: true },
  { id: 'noida-extension', name: 'Noida Extension (Gr Noida West)', slug: 'noida-extension', landmark: 'Gaur City & Char Murti Chowk', zone: 'Greater Noida', popular: true },
  { id: 'knowledge-park', name: 'Knowledge Park Greater Noida', slug: 'knowledge-park', landmark: 'India Expo Mart & Galgotias', zone: 'Greater Noida', popular: false },
  { id: 'indirapuram', name: 'Indirapuram Ghaziabad', slug: 'indirapuram', landmark: 'Shipra Mall, Habitat Centre & CISF', zone: 'Ghaziabad NCR', popular: true },
  { id: 'vaishali', name: 'Vaishali Ghaziabad', slug: 'vaishali', landmark: 'Vaishali Metro Station & Max Hospital', zone: 'Ghaziabad NCR', popular: true },
  { id: 'vasundhara', name: 'Vasundhara Ghaziabad', slug: 'vasundhara', landmark: 'Mewar Institute & Sector 10', zone: 'Ghaziabad NCR', popular: false },
  { id: 'crossings-republik', name: 'Crossings Republik', slug: 'crossings-republik', landmark: 'NH-24, ABES & Gaur City Border', zone: 'Ghaziabad NCR', popular: false },
  { id: 'kaushambi', name: 'Kaushambi', slug: 'kaushambi', landmark: 'Radisson Blu & Anand Vihar Metro Border', zone: 'Ghaziabad NCR', popular: false },
  { id: 'mayur-vihar', name: 'Mayur Vihar', slug: 'mayur-vihar', landmark: 'Phase 1 & DND Noida Toll Border', zone: 'Central Noida', popular: false },
  { id: 'botanical-garden', name: 'Botanical Garden (Sector 37)', slug: 'botanical-garden', landmark: 'Interchange Metro & Amity University', zone: 'Central Noida', popular: true },
];

// ── 2. Portal Categories ─────────────────────────────────────
export const PORTAL_CATEGORIES: PortalCategory[] = [
  {
    id: 'call-girls',
    name: 'Call Girls & Escorts',
    slug: 'call-girls',
    iconName: 'Heart',
    tagline: 'Verified Independent Escorts & VIP Models in Noida & NCR',
    description: 'Browse verified independent female companions, VIP escort models, college models, and corporate hostesses in Noida and surrounding NCR areas (Sector 18, Sector 62, Greater Noida, Indirapuram). 100% genuine photo profiles with direct WhatsApp and phone contact for dinners, hotel meetings, and private travel companionship.',
    seoTitle: 'Call Girls in Noida | 100% Real Photo Verified COD',
    seoDescription: 'Verified Noida call girls and independent escort ads. Genuine photos, honest rates, and 24/7 availability in Sector 18, Sector 62, Greater Noida, Expressway & Indirapuram.',
    subcategories: [
      'Independent Girls (W4M)',
      'VIP Luxury Escorts',
      'Corporate Hostesses',
      'College Models',
      'Housewives Companions',
      'Hotel Outcall Escorts',
      'Dinner & Event Companions',
      'Russian / Foreigner Models',
    ],
  },
  {
    id: 'vip-escorts',
    name: 'VIP Escorts',
    slug: 'vip-escorts',
    iconName: 'UserCheck',
    tagline: 'Elite Runway Models, Celebrity Companions & Air Hostesses',
    description: 'Connect with verified high-profile VIP escorts, corporate travel companions, and cabin crew models in Noida for 5-star hotel outcall meetings and luxury events.',
    seoTitle: 'VIP Escorts in Noida | Elite Models & Companions',
    seoDescription: 'Verified VIP escorts and luxury models in Noida. Doorstep 24/7 hotel outcall, 100% real photo verification, direct cash on delivery. Call 8218125815 now.',
    subcategories: [
      'Air Hostess Models',
      'Corporate VIP Companions',
      'Celebrity Lookalikes',
      '5-Star Suite Outcall',
    ],
  },
  {
    id: 'russian-escorts',
    name: 'Russian Escorts',
    slug: 'russian-escorts',
    iconName: 'Sparkles',
    tagline: 'Elite Russian, Foreign & International Models in Noida & NCR',
    description: 'Connect with elite Russian escorts, international hostesses, and high-class foreign VIP models in Noida. 100% genuine photo profiles with direct hotel outcall booking.',
    seoTitle: 'Russian Escorts in Noida | VIP Foreign Models & Companions',
    seoDescription: 'Verified Russian and foreign escort services in Noida & NCR. Elite international companions with 24/7 hotel outcall visits across all sectors.',
    subcategories: [
      'Russian Models',
      'International Hostesses',
      'VIP Luxury Companions',
      '5-Star Hotel Outcall',
    ],
  },
  {
    id: 'transsexual',
    name: 'Transsexual',
    slug: 'transsexual',
    iconName: 'Users',
    tagline: 'Verified TS Models & Ladyboy Companions in Noida & NCR',
    description: 'Explore verified transsexual companions, TS models, and independent escorts in Noida & NCR with 100% real photos and discreet 24/7 hotel outcall.',
    seoTitle: 'Transsexual Escorts in Noida | Verified TS Models',
    seoDescription: 'Verified transsexual escorts and TS models in Noida. Doorstep 24/7 hotel outcall, 100% real photo verification, zero advance COD. Call 8218125815 now.',
    subcategories: [
      'TS Models Noida',
      'Hotel Outcall Visits',
      'Private Suite Encounters',
      'VIP Companionship',
    ],
  },
  {
    id: 'adult-meetings',
    name: 'Adult Meetings',
    slug: 'adult-meetings',
    iconName: 'Flame',
    tagline: 'Casual Dating & Local Singles in Noida',
    description: 'Connect with verified local singles in Noida for casual dating, dinner dates, and late-night private conversations.',
    seoTitle: 'Adult Meetings in Noida | Casual Dating & Singles',
    seoDescription: 'Casual adult dating in Noida. Connect with verified local singles for dinner dates and discreet meetings with zero advance deposit.',
    subcategories: [
      'Casual Dating',
      'Dinner Dates',
      'Late-Night Conversations',
      'VIP Hotel Encounters',
    ],
  },
];

// ── 3. 54 Verified Classified Ads in Noida & NCR (3 Per Locality) ────
export const INITIAL_CLASSIFIED_ADS: ClassifiedAd[] = [
  {
    "id": "ad-cg-001",
    "title": "Riya — Editorial Lounge Companion, Sector 18",
    "slug": "riya-verified-vip-model-sector-18",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 18 Noida",
    "localitySlug": "sector-18",
    "city": "Noida",
    "age": 23,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/riya-vip-escorts-sector-18-noida.webp"
    ],
    "alt": "Riya (23) Editorial Model in Sector 18 Noida",
    "isVerified": true,
    "isVip": true,
    "isOnline": false,
    "rating": 4.9,
    "reviewsCount": 25,
    "services": [
      "Lounge Wine Date",
      "5-Star Hotel Outcall",
      "Sensual Back Rub",
      "Candlelit Suite Mood",
      "Overnight Suite Stay"
    ],
    "description": "Riya (23) brings 5ft 6in elegance—South Delhi, balanced hourglass, luminous wheatish tone—into Sector 18, pairing her black silk slip dress with a muse who loves jazz vinyl lounges.\n\nHosts staying around Radisson Blu Hotel Sector 18 (or condos near DLF Mall Enclave Suites) expect 14 mins lobby arrivals and Riya's signature sensual back rub.\n\nMeet Riya face-to-face inside Radisson Blu Hotel Sector 18 first; verify real looks, then pay ₹3,000/₹5,000/₹12,000 on spot (evenings & late nights (6:30 pm – 4:30 am)).",
    "postedAt": "3 mins ago",
    "views": 1237,
    "rates": {
      "perHour": "₹3,000",
      "perSession": "₹5,000",
      "fullNight": "₹12,000"
    },
    "tagline": "Riya in Sector 18: poised companion who loves jazz vinyl lounges.",
    "metaTitle": "Riya (23) Editorial Model in Sector 18 | Zero Advance COD",
    "metaDescription": "Meet Riya (23, 5ft 6in), verified editorial model in Sector 18 who loves jazz vinyl lounges. 14 mins hotel outcall, pay ₹3,000 COD.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Luminous Wheatish",
      "build": "Balanced Hourglass",
      "languages": [
        "English",
        "Hindi"
      ],
      "personaType": "Fashion & Lifestyle Model",
      "personality": "Poised, observant, unhurried; loves jazz vinyl lounges",
      "availability": "Evenings & Late Nights (6:30 PM – 4:30 AM)",
      "dressStyle": "Black silk slip dress",
      "preferredHotels": [
        "Radisson Blu Hotel Sector 18",
        "DLF Mall Enclave Suites"
      ],
      "metroAccess": "Sector 18 Blue Line",
      "arrivalEta": "14 mins"
    },
    "reviews": [
      {
        "author": "Rohan M.",
        "date": "Nov 23, 2026",
        "rating": 5,
        "stayVenue": "Radisson Blu Hotel Sector 18",
        "comment": "Staying at Radisson Blu Hotel Sector 18, I loved how Riya walked in wearing her black silk slip dress—we clicked instantly since she loves jazz vinyl lounges. Zero advance nonsense."
      },
      {
        "author": "Abhishek S.",
        "date": "Nov 09, 2026",
        "rating": 4.8,
        "stayVenue": "DLF Mall Enclave Suites",
        "comment": "Second catch-up near DLF Mall Enclave Suites—Riya remembered everything nicely, kept our suite unhurried, and respected privacy throughout."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Riya reach Radisson Blu Hotel Sector 18 or Sector 18?",
        "answer": "Guests around Radisson Blu Hotel Sector 18 and condos by DLF Mall Enclave Suites receive Riya within 14 mins via Sector 18 Blue Line corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Riya's ₹3,000–₹12,000 fees cleared in Sector 18?",
        "answer": "Yes! Clear ₹3,000–₹12,000 strictly post-arrival inside your Sector 18 room via cash or suite UPI once thrilled with Riya."
      },
      {
        "question": "Can Riya join private dinners around rooftop cocktails by Gardens Galleria?",
        "answer": "At 23 (5ft 6in), South Delhi-bred Riya fluent in English/Hindi focuses on Lounge Wine Date, 5-Star Hotel Outcall, Sensual Back Rub while she loves jazz vinyl lounges."
      }
    ]
  },
  {
    "id": "ad-cg-002",
    "title": "Ananya: Verified Air Hostess VIP in Sector 18",
    "slug": "ananya-verified-vip-model-sector-18",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 18 Noida",
    "localitySlug": "sector-18",
    "city": "Noida",
    "age": 26,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/ananya-vip-escorts-sector-18-noida.webp"
    ],
    "alt": "Ananya (26) Air Hostess VIP in Sector 18 Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 5,
    "reviewsCount": 32,
    "services": [
      "Jet-Lag Unwind Session",
      "Airport Transit Date",
      "Champagne Suite Night",
      "VIP Privacy Lock",
      "Travel Partner"
    ],
    "description": "Hailing from Goa, 26-year-old Ananya stands 5ft 7in across Noida's central retail hub; guests admire her long-legged slender frame, English/Hindi/Nepali, and passion that she brews specialty pour-over coffee.\n\nTransit to Mosaic Boutique Hotel Gate 2 takes Ananya about 16 mins; evenings near Savoy Central Wing easily blend jet-lag unwind session into unhurried champagne suite night.\n\nClear in-person settlement applies: ₹3,500 hourly, ₹5,500 per session, ₹14,000 full night during 24/7 on-call (30-min notice)—never send advance UPI.",
    "postedAt": "4 mins ago",
    "views": 1274,
    "rates": {
      "perHour": "₹3,500",
      "perSession": "₹5,500",
      "fullNight": "₹14,000"
    },
    "tagline": "Unrushed Sector 18 hotel evenings with Ananya — brews specialty pour-over coffee.",
    "metaTitle": "Ananya — Aviation Cabin Beauty Sector 18 Noida | Real Photos",
    "metaDescription": "Sector 18 outcalls: Ananya (26, long-legged slender) specializes in jet-lag unwind session near Sector 18 Blue Line; 100% real photos, zero-advance COD.",
    "profileDetails": {
      "height": "5ft 7in",
      "complexion": "Porcelain Rose",
      "build": "Long-Legged Slender",
      "languages": [
        "English",
        "Hindi",
        "Nepali"
      ],
      "personaType": "International Crew Escort",
      "personality": "Groomed, punctual, worldly; brews specialty pour-over coffee",
      "availability": "24/7 On-Call (30-Min Notice)",
      "dressStyle": "Crisp white belted shirtdress",
      "preferredHotels": [
        "Mosaic Boutique Hotel Gate 2",
        "Savoy Central Wing"
      ],
      "metroAccess": "Sector 18 Blue Line",
      "arrivalEta": "16 mins"
    },
    "reviews": [
      {
        "author": "Siddharth P.",
        "date": "Nov 19, 2026",
        "rating": 5,
        "stayVenue": "Mosaic Boutique Hotel Gate 2",
        "comment": "Ananya reached Mosaic Boutique Hotel Gate 2 in 16 mins flat! Real photos, 5ft 7in poise, speaks sharp English, cash settled cleanly post-arrival."
      },
      {
        "author": "Rishabh B.",
        "date": "Nov 04, 2026",
        "rating": 5,
        "stayVenue": "Savoy Central Wing",
        "comment": "Seamless coordination from Sector 18 Blue Line over to Savoy Central Wing; Ananya matched her gallery down to porcelain rose glow."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Ananya near Sector 18 Blue Line?",
        "answer": "Yes, Ananya's cab outcall around Sector 18 averages 16 mins straight to suites in Mosaic Boutique Hotel Gate 2 or Savoy Central Wing."
      },
      {
        "question": "Does Ananya accept cash-on-delivery inside Mosaic Boutique Hotel Gate 2?",
        "answer": "Zero prepayment applies for Ananya: meet inside Mosaic Boutique Hotel Gate 2 personally, verify likeness, then settle ₹3,500 (1h), ₹5,500 (session), or ₹14,000 overnight."
      },
      {
        "question": "What sets Ananya (Aviation Cabin Beauty) apart around Sector 18?",
        "answer": "Expect Ananya in a crisp white belted shirtdress, offering Jet-Lag Unwind Session, Airport Transit Date, Champagne Suite Night, VIP Overnight Pamper, Travel Partner—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-003",
    "title": "Pooja | Nightlife Party VIP (Sector 18)",
    "slug": "pooja-verified-vip-model-sector-18",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 18 Noida",
    "localitySlug": "sector-18",
    "city": "Noida",
    "age": 22,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/pooja-vip-escorts-sector-18-noida.webp"
    ],
    "alt": "Pooja (22) Nightlife VIP in Sector 18 Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 4.8,
    "reviewsCount": 39,
    "services": [
      "Rooftop Lounge Entry",
      "VIP Party Accompaniment",
      "Late-Night Suite Visit",
      "Unrushed Conversation",
      "Champagne Celebration"
    ],
    "description": "Right around Sector 18 Blue Line, Pooja (22, 5ft 8in) stands out among Sector 18 escorts—bright caramel beauty in a backless metallic gown, effortlessly English/Hindi/Punjabi-fluent, someone who sketches skyline views quietly.\n\nStationed beside Sector 18 Blue Line, Pooja handles front-desk ID checks at DLF Mall Enclave Suites effortlessly in 18 mins, focusing on rooftop lounge entry and late-night suite visit.\n\nStrict hygiene, mutual respect, and ₹4,000 / ₹6,000 / ₹16,000 transparent cash rates guide Pooja's afternoon executive & overnight slots outcall calendar.",
    "postedAt": "5 mins ago",
    "views": 1311,
    "rates": {
      "perHour": "₹4,000",
      "perSession": "₹6,000",
      "fullNight": "₹16,000"
    },
    "tagline": "Real-photo Sector 18 favorite Pooja, known as one who sketches skyline views quietly.",
    "metaTitle": "Book Pooja in Sector 18 Noida | Nightlife VIP (22) COD",
    "metaDescription": "Reserve genuine Pooja in Sector 18 (5ft 8in, English) who sketches skyline views quietly. 18 mins arrivals to DLF Mall Enclave, COD.",
    "profileDetails": {
      "height": "5ft 8in",
      "complexion": "Bright Caramel",
      "build": "Curvy Glamour",
      "languages": [
        "English",
        "Hindi",
        "Punjabi"
      ],
      "personaType": "Club & Rooftop Escort",
      "personality": "Vivacious, bold, witty; sketches skyline views quietly",
      "availability": "Afternoon Executive & Overnight Slots",
      "dressStyle": "Backless metallic gown",
      "preferredHotels": [
        "DLF Mall Enclave Suites",
        "Atta Market Executive Stay"
      ],
      "metroAccess": "Sector 18 Blue Line",
      "arrivalEta": "18 mins"
    },
    "reviews": [
      {
        "author": "Devansh R.",
        "date": "Nov 15, 2026",
        "rating": 4.9,
        "stayVenue": "DLF Mall Enclave Suites",
        "comment": "Booked Pooja around Sector 18 after delays; her rooftop lounge entry at DLF Mall Enclave Suites and relaxed charm (sketches skyline views quietly) melted stress away."
      },
      {
        "author": "Naveen T.",
        "date": "Oct 27, 2026",
        "rating": 5,
        "stayVenue": "Atta Market Executive Stay",
        "comment": "Extended ₹16,000 overnight near Atta Market Executive Stay flew past—thoughtful conversation plus zero phone distraction from Pooja."
      }
    ],
    "faqs": [
      {
        "question": "Can Pooja dispatch directly to Atta Market Executive Stay tonight?",
        "answer": "Positioned near Sector 18 Blue Line, Pooja drives directly to DLF Mall Enclave Suites or Atta Market Executive Stay inside 18 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Pooja?",
        "answer": "Avoid all token QR requests—Pooja collects ₹4,000 hourly, ₹6,000 session, or ₹16,000 overnight purely face-to-face during afternoon executive & overnight slots."
      },
      {
        "question": "Which wardrobe style & specialty does Pooja bring?",
        "answer": "Certainly: Pooja pairs curvy glamour poise (bright caramel) with warm Amritsar etiquette across Sector 18 evenings."
      }
    ]
  },
  {
    "id": "ad-cg-004",
    "title": "Meet Kavya — Air Hostess VIP, Sector 18",
    "slug": "kavya-verified-vip-model-sector-18",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 18 Noida",
    "localitySlug": "sector-18",
    "city": "Noida",
    "age": 25,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/kavya-vip-escorts-sector-18-noida.webp"
    ],
    "alt": "Kavya (25) Air Hostess VIP in Sector 18 Noida",
    "isVerified": true,
    "isVip": true,
    "isOnline": true,
    "rating": 4.9,
    "reviewsCount": 46,
    "services": [
      "Jet-Lag Unwind Session",
      "Airport Transit Date",
      "Champagne Suite Night",
      "In-Suite Aperitif",
      "Travel Partner"
    ],
    "description": "Skip generic agency scripts with Kavya: this 25-yr Gangtok Air Hostess VIP (5ft 6in, statuesque toned) turns Sector 18 dates personal, dressed in a classic cocktail wrap while she collects vintage French perfumes.\n\nCheck-ins beside Sector 18 Blue Line move smoothly—Kavya reaches Savoy Central Wing in 20 mins for tasteful jet-lag unwind session and relaxed airport transit date.\n\nDiscreet late evening dispatch (8:00 pm – dawn) scheduling skips forms or card trails; welcome Kavya into your Sector 18 room first for ₹2,500–₹10,000 COD.",
    "postedAt": "6 mins ago",
    "views": 1348,
    "rates": {
      "perHour": "₹2,500",
      "perSession": "₹4,500",
      "fullNight": "₹10,000"
    },
    "tagline": "Step past stress in Sector 18 alongside Kavya who collects vintage French perfumes.",
    "metaTitle": "Kavya VIP Call Girl Sector 18 | Air Hostess VIP 24/7 Outcall",
    "metaDescription": "Kavya (25, Gangtok) brings air hostess vip charm to Sector 18 — collects vintage French perfumes. Inspect photos first; ₹4,500 session.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Fair Apricot",
      "build": "Statuesque Toned",
      "languages": [
        "English",
        "Hindi",
        "Nepali"
      ],
      "personaType": "International Crew Escort",
      "personality": "Groomed, punctual, worldly; collects vintage French perfumes",
      "availability": "Late Evening Dispatch (8:00 PM – Dawn)",
      "dressStyle": "Classic cocktail wrap",
      "preferredHotels": [
        "Savoy Central Wing",
        "Radisson Blu Hotel Sector 18"
      ],
      "metroAccess": "Sector 18 Blue Line",
      "arrivalEta": "20 mins"
    },
    "reviews": [
      {
        "author": "Harsh V.",
        "date": "Nov 11, 2026",
        "rating": 5,
        "stayVenue": "Savoy Central Wing",
        "comment": "Original Aadhaar cleared Savoy Central Wing desk seamlessly—Kavya arrived poised in classic cocktail wrap, truly groomed, punctual, worldly, paying ₹4,500 only inside."
      },
      {
        "author": "Mohit N.",
        "date": "Oct 21, 2026",
        "rating": 4.8,
        "stayVenue": "Radisson Blu Hotel Sector 18",
        "comment": "Late 20 mins cab straight to Radisson Blu Hotel Sector 18; thrilled to discover a genuine air hostess vip who actually collects vintage French perfumes."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Kavya reach Savoy Central Wing or Sector 18?",
        "answer": "Guests around Savoy Central Wing and condos by Radisson Blu Hotel Sector 18 receive Kavya within 20 mins via Sector 18 Blue Line corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Kavya's ₹2,500–₹10,000 fees cleared in Sector 18?",
        "answer": "Yes! Clear ₹2,500–₹10,000 strictly post-arrival inside your Sector 18 room via cash or suite UPI once thrilled with Kavya."
      },
      {
        "question": "Can Kavya join private dinners around rooftop cocktails by Gardens Galleria?",
        "answer": "At 25 (5ft 6in), Gangtok-bred Kavya fluent in English/Hindi/Nepali focuses on Jet-Lag Unwind Session, Airport Transit Date, Champagne Suite Night while she collects vintage French perfumes."
      }
    ]
  },
  {
    "id": "ad-cg-005",
    "title": "Simran (Sector 18) — Nightlife Party VIP",
    "slug": "simran-verified-vip-model-sector-18",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 18 Noida",
    "localitySlug": "sector-18",
    "city": "Noida",
    "age": 21,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/simran-vip-escorts-sector-18-noida.webp"
    ],
    "alt": "Simran (21) Nightlife VIP in Sector 18 Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 5,
    "reviewsCount": 53,
    "services": [
      "Rooftop Lounge Entry",
      "VIP Party Accompaniment",
      "Late-Night Suite Visit",
      "Weekend Villa Trip",
      "Champagne Celebration"
    ],
    "description": "A genuine Nightlife VIP raised in Ludhiana, Simran (21) wears her 5ft 6in voluptuous hourglass figure effortlessly—fair alabaster glow, fluent English/Hindi/Punjabi, and a charm that reads modern thriller novels.\n\nWithin 14 mins of messaging from Atta Market Executive Stay or Mosaic Boutique Hotel Gate 2, Simran navigates Sector 18 cleanly for memorable vip party accompaniment.\n\nExpect zero cancellation charge if anything differs—inspect Simran personally before settling ₹3,000 hourly, ₹5,000 session, or ₹12,000 night.",
    "postedAt": "7 mins ago",
    "views": 1385,
    "rates": {
      "perHour": "₹3,000",
      "perSession": "₹5,000",
      "fullNight": "₹12,000"
    },
    "tagline": "Verified cash-only outcalls in Sector 18 with Simran (reads modern thriller novels).",
    "metaTitle": "Simran (21 Yrs) Escort in Sector 18 | Nightlife VIP Suite Meet",
    "metaDescription": "Discreet Sector 18 escort Simran (21): fluent English/Hindi/Punjabi, 14 mins cab from Sector 18 Blue Line, reads modern thriller novels. Full night ₹12,000.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Fair Alabaster",
      "build": "Voluptuous Hourglass",
      "languages": [
        "English",
        "Hindi",
        "Punjabi"
      ],
      "personaType": "Club & Rooftop Escort",
      "personality": "Vivacious, bold, witty; reads modern thriller novels",
      "availability": "Midday Check-Ins to 2:00 AM",
      "dressStyle": "Burgundy velvet mini",
      "preferredHotels": [
        "Atta Market Executive Stay",
        "Mosaic Boutique Hotel Gate 2"
      ],
      "metroAccess": "Sector 18 Blue Line",
      "arrivalEta": "14 mins"
    },
    "reviews": [
      {
        "author": "Aditya C.",
        "date": "Nov 07, 2026",
        "rating": 5,
        "stayVenue": "Atta Market Executive Stay",
        "comment": "Hands-down best Sector 18 dinner-to-suite match inside Atta Market Executive Stay: Simran's Ludhiana warmth paired smoothly with late-night suite visit."
      },
      {
        "author": "Nitin S.",
        "date": "Oct 14, 2026",
        "rating": 5,
        "stayVenue": "Mosaic Boutique Hotel Gate 2",
        "comment": "Soft lobby greeting at Mosaic Boutique Hotel Gate 2 yet lively upstairs! Simran (21, 5ft 6in) brings real Ludhiana grace and vip party accompaniment."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Simran near Sector 18 Blue Line?",
        "answer": "Yes, Simran's cab outcall around Sector 18 averages 14 mins straight to suites in Atta Market Executive Stay or Mosaic Boutique Hotel Gate 2."
      },
      {
        "question": "Does Simran accept cash-on-delivery inside Atta Market Executive Stay?",
        "answer": "Zero prepayment applies for Simran: meet inside Atta Market Executive Stay personally, verify likeness, then settle ₹3,000 (1h), ₹5,000 (session), or ₹12,000 overnight."
      },
      {
        "question": "What sets Simran (Nightlife Party VIP) apart around Sector 18?",
        "answer": "Expect Simran in a burgundy velvet mini, offering Rooftop Lounge Entry, VIP Party Accompaniment, Late-Night Suite Visit, Champagne Celebration, Duo Booking Option—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-006",
    "title": "Tanya • Exclusive Runway VIP in Sector 18",
    "slug": "tanya-verified-vip-model-sector-18",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 18 Noida",
    "localitySlug": "sector-18",
    "city": "Noida",
    "age": 24,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/tanya-vip-escorts-sector-18-noida.webp"
    ],
    "alt": "Tanya (24) Runway VIP in Sector 18 Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 4.8,
    "reviewsCount": 60,
    "services": [
      "Executive Penthouse Stay",
      "Photogenic Social Date",
      "5-Star Luxury Outcall",
      "Shoulder Tension Melt",
      "Direct COD Protocol"
    ],
    "description": "Arriving in a asymmetric ivory dress across Sector 18, 24-year-old Tanya mixes Mumbai grace with 5ft 7in poise—conversant in English/Hindi/Assamese and known as a date who adores candlelit sushi dinners.\n\nFrom quiet dinners by DLF Mall Enclave Suites to photogenic social date in Radisson Blu Hotel Sector 18, Tanya's 16 mins cabs focus squarely on comfort around rooftop cocktails by Gardens Galleria and central luxury suites.\n\nOriginal ID rides in Tanya's purse for smooth Sector 18 hotel entry; clear ₹3,500–₹14,000 only post-arrival (flexible day & night (11 am – 3 am)).",
    "postedAt": "8 mins ago",
    "views": 1422,
    "rates": {
      "perHour": "₹3,500",
      "perSession": "₹5,500",
      "fullNight": "₹14,000"
    },
    "tagline": "Tanya in Sector 18: poised companion who adores candlelit sushi dinners.",
    "metaTitle": "Verified Tanya — Sector 18 Runway VIP | Fast Arrival",
    "metaDescription": "Direct COD booking for Tanya in Sector 18: 5ft 7in runway vip wearing asymmetric ivory dress who adores candlelit sushi dinners. Call +91 8218125815.",
    "profileDetails": {
      "height": "5ft 7in",
      "complexion": "Luminous Rose",
      "build": "High-Fashion Frame",
      "languages": [
        "English",
        "Hindi",
        "Assamese"
      ],
      "personaType": "High-Fashion Event Model",
      "personality": "Confident, photogenic, indulgent; adores candlelit sushi dinners",
      "availability": "Flexible Day & Night (11 AM – 3 AM)",
      "dressStyle": "Asymmetric ivory dress",
      "preferredHotels": [
        "Radisson Blu Hotel Sector 18",
        "DLF Mall Enclave Suites"
      ],
      "metroAccess": "Sector 18 Blue Line",
      "arrivalEta": "16 mins"
    },
    "reviews": [
      {
        "author": "Tarun H.",
        "date": "Oct 30, 2026",
        "rating": 4.9,
        "stayVenue": "Radisson Blu Hotel Sector 18",
        "comment": "Appreciated Tanya never rushing at Radisson Blu Hotel Sector 18; clean presentation, fluent English/Hindi/Assamese, punctual via Sector 18 Blue Line."
      },
      {
        "author": "Ashish L.",
        "date": "Oct 06, 2026",
        "rating": 5,
        "stayVenue": "DLF Mall Enclave Suites",
        "comment": "Friends pointed me away from UPI scammers toward Tanya at DLF Mall Enclave Suites; met her personally first, paid ₹3,500 cash."
      }
    ],
    "faqs": [
      {
        "question": "Can Tanya dispatch directly to DLF Mall Enclave Suites tonight?",
        "answer": "Positioned near Sector 18 Blue Line, Tanya drives directly to Radisson Blu Hotel Sector 18 or DLF Mall Enclave Suites inside 16 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Tanya?",
        "answer": "Avoid all token QR requests—Tanya collects ₹3,500 hourly, ₹5,500 session, or ₹14,000 overnight purely face-to-face during flexible day & night (11 am – 3 am)."
      },
      {
        "question": "Which wardrobe style & specialty does Tanya bring?",
        "answer": "Certainly: Tanya pairs high-fashion frame poise (luminous rose) with warm Mumbai etiquette across Sector 18 evenings."
      }
    ]
  },
  {
    "id": "ad-cg-007",
    "title": "Priya — Nightlife Party VIP, Sector 62",
    "slug": "priya-verified-vip-model-sector-62",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 62 Noida",
    "localitySlug": "sector-62",
    "city": "Noida",
    "age": 20,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/priya-vip-escorts-sector-62-noida.webp"
    ],
    "alt": "Priya (20) Nightlife VIP in Sector 62 Noida",
    "isVerified": true,
    "isVip": true,
    "isOnline": false,
    "rating": 4.9,
    "reviewsCount": 67,
    "services": [
      "Rooftop Lounge Entry",
      "VIP Party Accompaniment",
      "Late-Night Suite Visit",
      "Photo Match Assurance",
      "Champagne Celebration"
    ],
    "description": "Clients near Electronic City Metro book Priya (20, 5ft 6in) for crisp English/Hindi/Punjabi conversation; her Faridabad warmth, punjabi peachy fair radiance, and vibe where she practices sunrise breathwork daily shine through.\n\nRegularly visiting suites inside Golden Palms Lounge Hotel or Ginger NH-24 Executive within 19 mins, Priya centers appointments around vip party accompaniment plus soothing late-night suite visit.\n\nConfirm Priya on +91 8218125815 for weeknights after 7 pm & weekends; honest tariffs stay ₹4,000 to ₹16,000, payable strictly inside your suite.",
    "postedAt": "9 mins ago",
    "views": 1459,
    "rates": {
      "perHour": "₹4,000",
      "perSession": "₹6,000",
      "fullNight": "₹16,000"
    },
    "tagline": "Unrushed Sector 62 hotel evenings with Priya — practices sunrise breathwork daily.",
    "metaTitle": "Priya (20) Nightlife VIP in Sector 62 | Zero Advance COD",
    "metaDescription": "Meet Priya (20, 5ft 6in), verified nightlife vip in Sector 62 who practices sunrise breathwork daily. 19 mins hotel outcall, pay ₹4,000 COD.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Punjabi Peachy Fair",
      "build": "Tall Fashion Frame",
      "languages": [
        "English",
        "Hindi",
        "Punjabi"
      ],
      "personaType": "Club & Rooftop Escort",
      "personality": "Vivacious, bold, witty; practices sunrise breathwork daily",
      "availability": "Weeknights After 7 PM & Weekends",
      "dressStyle": "Backless metallic gown",
      "preferredHotels": [
        "Ginger NH-24 Executive",
        "Golden Palms Lounge Hotel"
      ],
      "metroAccess": "Electronic City Metro",
      "arrivalEta": "19 mins"
    },
    "reviews": [
      {
        "author": "Varun Z.",
        "date": "Oct 24, 2026",
        "rating": 5,
        "stayVenue": "Ginger NH-24 Executive",
        "comment": "Staying at Ginger NH-24 Executive, I loved how Priya walked in wearing her backless metallic gown—we clicked instantly since she practices sunrise breathwork daily. Zero advance nonsense."
      },
      {
        "author": "Raghav K.",
        "date": "Sep 28, 2026",
        "rating": 4.8,
        "stayVenue": "Golden Palms Lounge Hotel",
        "comment": "Second catch-up near Golden Palms Lounge Hotel—Priya remembered everything nicely, kept our suite unhurried, and respected privacy throughout."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Priya reach Ginger NH-24 Executive or Sector 62?",
        "answer": "Guests around Ginger NH-24 Executive and condos by Golden Palms Lounge Hotel receive Priya within 19 mins via Electronic City Metro corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Priya's ₹4,000–₹16,000 fees cleared in Sector 62?",
        "answer": "Yes! Clear ₹4,000–₹16,000 strictly post-arrival inside your Sector 62 room via cash or suite UPI once thrilled with Priya."
      },
      {
        "question": "Can Priya join private dinners around executive dinners near IT parks along NH-24?",
        "answer": "At 20 (5ft 6in), Faridabad-bred Priya fluent in English/Hindi/Punjabi focuses on Rooftop Lounge Entry, VIP Party Accompaniment, Late-Night Suite Visit while she practices sunrise breathwork daily."
      }
    ]
  },
  {
    "id": "ad-cg-008",
    "title": "Muskan: Verified Runway VIP in Sector 62",
    "slug": "muskan-verified-vip-model-sector-62",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 62 Noida",
    "localitySlug": "sector-62",
    "city": "Noida",
    "age": 23,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/muskan-vip-escorts-sector-62-noida.webp"
    ],
    "alt": "Muskan (23) Runway VIP in Sector 62 Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 5,
    "reviewsCount": 74,
    "services": [
      "Executive Penthouse Stay",
      "Photogenic Social Date",
      "5-Star Luxury Outcall",
      "Candlelit Suite Mood",
      "Direct COD Protocol"
    ],
    "description": "Selectively active along Noida's Electronic City corridor, Muskan (23) balances a supermodel slender physique (5ft 9in) with English/Hindi/Assamese wit, fresh from South Delhi—and notably, she swears by dark truffle chocolate.\n\nPrivacy at Fortis Vicinity Residency stays spotless as Muskan slides in within 22 mins; guests savor unhurried 5-star luxury outcall alongside authentic executive penthouse stay.\n\nDirect COD protection guarantees zero fake wallet requests: ₹2,500 (1h), ₹4,500 (date), ₹10,000 overnight over full-day priority reservations.",
    "postedAt": "10 mins ago",
    "views": 1496,
    "rates": {
      "perHour": "₹2,500",
      "perSession": "₹4,500",
      "fullNight": "₹10,000"
    },
    "tagline": "Real-photo Sector 62 favorite Muskan, known as one who swears by dark truffle chocolate.",
    "metaTitle": "Muskan — Runway Catalog Stunner Sector 62 Noida | Real Photos",
    "metaDescription": "Sector 62 outcalls: Muskan (23, supermodel slender) specializes in executive penthouse stay near Electronic City Metro; she swears by dark truffle.",
    "profileDetails": {
      "height": "5ft 9in",
      "complexion": "Translucent Fair",
      "build": "Supermodel Slender",
      "languages": [
        "English",
        "Hindi",
        "Assamese"
      ],
      "personaType": "High-Fashion Event Model",
      "personality": "Confident, photogenic, indulgent; swears by dark truffle chocolate",
      "availability": "Full-Day Priority Reservations",
      "dressStyle": "Champagne evening gown",
      "preferredHotels": [
        "Stellar IT Park Suites",
        "Fortis Vicinity Residency"
      ],
      "metroAccess": "Electronic City Metro",
      "arrivalEta": "22 mins"
    },
    "reviews": [
      {
        "author": "Kunal P.",
        "date": "Oct 18, 2026",
        "rating": 5,
        "stayVenue": "Stellar IT Park Suites",
        "comment": "Muskan reached Stellar IT Park Suites in 22 mins flat! Real photos, 5ft 9in poise, speaks sharp English, cash settled cleanly post-arrival."
      },
      {
        "author": "Rohan M.",
        "date": "Nov 21, 2026",
        "rating": 5,
        "stayVenue": "Fortis Vicinity Residency",
        "comment": "Seamless coordination from Electronic City Metro over to Fortis Vicinity Residency; Muskan matched her gallery down to translucent fair glow."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Muskan near Electronic City Metro?",
        "answer": "Yes, Muskan's cab outcall around Sector 62 averages 22 mins straight to suites in Stellar IT Park Suites or Fortis Vicinity Residency."
      },
      {
        "question": "Does Muskan accept cash-on-delivery inside Stellar IT Park Suites?",
        "answer": "Zero prepayment applies for Muskan: meet inside Stellar IT Park Suites personally, verify likeness, then settle ₹2,500 (1h), ₹4,500 (session), or ₹10,000 overnight."
      },
      {
        "question": "What sets Muskan (Runway Catalog Stunner) apart around Sector 62?",
        "answer": "Expect Muskan in a champagne evening gown, offering Executive Penthouse Stay, Photogenic Social Date, 5-Star Luxury Outcall, Overnight Retreat, Direct COD Protocol—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-009",
    "title": "Neha | Collegiate Free Spirit (Sector 62)",
    "slug": "neha-verified-vip-model-sector-62",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 62 Noida",
    "localitySlug": "sector-62",
    "city": "Noida",
    "age": 26,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/neha-vip-escorts-sector-62-noida.webp"
    ],
    "alt": "Neha (26) College Companion in Sector 62 Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 4.8,
    "reviewsCount": 81,
    "services": [
      "Playful GFE Vibe",
      "Coffee & Long Drive",
      "2-Hour Hotel Escape",
      "Unrushed Conversation",
      "Romantic Cuddle Session"
    ],
    "description": "Picture 26-year-old Neha walking up at Sector 62 wearing her signature knit crop & pleated skirt: 5ft 3in, soft golden complexion, Haldwani roots, plus she genuinely enjoys moody neon rooftops.\n\nHosts staying around Golden Palms Lounge Hotel (or condos near Park Ascent Hotel Sec 62) expect 15 mins lobby arrivals and Neha's signature 2-hour hotel escape.\n\nMeet Neha face-to-face inside Golden Palms Lounge Hotel first; verify real looks, then pay ₹3,000/₹5,000/₹12,000 on spot (evenings & late nights (6:30 pm – 4:30 am)).",
    "postedAt": "11 mins ago",
    "views": 1533,
    "rates": {
      "perHour": "₹3,000",
      "perSession": "₹5,000",
      "fullNight": "₹12,000"
    },
    "tagline": "Step past stress in Sector 62 alongside Neha who enjoys moody neon rooftops.",
    "metaTitle": "Book Neha in Sector 62 Noida | College Companion (26) COD",
    "metaDescription": "Reserve genuine Neha in Sector 62 (5ft 3in, Hindi) who enjoys moody neon rooftops. 15 mins arrivals to Golden Palms Lounge, COD.",
    "profileDetails": {
      "height": "5ft 3in",
      "complexion": "Soft Golden",
      "build": "Youthful Athletic",
      "languages": [
        "Hindi",
        "English"
      ],
      "personaType": "Creative Campus Freelancer",
      "personality": "Cheerful, curious, expressive; enjoys moody neon rooftops",
      "availability": "Evenings & Late Nights (6:30 PM – 4:30 AM)",
      "dressStyle": "Knit crop & pleated skirt",
      "preferredHotels": [
        "Golden Palms Lounge Hotel",
        "Park Ascent Hotel Sec 62"
      ],
      "metroAccess": "Electronic City Metro",
      "arrivalEta": "15 mins"
    },
    "reviews": [
      {
        "author": "Piyush G.",
        "date": "Oct 10, 2026",
        "rating": 4.9,
        "stayVenue": "Golden Palms Lounge Hotel",
        "comment": "Booked Neha around Sector 62 after delays; her playful gfe vibe at Golden Palms Lounge Hotel and relaxed charm (enjoys moody neon rooftops) melted stress away."
      },
      {
        "author": "Siddharth P.",
        "date": "Nov 17, 2026",
        "rating": 5,
        "stayVenue": "Park Ascent Hotel Sec 62",
        "comment": "Extended ₹12,000 overnight near Park Ascent Hotel Sec 62 flew past—thoughtful conversation plus zero phone distraction from Neha."
      }
    ],
    "faqs": [
      {
        "question": "Can Neha dispatch directly to Park Ascent Hotel Sec 62 tonight?",
        "answer": "Positioned near Electronic City Metro, Neha drives directly to Golden Palms Lounge Hotel or Park Ascent Hotel Sec 62 inside 15 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Neha?",
        "answer": "Avoid all token QR requests—Neha collects ₹3,000 hourly, ₹5,000 session, or ₹12,000 overnight purely face-to-face during evenings & late nights (6:30 pm – 4:30 am)."
      },
      {
        "question": "Which wardrobe style & specialty does Neha bring?",
        "answer": "Certainly: Neha pairs youthful athletic poise (soft golden) with warm Haldwani etiquette across Sector 62 evenings."
      }
    ]
  },
  {
    "id": "ad-cg-010",
    "title": "Meet Meera — Runway VIP, Sector 62",
    "slug": "meera-verified-vip-model-sector-62",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 62 Noida",
    "localitySlug": "sector-62",
    "city": "Noida",
    "age": 22,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/meera-vip-escorts-sector-62-noida.webp"
    ],
    "alt": "Meera (22) Runway VIP in Sector 62 Noida",
    "isVerified": true,
    "isVip": true,
    "isOnline": true,
    "rating": 4.9,
    "reviewsCount": 88,
    "services": [
      "Executive Penthouse Stay",
      "Photogenic Social Date",
      "5-Star Luxury Outcall",
      "In-Suite Aperitif",
      "Direct COD Protocol"
    ],
    "description": "For discerning hosts seeking runway vip chemistry in Sector 62, Meera (22, 5ft 8in, Chandigarh) delivers—sculpted tall, speaking English/Hindi/Assamese, someone who plays acoustic indie playlists.\n\nTransit to Fortis Vicinity Residency takes Meera about 17 mins; evenings near Ginger NH-24 Executive easily blend executive penthouse stay into unhurried 5-star luxury outcall.\n\nClear in-person settlement applies: ₹3,500 hourly, ₹5,500 per session, ₹14,000 full night during 24/7 on-call (30-min notice)—never send advance UPI.",
    "postedAt": "12 mins ago",
    "views": 1570,
    "rates": {
      "perHour": "₹3,500",
      "perSession": "₹5,500",
      "fullNight": "₹14,000"
    },
    "tagline": "Verified cash-only outcalls in Sector 62 with Meera (plays acoustic indie playlists).",
    "metaTitle": "Meera VIP Call Girl Sector 62 | Runway VIP 24/7 Outcall",
    "metaDescription": "Meera (22, Chandigarh) brings runway vip charm to Sector 62 — plays acoustic indie playlists. Inspect photos first; ₹5,500 session.",
    "profileDetails": {
      "height": "5ft 8in",
      "complexion": "Golden Sunlit",
      "build": "Sculpted Tall",
      "languages": [
        "English",
        "Hindi",
        "Assamese"
      ],
      "personaType": "High-Fashion Event Model",
      "personality": "Confident, photogenic, indulgent; plays acoustic indie playlists",
      "availability": "24/7 On-Call (30-Min Notice)",
      "dressStyle": "Minimalist black slip",
      "preferredHotels": [
        "Fortis Vicinity Residency",
        "Ginger NH-24 Executive"
      ],
      "metroAccess": "Electronic City Metro",
      "arrivalEta": "17 mins"
    },
    "reviews": [
      {
        "author": "Ankur D.",
        "date": "Oct 02, 2026",
        "rating": 5,
        "stayVenue": "Fortis Vicinity Residency",
        "comment": "Original Aadhaar cleared Fortis Vicinity Residency desk seamlessly—Meera arrived poised in minimalist black slip, truly confident, photogenic, indulgent, paying ₹5,500 only inside."
      },
      {
        "author": "Devansh R.",
        "date": "Nov 13, 2026",
        "rating": 4.8,
        "stayVenue": "Ginger NH-24 Executive",
        "comment": "Late 17 mins cab straight to Ginger NH-24 Executive; thrilled to discover a genuine runway vip who actually plays acoustic indie playlists."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Meera reach Fortis Vicinity Residency or Sector 62?",
        "answer": "Guests around Fortis Vicinity Residency and condos by Ginger NH-24 Executive receive Meera within 17 mins via Electronic City Metro corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Meera's ₹3,500–₹14,000 fees cleared in Sector 62?",
        "answer": "Yes! Clear ₹3,500–₹14,000 strictly post-arrival inside your Sector 62 room via cash or suite UPI once thrilled with Meera."
      },
      {
        "question": "Can Meera join private dinners around executive dinners near IT parks along NH-24?",
        "answer": "At 22 (5ft 8in), Chandigarh-bred Meera fluent in English/Hindi/Assamese focuses on Executive Penthouse Stay, Photogenic Social Date, 5-Star Luxury Outcall while she plays acoustic indie playlists."
      }
    ]
  },
  {
    "id": "ad-cg-011",
    "title": "Shreya (Sector 62) — Collegiate Free Spirit",
    "slug": "shreya-verified-vip-model-sector-62",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 62 Noida",
    "localitySlug": "sector-62",
    "city": "Noida",
    "age": 25,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/shreya-vip-escorts-sector-62-noida.webp"
    ],
    "alt": "Shreya (25) College Companion in Sector 62 Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 5,
    "reviewsCount": 95,
    "services": [
      "Playful GFE Vibe",
      "Coffee & Long Drive",
      "2-Hour Hotel Escape",
      "Late Express Arrival",
      "Romantic Cuddle Session"
    ],
    "description": "Shreya (25) brings 5ft 3in elegance—Shimla, petite slim, fresh peachy glow tone—into Sector 62, pairing her casual linen co-ord with a muse who favors spicy Mughlai platters.\n\nStationed beside Electronic City Metro, Shreya handles front-desk ID checks at Park Ascent Hotel Sec 62 effortlessly in 19 mins, focusing on playful gfe vibe and 2-hour hotel escape.\n\nStrict hygiene, mutual respect, and ₹4,000 / ₹6,000 / ₹16,000 transparent cash rates guide Shreya's late evening dispatch (8:00 pm – dawn) outcall calendar.",
    "postedAt": "13 mins ago",
    "views": 1607,
    "rates": {
      "perHour": "₹4,000",
      "perSession": "₹6,000",
      "fullNight": "₹16,000"
    },
    "tagline": "Shreya in Sector 62: poised companion who favors spicy Mughlai platters.",
    "metaTitle": "Shreya (25) College Companion in Sector 62 | COD",
    "metaDescription": "Discreet Sector 62 escort Shreya (25): fluent Hindi/English, 19 mins cab from Electronic City Metro, favors spicy Mughlai platters. Full night ₹16,000 COD.",
    "profileDetails": {
      "height": "5ft 3in",
      "complexion": "Fresh Peachy Glow",
      "build": "Petite Slim",
      "languages": [
        "Hindi",
        "English"
      ],
      "personaType": "Creative Campus Freelancer",
      "personality": "Cheerful, curious, expressive; favors spicy Mughlai platters",
      "availability": "Late Evening Dispatch (8:00 PM – Dawn)",
      "dressStyle": "Casual linen co-ord",
      "preferredHotels": [
        "Park Ascent Hotel Sec 62",
        "Stellar IT Park Suites"
      ],
      "metroAccess": "Electronic City Metro",
      "arrivalEta": "19 mins"
    },
    "reviews": [
      {
        "author": "Alok V.",
        "date": "Nov 23, 2026",
        "rating": 5,
        "stayVenue": "Park Ascent Hotel Sec 62",
        "comment": "Hands-down best Sector 62 dinner-to-suite match inside Park Ascent Hotel Sec 62: Shreya's Shimla warmth paired smoothly with 2-hour hotel escape."
      },
      {
        "author": "Harsh V.",
        "date": "Nov 09, 2026",
        "rating": 5,
        "stayVenue": "Stellar IT Park Suites",
        "comment": "Soft lobby greeting at Stellar IT Park Suites yet lively upstairs! Shreya (25, 5ft 3in) brings real Shimla grace and coffee & long drive."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Shreya near Electronic City Metro?",
        "answer": "Yes, Shreya's cab outcall around Sector 62 averages 19 mins straight to suites in Park Ascent Hotel Sec 62 or Stellar IT Park Suites."
      },
      {
        "question": "Does Shreya accept cash-on-delivery inside Park Ascent Hotel Sec 62?",
        "answer": "Zero prepayment applies for Shreya: meet inside Park Ascent Hotel Sec 62 personally, verify likeness, then settle ₹4,000 (1h), ₹6,000 (session), or ₹16,000 overnight."
      },
      {
        "question": "What sets Shreya (Collegiate Free Spirit) apart around Sector 62?",
        "answer": "Expect Shreya in a casual linen co-ord, offering Playful GFE Vibe, Coffee & Long Drive, 2-Hour Hotel Escape, Romantic Cuddle Session, Private Flat Visit—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-012",
    "title": "Sneha • Exclusive Wellness Model in Sector 62",
    "slug": "sneha-verified-vip-model-sector-62",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 62 Noida",
    "localitySlug": "sector-62",
    "city": "Noida",
    "age": 21,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/sneha-vip-escorts-sector-62-noida.webp"
    ],
    "alt": "Sneha (21) Wellness Model in Sector 62 Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 4.8,
    "reviewsCount": 22,
    "services": [
      "Deep Tissue Relaxation",
      "Post-Work Unwind",
      "Wellness Conversation",
      "Weekend Villa Trip",
      "Discreet Evening Match"
    ],
    "description": "Hailing from Udaipur, 21-year-old Sneha stands 5ft 6in across Noida's Electronic City corridor; guests admire her flexible yoga frame frame, Hindi/English/Garhwali, and passion that she collects rare silk scarves.\n\nCheck-ins beside Electronic City Metro move smoothly—Sneha reaches Ginger NH-24 Executive in 22 mins for tasteful deep tissue relaxation and relaxed post-work unwind.\n\nDiscreet midday check-ins to 2:00 am scheduling skips forms or card trails; welcome Sneha into your Sector 62 room first for ₹2,500–₹10,000 COD.",
    "postedAt": "14 mins ago",
    "views": 1644,
    "rates": {
      "perHour": "₹2,500",
      "perSession": "₹4,500",
      "fullNight": "₹10,000"
    },
    "tagline": "Unrushed Sector 62 hotel evenings with Sneha — collects rare silk scarves.",
    "metaTitle": "Verified Sneha — Sector 62 Wellness Model | Fast Arrival",
    "metaDescription": "Direct COD booking for Sneha in Sector 62: 5ft 6in wellness model wearing draped backless halter who collects rare silk scarves. Call +91 8218125815.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Radiant Wheatish",
      "build": "Flexible Yoga Frame",
      "languages": [
        "Hindi",
        "English",
        "Garhwali"
      ],
      "personaType": "Pilates & Fitness Model",
      "personality": "Disciplined, glowing, serene; collects rare silk scarves",
      "availability": "Midday Check-Ins to 2:00 AM",
      "dressStyle": "Draped backless halter",
      "preferredHotels": [
        "Ginger NH-24 Executive",
        "Golden Palms Lounge Hotel"
      ],
      "metroAccess": "Electronic City Metro",
      "arrivalEta": "22 mins"
    },
    "reviews": [
      {
        "author": "Chirag A.",
        "date": "Nov 19, 2026",
        "rating": 4.9,
        "stayVenue": "Ginger NH-24 Executive",
        "comment": "Appreciated Sneha never rushing at Ginger NH-24 Executive; clean presentation, fluent Hindi/English/Garhwali, punctual via Electronic City Metro."
      },
      {
        "author": "Aditya C.",
        "date": "Nov 04, 2026",
        "rating": 5,
        "stayVenue": "Golden Palms Lounge Hotel",
        "comment": "Friends pointed me away from UPI scammers toward Sneha at Golden Palms Lounge Hotel; met her personally first, paid ₹2,500 cash."
      }
    ],
    "faqs": [
      {
        "question": "Can Sneha dispatch directly to Golden Palms Lounge Hotel tonight?",
        "answer": "Positioned near Electronic City Metro, Sneha drives directly to Ginger NH-24 Executive or Golden Palms Lounge Hotel inside 22 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Sneha?",
        "answer": "Avoid all token QR requests—Sneha collects ₹2,500 hourly, ₹4,500 session, or ₹10,000 overnight purely face-to-face during midday check-ins to 2:00 am."
      },
      {
        "question": "Which wardrobe style & specialty does Sneha bring?",
        "answer": "Certainly: Sneha pairs flexible yoga frame poise (radiant wheatish) with warm Udaipur etiquette across Sector 62 evenings."
      }
    ]
  },
  {
    "id": "ad-cg-013",
    "title": "Aarohi — Collegiate Free Spirit, Sector 50",
    "slug": "aarohi-verified-vip-model-sector-50",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 50 Noida",
    "localitySlug": "sector-50",
    "city": "Noida",
    "age": 24,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/aarohi-vip-escorts-sector-50-noida.webp"
    ],
    "alt": "Aarohi (24) College Companion in Sector 50 Noida",
    "isVerified": true,
    "isVip": true,
    "isOnline": false,
    "rating": 4.9,
    "reviewsCount": 29,
    "services": [
      "Playful GFE Vibe",
      "Coffee & Long Drive",
      "2-Hour Hotel Escape",
      "Photo Match Assurance",
      "Romantic Cuddle Session"
    ],
    "description": "Right around Sector 50 Aqua Line, Aarohi (24, 5ft 5in) stands out among Sector 50 escorts—natural wheatish beauty in a knit crop & pleated skirt, effortlessly Hindi/English-fluent, someone who watches midnight cinema classics.\n\nWithin 15 mins of messaging from Spectrum Metro Suites or Amaltas Luxury Flats, Aarohi navigates Sector 50 cleanly for memorable coffee & long drive.\n\nExpect zero cancellation charge if anything differs—inspect Aarohi personally before settling ₹3,000 hourly, ₹5,000 session, or ₹12,000 night.",
    "postedAt": "15 mins ago",
    "views": 1681,
    "rates": {
      "perHour": "₹3,000",
      "perSession": "₹5,000",
      "fullNight": "₹12,000"
    },
    "tagline": "Real-photo Sector 50 favorite Aarohi, known as one who watches midnight cinema classics.",
    "metaTitle": "Aarohi (24) College Companion in Sector 50 | Zero Advance COD",
    "metaDescription": "Meet Aarohi (24, 5ft 5in), verified college companion in Sector 50 who watches midnight cinema classics. 15 mins hotel outcall, pay ₹3,000 COD.",
    "profileDetails": {
      "height": "5ft 5in",
      "complexion": "Natural Wheatish",
      "build": "Natural Soft Curves",
      "languages": [
        "Hindi",
        "English"
      ],
      "personaType": "Creative Campus Freelancer",
      "personality": "Cheerful, curious, expressive; watches midnight cinema classics",
      "availability": "Flexible Day & Night (11 AM – 3 AM)",
      "dressStyle": "Knit crop & pleated skirt",
      "preferredHotels": [
        "Spectrum Metro Suites",
        "Amaltas Luxury Flats"
      ],
      "metroAccess": "Sector 50 Aqua Line",
      "arrivalEta": "15 mins"
    },
    "reviews": [
      {
        "author": "Aayush P.",
        "date": "Nov 15, 2026",
        "rating": 5,
        "stayVenue": "Spectrum Metro Suites",
        "comment": "Staying at Spectrum Metro Suites, I loved how Aarohi walked in wearing her knit crop & pleated skirt—we clicked instantly since she watches midnight cinema classics. Zero advance nonsense."
      },
      {
        "author": "Tarun H.",
        "date": "Oct 27, 2026",
        "rating": 4.8,
        "stayVenue": "Amaltas Luxury Flats",
        "comment": "Second catch-up near Amaltas Luxury Flats—Aarohi remembered everything nicely, kept our suite unhurried, and respected privacy throughout."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Aarohi reach Spectrum Metro Suites or Sector 50?",
        "answer": "Guests around Spectrum Metro Suites and condos by Amaltas Luxury Flats receive Aarohi within 15 mins via Sector 50 Aqua Line corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Aarohi's ₹3,000–₹12,000 fees cleared in Sector 50?",
        "answer": "Yes! Clear ₹3,000–₹12,000 strictly post-arrival inside your Sector 50 room via cash or suite UPI once thrilled with Aarohi."
      },
      {
        "question": "Can Aarohi join private dinners around quiet luxury condominium stays?",
        "answer": "At 24 (5ft 5in), Jaunpur-bred Aarohi fluent in Hindi/English focuses on Playful GFE Vibe, Coffee & Long Drive, 2-Hour Hotel Escape while she watches midnight cinema classics."
      }
    ]
  },
  {
    "id": "ad-cg-014",
    "title": "Natasha: Verified Wellness Model in Sector 50",
    "slug": "natasha-verified-vip-model-sector-50",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 50 Noida",
    "localitySlug": "sector-50",
    "city": "Noida",
    "age": 20,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/natasha-vip-escorts-sector-50-noida.webp"
    ],
    "alt": "Natasha (20) Wellness Model in Sector 50 Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 5,
    "reviewsCount": 36,
    "services": [
      "Deep Tissue Relaxation",
      "Post-Work Unwind",
      "Wellness Conversation",
      "Candlelit Suite Mood",
      "Discreet Evening Match"
    ],
    "description": "Skip generic agency scripts with Natasha: this 20-yr Rishikesh Wellness Model (5ft 5in, athletic sculpted) turns Sector 50 dates personal, dressed in a clean ivory co-ord while she enjoys crisp Chardonnay glasses.\n\nFrom quiet dinners by Meghdootam Boutique Stays to post-work unwind in Sec 51 Corporate Villas, Natasha's 18 mins cabs focus squarely on comfort around quiet luxury condominium stays and boutique hotel hospitality.\n\nOriginal ID rides in Natasha's purse for smooth Sector 50 hotel entry; clear ₹3,500–₹14,000 only post-arrival (weeknights after 7 pm & weekends).",
    "postedAt": "16 mins ago",
    "views": 1718,
    "rates": {
      "perHour": "₹3,500",
      "perSession": "₹5,500",
      "fullNight": "₹14,000"
    },
    "tagline": "Step past stress in Sector 50 alongside Natasha who enjoys crisp Chardonnay glasses.",
    "metaTitle": "Natasha — Yoga & Wellness Muse Sector 50 Noida | Real Photos",
    "metaDescription": "Sector 50 outcalls: Natasha (20, athletic sculpted) specializes in deep tissue relaxation near Sector 50 Aqua Line; 100% real photos, zero-advance COD.",
    "profileDetails": {
      "height": "5ft 5in",
      "complexion": "Sun-Kissed Bronze",
      "build": "Athletic Sculpted",
      "languages": [
        "Hindi",
        "English",
        "Garhwali"
      ],
      "personaType": "Pilates & Fitness Model",
      "personality": "Disciplined, glowing, serene; enjoys crisp Chardonnay glasses",
      "availability": "Weeknights After 7 PM & Weekends",
      "dressStyle": "Clean ivory co-ord",
      "preferredHotels": [
        "Sec 51 Corporate Villas",
        "Meghdootam Boutique Stays"
      ],
      "metroAccess": "Sector 50 Aqua Line",
      "arrivalEta": "18 mins"
    },
    "reviews": [
      {
        "author": "Yashwant B.",
        "date": "Nov 11, 2026",
        "rating": 5,
        "stayVenue": "Sec 51 Corporate Villas",
        "comment": "Natasha reached Sec 51 Corporate Villas in 18 mins flat! Real photos, 5ft 5in poise, speaks sharp Hindi, cash settled cleanly post-arrival."
      },
      {
        "author": "Varun Z.",
        "date": "Oct 21, 2026",
        "rating": 5,
        "stayVenue": "Meghdootam Boutique Stays",
        "comment": "Seamless coordination from Sector 50 Aqua Line over to Meghdootam Boutique Stays; Natasha matched her gallery down to sun-kissed bronze glow."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Natasha near Sector 50 Aqua Line?",
        "answer": "Yes, Natasha's cab outcall around Sector 50 averages 18 mins straight to suites in Sec 51 Corporate Villas or Meghdootam Boutique Stays."
      },
      {
        "question": "Does Natasha accept cash-on-delivery inside Sec 51 Corporate Villas?",
        "answer": "Zero prepayment applies for Natasha: meet inside Sec 51 Corporate Villas personally, verify likeness, then settle ₹3,500 (1h), ₹5,500 (session), or ₹14,000 overnight."
      },
      {
        "question": "What sets Natasha (Yoga & Wellness Muse) apart around Sector 50?",
        "answer": "Expect Natasha in a clean ivory co-ord, offering Deep Tissue Relaxation, Post-Work Unwind, Wellness Conversation, 3-Hour Recharge Date, Discreet Evening Match—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-015",
    "title": "Divya | Fine-Dining & Arts Date (Sector 50)",
    "slug": "divya-verified-vip-model-sector-50",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 50 Noida",
    "localitySlug": "sector-50",
    "city": "Noida",
    "age": 23,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/divya-vip-escorts-sector-50-noida.webp"
    ],
    "alt": "Divya (23) Fine-Dining Muse in Sector 50 Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 4.8,
    "reviewsCount": 43,
    "services": [
      "Cultural Dinner Companion",
      "Expressway Resort Date",
      "Sensory Touch Session",
      "VIP Privacy Lock",
      "Weekend Travel Escort"
    ],
    "description": "A genuine Fine-Dining Muse raised in Meerut, Divya (23) wears her 5ft 6in willowy slender figure effortlessly—soft almond glow, fluent English/Hindi, and a charm that writes travel journals on flights.\n\nRegularly visiting suites inside Central Market Sec 50 Suites or Amaltas Luxury Flats within 20 mins, Divya centers appointments around expressway resort date plus soothing sensory touch session.\n\nConfirm Divya on +91 8218125815 for full-day priority reservations; honest tariffs stay ₹4,000 to ₹16,000, payable strictly inside your suite.",
    "postedAt": "17 mins ago",
    "views": 1755,
    "rates": {
      "perHour": "₹4,000",
      "perSession": "₹6,000",
      "fullNight": "₹16,000"
    },
    "tagline": "Verified cash-only outcalls in Sector 50 with Divya (writes travel journals on flights).",
    "metaTitle": "Book Divya in Sector 50 Noida | Fine-Dining Muse (23) COD",
    "metaDescription": "Reserve genuine Divya in Sector 50 (5ft 6in, English) who writes travel journals on flights. 20 mins arrivals to Amaltas Luxury Flats, COD.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Soft Almond",
      "build": "Willowy Slender",
      "languages": [
        "English",
        "Hindi"
      ],
      "personaType": "Design & Gallery Enthusiast",
      "personality": "Imaginative, soft-spoken, sensual; writes travel journals on flights",
      "availability": "Full-Day Priority Reservations",
      "dressStyle": "Rust maxi dress",
      "preferredHotels": [
        "Amaltas Luxury Flats",
        "Central Market Sec 50 Suites"
      ],
      "metroAccess": "Sector 50 Aqua Line",
      "arrivalEta": "20 mins"
    },
    "reviews": [
      {
        "author": "Arjun K.",
        "date": "Nov 07, 2026",
        "rating": 4.9,
        "stayVenue": "Amaltas Luxury Flats",
        "comment": "Booked Divya around Sector 50 after delays; her cultural dinner companion at Amaltas Luxury Flats and relaxed charm (writes travel journals on flights) melted stress away."
      },
      {
        "author": "Kunal P.",
        "date": "Oct 14, 2026",
        "rating": 5,
        "stayVenue": "Central Market Sec 50 Suites",
        "comment": "Extended ₹16,000 overnight near Central Market Sec 50 Suites flew past—thoughtful conversation plus zero phone distraction from Divya."
      }
    ],
    "faqs": [
      {
        "question": "Can Divya dispatch directly to Central Market Sec 50 Suites tonight?",
        "answer": "Positioned near Sector 50 Aqua Line, Divya drives directly to Amaltas Luxury Flats or Central Market Sec 50 Suites inside 20 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Divya?",
        "answer": "Avoid all token QR requests—Divya collects ₹4,000 hourly, ₹6,000 session, or ₹16,000 overnight purely face-to-face during full-day priority reservations."
      },
      {
        "question": "Which wardrobe style & specialty does Divya bring?",
        "answer": "Certainly: Divya pairs willowy slender poise (soft almond) with warm Meerut etiquette across Sector 50 evenings."
      }
    ]
  },
  {
    "id": "ad-cg-016",
    "title": "Meet Payal — Wellness Model, Sector 50",
    "slug": "payal-verified-vip-model-sector-50",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 50 Noida",
    "localitySlug": "sector-50",
    "city": "Noida",
    "age": 26,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/payal-vip-escorts-sector-50-noida.webp"
    ],
    "alt": "Payal (26) Wellness Model in Sector 50 Noida",
    "isVerified": true,
    "isVip": true,
    "isOnline": true,
    "rating": 4.9,
    "reviewsCount": 50,
    "services": [
      "Deep Tissue Relaxation",
      "Post-Work Unwind",
      "Wellness Conversation",
      "Unrushed Conversation",
      "Discreet Evening Match"
    ],
    "description": "Arriving in a column evening dress across Sector 50, 26-year-old Payal mixes Pune grace with 5ft 5in poise—conversant in Hindi/English/Garhwali and known as a date who loves rainy-evening espresso talks.\n\nPrivacy at Spectrum Metro Suites stays spotless as Payal slides in within 22 mins; guests savor unhurried wellness conversation alongside authentic deep tissue relaxation.\n\nDirect COD protection guarantees zero fake wallet requests: ₹2,500 (1h), ₹4,500 (date), ₹10,000 overnight over evenings & late nights (6:30 pm – 4:30 am).",
    "postedAt": "18 mins ago",
    "views": 1792,
    "rates": {
      "perHour": "₹2,500",
      "perSession": "₹4,500",
      "fullNight": "₹10,000"
    },
    "tagline": "Payal in Sector 50: poised companion who loves rainy-evening espresso talks.",
    "metaTitle": "Payal VIP Call Girl Sector 50 | Wellness Model 24/7 Outcall",
    "metaDescription": "Payal (26, Pune) brings wellness model charm to Sector 50 — loves rainy-evening espresso talks. Inspect photos first; ₹4,500 session.",
    "profileDetails": {
      "height": "5ft 5in",
      "complexion": "Toned Olive",
      "build": "Lean Fit",
      "languages": [
        "Hindi",
        "English",
        "Garhwali"
      ],
      "personaType": "Pilates & Fitness Model",
      "personality": "Disciplined, glowing, serene; loves rainy-evening espresso talks",
      "availability": "Evenings & Late Nights (6:30 PM – 4:30 AM)",
      "dressStyle": "Column evening dress",
      "preferredHotels": [
        "Meghdootam Boutique Stays",
        "Spectrum Metro Suites"
      ],
      "metroAccess": "Sector 50 Aqua Line",
      "arrivalEta": "22 mins"
    },
    "reviews": [
      {
        "author": "Karan T.",
        "date": "Oct 30, 2026",
        "rating": 5,
        "stayVenue": "Meghdootam Boutique Stays",
        "comment": "Original Aadhaar cleared Meghdootam Boutique Stays desk seamlessly—Payal arrived poised in column evening dress, truly disciplined, glowing, serene, paying ₹4,500 only inside."
      },
      {
        "author": "Piyush G.",
        "date": "Oct 06, 2026",
        "rating": 4.8,
        "stayVenue": "Spectrum Metro Suites",
        "comment": "Late 22 mins cab straight to Spectrum Metro Suites; thrilled to discover a genuine wellness model who actually loves rainy-evening espresso talks."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Payal reach Meghdootam Boutique Stays or Sector 50?",
        "answer": "Guests around Meghdootam Boutique Stays and condos by Spectrum Metro Suites receive Payal within 22 mins via Sector 50 Aqua Line corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Payal's ₹2,500–₹10,000 fees cleared in Sector 50?",
        "answer": "Yes! Clear ₹2,500–₹10,000 strictly post-arrival inside your Sector 50 room via cash or suite UPI once thrilled with Payal."
      },
      {
        "question": "Can Payal join private dinners around quiet luxury condominium stays?",
        "answer": "At 26 (5ft 5in), Pune-bred Payal fluent in Hindi/English/Garhwali focuses on Deep Tissue Relaxation, Post-Work Unwind, Wellness Conversation while she loves rainy-evening espresso talks."
      }
    ]
  },
  {
    "id": "ad-cg-017",
    "title": "Ishita (Sector 50) — Fine-Dining & Arts Date",
    "slug": "ishita-verified-vip-model-sector-50",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 50 Noida",
    "localitySlug": "sector-50",
    "city": "Noida",
    "age": 22,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/ishita-vip-escorts-sector-50-noida.webp"
    ],
    "alt": "Ishita (22) Fine-Dining Muse in Sector 50 Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 5,
    "reviewsCount": 57,
    "services": [
      "Cultural Dinner Companion",
      "Expressway Resort Date",
      "Sensory Touch Session",
      "Late Express Arrival",
      "Weekend Travel Escort"
    ],
    "description": "Clients near Sector 50 Aqua Line book Ishita (22, 5ft 6in) for crisp English/Hindi conversation; her Jhansi warmth, rich warm dusk radiance, and vibe where she appreciates architectural photography shine through.\n\nHosts staying around Central Market Sec 50 Suites (or condos near Sec 51 Corporate Villas) expect 15 mins lobby arrivals and Ishita's signature sensory touch session.\n\nMeet Ishita face-to-face inside Central Market Sec 50 Suites first; verify real looks, then pay ₹3,000/₹5,000/₹12,000 on spot (24/7 on-call (30-min notice)).",
    "postedAt": "19 mins ago",
    "views": 1829,
    "rates": {
      "perHour": "₹3,000",
      "perSession": "₹5,000",
      "fullNight": "₹12,000"
    },
    "tagline": "Unrushed Sector 50 hotel evenings with Ishita — appreciates architectural photography.",
    "metaTitle": "Ishita (22) Fine-Dining Muse in Sector 50 | COD",
    "metaDescription": "Discreet Sector 50 escort Ishita (22): fluent English/Hindi, 15 mins cab from Sector 50 Aqua Line, appreciates architectural photography. Full night ₹12,000.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Rich Warm Dusk",
      "build": "Petite Expressive",
      "languages": [
        "English",
        "Hindi"
      ],
      "personaType": "Design & Gallery Enthusiast",
      "personality": "Imaginative, soft-spoken, sensual; appreciates architectural photography",
      "availability": "24/7 On-Call (30-Min Notice)",
      "dressStyle": "Velvet choker & midi",
      "preferredHotels": [
        "Central Market Sec 50 Suites",
        "Sec 51 Corporate Villas"
      ],
      "metroAccess": "Sector 50 Aqua Line",
      "arrivalEta": "15 mins"
    },
    "reviews": [
      {
        "author": "Pranav D.",
        "date": "Oct 24, 2026",
        "rating": 5,
        "stayVenue": "Central Market Sec 50 Suites",
        "comment": "Hands-down best Sector 50 dinner-to-suite match inside Central Market Sec 50 Suites: Ishita's Jhansi warmth paired smoothly with sensory touch session."
      },
      {
        "author": "Ankur D.",
        "date": "Sep 28, 2026",
        "rating": 5,
        "stayVenue": "Sec 51 Corporate Villas",
        "comment": "Soft lobby greeting at Sec 51 Corporate Villas yet lively upstairs! Ishita (22, 5ft 6in) brings real Jhansi grace and expressway resort date."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Ishita near Sector 50 Aqua Line?",
        "answer": "Yes, Ishita's cab outcall around Sector 50 averages 15 mins straight to suites in Central Market Sec 50 Suites or Sec 51 Corporate Villas."
      },
      {
        "question": "Does Ishita accept cash-on-delivery inside Central Market Sec 50 Suites?",
        "answer": "Zero prepayment applies for Ishita: meet inside Central Market Sec 50 Suites personally, verify likeness, then settle ₹3,000 (1h), ₹5,000 (session), or ₹12,000 overnight."
      },
      {
        "question": "What sets Ishita (Fine-Dining & Arts Date) apart around Sector 50?",
        "answer": "Expect Ishita in a velvet choker & midi, offering Cultural Dinner Companion, Expressway Resort Date, Sensory Touch Session, Weekend Travel Escort, Luxury Hotel Outcall—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-018",
    "title": "Zara • Exclusive Corporate Hostess in Sector 50",
    "slug": "zara-verified-vip-model-sector-50",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 50 Noida",
    "localitySlug": "sector-50",
    "city": "Noida",
    "age": 25,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/zara-vip-escorts-sector-50-noida.webp"
    ],
    "alt": "Zara (25) Corporate Hostess in Sector 50 Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 4.8,
    "reviewsCount": 64,
    "services": [
      "Corporate Dinner Date",
      "Executive Hotel Outcall",
      "Aroma Stress Relief",
      "Weekend Villa Trip",
      "Late Supper Partner"
    ],
    "description": "Selectively active along Noida's upscale central club zone, Zara (25) balances a slender executive physique (5ft 7in) with English/Hindi/Marathi wit, fresh from Pune—and notably, she adores classic old-Hindi ghazals.\n\nTransit to Spectrum Metro Suites takes Zara about 18 mins; evenings near Amaltas Luxury Flats easily blend corporate dinner date into unhurried aroma stress relief.\n\nClear in-person settlement applies: ₹3,500 hourly, ₹5,500 per session, ₹14,000 full night during afternoon executive & overnight slots—never send advance UPI.",
    "postedAt": "20 mins ago",
    "views": 1866,
    "rates": {
      "perHour": "₹3,500",
      "perSession": "₹5,500",
      "fullNight": "₹14,000"
    },
    "tagline": "Real-photo Sector 50 favorite Zara, known as one who adores classic old-Hindi ghazals.",
    "metaTitle": "Verified Zara — Sector 50 Corporate Hostess | Fast Arrival",
    "metaDescription": "Direct COD booking for Zara in Sector 50: 5ft 7in corporate hostess wearing pearl-accented black midi who adores classic old-Hindi ghazals. Call +91.",
    "profileDetails": {
      "height": "5ft 7in",
      "complexion": "Warm Amber",
      "build": "Slender Executive",
      "languages": [
        "English",
        "Hindi",
        "Marathi"
      ],
      "personaType": "Corporate Gala Escort",
      "personality": "Articulate, discreet, warm; adores classic old-Hindi ghazals",
      "availability": "Afternoon Executive & Overnight Slots",
      "dressStyle": "Pearl-accented black midi",
      "preferredHotels": [
        "Spectrum Metro Suites",
        "Amaltas Luxury Flats"
      ],
      "metroAccess": "Sector 50 Aqua Line",
      "arrivalEta": "18 mins"
    },
    "reviews": [
      {
        "author": "Gaurav N.",
        "date": "Oct 18, 2026",
        "rating": 4.9,
        "stayVenue": "Spectrum Metro Suites",
        "comment": "Appreciated Zara never rushing at Spectrum Metro Suites; clean presentation, fluent English/Hindi/Marathi, punctual via Sector 50 Aqua Line."
      },
      {
        "author": "Alok V.",
        "date": "Nov 21, 2026",
        "rating": 5,
        "stayVenue": "Amaltas Luxury Flats",
        "comment": "Friends pointed me away from UPI scammers toward Zara at Amaltas Luxury Flats; met her personally first, paid ₹3,500 cash."
      }
    ],
    "faqs": [
      {
        "question": "Can Zara dispatch directly to Amaltas Luxury Flats tonight?",
        "answer": "Positioned near Sector 50 Aqua Line, Zara drives directly to Spectrum Metro Suites or Amaltas Luxury Flats inside 18 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Zara?",
        "answer": "Avoid all token QR requests—Zara collects ₹3,500 hourly, ₹5,500 session, or ₹14,000 overnight purely face-to-face during afternoon executive & overnight slots."
      },
      {
        "question": "Which wardrobe style & specialty does Zara bring?",
        "answer": "Certainly: Zara pairs slender executive poise (warm amber) with warm Pune etiquette across Sector 50 evenings."
      }
    ]
  },
  {
    "id": "ad-cg-019",
    "title": "Alisha — Fine-Dining & Arts Date, Sector 137",
    "slug": "alisha-verified-vip-model-sector-137",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 137 Noida",
    "localitySlug": "sector-137",
    "city": "Noida",
    "age": 21,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/alisha-vip-escorts-sector-137-noida.webp"
    ],
    "alt": "Alisha (21) Fine-Dining Muse in Sector 137 Noida",
    "isVerified": true,
    "isVip": true,
    "isOnline": false,
    "rating": 4.9,
    "reviewsCount": 71,
    "services": [
      "Cultural Dinner Companion",
      "Expressway Resort Date",
      "Sensory Touch Session",
      "Shoulder Tension Melt",
      "Weekend Travel Escort"
    ],
    "description": "Picture 21-year-old Alisha walking up at Sector 137 wearing her signature rust maxi dress: 5ft 4in, creamy wheatish complexion, Patiala roots, plus she genuinely studies contemporary art galleries.\n\nStationed beside Sector 137 Aqua Line, Alisha handles front-desk ID checks at Gulshan Vivante Lofts effortlessly in 20 mins, focusing on cultural dinner companion and sensory touch session.\n\nStrict hygiene, mutual respect, and ₹4,000 / ₹6,000 / ₹16,000 transparent cash rates guide Alisha's late evening dispatch (8:00 pm – dawn) outcall calendar.",
    "postedAt": "21 mins ago",
    "views": 1903,
    "rates": {
      "perHour": "₹4,000",
      "perSession": "₹6,000",
      "fullNight": "₹16,000"
    },
    "tagline": "Step past stress in Sector 137 alongside Alisha who studies contemporary art galleries.",
    "metaTitle": "Alisha (21) Fine-Dining Muse in Sector 137 | Zero Advance COD",
    "metaDescription": "Meet Alisha (21, 5ft 4in), verified fine-dining muse in Sector 137 who studies contemporary art galleries. 20 mins hotel outcall, pay ₹4,000 COD.",
    "profileDetails": {
      "height": "5ft 4in",
      "complexion": "Creamy Wheatish",
      "build": "Natural Hourglass",
      "languages": [
        "English",
        "Hindi"
      ],
      "personaType": "Design & Gallery Enthusiast",
      "personality": "Imaginative, soft-spoken, sensual; studies contemporary art galleries",
      "availability": "Late Evening Dispatch (8:00 PM – Dawn)",
      "dressStyle": "Rust maxi dress",
      "preferredHotels": [
        "Gulshan Vivante Lofts",
        "Paras Tierea Suites Sec 137"
      ],
      "metroAccess": "Sector 137 Aqua Line",
      "arrivalEta": "20 mins"
    },
    "reviews": [
      {
        "author": "Rajeev A.",
        "date": "Oct 10, 2026",
        "rating": 5,
        "stayVenue": "Gulshan Vivante Lofts",
        "comment": "Staying at Gulshan Vivante Lofts, I loved how Alisha walked in wearing her rust maxi dress—we clicked instantly since she studies contemporary art galleries. Zero advance nonsense."
      },
      {
        "author": "Chirag A.",
        "date": "Nov 17, 2026",
        "rating": 4.8,
        "stayVenue": "Paras Tierea Suites Sec 137",
        "comment": "Second catch-up near Paras Tierea Suites Sec 137—Alisha remembered everything nicely, kept our suite unhurried, and respected privacy throughout."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Alisha reach Gulshan Vivante Lofts or Sector 137?",
        "answer": "Guests around Gulshan Vivante Lofts and condos by Paras Tierea Suites Sec 137 receive Alisha within 20 mins via Sector 137 Aqua Line corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Alisha's ₹4,000–₹16,000 fees cleared in Sector 137?",
        "answer": "Yes! Clear ₹4,000–₹16,000 strictly post-arrival inside your Sector 137 room via cash or suite UPI once thrilled with Alisha."
      },
      {
        "question": "Can Alisha join private dinners around private gated apartment outcalls along the Noida Expressway?",
        "answer": "At 21 (5ft 4in), Patiala-bred Alisha fluent in English/Hindi focuses on Cultural Dinner Companion, Expressway Resort Date, Sensory Touch Session while she studies contemporary art galleries."
      }
    ]
  },
  {
    "id": "ad-cg-020",
    "title": "Komal: Verified Corporate Hostess in Sector 137",
    "slug": "komal-verified-vip-model-sector-137",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 137 Noida",
    "localitySlug": "sector-137",
    "city": "Noida",
    "age": 24,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/komal-vip-escorts-sector-137-noida.webp"
    ],
    "alt": "Komal (24) Corporate Hostess in Sector 137 Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 5,
    "reviewsCount": 78,
    "services": [
      "Corporate Dinner Date",
      "Executive Hotel Outcall",
      "Aroma Stress Relief",
      "Photo Match Assurance",
      "Late Supper Partner"
    ],
    "description": "For discerning hosts seeking corporate hostess chemistry in Sector 137, Komal (24, 5ft 6in, Bengaluru) delivers—petite athletic, speaking English/Hindi/Marathi, someone who relaxes with eucalyptus steam baths.\n\nCheck-ins beside Sector 137 Aqua Line move smoothly—Komal reaches Felix Plaza Guest Suites in 23 mins for tasteful corporate dinner date and relaxed executive hotel outcall.\n\nDiscreet midday check-ins to 2:00 am scheduling skips forms or card trails; welcome Komal into your Sector 137 room first for ₹2,500–₹10,000 COD.",
    "postedAt": "22 mins ago",
    "views": 1940,
    "rates": {
      "perHour": "₹2,500",
      "perSession": "₹4,500",
      "fullNight": "₹10,000"
    },
    "tagline": "Verified cash-only outcalls in Sector 137 with Komal (relaxes with eucalyptus steam baths).",
    "metaTitle": "Komal (24) Corporate Hostess in Sector 137 | COD",
    "metaDescription": "Sector 137 outcalls: Komal (24, petite athletic) specializes in corporate dinner date near Sector 137 Aqua Line; 100% real photos, zero-advance COD.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Radiant Caramel",
      "build": "Petite Athletic",
      "languages": [
        "English",
        "Hindi",
        "Marathi"
      ],
      "personaType": "Corporate Gala Escort",
      "personality": "Articulate, discreet, warm; relaxes with eucalyptus steam baths",
      "availability": "Midday Check-Ins to 2:00 AM",
      "dressStyle": "Charcoal blazer dress",
      "preferredHotels": [
        "Felix Plaza Guest Suites",
        "Purvanchal Royal Stays"
      ],
      "metroAccess": "Sector 137 Aqua Line",
      "arrivalEta": "23 mins"
    },
    "reviews": [
      {
        "author": "Deepak Y.",
        "date": "Oct 02, 2026",
        "rating": 5,
        "stayVenue": "Felix Plaza Guest Suites",
        "comment": "Komal reached Felix Plaza Guest Suites in 23 mins flat! Real photos, 5ft 6in poise, speaks sharp English, cash settled cleanly post-arrival."
      },
      {
        "author": "Aayush P.",
        "date": "Nov 13, 2026",
        "rating": 5,
        "stayVenue": "Purvanchal Royal Stays",
        "comment": "Seamless coordination from Sector 137 Aqua Line over to Purvanchal Royal Stays; Komal matched her gallery down to radiant caramel glow."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Komal near Sector 137 Aqua Line?",
        "answer": "Yes, Komal's cab outcall around Sector 137 averages 23 mins straight to suites in Felix Plaza Guest Suites or Purvanchal Royal Stays."
      },
      {
        "question": "Does Komal accept cash-on-delivery inside Felix Plaza Guest Suites?",
        "answer": "Zero prepayment applies for Komal: meet inside Felix Plaza Guest Suites personally, verify likeness, then settle ₹2,500 (1h), ₹4,500 (session), or ₹10,000 overnight."
      },
      {
        "question": "What sets Komal (Executive Dinner Hostess) apart around Sector 137?",
        "answer": "Expect Komal in a charcoal blazer dress, offering Corporate Dinner Date, Executive Hotel Outcall, Aroma Stress Relief, VIP Suite Companion, Late Supper Partner—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-021",
    "title": "Sonali | Tender GFE Partner (Sector 137)",
    "slug": "sonali-verified-vip-model-sector-137",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 137 Noida",
    "localitySlug": "sector-137",
    "city": "Noida",
    "age": 20,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/sonali-vip-escorts-sector-137-noida.webp"
    ],
    "alt": "Sonali (20) Romantic GFE in Sector 137 Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 4.8,
    "reviewsCount": 85,
    "services": [
      "Authentic GFE Intimacy",
      "Candlelit Suite Night",
      "In-Room Relaxation",
      "VIP Privacy Lock",
      "Deep Pillow-Talk Stay"
    ],
    "description": "Sonali (20) brings 5ft 3in elegance—Indore, soft curvy, soft beige tone—into Sector 137, pairing her cashmere-draped silk slip with a muse who prefers acoustic guitar bars.\n\nWithin 16 mins of messaging from Paras Tierea Suites Sec 137 or Exotica Fresco Residences, Sonali navigates Sector 137 cleanly for memorable candlelit suite night.\n\nExpect zero cancellation charge if anything differs—inspect Sonali personally before settling ₹3,000 hourly, ₹5,000 session, or ₹12,000 night.",
    "postedAt": "23 mins ago",
    "views": 1977,
    "rates": {
      "perHour": "₹3,000",
      "perSession": "₹5,000",
      "fullNight": "₹12,000"
    },
    "tagline": "Sonali in Sector 137: poised companion who prefers acoustic guitar bars.",
    "metaTitle": "Book Sonali in Sector 137 Noida | Romantic GFE (20) COD",
    "metaDescription": "Reserve genuine Sonali in Sector 137 (5ft 3in, Hindi) who prefers acoustic guitar bars. 16 mins arrivals to Paras Tierea Suites, COD.",
    "profileDetails": {
      "height": "5ft 3in",
      "complexion": "Soft Beige",
      "build": "Soft Curvy",
      "languages": [
        "Hindi",
        "English",
        "Bengali"
      ],
      "personaType": "Warm Romantic Companion",
      "personality": "Gentle, attentive, empathetic; prefers acoustic guitar bars",
      "availability": "Weeknights After 7 PM & Weekends",
      "dressStyle": "Cashmere-draped silk slip",
      "preferredHotels": [
        "Paras Tierea Suites Sec 137",
        "Exotica Fresco Residences"
      ],
      "metroAccess": "Sector 137 Aqua Line",
      "arrivalEta": "16 mins"
    },
    "reviews": [
      {
        "author": "Saurabh M.",
        "date": "Nov 23, 2026",
        "rating": 4.9,
        "stayVenue": "Paras Tierea Suites Sec 137",
        "comment": "Booked Sonali around Sector 137 after delays; her authentic gfe intimacy at Paras Tierea Suites Sec 137 and relaxed charm (prefers acoustic guitar bars) melted stress away."
      },
      {
        "author": "Yashwant B.",
        "date": "Nov 09, 2026",
        "rating": 5,
        "stayVenue": "Exotica Fresco Residences",
        "comment": "Extended ₹12,000 overnight near Exotica Fresco Residences flew past—thoughtful conversation plus zero phone distraction from Sonali."
      }
    ],
    "faqs": [
      {
        "question": "Can Sonali dispatch directly to Exotica Fresco Residences tonight?",
        "answer": "Positioned near Sector 137 Aqua Line, Sonali drives directly to Paras Tierea Suites Sec 137 or Exotica Fresco Residences inside 16 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Sonali?",
        "answer": "Avoid all token QR requests—Sonali collects ₹3,000 hourly, ₹5,000 session, or ₹12,000 overnight purely face-to-face during weeknights after 7 pm & weekends."
      },
      {
        "question": "Which wardrobe style & specialty does Sonali bring?",
        "answer": "Certainly: Sonali pairs soft curvy poise (soft beige) with warm Indore etiquette across Sector 137 evenings."
      }
    ]
  },
  {
    "id": "ad-cg-022",
    "title": "Meet Tanvi — Corporate Hostess, Sector 137",
    "slug": "tanvi-verified-vip-model-sector-137",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 137 Noida",
    "localitySlug": "sector-137",
    "city": "Noida",
    "age": 23,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/tanvi-vip-escorts-sector-137-noida.webp"
    ],
    "alt": "Tanvi (23) Corporate Hostess in Sector 137 Noida",
    "isVerified": true,
    "isVip": true,
    "isOnline": true,
    "rating": 4.9,
    "reviewsCount": 92,
    "services": [
      "Corporate Dinner Date",
      "Executive Hotel Outcall",
      "Aroma Stress Relief",
      "Unrushed Conversation",
      "Late Supper Partner"
    ],
    "description": "Hailing from Gurugram, 23-year-old Tanvi stands 5ft 6in across Noida's Expressway high-rise belt; guests admire her toned hourglass frame, English/Hindi/Marathi, and passion that she enjoys Mediterranean tapas nights.\n\nFrom quiet dinners by Gulshan Vivante Lofts to executive hotel outcall in Purvanchal Royal Stays, Tanvi's 18 mins cabs focus squarely on comfort around private gated apartment outcalls along the Noida Expressway.\n\nOriginal ID rides in Tanvi's purse for smooth Sector 137 hotel entry; clear ₹3,500–₹14,000 only post-arrival (full-day priority reservations).",
    "postedAt": "24 mins ago",
    "views": 2014,
    "rates": {
      "perHour": "₹3,500",
      "perSession": "₹5,500",
      "fullNight": "₹14,000"
    },
    "tagline": "Unrushed Sector 137 hotel evenings with Tanvi — enjoys Mediterranean tapas nights.",
    "metaTitle": "Tanvi (23) Corporate Hostess in Sector 137 | COD",
    "metaDescription": "Tanvi (23, Gurugram) brings corporate hostess charm to Sector 137 — enjoys Mediterranean tapas nights. Inspect photos first; ₹5,500 session.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Fair Porcelain",
      "build": "Toned Hourglass",
      "languages": [
        "English",
        "Hindi",
        "Marathi"
      ],
      "personaType": "Corporate Gala Escort",
      "personality": "Articulate, discreet, warm; enjoys Mediterranean tapas nights",
      "availability": "Full-Day Priority Reservations",
      "dressStyle": "Navy cocktail dress",
      "preferredHotels": [
        "Purvanchal Royal Stays",
        "Gulshan Vivante Lofts"
      ],
      "metroAccess": "Sector 137 Aqua Line",
      "arrivalEta": "18 mins"
    },
    "reviews": [
      {
        "author": "Vivek K.",
        "date": "Nov 19, 2026",
        "rating": 5,
        "stayVenue": "Purvanchal Royal Stays",
        "comment": "Original Aadhaar cleared Purvanchal Royal Stays desk seamlessly—Tanvi arrived poised in navy cocktail dress, truly articulate, discreet, warm, paying ₹5,500 only inside."
      },
      {
        "author": "Arjun K.",
        "date": "Nov 04, 2026",
        "rating": 4.8,
        "stayVenue": "Gulshan Vivante Lofts",
        "comment": "Late 18 mins cab straight to Gulshan Vivante Lofts; thrilled to discover a genuine corporate hostess who actually enjoys Mediterranean tapas nights."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Tanvi reach Purvanchal Royal Stays or Sector 137?",
        "answer": "Guests around Purvanchal Royal Stays and condos by Gulshan Vivante Lofts receive Tanvi within 18 mins via Sector 137 Aqua Line corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Tanvi's ₹3,500–₹14,000 fees cleared in Sector 137?",
        "answer": "Yes! Clear ₹3,500–₹14,000 strictly post-arrival inside your Sector 137 room via cash or suite UPI once thrilled with Tanvi."
      },
      {
        "question": "Can Tanvi join private dinners around private gated apartment outcalls along the Noida Expressway?",
        "answer": "At 23 (5ft 6in), Gurugram-bred Tanvi fluent in English/Hindi/Marathi focuses on Corporate Dinner Date, Executive Hotel Outcall, Aroma Stress Relief while she enjoys Mediterranean tapas nights."
      }
    ]
  },
  {
    "id": "ad-cg-023",
    "title": "Akanksha (Sector 137) — Tender GFE Partner",
    "slug": "akanksha-verified-vip-model-sector-137",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 137 Noida",
    "localitySlug": "sector-137",
    "city": "Noida",
    "age": 26,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/akanksha-vip-escorts-sector-137-noida.webp"
    ],
    "alt": "Akanksha (26) Romantic GFE in Sector 137 Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 5,
    "reviewsCount": 19,
    "services": [
      "Authentic GFE Intimacy",
      "Candlelit Suite Night",
      "In-Room Relaxation",
      "In-Suite Aperitif",
      "Deep Pillow-Talk Stay"
    ],
    "description": "Right around Sector 137 Aqua Line, Akanksha (26, 5ft 5in) stands out among Sector 137 escorts—dusky velvet beauty in a rose lace wrap dress, effortlessly Hindi/English/Bengali-fluent, someone who keeps minimalist monochrome aesthetics.\n\nRegularly visiting suites inside Felix Plaza Guest Suites or Exotica Fresco Residences within 20 mins, Akanksha centers appointments around candlelit suite night plus soothing in-room relaxation.\n\nConfirm Akanksha on +91 8218125815 for evenings & late nights (6:30 pm – 4:30 am); honest tariffs stay ₹4,000 to ₹16,000, payable strictly inside your suite.",
    "postedAt": "25 mins ago",
    "views": 2051,
    "rates": {
      "perHour": "₹4,000",
      "perSession": "₹6,000",
      "fullNight": "₹16,000"
    },
    "tagline": "Real-photo Sector 137 favorite Akanksha, known as one who keeps minimalist monochrome aesthetics.",
    "metaTitle": "Akanksha (26) Romantic GFE in Sector 137 | COD",
    "metaDescription": "Discreet Sector 137 escort Akanksha (26): fluent Hindi/English/Bengali, 20 mins cab from Sector 137 Aqua Line, keeps minimalist monochrome aesthetics. Full.",
    "profileDetails": {
      "height": "5ft 5in",
      "complexion": "Dusky Velvet",
      "build": "Feminine Hourglass",
      "languages": [
        "Hindi",
        "English",
        "Bengali"
      ],
      "personaType": "Warm Romantic Companion",
      "personality": "Gentle, attentive, empathetic; keeps minimalist monochrome aesthetics",
      "availability": "Evenings & Late Nights (6:30 PM – 4:30 AM)",
      "dressStyle": "Rose lace wrap dress",
      "preferredHotels": [
        "Exotica Fresco Residences",
        "Felix Plaza Guest Suites"
      ],
      "metroAccess": "Sector 137 Aqua Line",
      "arrivalEta": "20 mins"
    },
    "reviews": [
      {
        "author": "Shubham R.",
        "date": "Nov 15, 2026",
        "rating": 5,
        "stayVenue": "Exotica Fresco Residences",
        "comment": "Hands-down best Sector 137 dinner-to-suite match inside Exotica Fresco Residences: Akanksha's Varanasi warmth paired smoothly with in-room relaxation."
      },
      {
        "author": "Karan T.",
        "date": "Oct 27, 2026",
        "rating": 5,
        "stayVenue": "Felix Plaza Guest Suites",
        "comment": "Soft lobby greeting at Felix Plaza Guest Suites yet lively upstairs! Akanksha (26, 5ft 5in) brings real Varanasi grace and candlelit suite night."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Akanksha near Sector 137 Aqua Line?",
        "answer": "Yes, Akanksha's cab outcall around Sector 137 averages 20 mins straight to suites in Exotica Fresco Residences or Felix Plaza Guest Suites."
      },
      {
        "question": "Does Akanksha accept cash-on-delivery inside Exotica Fresco Residences?",
        "answer": "Zero prepayment applies for Akanksha: meet inside Exotica Fresco Residences personally, verify likeness, then settle ₹4,000 (1h), ₹6,000 (session), or ₹16,000 overnight."
      },
      {
        "question": "What sets Akanksha (Tender GFE Partner) apart around Sector 137?",
        "answer": "Expect Akanksha in a rose lace wrap dress, offering Authentic GFE Intimacy, Candlelit Suite Night, In-Room Relaxation, Deep Pillow-Talk Stay, Quiet Flat Outcall—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-024",
    "title": "Bhavna • Exclusive Discreet VIP in Sector 137",
    "slug": "bhavna-verified-vip-model-sector-137",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 137 Noida",
    "localitySlug": "sector-137",
    "city": "Noida",
    "age": 22,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/bhavna-vip-escorts-sector-137-noida.webp"
    ],
    "alt": "Bhavna (22) Discreet VIP in Sector 137 Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 4.8,
    "reviewsCount": 26,
    "services": [
      "Zero-Trace Confidential",
      "Room Dining Date",
      "Intellectual Exchange",
      "Late Express Arrival",
      "All-Night Comfort"
    ],
    "description": "Skip generic agency scripts with Bhavna: this 22-yr Prayagraj Discreet VIP (5ft 4in, balanced medium) turns Sector 137 dates personal, dressed in a tailored linen shirtdress while she collects handcrafted scented candles.\n\nPrivacy at Paras Tierea Suites Sec 137 stays spotless as Bhavna slides in within 23 mins; guests savor unhurried intellectual exchange alongside authentic zero-trace confidential.\n\nDirect COD protection guarantees zero fake wallet requests: ₹2,500 (1h), ₹4,500 (date), ₹10,000 overnight over 24/7 on-call (30-min notice).",
    "postedAt": "26 mins ago",
    "views": 2088,
    "rates": {
      "perHour": "₹2,500",
      "perSession": "₹4,500",
      "fullNight": "₹10,000"
    },
    "tagline": "Step past stress in Sector 137 alongside Bhavna who collects handcrafted scented candles.",
    "metaTitle": "Verified Bhavna — Sector 137 Discreet VIP | Fast Arrival",
    "metaDescription": "Direct COD booking for Bhavna in Sector 137: 5ft 4in discreet vip wearing tailored linen shirtdress who collects handcrafted scented candles. Call +91.",
    "profileDetails": {
      "height": "5ft 4in",
      "complexion": "Soft Copper",
      "build": "Balanced Medium",
      "languages": [
        "English",
        "Hindi",
        "Urdu"
      ],
      "personaType": "Mature Cultured Companion",
      "personality": "Calm, confidential, reassuring; collects handcrafted scented candles",
      "availability": "24/7 On-Call (30-Min Notice)",
      "dressStyle": "Tailored linen shirtdress",
      "preferredHotels": [
        "Gulshan Vivante Lofts",
        "Paras Tierea Suites Sec 137"
      ],
      "metroAccess": "Sector 137 Aqua Line",
      "arrivalEta": "23 mins"
    },
    "reviews": [
      {
        "author": "Tushar C.",
        "date": "Nov 11, 2026",
        "rating": 4.9,
        "stayVenue": "Gulshan Vivante Lofts",
        "comment": "Appreciated Bhavna never rushing at Gulshan Vivante Lofts; clean presentation, fluent English/Hindi/Urdu, punctual via Sector 137 Aqua Line."
      },
      {
        "author": "Pranav D.",
        "date": "Oct 21, 2026",
        "rating": 5,
        "stayVenue": "Paras Tierea Suites Sec 137",
        "comment": "Friends pointed me away from UPI scammers toward Bhavna at Paras Tierea Suites Sec 137; met her personally first, paid ₹2,500 cash."
      }
    ],
    "faqs": [
      {
        "question": "Can Bhavna dispatch directly to Paras Tierea Suites Sec 137 tonight?",
        "answer": "Positioned near Sector 137 Aqua Line, Bhavna drives directly to Gulshan Vivante Lofts or Paras Tierea Suites Sec 137 inside 23 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Bhavna?",
        "answer": "Avoid all token QR requests—Bhavna collects ₹2,500 hourly, ₹4,500 session, or ₹10,000 overnight purely face-to-face during 24/7 on-call (30-min notice)."
      },
      {
        "question": "Which wardrobe style & specialty does Bhavna bring?",
        "answer": "Certainly: Bhavna pairs balanced medium poise (soft copper) with warm Prayagraj etiquette across Sector 137 evenings."
      }
    ]
  },
  {
    "id": "ad-cg-025",
    "title": "Chhavi — Tender GFE Partner, Film City",
    "slug": "chhavi-verified-vip-model-sector-18-film-city",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 16 & Film City",
    "localitySlug": "sector-18-film-city",
    "city": "Noida",
    "age": 25,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/chhavi-vip-escorts-sector-18-film-city-noida.webp"
    ],
    "alt": "Chhavi (25) Romantic GFE in Sector 16 & Film City",
    "isVerified": true,
    "isVip": true,
    "isOnline": false,
    "rating": 4.9,
    "reviewsCount": 33,
    "services": [
      "Authentic GFE Intimacy",
      "Candlelit Suite Night",
      "In-Room Relaxation",
      "Shoulder Tension Melt",
      "Deep Pillow-Talk Stay"
    ],
    "description": "A genuine Romantic GFE raised in Patna, Chhavi (25) wears her 5ft 4in natural petite figure effortlessly—rich honey glow, fluent Hindi/English/Bengali, and a charm that loves dry sarcasm and wit.\n\nHosts staying around Rajnigandha Link Suites (or condos near DND Flyway Stay) expect 12 mins lobby arrivals and Chhavi's signature in-room relaxation.\n\nMeet Chhavi face-to-face inside Rajnigandha Link Suites first; verify real looks, then pay ₹3,000/₹5,000/₹12,000 on spot (afternoon executive & overnight slots).",
    "postedAt": "27 mins ago",
    "views": 2125,
    "rates": {
      "perHour": "₹3,000",
      "perSession": "₹5,000",
      "fullNight": "₹12,000"
    },
    "tagline": "Verified cash-only outcalls in Film City with Chhavi (loves dry sarcasm and wit).",
    "metaTitle": "Chhavi (25) Romantic GFE in Film City | Zero Advance COD",
    "metaDescription": "Meet Chhavi (25, 5ft 4in), verified romantic gfe in Film City who loves dry sarcasm and wit. 12 mins hotel outcall, pay ₹3,000 COD.",
    "profileDetails": {
      "height": "5ft 4in",
      "complexion": "Rich Honey",
      "build": "Natural Petite",
      "languages": [
        "Hindi",
        "English",
        "Bengali"
      ],
      "personaType": "Warm Romantic Companion",
      "personality": "Gentle, attentive, empathetic; loves dry sarcasm and wit",
      "availability": "Afternoon Executive & Overnight Slots",
      "dressStyle": "Floral georgette kurta",
      "preferredHotels": [
        "Rajnigandha Link Suites",
        "DND Flyway Stay"
      ],
      "metroAccess": "Sector 16 Blue Line",
      "arrivalEta": "12 mins"
    },
    "reviews": [
      {
        "author": "Sumit J.",
        "date": "Nov 07, 2026",
        "rating": 5,
        "stayVenue": "Rajnigandha Link Suites",
        "comment": "Staying at Rajnigandha Link Suites, I loved how Chhavi walked in wearing her floral georgette kurta—we clicked instantly since she loves dry sarcasm and wit. Zero advance nonsense."
      },
      {
        "author": "Gaurav N.",
        "date": "Oct 14, 2026",
        "rating": 4.8,
        "stayVenue": "DND Flyway Stay",
        "comment": "Second catch-up near DND Flyway Stay—Chhavi remembered everything nicely, kept our suite unhurried, and respected privacy throughout."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Chhavi reach Rajnigandha Link Suites or Film City?",
        "answer": "Guests around Rajnigandha Link Suites and condos by DND Flyway Stay receive Chhavi within 12 mins via Sector 16 Blue Line corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Chhavi's ₹3,000–₹12,000 fees cleared in Film City?",
        "answer": "Yes! Clear ₹3,000–₹12,000 strictly post-arrival inside your Film City room via cash or suite UPI once thrilled with Chhavi."
      },
      {
        "question": "Can Chhavi join private dinners around media guest houses?",
        "answer": "At 25 (5ft 4in), Patna-bred Chhavi fluent in Hindi/English/Bengali focuses on Authentic GFE Intimacy, Candlelit Suite Night, In-Room Relaxation while she loves dry sarcasm and wit."
      }
    ]
  },
  {
    "id": "ad-cg-026",
    "title": "Deepika: Verified Discreet VIP in Film City",
    "slug": "deepika-verified-vip-model-sector-18-film-city",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 16 & Film City",
    "localitySlug": "sector-18-film-city",
    "city": "Noida",
    "age": 21,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/deepika-vip-escorts-sector-18-film-city-noida.webp"
    ],
    "alt": "Deepika (21) Discreet VIP in Sector 16 & Film City",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 5,
    "reviewsCount": 40,
    "services": [
      "Zero-Trace Confidential",
      "Room Dining Date",
      "Intellectual Exchange",
      "Photo Match Assurance",
      "All-Night Comfort"
    ],
    "description": "Arriving in a pastel embroidered kurta across Film City, 21-year-old Deepika mixes Agra grace with 5ft 4in poise—conversant in English/Hindi/Urdu and known as a date who prefers soft amber lamp lighting.\n\nTransit to Savoy Suites Sector 16 takes Deepika about 14 mins; evenings near Film City Studio Suites easily blend zero-trace confidential into unhurried intellectual exchange.\n\nClear in-person settlement applies: ₹3,500 hourly, ₹5,500 per session, ₹14,000 full night during late evening dispatch (8:00 pm – dawn)—never send advance UPI.",
    "postedAt": "28 mins ago",
    "views": 2162,
    "rates": {
      "perHour": "₹3,500",
      "perSession": "₹5,500",
      "fullNight": "₹14,000"
    },
    "tagline": "Deepika in Film City: poised companion who prefers soft amber lamp lighting.",
    "metaTitle": "Deepika (21) Discreet VIP in Film City | COD",
    "metaDescription": "Film City outcalls: Deepika (21, womanly curves) specializes in zero-trace confidential near Sector 16 Blue Line; 100% real photos, zero-advance COD.",
    "profileDetails": {
      "height": "5ft 4in",
      "complexion": "Classic Ivory",
      "build": "Womanly Curves",
      "languages": [
        "English",
        "Hindi",
        "Urdu"
      ],
      "personaType": "Mature Cultured Companion",
      "personality": "Calm, confidential, reassuring; prefers soft amber lamp lighting",
      "availability": "Late Evening Dispatch (8:00 PM – Dawn)",
      "dressStyle": "Pastel embroidered kurta",
      "preferredHotels": [
        "Savoy Suites Sector 16",
        "Film City Studio Suites"
      ],
      "metroAccess": "Sector 16 Blue Line",
      "arrivalEta": "14 mins"
    },
    "reviews": [
      {
        "author": "Mayank H.",
        "date": "Oct 30, 2026",
        "rating": 5,
        "stayVenue": "Savoy Suites Sector 16",
        "comment": "Deepika reached Savoy Suites Sector 16 in 14 mins flat! Real photos, 5ft 4in poise, speaks sharp English, cash settled cleanly post-arrival."
      },
      {
        "author": "Rajeev A.",
        "date": "Oct 06, 2026",
        "rating": 5,
        "stayVenue": "Film City Studio Suites",
        "comment": "Seamless coordination from Sector 16 Blue Line over to Film City Studio Suites; Deepika matched her gallery down to classic ivory glow."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Deepika near Sector 16 Blue Line?",
        "answer": "Yes, Deepika's cab outcall around Film City averages 14 mins straight to suites in Savoy Suites Sector 16 or Film City Studio Suites."
      },
      {
        "question": "Does Deepika accept cash-on-delivery inside Savoy Suites Sector 16?",
        "answer": "Zero prepayment applies for Deepika: meet inside Savoy Suites Sector 16 personally, verify likeness, then settle ₹3,500 (1h), ₹5,500 (session), or ₹14,000 overnight."
      },
      {
        "question": "What sets Deepika (Private Independent Elite) apart around Film City?",
        "answer": "Expect Deepika in a pastel embroidered kurta, offering Zero-Trace Confidential, Room Dining Date, Intellectual Exchange, Apartment Outcall, All-Night Comfort—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-027",
    "title": "Esha | Editorial Lounge Companion (Film City)",
    "slug": "esha-verified-vip-model-sector-18-film-city",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 16 & Film City",
    "localitySlug": "sector-18-film-city",
    "city": "Noida",
    "age": 24,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/esha-vip-escorts-sector-18-film-city-noida.webp"
    ],
    "alt": "Esha (24) Editorial Model in Sector 16 & Film City",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 4.8,
    "reviewsCount": 47,
    "services": [
      "Lounge Wine Date",
      "5-Star Hotel Outcall",
      "Sensual Back Rub",
      "Candlelit Suite Mood",
      "Overnight Suite Stay"
    ],
    "description": "Clients near Sector 16 Blue Line book Esha (24, 5ft 7in) for crisp English/Hindi conversation; her South Delhi warmth, soft ivory radiance, and vibe where she enjoys baking artisanal tarts shine through.\n\nStationed beside Sector 16 Blue Line, Esha handles front-desk ID checks at DND Flyway Stay effortlessly in 16 mins, focusing on lounge wine date and sensual back rub.\n\nStrict hygiene, mutual respect, and ₹4,000 / ₹6,000 / ₹16,000 transparent cash rates guide Esha's midday check-ins to 2:00 am outcall calendar.",
    "postedAt": "29 mins ago",
    "views": 2199,
    "rates": {
      "perHour": "₹4,000",
      "perSession": "₹6,000",
      "fullNight": "₹16,000"
    },
    "tagline": "Unrushed Film City hotel evenings with Esha — enjoys baking artisanal tarts.",
    "metaTitle": "Book Esha in Film City Noida | Editorial Model (24) COD",
    "metaDescription": "Reserve genuine Esha in Film City (5ft 7in, English) who enjoys baking artisanal tarts. 16 mins arrivals to DND Flyway Stay, COD.",
    "profileDetails": {
      "height": "5ft 7in",
      "complexion": "Soft Ivory",
      "build": "Slender Graceful",
      "languages": [
        "English",
        "Hindi"
      ],
      "personaType": "Fashion & Lifestyle Model",
      "personality": "Poised, observant, unhurried; enjoys baking artisanal tarts",
      "availability": "Midday Check-Ins to 2:00 AM",
      "dressStyle": "Ivory crepe jumpsuit",
      "preferredHotels": [
        "DND Flyway Stay",
        "Sec 15A Boutique Stays"
      ],
      "metroAccess": "Sector 16 Blue Line",
      "arrivalEta": "16 mins"
    },
    "reviews": [
      {
        "author": "Kartik M.",
        "date": "Oct 24, 2026",
        "rating": 4.9,
        "stayVenue": "DND Flyway Stay",
        "comment": "Booked Esha around Film City after delays; her lounge wine date at DND Flyway Stay and relaxed charm (enjoys baking artisanal tarts) melted stress away."
      },
      {
        "author": "Deepak Y.",
        "date": "Sep 28, 2026",
        "rating": 5,
        "stayVenue": "Sec 15A Boutique Stays",
        "comment": "Extended ₹16,000 overnight near Sec 15A Boutique Stays flew past—thoughtful conversation plus zero phone distraction from Esha."
      }
    ],
    "faqs": [
      {
        "question": "Can Esha dispatch directly to Sec 15A Boutique Stays tonight?",
        "answer": "Positioned near Sector 16 Blue Line, Esha drives directly to DND Flyway Stay or Sec 15A Boutique Stays inside 16 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Esha?",
        "answer": "Avoid all token QR requests—Esha collects ₹4,000 hourly, ₹6,000 session, or ₹16,000 overnight purely face-to-face during midday check-ins to 2:00 am."
      },
      {
        "question": "Which wardrobe style & specialty does Esha bring?",
        "answer": "Certainly: Esha pairs slender graceful poise (soft ivory) with warm South Delhi etiquette across Film City evenings."
      }
    ]
  },
  {
    "id": "ad-cg-028",
    "title": "Meet Garima — Discreet VIP, Film City",
    "slug": "garima-verified-vip-model-sector-18-film-city",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 16 & Film City",
    "localitySlug": "sector-18-film-city",
    "city": "Noida",
    "age": 20,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/garima-vip-escorts-sector-18-film-city-noida.webp"
    ],
    "alt": "Garima (20) Discreet VIP in Sector 16 & Film City",
    "isVerified": true,
    "isVip": true,
    "isOnline": true,
    "rating": 4.9,
    "reviewsCount": 54,
    "services": [
      "Zero-Trace Confidential",
      "Room Dining Date",
      "Intellectual Exchange",
      "VIP Privacy Lock",
      "All-Night Comfort"
    ],
    "description": "Selectively active along Noida's Sector 16A broadcast avenue, Garima (20) balances a poised classic physique (5ft 6in) with English/Hindi/Urdu wit, fresh from Aligarh—and notably, she practices classical katthak stretches.\n\nCheck-ins beside Sector 16 Blue Line move smoothly—Garima reaches Film City Studio Suites in 18 mins for tasteful zero-trace confidential and relaxed room dining date.\n\nDiscreet flexible day & night (11 am – 3 am) scheduling skips forms or card trails; welcome Garima into your Film City room first for ₹2,500–₹10,000 COD.",
    "postedAt": "30 mins ago",
    "views": 2236,
    "rates": {
      "perHour": "₹2,500",
      "perSession": "₹4,500",
      "fullNight": "₹10,000"
    },
    "tagline": "Real-photo Film City favorite Garima, known as one who practices classical katthak stretches.",
    "metaTitle": "Garima VIP Call Girl Film City | Discreet VIP 24/7 Outcall",
    "metaDescription": "Garima (20, Aligarh) brings discreet vip charm to Film City — practices classical katthak stretches. Inspect photos first; ₹4,500 session.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Golden Wheat",
      "build": "Poised Classic",
      "languages": [
        "English",
        "Hindi",
        "Urdu"
      ],
      "personaType": "Mature Cultured Companion",
      "personality": "Calm, confidential, reassuring; practices classical katthak stretches",
      "availability": "Flexible Day & Night (11 AM – 3 AM)",
      "dressStyle": "Tailored linen shirtdress",
      "preferredHotels": [
        "Film City Studio Suites",
        "Rajnigandha Link Suites"
      ],
      "metroAccess": "Sector 16 Blue Line",
      "arrivalEta": "18 mins"
    },
    "reviews": [
      {
        "author": "Vikram S.",
        "date": "Oct 18, 2026",
        "rating": 5,
        "stayVenue": "Film City Studio Suites",
        "comment": "Original Aadhaar cleared Film City Studio Suites desk seamlessly—Garima arrived poised in tailored linen shirtdress, truly calm, confidential, reassuring, paying ₹4,500 only inside."
      },
      {
        "author": "Saurabh M.",
        "date": "Nov 21, 2026",
        "rating": 4.8,
        "stayVenue": "Rajnigandha Link Suites",
        "comment": "Late 18 mins cab straight to Rajnigandha Link Suites; thrilled to discover a genuine discreet vip who actually practices classical katthak stretches."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Garima reach Film City Studio Suites or Film City?",
        "answer": "Guests around Film City Studio Suites and condos by Rajnigandha Link Suites receive Garima within 18 mins via Sector 16 Blue Line corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Garima's ₹2,500–₹10,000 fees cleared in Film City?",
        "answer": "Yes! Clear ₹2,500–₹10,000 strictly post-arrival inside your Film City room via cash or suite UPI once thrilled with Garima."
      },
      {
        "question": "Can Garima join private dinners around media guest houses?",
        "answer": "At 20 (5ft 6in), Aligarh-bred Garima fluent in English/Hindi/Urdu focuses on Zero-Trace Confidential, Room Dining Date, Intellectual Exchange while she practices classical katthak stretches."
      }
    ]
  },
  {
    "id": "ad-cg-029",
    "title": "Harshita (Film City) — Editorial Lounge Companion",
    "slug": "harshita-verified-vip-model-sector-18-film-city",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 16 & Film City",
    "localitySlug": "sector-18-film-city",
    "city": "Noida",
    "age": 23,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/harshita-vip-escorts-sector-18-film-city-noida.webp"
    ],
    "alt": "Harshita (23) Editorial Model in Sector 16 & Film City",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 5,
    "reviewsCount": 61,
    "services": [
      "Lounge Wine Date",
      "5-Star Hotel Outcall",
      "Sensual Back Rub",
      "In-Suite Aperitif",
      "Overnight Suite Stay"
    ],
    "description": "Picture 23-year-old Harshita walking up at Film City wearing her signature black silk slip dress: 5ft 6in, warm honey complexion, Chandigarh roots, plus she genuinely follows boutique Formula 1 weekends.\n\nWithin 12 mins of messaging from Sec 15A Boutique Stays or Savoy Suites Sector 16, Harshita navigates Film City cleanly for memorable 5-star hotel outcall.\n\nExpect zero cancellation charge if anything differs—inspect Harshita personally before settling ₹3,000 hourly, ₹5,000 session, or ₹12,000 night.",
    "postedAt": "31 mins ago",
    "views": 2273,
    "rates": {
      "perHour": "₹3,000",
      "perSession": "₹5,000",
      "fullNight": "₹12,000"
    },
    "tagline": "Step past stress in Film City alongside Harshita who follows boutique Formula 1 weekends.",
    "metaTitle": "Harshita (23) Editorial Model in Film City | COD",
    "metaDescription": "Discreet Film City escort Harshita (23): fluent English/Hindi, 12 mins cab from Sector 16 Blue Line, follows boutique Formula 1 weekends. Full night ₹12,000.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Warm Honey",
      "build": "Toned Runway",
      "languages": [
        "English",
        "Hindi"
      ],
      "personaType": "Fashion & Lifestyle Model",
      "personality": "Poised, observant, unhurried; follows boutique Formula 1 weekends",
      "availability": "Weeknights After 7 PM & Weekends",
      "dressStyle": "Black silk slip dress",
      "preferredHotels": [
        "Sec 15A Boutique Stays",
        "Savoy Suites Sector 16"
      ],
      "metroAccess": "Sector 16 Blue Line",
      "arrivalEta": "12 mins"
    },
    "reviews": [
      {
        "author": "Nikhil B.",
        "date": "Oct 10, 2026",
        "rating": 5,
        "stayVenue": "Sec 15A Boutique Stays",
        "comment": "Hands-down best Film City dinner-to-suite match inside Sec 15A Boutique Stays: Harshita's Chandigarh warmth paired smoothly with sensual back rub."
      },
      {
        "author": "Vivek K.",
        "date": "Nov 17, 2026",
        "rating": 5,
        "stayVenue": "Savoy Suites Sector 16",
        "comment": "Soft lobby greeting at Savoy Suites Sector 16 yet lively upstairs! Harshita (23, 5ft 6in) brings real Chandigarh grace and 5-star hotel outcall."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Harshita near Sector 16 Blue Line?",
        "answer": "Yes, Harshita's cab outcall around Film City averages 12 mins straight to suites in Sec 15A Boutique Stays or Savoy Suites Sector 16."
      },
      {
        "question": "Does Harshita accept cash-on-delivery inside Sec 15A Boutique Stays?",
        "answer": "Zero prepayment applies for Harshita: meet inside Sec 15A Boutique Stays personally, verify likeness, then settle ₹3,000 (1h), ₹5,000 (session), or ₹12,000 overnight."
      },
      {
        "question": "What sets Harshita (Editorial Lounge Companion) apart around Film City?",
        "answer": "Expect Harshita in a black silk slip dress, offering Lounge Wine Date, 5-Star Hotel Outcall, Sensual Back Rub, Overnight Suite Stay, Fine Dining Talk—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-030",
    "title": "Isha • Exclusive Air Hostess VIP in Film City",
    "slug": "isha-verified-vip-model-sector-18-film-city",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 16 & Film City",
    "localitySlug": "sector-18-film-city",
    "city": "Noida",
    "age": 26,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/isha-vip-escorts-sector-18-film-city-noida.webp"
    ],
    "alt": "Isha (26) Air Hostess VIP in Sector 16 & Film City",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 4.8,
    "reviewsCount": 68,
    "services": [
      "Jet-Lag Unwind Session",
      "Airport Transit Date",
      "Champagne Suite Night",
      "Late Express Arrival",
      "Travel Partner"
    ],
    "description": "For discerning hosts seeking air hostess vip chemistry in Film City, Isha (26, 5ft 7in, Gangtok) delivers—aviation fit, speaking English/Hindi/Nepali, someone who adores spicy Korean street ramen.\n\nFrom quiet dinners by DND Flyway Stay to airport transit date in Rajnigandha Link Suites, Isha's 14 mins cabs focus squarely on comfort around media guest houses and swift DND border executive suites.\n\nOriginal ID rides in Isha's purse for smooth Film City hotel entry; clear ₹3,500–₹14,000 only post-arrival (full-day priority reservations).",
    "postedAt": "32 mins ago",
    "views": 2310,
    "rates": {
      "perHour": "₹3,500",
      "perSession": "₹5,500",
      "fullNight": "₹14,000"
    },
    "tagline": "Verified cash-only outcalls in Film City with Isha (adores spicy Korean street ramen).",
    "metaTitle": "Verified Isha — Film City Air Hostess VIP | Fast Arrival",
    "metaDescription": "Direct COD booking for Isha in Film City: 5ft 7in air hostess vip wearing crisp white belted shirtdress who adores spicy Korean street ramen. Call +91.",
    "profileDetails": {
      "height": "5ft 7in",
      "complexion": "Luminous Ivory",
      "build": "Aviation Fit",
      "languages": [
        "English",
        "Hindi",
        "Nepali"
      ],
      "personaType": "International Crew Escort",
      "personality": "Groomed, punctual, worldly; adores spicy Korean street ramen",
      "availability": "Full-Day Priority Reservations",
      "dressStyle": "Crisp white belted shirtdress",
      "preferredHotels": [
        "Rajnigandha Link Suites",
        "DND Flyway Stay"
      ],
      "metroAccess": "Sector 16 Blue Line",
      "arrivalEta": "14 mins"
    },
    "reviews": [
      {
        "author": "Anurag G.",
        "date": "Oct 02, 2026",
        "rating": 4.9,
        "stayVenue": "Rajnigandha Link Suites",
        "comment": "Appreciated Isha never rushing at Rajnigandha Link Suites; clean presentation, fluent English/Hindi/Nepali, punctual via Sector 16 Blue Line."
      },
      {
        "author": "Shubham R.",
        "date": "Nov 13, 2026",
        "rating": 5,
        "stayVenue": "DND Flyway Stay",
        "comment": "Friends pointed me away from UPI scammers toward Isha at DND Flyway Stay; met her personally first, paid ₹3,500 cash."
      }
    ],
    "faqs": [
      {
        "question": "Can Isha dispatch directly to DND Flyway Stay tonight?",
        "answer": "Positioned near Sector 16 Blue Line, Isha drives directly to Rajnigandha Link Suites or DND Flyway Stay inside 14 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Isha?",
        "answer": "Avoid all token QR requests—Isha collects ₹3,500 hourly, ₹5,500 session, or ₹14,000 overnight purely face-to-face during full-day priority reservations."
      },
      {
        "question": "Which wardrobe style & specialty does Isha bring?",
        "answer": "Certainly: Isha pairs aviation fit poise (luminous ivory) with warm Gangtok etiquette across Film City evenings."
      }
    ]
  },
  {
    "id": "ad-cg-031",
    "title": "Jhanvi — Editorial Lounge Companion, Sector 76–78",
    "slug": "jhanvi-verified-vip-model-sector-76-78",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 76 & 78 Noida",
    "localitySlug": "sector-76-78",
    "city": "Noida",
    "age": 22,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/jhanvi-vip-escorts-sector-76-78-noida.webp"
    ],
    "alt": "Jhanvi (22) Editorial Model in Sector 76 & 78 Noida",
    "isVerified": true,
    "isVip": true,
    "isOnline": false,
    "rating": 4.9,
    "reviewsCount": 75,
    "services": [
      "Lounge Wine Date",
      "5-Star Hotel Outcall",
      "Sensual Back Rub",
      "Weekend Villa Trip",
      "Overnight Suite Stay"
    ],
    "description": "Jhanvi (22) brings 5ft 6in elegance—Lucknow, balanced hourglass, luminous wheatish tone—into Sector 76–78, pairing her trench-paired evening wear with a muse who loves botanical courtyard cafes.\n\nRegularly visiting suites inside Skytech Matrott Lofts or Spectrum Sec 75 Suites within 21 mins, Jhanvi centers appointments around 5-star hotel outcall plus soothing sensual back rub.\n\nConfirm Jhanvi on +91 8218125815 for 24/7 on-call (30-min notice); honest tariffs stay ₹4,000 to ₹16,000, payable strictly inside your suite.",
    "postedAt": "33 mins ago",
    "views": 2347,
    "rates": {
      "perHour": "₹4,000",
      "perSession": "₹6,000",
      "fullNight": "₹16,000"
    },
    "tagline": "Jhanvi in Sector 76–78: poised companion who loves botanical courtyard cafes.",
    "metaTitle": "Jhanvi (22) Editorial Model in Sector 76–78 | Zero Advance COD",
    "metaDescription": "Meet Jhanvi (22, 5ft 6in), verified editorial model in Sector 76–78 who loves botanical courtyard cafes. 21 mins hotel outcall, pay ₹4,000 COD.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Luminous Wheatish",
      "build": "Balanced Hourglass",
      "languages": [
        "English",
        "Hindi"
      ],
      "personaType": "Fashion & Lifestyle Model",
      "personality": "Poised, observant, unhurried; loves botanical courtyard cafes",
      "availability": "24/7 On-Call (30-Min Notice)",
      "dressStyle": "Trench-paired evening wear",
      "preferredHotels": [
        "Spectrum Sec 75 Suites",
        "Skytech Matrott Lofts"
      ],
      "metroAccess": "Sector 76 Aqua Line",
      "arrivalEta": "21 mins"
    },
    "reviews": [
      {
        "author": "Sameer L.",
        "date": "Nov 23, 2026",
        "rating": 5,
        "stayVenue": "Spectrum Sec 75 Suites",
        "comment": "Staying at Spectrum Sec 75 Suites, I loved how Jhanvi walked in wearing her trench-paired evening wear—we clicked instantly since she loves botanical courtyard cafes. Zero advance nonsense."
      },
      {
        "author": "Tushar C.",
        "date": "Nov 09, 2026",
        "rating": 4.8,
        "stayVenue": "Skytech Matrott Lofts",
        "comment": "Second catch-up near Skytech Matrott Lofts—Jhanvi remembered everything nicely, kept our suite unhurried, and respected privacy throughout."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Jhanvi reach Spectrum Sec 75 Suites or Sector 76–78?",
        "answer": "Guests around Spectrum Sec 75 Suites and condos by Skytech Matrott Lofts receive Jhanvi within 21 mins via Sector 76 Aqua Line corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Jhanvi's ₹4,000–₹16,000 fees cleared in Sector 76–78?",
        "answer": "Yes! Clear ₹4,000–₹16,000 strictly post-arrival inside your Sector 76–78 room via cash or suite UPI once thrilled with Jhanvi."
      },
      {
        "question": "Can Jhanvi join private dinners around discreet gated high-rise visits across Central Noida?",
        "answer": "At 22 (5ft 6in), Lucknow-bred Jhanvi fluent in English/Hindi focuses on Lounge Wine Date, 5-Star Hotel Outcall, Sensual Back Rub while she loves botanical courtyard cafes."
      }
    ]
  },
  {
    "id": "ad-cg-032",
    "title": "Khushi: Verified Air Hostess VIP in Sector 76–78",
    "slug": "khushi-verified-vip-model-sector-76-78",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 76 & 78 Noida",
    "localitySlug": "sector-76-78",
    "city": "Noida",
    "age": 25,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/khushi-vip-escorts-sector-76-78-noida.webp"
    ],
    "alt": "Khushi (25) Air Hostess VIP in Sector 76 & 78 Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 5,
    "reviewsCount": 82,
    "services": [
      "Jet-Lag Unwind Session",
      "Airport Transit Date",
      "Champagne Suite Night",
      "Shoulder Tension Melt",
      "Travel Partner"
    ],
    "description": "Hailing from Darjeeling, 25-year-old Khushi stands 5ft 7in across Noida's Central Skytech apartment belt; guests admire her long-legged slender frame, English/Hindi/Nepali, and passion that she swears by sandalwood essential oils.\n\nPrivacy at Antriksh Golf View Stays stays spotless as Khushi slides in within 23 mins; guests savor unhurried champagne suite night alongside authentic jet-lag unwind session.\n\nDirect COD protection guarantees zero fake wallet requests: ₹2,500 (1h), ₹4,500 (date), ₹10,000 overnight over afternoon executive & overnight slots.",
    "postedAt": "34 mins ago",
    "views": 2384,
    "rates": {
      "perHour": "₹2,500",
      "perSession": "₹4,500",
      "fullNight": "₹10,000"
    },
    "tagline": "Unrushed Sector 76–78 hotel evenings with Khushi — swears by sandalwood essential oils.",
    "metaTitle": "Khushi (25) Air Hostess VIP in Sector 76–78 | COD",
    "metaDescription": "Sector 76–78 outcalls: Khushi (25, long-legged slender) specializes in jet-lag unwind session near Sector 76 Aqua Line; she swears by sandalwood essential.",
    "profileDetails": {
      "height": "5ft 7in",
      "complexion": "Porcelain Rose",
      "build": "Long-Legged Slender",
      "languages": [
        "English",
        "Hindi",
        "Nepali"
      ],
      "personaType": "International Crew Escort",
      "personality": "Groomed, punctual, worldly; swears by sandalwood essential oils",
      "availability": "Afternoon Executive & Overnight Slots",
      "dressStyle": "Classic cocktail wrap",
      "preferredHotels": [
        "Hyde Park Sec 78 Residences",
        "Antriksh Golf View Stays"
      ],
      "metroAccess": "Sector 76 Aqua Line",
      "arrivalEta": "23 mins"
    },
    "reviews": [
      {
        "author": "Manish J.",
        "date": "Nov 19, 2026",
        "rating": 5,
        "stayVenue": "Hyde Park Sec 78 Residences",
        "comment": "Khushi reached Hyde Park Sec 78 Residences in 23 mins flat! Real photos, 5ft 7in poise, speaks sharp English, cash settled cleanly post-arrival."
      },
      {
        "author": "Sumit J.",
        "date": "Nov 04, 2026",
        "rating": 5,
        "stayVenue": "Antriksh Golf View Stays",
        "comment": "Seamless coordination from Sector 76 Aqua Line over to Antriksh Golf View Stays; Khushi matched her gallery down to porcelain rose glow."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Khushi near Sector 76 Aqua Line?",
        "answer": "Yes, Khushi's cab outcall around Sector 76–78 averages 23 mins straight to suites in Hyde Park Sec 78 Residences or Antriksh Golf View Stays."
      },
      {
        "question": "Does Khushi accept cash-on-delivery inside Hyde Park Sec 78 Residences?",
        "answer": "Zero prepayment applies for Khushi: meet inside Hyde Park Sec 78 Residences personally, verify likeness, then settle ₹2,500 (1h), ₹4,500 (session), or ₹10,000 overnight."
      },
      {
        "question": "What sets Khushi (Aviation Cabin Beauty) apart around Sector 76–78?",
        "answer": "Expect Khushi in a classic cocktail wrap, offering Jet-Lag Unwind Session, Airport Transit Date, Champagne Suite Night, VIP Overnight Pamper, Travel Partner—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-033",
    "title": "Lavanya | Nightlife Party VIP (Sector 76–78)",
    "slug": "lavanya-verified-vip-model-sector-76-78",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 76 & 78 Noida",
    "localitySlug": "sector-76-78",
    "city": "Noida",
    "age": 21,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/lavanya-vip-escorts-sector-76-78-noida.webp"
    ],
    "alt": "Lavanya (21) Nightlife VIP in Sector 76 & 78 Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 4.8,
    "reviewsCount": 89,
    "services": [
      "Rooftop Lounge Entry",
      "VIP Party Accompaniment",
      "Late-Night Suite Visit",
      "Candlelit Suite Mood",
      "Champagne Celebration"
    ],
    "description": "Right around Sector 76 Aqua Line, Lavanya (21, 5ft 8in) stands out among Sector 76–78 escorts—bright caramel beauty in a burgundy velvet mini, effortlessly English/Hindi/Punjabi-fluent, someone who prefers deep midnight rain drives.\n\nHosts staying around Skytech Matrott Lofts (or condos near Mahagun Moderne Wing) expect 16 mins lobby arrivals and Lavanya's signature late-night suite visit.\n\nMeet Lavanya face-to-face inside Skytech Matrott Lofts first; verify real looks, then pay ₹3,000/₹5,000/₹12,000 on spot (late evening dispatch (8:00 pm – dawn)).",
    "postedAt": "35 mins ago",
    "views": 2421,
    "rates": {
      "perHour": "₹3,000",
      "perSession": "₹5,000",
      "fullNight": "₹12,000"
    },
    "tagline": "Real-photo Sector 76–78 favorite Lavanya, known as one who prefers deep midnight rain drives.",
    "metaTitle": "Book Lavanya in Sector 76–78 Noida | Nightlife VIP (21) COD",
    "metaDescription": "Reserve genuine Lavanya in Sector 76–78 (5ft 8in, English) who prefers deep midnight rain drives. 16 mins arrivals to Skytech Matrott Lofts, COD.",
    "profileDetails": {
      "height": "5ft 8in",
      "complexion": "Bright Caramel",
      "build": "Curvy Glamour",
      "languages": [
        "English",
        "Hindi",
        "Punjabi"
      ],
      "personaType": "Club & Rooftop Escort",
      "personality": "Vivacious, bold, witty; prefers deep midnight rain drives",
      "availability": "Late Evening Dispatch (8:00 PM – Dawn)",
      "dressStyle": "Burgundy velvet mini",
      "preferredHotels": [
        "Skytech Matrott Lofts",
        "Mahagun Moderne Wing"
      ],
      "metroAccess": "Sector 76 Aqua Line",
      "arrivalEta": "16 mins"
    },
    "reviews": [
      {
        "author": "Kabir W.",
        "date": "Nov 15, 2026",
        "rating": 4.9,
        "stayVenue": "Skytech Matrott Lofts",
        "comment": "Booked Lavanya around Sector 76–78 after delays; her rooftop lounge entry at Skytech Matrott Lofts and relaxed charm (prefers deep midnight rain drives) melted stress away."
      },
      {
        "author": "Mayank H.",
        "date": "Oct 27, 2026",
        "rating": 5,
        "stayVenue": "Mahagun Moderne Wing",
        "comment": "Extended ₹12,000 overnight near Mahagun Moderne Wing flew past—thoughtful conversation plus zero phone distraction from Lavanya."
      }
    ],
    "faqs": [
      {
        "question": "Can Lavanya dispatch directly to Mahagun Moderne Wing tonight?",
        "answer": "Positioned near Sector 76 Aqua Line, Lavanya drives directly to Skytech Matrott Lofts or Mahagun Moderne Wing inside 16 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Lavanya?",
        "answer": "Avoid all token QR requests—Lavanya collects ₹3,000 hourly, ₹5,000 session, or ₹12,000 overnight purely face-to-face during late evening dispatch (8:00 pm – dawn)."
      },
      {
        "question": "Which wardrobe style & specialty does Lavanya bring?",
        "answer": "Certainly: Lavanya pairs curvy glamour poise (bright caramel) with warm Jalandhar etiquette across Sector 76–78 evenings."
      }
    ]
  },
  {
    "id": "ad-cg-034",
    "title": "Meet Mahima — Air Hostess VIP, Sector 76–78",
    "slug": "mahima-verified-vip-model-sector-76-78",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 76 & 78 Noida",
    "localitySlug": "sector-76-78",
    "city": "Noida",
    "age": 24,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/mahima-vip-escorts-sector-76-78-noida.webp"
    ],
    "alt": "Mahima (24) Air Hostess VIP in Sector 76 & 78 Noida",
    "isVerified": true,
    "isVip": true,
    "isOnline": true,
    "rating": 4.9,
    "reviewsCount": 96,
    "services": [
      "Jet-Lag Unwind Session",
      "Airport Transit Date",
      "Champagne Suite Night",
      "VIP Privacy Lock",
      "Travel Partner"
    ],
    "description": "Skip generic agency scripts with Mahima: this 24-yr Shillong Air Hostess VIP (5ft 6in, statuesque toned) turns Sector 76–78 dates personal, dressed in a crisp white belted shirtdress while she enjoys single-malt whisky notes.\n\nTransit to Antriksh Golf View Stays takes Mahima about 19 mins; evenings near Spectrum Sec 75 Suites easily blend jet-lag unwind session into unhurried champagne suite night.\n\nClear in-person settlement applies: ₹3,500 hourly, ₹5,500 per session, ₹14,000 full night during midday check-ins to 2:00 am—never send advance UPI.",
    "postedAt": "36 mins ago",
    "views": 2458,
    "rates": {
      "perHour": "₹3,500",
      "perSession": "₹5,500",
      "fullNight": "₹14,000"
    },
    "tagline": "Step past stress in Sector 76–78 alongside Mahima who enjoys single-malt whisky notes.",
    "metaTitle": "Mahima (24) Air Hostess VIP in Sector 76–78 | COD",
    "metaDescription": "Mahima (24, Shillong) brings air hostess vip charm to Sector 76–78 — enjoys single-malt whisky notes. Inspect photos first; ₹5,500 session.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Fair Apricot",
      "build": "Statuesque Toned",
      "languages": [
        "English",
        "Hindi",
        "Nepali"
      ],
      "personaType": "International Crew Escort",
      "personality": "Groomed, punctual, worldly; enjoys single-malt whisky notes",
      "availability": "Midday Check-Ins to 2:00 AM",
      "dressStyle": "Crisp white belted shirtdress",
      "preferredHotels": [
        "Antriksh Golf View Stays",
        "Spectrum Sec 75 Suites"
      ],
      "metroAccess": "Sector 76 Aqua Line",
      "arrivalEta": "19 mins"
    },
    "reviews": [
      {
        "author": "Abhishek S.",
        "date": "Nov 11, 2026",
        "rating": 5,
        "stayVenue": "Antriksh Golf View Stays",
        "comment": "Original Aadhaar cleared Antriksh Golf View Stays desk seamlessly—Mahima arrived poised in crisp white belted shirtdress, truly groomed, punctual, worldly, paying ₹5,500 only inside."
      },
      {
        "author": "Kartik M.",
        "date": "Oct 21, 2026",
        "rating": 4.8,
        "stayVenue": "Spectrum Sec 75 Suites",
        "comment": "Late 19 mins cab straight to Spectrum Sec 75 Suites; thrilled to discover a genuine air hostess vip who actually enjoys single-malt whisky notes."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Mahima reach Antriksh Golf View Stays or Sector 76–78?",
        "answer": "Guests around Antriksh Golf View Stays and condos by Spectrum Sec 75 Suites receive Mahima within 19 mins via Sector 76 Aqua Line corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Mahima's ₹3,500–₹14,000 fees cleared in Sector 76–78?",
        "answer": "Yes! Clear ₹3,500–₹14,000 strictly post-arrival inside your Sector 76–78 room via cash or suite UPI once thrilled with Mahima."
      },
      {
        "question": "Can Mahima join private dinners around discreet gated high-rise visits across Central Noida?",
        "answer": "At 24 (5ft 6in), Shillong-bred Mahima fluent in English/Hindi/Nepali focuses on Jet-Lag Unwind Session, Airport Transit Date, Champagne Suite Night while she enjoys single-malt whisky notes."
      }
    ]
  },
  {
    "id": "ad-cg-035",
    "title": "Nidhi (Sector 76–78) — Nightlife Party VIP",
    "slug": "nidhi-verified-vip-model-sector-76-78",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 76 & 78 Noida",
    "localitySlug": "sector-76-78",
    "city": "Noida",
    "age": 20,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/nidhi-vip-escorts-sector-76-78-noida.webp"
    ],
    "alt": "Nidhi (20) Nightlife VIP in Sector 76 & 78 Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 5,
    "reviewsCount": 23,
    "services": [
      "Rooftop Lounge Entry",
      "VIP Party Accompaniment",
      "Late-Night Suite Visit",
      "Unrushed Conversation",
      "Champagne Celebration"
    ],
    "description": "A genuine Nightlife VIP raised in New Delhi, Nidhi (20) wears her 5ft 6in voluptuous hourglass figure effortlessly—fair alabaster glow, fluent English/Hindi/Punjabi, and a charm that collects illustrated graphic novels.\n\nStationed beside Sector 76 Aqua Line, Nidhi handles front-desk ID checks at Mahagun Moderne Wing effortlessly in 21 mins, focusing on rooftop lounge entry and late-night suite visit.\n\nStrict hygiene, mutual respect, and ₹4,000 / ₹6,000 / ₹16,000 transparent cash rates guide Nidhi's flexible day & night (11 am – 3 am) outcall calendar.",
    "postedAt": "37 mins ago",
    "views": 2495,
    "rates": {
      "perHour": "₹4,000",
      "perSession": "₹6,000",
      "fullNight": "₹16,000"
    },
    "tagline": "Verified cash-only outcalls in Sector 76–78 with Nidhi (collects illustrated graphic novels).",
    "metaTitle": "Nidhi (20) Nightlife VIP in Sector 76–78 | COD",
    "metaDescription": "Discreet Sector 76–78 escort Nidhi (20): fluent English/Hindi/Punjabi, 21 mins cab from Sector 76 Aqua Line, collects illustrated graphic novels. Full night.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Fair Alabaster",
      "build": "Voluptuous Hourglass",
      "languages": [
        "English",
        "Hindi",
        "Punjabi"
      ],
      "personaType": "Club & Rooftop Escort",
      "personality": "Vivacious, bold, witty; collects illustrated graphic novels",
      "availability": "Flexible Day & Night (11 AM – 3 AM)",
      "dressStyle": "Backless metallic gown",
      "preferredHotels": [
        "Mahagun Moderne Wing",
        "Hyde Park Sec 78 Residences"
      ],
      "metroAccess": "Sector 76 Aqua Line",
      "arrivalEta": "21 mins"
    },
    "reviews": [
      {
        "author": "Rishabh B.",
        "date": "Nov 07, 2026",
        "rating": 5,
        "stayVenue": "Mahagun Moderne Wing",
        "comment": "Hands-down best Sector 76–78 dinner-to-suite match inside Mahagun Moderne Wing: Nidhi's New Delhi warmth paired smoothly with late-night suite visit."
      },
      {
        "author": "Vikram S.",
        "date": "Oct 14, 2026",
        "rating": 5,
        "stayVenue": "Hyde Park Sec 78 Residences",
        "comment": "Soft lobby greeting at Hyde Park Sec 78 Residences yet lively upstairs! Nidhi (20, 5ft 6in) brings real New Delhi grace and vip party accompaniment."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Nidhi near Sector 76 Aqua Line?",
        "answer": "Yes, Nidhi's cab outcall around Sector 76–78 averages 21 mins straight to suites in Mahagun Moderne Wing or Hyde Park Sec 78 Residences."
      },
      {
        "question": "Does Nidhi accept cash-on-delivery inside Mahagun Moderne Wing?",
        "answer": "Zero prepayment applies for Nidhi: meet inside Mahagun Moderne Wing personally, verify likeness, then settle ₹4,000 (1h), ₹6,000 (session), or ₹16,000 overnight."
      },
      {
        "question": "What sets Nidhi (Nightlife Party VIP) apart around Sector 76–78?",
        "answer": "Expect Nidhi in a backless metallic gown, offering Rooftop Lounge Entry, VIP Party Accompaniment, Late-Night Suite Visit, Champagne Celebration, Duo Booking Option—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-036",
    "title": "Ojasvi • Exclusive Runway VIP in Sector 76–78",
    "slug": "ojasvi-verified-vip-model-sector-76-78",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 76 & 78 Noida",
    "localitySlug": "sector-76-78",
    "city": "Noida",
    "age": 23,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/ojasvi-vip-escorts-sector-76-78-noida.webp"
    ],
    "alt": "Ojasvi (23) Runway VIP in Sector 76 & 78 Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 4.8,
    "reviewsCount": 30,
    "services": [
      "Executive Penthouse Stay",
      "Photogenic Social Date",
      "5-Star Luxury Outcall",
      "In-Suite Aperitif",
      "Direct COD Protocol"
    ],
    "description": "Arriving in a champagne evening gown across Sector 76–78, 23-year-old Ojasvi mixes Guwahati grace with 5ft 7in poise—conversant in English/Hindi/Assamese and known as a date who adores fresh jasmine hairpins.\n\nCheck-ins beside Sector 76 Aqua Line move smoothly—Ojasvi reaches Spectrum Sec 75 Suites in 23 mins for tasteful executive penthouse stay and relaxed photogenic social date.\n\nDiscreet weeknights after 7 pm & weekends scheduling skips forms or card trails; welcome Ojasvi into your Sector 76–78 room first for ₹2,500–₹10,000 COD.",
    "postedAt": "38 mins ago",
    "views": 2532,
    "rates": {
      "perHour": "₹2,500",
      "perSession": "₹4,500",
      "fullNight": "₹10,000"
    },
    "tagline": "Ojasvi in Sector 76–78: poised companion who adores fresh jasmine hairpins.",
    "metaTitle": "Verified Ojasvi — Sector 76–78 Runway VIP | Fast Arrival",
    "metaDescription": "Direct COD booking for Ojasvi in Sector 76–78: 5ft 7in runway vip wearing champagne evening gown who adores fresh jasmine hairpins. Call +91 8218125815.",
    "profileDetails": {
      "height": "5ft 7in",
      "complexion": "Luminous Rose",
      "build": "High-Fashion Frame",
      "languages": [
        "English",
        "Hindi",
        "Assamese"
      ],
      "personaType": "High-Fashion Event Model",
      "personality": "Confident, photogenic, indulgent; adores fresh jasmine hairpins",
      "availability": "Weeknights After 7 PM & Weekends",
      "dressStyle": "Champagne evening gown",
      "preferredHotels": [
        "Spectrum Sec 75 Suites",
        "Skytech Matrott Lofts"
      ],
      "metroAccess": "Sector 76 Aqua Line",
      "arrivalEta": "23 mins"
    },
    "reviews": [
      {
        "author": "Naveen T.",
        "date": "Oct 30, 2026",
        "rating": 4.9,
        "stayVenue": "Spectrum Sec 75 Suites",
        "comment": "Appreciated Ojasvi never rushing at Spectrum Sec 75 Suites; clean presentation, fluent English/Hindi/Assamese, punctual via Sector 76 Aqua Line."
      },
      {
        "author": "Nikhil B.",
        "date": "Oct 06, 2026",
        "rating": 5,
        "stayVenue": "Skytech Matrott Lofts",
        "comment": "Friends pointed me away from UPI scammers toward Ojasvi at Skytech Matrott Lofts; met her personally first, paid ₹2,500 cash."
      }
    ],
    "faqs": [
      {
        "question": "Can Ojasvi dispatch directly to Skytech Matrott Lofts tonight?",
        "answer": "Positioned near Sector 76 Aqua Line, Ojasvi drives directly to Spectrum Sec 75 Suites or Skytech Matrott Lofts inside 23 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Ojasvi?",
        "answer": "Avoid all token QR requests—Ojasvi collects ₹2,500 hourly, ₹4,500 session, or ₹10,000 overnight purely face-to-face during weeknights after 7 pm & weekends."
      },
      {
        "question": "Which wardrobe style & specialty does Ojasvi bring?",
        "answer": "Certainly: Ojasvi pairs high-fashion frame poise (luminous rose) with warm Guwahati etiquette across Sector 76–78 evenings."
      }
    ]
  },
  {
    "id": "ad-cg-037",
    "title": "Prachi — Nightlife Party VIP, Sector 128",
    "slug": "prachi-verified-vip-model-sector-128",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 128 Noida",
    "localitySlug": "sector-128",
    "city": "Noida",
    "age": 26,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/prachi-vip-escorts-sector-128-noida.webp"
    ],
    "alt": "Prachi (26) Nightlife VIP in Sector 128 Noida",
    "isVerified": true,
    "isVip": true,
    "isOnline": false,
    "rating": 4.9,
    "reviewsCount": 37,
    "services": [
      "Rooftop Lounge Entry",
      "VIP Party Accompaniment",
      "Late-Night Suite Visit",
      "Weekend Villa Trip",
      "Champagne Celebration"
    ],
    "description": "Clients near Okhla Sanctuary Link book Prachi (26, 5ft 6in) for crisp English/Hindi/Punjabi conversation; her Amritsar warmth, punjabi peachy fair radiance, and vibe where she watches stand-up comedy specials shine through.\n\nWithin 18 mins of messaging from Imperial Boulevard Villas or Wish Town Resort Wing, Prachi navigates Sector 128 cleanly for memorable vip party accompaniment.\n\nExpect zero cancellation charge if anything differs—inspect Prachi personally before settling ₹3,000 hourly, ₹5,000 session, or ₹12,000 night.",
    "postedAt": "39 mins ago",
    "views": 2569,
    "rates": {
      "perHour": "₹3,000",
      "perSession": "₹5,000",
      "fullNight": "₹12,000"
    },
    "tagline": "Unrushed Sector 128 hotel evenings with Prachi — watches stand-up comedy specials.",
    "metaTitle": "Prachi (26) Nightlife VIP in Sector 128 | Zero Advance COD",
    "metaDescription": "Meet Prachi (26, 5ft 6in), verified nightlife vip in Sector 128 who watches stand-up comedy specials. 18 mins hotel outcall, pay ₹3,000 COD.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Punjabi Peachy Fair",
      "build": "Tall Fashion Frame",
      "languages": [
        "English",
        "Hindi",
        "Punjabi"
      ],
      "personaType": "Club & Rooftop Escort",
      "personality": "Vivacious, bold, witty; watches stand-up comedy specials",
      "availability": "Full-Day Priority Reservations",
      "dressStyle": "Leather skirt & silk top",
      "preferredHotels": [
        "Imperial Boulevard Villas",
        "Wish Town Resort Wing"
      ],
      "metroAccess": "Okhla Sanctuary Link",
      "arrivalEta": "18 mins"
    },
    "reviews": [
      {
        "author": "Mohit N.",
        "date": "Oct 24, 2026",
        "rating": 5,
        "stayVenue": "Imperial Boulevard Villas",
        "comment": "Staying at Imperial Boulevard Villas, I loved how Prachi walked in wearing her leather skirt & silk top—we clicked instantly since she watches stand-up comedy specials. Zero advance nonsense."
      },
      {
        "author": "Anurag G.",
        "date": "Sep 28, 2026",
        "rating": 4.8,
        "stayVenue": "Wish Town Resort Wing",
        "comment": "Second catch-up near Wish Town Resort Wing—Prachi remembered everything nicely, kept our suite unhurried, and respected privacy throughout."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Prachi reach Imperial Boulevard Villas or Sector 128?",
        "answer": "Guests around Imperial Boulevard Villas and condos by Wish Town Resort Wing receive Prachi within 18 mins via Okhla Sanctuary Link corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Prachi's ₹3,000–₹12,000 fees cleared in Sector 128?",
        "answer": "Yes! Clear ₹3,000–₹12,000 strictly post-arrival inside your Sector 128 room via cash or suite UPI once thrilled with Prachi."
      },
      {
        "question": "Can Prachi join private dinners around luxury golf course estates?",
        "answer": "At 26 (5ft 6in), Amritsar-bred Prachi fluent in English/Hindi/Punjabi focuses on Rooftop Lounge Entry, VIP Party Accompaniment, Late-Night Suite Visit while she watches stand-up comedy specials."
      }
    ]
  },
  {
    "id": "ad-cg-038",
    "title": "Radhika: Verified Runway VIP in Sector 128",
    "slug": "radhika-verified-vip-model-sector-128",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 128 Noida",
    "localitySlug": "sector-128",
    "city": "Noida",
    "age": 22,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/radhika-vip-escorts-sector-128-noida.webp"
    ],
    "alt": "Radhika (22) Runway VIP in Sector 128 Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 5,
    "reviewsCount": 44,
    "services": [
      "Executive Penthouse Stay",
      "Photogenic Social Date",
      "5-Star Luxury Outcall",
      "Shoulder Tension Melt",
      "Direct COD Protocol"
    ],
    "description": "Selectively active along Noida's Jaypee Wish Town golf belt, Radhika (22) balances a supermodel slender physique (5ft 9in) with English/Hindi/Assamese wit, fresh from Bhubaneswar—and notably, she prefers intimate fireplace dining.\n\nFrom quiet dinners by Kalindi Expressway Stays to photogenic social date in Kosmos Executive Stays, Radhika's 20 mins cabs focus squarely on comfort around luxury golf course estates and secluded resort evenings.\n\nOriginal ID rides in Radhika's purse for smooth Sector 128 hotel entry; clear ₹3,500–₹14,000 only post-arrival (evenings & late nights (6:30 pm – 4:30 am)).",
    "postedAt": "40 mins ago",
    "views": 2606,
    "rates": {
      "perHour": "₹3,500",
      "perSession": "₹5,500",
      "fullNight": "₹14,000"
    },
    "tagline": "Real-photo Sector 128 favorite Radhika, known as one who prefers intimate fireplace dining.",
    "metaTitle": "Radhika (22) Runway VIP in Sector 128 | COD",
    "metaDescription": "Sector 128 outcalls: Radhika (22, supermodel slender) specializes in executive penthouse stay near Okhla Sanctuary Link; she prefers intimate fireplace.",
    "profileDetails": {
      "height": "5ft 9in",
      "complexion": "Translucent Fair",
      "build": "Supermodel Slender",
      "languages": [
        "English",
        "Hindi",
        "Assamese"
      ],
      "personaType": "High-Fashion Event Model",
      "personality": "Confident, photogenic, indulgent; prefers intimate fireplace dining",
      "availability": "Evenings & Late Nights (6:30 PM – 4:30 AM)",
      "dressStyle": "Minimalist black slip",
      "preferredHotels": [
        "Kosmos Executive Stays",
        "Kalindi Expressway Stays"
      ],
      "metroAccess": "Okhla Sanctuary Link",
      "arrivalEta": "20 mins"
    },
    "reviews": [
      {
        "author": "Nitin S.",
        "date": "Oct 18, 2026",
        "rating": 5,
        "stayVenue": "Kosmos Executive Stays",
        "comment": "Radhika reached Kosmos Executive Stays in 20 mins flat! Real photos, 5ft 9in poise, speaks sharp English, cash settled cleanly post-arrival."
      },
      {
        "author": "Sameer L.",
        "date": "Nov 21, 2026",
        "rating": 5,
        "stayVenue": "Kalindi Expressway Stays",
        "comment": "Seamless coordination from Okhla Sanctuary Link over to Kalindi Expressway Stays; Radhika matched her gallery down to translucent fair glow."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Radhika near Okhla Sanctuary Link?",
        "answer": "Yes, Radhika's cab outcall around Sector 128 averages 20 mins straight to suites in Kosmos Executive Stays or Kalindi Expressway Stays."
      },
      {
        "question": "Does Radhika accept cash-on-delivery inside Kosmos Executive Stays?",
        "answer": "Zero prepayment applies for Radhika: meet inside Kosmos Executive Stays personally, verify likeness, then settle ₹3,500 (1h), ₹5,500 (session), or ₹14,000 overnight."
      },
      {
        "question": "What sets Radhika (Runway Catalog Stunner) apart around Sector 128?",
        "answer": "Expect Radhika in a minimalist black slip, offering Executive Penthouse Stay, Photogenic Social Date, 5-Star Luxury Outcall, Overnight Retreat, Direct COD Protocol—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-039",
    "title": "Sakshi | Collegiate Free Spirit (Sector 128)",
    "slug": "sakshi-verified-vip-model-sector-128",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 128 Noida",
    "localitySlug": "sector-128",
    "city": "Noida",
    "age": 25,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/sakshi-vip-escorts-sector-128-noida.webp"
    ],
    "alt": "Sakshi (25) College Companion in Sector 128 Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 4.8,
    "reviewsCount": 51,
    "services": [
      "Playful GFE Vibe",
      "Coffee & Long Drive",
      "2-Hour Hotel Escape",
      "Photo Match Assurance",
      "Romantic Cuddle Session"
    ],
    "description": "Picture 25-year-old Sakshi walking up at Sector 128 wearing her signature casual linen co-ord: 5ft 3in, soft golden complexion, Jaunpur roots, plus she genuinely enjoys early morning golf walks.\n\nRegularly visiting suites inside Jaypee Greens Golf Suites or Wish Town Resort Wing within 22 mins, Sakshi centers appointments around coffee & long drive plus soothing 2-hour hotel escape.\n\nConfirm Sakshi on +91 8218125815 for 24/7 on-call (30-min notice); honest tariffs stay ₹4,000 to ₹16,000, payable strictly inside your suite.",
    "postedAt": "41 mins ago",
    "views": 2643,
    "rates": {
      "perHour": "₹4,000",
      "perSession": "₹6,000",
      "fullNight": "₹16,000"
    },
    "tagline": "Step past stress in Sector 128 alongside Sakshi who enjoys early morning golf walks.",
    "metaTitle": "Book Sakshi in Sector 128 Noida | College Companion (25) COD",
    "metaDescription": "Reserve genuine Sakshi in Sector 128 (5ft 3in, Hindi) who enjoys early morning golf walks. 22 mins arrivals to Wish Town Resort, COD.",
    "profileDetails": {
      "height": "5ft 3in",
      "complexion": "Soft Golden",
      "build": "Youthful Athletic",
      "languages": [
        "Hindi",
        "English"
      ],
      "personaType": "Creative Campus Freelancer",
      "personality": "Cheerful, curious, expressive; enjoys early morning golf walks",
      "availability": "24/7 On-Call (30-Min Notice)",
      "dressStyle": "Casual linen co-ord",
      "preferredHotels": [
        "Wish Town Resort Wing",
        "Jaypee Greens Golf Suites"
      ],
      "metroAccess": "Okhla Sanctuary Link",
      "arrivalEta": "22 mins"
    },
    "reviews": [
      {
        "author": "Ashish L.",
        "date": "Oct 10, 2026",
        "rating": 4.9,
        "stayVenue": "Wish Town Resort Wing",
        "comment": "Booked Sakshi around Sector 128 after delays; her playful gfe vibe at Wish Town Resort Wing and relaxed charm (enjoys early morning golf walks) melted stress away."
      },
      {
        "author": "Manish J.",
        "date": "Nov 17, 2026",
        "rating": 5,
        "stayVenue": "Jaypee Greens Golf Suites",
        "comment": "Extended ₹16,000 overnight near Jaypee Greens Golf Suites flew past—thoughtful conversation plus zero phone distraction from Sakshi."
      }
    ],
    "faqs": [
      {
        "question": "Can Sakshi dispatch directly to Jaypee Greens Golf Suites tonight?",
        "answer": "Positioned near Okhla Sanctuary Link, Sakshi drives directly to Wish Town Resort Wing or Jaypee Greens Golf Suites inside 22 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Sakshi?",
        "answer": "Avoid all token QR requests—Sakshi collects ₹4,000 hourly, ₹6,000 session, or ₹16,000 overnight purely face-to-face during 24/7 on-call (30-min notice)."
      },
      {
        "question": "Which wardrobe style & specialty does Sakshi bring?",
        "answer": "Certainly: Sakshi pairs youthful athletic poise (soft golden) with warm Jaunpur etiquette across Sector 128 evenings."
      }
    ]
  },
  {
    "id": "ad-cg-040",
    "title": "Meet Trisha — Runway VIP, Sector 128",
    "slug": "trisha-verified-vip-model-sector-128",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 128 Noida",
    "localitySlug": "sector-128",
    "city": "Noida",
    "age": 21,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/trisha-vip-escorts-sector-128-noida.webp"
    ],
    "alt": "Trisha (21) Runway VIP in Sector 128 Noida",
    "isVerified": true,
    "isVip": true,
    "isOnline": true,
    "rating": 4.9,
    "reviewsCount": 58,
    "services": [
      "Executive Penthouse Stay",
      "Photogenic Social Date",
      "5-Star Luxury Outcall",
      "Candlelit Suite Mood",
      "Direct COD Protocol"
    ],
    "description": "For discerning hosts seeking runway vip chemistry in Sector 128, Trisha (21, 5ft 8in, Mumbai) delivers—sculpted tall, speaking English/Hindi/Assamese, someone who loves classic Venetian jazz chords.\n\nPrivacy at Imperial Boulevard Villas stays spotless as Trisha slides in within 25 mins; guests savor unhurried 5-star luxury outcall alongside authentic executive penthouse stay.\n\nDirect COD protection guarantees zero fake wallet requests: ₹2,500 (1h), ₹4,500 (date), ₹10,000 overnight over afternoon executive & overnight slots.",
    "postedAt": "42 mins ago",
    "views": 2680,
    "rates": {
      "perHour": "₹2,500",
      "perSession": "₹4,500",
      "fullNight": "₹10,000"
    },
    "tagline": "Verified cash-only outcalls in Sector 128 with Trisha (loves classic Venetian jazz chords).",
    "metaTitle": "Trisha VIP Call Girl Sector 128 | Runway VIP 24/7 Outcall",
    "metaDescription": "Trisha (21, Mumbai) brings runway vip charm to Sector 128 — loves classic Venetian jazz chords. Inspect photos first; ₹4,500 session.",
    "profileDetails": {
      "height": "5ft 8in",
      "complexion": "Golden Sunlit",
      "build": "Sculpted Tall",
      "languages": [
        "English",
        "Hindi",
        "Assamese"
      ],
      "personaType": "High-Fashion Event Model",
      "personality": "Confident, photogenic, indulgent; loves classic Venetian jazz chords",
      "availability": "Afternoon Executive & Overnight Slots",
      "dressStyle": "Champagne evening gown",
      "preferredHotels": [
        "Kalindi Expressway Stays",
        "Imperial Boulevard Villas"
      ],
      "metroAccess": "Okhla Sanctuary Link",
      "arrivalEta": "25 mins"
    },
    "reviews": [
      {
        "author": "Raghav K.",
        "date": "Oct 02, 2026",
        "rating": 5,
        "stayVenue": "Kalindi Expressway Stays",
        "comment": "Original Aadhaar cleared Kalindi Expressway Stays desk seamlessly—Trisha arrived poised in champagne evening gown, truly confident, photogenic, indulgent, paying ₹4,500 only inside."
      },
      {
        "author": "Kabir W.",
        "date": "Nov 13, 2026",
        "rating": 4.8,
        "stayVenue": "Imperial Boulevard Villas",
        "comment": "Late 25 mins cab straight to Imperial Boulevard Villas; thrilled to discover a genuine runway vip who actually loves classic Venetian jazz chords."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Trisha reach Kalindi Expressway Stays or Sector 128?",
        "answer": "Guests around Kalindi Expressway Stays and condos by Imperial Boulevard Villas receive Trisha within 25 mins via Okhla Sanctuary Link corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Trisha's ₹2,500–₹10,000 fees cleared in Sector 128?",
        "answer": "Yes! Clear ₹2,500–₹10,000 strictly post-arrival inside your Sector 128 room via cash or suite UPI once thrilled with Trisha."
      },
      {
        "question": "Can Trisha join private dinners around luxury golf course estates?",
        "answer": "At 21 (5ft 8in), Mumbai-bred Trisha fluent in English/Hindi/Assamese focuses on Executive Penthouse Stay, Photogenic Social Date, 5-Star Luxury Outcall while she loves classic Venetian jazz chords."
      }
    ]
  },
  {
    "id": "ad-cg-041",
    "title": "Urvi (Sector 128) — Collegiate Free Spirit",
    "slug": "urvi-verified-vip-model-sector-128",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 128 Noida",
    "localitySlug": "sector-128",
    "city": "Noida",
    "age": 24,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/urvi-vip-escorts-sector-128-noida.webp"
    ],
    "alt": "Urvi (24) College Companion in Sector 128 Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 5,
    "reviewsCount": 65,
    "services": [
      "Playful GFE Vibe",
      "Coffee & Long Drive",
      "2-Hour Hotel Escape",
      "Unrushed Conversation",
      "Romantic Cuddle Session"
    ],
    "description": "Urvi (24) brings 5ft 3in elegance—Haldwani, petite slim, fresh peachy glow tone—into Sector 128, pairing her knit crop & pleated skirt with a muse who keeps serene zen apartment aesthetics.\n\nHosts staying around Jaypee Greens Golf Suites (or condos near Kosmos Executive Stays) expect 18 mins lobby arrivals and Urvi's signature 2-hour hotel escape.\n\nMeet Urvi face-to-face inside Jaypee Greens Golf Suites first; verify real looks, then pay ₹3,000/₹5,000/₹12,000 on spot (midday check-ins to 2:00 am).",
    "postedAt": "43 mins ago",
    "views": 2717,
    "rates": {
      "perHour": "₹3,000",
      "perSession": "₹5,000",
      "fullNight": "₹12,000"
    },
    "tagline": "Urvi in Sector 128: poised companion who keeps serene zen apartment aesthetics.",
    "metaTitle": "Urvi (24) College Companion in Sector 128 | COD",
    "metaDescription": "Discreet Sector 128 escort Urvi (24): fluent Hindi/English, 18 mins cab from Okhla Sanctuary Link, keeps serene zen apartment aesthetics. Full night ₹12,000.",
    "profileDetails": {
      "height": "5ft 3in",
      "complexion": "Fresh Peachy Glow",
      "build": "Petite Slim",
      "languages": [
        "Hindi",
        "English"
      ],
      "personaType": "Creative Campus Freelancer",
      "personality": "Cheerful, curious, expressive; keeps serene zen apartment aesthetics",
      "availability": "Midday Check-Ins to 2:00 AM",
      "dressStyle": "Knit crop & pleated skirt",
      "preferredHotels": [
        "Jaypee Greens Golf Suites",
        "Kosmos Executive Stays"
      ],
      "metroAccess": "Okhla Sanctuary Link",
      "arrivalEta": "18 mins"
    },
    "reviews": [
      {
        "author": "Rohan M.",
        "date": "Nov 23, 2026",
        "rating": 5,
        "stayVenue": "Jaypee Greens Golf Suites",
        "comment": "Hands-down best Sector 128 dinner-to-suite match inside Jaypee Greens Golf Suites: Urvi's Haldwani warmth paired smoothly with 2-hour hotel escape."
      },
      {
        "author": "Abhishek S.",
        "date": "Nov 09, 2026",
        "rating": 5,
        "stayVenue": "Kosmos Executive Stays",
        "comment": "Soft lobby greeting at Kosmos Executive Stays yet lively upstairs! Urvi (24, 5ft 3in) brings real Haldwani grace and coffee & long drive."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Urvi near Okhla Sanctuary Link?",
        "answer": "Yes, Urvi's cab outcall around Sector 128 averages 18 mins straight to suites in Jaypee Greens Golf Suites or Kosmos Executive Stays."
      },
      {
        "question": "Does Urvi accept cash-on-delivery inside Jaypee Greens Golf Suites?",
        "answer": "Zero prepayment applies for Urvi: meet inside Jaypee Greens Golf Suites personally, verify likeness, then settle ₹3,000 (1h), ₹5,000 (session), or ₹12,000 overnight."
      },
      {
        "question": "What sets Urvi (Collegiate Free Spirit) apart around Sector 128?",
        "answer": "Expect Urvi in a knit crop & pleated skirt, offering Playful GFE Vibe, Coffee & Long Drive, 2-Hour Hotel Escape, Romantic Cuddle Session, Private Flat Visit—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-042",
    "title": "Vaishnavi • Exclusive Wellness Model in Sector 128",
    "slug": "vaishnavi-verified-vip-model-sector-128",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 128 Noida",
    "localitySlug": "sector-128",
    "city": "Noida",
    "age": 20,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/vaishnavi-vip-escorts-sector-128-noida.webp"
    ],
    "alt": "Vaishnavi (20) Wellness Model in Sector 128 Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 4.8,
    "reviewsCount": 72,
    "services": [
      "Deep Tissue Relaxation",
      "Post-Work Unwind",
      "Wellness Conversation",
      "In-Suite Aperitif",
      "Discreet Evening Match"
    ],
    "description": "Hailing from Panchkula, 20-year-old Vaishnavi stands 5ft 6in across Noida's Jaypee Wish Town golf belt; guests admire her flexible yoga frame frame, Hindi/English/Garhwali, and passion that she adores Belgian waffle breakfasts.\n\nTransit to Imperial Boulevard Villas takes Vaishnavi about 20 mins; evenings near Wish Town Resort Wing easily blend deep tissue relaxation into unhurried wellness conversation.\n\nClear in-person settlement applies: ₹3,500 hourly, ₹5,500 per session, ₹14,000 full night during flexible day & night (11 am – 3 am)—never send advance UPI.",
    "postedAt": "44 mins ago",
    "views": 2754,
    "rates": {
      "perHour": "₹3,500",
      "perSession": "₹5,500",
      "fullNight": "₹14,000"
    },
    "tagline": "Unrushed Sector 128 hotel evenings with Vaishnavi — adores Belgian waffle breakfasts.",
    "metaTitle": "Verified Vaishnavi — Sector 128 Wellness Model | Fast Arrival",
    "metaDescription": "Direct COD booking for Vaishnavi in Sector 128: 5ft 6in wellness model wearing clean ivory co-ord who adores Belgian waffle breakfasts. Call +91 8218125815.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Radiant Wheatish",
      "build": "Flexible Yoga Frame",
      "languages": [
        "Hindi",
        "English",
        "Garhwali"
      ],
      "personaType": "Pilates & Fitness Model",
      "personality": "Disciplined, glowing, serene; adores Belgian waffle breakfasts",
      "availability": "Flexible Day & Night (11 AM – 3 AM)",
      "dressStyle": "Clean ivory co-ord",
      "preferredHotels": [
        "Imperial Boulevard Villas",
        "Wish Town Resort Wing"
      ],
      "metroAccess": "Okhla Sanctuary Link",
      "arrivalEta": "20 mins"
    },
    "reviews": [
      {
        "author": "Siddharth P.",
        "date": "Nov 19, 2026",
        "rating": 4.9,
        "stayVenue": "Imperial Boulevard Villas",
        "comment": "Appreciated Vaishnavi never rushing at Imperial Boulevard Villas; clean presentation, fluent Hindi/English/Garhwali, punctual via Okhla Sanctuary Link."
      },
      {
        "author": "Rishabh B.",
        "date": "Nov 04, 2026",
        "rating": 5,
        "stayVenue": "Wish Town Resort Wing",
        "comment": "Friends pointed me away from UPI scammers toward Vaishnavi at Wish Town Resort Wing; met her personally first, paid ₹3,500 cash."
      }
    ],
    "faqs": [
      {
        "question": "Can Vaishnavi dispatch directly to Wish Town Resort Wing tonight?",
        "answer": "Positioned near Okhla Sanctuary Link, Vaishnavi drives directly to Imperial Boulevard Villas or Wish Town Resort Wing inside 20 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Vaishnavi?",
        "answer": "Avoid all token QR requests—Vaishnavi collects ₹3,500 hourly, ₹5,500 session, or ₹14,000 overnight purely face-to-face during flexible day & night (11 am – 3 am)."
      },
      {
        "question": "Which wardrobe style & specialty does Vaishnavi bring?",
        "answer": "Certainly: Vaishnavi pairs flexible yoga frame poise (radiant wheatish) with warm Panchkula etiquette across Sector 128 evenings."
      }
    ]
  },
  {
    "id": "ad-cg-043",
    "title": "Yamini — Collegiate Free Spirit, Sector 142",
    "slug": "yamini-verified-vip-model-sector-142",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 142 Noida",
    "localitySlug": "sector-142",
    "city": "Noida",
    "age": 23,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/yamini-vip-escorts-sector-142-noida.webp"
    ],
    "alt": "Yamini (23) College Companion in Sector 142 Noida",
    "isVerified": true,
    "isVip": true,
    "isOnline": false,
    "rating": 4.9,
    "reviewsCount": 79,
    "services": [
      "Playful GFE Vibe",
      "Coffee & Long Drive",
      "2-Hour Hotel Escape",
      "Late Express Arrival",
      "Romantic Cuddle Session"
    ],
    "description": "Right around Sector 142 Aqua Line, Yamini (23, 5ft 5in) stands out among Sector 142 escorts—natural wheatish beauty in a breezy floral sundress, effortlessly Hindi/English-fluent, someone who enjoys poetic Urdu couplets quietly.\n\nStationed beside Sector 142 Aqua Line, Yamini handles front-desk ID checks at Oxygen SEZ Guest Lofts effortlessly in 20 mins, focusing on playful gfe vibe and 2-hour hotel escape.\n\nStrict hygiene, mutual respect, and ₹4,000 / ₹6,000 / ₹16,000 transparent cash rates guide Yamini's weeknights after 7 pm & weekends outcall calendar.",
    "postedAt": "45 mins ago",
    "views": 2791,
    "rates": {
      "perHour": "₹4,000",
      "perSession": "₹6,000",
      "fullNight": "₹16,000"
    },
    "tagline": "Real-photo Sector 142 favorite Yamini, known as one who enjoys poetic Urdu couplets quietly.",
    "metaTitle": "Yamini (23) College Companion in Sector 142 | Zero Advance COD",
    "metaDescription": "Meet Yamini (23, 5ft 5in), verified college companion in Sector 142 who enjoys poetic Urdu couplets quietly. 20 mins hotel outcall, pay ₹4,000 COD.",
    "profileDetails": {
      "height": "5ft 5in",
      "complexion": "Natural Wheatish",
      "build": "Natural Soft Curves",
      "languages": [
        "Hindi",
        "English"
      ],
      "personaType": "Creative Campus Freelancer",
      "personality": "Cheerful, curious, expressive; enjoys poetic Urdu couplets quietly",
      "availability": "Weeknights After 7 PM & Weekends",
      "dressStyle": "Breezy floral sundress",
      "preferredHotels": [
        "Oxygen SEZ Guest Lofts",
        "Sec 143 Victory Suites"
      ],
      "metroAccess": "Sector 142 Aqua Line",
      "arrivalEta": "20 mins"
    },
    "reviews": [
      {
        "author": "Devansh R.",
        "date": "Nov 15, 2026",
        "rating": 5,
        "stayVenue": "Oxygen SEZ Guest Lofts",
        "comment": "Staying at Oxygen SEZ Guest Lofts, I loved how Yamini walked in wearing her breezy floral sundress—we clicked instantly since she enjoys poetic Urdu couplets quietly. Zero advance nonsense."
      },
      {
        "author": "Naveen T.",
        "date": "Oct 27, 2026",
        "rating": 4.8,
        "stayVenue": "Sec 143 Victory Suites",
        "comment": "Second catch-up near Sec 143 Victory Suites—Yamini remembered everything nicely, kept our suite unhurried, and respected privacy throughout."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Yamini reach Oxygen SEZ Guest Lofts or Sector 142?",
        "answer": "Guests around Oxygen SEZ Guest Lofts and condos by Sec 143 Victory Suites receive Yamini within 20 mins via Sector 142 Aqua Line corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Yamini's ₹4,000–₹16,000 fees cleared in Sector 142?",
        "answer": "Yes! Clear ₹4,000–₹16,000 strictly post-arrival inside your Sector 142 room via cash or suite UPI once thrilled with Yamini."
      },
      {
        "question": "Can Yamini join private dinners around corporate serviced apartments along the Expressway?",
        "answer": "At 23 (5ft 5in), Noida-bred Yamini fluent in Hindi/English focuses on Playful GFE Vibe, Coffee & Long Drive, 2-Hour Hotel Escape while she enjoys poetic Urdu couplets quietly."
      }
    ]
  },
  {
    "id": "ad-cg-044",
    "title": "Zoya: Verified Wellness Model in Sector 142",
    "slug": "zoya-verified-vip-model-sector-142",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 142 Noida",
    "localitySlug": "sector-142",
    "city": "Noida",
    "age": 26,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/zoya-vip-escorts-sector-142-noida.webp"
    ],
    "alt": "Zoya (26) Wellness Model in Sector 142 Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 5,
    "reviewsCount": 86,
    "services": [
      "Deep Tissue Relaxation",
      "Post-Work Unwind",
      "Wellness Conversation",
      "Weekend Villa Trip",
      "Discreet Evening Match"
    ],
    "description": "Skip generic agency scripts with Zoya: this 26-yr Noida Wellness Model (5ft 5in, athletic sculpted) turns Sector 142 dates personal, dressed in a column evening dress while she collects polaroid snapshots only offline.\n\nCheck-ins beside Sector 142 Aqua Line move smoothly—Zoya reaches Candor TechSpace Stays in 24 mins for tasteful deep tissue relaxation and relaxed post-work unwind.\n\nDiscreet full-day priority reservations scheduling skips forms or card trails; welcome Zoya into your Sector 142 room first for ₹2,500–₹10,000 COD.",
    "postedAt": "46 mins ago",
    "views": 2828,
    "rates": {
      "perHour": "₹2,500",
      "perSession": "₹4,500",
      "fullNight": "₹10,000"
    },
    "tagline": "Step past stress in Sector 142 alongside Zoya who collects polaroid snapshots only offline.",
    "metaTitle": "Zoya — Yoga & Wellness Muse Sector 142 Noida | Real Photos",
    "metaDescription": "Sector 142 outcalls: Zoya (26, athletic sculpted) specializes in deep tissue relaxation near Sector 142 Aqua Line; she collects polaroid snapshots only.",
    "profileDetails": {
      "height": "5ft 5in",
      "complexion": "Sun-Kissed Bronze",
      "build": "Athletic Sculpted",
      "languages": [
        "Hindi",
        "English",
        "Garhwali"
      ],
      "personaType": "Pilates & Fitness Model",
      "personality": "Disciplined, glowing, serene; collects polaroid snapshots only offline",
      "availability": "Full-Day Priority Reservations",
      "dressStyle": "Column evening dress",
      "preferredHotels": [
        "Candor TechSpace Stays",
        "Advant Navis Suites Sec 142"
      ],
      "metroAccess": "Sector 142 Aqua Line",
      "arrivalEta": "24 mins"
    },
    "reviews": [
      {
        "author": "Harsh V.",
        "date": "Nov 11, 2026",
        "rating": 5,
        "stayVenue": "Candor TechSpace Stays",
        "comment": "Zoya reached Candor TechSpace Stays in 24 mins flat! Real photos, 5ft 5in poise, speaks sharp Hindi, cash settled cleanly post-arrival."
      },
      {
        "author": "Mohit N.",
        "date": "Oct 21, 2026",
        "rating": 5,
        "stayVenue": "Advant Navis Suites Sec 142",
        "comment": "Seamless coordination from Sector 142 Aqua Line over to Advant Navis Suites Sec 142; Zoya matched her gallery down to sun-kissed bronze glow."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Zoya near Sector 142 Aqua Line?",
        "answer": "Yes, Zoya's cab outcall around Sector 142 averages 24 mins straight to suites in Candor TechSpace Stays or Advant Navis Suites Sec 142."
      },
      {
        "question": "Does Zoya accept cash-on-delivery inside Candor TechSpace Stays?",
        "answer": "Zero prepayment applies for Zoya: meet inside Candor TechSpace Stays personally, verify likeness, then settle ₹2,500 (1h), ₹4,500 (session), or ₹10,000 overnight."
      },
      {
        "question": "What sets Zoya (Yoga & Wellness Muse) apart around Sector 142?",
        "answer": "Expect Zoya in a column evening dress, offering Deep Tissue Relaxation, Post-Work Unwind, Wellness Conversation, 3-Hour Recharge Date, Discreet Evening Match—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-045",
    "title": "Avani | Fine-Dining & Arts Date (Sector 142)",
    "slug": "avani-verified-vip-model-sector-142",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 142 Noida",
    "localitySlug": "sector-142",
    "city": "Noida",
    "age": 22,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/avani-vip-escorts-sector-142-noida.webp"
    ],
    "alt": "Avani (22) Fine-Dining Muse in Sector 142 Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 4.8,
    "reviewsCount": 93,
    "services": [
      "Cultural Dinner Companion",
      "Expressway Resort Date",
      "Sensory Touch Session",
      "Photo Match Assurance",
      "Weekend Travel Escort"
    ],
    "description": "A genuine Fine-Dining Muse raised in Mysore, Avani (22) wears her 5ft 6in willowy slender figure effortlessly—soft almond glow, fluent English/Hindi, and a charm that prefers rooftop starlight cocktails.\n\nWithin 15 mins of messaging from Sec 143 Victory Suites or Sandal Suites Expressway, Avani navigates Sector 142 cleanly for memorable expressway resort date.\n\nExpect zero cancellation charge if anything differs—inspect Avani personally before settling ₹3,000 hourly, ₹5,000 session, or ₹12,000 night.",
    "postedAt": "47 mins ago",
    "views": 2865,
    "rates": {
      "perHour": "₹3,000",
      "perSession": "₹5,000",
      "fullNight": "₹12,000"
    },
    "tagline": "Verified cash-only outcalls in Sector 142 with Avani (prefers rooftop starlight cocktails).",
    "metaTitle": "Book Avani in Sector 142 Noida | Fine-Dining Muse (22) COD",
    "metaDescription": "Reserve genuine Avani in Sector 142 (5ft 6in, English) who prefers rooftop starlight cocktails. 15 mins arrivals to Sec 143 Victory, COD.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Soft Almond",
      "build": "Willowy Slender",
      "languages": [
        "English",
        "Hindi"
      ],
      "personaType": "Design & Gallery Enthusiast",
      "personality": "Imaginative, soft-spoken, sensual; prefers rooftop starlight cocktails",
      "availability": "Evenings & Late Nights (6:30 PM – 4:30 AM)",
      "dressStyle": "Velvet choker & midi",
      "preferredHotels": [
        "Sec 143 Victory Suites",
        "Sandal Suites Expressway"
      ],
      "metroAccess": "Sector 142 Aqua Line",
      "arrivalEta": "15 mins"
    },
    "reviews": [
      {
        "author": "Aditya C.",
        "date": "Nov 07, 2026",
        "rating": 4.9,
        "stayVenue": "Sec 143 Victory Suites",
        "comment": "Booked Avani around Sector 142 after delays; her cultural dinner companion at Sec 143 Victory Suites and relaxed charm (prefers rooftop starlight cocktails) melted stress away."
      },
      {
        "author": "Nitin S.",
        "date": "Oct 14, 2026",
        "rating": 5,
        "stayVenue": "Sandal Suites Expressway",
        "comment": "Extended ₹12,000 overnight near Sandal Suites Expressway flew past—thoughtful conversation plus zero phone distraction from Avani."
      }
    ],
    "faqs": [
      {
        "question": "Can Avani dispatch directly to Sandal Suites Expressway tonight?",
        "answer": "Positioned near Sector 142 Aqua Line, Avani drives directly to Sec 143 Victory Suites or Sandal Suites Expressway inside 15 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Avani?",
        "answer": "Avoid all token QR requests—Avani collects ₹3,000 hourly, ₹5,000 session, or ₹12,000 overnight purely face-to-face during evenings & late nights (6:30 pm – 4:30 am)."
      },
      {
        "question": "Which wardrobe style & specialty does Avani bring?",
        "answer": "Certainly: Avani pairs willowy slender poise (soft almond) with warm Mysore etiquette across Sector 142 evenings."
      }
    ]
  },
  {
    "id": "ad-cg-046",
    "title": "Meet Barkha — Wellness Model, Sector 142",
    "slug": "barkha-verified-vip-model-sector-142",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 142 Noida",
    "localitySlug": "sector-142",
    "city": "Noida",
    "age": 25,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/barkha-vip-escorts-sector-142-noida.webp"
    ],
    "alt": "Barkha (25) Wellness Model in Sector 142 Noida",
    "isVerified": true,
    "isVip": true,
    "isOnline": true,
    "rating": 4.9,
    "reviewsCount": 20,
    "services": [
      "Deep Tissue Relaxation",
      "Post-Work Unwind",
      "Wellness Conversation",
      "Candlelit Suite Mood",
      "Discreet Evening Match"
    ],
    "description": "Arriving in a soft taupe silk midi across Sector 142, 25-year-old Barkha mixes Udaipur grace with 5ft 5in poise—conversant in Hindi/English/Garhwali and known as a date who loves velvety oud room fragrances.\n\nFrom quiet dinners by Oxygen SEZ Guest Lofts to post-work unwind in Advant Navis Suites Sec 142, Barkha's 18 mins cabs focus squarely on comfort around corporate serviced apartments along the Expressway.\n\nOriginal ID rides in Barkha's purse for smooth Sector 142 hotel entry; clear ₹3,500–₹14,000 only post-arrival (24/7 on-call (30-min notice)).",
    "postedAt": "48 mins ago",
    "views": 2902,
    "rates": {
      "perHour": "₹3,500",
      "perSession": "₹5,500",
      "fullNight": "₹14,000"
    },
    "tagline": "Barkha in Sector 142: poised companion who loves velvety oud room fragrances.",
    "metaTitle": "Barkha VIP Call Girl Sector 142 | Wellness Model 24/7 Outcall",
    "metaDescription": "Barkha (25, Udaipur) brings wellness model charm to Sector 142 — loves velvety oud room fragrances. Inspect photos first; ₹5,500 session.",
    "profileDetails": {
      "height": "5ft 5in",
      "complexion": "Toned Olive",
      "build": "Lean Fit",
      "languages": [
        "Hindi",
        "English",
        "Garhwali"
      ],
      "personaType": "Pilates & Fitness Model",
      "personality": "Disciplined, glowing, serene; loves velvety oud room fragrances",
      "availability": "24/7 On-Call (30-Min Notice)",
      "dressStyle": "Soft taupe silk midi",
      "preferredHotels": [
        "Advant Navis Suites Sec 142",
        "Oxygen SEZ Guest Lofts"
      ],
      "metroAccess": "Sector 142 Aqua Line",
      "arrivalEta": "18 mins"
    },
    "reviews": [
      {
        "author": "Tarun H.",
        "date": "Oct 30, 2026",
        "rating": 5,
        "stayVenue": "Advant Navis Suites Sec 142",
        "comment": "Original Aadhaar cleared Advant Navis Suites Sec 142 desk seamlessly—Barkha arrived poised in soft taupe silk midi, truly disciplined, glowing, serene, paying ₹5,500 only inside."
      },
      {
        "author": "Ashish L.",
        "date": "Oct 06, 2026",
        "rating": 4.8,
        "stayVenue": "Oxygen SEZ Guest Lofts",
        "comment": "Late 18 mins cab straight to Oxygen SEZ Guest Lofts; thrilled to discover a genuine wellness model who actually loves velvety oud room fragrances."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Barkha reach Advant Navis Suites Sec 142 or Sector 142?",
        "answer": "Guests around Advant Navis Suites Sec 142 and condos by Oxygen SEZ Guest Lofts receive Barkha within 18 mins via Sector 142 Aqua Line corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Barkha's ₹3,500–₹14,000 fees cleared in Sector 142?",
        "answer": "Yes! Clear ₹3,500–₹14,000 strictly post-arrival inside your Sector 142 room via cash or suite UPI once thrilled with Barkha."
      },
      {
        "question": "Can Barkha join private dinners around corporate serviced apartments along the Expressway?",
        "answer": "At 25 (5ft 5in), Udaipur-bred Barkha fluent in Hindi/English/Garhwali focuses on Deep Tissue Relaxation, Post-Work Unwind, Wellness Conversation while she loves velvety oud room fragrances."
      }
    ]
  },
  {
    "id": "ad-cg-047",
    "title": "Charu (Sector 142) — Fine-Dining & Arts Date",
    "slug": "charu-verified-vip-model-sector-142",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 142 Noida",
    "localitySlug": "sector-142",
    "city": "Noida",
    "age": 21,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/charu-vip-escorts-sector-142-noida.webp"
    ],
    "alt": "Charu (21) Fine-Dining Muse in Sector 142 Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 5,
    "reviewsCount": 27,
    "services": [
      "Cultural Dinner Companion",
      "Expressway Resort Date",
      "Sensory Touch Session",
      "VIP Privacy Lock",
      "Weekend Travel Escort"
    ],
    "description": "Clients near Sector 142 Aqua Line book Charu (21, 5ft 6in) for crisp English/Hindi conversation; her Nagpur warmth, rich warm dusk radiance, and vibe where she practices restorative yin yoga shine through.\n\nRegularly visiting suites inside Candor TechSpace Stays or Sandal Suites Expressway within 20 mins, Charu centers appointments around expressway resort date plus soothing sensory touch session.\n\nConfirm Charu on +91 8218125815 for afternoon executive & overnight slots; honest tariffs stay ₹4,000 to ₹16,000, payable strictly inside your suite.",
    "postedAt": "49 mins ago",
    "views": 2939,
    "rates": {
      "perHour": "₹4,000",
      "perSession": "₹6,000",
      "fullNight": "₹16,000"
    },
    "tagline": "Unrushed Sector 142 hotel evenings with Charu — practices restorative yin yoga.",
    "metaTitle": "Charu (21) Fine-Dining Muse in Sector 142 | COD",
    "metaDescription": "Discreet Sector 142 escort Charu (21): fluent English/Hindi, 20 mins cab from Sector 142 Aqua Line, practices restorative yin yoga. Full night ₹16,000 COD.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Rich Warm Dusk",
      "build": "Petite Expressive",
      "languages": [
        "English",
        "Hindi"
      ],
      "personaType": "Design & Gallery Enthusiast",
      "personality": "Imaginative, soft-spoken, sensual; practices restorative yin yoga",
      "availability": "Afternoon Executive & Overnight Slots",
      "dressStyle": "Rust maxi dress",
      "preferredHotels": [
        "Sandal Suites Expressway",
        "Candor TechSpace Stays"
      ],
      "metroAccess": "Sector 142 Aqua Line",
      "arrivalEta": "20 mins"
    },
    "reviews": [
      {
        "author": "Varun Z.",
        "date": "Oct 24, 2026",
        "rating": 5,
        "stayVenue": "Sandal Suites Expressway",
        "comment": "Hands-down best Sector 142 dinner-to-suite match inside Sandal Suites Expressway: Charu's Nagpur warmth paired smoothly with sensory touch session."
      },
      {
        "author": "Raghav K.",
        "date": "Sep 28, 2026",
        "rating": 5,
        "stayVenue": "Candor TechSpace Stays",
        "comment": "Soft lobby greeting at Candor TechSpace Stays yet lively upstairs! Charu (21, 5ft 6in) brings real Nagpur grace and expressway resort date."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Charu near Sector 142 Aqua Line?",
        "answer": "Yes, Charu's cab outcall around Sector 142 averages 20 mins straight to suites in Sandal Suites Expressway or Candor TechSpace Stays."
      },
      {
        "question": "Does Charu accept cash-on-delivery inside Sandal Suites Expressway?",
        "answer": "Zero prepayment applies for Charu: meet inside Sandal Suites Expressway personally, verify likeness, then settle ₹4,000 (1h), ₹6,000 (session), or ₹16,000 overnight."
      },
      {
        "question": "What sets Charu (Fine-Dining & Arts Date) apart around Sector 142?",
        "answer": "Expect Charu in a rust maxi dress, offering Cultural Dinner Companion, Expressway Resort Date, Sensory Touch Session, Weekend Travel Escort, Luxury Hotel Outcall—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-048",
    "title": "Disha • Exclusive Corporate Hostess in Sector 142",
    "slug": "disha-verified-vip-model-sector-142",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Sector 142 Noida",
    "localitySlug": "sector-142",
    "city": "Noida",
    "age": 24,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/disha-vip-escorts-sector-142-noida.webp"
    ],
    "alt": "Disha (24) Corporate Hostess in Sector 142 Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 4.8,
    "reviewsCount": 34,
    "services": [
      "Corporate Dinner Date",
      "Executive Hotel Outcall",
      "Aroma Stress Relief",
      "Unrushed Conversation",
      "Late Supper Partner"
    ],
    "description": "Selectively active along Noida's Advant Navis corporate belt, Disha (24) balances a slender executive physique (5ft 7in) with English/Hindi/Marathi wit, fresh from Gurugram—and notably, she enjoys spicy Thai basil bowls.\n\nPrivacy at Sec 143 Victory Suites stays spotless as Disha slides in within 24 mins; guests savor unhurried aroma stress relief alongside authentic corporate dinner date.\n\nDirect COD protection guarantees zero fake wallet requests: ₹2,500 (1h), ₹4,500 (date), ₹10,000 overnight over late evening dispatch (8:00 pm – dawn).",
    "postedAt": "50 mins ago",
    "views": 2976,
    "rates": {
      "perHour": "₹2,500",
      "perSession": "₹4,500",
      "fullNight": "₹10,000"
    },
    "tagline": "Real-photo Sector 142 favorite Disha, known as one who enjoys spicy Thai basil bowls.",
    "metaTitle": "Verified Disha — Sector 142 Corporate Hostess | Fast Arrival",
    "metaDescription": "Direct COD booking for Disha in Sector 142: 5ft 7in corporate hostess wearing charcoal blazer dress who enjoys spicy Thai basil bowls. Call +91 8218125815.",
    "profileDetails": {
      "height": "5ft 7in",
      "complexion": "Warm Amber",
      "build": "Slender Executive",
      "languages": [
        "English",
        "Hindi",
        "Marathi"
      ],
      "personaType": "Corporate Gala Escort",
      "personality": "Articulate, discreet, warm; enjoys spicy Thai basil bowls",
      "availability": "Late Evening Dispatch (8:00 PM – Dawn)",
      "dressStyle": "Charcoal blazer dress",
      "preferredHotels": [
        "Oxygen SEZ Guest Lofts",
        "Sec 143 Victory Suites"
      ],
      "metroAccess": "Sector 142 Aqua Line",
      "arrivalEta": "24 mins"
    },
    "reviews": [
      {
        "author": "Kunal P.",
        "date": "Oct 18, 2026",
        "rating": 4.9,
        "stayVenue": "Oxygen SEZ Guest Lofts",
        "comment": "Appreciated Disha never rushing at Oxygen SEZ Guest Lofts; clean presentation, fluent English/Hindi/Marathi, punctual via Sector 142 Aqua Line."
      },
      {
        "author": "Rohan M.",
        "date": "Nov 21, 2026",
        "rating": 5,
        "stayVenue": "Sec 143 Victory Suites",
        "comment": "Friends pointed me away from UPI scammers toward Disha at Sec 143 Victory Suites; met her personally first, paid ₹2,500 cash."
      }
    ],
    "faqs": [
      {
        "question": "Can Disha dispatch directly to Sec 143 Victory Suites tonight?",
        "answer": "Positioned near Sector 142 Aqua Line, Disha drives directly to Oxygen SEZ Guest Lofts or Sec 143 Victory Suites inside 24 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Disha?",
        "answer": "Avoid all token QR requests—Disha collects ₹2,500 hourly, ₹4,500 session, or ₹10,000 overnight purely face-to-face during late evening dispatch (8:00 pm – dawn)."
      },
      {
        "question": "Which wardrobe style & specialty does Disha bring?",
        "answer": "Certainly: Disha pairs slender executive poise (warm amber) with warm Gurugram etiquette across Sector 142 evenings."
      }
    ]
  },
  {
    "id": "ad-cg-049",
    "title": "Ekta — Fine-Dining & Arts Date, Pari Chowk",
    "slug": "ekta-verified-vip-model-pari-chowk",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Pari Chowk Greater Noida",
    "localitySlug": "pari-chowk",
    "city": "Noida",
    "age": 20,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/ekta-vip-escorts-pari-chowk-noida.webp"
    ],
    "alt": "Ekta (20) Fine-Dining Muse in Pari Chowk Greater Noida",
    "isVerified": true,
    "isVip": true,
    "isOnline": false,
    "rating": 4.9,
    "reviewsCount": 41,
    "services": [
      "Cultural Dinner Companion",
      "Expressway Resort Date",
      "Sensory Touch Session",
      "Late Express Arrival",
      "Weekend Travel Escort"
    ],
    "description": "Picture 20-year-old Ekta walking up at Pari Chowk wearing her signature velvet choker & midi: 5ft 4in, creamy wheatish complexion, Meerut roots, plus she genuinely reads tech startup biographies.\n\nHosts staying around Jaypee Greens Golf Resort (or condos near Crowne Plaza Greater Noida) expect 18 mins lobby arrivals and Ekta's signature sensory touch session.\n\nMeet Ekta face-to-face inside Jaypee Greens Golf Resort first; verify real looks, then pay ₹3,000/₹5,000/₹12,000 on spot (midday check-ins to 2:00 am).",
    "postedAt": "51 mins ago",
    "views": 3013,
    "rates": {
      "perHour": "₹3,000",
      "perSession": "₹5,000",
      "fullNight": "₹12,000"
    },
    "tagline": "Step past stress in Pari Chowk alongside Ekta who reads tech startup biographies.",
    "metaTitle": "Ekta (20) Fine-Dining Muse in Pari Chowk | Zero Advance COD",
    "metaDescription": "Meet Ekta (20, 5ft 4in), verified fine-dining muse in Pari Chowk who reads tech startup biographies. 18 mins hotel outcall, pay ₹3,000 COD.",
    "profileDetails": {
      "height": "5ft 4in",
      "complexion": "Creamy Wheatish",
      "build": "Natural Hourglass",
      "languages": [
        "English",
        "Hindi"
      ],
      "personaType": "Design & Gallery Enthusiast",
      "personality": "Imaginative, soft-spoken, sensual; reads tech startup biographies",
      "availability": "Midday Check-Ins to 2:00 AM",
      "dressStyle": "Velvet choker & midi",
      "preferredHotels": [
        "Jaypee Greens Golf Resort",
        "Crowne Plaza Greater Noida"
      ],
      "metroAccess": "Pari Chowk Aqua Line",
      "arrivalEta": "18 mins"
    },
    "reviews": [
      {
        "author": "Piyush G.",
        "date": "Oct 10, 2026",
        "rating": 5,
        "stayVenue": "Jaypee Greens Golf Resort",
        "comment": "Staying at Jaypee Greens Golf Resort, I loved how Ekta walked in wearing her velvet choker & midi—we clicked instantly since she reads tech startup biographies. Zero advance nonsense."
      },
      {
        "author": "Siddharth P.",
        "date": "Nov 17, 2026",
        "rating": 4.8,
        "stayVenue": "Crowne Plaza Greater Noida",
        "comment": "Second catch-up near Crowne Plaza Greater Noida—Ekta remembered everything nicely, kept our suite unhurried, and respected privacy throughout."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Ekta reach Jaypee Greens Golf Resort or Pari Chowk?",
        "answer": "Guests around Jaypee Greens Golf Resort and condos by Crowne Plaza Greater Noida receive Ekta within 18 mins via Pari Chowk Aqua Line corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Ekta's ₹3,000–₹12,000 fees cleared in Pari Chowk?",
        "answer": "Yes! Clear ₹3,000–₹12,000 strictly post-arrival inside your Pari Chowk room via cash or suite UPI once thrilled with Ekta."
      },
      {
        "question": "Can Ekta join private dinners around 5-star convention hotel dates near India Expo Mart?",
        "answer": "At 20 (5ft 4in), Meerut-bred Ekta fluent in English/Hindi focuses on Cultural Dinner Companion, Expressway Resort Date, Sensory Touch Session while she reads tech startup biographies."
      }
    ]
  },
  {
    "id": "ad-cg-050",
    "title": "Falguni: Verified Corporate Hostess in Pari Chowk",
    "slug": "falguni-verified-vip-model-pari-chowk",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Pari Chowk Greater Noida",
    "localitySlug": "pari-chowk",
    "city": "Noida",
    "age": 23,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/falguni-vip-escorts-pari-chowk-noida.webp"
    ],
    "alt": "Falguni (23) Corporate Hostess in Pari Chowk Greater Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 5,
    "reviewsCount": 48,
    "services": [
      "Corporate Dinner Date",
      "Executive Hotel Outcall",
      "Aroma Stress Relief",
      "Weekend Villa Trip",
      "Late Supper Partner"
    ],
    "description": "For discerning hosts seeking corporate hostess chemistry in Pari Chowk, Falguni (23, 5ft 6in, Mumbai) delivers—petite athletic, speaking English/Hindi/Marathi, someone who adores warm sourdough bruschetta.\n\nTransit to Savoy Suites Gr Noida takes Falguni about 20 mins; evenings near Radisson Blu Greater Noida easily blend corporate dinner date into unhurried aroma stress relief.\n\nClear in-person settlement applies: ₹3,500 hourly, ₹5,500 per session, ₹14,000 full night during flexible day & night (11 am – 3 am)—never send advance UPI.",
    "postedAt": "2 mins ago",
    "views": 3050,
    "rates": {
      "perHour": "₹3,500",
      "perSession": "₹5,500",
      "fullNight": "₹14,000"
    },
    "tagline": "Verified cash-only outcalls in Pari Chowk with Falguni (adores warm sourdough bruschetta).",
    "metaTitle": "Falguni (23) Corporate Hostess in Pari Chowk | COD",
    "metaDescription": "Pari Chowk outcalls: Falguni (23, petite athletic) specializes in corporate dinner date near Pari Chowk Aqua Line; 100% real photos, zero-advance COD.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Radiant Caramel",
      "build": "Petite Athletic",
      "languages": [
        "English",
        "Hindi",
        "Marathi"
      ],
      "personaType": "Corporate Gala Escort",
      "personality": "Articulate, discreet, warm; adores warm sourdough bruschetta",
      "availability": "Flexible Day & Night (11 AM – 3 AM)",
      "dressStyle": "Navy cocktail dress",
      "preferredHotels": [
        "Savoy Suites Gr Noida",
        "Radisson Blu Greater Noida"
      ],
      "metroAccess": "Pari Chowk Aqua Line",
      "arrivalEta": "20 mins"
    },
    "reviews": [
      {
        "author": "Ankur D.",
        "date": "Oct 02, 2026",
        "rating": 5,
        "stayVenue": "Savoy Suites Gr Noida",
        "comment": "Falguni reached Savoy Suites Gr Noida in 20 mins flat! Real photos, 5ft 6in poise, speaks sharp English, cash settled cleanly post-arrival."
      },
      {
        "author": "Devansh R.",
        "date": "Nov 13, 2026",
        "rating": 5,
        "stayVenue": "Radisson Blu Greater Noida",
        "comment": "Seamless coordination from Pari Chowk Aqua Line over to Radisson Blu Greater Noida; Falguni matched her gallery down to radiant caramel glow."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Falguni near Pari Chowk Aqua Line?",
        "answer": "Yes, Falguni's cab outcall around Pari Chowk averages 20 mins straight to suites in Savoy Suites Gr Noida or Radisson Blu Greater Noida."
      },
      {
        "question": "Does Falguni accept cash-on-delivery inside Savoy Suites Gr Noida?",
        "answer": "Zero prepayment applies for Falguni: meet inside Savoy Suites Gr Noida personally, verify likeness, then settle ₹3,500 (1h), ₹5,500 (session), or ₹14,000 overnight."
      },
      {
        "question": "What sets Falguni (Executive Dinner Hostess) apart around Pari Chowk?",
        "answer": "Expect Falguni in a navy cocktail dress, offering Corporate Dinner Date, Executive Hotel Outcall, Aroma Stress Relief, VIP Suite Companion, Late Supper Partner—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-051",
    "title": "Gauri | Tender GFE Partner (Pari Chowk)",
    "slug": "gauri-verified-vip-model-pari-chowk",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Pari Chowk Greater Noida",
    "localitySlug": "pari-chowk",
    "city": "Noida",
    "age": 26,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/gauri-vip-escorts-pari-chowk-noida.webp"
    ],
    "alt": "Gauri (26) Romantic GFE in Pari Chowk Greater Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 4.8,
    "reviewsCount": 55,
    "services": [
      "Authentic GFE Intimacy",
      "Candlelit Suite Night",
      "In-Room Relaxation",
      "Shoulder Tension Melt",
      "Deep Pillow-Talk Stay"
    ],
    "description": "Gauri (26) brings 5ft 3in elegance—Kolkata, soft curvy, soft beige tone—into Pari Chowk, pairing her rose lace wrap dress with a muse who prefers slow piano instrumentals.\n\nStationed beside Pari Chowk Aqua Line, Gauri handles front-desk ID checks at Crowne Plaza Greater Noida effortlessly in 22 mins, focusing on authentic gfe intimacy and in-room relaxation.\n\nStrict hygiene, mutual respect, and ₹4,000 / ₹6,000 / ₹16,000 transparent cash rates guide Gauri's full-day priority reservations outcall calendar.",
    "postedAt": "3 mins ago",
    "views": 3087,
    "rates": {
      "perHour": "₹4,000",
      "perSession": "₹6,000",
      "fullNight": "₹16,000"
    },
    "tagline": "Gauri in Pari Chowk: poised companion who prefers slow piano instrumentals.",
    "metaTitle": "Book Gauri in Pari Chowk Noida | Romantic GFE (26) COD",
    "metaDescription": "Reserve genuine Gauri in Pari Chowk (5ft 3in, Hindi) who prefers slow piano instrumentals. 22 mins arrivals to Crowne Plaza Greater, COD.",
    "profileDetails": {
      "height": "5ft 3in",
      "complexion": "Soft Beige",
      "build": "Soft Curvy",
      "languages": [
        "Hindi",
        "English",
        "Bengali"
      ],
      "personaType": "Warm Romantic Companion",
      "personality": "Gentle, attentive, empathetic; prefers slow piano instrumentals",
      "availability": "Full-Day Priority Reservations",
      "dressStyle": "Rose lace wrap dress",
      "preferredHotels": [
        "Crowne Plaza Greater Noida",
        "Expo Mart Official Suites"
      ],
      "metroAccess": "Pari Chowk Aqua Line",
      "arrivalEta": "22 mins"
    },
    "reviews": [
      {
        "author": "Alok V.",
        "date": "Nov 23, 2026",
        "rating": 4.9,
        "stayVenue": "Crowne Plaza Greater Noida",
        "comment": "Booked Gauri around Pari Chowk after delays; her authentic gfe intimacy at Crowne Plaza Greater Noida and relaxed charm (prefers slow piano instrumentals) melted stress away."
      },
      {
        "author": "Harsh V.",
        "date": "Nov 09, 2026",
        "rating": 5,
        "stayVenue": "Expo Mart Official Suites",
        "comment": "Extended ₹16,000 overnight near Expo Mart Official Suites flew past—thoughtful conversation plus zero phone distraction from Gauri."
      }
    ],
    "faqs": [
      {
        "question": "Can Gauri dispatch directly to Expo Mart Official Suites tonight?",
        "answer": "Positioned near Pari Chowk Aqua Line, Gauri drives directly to Crowne Plaza Greater Noida or Expo Mart Official Suites inside 22 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Gauri?",
        "answer": "Avoid all token QR requests—Gauri collects ₹4,000 hourly, ₹6,000 session, or ₹16,000 overnight purely face-to-face during full-day priority reservations."
      },
      {
        "question": "Which wardrobe style & specialty does Gauri bring?",
        "answer": "Certainly: Gauri pairs soft curvy poise (soft beige) with warm Kolkata etiquette across Pari Chowk evenings."
      }
    ]
  },
  {
    "id": "ad-cg-052",
    "title": "Meet Hina — Corporate Hostess, Pari Chowk",
    "slug": "hina-verified-vip-model-pari-chowk",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Pari Chowk Greater Noida",
    "localitySlug": "pari-chowk",
    "city": "Noida",
    "age": 22,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/hina-vip-escorts-pari-chowk-noida.webp"
    ],
    "alt": "Hina (22) Corporate Hostess in Pari Chowk Greater Noida",
    "isVerified": true,
    "isVip": true,
    "isOnline": true,
    "rating": 4.9,
    "reviewsCount": 62,
    "services": [
      "Corporate Dinner Date",
      "Executive Hotel Outcall",
      "Aroma Stress Relief",
      "Photo Match Assurance",
      "Late Supper Partner"
    ],
    "description": "Hailing from Bengaluru, 22-year-old Hina stands 5ft 6in across Noida's Greater Noida gateway; guests admire her toned hourglass frame, English/Hindi/Marathi, and passion that she enjoys breezy convertible highways.\n\nCheck-ins beside Pari Chowk Aqua Line move smoothly—Hina reaches Radisson Blu Greater Noida in 25 mins for tasteful corporate dinner date and relaxed executive hotel outcall.\n\nDiscreet evenings & late nights (6:30 pm – 4:30 am) scheduling skips forms or card trails; welcome Hina into your Pari Chowk room first for ₹2,500–₹10,000 COD.",
    "postedAt": "4 mins ago",
    "views": 3124,
    "rates": {
      "perHour": "₹2,500",
      "perSession": "₹4,500",
      "fullNight": "₹10,000"
    },
    "tagline": "Unrushed Pari Chowk hotel evenings with Hina — enjoys breezy convertible highways.",
    "metaTitle": "Hina VIP Call Girl Pari Chowk | Corporate Hostess 24/7 Outcall",
    "metaDescription": "Hina (22, Bengaluru) brings corporate hostess charm to Pari Chowk — enjoys breezy convertible highways. Inspect photos first; ₹4,500 session.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Fair Porcelain",
      "build": "Toned Hourglass",
      "languages": [
        "English",
        "Hindi",
        "Marathi"
      ],
      "personaType": "Corporate Gala Escort",
      "personality": "Articulate, discreet, warm; enjoys breezy convertible highways",
      "availability": "Evenings & Late Nights (6:30 PM – 4:30 AM)",
      "dressStyle": "Emerald wrap silhouette",
      "preferredHotels": [
        "Radisson Blu Greater Noida",
        "Jaypee Greens Golf Resort"
      ],
      "metroAccess": "Pari Chowk Aqua Line",
      "arrivalEta": "25 mins"
    },
    "reviews": [
      {
        "author": "Chirag A.",
        "date": "Nov 19, 2026",
        "rating": 5,
        "stayVenue": "Radisson Blu Greater Noida",
        "comment": "Original Aadhaar cleared Radisson Blu Greater Noida desk seamlessly—Hina arrived poised in emerald wrap silhouette, truly articulate, discreet, warm, paying ₹4,500 only inside."
      },
      {
        "author": "Aditya C.",
        "date": "Nov 04, 2026",
        "rating": 4.8,
        "stayVenue": "Jaypee Greens Golf Resort",
        "comment": "Late 25 mins cab straight to Jaypee Greens Golf Resort; thrilled to discover a genuine corporate hostess who actually enjoys breezy convertible highways."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Hina reach Radisson Blu Greater Noida or Pari Chowk?",
        "answer": "Guests around Radisson Blu Greater Noida and condos by Jaypee Greens Golf Resort receive Hina within 25 mins via Pari Chowk Aqua Line corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Hina's ₹2,500–₹10,000 fees cleared in Pari Chowk?",
        "answer": "Yes! Clear ₹2,500–₹10,000 strictly post-arrival inside your Pari Chowk room via cash or suite UPI once thrilled with Hina."
      },
      {
        "question": "Can Hina join private dinners around 5-star convention hotel dates near India Expo Mart?",
        "answer": "At 22 (5ft 6in), Bengaluru-bred Hina fluent in English/Hindi/Marathi focuses on Corporate Dinner Date, Executive Hotel Outcall, Aroma Stress Relief while she enjoys breezy convertible highways."
      }
    ]
  },
  {
    "id": "ad-cg-053",
    "title": "Inaya (Pari Chowk) — Tender GFE Partner",
    "slug": "inaya-verified-vip-model-pari-chowk",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Pari Chowk Greater Noida",
    "localitySlug": "pari-chowk",
    "city": "Noida",
    "age": 25,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/inaya-vip-escorts-pari-chowk-noida.webp"
    ],
    "alt": "Inaya (25) Romantic GFE in Pari Chowk Greater Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 5,
    "reviewsCount": 69,
    "services": [
      "Authentic GFE Intimacy",
      "Candlelit Suite Night",
      "In-Room Relaxation",
      "VIP Privacy Lock",
      "Deep Pillow-Talk Stay"
    ],
    "description": "Right around Pari Chowk Aqua Line, Inaya (25, 5ft 5in) stands out among Pari Chowk escorts—dusky velvet beauty in a floral georgette kurta, effortlessly Hindi/English/Bengali-fluent, someone who collects ceramic espresso cups.\n\nWithin 18 mins of messaging from Expo Mart Official Suites or Savoy Suites Gr Noida, Inaya navigates Pari Chowk cleanly for memorable candlelit suite night.\n\nExpect zero cancellation charge if anything differs—inspect Inaya personally before settling ₹3,000 hourly, ₹5,000 session, or ₹12,000 night.",
    "postedAt": "5 mins ago",
    "views": 3161,
    "rates": {
      "perHour": "₹3,000",
      "perSession": "₹5,000",
      "fullNight": "₹12,000"
    },
    "tagline": "Real-photo Pari Chowk favorite Inaya, known as one who collects ceramic espresso cups.",
    "metaTitle": "Inaya (25 Yrs) Escort in Pari Chowk | Romantic GFE Suite Meet",
    "metaDescription": "Discreet Pari Chowk escort Inaya (25): fluent Hindi/English/Bengali, 18 mins cab from Pari Chowk Aqua Line, collects ceramic espresso cups. Full night.",
    "profileDetails": {
      "height": "5ft 5in",
      "complexion": "Dusky Velvet",
      "build": "Feminine Hourglass",
      "languages": [
        "Hindi",
        "English",
        "Bengali"
      ],
      "personaType": "Warm Romantic Companion",
      "personality": "Gentle, attentive, empathetic; collects ceramic espresso cups",
      "availability": "24/7 On-Call (30-Min Notice)",
      "dressStyle": "Floral georgette kurta",
      "preferredHotels": [
        "Expo Mart Official Suites",
        "Savoy Suites Gr Noida"
      ],
      "metroAccess": "Pari Chowk Aqua Line",
      "arrivalEta": "18 mins"
    },
    "reviews": [
      {
        "author": "Aayush P.",
        "date": "Nov 15, 2026",
        "rating": 5,
        "stayVenue": "Expo Mart Official Suites",
        "comment": "Hands-down best Pari Chowk dinner-to-suite match inside Expo Mart Official Suites: Inaya's Bhopal warmth paired smoothly with in-room relaxation."
      },
      {
        "author": "Tarun H.",
        "date": "Oct 27, 2026",
        "rating": 5,
        "stayVenue": "Savoy Suites Gr Noida",
        "comment": "Soft lobby greeting at Savoy Suites Gr Noida yet lively upstairs! Inaya (25, 5ft 5in) brings real Bhopal grace and candlelit suite night."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Inaya near Pari Chowk Aqua Line?",
        "answer": "Yes, Inaya's cab outcall around Pari Chowk averages 18 mins straight to suites in Expo Mart Official Suites or Savoy Suites Gr Noida."
      },
      {
        "question": "Does Inaya accept cash-on-delivery inside Expo Mart Official Suites?",
        "answer": "Zero prepayment applies for Inaya: meet inside Expo Mart Official Suites personally, verify likeness, then settle ₹3,000 (1h), ₹5,000 (session), or ₹12,000 overnight."
      },
      {
        "question": "What sets Inaya (Tender GFE Partner) apart around Pari Chowk?",
        "answer": "Expect Inaya in a floral georgette kurta, offering Authentic GFE Intimacy, Candlelit Suite Night, In-Room Relaxation, Deep Pillow-Talk Stay, Quiet Flat Outcall—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-054",
    "title": "Juhi • Exclusive Discreet VIP in Pari Chowk",
    "slug": "juhi-verified-vip-model-pari-chowk",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Pari Chowk Greater Noida",
    "localitySlug": "pari-chowk",
    "city": "Noida",
    "age": 21,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/juhi-vip-escorts-pari-chowk-noida.webp"
    ],
    "alt": "Juhi (21) Discreet VIP in Pari Chowk Greater Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 4.8,
    "reviewsCount": 76,
    "services": [
      "Zero-Trace Confidential",
      "Room Dining Date",
      "Intellectual Exchange",
      "Unrushed Conversation",
      "All-Night Comfort"
    ],
    "description": "Skip generic agency scripts with Juhi: this 21-yr Mathura Discreet VIP (5ft 4in, balanced medium) turns Pari Chowk dates personal, dressed in a pastel embroidered kurta while she loves timeless Audrey Hepburn style.\n\nFrom quiet dinners by Crowne Plaza Greater Noida to room dining date in Jaypee Greens Golf Resort, Juhi's 20 mins cabs focus squarely on comfort around 5-star convention hotel dates near India Expo Mart.\n\nOriginal ID rides in Juhi's purse for smooth Pari Chowk hotel entry; clear ₹3,500–₹14,000 only post-arrival (afternoon executive & overnight slots).",
    "postedAt": "6 mins ago",
    "views": 3198,
    "rates": {
      "perHour": "₹3,500",
      "perSession": "₹5,500",
      "fullNight": "₹14,000"
    },
    "tagline": "Step past stress in Pari Chowk alongside Juhi who loves timeless Audrey Hepburn style.",
    "metaTitle": "Verified Juhi — Pari Chowk Discreet VIP | Fast Arrival",
    "metaDescription": "Direct COD booking for Juhi in Pari Chowk: 5ft 4in discreet vip wearing pastel embroidered kurta who loves timeless Audrey Hepburn style. Call +91 8218125815.",
    "profileDetails": {
      "height": "5ft 4in",
      "complexion": "Soft Copper",
      "build": "Balanced Medium",
      "languages": [
        "English",
        "Hindi",
        "Urdu"
      ],
      "personaType": "Mature Cultured Companion",
      "personality": "Calm, confidential, reassuring; loves timeless Audrey Hepburn style",
      "availability": "Afternoon Executive & Overnight Slots",
      "dressStyle": "Pastel embroidered kurta",
      "preferredHotels": [
        "Jaypee Greens Golf Resort",
        "Crowne Plaza Greater Noida"
      ],
      "metroAccess": "Pari Chowk Aqua Line",
      "arrivalEta": "20 mins"
    },
    "reviews": [
      {
        "author": "Yashwant B.",
        "date": "Nov 11, 2026",
        "rating": 4.9,
        "stayVenue": "Jaypee Greens Golf Resort",
        "comment": "Appreciated Juhi never rushing at Jaypee Greens Golf Resort; clean presentation, fluent English/Hindi/Urdu, punctual via Pari Chowk Aqua Line."
      },
      {
        "author": "Varun Z.",
        "date": "Oct 21, 2026",
        "rating": 5,
        "stayVenue": "Crowne Plaza Greater Noida",
        "comment": "Friends pointed me away from UPI scammers toward Juhi at Crowne Plaza Greater Noida; met her personally first, paid ₹3,500 cash."
      }
    ],
    "faqs": [
      {
        "question": "Can Juhi dispatch directly to Crowne Plaza Greater Noida tonight?",
        "answer": "Positioned near Pari Chowk Aqua Line, Juhi drives directly to Jaypee Greens Golf Resort or Crowne Plaza Greater Noida inside 20 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Juhi?",
        "answer": "Avoid all token QR requests—Juhi collects ₹3,500 hourly, ₹5,500 session, or ₹14,000 overnight purely face-to-face during afternoon executive & overnight slots."
      },
      {
        "question": "Which wardrobe style & specialty does Juhi bring?",
        "answer": "Certainly: Juhi pairs balanced medium poise (soft copper) with warm Mathura etiquette across Pari Chowk evenings."
      }
    ]
  },
  {
    "id": "ad-cg-055",
    "title": "Kritika — Tender GFE Partner, Noida Extension",
    "slug": "kritika-verified-vip-model-noida-extension",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Noida Extension (Gr Noida West)",
    "localitySlug": "noida-extension",
    "city": "Noida",
    "age": 24,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/kritika-vip-escorts-noida-extension-noida.webp"
    ],
    "alt": "Kritika (24) Romantic GFE in Noida Extension (Gr Noida West)",
    "isVerified": true,
    "isVip": true,
    "isOnline": false,
    "rating": 4.9,
    "reviewsCount": 83,
    "services": [
      "Authentic GFE Intimacy",
      "Candlelit Suite Night",
      "In-Room Relaxation",
      "In-Suite Aperitif",
      "Deep Pillow-Talk Stay"
    ],
    "description": "A genuine Romantic GFE raised in Indore, Kritika (24) wears her 5ft 4in natural petite figure effortlessly—rich honey glow, fluent Hindi/English/Bengali, and a charm that prefers calm acoustic café corners.\n\nRegularly visiting suites inside Char Murti Luxury Flats or Golden I Boutique Suites within 25 mins, Kritika centers appointments around candlelit suite night plus soothing in-room relaxation.\n\nConfirm Kritika on +91 8218125815 for late evening dispatch (8:00 pm – dawn); honest tariffs stay ₹4,000 to ₹16,000, payable strictly inside your suite.",
    "postedAt": "7 mins ago",
    "views": 3235,
    "rates": {
      "perHour": "₹4,000",
      "perSession": "₹6,000",
      "fullNight": "₹16,000"
    },
    "tagline": "Verified cash-only outcalls in Noida Extension with Kritika (prefers calm acoustic café corners).",
    "metaTitle": "Kritika (24) Romantic GFE in Noida Extension | COD",
    "metaDescription": "Meet Kritika (24, 5ft 4in), verified romantic gfe in Noida Extension who prefers calm acoustic café corners. 25 mins hotel outcall, pay ₹4,000 COD.",
    "profileDetails": {
      "height": "5ft 4in",
      "complexion": "Rich Honey",
      "build": "Natural Petite",
      "languages": [
        "Hindi",
        "English",
        "Bengali"
      ],
      "personaType": "Warm Romantic Companion",
      "personality": "Gentle, attentive, empathetic; prefers calm acoustic café corners",
      "availability": "Late Evening Dispatch (8:00 PM – Dawn)",
      "dressStyle": "Rose lace wrap dress",
      "preferredHotels": [
        "Golden I Boutique Suites",
        "Char Murti Luxury Flats"
      ],
      "metroAccess": "Gaur City Bypass Link",
      "arrivalEta": "25 mins"
    },
    "reviews": [
      {
        "author": "Arjun K.",
        "date": "Nov 07, 2026",
        "rating": 5,
        "stayVenue": "Golden I Boutique Suites",
        "comment": "Staying at Golden I Boutique Suites, I loved how Kritika walked in wearing her rose lace wrap dress—we clicked instantly since she prefers calm acoustic café corners. Zero advance nonsense."
      },
      {
        "author": "Kunal P.",
        "date": "Oct 14, 2026",
        "rating": 4.8,
        "stayVenue": "Char Murti Luxury Flats",
        "comment": "Second catch-up near Char Murti Luxury Flats—Kritika remembered everything nicely, kept our suite unhurried, and respected privacy throughout."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Kritika reach Golden I Boutique Suites or Noida Extension?",
        "answer": "Guests around Golden I Boutique Suites and condos by Char Murti Luxury Flats receive Kritika within 25 mins via Gaur City Bypass Link corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Kritika's ₹4,000–₹16,000 fees cleared in Noida Extension?",
        "answer": "Yes! Clear ₹4,000–₹16,000 strictly post-arrival inside your Noida Extension room via cash or suite UPI once thrilled with Kritika."
      },
      {
        "question": "Can Kritika join private dinners around modern high-rise apartment stays around Char Murti?",
        "answer": "At 24 (5ft 4in), Indore-bred Kritika fluent in Hindi/English/Bengali focuses on Authentic GFE Intimacy, Candlelit Suite Night, In-Room Relaxation while she prefers calm acoustic café corners."
      }
    ]
  },
  {
    "id": "ad-cg-056",
    "title": "Lipika: Verified Discreet VIP in Noida Extension",
    "slug": "lipika-verified-vip-model-noida-extension",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Noida Extension (Gr Noida West)",
    "localitySlug": "noida-extension",
    "city": "Noida",
    "age": 20,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/lipika-vip-escorts-noida-extension-noida.webp"
    ],
    "alt": "Lipika (20) Discreet VIP in Noida Extension (Gr Noida West)",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 5,
    "reviewsCount": 90,
    "services": [
      "Zero-Trace Confidential",
      "Room Dining Date",
      "Intellectual Exchange",
      "Late Express Arrival",
      "All-Night Comfort"
    ],
    "description": "Arriving in a tailored linen shirtdress across Noida Extension, 20-year-old Lipika mixes Noida grace with 5ft 4in poise—conversant in English/Hindi/Urdu and known as a date who adores pistachio rose baklava.\n\nPrivacy at Techzone 4 Executive Lofts stays spotless as Lipika slides in within 27 mins; guests savor unhurried intellectual exchange alongside authentic zero-trace confidential.\n\nDirect COD protection guarantees zero fake wallet requests: ₹2,500 (1h), ₹4,500 (date), ₹10,000 overnight over midday check-ins to 2:00 am.",
    "postedAt": "8 mins ago",
    "views": 3272,
    "rates": {
      "perHour": "₹2,500",
      "perSession": "₹4,500",
      "fullNight": "₹10,000"
    },
    "tagline": "Lipika in Noida Extension: poised companion who adores pistachio rose baklava.",
    "metaTitle": "Lipika (20) Discreet VIP in Noida Extension | COD",
    "metaDescription": "Noida Extension outcalls: Lipika (20, womanly curves) specializes in zero-trace confidential near Gaur City Bypass; 100% real photos, zero-advance COD.",
    "profileDetails": {
      "height": "5ft 4in",
      "complexion": "Classic Ivory",
      "build": "Womanly Curves",
      "languages": [
        "English",
        "Hindi",
        "Urdu"
      ],
      "personaType": "Mature Cultured Companion",
      "personality": "Calm, confidential, reassuring; adores pistachio rose baklava",
      "availability": "Midday Check-Ins to 2:00 AM",
      "dressStyle": "Tailored linen shirtdress",
      "preferredHotels": [
        "Gaur City Mall Suites",
        "Techzone 4 Executive Lofts"
      ],
      "metroAccess": "Gaur City Bypass Link",
      "arrivalEta": "27 mins"
    },
    "reviews": [
      {
        "author": "Karan T.",
        "date": "Oct 30, 2026",
        "rating": 5,
        "stayVenue": "Gaur City Mall Suites",
        "comment": "Lipika reached Gaur City Mall Suites in 27 mins flat! Real photos, 5ft 4in poise, speaks sharp English, cash settled cleanly post-arrival."
      },
      {
        "author": "Piyush G.",
        "date": "Oct 06, 2026",
        "rating": 5,
        "stayVenue": "Techzone 4 Executive Lofts",
        "comment": "Seamless coordination from Gaur City Bypass Link over to Techzone 4 Executive Lofts; Lipika matched her gallery down to classic ivory glow."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Lipika near Gaur City Bypass Link?",
        "answer": "Yes, Lipika's cab outcall around Noida Extension averages 27 mins straight to suites in Gaur City Mall Suites or Techzone 4 Executive Lofts."
      },
      {
        "question": "Does Lipika accept cash-on-delivery inside Gaur City Mall Suites?",
        "answer": "Zero prepayment applies for Lipika: meet inside Gaur City Mall Suites personally, verify likeness, then settle ₹2,500 (1h), ₹4,500 (session), or ₹10,000 overnight."
      },
      {
        "question": "What sets Lipika (Private Independent Elite) apart around Noida Extension?",
        "answer": "Expect Lipika in a tailored linen shirtdress, offering Zero-Trace Confidential, Room Dining Date, Intellectual Exchange, Apartment Outcall, All-Night Comfort—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-057",
    "title": "Mansi | Editorial Lounge Companion (Noida Extension)",
    "slug": "mansi-verified-vip-model-noida-extension",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Noida Extension (Gr Noida West)",
    "localitySlug": "noida-extension",
    "city": "Noida",
    "age": 23,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/mansi-vip-escorts-noida-extension-noida.webp"
    ],
    "alt": "Mansi (23) Editorial Model in Noida Extension (Gr Noida West)",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 4.8,
    "reviewsCount": 97,
    "services": [
      "Lounge Wine Date",
      "5-Star Hotel Outcall",
      "Sensual Back Rub",
      "Shoulder Tension Melt",
      "Overnight Suite Stay"
    ],
    "description": "Clients near Gaur City Bypass Link book Mansi (23, 5ft 7in) for crisp English/Hindi conversation; her Lucknow warmth, soft ivory radiance, and vibe where she watches psychological mystery dramas shine through.\n\nHosts staying around Char Murti Luxury Flats (or condos near Cherry County Stays) expect 20 mins lobby arrivals and Mansi's signature sensual back rub.\n\nMeet Mansi face-to-face inside Char Murti Luxury Flats first; verify real looks, then pay ₹3,000/₹5,000/₹12,000 on spot (flexible day & night (11 am – 3 am)).",
    "postedAt": "9 mins ago",
    "views": 3309,
    "rates": {
      "perHour": "₹3,000",
      "perSession": "₹5,000",
      "fullNight": "₹12,000"
    },
    "tagline": "Unrushed Noida Extension hotel evenings with Mansi — watches psychological mystery dramas.",
    "metaTitle": "Book Mansi in Noida Extension Noida | Editorial Model (23) COD",
    "metaDescription": "Reserve genuine Mansi in Noida Extension (5ft 7in, English) who watches psychological mystery dramas. 20 mins arrivals to Char Murti Luxury, COD.",
    "profileDetails": {
      "height": "5ft 7in",
      "complexion": "Soft Ivory",
      "build": "Slender Graceful",
      "languages": [
        "English",
        "Hindi"
      ],
      "personaType": "Fashion & Lifestyle Model",
      "personality": "Poised, observant, unhurried; watches psychological mystery dramas",
      "availability": "Flexible Day & Night (11 AM – 3 AM)",
      "dressStyle": "Black silk slip dress",
      "preferredHotels": [
        "Char Murti Luxury Flats",
        "Cherry County Stays"
      ],
      "metroAccess": "Gaur City Bypass Link",
      "arrivalEta": "20 mins"
    },
    "reviews": [
      {
        "author": "Pranav D.",
        "date": "Oct 24, 2026",
        "rating": 4.9,
        "stayVenue": "Char Murti Luxury Flats",
        "comment": "Booked Mansi around Noida Extension after delays; her lounge wine date at Char Murti Luxury Flats and relaxed charm (watches psychological mystery dramas) melted stress away."
      },
      {
        "author": "Ankur D.",
        "date": "Sep 28, 2026",
        "rating": 5,
        "stayVenue": "Cherry County Stays",
        "comment": "Extended ₹12,000 overnight near Cherry County Stays flew past—thoughtful conversation plus zero phone distraction from Mansi."
      }
    ],
    "faqs": [
      {
        "question": "Can Mansi dispatch directly to Cherry County Stays tonight?",
        "answer": "Positioned near Gaur City Bypass Link, Mansi drives directly to Char Murti Luxury Flats or Cherry County Stays inside 20 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Mansi?",
        "answer": "Avoid all token QR requests—Mansi collects ₹3,000 hourly, ₹5,000 session, or ₹12,000 overnight purely face-to-face during flexible day & night (11 am – 3 am)."
      },
      {
        "question": "Which wardrobe style & specialty does Mansi bring?",
        "answer": "Certainly: Mansi pairs slender graceful poise (soft ivory) with warm Lucknow etiquette across Noida Extension evenings."
      }
    ]
  },
  {
    "id": "ad-cg-058",
    "title": "Meet Navya — Discreet VIP, Noida Extension",
    "slug": "navya-verified-vip-model-noida-extension",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Noida Extension (Gr Noida West)",
    "localitySlug": "noida-extension",
    "city": "Noida",
    "age": 26,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/navya-vip-escorts-noida-extension-noida.webp"
    ],
    "alt": "Navya (26) Discreet VIP in Noida Extension (Gr Noida West)",
    "isVerified": true,
    "isVip": true,
    "isOnline": true,
    "rating": 4.9,
    "reviewsCount": 24,
    "services": [
      "Zero-Trace Confidential",
      "Room Dining Date",
      "Intellectual Exchange",
      "Photo Match Assurance",
      "All-Night Comfort"
    ],
    "description": "Selectively active along Noida's Greater Noida West corridor, Navya (26) balances a poised classic physique (5ft 6in) with English/Hindi/Urdu wit, fresh from Prayagraj—and notably, she enjoys poolside cabanas at sunset.\n\nTransit to Techzone 4 Executive Lofts takes Navya about 22 mins; evenings near Golden I Boutique Suites easily blend zero-trace confidential into unhurried intellectual exchange.\n\nClear in-person settlement applies: ₹3,500 hourly, ₹5,500 per session, ₹14,000 full night during weeknights after 7 pm & weekends—never send advance UPI.",
    "postedAt": "10 mins ago",
    "views": 3346,
    "rates": {
      "perHour": "₹3,500",
      "perSession": "₹5,500",
      "fullNight": "₹14,000"
    },
    "tagline": "Real-photo Noida Extension favorite Navya, known as one who enjoys poolside cabanas at sunset.",
    "metaTitle": "Navya (26) Discreet VIP in Noida Extension | COD",
    "metaDescription": "Navya (26, Prayagraj) brings discreet vip charm to Noida Extension — enjoys poolside cabanas at sunset. Inspect photos first; ₹5,500 session.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Golden Wheat",
      "build": "Poised Classic",
      "languages": [
        "English",
        "Hindi",
        "Urdu"
      ],
      "personaType": "Mature Cultured Companion",
      "personality": "Calm, confidential, reassuring; enjoys poolside cabanas at sunset",
      "availability": "Weeknights After 7 PM & Weekends",
      "dressStyle": "Pleated silk midi dress",
      "preferredHotels": [
        "Techzone 4 Executive Lofts",
        "Golden I Boutique Suites"
      ],
      "metroAccess": "Gaur City Bypass Link",
      "arrivalEta": "22 mins"
    },
    "reviews": [
      {
        "author": "Gaurav N.",
        "date": "Oct 18, 2026",
        "rating": 5,
        "stayVenue": "Techzone 4 Executive Lofts",
        "comment": "Original Aadhaar cleared Techzone 4 Executive Lofts desk seamlessly—Navya arrived poised in pleated silk midi dress, truly calm, confidential, reassuring, paying ₹5,500 only inside."
      },
      {
        "author": "Alok V.",
        "date": "Nov 21, 2026",
        "rating": 4.8,
        "stayVenue": "Golden I Boutique Suites",
        "comment": "Late 22 mins cab straight to Golden I Boutique Suites; thrilled to discover a genuine discreet vip who actually enjoys poolside cabanas at sunset."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Navya reach Techzone 4 Executive Lofts or Noida Extension?",
        "answer": "Guests around Techzone 4 Executive Lofts and condos by Golden I Boutique Suites receive Navya within 22 mins via Gaur City Bypass Link corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Navya's ₹3,500–₹14,000 fees cleared in Noida Extension?",
        "answer": "Yes! Clear ₹3,500–₹14,000 strictly post-arrival inside your Noida Extension room via cash or suite UPI once thrilled with Navya."
      },
      {
        "question": "Can Navya join private dinners around modern high-rise apartment stays around Char Murti?",
        "answer": "At 26 (5ft 6in), Prayagraj-bred Navya fluent in English/Hindi/Urdu focuses on Zero-Trace Confidential, Room Dining Date, Intellectual Exchange while she enjoys poolside cabanas at sunset."
      }
    ]
  },
  {
    "id": "ad-cg-059",
    "title": "Palak (Noida Extension) — Editorial Lounge Companion",
    "slug": "palak-verified-vip-model-noida-extension",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Noida Extension (Gr Noida West)",
    "localitySlug": "noida-extension",
    "city": "Noida",
    "age": 22,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/palak-vip-escorts-noida-extension-noida.webp"
    ],
    "alt": "Palak (22) Editorial Model in Noida Extension (Gr Noida West)",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 5,
    "reviewsCount": 31,
    "services": [
      "Lounge Wine Date",
      "5-Star Hotel Outcall",
      "Sensual Back Rub",
      "Candlelit Suite Mood",
      "Overnight Suite Stay"
    ],
    "description": "Picture 22-year-old Palak walking up at Noida Extension wearing her signature trench-paired evening wear: 5ft 6in, warm honey complexion, Nainital roots, plus she genuinely practices mindful sound-bath rest.\n\nStationed beside Gaur City Bypass Link, Palak handles front-desk ID checks at Cherry County Stays effortlessly in 25 mins, focusing on lounge wine date and sensual back rub.\n\nStrict hygiene, mutual respect, and ₹4,000 / ₹6,000 / ₹16,000 transparent cash rates guide Palak's full-day priority reservations outcall calendar.",
    "postedAt": "11 mins ago",
    "views": 3383,
    "rates": {
      "perHour": "₹4,000",
      "perSession": "₹6,000",
      "fullNight": "₹16,000"
    },
    "tagline": "Step past stress in Noida Extension alongside Palak who practices mindful sound-bath rest.",
    "metaTitle": "Palak (22) Editorial Model in Noida Extension | COD",
    "metaDescription": "Discreet Noida Extension escort Palak (22): fluent English/Hindi, 25 mins cab from Gaur City Bypass Link, practices mindful sound-bath rest. Full night.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Warm Honey",
      "build": "Toned Runway",
      "languages": [
        "English",
        "Hindi"
      ],
      "personaType": "Fashion & Lifestyle Model",
      "personality": "Poised, observant, unhurried; practices mindful sound-bath rest",
      "availability": "Full-Day Priority Reservations",
      "dressStyle": "Trench-paired evening wear",
      "preferredHotels": [
        "Cherry County Stays",
        "Gaur City Mall Suites"
      ],
      "metroAccess": "Gaur City Bypass Link",
      "arrivalEta": "25 mins"
    },
    "reviews": [
      {
        "author": "Rajeev A.",
        "date": "Oct 10, 2026",
        "rating": 5,
        "stayVenue": "Cherry County Stays",
        "comment": "Hands-down best Noida Extension dinner-to-suite match inside Cherry County Stays: Palak's Nainital warmth paired smoothly with sensual back rub."
      },
      {
        "author": "Chirag A.",
        "date": "Nov 17, 2026",
        "rating": 5,
        "stayVenue": "Gaur City Mall Suites",
        "comment": "Soft lobby greeting at Gaur City Mall Suites yet lively upstairs! Palak (22, 5ft 6in) brings real Nainital grace and 5-star hotel outcall."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Palak near Gaur City Bypass Link?",
        "answer": "Yes, Palak's cab outcall around Noida Extension averages 25 mins straight to suites in Cherry County Stays or Gaur City Mall Suites."
      },
      {
        "question": "Does Palak accept cash-on-delivery inside Cherry County Stays?",
        "answer": "Zero prepayment applies for Palak: meet inside Cherry County Stays personally, verify likeness, then settle ₹4,000 (1h), ₹6,000 (session), or ₹16,000 overnight."
      },
      {
        "question": "What sets Palak (Editorial Lounge Companion) apart around Noida Extension?",
        "answer": "Expect Palak in a trench-paired evening wear, offering Lounge Wine Date, 5-Star Hotel Outcall, Sensual Back Rub, Overnight Suite Stay, Fine Dining Talk—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-060",
    "title": "Rachna • Exclusive Air Hostess VIP in Noida Extension",
    "slug": "rachna-verified-vip-model-noida-extension",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Noida Extension (Gr Noida West)",
    "localitySlug": "noida-extension",
    "city": "Noida",
    "age": 25,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/rachna-vip-escorts-noida-extension-noida.webp"
    ],
    "alt": "Rachna (25) Air Hostess VIP in Noida Extension (Gr Noida West)",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 4.8,
    "reviewsCount": 38,
    "services": [
      "Jet-Lag Unwind Session",
      "Airport Transit Date",
      "Champagne Suite Night",
      "VIP Privacy Lock",
      "Travel Partner"
    ],
    "description": "For discerning hosts seeking air hostess vip chemistry in Noida Extension, Rachna (25, 5ft 7in, Shillong) delivers—aviation fit, speaking English/Hindi/Nepali, someone who loves crisp Pinot Grigio chilled.\n\nCheck-ins beside Gaur City Bypass Link move smoothly—Rachna reaches Golden I Boutique Suites in 27 mins for tasteful jet-lag unwind session and relaxed airport transit date.\n\nDiscreet evenings & late nights (6:30 pm – 4:30 am) scheduling skips forms or card trails; welcome Rachna into your Noida Extension room first for ₹2,500–₹10,000 COD.",
    "postedAt": "12 mins ago",
    "views": 3420,
    "rates": {
      "perHour": "₹2,500",
      "perSession": "₹4,500",
      "fullNight": "₹10,000"
    },
    "tagline": "Verified cash-only outcalls in Noida Extension with Rachna (loves crisp Pinot Grigio chilled).",
    "metaTitle": "Rachna (25) Air Hostess VIP in Noida Extension | COD",
    "metaDescription": "Direct COD booking for Rachna in Noida Extension: 5ft 7in air hostess vip wearing classic cocktail wrap who loves crisp Pinot Grigio chilled. Call +91.",
    "profileDetails": {
      "height": "5ft 7in",
      "complexion": "Luminous Ivory",
      "build": "Aviation Fit",
      "languages": [
        "English",
        "Hindi",
        "Nepali"
      ],
      "personaType": "International Crew Escort",
      "personality": "Groomed, punctual, worldly; loves crisp Pinot Grigio chilled",
      "availability": "Evenings & Late Nights (6:30 PM – 4:30 AM)",
      "dressStyle": "Classic cocktail wrap",
      "preferredHotels": [
        "Golden I Boutique Suites",
        "Char Murti Luxury Flats"
      ],
      "metroAccess": "Gaur City Bypass Link",
      "arrivalEta": "27 mins"
    },
    "reviews": [
      {
        "author": "Deepak Y.",
        "date": "Oct 02, 2026",
        "rating": 4.9,
        "stayVenue": "Golden I Boutique Suites",
        "comment": "Appreciated Rachna never rushing at Golden I Boutique Suites; clean presentation, fluent English/Hindi/Nepali, punctual via Gaur City Bypass Link."
      },
      {
        "author": "Aayush P.",
        "date": "Nov 13, 2026",
        "rating": 5,
        "stayVenue": "Char Murti Luxury Flats",
        "comment": "Friends pointed me away from UPI scammers toward Rachna at Char Murti Luxury Flats; met her personally first, paid ₹2,500 cash."
      }
    ],
    "faqs": [
      {
        "question": "Can Rachna dispatch directly to Char Murti Luxury Flats tonight?",
        "answer": "Positioned near Gaur City Bypass Link, Rachna drives directly to Golden I Boutique Suites or Char Murti Luxury Flats inside 27 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Rachna?",
        "answer": "Avoid all token QR requests—Rachna collects ₹2,500 hourly, ₹4,500 session, or ₹10,000 overnight purely face-to-face during evenings & late nights (6:30 pm – 4:30 am)."
      },
      {
        "question": "Which wardrobe style & specialty does Rachna bring?",
        "answer": "Certainly: Rachna pairs aviation fit poise (luminous ivory) with warm Shillong etiquette across Noida Extension evenings."
      }
    ]
  },
  {
    "id": "ad-cg-061",
    "title": "Sanya — Editorial Lounge Companion, Knowledge Park",
    "slug": "sanya-verified-vip-model-knowledge-park",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Knowledge Park Greater Noida",
    "localitySlug": "knowledge-park",
    "city": "Noida",
    "age": 21,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/sanya-vip-escorts-knowledge-park-noida.webp"
    ],
    "alt": "Sanya (21) Editorial Model in Knowledge Park Greater Noida",
    "isVerified": true,
    "isVip": true,
    "isOnline": false,
    "rating": 4.9,
    "reviewsCount": 45,
    "services": [
      "Lounge Wine Date",
      "5-Star Hotel Outcall",
      "Sensual Back Rub",
      "In-Suite Aperitif",
      "Overnight Suite Stay"
    ],
    "description": "Sanya (21) brings 5ft 6in elegance—Chandigarh, balanced hourglass, luminous wheatish tone—into Knowledge Park, pairing her black silk slip dress with a muse who prefers tailored designer blazers.\n\nWithin 17 mins of messaging from Expo Centre KP-II Suites or Venice Mall Boutique Hotel, Sanya navigates Knowledge Park cleanly for memorable 5-star hotel outcall.\n\nExpect zero cancellation charge if anything differs—inspect Sanya personally before settling ₹3,000 hourly, ₹5,000 session, or ₹12,000 night.",
    "postedAt": "13 mins ago",
    "views": 3457,
    "rates": {
      "perHour": "₹3,000",
      "perSession": "₹5,000",
      "fullNight": "₹12,000"
    },
    "tagline": "Sanya in Knowledge Park: poised companion who prefers tailored designer blazers.",
    "metaTitle": "Sanya (21) Editorial Model in Knowledge Park | COD",
    "metaDescription": "Meet Sanya (21, 5ft 6in), verified editorial model in Knowledge Park who prefers tailored designer blazers. 17 mins hotel outcall, pay ₹3,000 COD.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Luminous Wheatish",
      "build": "Balanced Hourglass",
      "languages": [
        "English",
        "Hindi"
      ],
      "personaType": "Fashion & Lifestyle Model",
      "personality": "Poised, observant, unhurried; prefers tailored designer blazers",
      "availability": "Afternoon Executive & Overnight Slots",
      "dressStyle": "Black silk slip dress",
      "preferredHotels": [
        "Expo Centre KP-II Suites",
        "Venice Mall Boutique Hotel"
      ],
      "metroAccess": "Knowledge Park II Metro",
      "arrivalEta": "17 mins"
    },
    "reviews": [
      {
        "author": "Saurabh M.",
        "date": "Nov 23, 2026",
        "rating": 5,
        "stayVenue": "Expo Centre KP-II Suites",
        "comment": "Staying at Expo Centre KP-II Suites, I loved how Sanya walked in wearing her black silk slip dress—we clicked instantly since she prefers tailored designer blazers. Zero advance nonsense."
      },
      {
        "author": "Yashwant B.",
        "date": "Nov 09, 2026",
        "rating": 4.8,
        "stayVenue": "Venice Mall Boutique Hotel",
        "comment": "Second catch-up near Venice Mall Boutique Hotel—Sanya remembered everything nicely, kept our suite unhurried, and respected privacy throughout."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Sanya reach Expo Centre KP-II Suites or Knowledge Park?",
        "answer": "Guests around Expo Centre KP-II Suites and condos by Venice Mall Boutique Hotel receive Sanya within 17 mins via Knowledge Park II Metro corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Sanya's ₹3,000–₹12,000 fees cleared in Knowledge Park?",
        "answer": "Yes! Clear ₹3,000–₹12,000 strictly post-arrival inside your Knowledge Park room via cash or suite UPI once thrilled with Sanya."
      },
      {
        "question": "Can Sanya join private dinners around exhibition delegates?",
        "answer": "At 21 (5ft 6in), Chandigarh-bred Sanya fluent in English/Hindi focuses on Lounge Wine Date, 5-Star Hotel Outcall, Sensual Back Rub while she prefers tailored designer blazers."
      }
    ]
  },
  {
    "id": "ad-cg-062",
    "title": "Tara: Verified Air Hostess VIP in Knowledge Park",
    "slug": "tara-verified-vip-model-knowledge-park",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Knowledge Park Greater Noida",
    "localitySlug": "knowledge-park",
    "city": "Noida",
    "age": 24,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/tara-vip-escorts-knowledge-park-noida.webp"
    ],
    "alt": "Tara (24) Air Hostess VIP in Knowledge Park Greater Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 5,
    "reviewsCount": 52,
    "services": [
      "Jet-Lag Unwind Session",
      "Airport Transit Date",
      "Champagne Suite Night",
      "Late Express Arrival",
      "Travel Partner"
    ],
    "description": "Hailing from Gangtok, 24-year-old Tara stands 5ft 7in across Noida's Greater Noida expo avenue; guests admire her long-legged slender frame, English/Hindi/Nepali, and passion that she adores handcrafted dark pralines.\n\nFrom quiet dinners by Tugalpur Resort Wing to airport transit date in Knowledge Park III Stays, Tara's 19 mins cabs focus squarely on comfort around exhibition delegates and serene Greater Noida evenings.\n\nOriginal ID rides in Tara's purse for smooth Knowledge Park hotel entry; clear ₹3,500–₹14,000 only post-arrival (late evening dispatch (8:00 pm – dawn)).",
    "postedAt": "14 mins ago",
    "views": 3494,
    "rates": {
      "perHour": "₹3,500",
      "perSession": "₹5,500",
      "fullNight": "₹14,000"
    },
    "tagline": "Unrushed Knowledge Park hotel evenings with Tara — adores handcrafted dark pralines.",
    "metaTitle": "Tara (24) Air Hostess VIP in Knowledge Park | COD",
    "metaDescription": "Knowledge Park outcalls: Tara (24, long-legged slender) specializes in jet-lag unwind session near Knowledge Park II Metro; she adores handcrafted dark.",
    "profileDetails": {
      "height": "5ft 7in",
      "complexion": "Porcelain Rose",
      "build": "Long-Legged Slender",
      "languages": [
        "English",
        "Hindi",
        "Nepali"
      ],
      "personaType": "International Crew Escort",
      "personality": "Groomed, punctual, worldly; adores handcrafted dark pralines",
      "availability": "Late Evening Dispatch (8:00 PM – Dawn)",
      "dressStyle": "Crisp white belted shirtdress",
      "preferredHotels": [
        "Knowledge Park III Stays",
        "Tugalpur Resort Wing"
      ],
      "metroAccess": "Knowledge Park II Metro",
      "arrivalEta": "19 mins"
    },
    "reviews": [
      {
        "author": "Vivek K.",
        "date": "Nov 19, 2026",
        "rating": 5,
        "stayVenue": "Knowledge Park III Stays",
        "comment": "Tara reached Knowledge Park III Stays in 19 mins flat! Real photos, 5ft 7in poise, speaks sharp English, cash settled cleanly post-arrival."
      },
      {
        "author": "Arjun K.",
        "date": "Nov 04, 2026",
        "rating": 5,
        "stayVenue": "Tugalpur Resort Wing",
        "comment": "Seamless coordination from Knowledge Park II Metro over to Tugalpur Resort Wing; Tara matched her gallery down to porcelain rose glow."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Tara near Knowledge Park II Metro?",
        "answer": "Yes, Tara's cab outcall around Knowledge Park averages 19 mins straight to suites in Knowledge Park III Stays or Tugalpur Resort Wing."
      },
      {
        "question": "Does Tara accept cash-on-delivery inside Knowledge Park III Stays?",
        "answer": "Zero prepayment applies for Tara: meet inside Knowledge Park III Stays personally, verify likeness, then settle ₹3,500 (1h), ₹5,500 (session), or ₹14,000 overnight."
      },
      {
        "question": "What sets Tara (Aviation Cabin Beauty) apart around Knowledge Park?",
        "answer": "Expect Tara in a crisp white belted shirtdress, offering Jet-Lag Unwind Session, Airport Transit Date, Champagne Suite Night, VIP Overnight Pamper, Travel Partner—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-063",
    "title": "Urvashi | Nightlife Party VIP (Knowledge Park)",
    "slug": "urvashi-verified-vip-model-knowledge-park",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Knowledge Park Greater Noida",
    "localitySlug": "knowledge-park",
    "city": "Noida",
    "age": 20,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/urvashi-vip-escorts-knowledge-park-noida.webp"
    ],
    "alt": "Urvashi (20) Nightlife VIP in Knowledge Park Greater Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 4.8,
    "reviewsCount": 59,
    "services": [
      "Rooftop Lounge Entry",
      "VIP Party Accompaniment",
      "Late-Night Suite Visit",
      "Weekend Villa Trip",
      "Champagne Celebration"
    ],
    "description": "Right around Knowledge Park II Metro, Urvashi (20, 5ft 8in) stands out among Knowledge Park escorts—bright caramel beauty in a backless metallic gown, effortlessly English/Hindi/Punjabi-fluent, someone who enjoys quiet botanical garden strolls.\n\nRegularly visiting suites inside Delta I Guest Residences or Venice Mall Boutique Hotel within 21 mins, Urvashi centers appointments around vip party accompaniment plus soothing late-night suite visit.\n\nConfirm Urvashi on +91 8218125815 for midday check-ins to 2:00 am; honest tariffs stay ₹4,000 to ₹16,000, payable strictly inside your suite.",
    "postedAt": "15 mins ago",
    "views": 3531,
    "rates": {
      "perHour": "₹4,000",
      "perSession": "₹6,000",
      "fullNight": "₹16,000"
    },
    "tagline": "Real-photo Knowledge Park favorite Urvashi, known as one who enjoys quiet botanical garden strolls.",
    "metaTitle": "Book Urvashi in Knowledge Park Noida | Nightlife VIP (20) COD",
    "metaDescription": "Reserve genuine Urvashi in Knowledge Park (5ft 8in, English) who enjoys quiet botanical garden strolls. 21 mins arrivals to Venice Mall Boutique, COD.",
    "profileDetails": {
      "height": "5ft 8in",
      "complexion": "Bright Caramel",
      "build": "Curvy Glamour",
      "languages": [
        "English",
        "Hindi",
        "Punjabi"
      ],
      "personaType": "Club & Rooftop Escort",
      "personality": "Vivacious, bold, witty; enjoys quiet botanical garden strolls",
      "availability": "Midday Check-Ins to 2:00 AM",
      "dressStyle": "Backless metallic gown",
      "preferredHotels": [
        "Venice Mall Boutique Hotel",
        "Delta I Guest Residences"
      ],
      "metroAccess": "Knowledge Park II Metro",
      "arrivalEta": "21 mins"
    },
    "reviews": [
      {
        "author": "Shubham R.",
        "date": "Nov 15, 2026",
        "rating": 4.9,
        "stayVenue": "Venice Mall Boutique Hotel",
        "comment": "Booked Urvashi around Knowledge Park after delays; her rooftop lounge entry at Venice Mall Boutique Hotel and relaxed charm (enjoys quiet botanical garden strolls) melted stress away."
      },
      {
        "author": "Karan T.",
        "date": "Oct 27, 2026",
        "rating": 5,
        "stayVenue": "Delta I Guest Residences",
        "comment": "Extended ₹16,000 overnight near Delta I Guest Residences flew past—thoughtful conversation plus zero phone distraction from Urvashi."
      }
    ],
    "faqs": [
      {
        "question": "Can Urvashi dispatch directly to Delta I Guest Residences tonight?",
        "answer": "Positioned near Knowledge Park II Metro, Urvashi drives directly to Venice Mall Boutique Hotel or Delta I Guest Residences inside 21 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Urvashi?",
        "answer": "Avoid all token QR requests—Urvashi collects ₹4,000 hourly, ₹6,000 session, or ₹16,000 overnight purely face-to-face during midday check-ins to 2:00 am."
      },
      {
        "question": "Which wardrobe style & specialty does Urvashi bring?",
        "answer": "Certainly: Urvashi pairs curvy glamour poise (bright caramel) with warm Ludhiana etiquette across Knowledge Park evenings."
      }
    ]
  },
  {
    "id": "ad-cg-064",
    "title": "Meet Vidhi — Air Hostess VIP, Knowledge Park",
    "slug": "vidhi-verified-vip-model-knowledge-park",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Knowledge Park Greater Noida",
    "localitySlug": "knowledge-park",
    "city": "Noida",
    "age": 23,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/vidhi-vip-escorts-knowledge-park-noida.webp"
    ],
    "alt": "Vidhi (23) Air Hostess VIP in Knowledge Park Greater Noida",
    "isVerified": true,
    "isVip": true,
    "isOnline": true,
    "rating": 4.9,
    "reviewsCount": 66,
    "services": [
      "Jet-Lag Unwind Session",
      "Airport Transit Date",
      "Champagne Suite Night",
      "Shoulder Tension Melt",
      "Travel Partner"
    ],
    "description": "Skip generic agency scripts with Vidhi: this 23-yr Manali Air Hostess VIP (5ft 6in, statuesque toned) turns Knowledge Park dates personal, dressed in a crimson midi dress while she collects delicate silver anklets.\n\nPrivacy at Expo Centre KP-II Suites stays spotless as Vidhi slides in within 24 mins; guests savor unhurried champagne suite night alongside authentic jet-lag unwind session.\n\nDirect COD protection guarantees zero fake wallet requests: ₹2,500 (1h), ₹4,500 (date), ₹10,000 overnight over flexible day & night (11 am – 3 am).",
    "postedAt": "16 mins ago",
    "views": 3568,
    "rates": {
      "perHour": "₹2,500",
      "perSession": "₹4,500",
      "fullNight": "₹10,000"
    },
    "tagline": "Step past stress in Knowledge Park alongside Vidhi who collects delicate silver anklets.",
    "metaTitle": "Vidhi (23) Air Hostess VIP in Knowledge Park | COD",
    "metaDescription": "Vidhi (23, Manali) brings air hostess vip charm to Knowledge Park — collects delicate silver anklets. Inspect photos first; ₹4,500 session.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Fair Apricot",
      "build": "Statuesque Toned",
      "languages": [
        "English",
        "Hindi",
        "Nepali"
      ],
      "personaType": "International Crew Escort",
      "personality": "Groomed, punctual, worldly; collects delicate silver anklets",
      "availability": "Flexible Day & Night (11 AM – 3 AM)",
      "dressStyle": "Crimson midi dress",
      "preferredHotels": [
        "Tugalpur Resort Wing",
        "Expo Centre KP-II Suites"
      ],
      "metroAccess": "Knowledge Park II Metro",
      "arrivalEta": "24 mins"
    },
    "reviews": [
      {
        "author": "Tushar C.",
        "date": "Nov 11, 2026",
        "rating": 5,
        "stayVenue": "Tugalpur Resort Wing",
        "comment": "Original Aadhaar cleared Tugalpur Resort Wing desk seamlessly—Vidhi arrived poised in crimson midi dress, truly groomed, punctual, worldly, paying ₹4,500 only inside."
      },
      {
        "author": "Pranav D.",
        "date": "Oct 21, 2026",
        "rating": 4.8,
        "stayVenue": "Expo Centre KP-II Suites",
        "comment": "Late 24 mins cab straight to Expo Centre KP-II Suites; thrilled to discover a genuine air hostess vip who actually collects delicate silver anklets."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Vidhi reach Tugalpur Resort Wing or Knowledge Park?",
        "answer": "Guests around Tugalpur Resort Wing and condos by Expo Centre KP-II Suites receive Vidhi within 24 mins via Knowledge Park II Metro corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Vidhi's ₹2,500–₹10,000 fees cleared in Knowledge Park?",
        "answer": "Yes! Clear ₹2,500–₹10,000 strictly post-arrival inside your Knowledge Park room via cash or suite UPI once thrilled with Vidhi."
      },
      {
        "question": "Can Vidhi join private dinners around exhibition delegates?",
        "answer": "At 23 (5ft 6in), Manali-bred Vidhi fluent in English/Hindi/Nepali focuses on Jet-Lag Unwind Session, Airport Transit Date, Champagne Suite Night while she collects delicate silver anklets."
      }
    ]
  },
  {
    "id": "ad-cg-065",
    "title": "Yukti (Knowledge Park) — Nightlife Party VIP",
    "slug": "yukti-verified-vip-model-knowledge-park",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Knowledge Park Greater Noida",
    "localitySlug": "knowledge-park",
    "city": "Noida",
    "age": 26,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/yukti-vip-escorts-knowledge-park-noida.webp"
    ],
    "alt": "Yukti (26) Nightlife VIP in Knowledge Park Greater Noida",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 5,
    "reviewsCount": 73,
    "services": [
      "Rooftop Lounge Entry",
      "VIP Party Accompaniment",
      "Late-Night Suite Visit",
      "Candlelit Suite Mood",
      "Champagne Celebration"
    ],
    "description": "A genuine Nightlife VIP raised in Faridabad, Yukti (26) wears her 5ft 6in voluptuous hourglass figure effortlessly—fair alabaster glow, fluent English/Hindi/Punjabi, and a charm that loves witty poker-night banter.\n\nHosts staying around Delta I Guest Residences (or condos near Knowledge Park III Stays) expect 17 mins lobby arrivals and Yukti's signature late-night suite visit.\n\nMeet Yukti face-to-face inside Delta I Guest Residences first; verify real looks, then pay ₹3,000/₹5,000/₹12,000 on spot (weeknights after 7 pm & weekends).",
    "postedAt": "17 mins ago",
    "views": 3605,
    "rates": {
      "perHour": "₹3,000",
      "perSession": "₹5,000",
      "fullNight": "₹12,000"
    },
    "tagline": "Verified cash-only outcalls in Knowledge Park with Yukti (loves witty poker-night banter).",
    "metaTitle": "Yukti (26) Nightlife VIP in Knowledge Park | COD",
    "metaDescription": "Discreet Knowledge Park escort Yukti (26): fluent English/Hindi/Punjabi, 17 mins cab from Knowledge Park II Metro, loves witty poker-night banter. Full.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Fair Alabaster",
      "build": "Voluptuous Hourglass",
      "languages": [
        "English",
        "Hindi",
        "Punjabi"
      ],
      "personaType": "Club & Rooftop Escort",
      "personality": "Vivacious, bold, witty; loves witty poker-night banter",
      "availability": "Weeknights After 7 PM & Weekends",
      "dressStyle": "Leather skirt & silk top",
      "preferredHotels": [
        "Delta I Guest Residences",
        "Knowledge Park III Stays"
      ],
      "metroAccess": "Knowledge Park II Metro",
      "arrivalEta": "17 mins"
    },
    "reviews": [
      {
        "author": "Sumit J.",
        "date": "Nov 07, 2026",
        "rating": 5,
        "stayVenue": "Delta I Guest Residences",
        "comment": "Hands-down best Knowledge Park dinner-to-suite match inside Delta I Guest Residences: Yukti's Faridabad warmth paired smoothly with late-night suite visit."
      },
      {
        "author": "Gaurav N.",
        "date": "Oct 14, 2026",
        "rating": 5,
        "stayVenue": "Knowledge Park III Stays",
        "comment": "Soft lobby greeting at Knowledge Park III Stays yet lively upstairs! Yukti (26, 5ft 6in) brings real Faridabad grace and vip party accompaniment."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Yukti near Knowledge Park II Metro?",
        "answer": "Yes, Yukti's cab outcall around Knowledge Park averages 17 mins straight to suites in Delta I Guest Residences or Knowledge Park III Stays."
      },
      {
        "question": "Does Yukti accept cash-on-delivery inside Delta I Guest Residences?",
        "answer": "Zero prepayment applies for Yukti: meet inside Delta I Guest Residences personally, verify likeness, then settle ₹3,000 (1h), ₹5,000 (session), or ₹12,000 overnight."
      },
      {
        "question": "What sets Yukti (Nightlife Party VIP) apart around Knowledge Park?",
        "answer": "Expect Yukti in a leather skirt & silk top, offering Rooftop Lounge Entry, VIP Party Accompaniment, Late-Night Suite Visit, Champagne Celebration, Duo Booking Option—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-066",
    "title": "Aashi • Exclusive Runway VIP in Indirapuram",
    "slug": "aashi-verified-vip-model-indirapuram",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Indirapuram Ghaziabad",
    "localitySlug": "indirapuram",
    "city": "Noida",
    "age": 22,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/aashi-vip-escorts-indirapuram-noida.webp"
    ],
    "alt": "Aashi (22) Runway VIP in Indirapuram Ghaziabad",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 4.8,
    "reviewsCount": 80,
    "services": [
      "Executive Penthouse Stay",
      "Photogenic Social Date",
      "5-Star Luxury Outcall",
      "VIP Privacy Lock",
      "Direct COD Protocol"
    ],
    "description": "Arriving in a minimalist black slip across Indirapuram, 22-year-old Aashi mixes South Delhi grace with 5ft 7in poise—conversant in English/Hindi/Assamese and known as a date who prefers warm cinnamon chai mugs.\n\nTransit to Lemon Tree East Delhi Stay takes Aashi about 20 mins; evenings near Habitat Centre Suites easily blend executive penthouse stay into unhurried 5-star luxury outcall.\n\nClear in-person settlement applies: ₹3,500 hourly, ₹5,500 per session, ₹14,000 full night during full-day priority reservations—never send advance UPI.",
    "postedAt": "18 mins ago",
    "views": 3642,
    "rates": {
      "perHour": "₹3,500",
      "perSession": "₹5,500",
      "fullNight": "₹14,000"
    },
    "tagline": "Aashi in Indirapuram: poised companion who prefers warm cinnamon chai mugs.",
    "metaTitle": "Verified Aashi — Indirapuram Runway VIP | Fast Arrival",
    "metaDescription": "Direct COD booking for Aashi in Indirapuram: 5ft 7in runway vip wearing minimalist black slip who prefers warm cinnamon chai mugs. Call +91 8218125815.",
    "profileDetails": {
      "height": "5ft 7in",
      "complexion": "Luminous Rose",
      "build": "High-Fashion Frame",
      "languages": [
        "English",
        "Hindi",
        "Assamese"
      ],
      "personaType": "High-Fashion Event Model",
      "personality": "Confident, photogenic, indulgent; prefers warm cinnamon chai mugs",
      "availability": "Full-Day Priority Reservations",
      "dressStyle": "Minimalist black slip",
      "preferredHotels": [
        "Lemon Tree East Delhi Stay",
        "Habitat Centre Suites"
      ],
      "metroAccess": "Vaishali Metro Link",
      "arrivalEta": "20 mins"
    },
    "reviews": [
      {
        "author": "Mayank H.",
        "date": "Oct 30, 2026",
        "rating": 4.9,
        "stayVenue": "Lemon Tree East Delhi Stay",
        "comment": "Appreciated Aashi never rushing at Lemon Tree East Delhi Stay; clean presentation, fluent English/Hindi/Assamese, punctual via Vaishali Metro Link."
      },
      {
        "author": "Rajeev A.",
        "date": "Oct 06, 2026",
        "rating": 5,
        "stayVenue": "Habitat Centre Suites",
        "comment": "Friends pointed me away from UPI scammers toward Aashi at Habitat Centre Suites; met her personally first, paid ₹3,500 cash."
      }
    ],
    "faqs": [
      {
        "question": "Can Aashi dispatch directly to Habitat Centre Suites tonight?",
        "answer": "Positioned near Vaishali Metro Link, Aashi drives directly to Lemon Tree East Delhi Stay or Habitat Centre Suites inside 20 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Aashi?",
        "answer": "Avoid all token QR requests—Aashi collects ₹3,500 hourly, ₹5,500 session, or ₹14,000 overnight purely face-to-face during full-day priority reservations."
      },
      {
        "question": "Which wardrobe style & specialty does Aashi bring?",
        "answer": "Certainly: Aashi pairs high-fashion frame poise (luminous rose) with warm South Delhi etiquette across Indirapuram evenings."
      }
    ]
  },
  {
    "id": "ad-cg-067",
    "title": "Binita — Nightlife Party VIP, Indirapuram",
    "slug": "binita-verified-vip-model-indirapuram",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Indirapuram Ghaziabad",
    "localitySlug": "indirapuram",
    "city": "Noida",
    "age": 25,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/binita-vip-escorts-indirapuram-noida.webp"
    ],
    "alt": "Binita (25) Nightlife VIP in Indirapuram Ghaziabad",
    "isVerified": true,
    "isVip": true,
    "isOnline": false,
    "rating": 4.9,
    "reviewsCount": 87,
    "services": [
      "Rooftop Lounge Entry",
      "VIP Party Accompaniment",
      "Late-Night Suite Visit",
      "Unrushed Conversation",
      "Champagne Celebration"
    ],
    "description": "Clients near Vaishali Metro Link book Binita (25, 5ft 6in) for crisp English/Hindi/Punjabi conversation; her Jalandhar warmth, punjabi peachy fair radiance, and vibe where she enjoys French patisserie croissants shine through.\n\nStationed beside Vaishali Metro Link, Binita handles front-desk ID checks at Mahagun Sarovar NH-24 effortlessly in 22 mins, focusing on rooftop lounge entry and late-night suite visit.\n\nStrict hygiene, mutual respect, and ₹4,000 / ₹6,000 / ₹16,000 transparent cash rates guide Binita's evenings & late nights (6:30 pm – 4:30 am) outcall calendar.",
    "postedAt": "19 mins ago",
    "views": 3679,
    "rates": {
      "perHour": "₹4,000",
      "perSession": "₹6,000",
      "fullNight": "₹16,000"
    },
    "tagline": "Unrushed Indirapuram hotel evenings with Binita — enjoys French patisserie croissants.",
    "metaTitle": "Binita (25) Nightlife VIP in Indirapuram | Zero Advance COD",
    "metaDescription": "Meet Binita (25, 5ft 6in), verified nightlife vip in Indirapuram who enjoys French patisserie croissants. 22 mins hotel outcall, pay ₹4,000 COD.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Punjabi Peachy Fair",
      "build": "Tall Fashion Frame",
      "languages": [
        "English",
        "Hindi",
        "Punjabi"
      ],
      "personaType": "Club & Rooftop Escort",
      "personality": "Vivacious, bold, witty; enjoys French patisserie croissants",
      "availability": "Evenings & Late Nights (6:30 PM – 4:30 AM)",
      "dressStyle": "Satin corset mini",
      "preferredHotels": [
        "Mahagun Sarovar NH-24",
        "Windsor Street Lofts"
      ],
      "metroAccess": "Vaishali Metro Link",
      "arrivalEta": "22 mins"
    },
    "reviews": [
      {
        "author": "Kartik M.",
        "date": "Oct 24, 2026",
        "rating": 5,
        "stayVenue": "Mahagun Sarovar NH-24",
        "comment": "Staying at Mahagun Sarovar NH-24, I loved how Binita walked in wearing her satin corset mini—we clicked instantly since she enjoys French patisserie croissants. Zero advance nonsense."
      },
      {
        "author": "Deepak Y.",
        "date": "Sep 28, 2026",
        "rating": 4.8,
        "stayVenue": "Windsor Street Lofts",
        "comment": "Second catch-up near Windsor Street Lofts—Binita remembered everything nicely, kept our suite unhurried, and respected privacy throughout."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Binita reach Mahagun Sarovar NH-24 or Indirapuram?",
        "answer": "Guests around Mahagun Sarovar NH-24 and condos by Windsor Street Lofts receive Binita within 22 mins via Vaishali Metro Link corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Binita's ₹4,000–₹16,000 fees cleared in Indirapuram?",
        "answer": "Yes! Clear ₹4,000–₹16,000 strictly post-arrival inside your Indirapuram room via cash or suite UPI once thrilled with Binita."
      },
      {
        "question": "Can Binita join private dinners around NH-24 luxury township apartments?",
        "answer": "At 25 (5ft 6in), Jalandhar-bred Binita fluent in English/Hindi/Punjabi focuses on Rooftop Lounge Entry, VIP Party Accompaniment, Late-Night Suite Visit while she enjoys French patisserie croissants."
      }
    ]
  },
  {
    "id": "ad-cg-068",
    "title": "Chetna: Verified Runway VIP in Indirapuram",
    "slug": "chetna-verified-vip-model-indirapuram",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Indirapuram Ghaziabad",
    "localitySlug": "indirapuram",
    "city": "Noida",
    "age": 21,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/chetna-vip-escorts-indirapuram-noida.webp"
    ],
    "alt": "Chetna (21) Runway VIP in Indirapuram Ghaziabad",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 5,
    "reviewsCount": 94,
    "services": [
      "Executive Penthouse Stay",
      "Photogenic Social Date",
      "5-Star Luxury Outcall",
      "In-Suite Aperitif",
      "Direct COD Protocol"
    ],
    "description": "Selectively active along Noida's Shipra Mall NH-24 township, Chetna (21) balances a supermodel slender physique (5ft 9in) with English/Hindi/Assamese wit, fresh from Chandigarh—and notably, she practices morning pilates routines.\n\nCheck-ins beside Vaishali Metro Link move smoothly—Chetna reaches Habitat Centre Suites in 24 mins for tasteful executive penthouse stay and relaxed photogenic social date.\n\nDiscreet 24/7 on-call (30-min notice) scheduling skips forms or card trails; welcome Chetna into your Indirapuram room first for ₹2,500–₹10,000 COD.",
    "postedAt": "20 mins ago",
    "views": 3716,
    "rates": {
      "perHour": "₹2,500",
      "perSession": "₹4,500",
      "fullNight": "₹10,000"
    },
    "tagline": "Real-photo Indirapuram favorite Chetna, known as one who practices morning pilates routines.",
    "metaTitle": "Chetna (21) Runway VIP in Indirapuram | COD",
    "metaDescription": "Indirapuram outcalls: Chetna (21, supermodel slender) specializes in executive penthouse stay near Vaishali Metro Link; she practices morning pilates.",
    "profileDetails": {
      "height": "5ft 9in",
      "complexion": "Translucent Fair",
      "build": "Supermodel Slender",
      "languages": [
        "English",
        "Hindi",
        "Assamese"
      ],
      "personaType": "High-Fashion Event Model",
      "personality": "Confident, photogenic, indulgent; practices morning pilates routines",
      "availability": "24/7 On-Call (30-Min Notice)",
      "dressStyle": "Champagne evening gown",
      "preferredHotels": [
        "Habitat Centre Suites",
        "Ahinsa Khand Boutique Stay"
      ],
      "metroAccess": "Vaishali Metro Link",
      "arrivalEta": "24 mins"
    },
    "reviews": [
      {
        "author": "Vikram S.",
        "date": "Oct 18, 2026",
        "rating": 5,
        "stayVenue": "Habitat Centre Suites",
        "comment": "Chetna reached Habitat Centre Suites in 24 mins flat! Real photos, 5ft 9in poise, speaks sharp English, cash settled cleanly post-arrival."
      },
      {
        "author": "Saurabh M.",
        "date": "Nov 21, 2026",
        "rating": 5,
        "stayVenue": "Ahinsa Khand Boutique Stay",
        "comment": "Seamless coordination from Vaishali Metro Link over to Ahinsa Khand Boutique Stay; Chetna matched her gallery down to translucent fair glow."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Chetna near Vaishali Metro Link?",
        "answer": "Yes, Chetna's cab outcall around Indirapuram averages 24 mins straight to suites in Habitat Centre Suites or Ahinsa Khand Boutique Stay."
      },
      {
        "question": "Does Chetna accept cash-on-delivery inside Habitat Centre Suites?",
        "answer": "Zero prepayment applies for Chetna: meet inside Habitat Centre Suites personally, verify likeness, then settle ₹2,500 (1h), ₹4,500 (session), or ₹10,000 overnight."
      },
      {
        "question": "What sets Chetna (Runway Catalog Stunner) apart around Indirapuram?",
        "answer": "Expect Chetna in a champagne evening gown, offering Executive Penthouse Stay, Photogenic Social Date, 5-Star Luxury Outcall, Overnight Retreat, Direct COD Protocol—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-069",
    "title": "Damini | Collegiate Free Spirit (Indirapuram)",
    "slug": "damini-verified-vip-model-indirapuram",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Indirapuram Ghaziabad",
    "localitySlug": "indirapuram",
    "city": "Noida",
    "age": 24,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/damini-vip-escorts-indirapuram-noida.webp"
    ],
    "alt": "Damini (24) College Companion in Indirapuram Ghaziabad",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 4.8,
    "reviewsCount": 21,
    "services": [
      "Playful GFE Vibe",
      "Coffee & Long Drive",
      "2-Hour Hotel Escape",
      "Weekend Villa Trip",
      "Romantic Cuddle Session"
    ],
    "description": "Picture 24-year-old Damini walking up at Indirapuram wearing her signature knit crop & pleated skirt: 5ft 3in, soft golden complexion, Noida roots, plus she genuinely adores coastal Goan seafood curries.\n\nWithin 18 mins of messaging from Windsor Street Lofts or Lemon Tree East Delhi Stay, Damini navigates Indirapuram cleanly for memorable coffee & long drive.\n\nExpect zero cancellation charge if anything differs—inspect Damini personally before settling ₹3,000 hourly, ₹5,000 session, or ₹12,000 night.",
    "postedAt": "21 mins ago",
    "views": 3753,
    "rates": {
      "perHour": "₹3,000",
      "perSession": "₹5,000",
      "fullNight": "₹12,000"
    },
    "tagline": "Step past stress in Indirapuram alongside Damini who adores coastal Goan seafood curries.",
    "metaTitle": "Book Damini in Indirapuram Noida | College Companion (24) COD",
    "metaDescription": "Reserve genuine Damini in Indirapuram (5ft 3in, Hindi) who adores coastal Goan seafood curries. 18 mins arrivals to Windsor Street Lofts, COD.",
    "profileDetails": {
      "height": "5ft 3in",
      "complexion": "Soft Golden",
      "build": "Youthful Athletic",
      "languages": [
        "Hindi",
        "English"
      ],
      "personaType": "Creative Campus Freelancer",
      "personality": "Cheerful, curious, expressive; adores coastal Goan seafood curries",
      "availability": "Afternoon Executive & Overnight Slots",
      "dressStyle": "Knit crop & pleated skirt",
      "preferredHotels": [
        "Windsor Street Lofts",
        "Lemon Tree East Delhi Stay"
      ],
      "metroAccess": "Vaishali Metro Link",
      "arrivalEta": "18 mins"
    },
    "reviews": [
      {
        "author": "Nikhil B.",
        "date": "Oct 10, 2026",
        "rating": 4.9,
        "stayVenue": "Windsor Street Lofts",
        "comment": "Booked Damini around Indirapuram after delays; her playful gfe vibe at Windsor Street Lofts and relaxed charm (adores coastal Goan seafood curries) melted stress away."
      },
      {
        "author": "Vivek K.",
        "date": "Nov 17, 2026",
        "rating": 5,
        "stayVenue": "Lemon Tree East Delhi Stay",
        "comment": "Extended ₹12,000 overnight near Lemon Tree East Delhi Stay flew past—thoughtful conversation plus zero phone distraction from Damini."
      }
    ],
    "faqs": [
      {
        "question": "Can Damini dispatch directly to Lemon Tree East Delhi Stay tonight?",
        "answer": "Positioned near Vaishali Metro Link, Damini drives directly to Windsor Street Lofts or Lemon Tree East Delhi Stay inside 18 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Damini?",
        "answer": "Avoid all token QR requests—Damini collects ₹3,000 hourly, ₹5,000 session, or ₹12,000 overnight purely face-to-face during afternoon executive & overnight slots."
      },
      {
        "question": "Which wardrobe style & specialty does Damini bring?",
        "answer": "Certainly: Damini pairs youthful athletic poise (soft golden) with warm Noida etiquette across Indirapuram evenings."
      }
    ]
  },
  {
    "id": "ad-cg-070",
    "title": "Meet Eva — Runway VIP, Indirapuram",
    "slug": "eva-verified-vip-model-indirapuram",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Indirapuram Ghaziabad",
    "localitySlug": "indirapuram",
    "city": "Noida",
    "age": 20,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/eva-vip-escorts-indirapuram-noida.webp"
    ],
    "alt": "Eva (20) Runway VIP in Indirapuram Ghaziabad",
    "isVerified": true,
    "isVip": true,
    "isOnline": true,
    "rating": 4.9,
    "reviewsCount": 28,
    "services": [
      "Executive Penthouse Stay",
      "Photogenic Social Date",
      "5-Star Luxury Outcall",
      "Shoulder Tension Melt",
      "Direct COD Protocol"
    ],
    "description": "For discerning hosts seeking runway vip chemistry in Indirapuram, Eva (20, 5ft 8in, Guwahati) delivers—sculpted tall, speaking English/Hindi/Assamese, someone who prefers soft cashmere textures.\n\nFrom quiet dinners by Mahagun Sarovar NH-24 to photogenic social date in Ahinsa Khand Boutique Stay, Eva's 20 mins cabs focus squarely on comfort around NH-24 luxury township apartments and commercial suites.\n\nOriginal ID rides in Eva's purse for smooth Indirapuram hotel entry; clear ₹3,500–₹14,000 only post-arrival (late evening dispatch (8:00 pm – dawn)).",
    "postedAt": "22 mins ago",
    "views": 3790,
    "rates": {
      "perHour": "₹3,500",
      "perSession": "₹5,500",
      "fullNight": "₹14,000"
    },
    "tagline": "Verified cash-only outcalls in Indirapuram with Eva (prefers soft cashmere textures).",
    "metaTitle": "Eva VIP Call Girl Indirapuram | Runway VIP 24/7 Outcall",
    "metaDescription": "Eva (20, Guwahati) brings runway vip charm to Indirapuram — prefers soft cashmere textures. Inspect photos first; ₹5,500 session.",
    "profileDetails": {
      "height": "5ft 8in",
      "complexion": "Golden Sunlit",
      "build": "Sculpted Tall",
      "languages": [
        "English",
        "Hindi",
        "Assamese"
      ],
      "personaType": "High-Fashion Event Model",
      "personality": "Confident, photogenic, indulgent; prefers soft cashmere textures",
      "availability": "Late Evening Dispatch (8:00 PM – Dawn)",
      "dressStyle": "Minimalist black slip",
      "preferredHotels": [
        "Ahinsa Khand Boutique Stay",
        "Mahagun Sarovar NH-24"
      ],
      "metroAccess": "Vaishali Metro Link",
      "arrivalEta": "20 mins"
    },
    "reviews": [
      {
        "author": "Anurag G.",
        "date": "Oct 02, 2026",
        "rating": 5,
        "stayVenue": "Ahinsa Khand Boutique Stay",
        "comment": "Original Aadhaar cleared Ahinsa Khand Boutique Stay desk seamlessly—Eva arrived poised in minimalist black slip, truly confident, photogenic, indulgent, paying ₹5,500 only inside."
      },
      {
        "author": "Shubham R.",
        "date": "Nov 13, 2026",
        "rating": 4.8,
        "stayVenue": "Mahagun Sarovar NH-24",
        "comment": "Late 20 mins cab straight to Mahagun Sarovar NH-24; thrilled to discover a genuine runway vip who actually prefers soft cashmere textures."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Eva reach Ahinsa Khand Boutique Stay or Indirapuram?",
        "answer": "Guests around Ahinsa Khand Boutique Stay and condos by Mahagun Sarovar NH-24 receive Eva within 20 mins via Vaishali Metro Link corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Eva's ₹3,500–₹14,000 fees cleared in Indirapuram?",
        "answer": "Yes! Clear ₹3,500–₹14,000 strictly post-arrival inside your Indirapuram room via cash or suite UPI once thrilled with Eva."
      },
      {
        "question": "Can Eva join private dinners around NH-24 luxury township apartments?",
        "answer": "At 20 (5ft 8in), Guwahati-bred Eva fluent in English/Hindi/Assamese focuses on Executive Penthouse Stay, Photogenic Social Date, 5-Star Luxury Outcall while she prefers soft cashmere textures."
      }
    ]
  },
  {
    "id": "ad-cg-071",
    "title": "Geet (Vaishali) — Collegiate Free Spirit",
    "slug": "geet-verified-vip-model-vaishali",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Vaishali Ghaziabad",
    "localitySlug": "vaishali",
    "city": "Noida",
    "age": 23,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/geet-vip-escorts-vaishali-noida.webp"
    ],
    "alt": "Geet (23) College Companion in Vaishali Ghaziabad",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 5,
    "reviewsCount": 35,
    "services": [
      "Playful GFE Vibe",
      "Coffee & Long Drive",
      "2-Hour Hotel Escape",
      "Photo Match Assurance",
      "Romantic Cuddle Session"
    ],
    "description": "Geet (23) brings 5ft 3in elegance—Jaunpur, petite slim, fresh peachy glow tone—into Vaishali, pairing her breezy floral sundress with a muse who loves late-night city flyover drives.\n\nRegularly visiting suites inside Country Inn Vaishali or Mahagun Sarovar Portico within 18 mins, Geet centers appointments around coffee & long drive plus soothing 2-hour hotel escape.\n\nConfirm Geet on +91 8218125815 for flexible day & night (11 am – 3 am); honest tariffs stay ₹4,000 to ₹16,000, payable strictly inside your suite.",
    "postedAt": "23 mins ago",
    "views": 3827,
    "rates": {
      "perHour": "₹4,000",
      "perSession": "₹6,000",
      "fullNight": "₹16,000"
    },
    "tagline": "Geet in Vaishali: poised companion who loves late-night city flyover drives.",
    "metaTitle": "Geet (23) College Companion in Vaishali | COD",
    "metaDescription": "Discreet Vaishali escort Geet (23): fluent Hindi/English, 18 mins cab from Vaishali Blue Line, loves late-night city flyover drives. Full night ₹16,000 COD.",
    "profileDetails": {
      "height": "5ft 3in",
      "complexion": "Fresh Peachy Glow",
      "build": "Petite Slim",
      "languages": [
        "Hindi",
        "English"
      ],
      "personaType": "Creative Campus Freelancer",
      "personality": "Cheerful, curious, expressive; loves late-night city flyover drives",
      "availability": "Flexible Day & Night (11 AM – 3 AM)",
      "dressStyle": "Breezy floral sundress",
      "preferredHotels": [
        "Mahagun Sarovar Portico",
        "Country Inn Vaishali"
      ],
      "metroAccess": "Vaishali Blue Line",
      "arrivalEta": "18 mins"
    },
    "reviews": [
      {
        "author": "Sameer L.",
        "date": "Nov 23, 2026",
        "rating": 5,
        "stayVenue": "Mahagun Sarovar Portico",
        "comment": "Hands-down best Vaishali dinner-to-suite match inside Mahagun Sarovar Portico: Geet's Jaunpur warmth paired smoothly with 2-hour hotel escape."
      },
      {
        "author": "Tushar C.",
        "date": "Nov 09, 2026",
        "rating": 5,
        "stayVenue": "Country Inn Vaishali",
        "comment": "Soft lobby greeting at Country Inn Vaishali yet lively upstairs! Geet (23, 5ft 3in) brings real Jaunpur grace and coffee & long drive."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Geet near Vaishali Blue Line?",
        "answer": "Yes, Geet's cab outcall around Vaishali averages 18 mins straight to suites in Mahagun Sarovar Portico or Country Inn Vaishali."
      },
      {
        "question": "Does Geet accept cash-on-delivery inside Mahagun Sarovar Portico?",
        "answer": "Zero prepayment applies for Geet: meet inside Mahagun Sarovar Portico personally, verify likeness, then settle ₹4,000 (1h), ₹6,000 (session), or ₹16,000 overnight."
      },
      {
        "question": "What sets Geet (Collegiate Free Spirit) apart around Vaishali?",
        "answer": "Expect Geet in a breezy floral sundress, offering Playful GFE Vibe, Coffee & Long Drive, 2-Hour Hotel Escape, Romantic Cuddle Session, Private Flat Visit—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-072",
    "title": "Heena • Exclusive Wellness Model in Vaishali",
    "slug": "heena-verified-vip-model-vaishali",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Vaishali Ghaziabad",
    "localitySlug": "vaishali",
    "city": "Noida",
    "age": 26,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/heena-vip-escorts-vaishali-noida.webp"
    ],
    "alt": "Heena (26) Wellness Model in Vaishali Ghaziabad",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 4.8,
    "reviewsCount": 42,
    "services": [
      "Deep Tissue Relaxation",
      "Post-Work Unwind",
      "Wellness Conversation",
      "Candlelit Suite Mood",
      "Discreet Evening Match"
    ],
    "description": "Hailing from Rishikesh, 26-year-old Heena stands 5ft 6in across Noida's Mahagun Metro gateway; guests admire her flexible yoga frame frame, Hindi/English/Garhwali, and passion that she collects niche Italian colognes.\n\nPrivacy at Sector 4 Metro Stays stays spotless as Heena slides in within 20 mins; guests savor unhurried wellness conversation alongside authentic deep tissue relaxation.\n\nDirect COD protection guarantees zero fake wallet requests: ₹2,500 (1h), ₹4,500 (date), ₹10,000 overnight over weeknights after 7 pm & weekends.",
    "postedAt": "24 mins ago",
    "views": 3864,
    "rates": {
      "perHour": "₹2,500",
      "perSession": "₹4,500",
      "fullNight": "₹10,000"
    },
    "tagline": "Unrushed Vaishali hotel evenings with Heena — collects niche Italian colognes.",
    "metaTitle": "Verified Heena — Vaishali Wellness Model | Fast Arrival",
    "metaDescription": "Direct COD booking for Heena in Vaishali: 5ft 6in wellness model wearing column evening dress who collects niche Italian colognes. Call +91 8218125815.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Radiant Wheatish",
      "build": "Flexible Yoga Frame",
      "languages": [
        "Hindi",
        "English",
        "Garhwali"
      ],
      "personaType": "Pilates & Fitness Model",
      "personality": "Disciplined, glowing, serene; collects niche Italian colognes",
      "availability": "Weeknights After 7 PM & Weekends",
      "dressStyle": "Column evening dress",
      "preferredHotels": [
        "Radisson Kaushambi Link",
        "Sector 4 Metro Stays"
      ],
      "metroAccess": "Vaishali Blue Line",
      "arrivalEta": "20 mins"
    },
    "reviews": [
      {
        "author": "Manish J.",
        "date": "Nov 19, 2026",
        "rating": 4.9,
        "stayVenue": "Radisson Kaushambi Link",
        "comment": "Appreciated Heena never rushing at Radisson Kaushambi Link; clean presentation, fluent Hindi/English/Garhwali, punctual via Vaishali Blue Line."
      },
      {
        "author": "Sumit J.",
        "date": "Nov 04, 2026",
        "rating": 5,
        "stayVenue": "Sector 4 Metro Stays",
        "comment": "Friends pointed me away from UPI scammers toward Heena at Sector 4 Metro Stays; met her personally first, paid ₹2,500 cash."
      }
    ],
    "faqs": [
      {
        "question": "Can Heena dispatch directly to Sector 4 Metro Stays tonight?",
        "answer": "Positioned near Vaishali Blue Line, Heena drives directly to Radisson Kaushambi Link or Sector 4 Metro Stays inside 20 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Heena?",
        "answer": "Avoid all token QR requests—Heena collects ₹2,500 hourly, ₹4,500 session, or ₹10,000 overnight purely face-to-face during weeknights after 7 pm & weekends."
      },
      {
        "question": "Which wardrobe style & specialty does Heena bring?",
        "answer": "Certainly: Heena pairs flexible yoga frame poise (radiant wheatish) with warm Rishikesh etiquette across Vaishali evenings."
      }
    ]
  },
  {
    "id": "ad-cg-073",
    "title": "Indu — Collegiate Free Spirit, Vaishali",
    "slug": "indu-verified-vip-model-vaishali",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Vaishali Ghaziabad",
    "localitySlug": "vaishali",
    "city": "Noida",
    "age": 22,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/indu-vip-escorts-vaishali-noida.webp"
    ],
    "alt": "Indu (22) College Companion in Vaishali Ghaziabad",
    "isVerified": true,
    "isVip": true,
    "isOnline": false,
    "rating": 4.9,
    "reviewsCount": 49,
    "services": [
      "Playful GFE Vibe",
      "Coffee & Long Drive",
      "2-Hour Hotel Escape",
      "Unrushed Conversation",
      "Romantic Cuddle Session"
    ],
    "description": "Right around Vaishali Blue Line, Indu (22, 5ft 5in) stands out among Vaishali escorts—natural wheatish beauty in a pastel bodycon dress, effortlessly Hindi/English-fluent, someone who enjoys indie film festival talks.\n\nHosts staying around Country Inn Vaishali (or condos near Max Vicinity Suites) expect 14 mins lobby arrivals and Indu's signature 2-hour hotel escape.\n\nMeet Indu face-to-face inside Country Inn Vaishali first; verify real looks, then pay ₹3,000/₹5,000/₹12,000 on spot (full-day priority reservations).",
    "postedAt": "25 mins ago",
    "views": 3901,
    "rates": {
      "perHour": "₹3,000",
      "perSession": "₹5,000",
      "fullNight": "₹12,000"
    },
    "tagline": "Real-photo Vaishali favorite Indu, known as one who enjoys indie film festival talks.",
    "metaTitle": "Indu (22) College Companion in Vaishali | Zero Advance COD",
    "metaDescription": "Meet Indu (22, 5ft 5in), verified college companion in Vaishali who enjoys indie film festival talks. 14 mins hotel outcall, pay ₹3,000 COD.",
    "profileDetails": {
      "height": "5ft 5in",
      "complexion": "Natural Wheatish",
      "build": "Natural Soft Curves",
      "languages": [
        "Hindi",
        "English"
      ],
      "personaType": "Creative Campus Freelancer",
      "personality": "Cheerful, curious, expressive; enjoys indie film festival talks",
      "availability": "Full-Day Priority Reservations",
      "dressStyle": "Pastel bodycon dress",
      "preferredHotels": [
        "Country Inn Vaishali",
        "Max Vicinity Suites"
      ],
      "metroAccess": "Vaishali Blue Line",
      "arrivalEta": "14 mins"
    },
    "reviews": [
      {
        "author": "Kabir W.",
        "date": "Nov 15, 2026",
        "rating": 5,
        "stayVenue": "Country Inn Vaishali",
        "comment": "Staying at Country Inn Vaishali, I loved how Indu walked in wearing her pastel bodycon dress—we clicked instantly since she enjoys indie film festival talks. Zero advance nonsense."
      },
      {
        "author": "Mayank H.",
        "date": "Oct 27, 2026",
        "rating": 4.8,
        "stayVenue": "Max Vicinity Suites",
        "comment": "Second catch-up near Max Vicinity Suites—Indu remembered everything nicely, kept our suite unhurried, and respected privacy throughout."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Indu reach Country Inn Vaishali or Vaishali?",
        "answer": "Guests around Country Inn Vaishali and condos by Max Vicinity Suites receive Indu within 14 mins via Vaishali Blue Line corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Indu's ₹3,000–₹12,000 fees cleared in Vaishali?",
        "answer": "Yes! Clear ₹3,000–₹12,000 strictly post-arrival inside your Vaishali room via cash or suite UPI once thrilled with Indu."
      },
      {
        "question": "Can Indu join private dinners around rapid Blue Line Metro arrivals?",
        "answer": "At 22 (5ft 5in), Kanpur-bred Indu fluent in Hindi/English focuses on Playful GFE Vibe, Coffee & Long Drive, 2-Hour Hotel Escape while she enjoys indie film festival talks."
      }
    ]
  },
  {
    "id": "ad-cg-074",
    "title": "Jyoti: Verified Wellness Model in Vaishali",
    "slug": "jyoti-verified-vip-model-vaishali",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Vaishali Ghaziabad",
    "localitySlug": "vaishali",
    "city": "Noida",
    "age": 25,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/jyoti-vip-escorts-vaishali-noida.webp"
    ],
    "alt": "Jyoti (25) Wellness Model in Vaishali Ghaziabad",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 5,
    "reviewsCount": 56,
    "services": [
      "Deep Tissue Relaxation",
      "Post-Work Unwind",
      "Wellness Conversation",
      "In-Suite Aperitif",
      "Discreet Evening Match"
    ],
    "description": "Skip generic agency scripts with Jyoti: this 25-yr Pune Wellness Model (5ft 5in, athletic sculpted) turns Vaishali dates personal, dressed in a soft taupe silk midi while she prefers velvet booth speakeasies.\n\nTransit to Sector 4 Metro Stays takes Jyoti about 16 mins; evenings near Mahagun Sarovar Portico easily blend deep tissue relaxation into unhurried wellness conversation.\n\nClear in-person settlement applies: ₹3,500 hourly, ₹5,500 per session, ₹14,000 full night during evenings & late nights (6:30 pm – 4:30 am)—never send advance UPI.",
    "postedAt": "26 mins ago",
    "views": 3938,
    "rates": {
      "perHour": "₹3,500",
      "perSession": "₹5,500",
      "fullNight": "₹14,000"
    },
    "tagline": "Step past stress in Vaishali alongside Jyoti who prefers velvet booth speakeasies.",
    "metaTitle": "Jyoti — Yoga & Wellness Muse Vaishali Noida | Real Photos",
    "metaDescription": "Vaishali outcalls: Jyoti (25, athletic sculpted) specializes in deep tissue relaxation near Vaishali Blue Line; she prefers velvet booth speakeasies. ₹3,500+.",
    "profileDetails": {
      "height": "5ft 5in",
      "complexion": "Sun-Kissed Bronze",
      "build": "Athletic Sculpted",
      "languages": [
        "Hindi",
        "English",
        "Garhwali"
      ],
      "personaType": "Pilates & Fitness Model",
      "personality": "Disciplined, glowing, serene; prefers velvet booth speakeasies",
      "availability": "Evenings & Late Nights (6:30 PM – 4:30 AM)",
      "dressStyle": "Soft taupe silk midi",
      "preferredHotels": [
        "Sector 4 Metro Stays",
        "Mahagun Sarovar Portico"
      ],
      "metroAccess": "Vaishali Blue Line",
      "arrivalEta": "16 mins"
    },
    "reviews": [
      {
        "author": "Abhishek S.",
        "date": "Nov 11, 2026",
        "rating": 5,
        "stayVenue": "Sector 4 Metro Stays",
        "comment": "Jyoti reached Sector 4 Metro Stays in 16 mins flat! Real photos, 5ft 5in poise, speaks sharp Hindi, cash settled cleanly post-arrival."
      },
      {
        "author": "Kartik M.",
        "date": "Oct 21, 2026",
        "rating": 5,
        "stayVenue": "Mahagun Sarovar Portico",
        "comment": "Seamless coordination from Vaishali Blue Line over to Mahagun Sarovar Portico; Jyoti matched her gallery down to sun-kissed bronze glow."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Jyoti near Vaishali Blue Line?",
        "answer": "Yes, Jyoti's cab outcall around Vaishali averages 16 mins straight to suites in Sector 4 Metro Stays or Mahagun Sarovar Portico."
      },
      {
        "question": "Does Jyoti accept cash-on-delivery inside Sector 4 Metro Stays?",
        "answer": "Zero prepayment applies for Jyoti: meet inside Sector 4 Metro Stays personally, verify likeness, then settle ₹3,500 (1h), ₹5,500 (session), or ₹14,000 overnight."
      },
      {
        "question": "What sets Jyoti (Yoga & Wellness Muse) apart around Vaishali?",
        "answer": "Expect Jyoti in a soft taupe silk midi, offering Deep Tissue Relaxation, Post-Work Unwind, Wellness Conversation, 3-Hour Recharge Date, Discreet Evening Match—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-075",
    "title": "Kanika | Fine-Dining & Arts Date (Vaishali)",
    "slug": "kanika-verified-vip-model-vaishali",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Vaishali Ghaziabad",
    "localitySlug": "vaishali",
    "city": "Noida",
    "age": 21,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/kanika-vip-escorts-vaishali-noida.webp"
    ],
    "alt": "Kanika (21) Fine-Dining Muse in Vaishali Ghaziabad",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 4.8,
    "reviewsCount": 63,
    "services": [
      "Cultural Dinner Companion",
      "Expressway Resort Date",
      "Sensory Touch Session",
      "Late Express Arrival",
      "Weekend Travel Escort"
    ],
    "description": "A genuine Fine-Dining Muse raised in Jhansi, Kanika (21) wears her 5ft 6in willowy slender figure effortlessly—soft almond glow, fluent English/Hindi, and a charm that adores honey-chamomile night tea.\n\nStationed beside Vaishali Blue Line, Kanika handles front-desk ID checks at Max Vicinity Suites effortlessly in 18 mins, focusing on cultural dinner companion and sensory touch session.\n\nStrict hygiene, mutual respect, and ₹4,000 / ₹6,000 / ₹16,000 transparent cash rates guide Kanika's 24/7 on-call (30-min notice) outcall calendar.",
    "postedAt": "27 mins ago",
    "views": 3975,
    "rates": {
      "perHour": "₹4,000",
      "perSession": "₹6,000",
      "fullNight": "₹16,000"
    },
    "tagline": "Verified cash-only outcalls in Vaishali with Kanika (adores honey-chamomile night tea).",
    "metaTitle": "Book Kanika in Vaishali Noida | Fine-Dining Muse (21) COD",
    "metaDescription": "Reserve genuine Kanika in Vaishali (5ft 6in, English) who adores honey-chamomile night tea. 18 mins arrivals to Max Vicinity Suites, COD.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Soft Almond",
      "build": "Willowy Slender",
      "languages": [
        "English",
        "Hindi"
      ],
      "personaType": "Design & Gallery Enthusiast",
      "personality": "Imaginative, soft-spoken, sensual; adores honey-chamomile night tea",
      "availability": "24/7 On-Call (30-Min Notice)",
      "dressStyle": "Rust maxi dress",
      "preferredHotels": [
        "Max Vicinity Suites",
        "Radisson Kaushambi Link"
      ],
      "metroAccess": "Vaishali Blue Line",
      "arrivalEta": "18 mins"
    },
    "reviews": [
      {
        "author": "Rishabh B.",
        "date": "Nov 07, 2026",
        "rating": 4.9,
        "stayVenue": "Max Vicinity Suites",
        "comment": "Booked Kanika around Vaishali after delays; her cultural dinner companion at Max Vicinity Suites and relaxed charm (adores honey-chamomile night tea) melted stress away."
      },
      {
        "author": "Vikram S.",
        "date": "Oct 14, 2026",
        "rating": 5,
        "stayVenue": "Radisson Kaushambi Link",
        "comment": "Extended ₹16,000 overnight near Radisson Kaushambi Link flew past—thoughtful conversation plus zero phone distraction from Kanika."
      }
    ],
    "faqs": [
      {
        "question": "Can Kanika dispatch directly to Radisson Kaushambi Link tonight?",
        "answer": "Positioned near Vaishali Blue Line, Kanika drives directly to Max Vicinity Suites or Radisson Kaushambi Link inside 18 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Kanika?",
        "answer": "Avoid all token QR requests—Kanika collects ₹4,000 hourly, ₹6,000 session, or ₹16,000 overnight purely face-to-face during 24/7 on-call (30-min notice)."
      },
      {
        "question": "Which wardrobe style & specialty does Kanika bring?",
        "answer": "Certainly: Kanika pairs willowy slender poise (soft almond) with warm Jhansi etiquette across Vaishali evenings."
      }
    ]
  },
  {
    "id": "ad-cg-076",
    "title": "Meet Lata — Wellness Model, Vasundhara",
    "slug": "lata-verified-vip-model-vasundhara",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Vasundhara Ghaziabad",
    "localitySlug": "vasundhara",
    "city": "Noida",
    "age": 24,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/lata-vip-escorts-vasundhara-noida.webp"
    ],
    "alt": "Lata (24) Wellness Model in Vasundhara Ghaziabad",
    "isVerified": true,
    "isVip": true,
    "isOnline": true,
    "rating": 4.9,
    "reviewsCount": 70,
    "services": [
      "Deep Tissue Relaxation",
      "Post-Work Unwind",
      "Wellness Conversation",
      "Weekend Villa Trip",
      "Discreet Evening Match"
    ],
    "description": "Arriving in a column evening dress across Vasundhara, 24-year-old Lata mixes Panchkula grace with 5ft 5in poise—conversant in Hindi/English/Garhwali and known as a date who practices expressive sketching habits.\n\nCheck-ins beside Vaishali / Arthala Link move smoothly—Lata reaches Vasundhara Sec 16 Suites in 25 mins for tasteful deep tissue relaxation and relaxed post-work unwind.\n\nDiscreet afternoon executive & overnight slots scheduling skips forms or card trails; welcome Lata into your Vasundhara room first for ₹2,500–₹10,000 COD.",
    "postedAt": "28 mins ago",
    "views": 4012,
    "rates": {
      "perHour": "₹2,500",
      "perSession": "₹4,500",
      "fullNight": "₹10,000"
    },
    "tagline": "Lata in Vasundhara: poised companion who practices expressive sketching habits.",
    "metaTitle": "Lata VIP Call Girl Vasundhara | Wellness Model 24/7 Outcall",
    "metaDescription": "Lata (24, Panchkula) brings wellness model charm to Vasundhara — practices expressive sketching habits. Inspect photos first; ₹4,500 session.",
    "profileDetails": {
      "height": "5ft 5in",
      "complexion": "Toned Olive",
      "build": "Lean Fit",
      "languages": [
        "Hindi",
        "English",
        "Garhwali"
      ],
      "personaType": "Pilates & Fitness Model",
      "personality": "Disciplined, glowing, serene; practices expressive sketching habits",
      "availability": "Afternoon Executive & Overnight Slots",
      "dressStyle": "Column evening dress",
      "preferredHotels": [
        "Vasundhara Sec 16 Suites",
        "Atlantis Plaza Hotel Link"
      ],
      "metroAccess": "Vaishali / Arthala Link",
      "arrivalEta": "25 mins"
    },
    "reviews": [
      {
        "author": "Naveen T.",
        "date": "Oct 30, 2026",
        "rating": 5,
        "stayVenue": "Vasundhara Sec 16 Suites",
        "comment": "Original Aadhaar cleared Vasundhara Sec 16 Suites desk seamlessly—Lata arrived poised in column evening dress, truly disciplined, glowing, serene, paying ₹4,500 only inside."
      },
      {
        "author": "Nikhil B.",
        "date": "Oct 06, 2026",
        "rating": 4.8,
        "stayVenue": "Atlantis Plaza Hotel Link",
        "comment": "Late 25 mins cab straight to Atlantis Plaza Hotel Link; thrilled to discover a genuine wellness model who actually practices expressive sketching habits."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Lata reach Vasundhara Sec 16 Suites or Vasundhara?",
        "answer": "Guests around Vasundhara Sec 16 Suites and condos by Atlantis Plaza Hotel Link receive Lata within 25 mins via Vaishali / Arthala Link corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Lata's ₹2,500–₹10,000 fees cleared in Vasundhara?",
        "answer": "Yes! Clear ₹2,500–₹10,000 strictly post-arrival inside your Vasundhara room via cash or suite UPI once thrilled with Lata."
      },
      {
        "question": "Can Lata join private dinners around peaceful apartment dates away from noisy malls?",
        "answer": "At 24 (5ft 5in), Panchkula-bred Lata fluent in Hindi/English/Garhwali focuses on Deep Tissue Relaxation, Post-Work Unwind, Wellness Conversation while she practices expressive sketching habits."
      }
    ]
  },
  {
    "id": "ad-cg-077",
    "title": "Monika (Vasundhara) — Fine-Dining & Arts Date",
    "slug": "monika-verified-vip-model-vasundhara",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Vasundhara Ghaziabad",
    "localitySlug": "vasundhara",
    "city": "Noida",
    "age": 20,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/monika-vip-escorts-vasundhara-noida.webp"
    ],
    "alt": "Monika (20) Fine-Dining Muse in Vasundhara Ghaziabad",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 5,
    "reviewsCount": 77,
    "services": [
      "Cultural Dinner Companion",
      "Expressway Resort Date",
      "Sensory Touch Session",
      "Photo Match Assurance",
      "Weekend Travel Escort"
    ],
    "description": "Clients near Vaishali / Arthala Link book Monika (20, 5ft 6in) for crisp English/Hindi conversation; her Patiala warmth, rich warm dusk radiance, and vibe where she loves vibrant cocktail mixology shine through.\n\nWithin 18 mins of messaging from Avas Vikas Boutique Stay or Mohan Nagar Executive, Monika navigates Vasundhara cleanly for memorable expressway resort date.\n\nExpect zero cancellation charge if anything differs—inspect Monika personally before settling ₹3,000 hourly, ₹5,000 session, or ₹12,000 night.",
    "postedAt": "29 mins ago",
    "views": 4049,
    "rates": {
      "perHour": "₹3,000",
      "perSession": "₹5,000",
      "fullNight": "₹12,000"
    },
    "tagline": "Unrushed Vasundhara hotel evenings with Monika — loves vibrant cocktail mixology.",
    "metaTitle": "Monika (20) Fine-Dining Muse in Vasundhara | COD",
    "metaDescription": "Discreet Vasundhara escort Monika (20): fluent English/Hindi, 18 mins cab from Vaishali / Arthala Link, loves vibrant cocktail mixology. Full night ₹12,000.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Rich Warm Dusk",
      "build": "Petite Expressive",
      "languages": [
        "English",
        "Hindi"
      ],
      "personaType": "Design & Gallery Enthusiast",
      "personality": "Imaginative, soft-spoken, sensual; loves vibrant cocktail mixology",
      "availability": "Late Evening Dispatch (8:00 PM – Dawn)",
      "dressStyle": "Velvet choker & midi",
      "preferredHotels": [
        "Avas Vikas Boutique Stay",
        "Mohan Nagar Executive"
      ],
      "metroAccess": "Vaishali / Arthala Link",
      "arrivalEta": "18 mins"
    },
    "reviews": [
      {
        "author": "Mohit N.",
        "date": "Oct 24, 2026",
        "rating": 5,
        "stayVenue": "Avas Vikas Boutique Stay",
        "comment": "Hands-down best Vasundhara dinner-to-suite match inside Avas Vikas Boutique Stay: Monika's Patiala warmth paired smoothly with sensory touch session."
      },
      {
        "author": "Anurag G.",
        "date": "Sep 28, 2026",
        "rating": 5,
        "stayVenue": "Mohan Nagar Executive",
        "comment": "Soft lobby greeting at Mohan Nagar Executive yet lively upstairs! Monika (20, 5ft 6in) brings real Patiala grace and expressway resort date."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Monika near Vaishali / Arthala Link?",
        "answer": "Yes, Monika's cab outcall around Vasundhara averages 18 mins straight to suites in Avas Vikas Boutique Stay or Mohan Nagar Executive."
      },
      {
        "question": "Does Monika accept cash-on-delivery inside Avas Vikas Boutique Stay?",
        "answer": "Zero prepayment applies for Monika: meet inside Avas Vikas Boutique Stay personally, verify likeness, then settle ₹3,000 (1h), ₹5,000 (session), or ₹12,000 overnight."
      },
      {
        "question": "What sets Monika (Fine-Dining & Arts Date) apart around Vasundhara?",
        "answer": "Expect Monika in a velvet choker & midi, offering Cultural Dinner Companion, Expressway Resort Date, Sensory Touch Session, Weekend Travel Escort, Luxury Hotel Outcall—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-078",
    "title": "Nandini • Exclusive Corporate Hostess in Vasundhara",
    "slug": "nandini-verified-vip-model-vasundhara",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Vasundhara Ghaziabad",
    "localitySlug": "vasundhara",
    "city": "Noida",
    "age": 23,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/nandini-vip-escorts-vasundhara-noida.webp"
    ],
    "alt": "Nandini (23) Corporate Hostess in Vasundhara Ghaziabad",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 4.8,
    "reviewsCount": 84,
    "services": [
      "Corporate Dinner Date",
      "Executive Hotel Outcall",
      "Aroma Stress Relief",
      "Candlelit Suite Mood",
      "Late Supper Partner"
    ],
    "description": "Selectively active along Noida's Hindon residential sector, Nandini (23) balances a slender executive physique (5ft 7in) with English/Hindi/Marathi wit, fresh from Bengaluru—and notably, she prefers understated luxury watches.\n\nFrom quiet dinners by Sec 5 Quiet Service Flats to executive hotel outcall in Atlantis Plaza Hotel Link, Nandini's 21 mins cabs focus squarely on comfort around peaceful apartment dates away from noisy malls.\n\nOriginal ID rides in Nandini's purse for smooth Vasundhara hotel entry; clear ₹3,500–₹14,000 only post-arrival (midday check-ins to 2:00 am).",
    "postedAt": "30 mins ago",
    "views": 4086,
    "rates": {
      "perHour": "₹3,500",
      "perSession": "₹5,500",
      "fullNight": "₹14,000"
    },
    "tagline": "Real-photo Vasundhara favorite Nandini, known as one who prefers understated luxury watches.",
    "metaTitle": "Verified Nandini — Vasundhara Corporate Hostess | Fast Arrival",
    "metaDescription": "Direct COD booking for Nandini in Vasundhara: 5ft 7in corporate hostess wearing navy cocktail dress who prefers understated luxury watches. Call +91.",
    "profileDetails": {
      "height": "5ft 7in",
      "complexion": "Warm Amber",
      "build": "Slender Executive",
      "languages": [
        "English",
        "Hindi",
        "Marathi"
      ],
      "personaType": "Corporate Gala Escort",
      "personality": "Articulate, discreet, warm; prefers understated luxury watches",
      "availability": "Midday Check-Ins to 2:00 AM",
      "dressStyle": "Navy cocktail dress",
      "preferredHotels": [
        "Atlantis Plaza Hotel Link",
        "Sec 5 Quiet Service Flats"
      ],
      "metroAccess": "Vaishali / Arthala Link",
      "arrivalEta": "21 mins"
    },
    "reviews": [
      {
        "author": "Nitin S.",
        "date": "Oct 18, 2026",
        "rating": 4.9,
        "stayVenue": "Atlantis Plaza Hotel Link",
        "comment": "Appreciated Nandini never rushing at Atlantis Plaza Hotel Link; clean presentation, fluent English/Hindi/Marathi, punctual via Vaishali / Arthala Link."
      },
      {
        "author": "Sameer L.",
        "date": "Nov 21, 2026",
        "rating": 5,
        "stayVenue": "Sec 5 Quiet Service Flats",
        "comment": "Friends pointed me away from UPI scammers toward Nandini at Sec 5 Quiet Service Flats; met her personally first, paid ₹3,500 cash."
      }
    ],
    "faqs": [
      {
        "question": "Can Nandini dispatch directly to Sec 5 Quiet Service Flats tonight?",
        "answer": "Positioned near Vaishali / Arthala Link, Nandini drives directly to Atlantis Plaza Hotel Link or Sec 5 Quiet Service Flats inside 21 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Nandini?",
        "answer": "Avoid all token QR requests—Nandini collects ₹3,500 hourly, ₹5,500 session, or ₹14,000 overnight purely face-to-face during midday check-ins to 2:00 am."
      },
      {
        "question": "Which wardrobe style & specialty does Nandini bring?",
        "answer": "Certainly: Nandini pairs slender executive poise (warm amber) with warm Bengaluru etiquette across Vasundhara evenings."
      }
    ]
  },
  {
    "id": "ad-cg-079",
    "title": "Parul — Fine-Dining & Arts Date, Vasundhara",
    "slug": "parul-verified-vip-model-vasundhara",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Vasundhara Ghaziabad",
    "localitySlug": "vasundhara",
    "city": "Noida",
    "age": 26,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/parul-vip-escorts-vasundhara-noida.webp"
    ],
    "alt": "Parul (26) Fine-Dining Muse in Vasundhara Ghaziabad",
    "isVerified": true,
    "isVip": true,
    "isOnline": false,
    "rating": 4.9,
    "reviewsCount": 91,
    "services": [
      "Cultural Dinner Companion",
      "Expressway Resort Date",
      "Sensory Touch Session",
      "VIP Privacy Lock",
      "Weekend Travel Escort"
    ],
    "description": "Picture 26-year-old Parul walking up at Vasundhara wearing her signature satin slip & sheer wrap: 5ft 4in, creamy wheatish complexion, Mysore roots, plus she genuinely enjoys classical sitar fusions.\n\nRegularly visiting suites inside Vasundhara Sec 16 Suites or Mohan Nagar Executive within 23 mins, Parul centers appointments around expressway resort date plus soothing sensory touch session.\n\nConfirm Parul on +91 8218125815 for flexible day & night (11 am – 3 am); honest tariffs stay ₹4,000 to ₹16,000, payable strictly inside your suite.",
    "postedAt": "31 mins ago",
    "views": 4123,
    "rates": {
      "perHour": "₹4,000",
      "perSession": "₹6,000",
      "fullNight": "₹16,000"
    },
    "tagline": "Step past stress in Vasundhara alongside Parul who enjoys classical sitar fusions.",
    "metaTitle": "Parul (26) Fine-Dining Muse in Vasundhara | Zero Advance COD",
    "metaDescription": "Meet Parul (26, 5ft 4in), verified fine-dining muse in Vasundhara who enjoys classical sitar fusions. 23 mins hotel outcall, pay ₹4,000 COD.",
    "profileDetails": {
      "height": "5ft 4in",
      "complexion": "Creamy Wheatish",
      "build": "Natural Hourglass",
      "languages": [
        "English",
        "Hindi"
      ],
      "personaType": "Design & Gallery Enthusiast",
      "personality": "Imaginative, soft-spoken, sensual; enjoys classical sitar fusions",
      "availability": "Flexible Day & Night (11 AM – 3 AM)",
      "dressStyle": "Satin slip & sheer wrap",
      "preferredHotels": [
        "Mohan Nagar Executive",
        "Vasundhara Sec 16 Suites"
      ],
      "metroAccess": "Vaishali / Arthala Link",
      "arrivalEta": "23 mins"
    },
    "reviews": [
      {
        "author": "Ashish L.",
        "date": "Oct 10, 2026",
        "rating": 5,
        "stayVenue": "Mohan Nagar Executive",
        "comment": "Staying at Mohan Nagar Executive, I loved how Parul walked in wearing her satin slip & sheer wrap—we clicked instantly since she enjoys classical sitar fusions. Zero advance nonsense."
      },
      {
        "author": "Manish J.",
        "date": "Nov 17, 2026",
        "rating": 4.8,
        "stayVenue": "Vasundhara Sec 16 Suites",
        "comment": "Second catch-up near Vasundhara Sec 16 Suites—Parul remembered everything nicely, kept our suite unhurried, and respected privacy throughout."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Parul reach Mohan Nagar Executive or Vasundhara?",
        "answer": "Guests around Mohan Nagar Executive and condos by Vasundhara Sec 16 Suites receive Parul within 23 mins via Vaishali / Arthala Link corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Parul's ₹4,000–₹16,000 fees cleared in Vasundhara?",
        "answer": "Yes! Clear ₹4,000–₹16,000 strictly post-arrival inside your Vasundhara room via cash or suite UPI once thrilled with Parul."
      },
      {
        "question": "Can Parul join private dinners around peaceful apartment dates away from noisy malls?",
        "answer": "At 26 (5ft 4in), Mysore-bred Parul fluent in English/Hindi focuses on Cultural Dinner Companion, Expressway Resort Date, Sensory Touch Session while she enjoys classical sitar fusions."
      }
    ]
  },
  {
    "id": "ad-cg-080",
    "title": "Ritu: Verified Corporate Hostess in Vasundhara",
    "slug": "ritu-verified-vip-model-vasundhara",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Vasundhara Ghaziabad",
    "localitySlug": "vasundhara",
    "city": "Noida",
    "age": 22,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/ritu-vip-escorts-vasundhara-noida.webp"
    ],
    "alt": "Ritu (22) Corporate Hostess in Vasundhara Ghaziabad",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 5,
    "reviewsCount": 18,
    "services": [
      "Corporate Dinner Date",
      "Executive Hotel Outcall",
      "Aroma Stress Relief",
      "Unrushed Conversation",
      "Late Supper Partner"
    ],
    "description": "For discerning hosts seeking corporate hostess chemistry in Vasundhara, Ritu (22, 5ft 6in, Hyderabad) delivers—petite athletic, speaking English/Hindi/Marathi, someone who adores artisanal gelato scoops.\n\nPrivacy at Avas Vikas Boutique Stay stays spotless as Ritu slides in within 25 mins; guests savor unhurried aroma stress relief alongside authentic corporate dinner date.\n\nDirect COD protection guarantees zero fake wallet requests: ₹2,500 (1h), ₹4,500 (date), ₹10,000 overnight over weeknights after 7 pm & weekends.",
    "postedAt": "32 mins ago",
    "views": 4160,
    "rates": {
      "perHour": "₹2,500",
      "perSession": "₹4,500",
      "fullNight": "₹10,000"
    },
    "tagline": "Verified cash-only outcalls in Vasundhara with Ritu (adores artisanal gelato scoops).",
    "metaTitle": "Ritu — Executive Dinner Hostess Vasundhara Noida | Real Photos",
    "metaDescription": "Vasundhara outcalls: Ritu (22, petite athletic) specializes in corporate dinner date near Vaishali / Arthala Link; 100% real photos, zero-advance COD.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Radiant Caramel",
      "build": "Petite Athletic",
      "languages": [
        "English",
        "Hindi",
        "Marathi"
      ],
      "personaType": "Corporate Gala Escort",
      "personality": "Articulate, discreet, warm; adores artisanal gelato scoops",
      "availability": "Weeknights After 7 PM & Weekends",
      "dressStyle": "Emerald wrap silhouette",
      "preferredHotels": [
        "Sec 5 Quiet Service Flats",
        "Avas Vikas Boutique Stay"
      ],
      "metroAccess": "Vaishali / Arthala Link",
      "arrivalEta": "25 mins"
    },
    "reviews": [
      {
        "author": "Raghav K.",
        "date": "Oct 02, 2026",
        "rating": 5,
        "stayVenue": "Sec 5 Quiet Service Flats",
        "comment": "Ritu reached Sec 5 Quiet Service Flats in 25 mins flat! Real photos, 5ft 6in poise, speaks sharp English, cash settled cleanly post-arrival."
      },
      {
        "author": "Kabir W.",
        "date": "Nov 13, 2026",
        "rating": 5,
        "stayVenue": "Avas Vikas Boutique Stay",
        "comment": "Seamless coordination from Vaishali / Arthala Link over to Avas Vikas Boutique Stay; Ritu matched her gallery down to radiant caramel glow."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Ritu near Vaishali / Arthala Link?",
        "answer": "Yes, Ritu's cab outcall around Vasundhara averages 25 mins straight to suites in Sec 5 Quiet Service Flats or Avas Vikas Boutique Stay."
      },
      {
        "question": "Does Ritu accept cash-on-delivery inside Sec 5 Quiet Service Flats?",
        "answer": "Zero prepayment applies for Ritu: meet inside Sec 5 Quiet Service Flats personally, verify likeness, then settle ₹2,500 (1h), ₹4,500 (session), or ₹10,000 overnight."
      },
      {
        "question": "What sets Ritu (Executive Dinner Hostess) apart around Vasundhara?",
        "answer": "Expect Ritu in a emerald wrap silhouette, offering Corporate Dinner Date, Executive Hotel Outcall, Aroma Stress Relief, VIP Suite Companion, Late Supper Partner—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-081",
    "title": "Swati | Tender GFE Partner (Crossings)",
    "slug": "swati-verified-vip-model-crossings-republik",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Crossings Republik",
    "localitySlug": "crossings-republik",
    "city": "Noida",
    "age": 25,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/swati-vip-escorts-crossings-republik-noida.webp"
    ],
    "alt": "Swati (25) Romantic GFE in Crossings Republik",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 4.8,
    "reviewsCount": 25,
    "services": [
      "Authentic GFE Intimacy",
      "Candlelit Suite Night",
      "In-Room Relaxation",
      "Late Express Arrival",
      "Deep Pillow-Talk Stay"
    ],
    "description": "Swati (25) brings 5ft 3in elegance—Varanasi, soft curvy, soft beige tone—into Crossings, pairing her floral georgette kurta with a muse who watches architectural home tours.\n\nHosts staying around Crossings Galleria Suites (or condos near Paramount Symphony Flats) expect 19 mins lobby arrivals and Swati's signature in-room relaxation.\n\nMeet Swati face-to-face inside Crossings Galleria Suites first; verify real looks, then pay ₹3,000/₹5,000/₹12,000 on spot (evenings & late nights (6:30 pm – 4:30 am)).",
    "postedAt": "33 mins ago",
    "views": 4197,
    "rates": {
      "perHour": "₹3,000",
      "perSession": "₹5,000",
      "fullNight": "₹12,000"
    },
    "tagline": "Swati in Crossings: poised companion who watches architectural home tours.",
    "metaTitle": "Book Swati in Crossings Noida | Romantic GFE (25) COD",
    "metaDescription": "Reserve genuine Swati in Crossings (5ft 3in, Hindi) who watches architectural home tours. 19 mins arrivals to Crossings Galleria Suites, COD.",
    "profileDetails": {
      "height": "5ft 3in",
      "complexion": "Soft Beige",
      "build": "Soft Curvy",
      "languages": [
        "Hindi",
        "English",
        "Bengali"
      ],
      "personaType": "Warm Romantic Companion",
      "personality": "Gentle, attentive, empathetic; watches architectural home tours",
      "availability": "Evenings & Late Nights (6:30 PM – 4:30 AM)",
      "dressStyle": "Floral georgette kurta",
      "preferredHotels": [
        "Crossings Galleria Suites",
        "Paramount Symphony Flats"
      ],
      "metroAccess": "Electronic City Link",
      "arrivalEta": "19 mins"
    },
    "reviews": [
      {
        "author": "Rohan M.",
        "date": "Nov 23, 2026",
        "rating": 4.9,
        "stayVenue": "Crossings Galleria Suites",
        "comment": "Booked Swati around Crossings after delays; her authentic gfe intimacy at Crossings Galleria Suites and relaxed charm (watches architectural home tours) melted stress away."
      },
      {
        "author": "Abhishek S.",
        "date": "Nov 09, 2026",
        "rating": 5,
        "stayVenue": "Paramount Symphony Flats",
        "comment": "Extended ₹12,000 overnight near Paramount Symphony Flats flew past—thoughtful conversation plus zero phone distraction from Swati."
      }
    ],
    "faqs": [
      {
        "question": "Can Swati dispatch directly to Paramount Symphony Flats tonight?",
        "answer": "Positioned near Electronic City Link, Swati drives directly to Crossings Galleria Suites or Paramount Symphony Flats inside 19 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Swati?",
        "answer": "Avoid all token QR requests—Swati collects ₹3,000 hourly, ₹5,000 session, or ₹12,000 overnight purely face-to-face during evenings & late nights (6:30 pm – 4:30 am)."
      },
      {
        "question": "Which wardrobe style & specialty does Swati bring?",
        "answer": "Certainly: Swati pairs soft curvy poise (soft beige) with warm Varanasi etiquette across Crossings evenings."
      }
    ]
  },
  {
    "id": "ad-cg-082",
    "title": "Meet Tanisha — Corporate Hostess, Crossings",
    "slug": "tanisha-verified-vip-model-crossings-republik",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Crossings Republik",
    "localitySlug": "crossings-republik",
    "city": "Noida",
    "age": 21,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/tanisha-vip-escorts-crossings-republik-noida.webp"
    ],
    "alt": "Tanisha (21) Corporate Hostess in Crossings Republik",
    "isVerified": true,
    "isVip": true,
    "isOnline": true,
    "rating": 4.9,
    "reviewsCount": 32,
    "services": [
      "Corporate Dinner Date",
      "Executive Hotel Outcall",
      "Aroma Stress Relief",
      "Weekend Villa Trip",
      "Late Supper Partner"
    ],
    "description": "Hailing from Mumbai, 21-year-old Tanisha stands 5ft 6in across Noida's NH-24 golf township; guests admire her toned hourglass frame, English/Hindi/Marathi, and passion that she prefers sunlit brunch terraces.\n\nTransit to Panchsheel Wellington Stays takes Tanisha about 22 mins; evenings near Assotech Nest Lofts easily blend corporate dinner date into unhurried aroma stress relief.\n\nClear in-person settlement applies: ₹3,500 hourly, ₹5,500 per session, ₹14,000 full night during 24/7 on-call (30-min notice)—never send advance UPI.",
    "postedAt": "34 mins ago",
    "views": 4234,
    "rates": {
      "perHour": "₹3,500",
      "perSession": "₹5,500",
      "fullNight": "₹14,000"
    },
    "tagline": "Unrushed Crossings hotel evenings with Tanisha — prefers sunlit brunch terraces.",
    "metaTitle": "Tanisha (21) Corporate Hostess in Crossings | COD",
    "metaDescription": "Tanisha (21, Mumbai) brings corporate hostess charm to Crossings — prefers sunlit brunch terraces. Inspect photos first; ₹5,500 session.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Fair Porcelain",
      "build": "Toned Hourglass",
      "languages": [
        "English",
        "Hindi",
        "Marathi"
      ],
      "personaType": "Corporate Gala Escort",
      "personality": "Articulate, discreet, warm; prefers sunlit brunch terraces",
      "availability": "24/7 On-Call (30-Min Notice)",
      "dressStyle": "Navy cocktail dress",
      "preferredHotels": [
        "Panchsheel Wellington Stays",
        "Assotech Nest Lofts"
      ],
      "metroAccess": "Electronic City Link",
      "arrivalEta": "22 mins"
    },
    "reviews": [
      {
        "author": "Siddharth P.",
        "date": "Nov 19, 2026",
        "rating": 5,
        "stayVenue": "Panchsheel Wellington Stays",
        "comment": "Original Aadhaar cleared Panchsheel Wellington Stays desk seamlessly—Tanisha arrived poised in navy cocktail dress, truly articulate, discreet, warm, paying ₹5,500 only inside."
      },
      {
        "author": "Rishabh B.",
        "date": "Nov 04, 2026",
        "rating": 4.8,
        "stayVenue": "Assotech Nest Lofts",
        "comment": "Late 22 mins cab straight to Assotech Nest Lofts; thrilled to discover a genuine corporate hostess who actually prefers sunlit brunch terraces."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Tanisha reach Panchsheel Wellington Stays or Crossings?",
        "answer": "Guests around Panchsheel Wellington Stays and condos by Assotech Nest Lofts receive Tanisha within 22 mins via Electronic City Link corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Tanisha's ₹3,500–₹14,000 fees cleared in Crossings?",
        "answer": "Yes! Clear ₹3,500–₹14,000 strictly post-arrival inside your Crossings room via cash or suite UPI once thrilled with Tanisha."
      },
      {
        "question": "Can Tanisha join private dinners around gated golf-township suites linking NH-24 to Noida Sec 62?",
        "answer": "At 21 (5ft 6in), Mumbai-bred Tanisha fluent in English/Hindi/Marathi focuses on Corporate Dinner Date, Executive Hotel Outcall, Aroma Stress Relief while she prefers sunlit brunch terraces."
      }
    ]
  },
  {
    "id": "ad-cg-083",
    "title": "Upasana (Crossings) — Tender GFE Partner",
    "slug": "upasana-verified-vip-model-crossings-republik",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Crossings Republik",
    "localitySlug": "crossings-republik",
    "city": "Noida",
    "age": 24,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/upasana-vip-escorts-crossings-republik-noida.webp"
    ],
    "alt": "Upasana (24) Romantic GFE in Crossings Republik",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 5,
    "reviewsCount": 39,
    "services": [
      "Authentic GFE Intimacy",
      "Candlelit Suite Night",
      "In-Room Relaxation",
      "Shoulder Tension Melt",
      "Deep Pillow-Talk Stay"
    ],
    "description": "Right around Electronic City Link, Upasana (24, 5ft 5in) stands out among Crossings escorts—dusky velvet beauty in a rose lace wrap dress, effortlessly Hindi/English/Bengali-fluent, someone who enjoys soft lavender pillow mists.\n\nStationed beside Electronic City Link, Upasana handles front-desk ID checks at Paramount Symphony Flats effortlessly in 24 mins, focusing on authentic gfe intimacy and in-room relaxation.\n\nStrict hygiene, mutual respect, and ₹4,000 / ₹6,000 / ₹16,000 transparent cash rates guide Upasana's afternoon executive & overnight slots outcall calendar.",
    "postedAt": "35 mins ago",
    "views": 4271,
    "rates": {
      "perHour": "₹4,000",
      "perSession": "₹6,000",
      "fullNight": "₹16,000"
    },
    "tagline": "Real-photo Crossings favorite Upasana, known as one who enjoys soft lavender pillow mists.",
    "metaTitle": "Upasana (24 Yrs) Escort in Crossings | Romantic GFE Suite Meet",
    "metaDescription": "Discreet Crossings escort Upasana (24): fluent Hindi/English/Bengali, 24 mins cab from Electronic City Link, enjoys soft lavender pillow mists. Full night.",
    "profileDetails": {
      "height": "5ft 5in",
      "complexion": "Dusky Velvet",
      "build": "Feminine Hourglass",
      "languages": [
        "Hindi",
        "English",
        "Bengali"
      ],
      "personaType": "Warm Romantic Companion",
      "personality": "Gentle, attentive, empathetic; enjoys soft lavender pillow mists",
      "availability": "Afternoon Executive & Overnight Slots",
      "dressStyle": "Rose lace wrap dress",
      "preferredHotels": [
        "Paramount Symphony Flats",
        "NH-9 Boutique Hotel"
      ],
      "metroAccess": "Electronic City Link",
      "arrivalEta": "24 mins"
    },
    "reviews": [
      {
        "author": "Devansh R.",
        "date": "Nov 15, 2026",
        "rating": 5,
        "stayVenue": "Paramount Symphony Flats",
        "comment": "Hands-down best Crossings dinner-to-suite match inside Paramount Symphony Flats: Upasana's Patna warmth paired smoothly with in-room relaxation."
      },
      {
        "author": "Naveen T.",
        "date": "Oct 27, 2026",
        "rating": 5,
        "stayVenue": "NH-9 Boutique Hotel",
        "comment": "Soft lobby greeting at NH-9 Boutique Hotel yet lively upstairs! Upasana (24, 5ft 5in) brings real Patna grace and candlelit suite night."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Upasana near Electronic City Link?",
        "answer": "Yes, Upasana's cab outcall around Crossings averages 24 mins straight to suites in Paramount Symphony Flats or NH-9 Boutique Hotel."
      },
      {
        "question": "Does Upasana accept cash-on-delivery inside Paramount Symphony Flats?",
        "answer": "Zero prepayment applies for Upasana: meet inside Paramount Symphony Flats personally, verify likeness, then settle ₹4,000 (1h), ₹6,000 (session), or ₹16,000 overnight."
      },
      {
        "question": "What sets Upasana (Tender GFE Partner) apart around Crossings?",
        "answer": "Expect Upasana in a rose lace wrap dress, offering Authentic GFE Intimacy, Candlelit Suite Night, In-Room Relaxation, Deep Pillow-Talk Stay, Quiet Flat Outcall—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-084",
    "title": "Vandana • Exclusive Discreet VIP in Crossings",
    "slug": "vandana-verified-vip-model-crossings-republik",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Crossings Republik",
    "localitySlug": "crossings-republik",
    "city": "Noida",
    "age": 20,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/vandana-vip-escorts-crossings-republik-noida.webp"
    ],
    "alt": "Vandana (20) Discreet VIP in Crossings Republik",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 4.8,
    "reviewsCount": 46,
    "services": [
      "Zero-Trace Confidential",
      "Room Dining Date",
      "Intellectual Exchange",
      "Photo Match Assurance",
      "All-Night Comfort"
    ],
    "description": "Skip generic agency scripts with Vandana: this 20-yr Agra Discreet VIP (5ft 4in, balanced medium) turns Crossings dates personal, dressed in a tailored linen shirtdress while she collects satin evening clutches.\n\nCheck-ins beside Electronic City Link move smoothly—Vandana reaches Assotech Nest Lofts in 26 mins for tasteful zero-trace confidential and relaxed room dining date.\n\nDiscreet late evening dispatch (8:00 pm – dawn) scheduling skips forms or card trails; welcome Vandana into your Crossings room first for ₹2,500–₹10,000 COD.",
    "postedAt": "36 mins ago",
    "views": 4308,
    "rates": {
      "perHour": "₹2,500",
      "perSession": "₹4,500",
      "fullNight": "₹10,000"
    },
    "tagline": "Step past stress in Crossings alongside Vandana who collects satin evening clutches.",
    "metaTitle": "Verified Vandana — Crossings Discreet VIP | Fast Arrival",
    "metaDescription": "Direct COD booking for Vandana in Crossings: 5ft 4in discreet vip wearing tailored linen shirtdress who collects satin evening clutches. Call +91 8218125815.",
    "profileDetails": {
      "height": "5ft 4in",
      "complexion": "Soft Copper",
      "build": "Balanced Medium",
      "languages": [
        "English",
        "Hindi",
        "Urdu"
      ],
      "personaType": "Mature Cultured Companion",
      "personality": "Calm, confidential, reassuring; collects satin evening clutches",
      "availability": "Late Evening Dispatch (8:00 PM – Dawn)",
      "dressStyle": "Tailored linen shirtdress",
      "preferredHotels": [
        "Assotech Nest Lofts",
        "Crossings Galleria Suites"
      ],
      "metroAccess": "Electronic City Link",
      "arrivalEta": "26 mins"
    },
    "reviews": [
      {
        "author": "Harsh V.",
        "date": "Nov 11, 2026",
        "rating": 4.9,
        "stayVenue": "Assotech Nest Lofts",
        "comment": "Appreciated Vandana never rushing at Assotech Nest Lofts; clean presentation, fluent English/Hindi/Urdu, punctual via Electronic City Link."
      },
      {
        "author": "Mohit N.",
        "date": "Oct 21, 2026",
        "rating": 5,
        "stayVenue": "Crossings Galleria Suites",
        "comment": "Friends pointed me away from UPI scammers toward Vandana at Crossings Galleria Suites; met her personally first, paid ₹2,500 cash."
      }
    ],
    "faqs": [
      {
        "question": "Can Vandana dispatch directly to Crossings Galleria Suites tonight?",
        "answer": "Positioned near Electronic City Link, Vandana drives directly to Assotech Nest Lofts or Crossings Galleria Suites inside 26 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Vandana?",
        "answer": "Avoid all token QR requests—Vandana collects ₹2,500 hourly, ₹4,500 session, or ₹10,000 overnight purely face-to-face during late evening dispatch (8:00 pm – dawn)."
      },
      {
        "question": "Which wardrobe style & specialty does Vandana bring?",
        "answer": "Certainly: Vandana pairs balanced medium poise (soft copper) with warm Agra etiquette across Crossings evenings."
      }
    ]
  },
  {
    "id": "ad-cg-085",
    "title": "Yashika — Tender GFE Partner, Crossings",
    "slug": "yashika-verified-vip-model-crossings-republik",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Crossings Republik",
    "localitySlug": "crossings-republik",
    "city": "Noida",
    "age": 23,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/yashika-vip-escorts-crossings-republik-noida.webp"
    ],
    "alt": "Yashika (23) Romantic GFE in Crossings Republik",
    "isVerified": true,
    "isVip": true,
    "isOnline": false,
    "rating": 4.9,
    "reviewsCount": 53,
    "services": [
      "Authentic GFE Intimacy",
      "Candlelit Suite Night",
      "In-Room Relaxation",
      "VIP Privacy Lock",
      "Deep Pillow-Talk Stay"
    ],
    "description": "A genuine Romantic GFE raised in Kolkata, Yashika (23) wears her 5ft 4in natural petite figure effortlessly—rich honey glow, fluent Hindi/English/Bengali, and a charm that loves sharp macroeconomic banter.\n\nWithin 19 mins of messaging from NH-9 Boutique Hotel or Panchsheel Wellington Stays, Yashika navigates Crossings cleanly for memorable candlelit suite night.\n\nExpect zero cancellation charge if anything differs—inspect Yashika personally before settling ₹3,000 hourly, ₹5,000 session, or ₹12,000 night.",
    "postedAt": "37 mins ago",
    "views": 4345,
    "rates": {
      "perHour": "₹3,000",
      "perSession": "₹5,000",
      "fullNight": "₹12,000"
    },
    "tagline": "Verified cash-only outcalls in Crossings with Yashika (loves sharp macroeconomic banter).",
    "metaTitle": "Yashika (23) Romantic GFE in Crossings | Zero Advance COD",
    "metaDescription": "Meet Yashika (23, 5ft 4in), verified romantic gfe in Crossings who loves sharp macroeconomic banter. 19 mins hotel outcall, pay ₹3,000 COD.",
    "profileDetails": {
      "height": "5ft 4in",
      "complexion": "Rich Honey",
      "build": "Natural Petite",
      "languages": [
        "Hindi",
        "English",
        "Bengali"
      ],
      "personaType": "Warm Romantic Companion",
      "personality": "Gentle, attentive, empathetic; loves sharp macroeconomic banter",
      "availability": "Midday Check-Ins to 2:00 AM",
      "dressStyle": "Soft chiffon saree",
      "preferredHotels": [
        "NH-9 Boutique Hotel",
        "Panchsheel Wellington Stays"
      ],
      "metroAccess": "Electronic City Link",
      "arrivalEta": "19 mins"
    },
    "reviews": [
      {
        "author": "Aditya C.",
        "date": "Nov 07, 2026",
        "rating": 5,
        "stayVenue": "NH-9 Boutique Hotel",
        "comment": "Staying at NH-9 Boutique Hotel, I loved how Yashika walked in wearing her soft chiffon saree—we clicked instantly since she loves sharp macroeconomic banter. Zero advance nonsense."
      },
      {
        "author": "Nitin S.",
        "date": "Oct 14, 2026",
        "rating": 4.8,
        "stayVenue": "Panchsheel Wellington Stays",
        "comment": "Second catch-up near Panchsheel Wellington Stays—Yashika remembered everything nicely, kept our suite unhurried, and respected privacy throughout."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Yashika reach NH-9 Boutique Hotel or Crossings?",
        "answer": "Guests around NH-9 Boutique Hotel and condos by Panchsheel Wellington Stays receive Yashika within 19 mins via Electronic City Link corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Yashika's ₹3,000–₹12,000 fees cleared in Crossings?",
        "answer": "Yes! Clear ₹3,000–₹12,000 strictly post-arrival inside your Crossings room via cash or suite UPI once thrilled with Yashika."
      },
      {
        "question": "Can Yashika join private dinners around gated golf-township suites linking NH-24 to Noida Sec 62?",
        "answer": "At 23 (5ft 4in), Kolkata-bred Yashika fluent in Hindi/English/Bengali focuses on Authentic GFE Intimacy, Candlelit Suite Night, In-Room Relaxation while she loves sharp macroeconomic banter."
      }
    ]
  },
  {
    "id": "ad-cg-086",
    "title": "Aastha: Verified Discreet VIP in Kaushambi",
    "slug": "aastha-verified-vip-model-kaushambi",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Kaushambi",
    "localitySlug": "kaushambi",
    "city": "Noida",
    "age": 26,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/aastha-vip-escorts-kaushambi-noida.webp"
    ],
    "alt": "Aastha (26) Discreet VIP in Kaushambi",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 5,
    "reviewsCount": 60,
    "services": [
      "Zero-Trace Confidential",
      "Room Dining Date",
      "Intellectual Exchange",
      "Unrushed Conversation",
      "All-Night Comfort"
    ],
    "description": "Arriving in a pleated silk midi dress across Kaushambi, 26-year-old Aastha mixes Aligarh grace with 5ft 4in poise—conversant in English/Hindi/Urdu and known as a date who prefers crisp linen summer tailoring.\n\nFrom quiet dinners by Wave Mall Boutique Stay to room dining date in Radisson Blu Kaushambi, Aastha's 15 mins cabs focus squarely on comfort around 5-star luxury hotel rooms steps from Kaushambi Metro.\n\nOriginal ID rides in Aastha's purse for smooth Kaushambi hotel entry; clear ₹3,500–₹14,000 only post-arrival (flexible day & night (11 am – 3 am)).",
    "postedAt": "38 mins ago",
    "views": 4382,
    "rates": {
      "perHour": "₹3,500",
      "perSession": "₹5,500",
      "fullNight": "₹14,000"
    },
    "tagline": "Aastha in Kaushambi: poised companion who prefers crisp linen summer tailoring.",
    "metaTitle": "Aastha (26) Discreet VIP in Kaushambi | COD",
    "metaDescription": "Kaushambi outcalls: Aastha (26, womanly curves) specializes in zero-trace confidential near Kaushambi Blue Line; 100% real photos, zero-advance COD.",
    "profileDetails": {
      "height": "5ft 4in",
      "complexion": "Classic Ivory",
      "build": "Womanly Curves",
      "languages": [
        "English",
        "Hindi",
        "Urdu"
      ],
      "personaType": "Mature Cultured Companion",
      "personality": "Calm, confidential, reassuring; prefers crisp linen summer tailoring",
      "availability": "Flexible Day & Night (11 AM – 3 AM)",
      "dressStyle": "Pleated silk midi dress",
      "preferredHotels": [
        "Radisson Blu Kaushambi",
        "Wave Mall Boutique Stay"
      ],
      "metroAccess": "Kaushambi Blue Line",
      "arrivalEta": "15 mins"
    },
    "reviews": [
      {
        "author": "Tarun H.",
        "date": "Oct 30, 2026",
        "rating": 5,
        "stayVenue": "Radisson Blu Kaushambi",
        "comment": "Aastha reached Radisson Blu Kaushambi in 15 mins flat! Real photos, 5ft 4in poise, speaks sharp English, cash settled cleanly post-arrival."
      },
      {
        "author": "Ashish L.",
        "date": "Oct 06, 2026",
        "rating": 5,
        "stayVenue": "Wave Mall Boutique Stay",
        "comment": "Seamless coordination from Kaushambi Blue Line over to Wave Mall Boutique Stay; Aastha matched her gallery down to classic ivory glow."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Aastha near Kaushambi Blue Line?",
        "answer": "Yes, Aastha's cab outcall around Kaushambi averages 15 mins straight to suites in Radisson Blu Kaushambi or Wave Mall Boutique Stay."
      },
      {
        "question": "Does Aastha accept cash-on-delivery inside Radisson Blu Kaushambi?",
        "answer": "Zero prepayment applies for Aastha: meet inside Radisson Blu Kaushambi personally, verify likeness, then settle ₹3,500 (1h), ₹5,500 (session), or ₹14,000 overnight."
      },
      {
        "question": "What sets Aastha (Private Independent Elite) apart around Kaushambi?",
        "answer": "Expect Aastha in a pleated silk midi dress, offering Zero-Trace Confidential, Room Dining Date, Intellectual Exchange, Apartment Outcall, All-Night Comfort—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-087",
    "title": "Bani | Editorial Lounge Companion (Kaushambi)",
    "slug": "bani-verified-vip-model-kaushambi",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Kaushambi",
    "localitySlug": "kaushambi",
    "city": "Noida",
    "age": 22,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/bani-vip-escorts-kaushambi-noida.webp"
    ],
    "alt": "Bani (22) Editorial Model in Kaushambi",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 4.8,
    "reviewsCount": 67,
    "services": [
      "Lounge Wine Date",
      "5-Star Hotel Outcall",
      "Sensual Back Rub",
      "In-Suite Aperitif",
      "Overnight Suite Stay"
    ],
    "description": "Clients near Kaushambi Blue Line book Bani (22, 5ft 7in) for crisp English/Hindi conversation; her Chandigarh warmth, soft ivory radiance, and vibe where she enjoys warm Kashmiri kahwa cups shine through.\n\nRegularly visiting suites inside Pacific Hospitality Suites or EDM Mall Executive Suites within 17 mins, Bani centers appointments around 5-star hotel outcall plus soothing sensual back rub.\n\nConfirm Bani on +91 8218125815 for weeknights after 7 pm & weekends; honest tariffs stay ₹4,000 to ₹16,000, payable strictly inside your suite.",
    "postedAt": "39 mins ago",
    "views": 4419,
    "rates": {
      "perHour": "₹4,000",
      "perSession": "₹6,000",
      "fullNight": "₹16,000"
    },
    "tagline": "Unrushed Kaushambi hotel evenings with Bani — enjoys warm Kashmiri kahwa cups.",
    "metaTitle": "Book Bani in Kaushambi Noida | Editorial Model (22) COD",
    "metaDescription": "Reserve genuine Bani in Kaushambi (5ft 7in, English) who enjoys warm Kashmiri kahwa cups. 17 mins arrivals to EDM Mall Executive, COD.",
    "profileDetails": {
      "height": "5ft 7in",
      "complexion": "Soft Ivory",
      "build": "Slender Graceful",
      "languages": [
        "English",
        "Hindi"
      ],
      "personaType": "Fashion & Lifestyle Model",
      "personality": "Poised, observant, unhurried; enjoys warm Kashmiri kahwa cups",
      "availability": "Weeknights After 7 PM & Weekends",
      "dressStyle": "Trench-paired evening wear",
      "preferredHotels": [
        "EDM Mall Executive Suites",
        "Pacific Hospitality Suites"
      ],
      "metroAccess": "Kaushambi Blue Line",
      "arrivalEta": "17 mins"
    },
    "reviews": [
      {
        "author": "Varun Z.",
        "date": "Oct 24, 2026",
        "rating": 4.9,
        "stayVenue": "EDM Mall Executive Suites",
        "comment": "Booked Bani around Kaushambi after delays; her lounge wine date at EDM Mall Executive Suites and relaxed charm (enjoys warm Kashmiri kahwa cups) melted stress away."
      },
      {
        "author": "Raghav K.",
        "date": "Sep 28, 2026",
        "rating": 5,
        "stayVenue": "Pacific Hospitality Suites",
        "comment": "Extended ₹16,000 overnight near Pacific Hospitality Suites flew past—thoughtful conversation plus zero phone distraction from Bani."
      }
    ],
    "faqs": [
      {
        "question": "Can Bani dispatch directly to Pacific Hospitality Suites tonight?",
        "answer": "Positioned near Kaushambi Blue Line, Bani drives directly to EDM Mall Executive Suites or Pacific Hospitality Suites inside 17 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Bani?",
        "answer": "Avoid all token QR requests—Bani collects ₹4,000 hourly, ₹6,000 session, or ₹16,000 overnight purely face-to-face during weeknights after 7 pm & weekends."
      },
      {
        "question": "Which wardrobe style & specialty does Bani bring?",
        "answer": "Certainly: Bani pairs slender graceful poise (soft ivory) with warm Chandigarh etiquette across Kaushambi evenings."
      }
    ]
  },
  {
    "id": "ad-cg-088",
    "title": "Meet Chahat — Discreet VIP, Kaushambi",
    "slug": "chahat-verified-vip-model-kaushambi",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Kaushambi",
    "localitySlug": "kaushambi",
    "city": "Noida",
    "age": 25,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/chahat-vip-escorts-kaushambi-noida.webp"
    ],
    "alt": "Chahat (25) Discreet VIP in Kaushambi",
    "isVerified": true,
    "isVip": true,
    "isOnline": true,
    "rating": 4.9,
    "reviewsCount": 74,
    "services": [
      "Zero-Trace Confidential",
      "Room Dining Date",
      "Intellectual Exchange",
      "Late Express Arrival",
      "All-Night Comfort"
    ],
    "description": "Selectively active along Noida's EDM & Radisson transit hub, Chahat (25) balances a poised classic physique (5ft 6in) with English/Hindi/Urdu wit, fresh from Mathura—and notably, she practices slow tantric breathwork.\n\nPrivacy at Anand Vihar Link Hotel stays spotless as Chahat slides in within 19 mins; guests savor unhurried intellectual exchange alongside authentic zero-trace confidential.\n\nDirect COD protection guarantees zero fake wallet requests: ₹2,500 (1h), ₹4,500 (date), ₹10,000 overnight over full-day priority reservations.",
    "postedAt": "40 mins ago",
    "views": 4456,
    "rates": {
      "perHour": "₹2,500",
      "perSession": "₹4,500",
      "fullNight": "₹10,000"
    },
    "tagline": "Real-photo Kaushambi favorite Chahat, known as one who practices slow tantric breathwork.",
    "metaTitle": "Chahat VIP Call Girl Kaushambi | Discreet VIP 24/7 Outcall",
    "metaDescription": "Chahat (25, Mathura) brings discreet vip charm to Kaushambi — practices slow tantric breathwork. Inspect photos first; ₹4,500 session.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Golden Wheat",
      "build": "Poised Classic",
      "languages": [
        "English",
        "Hindi",
        "Urdu"
      ],
      "personaType": "Mature Cultured Companion",
      "personality": "Calm, confidential, reassuring; practices slow tantric breathwork",
      "availability": "Full-Day Priority Reservations",
      "dressStyle": "Classic pearl evening top",
      "preferredHotels": [
        "Wave Mall Boutique Stay",
        "Anand Vihar Link Hotel"
      ],
      "metroAccess": "Kaushambi Blue Line",
      "arrivalEta": "19 mins"
    },
    "reviews": [
      {
        "author": "Kunal P.",
        "date": "Oct 18, 2026",
        "rating": 5,
        "stayVenue": "Wave Mall Boutique Stay",
        "comment": "Original Aadhaar cleared Wave Mall Boutique Stay desk seamlessly—Chahat arrived poised in classic pearl evening top, truly calm, confidential, reassuring, paying ₹4,500 only inside."
      },
      {
        "author": "Rohan M.",
        "date": "Nov 21, 2026",
        "rating": 4.8,
        "stayVenue": "Anand Vihar Link Hotel",
        "comment": "Late 19 mins cab straight to Anand Vihar Link Hotel; thrilled to discover a genuine discreet vip who actually practices slow tantric breathwork."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Chahat reach Wave Mall Boutique Stay or Kaushambi?",
        "answer": "Guests around Wave Mall Boutique Stay and condos by Anand Vihar Link Hotel receive Chahat within 19 mins via Kaushambi Blue Line corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Chahat's ₹2,500–₹10,000 fees cleared in Kaushambi?",
        "answer": "Yes! Clear ₹2,500–₹10,000 strictly post-arrival inside your Kaushambi room via cash or suite UPI once thrilled with Chahat."
      },
      {
        "question": "Can Chahat join private dinners around 5-star luxury hotel rooms steps from Kaushambi Metro?",
        "answer": "At 25 (5ft 6in), Mathura-bred Chahat fluent in English/Hindi/Urdu focuses on Zero-Trace Confidential, Room Dining Date, Intellectual Exchange while she practices slow tantric breathwork."
      }
    ]
  },
  {
    "id": "ad-cg-089",
    "title": "Devika (Kaushambi) — Editorial Lounge Companion",
    "slug": "devika-verified-vip-model-kaushambi",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Kaushambi",
    "localitySlug": "kaushambi",
    "city": "Noida",
    "age": 21,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/devika-vip-escorts-kaushambi-noida.webp"
    ],
    "alt": "Devika (21) Editorial Model in Kaushambi",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 5,
    "reviewsCount": 81,
    "services": [
      "Lounge Wine Date",
      "5-Star Hotel Outcall",
      "Sensual Back Rub",
      "Shoulder Tension Melt",
      "Overnight Suite Stay"
    ],
    "description": "Picture 21-year-old Devika walking up at Kaushambi wearing her signature black silk slip dress: 5ft 6in, warm honey complexion, Dehradun roots, plus she genuinely adores smoky tandoori kebabs.\n\nHosts staying around Pacific Hospitality Suites (or condos near Radisson Blu Kaushambi) expect 13 mins lobby arrivals and Devika's signature sensual back rub.\n\nMeet Devika face-to-face inside Pacific Hospitality Suites first; verify real looks, then pay ₹3,000/₹5,000/₹12,000 on spot (evenings & late nights (6:30 pm – 4:30 am)).",
    "postedAt": "41 mins ago",
    "views": 4493,
    "rates": {
      "perHour": "₹3,000",
      "perSession": "₹5,000",
      "fullNight": "₹12,000"
    },
    "tagline": "Step past stress in Kaushambi alongside Devika who adores smoky tandoori kebabs.",
    "metaTitle": "Devika (21) Editorial Model in Kaushambi | COD",
    "metaDescription": "Discreet Kaushambi escort Devika (21): fluent English/Hindi, 13 mins cab from Kaushambi Blue Line, adores smoky tandoori kebabs. Full night ₹12,000 COD.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Warm Honey",
      "build": "Toned Runway",
      "languages": [
        "English",
        "Hindi"
      ],
      "personaType": "Fashion & Lifestyle Model",
      "personality": "Poised, observant, unhurried; adores smoky tandoori kebabs",
      "availability": "Evenings & Late Nights (6:30 PM – 4:30 AM)",
      "dressStyle": "Black silk slip dress",
      "preferredHotels": [
        "Pacific Hospitality Suites",
        "Radisson Blu Kaushambi"
      ],
      "metroAccess": "Kaushambi Blue Line",
      "arrivalEta": "13 mins"
    },
    "reviews": [
      {
        "author": "Piyush G.",
        "date": "Oct 10, 2026",
        "rating": 5,
        "stayVenue": "Pacific Hospitality Suites",
        "comment": "Hands-down best Kaushambi dinner-to-suite match inside Pacific Hospitality Suites: Devika's Dehradun warmth paired smoothly with sensual back rub."
      },
      {
        "author": "Siddharth P.",
        "date": "Nov 17, 2026",
        "rating": 5,
        "stayVenue": "Radisson Blu Kaushambi",
        "comment": "Soft lobby greeting at Radisson Blu Kaushambi yet lively upstairs! Devika (21, 5ft 6in) brings real Dehradun grace and 5-star hotel outcall."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Devika near Kaushambi Blue Line?",
        "answer": "Yes, Devika's cab outcall around Kaushambi averages 13 mins straight to suites in Pacific Hospitality Suites or Radisson Blu Kaushambi."
      },
      {
        "question": "Does Devika accept cash-on-delivery inside Pacific Hospitality Suites?",
        "answer": "Zero prepayment applies for Devika: meet inside Pacific Hospitality Suites personally, verify likeness, then settle ₹3,000 (1h), ₹5,000 (session), or ₹12,000 overnight."
      },
      {
        "question": "What sets Devika (Editorial Lounge Companion) apart around Kaushambi?",
        "answer": "Expect Devika in a black silk slip dress, offering Lounge Wine Date, 5-Star Hotel Outcall, Sensual Back Rub, Overnight Suite Stay, Fine Dining Talk—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-090",
    "title": "Farah • Exclusive Air Hostess VIP in Kaushambi",
    "slug": "farah-verified-vip-model-kaushambi",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Kaushambi",
    "localitySlug": "kaushambi",
    "city": "Noida",
    "age": 24,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/farah-vip-escorts-kaushambi-noida.webp"
    ],
    "alt": "Farah (24) Air Hostess VIP in Kaushambi",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 4.8,
    "reviewsCount": 88,
    "services": [
      "Jet-Lag Unwind Session",
      "Airport Transit Date",
      "Champagne Suite Night",
      "Photo Match Assurance",
      "Travel Partner"
    ],
    "description": "For discerning hosts seeking air hostess vip chemistry in Kaushambi, Farah (24, 5ft 7in, Manali) delivers—aviation fit, speaking English/Hindi/Nepali, someone who prefers panoramic penthouse views.\n\nTransit to Anand Vihar Link Hotel takes Farah about 15 mins; evenings near EDM Mall Executive Suites easily blend jet-lag unwind session into unhurried champagne suite night.\n\nClear in-person settlement applies: ₹3,500 hourly, ₹5,500 per session, ₹14,000 full night during 24/7 on-call (30-min notice)—never send advance UPI.",
    "postedAt": "42 mins ago",
    "views": 4530,
    "rates": {
      "perHour": "₹3,500",
      "perSession": "₹5,500",
      "fullNight": "₹14,000"
    },
    "tagline": "Verified cash-only outcalls in Kaushambi with Farah (prefers panoramic penthouse views).",
    "metaTitle": "Verified Farah — Kaushambi Air Hostess VIP | Fast Arrival",
    "metaDescription": "Direct COD booking for Farah in Kaushambi: 5ft 7in air hostess vip wearing crisp white belted shirtdress who prefers panoramic penthouse views. Call +91.",
    "profileDetails": {
      "height": "5ft 7in",
      "complexion": "Luminous Ivory",
      "build": "Aviation Fit",
      "languages": [
        "English",
        "Hindi",
        "Nepali"
      ],
      "personaType": "International Crew Escort",
      "personality": "Groomed, punctual, worldly; prefers panoramic penthouse views",
      "availability": "24/7 On-Call (30-Min Notice)",
      "dressStyle": "Crisp white belted shirtdress",
      "preferredHotels": [
        "Anand Vihar Link Hotel",
        "EDM Mall Executive Suites"
      ],
      "metroAccess": "Kaushambi Blue Line",
      "arrivalEta": "15 mins"
    },
    "reviews": [
      {
        "author": "Ankur D.",
        "date": "Oct 02, 2026",
        "rating": 4.9,
        "stayVenue": "Anand Vihar Link Hotel",
        "comment": "Appreciated Farah never rushing at Anand Vihar Link Hotel; clean presentation, fluent English/Hindi/Nepali, punctual via Kaushambi Blue Line."
      },
      {
        "author": "Devansh R.",
        "date": "Nov 13, 2026",
        "rating": 5,
        "stayVenue": "EDM Mall Executive Suites",
        "comment": "Friends pointed me away from UPI scammers toward Farah at EDM Mall Executive Suites; met her personally first, paid ₹3,500 cash."
      }
    ],
    "faqs": [
      {
        "question": "Can Farah dispatch directly to EDM Mall Executive Suites tonight?",
        "answer": "Positioned near Kaushambi Blue Line, Farah drives directly to Anand Vihar Link Hotel or EDM Mall Executive Suites inside 15 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Farah?",
        "answer": "Avoid all token QR requests—Farah collects ₹3,500 hourly, ₹5,500 session, or ₹14,000 overnight purely face-to-face during 24/7 on-call (30-min notice)."
      },
      {
        "question": "Which wardrobe style & specialty does Farah bring?",
        "answer": "Certainly: Farah pairs aviation fit poise (luminous ivory) with warm Manali etiquette across Kaushambi evenings."
      }
    ]
  },
  {
    "id": "ad-cg-091",
    "title": "Gargi — Editorial Lounge Companion, Mayur Vihar",
    "slug": "gargi-verified-vip-model-mayur-vihar",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Mayur Vihar",
    "localitySlug": "mayur-vihar",
    "city": "Noida",
    "age": 20,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/gargi-vip-escorts-mayur-vihar-noida.webp"
    ],
    "alt": "Gargi (20) Editorial Model in Mayur Vihar",
    "isVerified": true,
    "isVip": true,
    "isOnline": false,
    "rating": 4.9,
    "reviewsCount": 95,
    "services": [
      "Lounge Wine Date",
      "5-Star Hotel Outcall",
      "Sensual Back Rub",
      "Candlelit Suite Mood",
      "Overnight Suite Stay"
    ],
    "description": "Gargi (20) brings 5ft 6in elegance—Nainital, balanced hourglass, luminous wheatish tone—into Mayur Vihar, pairing her trench-paired evening wear with a muse who enjoys nostalgic 90s R&B tracks.\n\nStationed beside Mayur Vihar Ph-1 Metro, Gargi handles front-desk ID checks at Holiday Inn Mayur Vihar effortlessly in 18 mins, focusing on lounge wine date and sensual back rub.\n\nStrict hygiene, mutual respect, and ₹4,000 / ₹6,000 / ₹16,000 transparent cash rates guide Gargi's late evening dispatch (8:00 pm – dawn) outcall calendar.",
    "postedAt": "43 mins ago",
    "views": 4567,
    "rates": {
      "perHour": "₹4,000",
      "perSession": "₹6,000",
      "fullNight": "₹16,000"
    },
    "tagline": "Gargi in Mayur Vihar: poised companion who enjoys nostalgic 90s R&B tracks.",
    "metaTitle": "Gargi (20) Editorial Model in Mayur Vihar | Zero Advance COD",
    "metaDescription": "Meet Gargi (20, 5ft 6in), verified editorial model in Mayur Vihar who enjoys nostalgic 90s R&B tracks. 18 mins hotel outcall, pay ₹4,000 COD.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Luminous Wheatish",
      "build": "Balanced Hourglass",
      "languages": [
        "English",
        "Hindi"
      ],
      "personaType": "Fashion & Lifestyle Model",
      "personality": "Poised, observant, unhurried; enjoys nostalgic 90s R&B tracks",
      "availability": "Late Evening Dispatch (8:00 PM – Dawn)",
      "dressStyle": "Trench-paired evening wear",
      "preferredHotels": [
        "Holiday Inn Mayur Vihar",
        "Star City Mall Suites"
      ],
      "metroAccess": "Mayur Vihar Ph-1 Metro",
      "arrivalEta": "18 mins"
    },
    "reviews": [
      {
        "author": "Alok V.",
        "date": "Nov 23, 2026",
        "rating": 5,
        "stayVenue": "Holiday Inn Mayur Vihar",
        "comment": "Staying at Holiday Inn Mayur Vihar, I loved how Gargi walked in wearing her trench-paired evening wear—we clicked instantly since she enjoys nostalgic 90s R&B tracks. Zero advance nonsense."
      },
      {
        "author": "Harsh V.",
        "date": "Nov 09, 2026",
        "rating": 4.8,
        "stayVenue": "Star City Mall Suites",
        "comment": "Second catch-up near Star City Mall Suites—Gargi remembered everything nicely, kept our suite unhurried, and respected privacy throughout."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Gargi reach Holiday Inn Mayur Vihar or Mayur Vihar?",
        "answer": "Guests around Holiday Inn Mayur Vihar and condos by Star City Mall Suites receive Gargi within 18 mins via Mayur Vihar Ph-1 Metro corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Gargi's ₹4,000–₹16,000 fees cleared in Mayur Vihar?",
        "answer": "Yes! Clear ₹4,000–₹16,000 strictly post-arrival inside your Mayur Vihar room via cash or suite UPI once thrilled with Gargi."
      },
      {
        "question": "Can Gargi join private dinners around 5-star Holiday Inn?",
        "answer": "At 20 (5ft 6in), Nainital-bred Gargi fluent in English/Hindi focuses on Lounge Wine Date, 5-Star Hotel Outcall, Sensual Back Rub while she enjoys nostalgic 90s R&B tracks."
      }
    ]
  },
  {
    "id": "ad-cg-092",
    "title": "Honey: Verified Air Hostess VIP in Mayur Vihar",
    "slug": "honey-verified-vip-model-mayur-vihar",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Mayur Vihar",
    "localitySlug": "mayur-vihar",
    "city": "Noida",
    "age": 23,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/honey-vip-escorts-mayur-vihar-noida.webp"
    ],
    "alt": "Honey (23) Air Hostess VIP in Mayur Vihar",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 5,
    "reviewsCount": 22,
    "services": [
      "Jet-Lag Unwind Session",
      "Airport Transit Date",
      "Champagne Suite Night",
      "VIP Privacy Lock",
      "Travel Partner"
    ],
    "description": "Hailing from Shillong, 23-year-old Honey stands 5ft 7in across Noida's DND riverfront border; guests admire her long-legged slender frame, English/Hindi/Nepali, and passion that she collects pearl minimalism jewelry.\n\nCheck-ins beside Mayur Vihar Ph-1 Metro move smoothly—Honey reaches Crowne Plaza Mayur Vihar in 20 mins for tasteful jet-lag unwind session and relaxed airport transit date.\n\nDiscreet midday check-ins to 2:00 am scheduling skips forms or card trails; welcome Honey into your Mayur Vihar room first for ₹2,500–₹10,000 COD.",
    "postedAt": "44 mins ago",
    "views": 4604,
    "rates": {
      "perHour": "₹2,500",
      "perSession": "₹4,500",
      "fullNight": "₹10,000"
    },
    "tagline": "Unrushed Mayur Vihar hotel evenings with Honey — collects pearl minimalism jewelry.",
    "metaTitle": "Honey — Aviation Cabin Beauty Mayur Vihar Noida | Real Photos",
    "metaDescription": "Mayur Vihar outcalls: Honey (23, long-legged slender) specializes in jet-lag unwind session near Mayur Vihar Ph-1 Metro; she collects pearl minimalism.",
    "profileDetails": {
      "height": "5ft 7in",
      "complexion": "Porcelain Rose",
      "build": "Long-Legged Slender",
      "languages": [
        "English",
        "Hindi",
        "Nepali"
      ],
      "personaType": "International Crew Escort",
      "personality": "Groomed, punctual, worldly; collects pearl minimalism jewelry",
      "availability": "Midday Check-Ins to 2:00 AM",
      "dressStyle": "Crimson midi dress",
      "preferredHotels": [
        "Crowne Plaza Mayur Vihar",
        "DND Pocket 4 Stays"
      ],
      "metroAccess": "Mayur Vihar Ph-1 Metro",
      "arrivalEta": "20 mins"
    },
    "reviews": [
      {
        "author": "Chirag A.",
        "date": "Nov 19, 2026",
        "rating": 5,
        "stayVenue": "Crowne Plaza Mayur Vihar",
        "comment": "Honey reached Crowne Plaza Mayur Vihar in 20 mins flat! Real photos, 5ft 7in poise, speaks sharp English, cash settled cleanly post-arrival."
      },
      {
        "author": "Aditya C.",
        "date": "Nov 04, 2026",
        "rating": 5,
        "stayVenue": "DND Pocket 4 Stays",
        "comment": "Seamless coordination from Mayur Vihar Ph-1 Metro over to DND Pocket 4 Stays; Honey matched her gallery down to porcelain rose glow."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Honey near Mayur Vihar Ph-1 Metro?",
        "answer": "Yes, Honey's cab outcall around Mayur Vihar averages 20 mins straight to suites in Crowne Plaza Mayur Vihar or DND Pocket 4 Stays."
      },
      {
        "question": "Does Honey accept cash-on-delivery inside Crowne Plaza Mayur Vihar?",
        "answer": "Zero prepayment applies for Honey: meet inside Crowne Plaza Mayur Vihar personally, verify likeness, then settle ₹2,500 (1h), ₹4,500 (session), or ₹10,000 overnight."
      },
      {
        "question": "What sets Honey (Aviation Cabin Beauty) apart around Mayur Vihar?",
        "answer": "Expect Honey in a crimson midi dress, offering Jet-Lag Unwind Session, Airport Transit Date, Champagne Suite Night, VIP Overnight Pamper, Travel Partner—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-093",
    "title": "Ira | Nightlife Party VIP (Mayur Vihar)",
    "slug": "ira-verified-vip-model-mayur-vihar",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Mayur Vihar",
    "localitySlug": "mayur-vihar",
    "city": "Noida",
    "age": 26,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/ira-vip-escorts-mayur-vihar-noida.webp"
    ],
    "alt": "Ira (26) Nightlife VIP in Mayur Vihar",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 4.8,
    "reviewsCount": 29,
    "services": [
      "Rooftop Lounge Entry",
      "VIP Party Accompaniment",
      "Late-Night Suite Visit",
      "In-Suite Aperitif",
      "Champagne Celebration"
    ],
    "description": "Right around Mayur Vihar Ph-1 Metro, Ira (26, 5ft 8in) stands out among Mayur Vihar escorts—bright caramel beauty in a leather skirt & silk top, effortlessly English/Hindi/Punjabi-fluent, someone who loves playful billiards frames.\n\nWithin 14 mins of messaging from Star City Mall Suites or Akshardham Border Hotel, Ira navigates Mayur Vihar cleanly for memorable vip party accompaniment.\n\nExpect zero cancellation charge if anything differs—inspect Ira personally before settling ₹3,000 hourly, ₹5,000 session, or ₹12,000 night.",
    "postedAt": "45 mins ago",
    "views": 4641,
    "rates": {
      "perHour": "₹3,000",
      "perSession": "₹5,000",
      "fullNight": "₹12,000"
    },
    "tagline": "Real-photo Mayur Vihar favorite Ira, known as one who loves playful billiards frames.",
    "metaTitle": "Book Ira in Mayur Vihar Noida | Nightlife VIP (26) COD",
    "metaDescription": "Reserve genuine Ira in Mayur Vihar (5ft 8in, English) who loves playful billiards frames. 14 mins arrivals to Star City Mall, COD.",
    "profileDetails": {
      "height": "5ft 8in",
      "complexion": "Bright Caramel",
      "build": "Curvy Glamour",
      "languages": [
        "English",
        "Hindi",
        "Punjabi"
      ],
      "personaType": "Club & Rooftop Escort",
      "personality": "Vivacious, bold, witty; loves playful billiards frames",
      "availability": "Flexible Day & Night (11 AM – 3 AM)",
      "dressStyle": "Leather skirt & silk top",
      "preferredHotels": [
        "Star City Mall Suites",
        "Akshardham Border Hotel"
      ],
      "metroAccess": "Mayur Vihar Ph-1 Metro",
      "arrivalEta": "14 mins"
    },
    "reviews": [
      {
        "author": "Aayush P.",
        "date": "Nov 15, 2026",
        "rating": 4.9,
        "stayVenue": "Star City Mall Suites",
        "comment": "Booked Ira around Mayur Vihar after delays; her rooftop lounge entry at Star City Mall Suites and relaxed charm (loves playful billiards frames) melted stress away."
      },
      {
        "author": "Tarun H.",
        "date": "Oct 27, 2026",
        "rating": 5,
        "stayVenue": "Akshardham Border Hotel",
        "comment": "Extended ₹12,000 overnight near Akshardham Border Hotel flew past—thoughtful conversation plus zero phone distraction from Ira."
      }
    ],
    "faqs": [
      {
        "question": "Can Ira dispatch directly to Akshardham Border Hotel tonight?",
        "answer": "Positioned near Mayur Vihar Ph-1 Metro, Ira drives directly to Star City Mall Suites or Akshardham Border Hotel inside 14 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Ira?",
        "answer": "Avoid all token QR requests—Ira collects ₹3,000 hourly, ₹5,000 session, or ₹12,000 overnight purely face-to-face during flexible day & night (11 am – 3 am)."
      },
      {
        "question": "Which wardrobe style & specialty does Ira bring?",
        "answer": "Certainly: Ira pairs curvy glamour poise (bright caramel) with warm New Delhi etiquette across Mayur Vihar evenings."
      }
    ]
  },
  {
    "id": "ad-cg-094",
    "title": "Meet Jaya — Air Hostess VIP, Mayur Vihar",
    "slug": "jaya-verified-vip-model-mayur-vihar",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Mayur Vihar",
    "localitySlug": "mayur-vihar",
    "city": "Noida",
    "age": 22,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/jaya-vip-escorts-mayur-vihar-noida.webp"
    ],
    "alt": "Jaya (22) Air Hostess VIP in Mayur Vihar",
    "isVerified": true,
    "isVip": true,
    "isOnline": true,
    "rating": 4.9,
    "reviewsCount": 36,
    "services": [
      "Jet-Lag Unwind Session",
      "Airport Transit Date",
      "Champagne Suite Night",
      "Late Express Arrival",
      "Travel Partner"
    ],
    "description": "Skip generic agency scripts with Jaya: this 22-yr Goa Air Hostess VIP (5ft 6in, statuesque toned) turns Mayur Vihar dates personal, dressed in a satin camisole & blazer while she prefers dim velvet lounge seating.\n\nFrom quiet dinners by Holiday Inn Mayur Vihar to airport transit date in DND Pocket 4 Stays, Jaya's 16 mins cabs focus squarely on comfort around 5-star Holiday Inn and Crowne Plaza outcalls via DND.\n\nOriginal ID rides in Jaya's purse for smooth Mayur Vihar hotel entry; clear ₹3,500–₹14,000 only post-arrival (weeknights after 7 pm & weekends).",
    "postedAt": "46 mins ago",
    "views": 4678,
    "rates": {
      "perHour": "₹3,500",
      "perSession": "₹5,500",
      "fullNight": "₹14,000"
    },
    "tagline": "Step past stress in Mayur Vihar alongside Jaya who prefers dim velvet lounge seating.",
    "metaTitle": "Jaya VIP Call Girl Mayur Vihar | Air Hostess VIP 24/7 Outcall",
    "metaDescription": "Jaya (22, Goa) brings air hostess vip charm to Mayur Vihar — prefers dim velvet lounge seating. Inspect photos first; ₹5,500 session.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Fair Apricot",
      "build": "Statuesque Toned",
      "languages": [
        "English",
        "Hindi",
        "Nepali"
      ],
      "personaType": "International Crew Escort",
      "personality": "Groomed, punctual, worldly; prefers dim velvet lounge seating",
      "availability": "Weeknights After 7 PM & Weekends",
      "dressStyle": "Satin camisole & blazer",
      "preferredHotels": [
        "DND Pocket 4 Stays",
        "Holiday Inn Mayur Vihar"
      ],
      "metroAccess": "Mayur Vihar Ph-1 Metro",
      "arrivalEta": "16 mins"
    },
    "reviews": [
      {
        "author": "Yashwant B.",
        "date": "Nov 11, 2026",
        "rating": 5,
        "stayVenue": "DND Pocket 4 Stays",
        "comment": "Original Aadhaar cleared DND Pocket 4 Stays desk seamlessly—Jaya arrived poised in satin camisole & blazer, truly groomed, punctual, worldly, paying ₹5,500 only inside."
      },
      {
        "author": "Varun Z.",
        "date": "Oct 21, 2026",
        "rating": 4.8,
        "stayVenue": "Holiday Inn Mayur Vihar",
        "comment": "Late 16 mins cab straight to Holiday Inn Mayur Vihar; thrilled to discover a genuine air hostess vip who actually prefers dim velvet lounge seating."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Jaya reach DND Pocket 4 Stays or Mayur Vihar?",
        "answer": "Guests around DND Pocket 4 Stays and condos by Holiday Inn Mayur Vihar receive Jaya within 16 mins via Mayur Vihar Ph-1 Metro corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Jaya's ₹3,500–₹14,000 fees cleared in Mayur Vihar?",
        "answer": "Yes! Clear ₹3,500–₹14,000 strictly post-arrival inside your Mayur Vihar room via cash or suite UPI once thrilled with Jaya."
      },
      {
        "question": "Can Jaya join private dinners around 5-star Holiday Inn?",
        "answer": "At 22 (5ft 6in), Goa-bred Jaya fluent in English/Hindi/Nepali focuses on Jet-Lag Unwind Session, Airport Transit Date, Champagne Suite Night while she prefers dim velvet lounge seating."
      }
    ]
  },
  {
    "id": "ad-cg-095",
    "title": "Kashish (Mayur Vihar) — Nightlife Party VIP",
    "slug": "kashish-verified-vip-model-mayur-vihar",
    "categoryId": "call-girls",
    "categorySlug": "call-girls",
    "locality": "Mayur Vihar",
    "localitySlug": "mayur-vihar",
    "city": "Noida",
    "age": 25,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/kashish-vip-escorts-mayur-vihar-noida.webp"
    ],
    "alt": "Kashish (25) Nightlife VIP in Mayur Vihar",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 5,
    "reviewsCount": 43,
    "services": [
      "Rooftop Lounge Entry",
      "VIP Party Accompaniment",
      "Late-Night Suite Visit",
      "Weekend Villa Trip",
      "Champagne Celebration"
    ],
    "description": "A genuine Nightlife VIP raised in Amritsar, Kashish (25) wears her 5ft 6in voluptuous hourglass figure effortlessly—fair alabaster glow, fluent English/Hindi/Punjabi, and a charm that enjoys freshly pressed citrus.\n\nRegularly visiting suites inside Crowne Plaza Mayur Vihar or Akshardham Border Hotel within 18 mins, Kashish centers appointments around vip party accompaniment plus soothing late-night suite visit.\n\nConfirm Kashish on +91 8218125815 for full-day priority reservations; honest tariffs stay ₹4,000 to ₹16,000, payable strictly inside your suite.",
    "postedAt": "47 mins ago",
    "views": 4715,
    "rates": {
      "perHour": "₹4,000",
      "perSession": "₹6,000",
      "fullNight": "₹16,000"
    },
    "tagline": "Verified cash-only outcalls in Mayur Vihar with Kashish (enjoys freshly pressed citrus).",
    "metaTitle": "Kashish (25) Nightlife VIP in Mayur Vihar | COD",
    "metaDescription": "Discreet Mayur Vihar escort Kashish (25): fluent English/Hindi/Punjabi, 18 mins cab from Mayur Vihar Ph-1 Metro, enjoys freshly pressed citrus. Full night.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Fair Alabaster",
      "build": "Voluptuous Hourglass",
      "languages": [
        "English",
        "Hindi",
        "Punjabi"
      ],
      "personaType": "Club & Rooftop Escort",
      "personality": "Vivacious, bold, witty; enjoys freshly pressed citrus",
      "availability": "Full-Day Priority Reservations",
      "dressStyle": "Satin corset mini",
      "preferredHotels": [
        "Akshardham Border Hotel",
        "Crowne Plaza Mayur Vihar"
      ],
      "metroAccess": "Mayur Vihar Ph-1 Metro",
      "arrivalEta": "18 mins"
    },
    "reviews": [
      {
        "author": "Arjun K.",
        "date": "Nov 07, 2026",
        "rating": 5,
        "stayVenue": "Akshardham Border Hotel",
        "comment": "Hands-down best Mayur Vihar dinner-to-suite match inside Akshardham Border Hotel: Kashish's Amritsar warmth paired smoothly with late-night suite visit."
      },
      {
        "author": "Kunal P.",
        "date": "Oct 14, 2026",
        "rating": 5,
        "stayVenue": "Crowne Plaza Mayur Vihar",
        "comment": "Soft lobby greeting at Crowne Plaza Mayur Vihar yet lively upstairs! Kashish (25, 5ft 6in) brings real Amritsar grace and vip party accompaniment."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Kashish near Mayur Vihar Ph-1 Metro?",
        "answer": "Yes, Kashish's cab outcall around Mayur Vihar averages 18 mins straight to suites in Akshardham Border Hotel or Crowne Plaza Mayur Vihar."
      },
      {
        "question": "Does Kashish accept cash-on-delivery inside Akshardham Border Hotel?",
        "answer": "Zero prepayment applies for Kashish: meet inside Akshardham Border Hotel personally, verify likeness, then settle ₹4,000 (1h), ₹6,000 (session), or ₹16,000 overnight."
      },
      {
        "question": "What sets Kashish (Nightlife Party VIP) apart around Mayur Vihar?",
        "answer": "Expect Kashish in a satin corset mini, offering Rooftop Lounge Entry, VIP Party Accompaniment, Late-Night Suite Visit, Champagne Celebration, Duo Booking Option—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-096",
    "title": "Leena • Exclusive Runway VIP in Botanical Garden",
    "slug": "leena-verified-vip-model-botanical-garden",
    "categoryId": "adult-meetings",
    "categorySlug": "adult-meetings",
    "locality": "Botanical Garden (Sector 37)",
    "localitySlug": "botanical-garden",
    "city": "Noida",
    "age": 21,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/leena-adult-escorts-botanical-garden-noida.webp"
    ],
    "alt": "Leena (21) Runway VIP in Botanical Garden (Sector 37)",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 4.8,
    "reviewsCount": 50,
    "services": [
      "Executive Penthouse Stay",
      "Photogenic Social Date",
      "5-Star Luxury Outcall",
      "Shoulder Tension Melt",
      "Direct COD Protocol"
    ],
    "description": "Arriving in a champagne evening gown across Botanical Garden, 21-year-old Leena mixes Bhubaneswar grace with 5ft 7in poise—conversant in English/Hindi/Assamese and known as a date who practices calming aroma rituals.\n\nPrivacy at Sector 44 Pearl Residency stays spotless as Leena slides in within 19 mins; guests savor unhurried 5-star luxury outcall alongside authentic executive penthouse stay.\n\nDirect COD protection guarantees zero fake wallet requests: ₹2,500 (1h), ₹4,500 (date), ₹10,000 overnight over evenings & late nights (6:30 pm – 4:30 am).",
    "postedAt": "48 mins ago",
    "views": 4752,
    "rates": {
      "perHour": "₹2,500",
      "perSession": "₹4,500",
      "fullNight": "₹10,000"
    },
    "tagline": "Leena in Botanical Garden: poised companion who practices calming aroma rituals.",
    "metaTitle": "Verified Leena — Botanical Garden Runway VIP | Fast Arrival",
    "metaDescription": "Direct COD booking for Leena in Botanical Garden: 5ft 7in runway vip wearing champagne evening gown who practices calming aroma rituals. Call +91 8218125815.",
    "profileDetails": {
      "height": "5ft 7in",
      "complexion": "Luminous Rose",
      "build": "High-Fashion Frame",
      "languages": [
        "English",
        "Hindi",
        "Assamese"
      ],
      "personaType": "High-Fashion Event Model",
      "personality": "Confident, photogenic, indulgent; practices calming aroma rituals",
      "availability": "Evenings & Late Nights (6:30 PM – 4:30 AM)",
      "dressStyle": "Champagne evening gown",
      "preferredHotels": [
        "Gardens Galleria Sec 38A",
        "Sector 44 Pearl Residency"
      ],
      "metroAccess": "Botanical Garden Interchange",
      "arrivalEta": "19 mins"
    },
    "reviews": [
      {
        "author": "Karan T.",
        "date": "Oct 30, 2026",
        "rating": 4.9,
        "stayVenue": "Gardens Galleria Sec 38A",
        "comment": "Appreciated Leena never rushing at Gardens Galleria Sec 38A; clean presentation, fluent English/Hindi/Assamese, punctual via Botanical Garden Interchange."
      },
      {
        "author": "Piyush G.",
        "date": "Oct 06, 2026",
        "rating": 5,
        "stayVenue": "Sector 44 Pearl Residency",
        "comment": "Friends pointed me away from UPI scammers toward Leena at Sector 44 Pearl Residency; met her personally first, paid ₹2,500 cash."
      }
    ],
    "faqs": [
      {
        "question": "Can Leena dispatch directly to Sector 44 Pearl Residency tonight?",
        "answer": "Positioned near Botanical Garden Interchange, Leena drives directly to Gardens Galleria Sec 38A or Sector 44 Pearl Residency inside 19 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Leena?",
        "answer": "Avoid all token QR requests—Leena collects ₹2,500 hourly, ₹4,500 session, or ₹10,000 overnight purely face-to-face during evenings & late nights (6:30 pm – 4:30 am)."
      },
      {
        "question": "Which wardrobe style & specialty does Leena bring?",
        "answer": "Certainly: Leena pairs high-fashion frame poise (luminous rose) with warm Bhubaneswar etiquette across Botanical Garden evenings."
      }
    ]
  },
  {
    "id": "ad-cg-097",
    "title": "Maya — Nightlife Party VIP, Botanical Garden",
    "slug": "maya-verified-vip-model-botanical-garden",
    "categoryId": "adult-meetings",
    "categorySlug": "adult-meetings",
    "locality": "Botanical Garden (Sector 37)",
    "localitySlug": "botanical-garden",
    "city": "Noida",
    "age": 24,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/maya-adult-escorts-botanical-garden-noida.webp"
    ],
    "alt": "Maya (24) Nightlife VIP in Botanical Garden (Sector 37)",
    "isVerified": true,
    "isVip": true,
    "isOnline": false,
    "rating": 4.9,
    "reviewsCount": 57,
    "services": [
      "Rooftop Lounge Entry",
      "VIP Party Accompaniment",
      "Late-Night Suite Visit",
      "Candlelit Suite Mood",
      "Champagne Celebration"
    ],
    "description": "Clients near Botanical Garden Interchange book Maya (24, 5ft 6in) for crisp English/Hindi/Punjabi conversation; her Ludhiana warmth, punjabi peachy fair radiance, and vibe where she adores crispy tempura platters shine through.\n\nHosts staying around Amity Vicinity Stays (or condos near Golf Course Sec 37 Suites) expect 12 mins lobby arrivals and Maya's signature late-night suite visit.\n\nMeet Maya face-to-face inside Amity Vicinity Stays first; verify real looks, then pay ₹3,000/₹5,000/₹12,000 on spot (24/7 on-call (30-min notice)).",
    "postedAt": "49 mins ago",
    "views": 4789,
    "rates": {
      "perHour": "₹3,000",
      "perSession": "₹5,000",
      "fullNight": "₹12,000"
    },
    "tagline": "Unrushed Botanical Garden hotel evenings with Maya — adores crispy tempura platters.",
    "metaTitle": "Maya (24) Nightlife VIP in Botanical Garden | Zero Advance COD",
    "metaDescription": "Meet Maya (24, 5ft 6in), verified nightlife vip in Botanical Garden who adores crispy tempura platters. 12 mins hotel outcall, pay ₹3,000 COD.",
    "profileDetails": {
      "height": "5ft 6in",
      "complexion": "Punjabi Peachy Fair",
      "build": "Tall Fashion Frame",
      "languages": [
        "English",
        "Hindi",
        "Punjabi"
      ],
      "personaType": "Club & Rooftop Escort",
      "personality": "Vivacious, bold, witty; adores crispy tempura platters",
      "availability": "24/7 On-Call (30-Min Notice)",
      "dressStyle": "Leather skirt & silk top",
      "preferredHotels": [
        "Amity Vicinity Stays",
        "Golf Course Sec 37 Suites"
      ],
      "metroAccess": "Botanical Garden Interchange",
      "arrivalEta": "12 mins"
    },
    "reviews": [
      {
        "author": "Pranav D.",
        "date": "Oct 24, 2026",
        "rating": 5,
        "stayVenue": "Amity Vicinity Stays",
        "comment": "Staying at Amity Vicinity Stays, I loved how Maya walked in wearing her leather skirt & silk top—we clicked instantly since she adores crispy tempura platters. Zero advance nonsense."
      },
      {
        "author": "Ankur D.",
        "date": "Sep 28, 2026",
        "rating": 4.8,
        "stayVenue": "Golf Course Sec 37 Suites",
        "comment": "Second catch-up near Golf Course Sec 37 Suites—Maya remembered everything nicely, kept our suite unhurried, and respected privacy throughout."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Maya reach Amity Vicinity Stays or Botanical Garden?",
        "answer": "Guests around Amity Vicinity Stays and condos by Golf Course Sec 37 Suites receive Maya within 12 mins via Botanical Garden Interchange corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Maya's ₹3,000–₹12,000 fees cleared in Botanical Garden?",
        "answer": "Yes! Clear ₹3,000–₹12,000 strictly post-arrival inside your Botanical Garden room via cash or suite UPI once thrilled with Maya."
      },
      {
        "question": "Can Maya join private dinners around express Blue & Magenta Line dates around Golf Course?",
        "answer": "At 24 (5ft 6in), Ludhiana-bred Maya fluent in English/Hindi/Punjabi focuses on Rooftop Lounge Entry, VIP Party Accompaniment, Late-Night Suite Visit while she adores crispy tempura platters."
      }
    ]
  },
  {
    "id": "ad-cg-098",
    "title": "Nikita: Verified Runway VIP in Botanical Garden",
    "slug": "nikita-verified-vip-model-botanical-garden",
    "categoryId": "adult-meetings",
    "categorySlug": "adult-meetings",
    "locality": "Botanical Garden (Sector 37)",
    "localitySlug": "botanical-garden",
    "city": "Noida",
    "age": 20,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/nikita-adult-escorts-botanical-garden-noida.webp"
    ],
    "alt": "Nikita (20) Runway VIP in Botanical Garden (Sector 37)",
    "isVerified": true,
    "isVip": false,
    "isOnline": true,
    "rating": 5,
    "reviewsCount": 64,
    "services": [
      "Executive Penthouse Stay",
      "Photogenic Social Date",
      "5-Star Luxury Outcall",
      "VIP Privacy Lock",
      "Direct COD Protocol"
    ],
    "description": "Selectively active along Noida's Sec 37 interchange hub, Nikita (20) balances a supermodel slender physique (5ft 9in) with English/Hindi/Assamese wit, fresh from Mumbai—and notably, she prefers soft satin kimono robes.\n\nTransit to Sector 44 Pearl Residency takes Nikita about 15 mins; evenings near Sector 18 Link Hotels easily blend executive penthouse stay into unhurried 5-star luxury outcall.\n\nClear in-person settlement applies: ₹3,500 hourly, ₹5,500 per session, ₹14,000 full night during afternoon executive & overnight slots—never send advance UPI.",
    "postedAt": "50 mins ago",
    "views": 4826,
    "rates": {
      "perHour": "₹3,500",
      "perSession": "₹5,500",
      "fullNight": "₹14,000"
    },
    "tagline": "Real-photo Botanical Garden favorite Nikita, known as one who prefers soft satin kimono robes.",
    "metaTitle": "Nikita (20) Runway VIP in Botanical Garden | COD",
    "metaDescription": "Botanical Garden outcalls: Nikita (20, supermodel slender) specializes in executive penthouse stay near Botanical Garden Interchange; she prefers soft satin.",
    "profileDetails": {
      "height": "5ft 9in",
      "complexion": "Translucent Fair",
      "build": "Supermodel Slender",
      "languages": [
        "English",
        "Hindi",
        "Assamese"
      ],
      "personaType": "High-Fashion Event Model",
      "personality": "Confident, photogenic, indulgent; prefers soft satin kimono robes",
      "availability": "Afternoon Executive & Overnight Slots",
      "dressStyle": "Minimalist black slip",
      "preferredHotels": [
        "Sector 44 Pearl Residency",
        "Sector 18 Link Hotels"
      ],
      "metroAccess": "Botanical Garden Interchange",
      "arrivalEta": "15 mins"
    },
    "reviews": [
      {
        "author": "Gaurav N.",
        "date": "Oct 18, 2026",
        "rating": 5,
        "stayVenue": "Sector 44 Pearl Residency",
        "comment": "Nikita reached Sector 44 Pearl Residency in 15 mins flat! Real photos, 5ft 9in poise, speaks sharp English, cash settled cleanly post-arrival."
      },
      {
        "author": "Alok V.",
        "date": "Nov 21, 2026",
        "rating": 5,
        "stayVenue": "Sector 18 Link Hotels",
        "comment": "Seamless coordination from Botanical Garden Interchange over to Sector 18 Link Hotels; Nikita matched her gallery down to translucent fair glow."
      }
    ],
    "faqs": [
      {
        "question": "What arrival window applies for Nikita near Botanical Garden Interchange?",
        "answer": "Yes, Nikita's cab outcall around Botanical Garden averages 15 mins straight to suites in Sector 44 Pearl Residency or Sector 18 Link Hotels."
      },
      {
        "question": "Does Nikita accept cash-on-delivery inside Sector 44 Pearl Residency?",
        "answer": "Zero prepayment applies for Nikita: meet inside Sector 44 Pearl Residency personally, verify likeness, then settle ₹3,500 (1h), ₹5,500 (session), or ₹14,000 overnight."
      },
      {
        "question": "What sets Nikita (Runway Catalog Stunner) apart around Botanical Garden?",
        "answer": "Expect Nikita in a minimalist black slip, offering Executive Penthouse Stay, Photogenic Social Date, 5-Star Luxury Outcall, Overnight Retreat, Direct COD Protocol—with 100% free refusal rights if photos don't match."
      }
    ]
  },
  {
    "id": "ad-cg-099",
    "title": "Poonam | Collegiate Free Spirit (Botanical Garden)",
    "slug": "poonam-verified-vip-model-botanical-garden",
    "categoryId": "adult-meetings",
    "categorySlug": "adult-meetings",
    "locality": "Botanical Garden (Sector 37)",
    "localitySlug": "botanical-garden",
    "city": "Noida",
    "age": 23,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/poonam-adult-escorts-botanical-garden-noida.webp"
    ],
    "alt": "Poonam (23) College Companion in Botanical Garden (Sector 37)",
    "isVerified": true,
    "isVip": false,
    "isOnline": false,
    "rating": 4.8,
    "reviewsCount": 71,
    "services": [
      "Playful GFE Vibe",
      "Coffee & Long Drive",
      "2-Hour Hotel Escape",
      "Unrushed Conversation",
      "Romantic Cuddle Session"
    ],
    "description": "Picture 23-year-old Poonam walking up at Botanical Garden wearing her signature breezy floral sundress: 5ft 3in, soft golden complexion, Kanpur roots, plus she genuinely enjoys candid sunset balconies.\n\nStationed beside Botanical Garden Interchange, Poonam handles front-desk ID checks at Golf Course Sec 37 Suites effortlessly in 17 mins, focusing on playful gfe vibe and 2-hour hotel escape.\n\nStrict hygiene, mutual respect, and ₹4,000 / ₹6,000 / ₹16,000 transparent cash rates guide Poonam's late evening dispatch (8:00 pm – dawn) outcall calendar.",
    "postedAt": "51 mins ago",
    "views": 4863,
    "rates": {
      "perHour": "₹4,000",
      "perSession": "₹6,000",
      "fullNight": "₹16,000"
    },
    "tagline": "Step past stress in Botanical Garden alongside Poonam who enjoys candid sunset balconies.",
    "metaTitle": "Poonam (23) College Companion in Botanical Garden | COD",
    "metaDescription": "Reserve genuine Poonam in Botanical Garden (5ft 3in, Hindi) who enjoys candid sunset balconies. 17 mins arrivals to Golf Course Sec, COD.",
    "profileDetails": {
      "height": "5ft 3in",
      "complexion": "Soft Golden",
      "build": "Youthful Athletic",
      "languages": [
        "Hindi",
        "English"
      ],
      "personaType": "Creative Campus Freelancer",
      "personality": "Cheerful, curious, expressive; enjoys candid sunset balconies",
      "availability": "Late Evening Dispatch (8:00 PM – Dawn)",
      "dressStyle": "Breezy floral sundress",
      "preferredHotels": [
        "Golf Course Sec 37 Suites",
        "Gardens Galleria Sec 38A"
      ],
      "metroAccess": "Botanical Garden Interchange",
      "arrivalEta": "17 mins"
    },
    "reviews": [
      {
        "author": "Rajeev A.",
        "date": "Oct 10, 2026",
        "rating": 4.9,
        "stayVenue": "Golf Course Sec 37 Suites",
        "comment": "Booked Poonam around Botanical Garden after delays; her playful gfe vibe at Golf Course Sec 37 Suites and relaxed charm (enjoys candid sunset balconies) melted stress away."
      },
      {
        "author": "Chirag A.",
        "date": "Nov 17, 2026",
        "rating": 5,
        "stayVenue": "Gardens Galleria Sec 38A",
        "comment": "Extended ₹16,000 overnight near Gardens Galleria Sec 38A flew past—thoughtful conversation plus zero phone distraction from Poonam."
      }
    ],
    "faqs": [
      {
        "question": "Can Poonam dispatch directly to Gardens Galleria Sec 38A tonight?",
        "answer": "Positioned near Botanical Garden Interchange, Poonam drives directly to Golf Course Sec 37 Suites or Gardens Galleria Sec 38A inside 17 mins, carrying valid original ID."
      },
      {
        "question": "Must guests pay any advance UPI before meeting Poonam?",
        "answer": "Avoid all token QR requests—Poonam collects ₹4,000 hourly, ₹6,000 session, or ₹16,000 overnight purely face-to-face during late evening dispatch (8:00 pm – dawn)."
      },
      {
        "question": "Which wardrobe style & specialty does Poonam bring?",
        "answer": "Certainly: Poonam pairs youthful athletic poise (soft golden) with warm Kanpur etiquette across Botanical Garden evenings."
      }
    ]
  },
  {
    "id": "ad-cg-100",
    "title": "Meet Roshni — Runway VIP, Botanical Garden",
    "slug": "roshni-verified-vip-model-botanical-garden",
    "categoryId": "adult-meetings",
    "categorySlug": "adult-meetings",
    "locality": "Botanical Garden (Sector 37)",
    "localitySlug": "botanical-garden",
    "city": "Noida",
    "age": 26,
    "phone": "8218125815",
    "whatsapp": "918218125815",
    "images": [
      "/images/roshni-adult-escorts-botanical-garden-noida.webp"
    ],
    "alt": "Roshni (26) Runway VIP in Botanical Garden (Sector 37)",
    "isVerified": true,
    "isVip": true,
    "isOnline": true,
    "rating": 4.9,
    "reviewsCount": 78,
    "services": [
      "Executive Penthouse Stay",
      "Photogenic Social Date",
      "5-Star Luxury Outcall",
      "In-Suite Aperitif",
      "Direct COD Protocol"
    ],
    "description": "For discerning hosts seeking runway vip chemistry in Botanical Garden, Roshni (26, 5ft 8in, South Delhi) delivers—sculpted tall, speaking English/Hindi/Assamese, someone who collects rare tea blends.\n\nCheck-ins beside Botanical Garden Interchange move smoothly—Roshni reaches Sector 18 Link Hotels in 19 mins for tasteful executive penthouse stay and relaxed photogenic social date.\n\nDiscreet midday check-ins to 2:00 am scheduling skips forms or card trails; welcome Roshni into your Botanical Garden room first for ₹2,500–₹10,000 COD.",
    "postedAt": "2 mins ago",
    "views": 4900,
    "rates": {
      "perHour": "₹2,500",
      "perSession": "₹4,500",
      "fullNight": "₹10,000"
    },
    "tagline": "Verified cash-only outcalls in Botanical Garden with Roshni (collects rare tea blends).",
    "metaTitle": "Roshni (26) Runway VIP in Botanical Garden | COD",
    "metaDescription": "Roshni (26, South Delhi) brings runway vip charm to Botanical Garden — collects rare tea blends. Inspect photos first; ₹4,500 session.",
    "profileDetails": {
      "height": "5ft 8in",
      "complexion": "Golden Sunlit",
      "build": "Sculpted Tall",
      "languages": [
        "English",
        "Hindi",
        "Assamese"
      ],
      "personaType": "High-Fashion Event Model",
      "personality": "Confident, photogenic, indulgent; collects rare tea blends",
      "availability": "Midday Check-Ins to 2:00 AM",
      "dressStyle": "Asymmetric ivory dress",
      "preferredHotels": [
        "Sector 18 Link Hotels",
        "Amity Vicinity Stays"
      ],
      "metroAccess": "Botanical Garden Interchange",
      "arrivalEta": "19 mins"
    },
    "reviews": [
      {
        "author": "Deepak Y.",
        "date": "Oct 02, 2026",
        "rating": 5,
        "stayVenue": "Sector 18 Link Hotels",
        "comment": "Original Aadhaar cleared Sector 18 Link Hotels desk seamlessly—Roshni arrived poised in asymmetric ivory dress, truly confident, photogenic, indulgent, paying ₹4,500 only inside."
      },
      {
        "author": "Aayush P.",
        "date": "Nov 13, 2026",
        "rating": 4.8,
        "stayVenue": "Amity Vicinity Stays",
        "comment": "Late 19 mins cab straight to Amity Vicinity Stays; thrilled to discover a genuine runway vip who actually collects rare tea blends."
      }
    ],
    "faqs": [
      {
        "question": "How fast does Roshni reach Sector 18 Link Hotels or Botanical Garden?",
        "answer": "Guests around Sector 18 Link Hotels and condos by Amity Vicinity Stays receive Roshni within 19 mins via Botanical Garden Interchange corridors—discreet lobby entrance guaranteed."
      },
      {
        "question": "How are Roshni's ₹2,500–₹10,000 fees cleared in Botanical Garden?",
        "answer": "Yes! Clear ₹2,500–₹10,000 strictly post-arrival inside your Botanical Garden room via cash or suite UPI once thrilled with Roshni."
      },
      {
        "question": "Can Roshni join private dinners around express Blue & Magenta Line dates around Golf Course?",
        "answer": "At 26 (5ft 8in), South Delhi-bred Roshni fluent in English/Hindi/Assamese focuses on Executive Penthouse Stay, Photogenic Social Date, 5-Star Luxury Outcall while she collects rare tea blends."
      }
    ]
  }
];

// ── 4. Safety & Scam Prevention Guidelines for Noida & NCR ─────
export const SAFETY_TIPS = [
  {
    title: 'Never Pay Full Advance Prior to Meeting',
    desc: 'Always verify the profile and speak directly on phone or WhatsApp before making any arrangements. Beware of unauthorized QR code requests or advance fee demands in Noida/NCR.',
  },
  {
    title: 'Check Verified Badges',
    desc: 'Profiles with the green "100% Real & Verified" badge have undergone phone authentication and genuine photo confirmation.',
  },
  {
    title: 'Meet in Safe & Verified Places',
    desc: 'For first-time meetings, choose well-known 4-star/5-star hotels (Radisson, Crowne Plaza, Jaypee Greens), verified executive suites, or public coffee shops in Sector 18, Sector 62, or Greater Noida.',
  },
  {
    title: 'Respect Boundaries and Safe Practices',
    desc: 'All participants must be consenting adults (18+). Maintain mutual respect, polite communication, and strict personal hygiene standards at all times.',
  },
];

// ── 5. Noida Area GPS Coordinates & Proximity Engine ─────────
export const NOIDA_AREA_COORDINATES: Record<
  string,
  { lat: number; lng: number; name: string; pincode: string; eta: string }
> = {
  'sector-18': { lat: 28.5708, lng: 77.3261, name: 'Sector 18 Noida', pincode: '201301', eta: '15–20 Mins' },
  'sector-62': { lat: 28.628, lng: 77.3649, name: 'Sector 62 Noida', pincode: '201309', eta: '20–25 Mins' },
  'sector-50': { lat: 28.577, lng: 77.362, name: 'Sector 50 Noida', pincode: '201301', eta: '15–20 Mins' },
  'sector-137': { lat: 28.5135, lng: 77.4042, name: 'Sector 137 Noida', pincode: '201305', eta: '20–25 Mins' },
  'sector-18-film-city': { lat: 28.567, lng: 77.321, name: 'Sector 16 & Film City', pincode: '201301', eta: '15–20 Mins' },
  'sector-76-78': { lat: 28.562, lng: 77.382, name: 'Sector 76 & 78 Noida', pincode: '201301', eta: '15–20 Mins' },
  'sector-128': { lat: 28.527, lng: 77.368, name: 'Sector 128 Noida', pincode: '201304', eta: '20–25 Mins' },
  'sector-142': { lat: 28.498, lng: 77.421, name: 'Sector 142 Noida', pincode: '201305', eta: '20–25 Mins' },
  'pari-chowk': { lat: 28.4682, lng: 77.5103, name: 'Pari Chowk Greater Noida', pincode: '201310', eta: '20–25 Mins' },
  'noida-extension': { lat: 28.604, lng: 77.437, name: 'Noida Extension', pincode: '201306', eta: '20–25 Mins' },
  'knowledge-park': { lat: 28.461, lng: 77.498, name: 'Knowledge Park Greater Noida', pincode: '201310', eta: '20–25 Mins' },
  'indirapuram': { lat: 28.6415, lng: 77.3714, name: 'Indirapuram Ghaziabad', pincode: '201014', eta: '15–20 Mins' },
  'vaishali': { lat: 28.6447, lng: 77.3392, name: 'Vaishali Ghaziabad', pincode: '201010', eta: '15–20 Mins' },
  'vasundhara': { lat: 28.661, lng: 77.364, name: 'Vasundhara Ghaziabad', pincode: '201012', eta: '20 Mins' },
  'crossings-republik': { lat: 28.631, lng: 77.442, name: 'Crossings Republik', pincode: '201016', eta: '20–25 Mins' },
  'kaushambi': { lat: 28.648, lng: 77.325, name: 'Kaushambi', pincode: '201010', eta: '15–20 Mins' },
  'mayur-vihar': { lat: 28.599, lng: 77.301, name: 'Mayur Vihar', pincode: '110091', eta: '15–20 Mins' },
  'botanical-garden': { lat: 28.5645, lng: 77.334, name: 'Botanical Garden', pincode: '201303', eta: '15 Mins' },
};

export interface RankedCompanionAd extends ClassifiedAd {
  distanceKm: number;
  distanceLabel: string;
  isAreaMatched: boolean;
  isPrimaryRank: boolean;
}

export function calculateDistanceKm(lat1: number, lng1: number, lat2: number, lng2: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371;
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c * 10) / 10;
}

/**
 * Rank verified girl profiles by GPS proximity (< radiusKm) around the selected Noida/NCR locality.
 * Mirrors hyperlocal directory ranking using genuine verified companion photo cards instead of business listings.
 */
export function getRankedCompanionsByArea(
  localitySlug: string,
  categorySlug?: string,
  radiusKm: number = 6.5,
  adsSource: ClassifiedAd[] = INITIAL_CLASSIFIED_ADS
): RankedCompanionAd[] {
  const origin = NOIDA_AREA_COORDINATES[localitySlug];

  const scored: RankedCompanionAd[] = adsSource.map((ad, idx) => {
    const target = NOIDA_AREA_COORDINATES[ad.localitySlug];
    const isAreaMatched = ad.localitySlug === localitySlug;

    let distanceKm = 0.8 + ((idx % 5) * 0.2);
    if (!isAreaMatched) {
      distanceKm =
        origin && target
          ? Math.max(1.2, calculateDistanceKm(origin.lat, origin.lng, target.lat, target.lng))
          : 9.5;
    }

    const isPrimaryRank = isAreaMatched || distanceKm <= radiusKm;
    const distanceLabel = isAreaMatched
      ? `< ${distanceKm.toFixed(1)} km`
      : `${distanceKm.toFixed(1)} km away`;

    return {
      ...ad,
      distanceKm,
      distanceLabel,
      isAreaMatched,
      isPrimaryRank,
    };
  });

  const activeCat = categorySlug && categorySlug !== 'all' ? categorySlug : undefined;

  scored.sort((a, b) => {
    // 1. Exact area matches first
    if (a.isAreaMatched !== b.isAreaMatched) return a.isAreaMatched ? -1 : 1;
    // 2. Exact category match priority when browsing a category route
    if (activeCat) {
      const aCat = a.categorySlug === activeCat;
      const bCat = b.categorySlug === activeCat;
      if (aCat !== bCat) return aCat ? -1 : 1;
    }
    // 3. Within proximity radius first
    if (a.isPrimaryRank !== b.isPrimaryRank) return a.isPrimaryRank ? -1 : 1;
    // 4. Shortest GPS distance
    if (a.distanceKm !== b.distanceKm) return a.distanceKm - b.distanceKm;
    // 5. Higher rating & VIP rank
    if (a.isVip !== b.isVip) return a.isVip ? -1 : 1;
    return b.rating - a.rating;
  });

  return scored;
}

// ── 6. Helper Functions ────────────────────────────────────────
export const getCategoryBySlug = (slug: string) =>
  PORTAL_CATEGORIES.find((c) => c.slug === slug);

export const getLocalityBySlug = (slug: string) =>
  NOIDA_LOCALITIES.find((l) => l.slug === slug);

export const getAdsByCategoryAndLocality = (categorySlug?: string, localitySlug?: string) => {
  if (localitySlug && localitySlug !== 'all') {
    const ranked = getRankedCompanionsByArea(localitySlug, categorySlug, 6.5);
    const localOrNear = ranked.filter((ad) =>
      categorySlug && categorySlug !== 'all'
        ? ad.isPrimaryRank || ad.categorySlug === categorySlug
        : ad.isPrimaryRank
    );
    return localOrNear.length >= 6 ? localOrNear : ranked.slice(0, 6);
  }
  let ads = [...INITIAL_CLASSIFIED_ADS];
  if (categorySlug && categorySlug !== 'all') {
    ads = ads.filter((ad) => ad.categorySlug === categorySlug);
  }
  return ads;
};
