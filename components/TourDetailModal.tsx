import React, { useEffect } from 'react';
import { X, ExternalLink, Clock, MapPin, Camera, Check, Minus, ArrowRight } from 'lucide-react';
import { Tour } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { BRAND_INFO } from '../data/campaign2027';
import { trackEvent } from '../utils/analytics';

interface TourDetailModalProps {
  tour: Tour | null;
  onClose: () => void;
  onNavigate?: (path: string) => void;
}

const TourDetailModal: React.FC<TourDetailModalProps> = ({ tour, onClose, onNavigate }) => {
  const { language } = useLanguage();
  const isEs = language === 'es';

  useEffect(() => {
    if (!tour) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [tour, onClose]);

  if (!tour) return null;

  const title = isEs ? tour.nameEs || tour.name : tour.nameEn || tour.name;
  const bookingUrl = tour.bookingUrl || BRAND_INFO.generalBookingUrl;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tour-detail-title"
    >
      <div
        className="absolute inset-0 bg-black/65 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-5xl max-h-[90vh] bg-[#F9F8F6] rounded-3xl shadow-2xl overflow-hidden flex flex-col border border-neutral-200">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 px-6 py-5 bg-white border-b border-neutral-200 shrink-0">
          <div>
            {tour.badgeEs && (
              <span
                className={`inline-block mb-1.5 px-3 py-0.5 rounded-full text-[10px] font-display font-bold uppercase tracking-widest ${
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
            <h2
              id="tour-detail-title"
              className="font-display text-2xl sm:text-3xl font-bold uppercase text-neutral-900 leading-tight"
            >
              {title}
            </h2>
            <p className="text-xs sm:text-sm font-sans text-neutral-600 mt-1">
              {isEs
                ? 'Consulta precios y disponibilidad actualizados en FareHarbor · Hasta 4 pasajeros por coche privado.'
                : 'Check live pricing & availability on FareHarbor · Up to 4 guests per private car.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isEs ? 'Cerrar ficha' : 'Close details'}
            className="p-2.5 rounded-full text-neutral-600 hover:bg-neutral-100 hover:text-neutral-900 transition-colors shrink-0"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="overflow-y-auto p-5 sm:p-8 space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Brochure image (inside tour sheet, NOT main card cover) */}
            <div className="lg:col-span-5">
              {tour.brochureUrl && (
                <div className="rounded-2xl overflow-hidden shadow-lg border border-neutral-200 bg-white">
                  <img
                    src={tour.brochureUrl}
                    alt={
                      isEs
                        ? `Folleto informativo del tour ${tour.name}`
                        : `Route brochure for ${tour.name}`
                    }
                    className="w-full h-auto object-contain"
                  />
                </div>
              )}
              <p className="text-[11px] font-sans text-neutral-500 mt-2 text-center">
                {isEs
                  ? 'Folleto cultural actualizado 2027. El orden definitivo puede variar por tráfico o eventos.'
                  : 'Updated 2027 cultural brochure. Final order may vary due to traffic or events.'}
              </p>
            </div>

            {/* Itinerary & Details */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap gap-3 text-xs font-sans text-neutral-700">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-neutral-200">
                  <Clock className="w-3.5 h-3.5 text-premium-gold" />
                  {isEs ? tour.durationEs : tour.durationEn}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-neutral-200">
                  <MapPin className="w-3.5 h-3.5 text-premium-gold" />
                  {tour.sightsCount} {isEs ? 'puntos' : 'sights'}
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-neutral-200">
                  <Camera className="w-3.5 h-3.5 text-premium-gold" />
                  {isEs ? tour.photoStopsNoteEs : tour.photoStopsNoteEn}
                </span>
              </div>

              <p className="text-sm sm:text-base font-sans text-neutral-700 leading-relaxed">
                {isEs ? tour.fullDescEs : tour.fullDescEn}
              </p>

              {/* Ordered itinerary from official manual */}
              {tour.detailedStops && (
                <div className="bg-white rounded-2xl border border-neutral-200 p-5 sm:p-6 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display font-bold text-base uppercase tracking-wider text-neutral-900">
                      {isEs ? 'Itinerario en orden' : 'Itinerary in order'}
                    </h3>
                    <span className="text-[11px] font-sans text-neutral-500">
                      {isEs ? 'Vistas exteriores' : 'Exterior views only'}
                    </span>
                  </div>
                  <ol className="space-y-3">
                    {tour.detailedStops.map((stop, idx) => (
                      <li key={idx} className="flex gap-3 text-sm font-sans">
                        <span
                          className={`w-6 h-6 rounded-full text-[11px] font-display font-bold flex items-center justify-center shrink-0 mt-0.5 ${
                            stop.isPhotoStop
                              ? 'bg-premium-gold text-neutral-950'
                              : 'bg-neutral-100 text-neutral-700'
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
                          <p className="text-xs text-neutral-600 leading-relaxed mt-0.5">
                            {isEs ? stop.descriptionEs : stop.descriptionEn}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Included / Not Included */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl border border-neutral-200 p-4 space-y-2">
                  <h4 className="font-display font-bold text-xs uppercase tracking-widest text-neutral-900">
                    {isEs ? 'Qué incluye' : 'Includes'}
                  </h4>
                  <ul className="space-y-1.5 text-xs font-sans text-neutral-700">
                    {(isEs
                      ? [
                          'Tuk-tuk eléctrico vintage exclusivo para tu grupo',
                          'Conductor-guía local y comentarios en vivo',
                          'Cinturón individual y seguro de pasajeros',
                          'Solo las paradas para fotos indicadas en esta opción',
                        ]
                      : [
                          'Private vintage-style electric tuk-tuk for your group',
                          'Local driver-guide and live commentary',
                          'Individual seat belt and passenger insurance',
                          'Only the photo stops listed for this option',
                        ]
                    ).map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check className="w-3.5 h-3.5 text-emerald-700 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-2xl border border-neutral-200 p-4 space-y-2">
                  <h4 className="font-display font-bold text-xs uppercase tracking-widest text-neutral-900">
                    {isEs ? 'No incluye' : 'Not included'}
                  </h4>
                  <ul className="space-y-1.5 text-xs font-sans text-neutral-700">
                    {(isEs
                      ? [
                          'Entradas a monumentos, museos o espectáculos',
                          'Comida y bebida',
                          'Recogida o regreso al hotel',
                          'Propinas',
                        ]
                      : [
                          'Admission to monuments, museums or shows',
                          'Food and drinks',
                          'Hotel pickup or drop-off',
                          'Gratuities',
                        ]
                    ).map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Minus className="w-3.5 h-3.5 text-neutral-400 mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <p className="text-xs font-sans text-neutral-600 bg-stone-100 rounded-xl p-3.5">
                <strong className="text-neutral-900">
                  {isEs ? 'Punto de encuentro y grupos: ' : 'Meeting point & group size: '}
                </strong>
                {isEs ? tour.meetingNoteEs : tour.meetingNoteEn}{' '}
                {isEs
                  ? 'Máximo 4 pasajeros por coche (incluidos niños). 5–8 personas requieren 2 coches privados sujetos a disponibilidad.'
                  : 'Up to 4 passengers per car (including children). Groups of 5–8 require 2 private cars subject to availability.'}
              </p>
            </div>
          </div>
        </div>

        {/* Sticky Footer Actions */}
        <div className="px-6 py-4 bg-white border-t border-neutral-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 shrink-0">
          {tour.slug && onNavigate ? (
            <button
              type="button"
              onClick={() => {
                onClose();
                onNavigate(`/tours/${tour.slug}`);
              }}
              className="inline-flex items-center justify-center gap-2 text-xs font-display font-bold uppercase tracking-widest text-neutral-700 hover:text-premium-gold transition-colors py-2"
            >
              <span>{isEs ? 'Abrir página completa del tour' : 'Open full tour page'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <div />
          )}

          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent('check_availability_click', {
                location: 'tour_detail_modal',
                tour: tour.id,
                fareharbor_item: tour.fareharborItemId || '',
              })
            }
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-neutral-900 hover:bg-premium-gold text-white font-display font-bold text-xs uppercase tracking-widest shadow-lg transition-colors"
          >
            <span>{isEs ? 'Ver disponibilidad en FareHarbor' : 'Check availability on FareHarbor'}</span>
            <ExternalLink className="w-4 h-4 shrink-0" />
          </a>
        </div>
      </div>
    </div>
  );
};

export default TourDetailModal;
