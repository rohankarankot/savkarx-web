import type {
  BreedInfo,
  BreedSlug,
  ContactEvent,
  Farm,
  GoatMedia,
  HealthRecord,
  Listing,
  ListingStatus,
  Review,
  SavedAlert,
  User,
  VerificationTier,
} from "./types";

export const DISTRICTS = [
  "Pune",
  "Beed",
  "Solapur",
  "Nashik",
  "Ahmednagar",
  "Satara",
  "Sangli",
  "Kolhapur",
  "Aurangabad",
  "Jalna",
] as const;

export const BREEDS: BreedInfo[] = [
  {
    slug: "osmanabadi",
    name: "Osmanabadi",
    originState: "Maharashtra",
    avgWeightRange: "28–38 kg",
    avgPricePerKg: 420,
    description:
      "Hardy dual-purpose breed from Marathwada, prized for high meat yield and adaptability.",
    image: "https://images.unsplash.com/photo-1524024973431-2ad916746881?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "beetal",
    name: "Beetal",
    originState: "Punjab",
    avgWeightRange: "35–55 kg",
    avgPricePerKg: 480,
    description:
      "Large, tall breed with long drooping ears, popular for both milk and commercial meat.",
    image: "https://images.unsplash.com/photo-1560807707-8cc77767d783?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "sirohi",
    name: "Sirohi",
    originState: "Rajasthan",
    avgWeightRange: "25–45 kg",
    avgPricePerKg: 430,
    description:
      "Compact brown-spotted breed known for rapid weight gain and stall-feeding suitability.",
    image: "https://images.unsplash.com/photo-1533318087102-b3ad366ed041?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "boer",
    name: "Boer",
    originState: "South Africa / India",
    avgWeightRange: "40–65 kg",
    avgPricePerKg: 550,
    description:
      "Heavy meat breed with signature white body and brown head, ideal for crossbreeding.",
    image: "https://images.unsplash.com/photo-1596733430284-f7437764b1a9?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "jamunapari",
    name: "Jamunapari",
    originState: "Uttar Pradesh",
    avgWeightRange: "38–60 kg",
    avgPricePerKg: 490,
    description:
      "Majestic Roman-nosed breed valued for high milk production and Eid market demand.",
    image: "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "surti",
    name: "Surti",
    originState: "Gujarat",
    avgWeightRange: "22–32 kg",
    avgPricePerKg: 390,
    description:
      "Small white dairy breed suited for backyard and semi-intensive urban farming.",
    image: "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "black-bengal",
    name: "Black Bengal",
    originState: "West Bengal",
    avgWeightRange: "15–25 kg",
    avgPricePerKg: 460,
    description:
      "Prolific dwarf breed famous for tender meat quality and frequent twin/triplet births.",
    image: "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "kannad",
    name: "Kannad",
    originState: "Maharashtra",
    avgWeightRange: "24–34 kg",
    avgPricePerKg: 400,
    description:
      "Local Marathwada strain known for disease resistance and low feed requirements.",
    image: "https://images.unsplash.com/photo-1588943211346-0908a1fb0b01?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "sangamneri",
    name: "Sangamneri",
    originState: "Maharashtra",
    avgWeightRange: "26–38 kg",
    avgPricePerKg: 410,
    description:
      "Versatile Ahmednagar breed adapted to dryland grazing and consistent milk yield.",
    image: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=800&q=80",
  },
  {
    slug: "sojat",
    name: "Sojat",
    originState: "Rajasthan",
    avgWeightRange: "30–48 kg",
    avgPricePerKg: 470,
    description:
      "Pure white, fast-growing breed with high demand for festive and breeding stock.",
    image: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=800&q=80",
  },
];

export const MOCK_SELLER_USER: User = {
  id: "user-ramesh",
  name: "Ramesh Patil",
  email: "ramesh@gmail.com",
  avatar: "https://picsum.photos/seed/ramesh-patil/200/200",
  role: "seller",
  phone: null,
  phoneVerified: false,
  district: "Pune",
  preferredLanguage: "en",
  verificationTier: "google",
  farmId: "farm-1",
  hasCompletedOnboarding: false,
  createdAt: "2026-01-15T09:00:00Z",
};

