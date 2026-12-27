import React, { useState } from 'react';
import { Star, ExternalLink, Quote, CheckCircle2, Languages, ChevronDown, ChevronUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BRAND_INFO, REVIEWS_2027 } from '../data/campaign2027';

const PLATFORM_STYLE: Record<string, { badge: string; label: string }> = {
  GetYourGuide: {
    badge: 'bg-[#FFF3F0] text-[#B83214] border-[#FF5533]/25',
    label: 'GetYourGuide',
  },
  'Google Maps': {
    badge: 'bg-[#EEF4FD] text-[#174EA6] border-[#1A73E8]/25',
    label: 'Google Maps',
  },
};

const VerifiedStars: React.FC<{ count: number }> = ({ count }) => (
  <div className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
    {Array.from({ length: count }).map((_, i) => (
      <Star key={i} className="w-3.5 h-3.5 text-premium-gold fill-premium-gold" aria-hidden="true" />
    ))}
    <span className="ml-1.5 text-[11px] font-sans font-semibold text-neutral-700">{count}/5</span>
  </div>
);

const Reviews: React.FC = () => {
  const { language } = useLanguage();
  const isEs = language === 'es';
  const [showOriginalNl, setShowOriginalNl] = useState(false);
  const [showTeamArchive, setShowTeamArchive] = useState(true);

  const featured = REVIEWS_2027.find((r) => r.featured);
  const culturalSecondary = REVIEWS_2027.filter((r) => !r.featured && r.experienceType === 'cultural');
  const seasonalTeam = REVIEWS_2027.filter((r) => r.experienceType === 'christmas_previous');

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 bg-[#F9F8F6] border-b border-neutral-200/70">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <p className="text-xs font-sans font-semibold tracking-[0.28em] uppercase text-premium-gold">
            {isEs ? 'Experiencias reales · Selección diciembre 2026' : 'Real guest experiences · December 2026 selection'}
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-neutral-900 uppercase tracking-tight">
            {isEs ? 'Nuestros clientes avalan lo que somos' : 'Our guests tell our story'}
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 font-sans leading-relaxed">
            {isEs
              ? 'Opiniones reales publicadas en GetYourGuide y Google Maps. Identificamos cada plataforma, fecha y traducción fiel; solo mostramos estrellas cuando constan verificadas.'
              : 'Real comments published on GetYourGuide and Google Maps. Each card identifies the platform, date and faithful translations; stars are shown only when verified.'}
          </p>
        </div>

        {/* FEATURED #1: Belgian traveler chocolate pastry story */}
        {featured && (
          <article className="relative rounded-3xl bg-gradient-to-br from-[#FFFDF9] via-[#FAF4E8] to-[#F3E9D2] text-neutral-900 overflow-hidden shadow-lg border border-premium-gold/40 p-6 sm:p-10 lg:p-12">
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
              <div className="lg:col-span-8 space-y-5">
                <div className="flex flex-wrap items-center gap-2.5">
                  <Quote
                    className="w-6 h-6 text-premium-gold shrink-0"
                    aria-hidden="true"
                  />
                  <span className="px-3 py-1 rounded-full bg-premium-gold text-neutral-950 font-display font-bold text-[11px] uppercase tracking-widest">
                    {isEs ? 'Historia destacada' : 'Featured story'}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/80 text-neutral-700 font-sans text-xs border border-premium-gold/25">
                    {featured.platform} · {isEs ? featured.experienceLabelEs : featured.experienceLabelEn}
                  </span>
                  <span className="text-xs font-sans text-neutral-600">
                    {isEs ? featured.dateLabelEs : featured.dateLabelEn}
                  </span>
                </div>

                <blockquote className="text-lg sm:text-2xl lg:text-[1.65rem] font-sans font-normal leading-relaxed text-neutral-900">
                  {isEs ? featured.textEs : featured.textEn}
                </blockquote>

                {showOriginalNl && featured.originalText && (
                  <div className="p-4 rounded-2xl bg-white/80 border border-premium-gold/25 text-xs sm:text-sm text-neutral-700 leading-relaxed font-sans">
                    <p className="text-[11px] uppercase tracking-widest text-premium-gold font-display font-bold mb-1.5">
                      {isEs ? `Original publicado (${featured.originalLang})` : `Original posted (${featured.originalLang})`}
                    </p>
                    <p>“{featured.originalText}”</p>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-premium-gold/25">
                  <div>
                    <p className="font-display font-bold uppercase tracking-wider text-sm text-neutral-900">
                      {featured.id === 'belgian-chocolate' && !isEs ? 'Guest from Belgium' : featured.author}
                    </p>
                    <p className="text-xs font-sans text-neutral-600">
                      {isEs ? featured.countryEs : featured.countryEn}
                    </p>
                  </div>

                  {featured.originalText && (
                    <button
                      type="button"
                      onClick={() => setShowOriginalNl((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white hover:bg-stone-100 text-neutral-800 border border-premium-gold/35 text-xs font-sans font-medium transition-colors shadow-sm"
                    >
                      <Languages className="w-3.5 h-3.5 text-premium-gold" />
                      <span>
                        {showOriginalNl
                          ? isEs
                            ? 'Ocultar original en neerlandés'
                            : 'Hide Dutch original'
                          : isEs
                            ? 'Leer original en neerlandés'
                            : 'Read Dutch original'}
                      </span>
                    </button>
                  )}
                </div>

                {(featured.noteEs || featured.noteEn) && (
                  <p className="text-[11px] font-sans text-neutral-500 leading-relaxed">
                    {isEs ? featured.noteEs : featured.noteEn}
                  </p>
                )}
              </div>

              <div className="lg:col-span-4">
                <div className="rounded-2xl bg-white/85 border border-premium-gold/25 p-6 space-y-4 shadow-sm">
                  <p className="font-display font-bold text-xs uppercase tracking-[0.2em] text-premium-gold">
                    {isEs ? 'Por qué representa a Legacy' : 'Why this reflects Legacy'}
                  </p>
                  <ul className="space-y-3 text-sm font-sans text-neutral-700">
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-premium-gold mt-2 shrink-0" />
                      <span>
                        {isEs
                          ? 'Atención cercana y personal de un proyecto familiar.'
                          : 'Warm, personal care from a family-run project.'}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-premium-gold mt-2 shrink-0" />
                      <span>
                        {isEs
                          ? 'Traducción de apoyo cuando se confirma con el guía.'
                          : 'Assisted translation when confirmed with your guide.'}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-premium-gold mt-2 shrink-0" />
                      <span>
                        {isEs
                          ? 'Un gesto inesperado y un tour de 3 horas que pasó volando.'
                          : 'An unexpected human gesture and a 3-hour tour that flew by.'}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* Secondary Cultural Reviews (William, Patricia, Judie) */}
        <div className="space-y-5">
          <h3 className="font-display font-bold text-lg sm:text-xl uppercase tracking-wider text-neutral-900">
            {isEs ? 'Tours culturales privados' : 'Private cultural tours'}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {culturalSecondary.map((review) => {
              const platform = PLATFORM_STYLE[review.platform];
              return (
                <article
                  key={review.id}
                  className="bg-white rounded-3xl p-6 sm:p-7 border border-neutral-200/80 shadow-sm flex flex-col justify-between gap-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      {review.rating ? (
                        <VerifiedStars count={review.rating} />
                      ) : (
                        <span className="text-[11px] font-sans text-neutral-500">
                          {isEs ? 'Puntuación no confirmada' : 'Rating unconfirmed'}
                        </span>
                      )}
                      <span className={`text-[10px] font-display font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${platform.badge}`}>
                        {platform.label}
                      </span>
                    </div>

                    <p className="text-sm font-sans text-neutral-700 leading-relaxed">
                      {isEs ? review.textEs : review.textEn}
                    </p>

                    {(review.noteEs || review.noteEn) && (
                      <p className="text-[11px] font-sans text-neutral-500">
                        {isEs ? review.noteEs : review.noteEn}
                      </p>
                    )}
                    {((isEs && review.isTranslationEs) || (!isEs && review.isTranslationEn)) && (
                      <p className="text-[11px] font-sans text-neutral-500 italic">
                        {isEs ? 'Traducción fiel del texto original.' : 'Faithful translation of the original review.'}
                      </p>
                    )}
                  </div>

                  <div className="pt-4 border-t border-neutral-100 flex items-center justify-between gap-2">
                    <div>
                      <p className="font-display font-bold text-xs uppercase tracking-wider text-neutral-900">
                        {review.author}
                      </p>
                      <p className="text-[11px] font-sans text-neutral-500">
                        {[isEs ? review.countryEs : review.countryEn, isEs ? review.dateLabelEs : review.dateLabelEn]
                          .filter(Boolean)
                          .join(' · ')}
                      </p>
                    </div>
                    {review.verifiedBooking && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-sans font-medium text-emerald-800 bg-emerald-50 px-2 py-1 rounded-md shrink-0">
                        <CheckCircle2 className="w-3 h-3 text-emerald-700" />
                        {isEs ? 'Verificada' : 'Verified'}
                      </span>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Team & Previous Seasonal Experiences (Carlos, Simone, Cristian, Google Maps) */}
        <div className="rounded-3xl bg-white border border-neutral-200/80 p-6 sm:p-8 space-y-5">
          <button
            type="button"
            onClick={() => setShowTeamArchive((prev) => !prev)}
            className="w-full flex items-center justify-between gap-4 text-left"
          >
            <div>
              <h3 className="font-display font-bold text-lg sm:text-xl uppercase tracking-wider text-neutral-900">
                {isEs
                  ? 'Más voces sobre nuestro equipo (Roger, Carlos, Simone y Cristian)'
                  : 'More voices about our team (Roger, Carlos, Simone & Cristian)'}
              </h3>
              <p className="text-xs sm:text-sm font-sans text-neutral-600 mt-1">
                {isEs
                  ? 'Experiencias previas de temporada (Luces de Navidad). Se muestran para avalar el trato humano del equipo, no como producto activo.'
                  : 'Previous seasonal experiences (Christmas Lights). Shared to highlight our team’s hospitality — not as an active tour offer.'}
              </p>
            </div>
            <span className="p-2 rounded-full bg-stone-100 text-neutral-700 shrink-0">
              {showTeamArchive ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </span>
          </button>

          {showTeamArchive && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 pt-2">
              {seasonalTeam.map((review) => {
                const platform = PLATFORM_STYLE[review.platform];
                return (
                  <article
                    key={review.id}
                    className="rounded-2xl bg-[#F9F8F6] border border-neutral-200/70 p-5 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        {review.rating ? (
                          <VerifiedStars count={review.rating} />
                        ) : (
                          <span className="text-[11px] font-sans text-neutral-500">
                            {isEs ? 'Puntuación no confirmada' : 'Rating unconfirmed'}
                          </span>
                        )}
                        <span className={`text-[10px] font-display font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${platform.badge}`}>
                          {platform.label}
                        </span>
                      </div>

                      <span className="inline-block text-[10px] font-sans font-medium text-neutral-600 bg-white border border-neutral-200 px-2.5 py-0.5 rounded-full">
                        {isEs ? review.experienceLabelEs : review.experienceLabelEn}
                      </span>

                      <p className="text-sm font-sans text-neutral-700 leading-relaxed">
                        {isEs ? review.textEs : review.textEn}
                      </p>

                      {((isEs && review.isTranslationEs) || (!isEs && review.isTranslationEn)) && (
                        <p className="text-[11px] font-sans text-neutral-500 italic">
                          {isEs ? 'Traducción fiel.' : 'Faithful translation.'}
                        </p>
                      )}
                      {(review.noteEs || review.noteEn) && (
                        <p className="text-[11px] font-sans text-neutral-500">
                          {isEs ? review.noteEs : review.noteEn}
                        </p>
                      )}
                    </div>

                    <div className="pt-3 border-t border-neutral-200/70 flex items-center justify-between gap-2">
                      <div>
                        <p className="font-display font-bold text-xs uppercase tracking-wider text-neutral-900">
                          {!isEs && review.author === 'Viajero de GetYourGuide' ? 'GetYourGuide Guest' : review.author}
                        </p>
                        <p className="text-[11px] font-sans text-neutral-500">
                          {[isEs ? review.countryEs : review.countryEn, isEs ? review.dateLabelEs : review.dateLabelEn]
                            .filter(Boolean)
                            .join(' · ')}
                        </p>
                      </div>
                      {review.guideMention && (
                        <span className="text-[10px] font-sans font-semibold text-premium-gold shrink-0">
                          {review.guideMention}
                        </span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* Verified Public Profile Links (NOT write-review form) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <a
            href={BRAND_INFO.googleMapsProfileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-neutral-300 hover:border-premium-gold text-xs font-display font-bold uppercase tracking-widest text-neutral-800 hover:text-premium-gold transition-colors shadow-sm"
          >
            <span>{isEs ? 'Ver perfil público en Google Maps' : 'View public Google Maps profile'}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          <p className="text-[11px] font-sans text-neutral-500 max-w-md">
            {isEs
              ? 'No mostramos puntuaciones globales agregadas hasta confirmar fuente, recuento y fecha exactos.'
              : 'We do not display aggregate rating totals until the exact source, count and date are verified.'}
          </p>
        </div>
      </div>
    </section>
  );
};

export default Reviews;