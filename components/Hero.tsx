import React from 'react';
import { ArrowDown, ExternalLink, MessageCircle, Zap, Users, ShieldCheck } from 'lucide-react';
import { BRAND_INFO } from '../data/campaign2027';
import { useLanguage } from '../context/LanguageContext';
import { trackEvent } from '../utils/analytics';

interface HeroProps {
  onOpenBooking?: () => void;
}

const Hero: React.FC<HeroProps> = () => {
  const { language } = useLanguage();
  const isEs = language === 'es';
  const copy = isEs ? BRAND_INFO.copy.es : BRAND_INFO.copy.en;

  const whatsappUrl = `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(
    isEs
      ? 'Hola Legacy Tours Spain, me gustaría consultar disponibilidad para un tour privado en Barcelona.'
      : 'Hello Legacy Tours Spain, I would like to check availability for a private tour in Barcelona.'
  )}`;

  const scrollToTours = () => {
    const el = document.getElementById('tours');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-gradient-to-br from-[#FFFDF9] via-[#FAF4E8] to-[#F3E9D2] border-b border-premium-gold/30 pt-5 pb-10 sm:pt-10 sm:pb-14 lg:py-16 overflow-x-clip">
      {/* Subtle warm gold ambient accent */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-premium-gold/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-amber-300/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full min-w-0">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
          {/* Real vehicle + La Pedrera photograph — exact 3:4 aspect ratio so car is NEVER cropped */}
          <div className="order-2 lg:order-2 lg:col-span-5 min-w-0">
            <div className="relative max-w-[340px] sm:max-w-[390px] lg:max-w-[430px] mx-auto">
              <div className="absolute -inset-2 rounded-[2rem] bg-gradient-to-tr from-premium-gold/35 via-amber-200/20 to-premium-gold/10 blur-lg" aria-hidden="true" />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-premium-gold/40 bg-[#FAF4E8] aspect-[3/4] w-full">
                <img
                  src={BRAND_INFO.hero.src1200}
                  srcSet={`${BRAND_INFO.hero.src640} 640w, ${BRAND_INFO.hero.src1200} 1000w`}
                  sizes="(max-width: 1024px) 100vw, 430px"
                  alt={isEs ? BRAND_INFO.hero.altEs : BRAND_INFO.hero.altEn}
                  width={1059}
                  height={1413}
                  fetchPriority="high"
                  decoding="async"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <p className="mt-2.5 text-[11px] font-sans italic tracking-wide text-neutral-600 text-center">
                {isEs
                  ? 'Elegancia de época frente a La Pedrera · Barcelona sin prisas'
                  : 'Timeless charm outside La Pedrera · Unhurried Barcelona'}
              </p>
            </div>
          </div>

          {/* Copy + primary CTAs — shown FIRST on mobile so title & booking CTA appear above the fold */}
          <div className="order-1 lg:order-1 lg:col-span-7 space-y-4 sm:space-y-5 lg:space-y-6 text-left min-w-0">
            <div className="inline-flex max-w-full items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-premium-gold/40 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-premium-gold shrink-0" aria-hidden="true" />
              <span className="text-[10px] sm:text-[11px] font-sans font-semibold tracking-wider uppercase text-neutral-800 truncate">
                {isEs ? 'Empresa familiar · Barcelona · Feb 2026' : 'Family-run in Barcelona · Feb 2026'}
              </span>
            </div>

            <h1 className="font-display text-[2rem] leading-[1.05] sm:text-5xl lg:text-[3.7rem] font-bold tracking-tight text-neutral-900 uppercase break-words">
              {isEs ? (
                <>
                  Los primeros tuk-tuks eléctricos{' '}
                  <span className="bg-gradient-to-r from-[#A67C1B] via-[#C5A028] to-[#9E7718] bg-clip-text text-transparent">
                    de estilo vintage
                  </span>{' '}
                  de Barcelona.
                </>
              ) : (
                <>
                  Barcelona&apos;s first{' '}
                  <span className="bg-gradient-to-r from-[#A67C1B] via-[#C5A028] to-[#9E7718] bg-clip-text text-transparent">
                    vintage-style electric
                  </span>{' '}
                  tuk-tuk tours.
                </>
              )}
            </h1>

            <div className="w-20 h-1 rounded-full bg-gradient-to-r from-premium-gold to-amber-300" aria-hidden="true" />

            <p className="font-sans text-sm sm:text-lg text-neutral-700 leading-relaxed max-w-xl">
              {copy.subtitle}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 pt-1">
              <a
                href={BRAND_INFO.generalBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('check_availability_click', { location: 'hero', tour: 'general' })}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#B8901F] via-[#D4AF37] to-[#B8901F] hover:from-[#9E7718] hover:to-[#B8901F] text-white font-display font-bold text-xs uppercase tracking-widest shadow-lg shadow-amber-900/15 transition-all duration-200 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-premium-gold focus-visible:ring-offset-2"
              >
                <span>{isEs ? 'Ver disponibilidad · Directo' : 'Check availability'}</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>

              <button
                type="button"
                onClick={scrollToTours}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-white hover:bg-stone-50 text-neutral-900 border border-premium-gold/45 font-display font-bold text-xs uppercase tracking-widest shadow-sm transition-colors duration-200 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-premium-gold focus-visible:ring-offset-2"
              >
                <span>{copy.ctaPrimary}</span>
                <ArrowDown className="w-3.5 h-3.5 text-premium-gold shrink-0" />
              </button>
            </div>

            {/* Discreet essentials strip */}
            <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] sm:text-xs font-sans text-neutral-700">
              <span className="inline-flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-premium-gold shrink-0" />
                {isEs ? '100% eléctrico' : '100% electric'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-premium-gold shrink-0" />
                {isEs ? 'Privado · hasta 4/coche' : 'Private · up to 4/car'}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-premium-gold shrink-0" />
                {isEs ? 'Equipo local' : 'Local team'}
              </span>
            </div>

            <div className="pt-0.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('whatsapp_click', { location: 'hero' })}
                className="inline-flex items-center gap-2 text-xs font-sans font-medium text-neutral-700 hover:text-premium-gold transition-colors underline decoration-premium-gold/40 underline-offset-4"
              >
                <MessageCircle className="w-3.5 h-3.5 text-emerald-700 shrink-0" />
                <span>{copy.whatsappLabel}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