const GOAT_PHOTOS = [
  "https://images.unsplash.com/photo-1524024973431-2ad916746881?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1533318087102-b3ad366ed041?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1516467508483-a7212febe31a?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?auto=format&fit=crop&w=800&q=80",
  "https://picsum.photos/seed/goat-farm-6/800/800",
  "https://picsum.photos/seed/goat-farm-7/800/800",
  "https://picsum.photos/seed/goat-farm-8/800/800",
  "https://picsum.photos/seed/goat-farm-9/800/800",
  "https://picsum.photos/seed/goat-farm-10/800/800",
];

const SAMPLE_VIDEOS = [
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
  "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
];

export const SEED_FARMS: Farm[] = [
  {
    id: "farm-1",
    ownerId: "user-ramesh",
    name: "Shivneri Goat Farm",
    village: "Junnar",
    district: "Pune",
    state: "Maharashtra",
    address: "Near Shivneri Foothills, Taluka Junnar, Pune 410502",
    description:
      "Family-run stall-fed Osmanabadi and Boer breeding farm with regular veterinary checkups and transparent live-weight pricing.",
    coverImage: "https://picsum.photos/seed/shivneri-cover/1200/400",
    gallery: [
      "https://picsum.photos/seed/shivneri-1/800/600",
      "https://picsum.photos/seed/shivneri-2/800/600",
      "https://picsum.photos/seed/shivneri-3/800/600",
    ],
    phone: "+919822011223",
    phoneVerified: true,
    verificationTier: "farm",
    rating: 4.8,
    reviewCount: 4,
    memberSince: "2024-03-10",
  },
  {
    id: "farm-2",
    ownerId: "user-2",
    name: "Patil Goats",
    village: "Ambajogai",
    district: "Beed",
    state: "Maharashtra",
    address: "Ring Road, Ambajogai, Beed 431517",
    description:
      "Purebred Osmanabadi and Kannad goats raised on green fodder and balanced mineral mix.",
    coverImage: "https://picsum.photos/seed/patil-cover/1200/400",
    gallery: [
      "https://picsum.photos/seed/patil-1/800/600",
      "https://picsum.photos/seed/patil-2/800/600",
    ],
    phone: "+919822022334",
    phoneVerified: true,
    verificationTier: "vet",
    rating: 4.9,
    reviewCount: 3,
    memberSince: "2023-11-05",
  },
  {
    id: "farm-3",
    ownerId: "user-3",
    name: "Balaji Livestock",
    village: "Pandharpur",
    district: "Solapur",
    state: "Maharashtra",
    address: "Kurduwadi Road, Pandharpur, Solapur 413304",
    description:
      "Commercial goat supplier specializing in Sirohi, Sojat, and Osmanabadi bucks.",
    coverImage: "https://picsum.photos/seed/balaji-cover/1200/400",
    gallery: [
      "https://picsum.photos/seed/balaji-1/800/600",
      "https://picsum.photos/seed/balaji-2/800/600",
    ],
    phone: "+919822033445",
    phoneVerified: true,
    verificationTier: "farm",
    rating: 4.6,
    reviewCount: 2,
    memberSince: "2024-07-19",
  },
  {
    id: "farm-4",
    ownerId: "user-4",
    name: "Sahyadri Goatries",
    village: "Sinnar",
    district: "Nashik",
    state: "Maharashtra",
    address: "MIDC Road, Sinnar, Nashik 422103",
    description:
      "Elevated slatted-floor goat shed maintaining strict hygiene and PPR/ET vaccination schedules.",
    coverImage: "https://picsum.photos/seed/sahyadri-cover/1200/400",
    gallery: ["https://picsum.photos/seed/sahyadri-1/800/600"],
    phone: "+919822044556",
    phoneVerified: true,
    verificationTier: "vet",
    rating: 4.7,
    reviewCount: 2,
    memberSince: "2024-01-22",
  },
  {
    id: "farm-5",
    ownerId: "user-5",
    name: "Sangamner Agro Goats",
    village: "Sangamner",
    district: "Ahmednagar",
    state: "Maharashtra",
    address: "Pune-Nashik Highway, Sangamner, Ahmednagar 422605",
    description:
      "Home of authentic Sangamneri dairy and meat goats with documented lineage.",
    coverImage: "https://picsum.photos/seed/sangamner-cover/1200/400",
    gallery: ["https://picsum.photos/seed/sangamner-1/800/600"],
    phone: "+919822055667",
    phoneVerified: true,
    verificationTier: "farm",
    rating: 4.5,
    reviewCount: 1,
    memberSince: "2025-02-14",
  },
  {
    id: "farm-6",
    ownerId: "user-6",
    name: "Khandoba Livestock",
    village: "Phaltan",
    district: "Satara",
    state: "Maharashtra",
    address: "Baramati Road, Phaltan, Satara 415523",
    description:
      "Healthy pasture-raised goats available for individual buyers and small farms.",
    coverImage: "https://picsum.photos/seed/khandoba-cover/1200/400",
    gallery: ["https://picsum.photos/seed/khandoba-1/800/600"],
    phone: "+919822066778",
    phoneVerified: false,
    verificationTier: "google",
    rating: 4.3,
    reviewCount: 1,
    memberSince: "2025-06-01",
  },
  {
    id: "farm-7",
    ownerId: "user-7",
    name: "Krishna Valley Goats",
    village: "Miraj",
    district: "Sangli",
    state: "Maharashtra",
    address: "Kupwad Road, Miraj, Sangli 416410",
    description:
      "Boer crossbreds and Beetal bucks raised with digital weight tracking.",
    coverImage: "https://picsum.photos/seed/krishna-cover/1200/400",
    gallery: ["https://picsum.photos/seed/krishna-1/800/600"],
    phone: "+919822077889",
    phoneVerified: true,
    verificationTier: "farm",
    rating: 4.4,
    reviewCount: 1,
    memberSince: "2024-09-12",
  },
  {
    id: "farm-8",
    ownerId: "user-8",
    name: "Mahalaxmi Goat Farm",
    village: "Karvir",
    district: "Kolhapur",
    state: "Maharashtra",
    address: "Rankala Bypass, Kolhapur 416010",
    description:
      "Clean, green-fodder fed Surti and Jamunapari goats ready for breeding.",
    coverImage: "https://picsum.photos/seed/mahalaxmi-cover/1200/400",
    gallery: ["https://picsum.photos/seed/mahalaxmi-1/800/600"],
    phone: "+919822088990",
    phoneVerified: true,
    verificationTier: "farm",
    rating: 4.6,
    reviewCount: 1,
    memberSince: "2024-12-03",
  },
  {
    id: "farm-9",
    ownerId: "user-9",
    name: "Deccan Goatry",
    village: "Paithan",
    district: "Aurangabad",
    state: "Maharashtra",
    address: "Paithan Road, Aurangabad 431107",
    description:
      "Direct-from-farmer Osmanabadi kids and adult does at fair per-kg rates.",
    coverImage: "https://picsum.photos/seed/deccan-cover/1200/400",
    gallery: ["https://picsum.photos/seed/deccan-1/800/600"],
    phone: "+919822099001",
    phoneVerified: false,
    verificationTier: "google",
    rating: 4.1,
    reviewCount: 0,
    memberSince: "2025-08-18",
  },
  {
    id: "farm-10",
    ownerId: "user-10",
    name: "Godavari Goats",
    village: "Ambad",
    district: "Jalna",
    state: "Maharashtra",
    address: "Jalna-Beed Highway, Ambad, Jalna 431204",
    description:
      "Traditional Marathwada goat breeders with transparent live weighing.",
    coverImage: "https://picsum.photos/seed/godavari-cover/1200/400",
    gallery: ["https://picsum.photos/seed/godavari-1/800/600"],
    phone: "+919822100112",
    phoneVerified: false,
    verificationTier: "google",
    rating: 4.2,
    reviewCount: 0,
    memberSince: "2025-10-05",
  },
  {
    id: "farm-11",
    ownerId: "user-11",
    name: "Maval Boer Breeders",
    village: "Talegaon",
    district: "Pune",
    state: "Maharashtra",
    address: "Old Mumbai-Pune Highway, Talegaon, Pune 410506",
    description:
      "F1 and F2 Boer breeding bucks with documented weight gain curves.",
    coverImage: "https://picsum.photos/seed/maval-cover/1200/400",
    gallery: ["https://picsum.photos/seed/maval-1/800/600"],
    phone: "+919822111223",
    phoneVerified: true,
    verificationTier: "farm",
    rating: 4.7,
    reviewCount: 0,
    memberSince: "2024-05-28",
  },
  {
    id: "farm-12",
    ownerId: "user-12",
    name: "Barshi Livestock Hub",
    village: "Barshi",
    district: "Solapur",
    state: "Maharashtra",
    address: "Latur Road, Barshi, Solapur 413401",
    description:
      "Weekly vetted lots of Black Bengal, Sirohi, and Osmanabadi goats.",
    coverImage: "https://picsum.photos/seed/barshi-cover/1200/400",
    gallery: ["https://picsum.photos/seed/barshi-1/800/600"],
    phone: "+919822122334",
    phoneVerified: false,
    verificationTier: "google",
    rating: 4.0,
    reviewCount: 0,
    memberSince: "2025-11-11",
  },
];

