import React, { useEffect } from 'react';
import { ArrowLeft, Clock, MapPin, Camera, ExternalLink, Check, Minus, Users } from 'lucide-react';
import { Tour } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { BRAND_INFO, CULTURAL_TOURS_2027 } from '../data/campaign2027';
import { trackEvent } from '../utils/analytics';

interface TourPageProps {
  tour: Tour;
  onNavigate: (path: string) => void;
}

const TourPage: React.FC<TourPageProps> = ({ tour, onNavigate }) => {
  const { language } = useLanguage();
  const isEs = language === 'es';

  const title = isEs ? tour.nameEs || tour.name : tour.nameEn || tour.name;
  const bookingUrl = tour.bookingUrl || BRAND_INFO.generalBookingUrl;
  const otherTours = CULTURAL_TOURS_2027.filter((t) => t.id !== tour.id);

  // Per-tour SEO metadata
  useEffect(() => {
    const pageTitle = isEs
      ? `${tour.name} (${tour.durationEs}) | Tour privado en Barcelona | Legacy Tours Spain`
      : `${tour.name} (${tour.durationEn}) | Private Barcelona Tuk-Tuk Tour | Legacy Tours Spain`;
    document.title = pageTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', (isEs ? tour.shortDescEs : tour.shortDescEn) || '');
    }

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && tour.slug) {
      canonical.setAttribute('href', `${BRAND_INFO.domain}/tours/${tour.slug}`);
    }

    return () => {
      const c = document.querySelector('link[rel="canonical"]');
      if (c) c.setAttribute('href', `${BRAND_INFO.domain}/`);
    };
  }, [tour, isEs]);

  return (
    <div className="bg-[#F9F8F6] min-h-screen py-10 sm:py-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-10">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 text-xs font-display font-bold uppercase tracking-widest text-neutral-600 hover:text-premium-gold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isEs ? 'Volver al inicio' : 'Back to home'}</span>
        </button>

        {/* Hero block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-white rounded-3xl p-6 sm:p-10 border border-neutral-200 shadow-sm">
          <div className="lg:col-span-6 space-y-5">
            {(tour.badgeEs || tour.badgeEn) && (
              <span
                className={`inline-block px-3.5 py-1 rounded-full text-[11px] font-display font-bold uppercase tracking-widest ${
                  tour.badgeVariant === 'bestseller'
                    ? 'bg-premium-gold text-neutral-950'
                    : tour.badgeVariant === 'new'
                      ? 'bg-emerald-800 text-white'
                      : 'bg-neutral-900 text-white'
                }`}
              >
                {isEs ? tour.badgeEs : tour.badgeEn}
              </span>
            )}
            <h1 className="font-display text-3xl sm:text-5xl font-bold uppercase text-neutral-900 leading-tight">
              {title}
            </h1>
            <p className="text-base font-sans text-neutral-700 leading-relaxed">
              {isEs ? tour.fullDescEs : tour.fullDescEn}
            </p>
            <div className="flex flex-wrap gap-2.5 text-xs font-sans text-neutral-700">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F9F8F6] border border-neutral-200">
                <Clock className="w-3.5 h-3.5 text-premium-gold" />
                {isEs ? tour.durationEs : tour.durationEn}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F9F8F6] border border-neutral-200">
                <MapPin className="w-3.5 h-3.5 text-premium-gold" />
                {tour.sightsCount} {isEs ? 'puntos' : 'sights'}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F9F8F6] border border-neutral-200">
                <Camera className="w-3.5 h-3.5 text-premium-gold" />
                {isEs ? tour.photoStopsNoteEs : tour.photoStopsNoteEn}
              </span>
            </div>

            <div className="pt-2 space-y-2">
              <p className="text-xs font-sans text-neutral-500">
                {isEs
                  ? 'Consulta precios y disponibilidad actualizados en FareHarbor · Por coche privado (hasta 4 pasajeros).'
                  : 'Check live pricing & availability on FareHarbor · Per private car (up to 4 guests).'}
              </p>
              <a
                href={bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('check_availability_click', {
                    location: 'tour_page',
                    tour: tour.id,
                    fareharbor_item: tour.fareharborItemId || '',
                  })
                }
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-neutral-900 hover:bg-premium-gold text-white font-display font-bold text-xs uppercase tracking-widest shadow-lg transition-colors w-full sm:w-auto"
              >
                <span>{isEs ? 'Ver disponibilidad en FareHarbor' : 'Check availability on FareHarbor'}</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/11] rounded-2xl overflow-hidden shadow-xl bg-stone-200">
              {tour.cover1000 && (
                <img
                  src={tour.cover1000}
                  srcSet={tour.cover640 ? `${tour.cover640} 640w, ${tour.cover1000} 1000w` : undefined}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  alt={isEs ? tour.coverAltEs || title : tour.coverAltEn || title}
                  className="w-full h-full object-cover"
                />
              )}
            </div>
          </div>
        </div>

        {/* Brochure + Ordered Itinerary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            <h2 className="font-display text-xl font-bold uppercase tracking-wider text-neutral-900">
              {isEs ? 'Folleto cultural del tour' : 'Cultural route brochure'}
            </h2>
            {tour.brochureUrl && (
              <div className="rounded-3xl overflow-hidden border border-neutral-200 shadow-lg bg-white">
                <img
                  src={tour.brochureUrl}
                  alt={isEs ? `Folleto de ${tour.name}` : `Brochure for ${tour.name}`}
                  className="w-full h-auto object-contain"
                />
              </div>
            )}
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-3xl border border-neutral-200 p-6 sm:p-8 space-y-4 shadow-sm">
              <h2 className="font-display text-xl font-bold uppercase tracking-wider text-neutral-900">
                {isEs ? 'Itinerario en orden' : 'Itinerary in order'}
              </h2>
              <p className="text-xs font-sans text-neutral-500">
                {isEs
                  ? 'Todos los monumentos se ven desde el exterior. El orden puede cambiar por tráfico, accesos o eventos.'
                  : 'All landmarks are viewed from outside. Route order may vary due to traffic, access or events.'}
              </p>
              <ol className="space-y-3.5 pt-2">
                {tour.detailedStops?.map((stop, idx) => (
                  <li key={idx} className="flex gap-3 text-sm font-sans">
                    <span
                      className={`w-6 h-6 rounded-full text-[11px] font-display font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                        stop.isPhotoStop ? 'bg-premium-gold text-neutral-950' : 'bg-stone-100 text-neutral-700'
                      }`}
                    >
                      {idx + 1}
                    </span>
                    <div>
                      <p className="font-semibold text-neutral-900">
                        {stop.name}
                        {stop.isPhotoStop && (
                          <span className="ml-2 text-[10px] font-display font-bold uppercase tracking-wider text-amber-800 bg-amber-100 px-2 py-0.5 rounded-full">
                            {isEs ? 'Parada para fotos' : 'Photo stop'}
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-neutral-600 mt-0.5 leading-relaxed">
                        {isEs ? stop.descriptionEs : stop.descriptionEn}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl border border-neutral-200 p-5 space-y-2">
                <h3 className="font-display font-bold text-xs uppercase tracking-widest text-neutral-900">
                  {isEs ? 'Qué incluye' : 'Includes'}
                </h3>
                <ul className="space-y-1.5 text-xs font-sans text-neutral-700">
                  {(isEs
                    ? [
                        'Tuk-tuk eléctrico vintage exclusivo',
                        'Conductor-guía local',
                        'Cinturón individual y seguro de pasajeros',
                        'Paradas indicadas en esta opción',
                      ]
                    : [
                        'Private vintage electric tuk-tuk',
                        'Local driver-guide',
                        'Individual seat belt & passenger insurance',
                        'Photo stops listed for this option',
                      ]
                  ).map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Check className="w-3.5 h-3.5 text-emerald-700 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white rounded-2xl border border-neutral-200 p-5 space-y-2">
                <h3 className="font-display font-bold text-xs uppercase tracking-widest text-neutral-900">
                  {isEs ? 'No incluye' : 'Not included'}
                </h3>
                <ul className="space-y-1.5 text-xs font-sans text-neutral-700">
                  {(isEs
                    ? ['Entradas a monumentos o museos', 'Comida y bebida', 'Recogida en hotel', 'Propinas']
                    : ['Monument or museum tickets', 'Food and drinks', 'Hotel pickup', 'Gratuities']
                  ).map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Minus className="w-3.5 h-3.5 text-neutral-400 mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="bg-neutral-900 text-white rounded-2xl p-5 flex items-start gap-3 text-xs font-sans">
              <Users className="w-5 h-5 text-premium-gold shrink-0 mt-0.5" />
              <p className="leading-relaxed text-white/85">
                {isEs
                  ? 'Máximo 4 pasajeros por coche (incluidos niños). Los grupos de 5 a 8 requieren dos coches privados sujetos a disponibilidad; no mezclamos familias.'
                  : 'Maximum 4 passengers per car (including children). Groups of 5–8 require two private cars subject to availability; families are never mixed.'}
              </p>
            </div>
          </div>
        </div>

        {/* Other tours */}
        <div className="pt-6 border-t border-neutral-200 space-y-5">
          <h2 className="font-display text-2xl font-bold uppercase tracking-wider text-neutral-900">
            {isEs ? 'Otros tours culturales' : 'Explore our other cultural tours'}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {otherTours.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => onNavigate(`/tours/${t.slug}`)}
                className="text-left bg-white rounded-2xl p-5 border border-neutral-200 hover:border-premium-gold transition-colors shadow-sm"
              >
                <p className="text-[11px] font-display font-bold uppercase tracking-widest text-premium-gold">
                  {isEs ? t.durationEs : t.durationEn}
                </p>
                <p className="font-display text-xl font-bold uppercase text-neutral-900 mt-1">{t.name}</p>
                <p className="text-xs font-sans text-neutral-600 mt-1.5 line-clamp-2">
                  {isEs ? t.shortDescEs : t.shortDescEn}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TourPage;
