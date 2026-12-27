import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { GALLERY_PHOTOS_2027 } from '../data/campaign2027';

const Gallery: React.FC = () => {
  const { language } = useLanguage();
  const isEs = language === 'es';
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const photos = GALLERY_PHOTOS_2027;

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((prev) => (prev === null ? 0 : (prev + 1) % photos.length));
      if (e.key === 'ArrowLeft')
        setLightboxIdx((prev) => (prev === null ? 0 : (prev - 1 + photos.length) % photos.length));
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [lightboxIdx, photos.length]);

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#F9F8F6] border-b border-neutral-200/70" id="galeria">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <p className="text-xs font-sans font-semibold tracking-[0.28em] uppercase text-premium-gold">
            {isEs ? 'Galería Real · Sin Montajes' : 'Real Photography · Unedited Fleet'}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 uppercase tracking-tight">
            {isEs ? 'Barcelona a bordo de Legacy' : 'Barcelona aboard Legacy'}
          </h2>
          <p className="text-neutral-600 text-sm sm:text-base font-sans leading-relaxed">
            {isEs
              ? 'Arc de Triomf al anochecer, Sagrada Família, detalles vintage, atardeceres y momentos reales con nuestro equipo y viajeros.'
              : 'Arc de Triomf at dusk, Sagrada Família, vintage details, sunsets and genuine moments with our team and guests.'}
          </p>
        </div>

        {/* Clean responsive photo grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {photos.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxIdx(idx)}
              className="group relative text-left rounded-2xl overflow-hidden bg-stone-200 border border-neutral-200/70 shadow-sm hover:shadow-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-premium-gold"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={photo.src1000}
                  srcSet={`${photo.src640} 640w, ${photo.src1000} 1000w`}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  alt={isEs ? photo.altEs : photo.altEn}
                  loading="lazy"
                  decoding="async"
                  className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                    photo.id === 'guide-conversation'
                      ? 'object-[50%_22%]'
                      : photo.id === 'sagrada-familia-full'
                        ? 'object-[50%_68%]'
                        : photo.id === 'sagrada-familia-car'
                          ? 'object-[50%_58%]'
                          : photo.id === 'vintage-car-la-pedrera'
                            ? 'object-bottom'
                            : 'object-center'
                  }`}
                />
              </div>

              {photo.isSeasonalArchive && (
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-neutral-900/85 backdrop-blur-sm text-white text-[10px] font-display font-bold uppercase tracking-wider">
                  {isEs ? 'Navidad 2026' : 'Christmas 2026'}
                </span>
              )}

              <div className="px-4 py-3.5 bg-[#FFFDF9] border-t border-premium-gold/15">
                <p className="text-xs font-sans italic tracking-wide text-neutral-700 leading-snug">
                  {isEs ? photo.captionEs : photo.captionEn}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox */}
      {lightboxIdx !== null && (
        <div
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-[80] bg-black/92 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={isEs ? 'Vista ampliada de fotografía' : 'Expanded gallery image'}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx(null);
            }}
            aria-label={isEs ? 'Cerrar' : 'Close'}
            className="fixed top-4 right-4 sm:top-6 sm:right-6 z-20 p-3 rounded-full bg-neutral-900/95 hover:bg-premium-gold text-white border border-white/50 shadow-2xl transition-colors"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx - 1 + photos.length) % photos.length);
            }}
            aria-label={isEs ? 'Anterior' : 'Previous'}
            className="fixed left-3 sm:left-6 z-20 p-3 rounded-full bg-neutral-900/90 hover:bg-premium-gold text-white border border-white/40 shadow-xl transition-colors"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <figure
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl max-h-[85vh] flex flex-col items-center gap-3"
          >
            <img
              src={photos[lightboxIdx].src1000}
              alt={isEs ? photos[lightboxIdx].altEs : photos[lightboxIdx].altEn}
              className="max-h-[75vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
            />
            <figcaption className="text-center text-sm font-sans text-white/90 px-4">
              {isEs ? photos[lightboxIdx].captionEs : photos[lightboxIdx].captionEn}{' '}
              <span className="text-white/50 ml-2">
                {lightboxIdx + 1} / {photos.length}
              </span>
            </figcaption>
          </figure>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % photos.length);
            }}
            aria-label={isEs ? 'Siguiente' : 'Next'}
            className="fixed right-3 sm:right-6 z-20 p-3 rounded-full bg-neutral-900/90 hover:bg-premium-gold text-white border border-white/40 shadow-xl transition-colors"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </section>
  );
};

export default Gallery;