// Verification distribution across 40 goats:
// 12 google (30%), 20 farm (50%), 8 vet (20%)
const TIER_PATTERN: VerificationTier[] = [
  "farm", "vet", "farm", "google", "farm",
  "vet", "farm", "google", "farm", "farm",
  "google", "vet", "farm", "google", "farm",
  "farm", "vet", "google", "farm", "google",
  "farm", "vet", "farm", "google", "farm",
  "google", "vet", "farm", "google", "farm",
  "farm", "vet", "google", "farm", "google",
  "farm", "vet", "farm", "google", "farm",
];

const GOAT_NAMES = [
  "Raja", "Sheru", "Lali", "Moti", "Kalu", "Bhim", "Sona", "Chotu",
  "Sultan", "Rani", "Gauri", "Babu", "Kesar", "Heera", "Pawan", "Tara",
  "Veer", "Mithu", "Champa", "Badshah", "Shiva", "Nandi", "Kaveri", "Teja",
  "Dholu", "Bholu", "Lakshmi", "Surya", "Mohan", "Radha", "Arjun", "Karan",
  "Gopal", "Meera", "Samar", "Bijli", "Vikram", "Durga", "Kabir", "Simba",
];

const COLORS = [
  "Jet Black",
  "Brown & White",
  "Pure White",
  "Spotted Brown",
  "Black & Tan",
];

