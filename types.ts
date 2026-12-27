export type Language = 'es' | 'en' | 'fr' | 'de' | 'it' | 'pt' | 'ru' | 'zh' | 'ja' | 'ca';

export interface TourStop {
  name: string;
  descriptionEs: string;
  descriptionEn: string;
  isPhotoStop?: boolean;
}

export interface Tour {
  id: string;
  slug?: string;
  name: string;
  nameEs?: string;
  nameEn?: string;
  duration: string;
  durationEs?: string;
  durationEn?: string;
  price?: string;
  priceAmount?: number;
  priceNoteEs?: string;
  priceNoteEn?: string;
  sightsCount?: number;
  photoStopsCount?: number;
  photoStopsNoteEs?: string;
  photoStopsNoteEn?: string;
  badgeEs?: string;
  badgeEn?: string;
  badgeVariant?: 'new' | 'bestseller' | 'classic' | 'complete';
  cover640?: string;
  cover1000?: string;
  coverAltEs?: string;
  coverAltEn?: string;
  brochureUrl?: string;
  shortDescEs?: string;
  shortDescEn?: string;
  fullDescEs?: string;
  fullDescEn?: string;
  highlightsEs?: string[];
  highlightsEn?: string[];
  meetingNoteEs?: string;
  meetingNoteEn?: string;
  detailedStops?: TourStop[];
  route: string[];
  coordinates?: [number, number][];
  bookingUrl?: string;
  fareharborItemId?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface CampaignReview {
  id: string;
  author: string;
  countryEs?: string;
  countryEn?: string;
  dateLabelEs: string;
  dateLabelEn: string;
  platform: 'GetYourGuide' | 'Google Maps';
  rating?: number; // Only set when verified
  verifiedBooking?: boolean;
  experienceType: 'cultural' | 'christmas_previous';
  experienceLabelEs: string;
  experienceLabelEn: string;
  guideMention?: string;
  originalLang?: string;
  originalText?: string;
  textEs: string;
  textEn: string;
  isTranslationEs?: boolean;
  isTranslationEn?: boolean;
  noteEs?: string;
  noteEn?: string;
  featured?: boolean;
}

export interface GalleryPhoto {
  id: string;
  src640: string;
  src1000: string;
  aspect: 'landscape' | 'portrait';
  altEs: string;
  altEn: string;
  captionEs: string;
  captionEn: string;
  isSeasonalArchive?: boolean;
}