import { Tour, FaqItem } from './types';
import { BRAND_INFO, CULTURAL_TOURS_2027, COMPLIANT_FAQS_EN } from './data/campaign2027';

// Main Booking (Barcelona) - FareHarbor
export const BOOKING_URL = BRAND_INFO.generalBookingUrl;
// Madrid Cross-sell URL
export const MADRID_BOOKING_URL = 'https://wa.me/34673017472';

// Public Google Maps listing (NOT the write-review form)
export const GOOGLE_MAPS_URL = BRAND_INFO.googleMapsProfileUrl;
export const GOOGLE_REVIEWS_URL = BRAND_INFO.googleMapsProfileUrl;
export const GOOGLE_WRITE_REVIEW_URL = BRAND_INFO.googleWriteReviewUrl;
export const DINING_URL = 'https://barcelona-dashboard-app.vercel.app/dining';

export const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/legacytoursspain?igsh=MWVsNzBjaWpiMmpveA%3D%3D&utm_source=qr',
    icon: 'instagram',
    active: true,
  },
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/profile.php?id=61582612552112',
    icon: 'facebook',
    active: true,
  },
  {
    name: 'TikTok',
    url: 'https://www.tiktok.com/@legacytoursspain',
    icon: 'tiktok',
    active: true,
  },
];

// Four cultural tours only — Christmas Lights is NOT listed as an active product
export const TOURS: Tour[] = CULTURAL_TOURS_2027;

export const FAQS: FaqItem[] = COMPLIANT_FAQS_EN;

// Kept as empty legacy export only if imported elsewhere; Reviews.tsx uses REVIEWS_2027
export const REVIEWS: Array<{
  id: number;
  author: string;
  location: string;
  text: string;
  source: string;
  reviewPhoto?: string;
}> = [];