const HORN_TYPES: Array<"Horned" | "Polled" | "Disbudded"> = [
  "Horned",
  "Horned",
  "Polled",
  "Disbudded",
];

const VET_NAMES = [
  "Dr. S. Deshmukh",
  "Dr. A. Kulkarni",
  "Dr. P. Jadhav",
  "Dr. R. Shinde",
];

function daysAgoIso(days: number): string {
  const base = new Date("2026-12-19T10:00:00Z").getTime();
  return new Date(base - days * 86_400_000).toISOString();
}

function buildHealthRecords(index: number): HealthRecord[] {
  const vet = VET_NAMES[index % VET_NAMES.length];
  const records: HealthRecord[] = [
    {
      id: `hr-${index}-1`,
      type: "vaccination",
      title: "PPR (Peste des Petits Ruminants)",
      date: daysAgoIso(45 + (index % 20)).slice(0, 10),
      vetName: vet,
    },
    {
      id: `hr-${index}-2`,
      type: "vaccination",
      title: "ET (Enterotoxaemia)",
      date: daysAgoIso(30 + (index % 15)).slice(0, 10),
      vetName: vet,
    },
    {
      id: `hr-${index}-3`,
      type: "deworming",
      title: "Albendazole Oral Deworming",
      date: daysAgoIso(20 + (index % 10)).slice(0, 10),
      vetName: vet,
    },
  ];

  if (index % 2 === 0) {
    records.push({
      id: `hr-${index}-4`,
      type: "vaccination",
      title: "FMD (Foot & Mouth Disease)",
      date: daysAgoIso(18 + (index % 12)).slice(0, 10),
      vetName: vet,
    });
  }

  if (index % 3 === 0) {
    records.push({
      id: `hr-${index}-5`,
      type: "deworming",
      title: "Ivermectin Booster",
      date: daysAgoIso(10 + (index % 5)).slice(0, 10),
      vetName: vet,
    });
  }

  if (index % 5 === 0) {
    records.push({
      id: `hr-${index}-6`,
      type: "treatment",
      title: "Vitamin B-Complex & Mineral Supplement",
      date: daysAgoIso(7).slice(0, 10),
      vetName: vet,
      notes: "Routine coat and immunity support.",
    });
  }

  return records;
}

