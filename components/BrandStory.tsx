import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Award, Heart, Globe2, Compass, Calendar } from 'lucide-react';
import { BRAND_INFO } from '../data/campaign2027';

const BrandStory: React.FC = () => {
  const { language } = useLanguage();
  const isEs = language === 'es';

  return (
    <section className="py-16 sm:py-24 bg-neutral-900 text-white overflow-hidden" id="historia">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Founder image */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative max-w-md w-full">
              <div className="absolute -inset-1 bg-gradient-to-tr from-premium-gold/25 to-amber-500/10 rounded-3xl blur-xl opacity-70" />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-white/10 bg-neutral-800">
                <img
                  src="/images/cristian_founder_story.png"
                  alt={
                    isEs
                      ? 'Cristian, fundador de Legacy Tours Spain'
                      : 'Cristian, founder of Legacy Tours Spain'
                  }
                  className="w-full h-auto object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>

          {/* Family-run story */}
          <div className="lg:col-span-7 space-y-7">
            <div>
              <p className="text-xs font-sans font-semibold tracking-[0.28em] uppercase text-premium-gold mb-3">
                {isEs ? 'Empresa familiar y local' : 'Local, family-run project'}
              </p>
              <h2 className="font-display text-3xl sm:text-5xl font-bold text-white uppercase tracking-tight leading-none mb-3">
                {isEs ? 'Conoce a Cristian y al equipo' : 'Meet Cristian & the team'}
              </h2>
              <p className="text-premium-gold font-display text-sm uppercase tracking-widest font-semibold flex items-center gap-2">
                <Calendar className="w-4 h-4 shrink-0" />
                <span>
                  {isEs
                    ? `En Barcelona desde el ${BRAND_INFO.launchDateEs}`
                    : `In Barcelona since ${BRAND_INFO.launchDateEn}`}
                </span>
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3">
              <p className="text-white text-base sm:text-lg font-light italic leading-relaxed">
                {isEs
                  ? '«Creé Legacy Tours Spain porque quería una vida diferente. Después de momentos difíciles, necesitaba reconstruirme, tener tiempo para mis hijos Maxi y Milán, y conectar con personas de todo el mundo que están felices disfrutando de sus vacaciones.»'
                  : '«I created Legacy Tours Spain because I wanted a different life. After difficult moments, I needed to rebuild myself, spend time with my children Maxi and Milán, and connect with happy travelers visiting Barcelona from all over the world.»'}
              </p>
              <p className="text-xs text-premium-gold font-display uppercase tracking-widest font-bold">
                — Cristian · {isEs ? 'Fundador y guía' : 'Founder & Guide'}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-neutral-800/80 border border-neutral-700/60">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <Heart className="w-4 h-4 text-premium-gold shrink-0" />
                  <p className="font-display font-bold text-xs uppercase tracking-wider text-white">
                    {isEs ? 'Trato humano cercano' : 'Warm human care'}
                  </p>
                </div>
                <p className="text-xs text-neutral-300 font-sans leading-relaxed">
                  {isEs
                    ? 'Junto a Carlos y Simone cuidamos cada detalle del recorrido como anfitriones locales, no como una flota impersonal.'
                    : 'Alongside Carlos and Simone, we host every ride with genuine local warmth — never like an impersonal fleet.'}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-neutral-800/80 border border-neutral-700/60">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <Compass className="w-4 h-4 text-premium-gold shrink-0" />
                  <p className="font-display font-bold text-xs uppercase tracking-wider text-white">
                    {isEs ? '4 rutas culturales claras' : '4 clear cultural routes'}
                  </p>
                </div>
                <p className="text-xs text-neutral-300 font-sans leading-relaxed">
                  {isEs
                    ? 'Desde 1 hora panorámica hasta 3 horas con dos paradas en Montjuïc. Sin prisas y sin mezclar grupos.'
                    : 'From a 1-hour scenic overview to a 3-hour route with two photo stops on Montjuïc. Unhurried and always private.'}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-neutral-800/80 border border-neutral-700/60">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <Globe2 className="w-4 h-4 text-premium-gold shrink-0" />
                  <p className="font-display font-bold text-xs uppercase tracking-wider text-white">
                    {isEs ? 'Idiomas y apoyo de traducción' : 'Languages & translation support'}
                  </p>
                </div>
                <p className="text-xs text-neutral-300 font-sans leading-relaxed">
                  {isEs
                    ? 'Inglés y español disponibles en FareHarbor según horario. Apoyo con dispositivo de traducción previa confirmación.'
                    : 'English and Spanish available on FareHarbor by departure. Assisted translation devices on prior confirmation.'}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-neutral-800/80 border border-neutral-700/60">
                <div className="flex items-center gap-2.5 mb-1.5">
                  <Award className="w-4 h-4 text-premium-gold shrink-0" />
                  <p className="font-display font-bold text-xs uppercase tracking-wider text-white">
                    {isEs ? 'Compromiso real' : 'Personal commitment'}
                  </p>
                </div>
                <p className="text-xs text-neutral-300 font-sans leading-relaxed">
                  {isEs
                    ? 'Dos vehículos eléctricos de estilo vintage cuidados por un equipo local que ama mostrar su ciudad.'
                    : 'Two vintage-style electric vehicles cared for by a local team passionate about sharing Barcelona.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;