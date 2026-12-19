export type VerificationTier = "google" | "farm" | "vet";

export type ListingStatus =
  | "draft"
  | "active"
  | "reserved"
  | "sold"
  | "expired";

export type UserRole = "buyer" | "seller" | "both";

export type GoatGender = "male" | "female";

export type HealthRecordType = "vaccination" | "deworming" | "treatment";

export type ContactChannel = "call" | "whatsapp";

export type BreedSlug =
  | "osmanabadi"
  | "beetal"
  | "sirohi"
  | "boer"
  | "jamunapari"
  | "surti"
  | "black-bengal"
  | "kannad"
  | "sangamneri"
  | "sojat";

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
  phone: string | null;
  phoneVerified: boolean;
  district: string;
  preferredLanguage: "en" | "hi" | "mr";
  verificationTier: VerificationTier;
  farmId?: string;
  hasCompletedOnboarding?: boolean;
  createdAt: string;
}

export interface Farm {
  id: string;
  ownerId: string;
  name: string;
  village: string;
  district: string;
  state: string;
  address: string;
  description: string;
  coverImage: string;
  gallery: string[];
  phone: string;
  phoneVerified: boolean;
  verificationTier: VerificationTier;
  rating: number;
  reviewCount: number;
  memberSince: string;
}

export interface GoatMedia {
  id: string;
  type: "image" | "video";
  url: string;
  isPrimary: boolean;
  caption?: string;
}

export interface HealthRecord {
  id: string;
  type: HealthRecordType;
  title: string;
  date: string;
  vetName?: string;
  notes?: string;
}

export interface WeightPoint {
  date: string;
  weightKg: number;
}

export interface Goat {
  id: string;
  shortId: string;
  name: string;
  breed: string;
  breedSlug: BreedSlug;
  gender: GoatGender;
  ageMonths: number;
  weightKg: number;
  color: string;
  hornType: "Horned" | "Polled" | "Disbudded";
  description: string;
  media: GoatMedia[];
  healthRecords: HealthRecord[];
  healthNotes?: string;
  weightHistory: WeightPoint[];
}

export interface Listing {
  id: string;
  shortId: string;
  farmId: string;
  sellerId: string;
  goat: Goat;
  district: string;
  state: string;
  distanceKm: number;
  pricePerKg: number;
  totalPrice: number;
  status: ListingStatus;
  verificationTier: VerificationTier;
  isFeatured: boolean;
  views: number;
  contactsCount: number;
  createdAt: string;
  updatedAt: string;
  expiresAt: string;
}

export interface Review {
  id: string;
  farmId: string;
  listingId: string;
  authorId: string;
  authorName: string;
  rating: number;
  comment: string;
  createdAt: string;
  sellerReply?: string;
  sellerReplyAt?: string;
}

export interface SavedAlert {
  id: string;
  userId: string;
  breed: string;
  district: string;
  minWeightKg: number;
  maxWeightKg: number;
  minPrice: number;
  maxPrice: number;
  isActive: boolean;
  createdAt: string;
}

export interface ContactEvent {
  id: string;
  userId: string;
  listingId: string;
  farmId: string;
  channel: ContactChannel;
  createdAt: string;
  hasReviewed?: boolean;
}

export interface BreedInfo {
  slug: BreedSlug;
  name: string;
  originState: string;
  avgWeightRange: string;
  avgPricePerKg: number;
  description: string;
  image: string;
}

export type ListingSortOption =
  | "newest"
  | "price_per_kg_asc"
  | "weight_desc"
  | "distance_asc"
  | "verified_first";

export interface ListingQueryParams {
  q?: string;
  breeds?: string[];
  gender?: "any" | GoatGender;
  minWeight?: number;
  maxWeight?: number;
  minPrice?: number;
  maxPrice?: number;
  district?: string;
  verifiedOnly?: boolean;
  hasVideo?: boolean;
  sort?: ListingSortOption;
  featuredOnly?: boolean;
  includeAllStatuses?: boolean;
  sellerId?: string;
  farmId?: string;
}
