import React, { useState } from 'react';
import { Users, ShieldCheck, ExternalLink, Quote } from 'lucide-react';
import { CULTURAL_TOURS_2027, BRAND_INFO, REVIEWS_2027 } from '../data/campaign2027';
import TourCard from './TourCard';
import TourDetailModal from './TourDetailModal';
import { useLanguage } from '../context/LanguageContext';
import { Tour } from '../types';
import { trackEvent } from '../utils/analytics';

interface ToursGridProps {
  onNavigate?: (path: string) => void;
}

const ToursGrid: React.FC<ToursGridProps> = ({ onNavigate }) => {
  const { language } = useLanguage();
  const isEs = language === 'es';
  const [selectedTour, setSelectedTour] = useState<Tour | null>(null);

  const featuredQuote = REVIEWS_2027.find((r) => r.id === 'william-us');

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-white border-b border-neutral-200/70">
      <div className="max-w-7xl mx-auto">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <p className="text-xs font-sans font-semibold tracking-[0.28em] uppercase text-premium-gold">
            {isEs ? 'Nuestros 4 Tours Culturales · Campaña 2027' : 'Our 4 Cultural Tours · 2027 Season'}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 uppercase tracking-tight">
            {isEs ? 'Cuatro formas privadas de descubrir Barcelona' : 'Four private ways to see Barcelona'}
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base font-sans leading-relaxed">
            {isEs
              ? 'Elige entre 1 h, 90 min (novedad 2027), 2 h (bestseller) o 3 h. Todos los monumentos se ven desde el exterior en un tuk-tuk eléctrico vintage exclusivo para tu grupo.'
              : 'Choose from 1 h, 90 min (new for 2027), 2 h (bestseller) or 3 h. All landmarks are viewed from outside aboard a vintage-style electric tuk-tuk exclusively for your group.'}
          </p>
        </div>

        {/* 4 Cultural Tour cards — ordered 3h, 2h, 1.5h, 1h (left to right) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {[...CULTURAL_TOURS_2027].reverse().map((tour) => (
            <TourCard
              key={tour.id}
              tour={tour}
              onOpenDetail={(t) => setSelectedTour(t)}
              onNavigate={onNavigate}
            />
          ))}
        </div>

        {/* Private capacity & direct booking reassurance bar */}
        <div className="mt-10 rounded-3xl bg-[#F9F8F6] border border-neutral-200/80 p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 text-sm font-sans text-neutral-700 flex-1">
            <div className="flex items-start gap-3">
              <Users className="w-5 h-5 text-premium-gold shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong className="text-neutral-900">
                  {isEs ? 'Grupos de 5 a 8 personas: ' : 'Groups of 5 to 8 guests: '}
                </strong>
                {isEs
                  ? 'requieren dos coches privados y confirmación de disponibilidad. Nunca mezclamos familias.'
                  : 'require two private vehicles subject to availability. We never mix families.'}
              </p>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-premium-gold shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong className="text-neutral-900">
                  {isEs ? 'Precios y disponibilidad reales: ' : 'Live pricing & availability: '}
                </strong>
                {isEs
                  ? 'sincronizados con FareHarbor según temporada y horario. No incluye entradas a monumentos.'
                  : 'synced with FareHarbor by season and departure time. Admission tickets are not included.'}
              </p>
            </div>
          </div>

          <a
            href={BRAND_INFO.generalBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('check_availability_click', { location: 'tours_footer_bar', tour: 'general' })}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-neutral-900 text-neutral-900 hover:text-white border border-neutral-300 font-display font-bold text-xs uppercase tracking-widest transition-colors shrink-0 w-full lg:w-auto"
          >
            <span>{isEs ? 'Ver calendario completo' : 'Open full calendar'}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* Mini verified cultural quote right next to tours */}
        {featuredQuote && (
          <div className="mt-8 rounded-2xl bg-gradient-to-r from-[#FFFDF9] via-[#FAF4E8] to-[#F3E9D2] border border-premium-gold/35 text-neutral-900 px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center gap-4 shadow-sm">
            <Quote className="w-7 h-7 text-premium-gold shrink-0" aria-hidden="true" />
            <p className="text-sm font-sans text-neutral-800 leading-relaxed flex-1">
              {isEs ? featuredQuote.textEs : featuredQuote.textEn}
            </p>
            <div className="text-xs font-sans text-neutral-600 shrink-0 sm:text-right">
              <p className="font-display font-bold uppercase tracking-wider text-premium-gold">
                {featuredQuote.author} · {isEs ? featuredQuote.countryEs : featuredQuote.countryEn}
              </p>
              <p>{featuredQuote.platform} · 5/5 · {isEs ? featuredQuote.dateLabelEs : featuredQuote.dateLabelEn}</p>
            </div>
          </div>
        )}
      </div>

      {/* Tour Detail & Brochure Modal */}
      <TourDetailModal
        tour={selectedTour}
        onClose={() => setSelectedTour(null)}
        onNavigate={onNavigate}
      />
    </section>
  );
};

export default ToursGrid;