function buildMedia(index: number): GoatMedia[] {
  const primaryUrl = GOAT_PHOTOS[index % GOAT_PHOTOS.length];
  const secondaryUrl = GOAT_PHOTOS[(index + 3) % GOAT_PHOTOS.length];
  const media: GoatMedia[] = [
    {
      id: `m-${index}-1`,
      type: "image",
      url: primaryUrl,
      isPrimary: true,
      caption: "Front profile",
    },
    {
      id: `m-${index}-2`,
      type: "image",
      url: secondaryUrl,
      isPrimary: false,
      caption: "Side stance",
    },
  ];

  if (index === 0 || index === 4 || index === 9) {
    media.push({
      id: `m-${index}-3`,
      type: "video",
      url: SAMPLE_VIDEOS[index % SAMPLE_VIDEOS.length],
      isPrimary: false,
      caption: "Walking & feeding video",
    });
  }

  return media;
}

function getStatusForIndex(index: number): ListingStatus {
  // 1 draft for logged-in seller (farm-1), 3 expired, 2 sold, rest active
  if (index === 39) return "draft";
  if (index === 36 || index === 37 || index === 38) return "expired";
  if (index === 34 || index === 35) return "sold";
  return "active";
}

export const SEED_LISTINGS: Listing[] = Array.from({ length: 40 }, (_, i) => {
  const farm = i === 39 ? SEED_FARMS[0] : SEED_FARMS[i % SEED_FARMS.length];
  const breedInfo = BREEDS[i % BREEDS.length];
  const gender = i % 3 === 0 ? "female" : "male";
  const weightKg = 10 + ((i * 3) % 34); // 10 to 43 kg
  const pricePerKg = 280 + ((i * 37) % 300); // ₹280 to ₹579/kg
  const rawTotal = weightKg * pricePerKg;
  const totalPrice = Math.min(25000, Math.max(4000, Math.round(rawTotal / 100) * 100));
  const adjustedPerKg = Math.round(totalPrice / weightKg);
  const ageMonths = 5 + ((i * 2) % 24);
  const daysAgo = i % 29;
  const status = getStatusForIndex(i);
  const shortId = `SAV-${String(1001 + i)}`;
  const tier = TIER_PATTERN[i];

  return {
    id: `listing-${i + 1}`,
    shortId,
    farmId: farm.id,
    sellerId: farm.ownerId,
    goat: {
      id: `goat-${i + 1}`,
      shortId,
      name: GOAT_NAMES[i],
      breed: breedInfo.name,
      breedSlug: breedInfo.slug as BreedSlug,
      gender,
      ageMonths,
      weightKg,
      color: COLORS[i % COLORS.length],
      hornType: HORN_TYPES[i % HORN_TYPES.length],
      description: `Healthy ${breedInfo.name} ${gender} raised at ${farm.name} in ${farm.district}. Stall-fed on green lucerne, dry fodder, and maize concentrate. Active, alert, and ready for immediate pickup.`,
      media: buildMedia(i),
      healthRecords: buildHealthRecords(i),
      healthNotes: "Up to date on PPR & ET vaccines. Clean hooves and bright eyes.",
      weightHistory: [
        { date: daysAgoIso(60).slice(0, 10), weightKg: Math.max(6, weightKg - 5) },
        { date: daysAgoIso(30).slice(0, 10), weightKg: Math.max(8, weightKg - 2) },
        { date: daysAgoIso(daysAgo).slice(0, 10), weightKg },
      ],
    },
    district: farm.district,
    state: farm.state,
    distanceKm: 12 + ((i * 19) % 180),
    pricePerKg: adjustedPerKg,
    totalPrice,
    status,
    verificationTier: tier,
    isFeatured: status === "active" && i < 6,
    views: 45 + ((i * 23) % 320),
    contactsCount: 2 + (i % 14),
    createdAt: daysAgoIso(daysAgo),
    updatedAt: daysAgoIso(Math.max(0, daysAgo - 1)),
    expiresAt: daysAgoIso(daysAgo - 30),
  };
});

