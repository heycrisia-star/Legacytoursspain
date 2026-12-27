import React from 'react';
import { ExternalLink, FileText } from 'lucide-react';
import { Tour } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { BRAND_INFO } from '../data/campaign2027';
import { trackEvent } from '../utils/analytics';

interface TourCardProps {
  tour: Tour;
  onOpenDetail: (tour: Tour) => void;
  onNavigate?: (path: string) => void;
}

const TourCard: React.FC<TourCardProps> = ({ tour, onOpenDetail, onNavigate }) => {
  const { language } = useLanguage();
  const isEs = language === 'es';

  const bookingUrl = tour.bookingUrl || BRAND_INFO.generalBookingUrl;

  const badgeLabel =
    tour.id === 'essential'
      ? isEs
        ? '1 HORA'
        : '1 HOUR'
      : tour.id === 'highlights'
        ? isEs
          ? 'NUEVO · 90 MIN'
          : 'NEW · 90 MIN'
        : tour.id === 'city-sea'
          ? isEs
            ? 'BESTSELLER · 2 HORAS'
            : 'BESTSELLER · 2 HOURS'
          : isEs
            ? 'COMPLETO · 3 HORAS'
            : 'COMPLETE · 3 HOURS';

  const badgeClasses =
    tour.badgeVariant === 'bestseller'
      ? 'bg-premium-gold text-neutral-950'
      : tour.badgeVariant === 'new'
        ? 'bg-emerald-800 text-white'
        : tour.badgeVariant === 'complete'
          ? 'bg-neutral-900 text-white'
          : 'bg-neutral-800 text-white';

  return (
    <article className="group flex flex-col h-full rounded-3xl overflow-hidden bg-white border border-neutral-200/80 shadow-md hover:shadow-xl transition-all duration-300">
      {/* Top badge bar (keeps brochure title 100% uncovered) */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-white border-b border-neutral-100">
        <span
          className={`${badgeClasses} text-[10px] font-display font-bold uppercase tracking-widest px-3 py-1 rounded-full`}
        >
          {badgeLabel}
        </span>
        <button
          type="button"
          onClick={() => {
            trackEvent('view_tour_brochure', { tour: tour.id });
            onOpenDetail(tour);
          }}
          className="inline-flex items-center gap-1 text-[10px] font-display font-bold uppercase tracking-wider text-neutral-500 hover:text-premium-gold transition-colors"
        >
          <FileText className="w-3 h-3" />
          <span>{isEs ? 'Detalles' : 'Details'}</span>
        </button>
      </div>

      {/* Cultural Brochure image (same scheme as requested) */}
      <button
        type="button"
        onClick={() => {
          trackEvent('view_tour_brochure', { tour: tour.id });
          onOpenDetail(tour);
        }}
        className="relative block w-full bg-[#F5EFE6] overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-premium-gold"
        aria-label={
          isEs
            ? `Ampliar folleto e itinerario de ${tour.name}`
            : `View brochure and itinerary for ${tour.name}`
        }
      >
        {tour.brochureUrl && (
          <img
            src={tour.brochureUrl}
            alt={
              isEs
                ? `Folleto cultural del tour ${tour.name} — Legacy Tours Spain`
                : `Cultural brochure for ${tour.name} — Legacy Tours Spain`
            }
            loading="lazy"
            decoding="async"
            className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.02]"
          />
        )}
      </button>

      {/* Minimal Card Footer: Title + Dark Booking CTA (NO prices) */}
      <div className="flex flex-col flex-1 p-5 space-y-4">
        <h3 className="text-xl sm:text-2xl font-display font-bold text-neutral-900 uppercase leading-tight">
          {onNavigate && tour.slug ? (
            <a
              href={`/tours/${tour.slug}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(`/tours/${tour.slug}`);
              }}
              className="hover:text-premium-gold transition-colors"
            >
              {tour.name}
            </a>
          ) : (
            tour.name
          )}
        </h3>

        <div className="flex-1" />

        <a
          href={bookingUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackEvent('check_availability_click', {
              location: 'tour_card',
              tour: tour.id,
              fareharbor_item: tour.fareharborItemId || '',
            })
          }
          className="w-full py-3.5 px-5 rounded-2xl bg-neutral-900 hover:bg-premium-gold text-white font-display font-bold uppercase tracking-widest text-xs transition-colors duration-200 flex items-center justify-center gap-2 shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-premium-gold focus-visible:ring-offset-2"
        >
          <span>{isEs ? 'Reservar ahora' : 'Check availability'}</span>
          <ExternalLink className="w-3.5 h-3.5 shrink-0" />
        </a>
      </div>
    </article>
  );
};

export default TourCard;