export const SEED_REVIEWS: Review[] = [
  {
    id: "rev-1",
    farmId: "farm-1",
    listingId: "listing-1",
    authorId: "buyer-1",
    authorName: "Sandeep Shinde",
    rating: 5.0,
    comment: "Mast goat ahe, weight barobar hota. Ramesh bhau ne sagle papers dakhavle.",
    createdAt: daysAgoIso(2),
    sellerReply: "Dhanyawad Sandeep ji! Next lot pan lavkar yetoy.",
    sellerReplyAt: daysAgoIso(1),
  },
  {
    id: "rev-2",
    farmId: "farm-1",
    listingId: "listing-13",
    authorId: "buyer-2",
    authorName: "Imran Shaikh",
    rating: 4.5,
    comment: "Ekdam healthy bakra mila, rate pan reasonable hota.",
    createdAt: daysAgoIso(5),
  },
  {
    id: "rev-3",
    farmId: "farm-1",
    listingId: "listing-25",
    authorId: "buyer-3",
    authorName: "Mahesh Pawar",
    rating: 5.0,
    comment: "Shivneri farm khup clean ahe, vaccination record pan complete hota.",
    createdAt: daysAgoIso(9),
  },
  {
    id: "rev-4",
    farmId: "farm-1",
    listingId: "listing-1",
    authorId: "buyer-4",
    authorName: "Vikram Jadhav",
    rating: 4.5,
    comment: "Live weight kanta var check karun dila, zero cheating.",
    createdAt: daysAgoIso(14),
  },
  {
    id: "rev-5",
    farmId: "farm-2",
    listingId: "listing-2",
    authorId: "buyer-5",
    authorName: "Asif Qureshi",
    rating: 5.0,
    comment: "Patil Goats madhe pure Osmanabadi milali, khup chaan breed.",
    createdAt: daysAgoIso(3),
  },
  {
    id: "rev-6",
    farmId: "farm-2",
    listingId: "listing-14",
    authorId: "buyer-6",
    authorName: "Nitin Kale",
    rating: 4.8,
    comment: "Vet verified goat ghetli, transport madhe pan madat keli.",
    createdAt: daysAgoIso(11),
  },
  {
    id: "rev-7",
    farmId: "farm-2",
    listingId: "listing-26",
    authorId: "buyer-7",
    authorName: "Prakash More",
    rating: 4.5,
    comment: "Badiya quality aur sahi daam, Beed me best farm.",
    createdAt: daysAgoIso(18),
  },
  {
    id: "rev-8",
    farmId: "farm-3",
    listingId: "listing-3",
    authorId: "buyer-8",
    authorName: "Dnyaneshwar Kulkarni",
    rating: 4.5,
    comment: "Sirohi bakra bilkul photo jaisa hi nikla, bahut accha.",
    createdAt: daysAgoIso(4),
  },
  {
    id: "rev-9",
    farmId: "farm-3",
    listingId: "listing-15",
    authorId: "buyer-9",
    authorName: "Salman Pathan",
    rating: 4.0,
    comment: "Thoda bargaining ke baad achha deal mila, goat active hai.",
    createdAt: daysAgoIso(16),
  },
  {
    id: "rev-10",
    farmId: "farm-4",
    listingId: "listing-4",
    authorId: "buyer-10",
    authorName: "Ganesh Bhosale",
    rating: 5.0,
    comment: "Nashik madhla top farm! Boer cross khup weight ghetay.",
    createdAt: daysAgoIso(6),
  },
  {
    id: "rev-11",
    farmId: "farm-4",
    listingId: "listing-16",
    authorId: "buyer-11",
    authorName: "Raju Chavan",
    rating: 4.5,
    comment: "Goat passport link share keli hoti, sagli mahiti ekach jagi milali.",
    createdAt: daysAgoIso(20),
  },
  {
    id: "rev-12",
    farmId: "farm-5",
    listingId: "listing-5",
    authorId: "buyer-12",
    authorName: "Kiran Deshmukh",
    rating: 4.5,
    comment: "Sangamneri sheli dudhavar changli ahe, khup avadli.",
    createdAt: daysAgoIso(8),
  },
  {
    id: "rev-13",
    farmId: "farm-6",
    listingId: "listing-6",
    authorId: "buyer-13",
    authorName: "Amol Jagtap",
    rating: 3.8,
    comment: "Goat changla hota pan pickup timing thoda late jhala.",
    createdAt: daysAgoIso(12),
  },
  {
    id: "rev-14",
    farmId: "farm-7",
    listingId: "listing-7",
    authorId: "buyer-14",
    authorName: "Tushar Patil",
    rating: 4.4,
    comment: "Sangli pasun javal hota, weight barobar 32kg bharla.",
    createdAt: daysAgoIso(15),
  },
  {
    id: "rev-15",
    farmId: "farm-8",
    listingId: "listing-8",
    authorId: "buyer-15",
    authorName: "Firoz Tamboli",
    rating: 4.6,
    comment: "Surti sheli ekdam shant ani healthy ahe, dhanyawad!",
    createdAt: daysAgoIso(22),
  },
];

export const SEED_ALERTS: SavedAlert[] = [
  {
    id: "alert-1",
    userId: "user-ramesh",
    breed: "Osmanabadi",
    district: "Pune",
    minWeightKg: 20,
    maxWeightKg: 35,
    minPrice: 6000,
    maxPrice: 14000,
    isActive: true,
    createdAt: daysAgoIso(12),
  },
  {
    id: "alert-2",
    userId: "user-ramesh",
    breed: "Boer",
    district: "Nashik",
    minWeightKg: 25,
    maxWeightKg: 45,
    minPrice: 10000,
    maxPrice: 24000,
    isActive: true,
    createdAt: daysAgoIso(8),
  },
  {
    id: "alert-3",
    userId: "user-ramesh",
    breed: "Sirohi",
    district: "Solapur",
    minWeightKg: 18,
    maxWeightKg: 32,
    minPrice: 5000,
    maxPrice: 12000,
    isActive: true,
    createdAt: daysAgoIso(5),
  },
  {
    id: "alert-4",
    userId: "user-ramesh",
    breed: "Beetal",
    district: "Satara",
    minWeightKg: 30,
    maxWeightKg: 45,
    minPrice: 12000,
    maxPrice: 22000,
    isActive: false,
    createdAt: daysAgoIso(15),
  },
  {
    id: "alert-5",
    userId: "user-ramesh",
    breed: "Sangamneri",
    district: "Ahmednagar",
    minWeightKg: 15,
    maxWeightKg: 30,
    minPrice: 4500,
    maxPrice: 11000,
    isActive: true,
    createdAt: daysAgoIso(2),
  },
];

export const SEED_CONTACT_EVENTS: ContactEvent[] = [
  {
    id: "ce-1",
    userId: "user-ramesh",
    listingId: "listing-2",
    farmId: "farm-2",
    channel: "whatsapp",
    createdAt: daysAgoIso(3),
    hasReviewed: false,
  },
  {
    id: "ce-2",
    userId: "user-ramesh",
    listingId: "listing-4",
    farmId: "farm-4",
    channel: "call",
    createdAt: daysAgoIso(6),
    hasReviewed: false,
  },
  {
    id: "ce-3",
    userId: "user-ramesh",
    listingId: "listing-8",
    farmId: "farm-8",
    channel: "whatsapp",
    createdAt: daysAgoIso(11),
    hasReviewed: true,
  },
];
