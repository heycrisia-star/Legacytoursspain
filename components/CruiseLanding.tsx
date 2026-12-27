import React from 'react';
import { Ship, Clock, Users, Navigation, ExternalLink, MapPin } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BRAND_INFO, CULTURAL_TOURS_2027 } from '../data/campaign2027';
import { trackEvent } from '../utils/analytics';

const CruiseLanding: React.FC = () => {
  const { language } = useLanguage();
  const isEs = language === 'es';

  React.useEffect(() => {
    document.title = isEs
      ? 'Tour privado en Barcelona para cruceristas | Legacy Tours Spain'
      : 'Barcelona Cruise Private Tour | Vintage Electric Tuk-Tuk | Legacy Tours Spain';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        'content',
        isEs
          ? 'Tours culturales privados en tuk-tuk eléctrico vintage en Barcelona (1 h, 90 min, 2 h y 3 h) ideales durante tu escala de crucero.'
          : 'Private Barcelona cultural tours in vintage-style electric tuk-tuks (1 h, 90 min, 2 h and 3 h) suited to your cruise stopover.'
      );
    }
  }, [isEs]);

  return (
    <div className="bg-[#F9F8F6] font-sans text-neutral-900">
      {/* Hero */}
      <section className="py-14 sm:py-20 px-4 sm:px-6 bg-white border-b border-neutral-200">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F9F8F6] border border-premium-gold/30 text-[11px] font-display font-bold uppercase tracking-widest text-neutral-800">
              <Ship className="w-3.5 h-3.5 text-premium-gold" />
              {isEs ? 'Escala de crucero en Barcelona' : 'Barcelona Cruise Stopover'}
            </span>
            <h1 className="text-3xl sm:text-5xl font-display font-bold text-neutral-900 uppercase tracking-tight leading-tight">
              {isEs
                ? 'Aprovecha tu escala con un tour privado'
                : 'Make the most of your port day privately'}
            </h1>
            <p className="text-base sm:text-lg text-neutral-600 leading-relaxed">
              {isEs
                ? 'Descubre la arquitectura modernista y las vistas de Barcelona en un tuk-tuk eléctrico vintage solo para tu grupo, sin autobuses llenos.'
                : 'Explore Barcelona’s Modernist landmarks and viewpoints in a private vintage-style electric tuk-tuk — just your group, no crowded buses.'}
            </p>
            <p className="text-xs text-neutral-500 flex items-start gap-2">
              <MapPin className="w-4 h-4 text-premium-gold shrink-0 mt-0.5" />
              <span>
                {isEs
                  ? `Salida y regreso en ${BRAND_INFO.addressNoteEs}. No incluye recogida en puerto ni hotel.`
                  : `Meeting point at ${BRAND_INFO.addressNoteEn}. Port/hotel pickup is not included.`}
              </span>
            </p>
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl bg-stone-200">
              <img
                src="/images/2027/gallery/car-skyline-panorama-1000.jpg"
                alt={isEs ? 'Tuk-tuk vintage con vistas panorámicas de Barcelona' : 'Vintage tuk-tuk overlooking Barcelona'}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4 Cultural Tour options */}
      <section className="py-16 px-4 sm:px-6 max-w-6xl mx-auto space-y-10">
        <div className="text-center space-y-2">
          <h2 className="text-3xl sm:text-4xl font-display font-bold uppercase text-neutral-900">
            {isEs ? 'Elige la duración según tu escala' : 'Choose the right duration for your stopover'}
          </h2>
          <p className="text-sm text-neutral-600">
            {isEs
              ? 'Máximo 4 pasajeros por coche (incluidos niños). 5–8 personas requieren dos coches privados sujetos a disponibilidad.'
              : 'Up to 4 passengers per car (including children). Groups of 5–8 require two private cars subject to availability.'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {CULTURAL_TOURS_2027.map((tour) => (
            <div
              key={tour.id}
              className="bg-white rounded-3xl p-6 border border-neutral-200 shadow-sm flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-display font-bold uppercase tracking-widest text-premium-gold">
                    {isEs ? tour.durationEs : tour.durationEn} · {tour.sightsCount} {isEs ? 'puntos' : 'sights'}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold uppercase text-neutral-900">{tour.name}</h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {isEs ? tour.shortDescEs : tour.shortDescEn}
                </p>
              </div>
              <a
                href={tour.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent('check_availability_click', {
                    location: 'cruise_landing',
                    tour: tour.id,
                    fareharbor_item: tour.fareharborItemId || '',
                  })
                }
                className="inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-neutral-900 hover:bg-premium-gold text-white font-display font-bold text-xs uppercase tracking-widest transition-colors"
              >
                <span>{isEs ? 'Ver disponibilidad' : 'Check availability'}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>

        {/* Highlights strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-6">
          {[
            {
              icon: Users,
              title: isEs ? '100 % privado' : '100% private',
              desc: isEs ? 'Solo tu grupo y tu guía local.' : 'Only your group and local guide.',
            },
            {
              icon: Clock,
              title: isEs ? 'Cuatro duraciones' : 'Four durations',
              desc: isEs ? '1 h, 90 min, 2 h o 3 h.' : '1 h, 90 min, 2 h or 3 h.',
            },
            {
              icon: Navigation,
              title: isEs ? 'Rutas exteriores claras' : 'Clear exterior routes',
              desc: isEs ? 'Sin entradas incluidas ni sorpresas.' : 'No admission tickets included.',
            },
          ].map(({ icon: Icon, title, desc }, i) => (
            <div key={i} className="bg-white rounded-2xl p-5 border border-neutral-200 flex items-start gap-3">
              <Icon className="w-5 h-5 text-premium-gold shrink-0 mt-0.5" />
              <div>
                <p className="font-display font-bold text-sm uppercase text-neutral-900">{title}</p>
                <p className="text-xs text-neutral-600 mt-0.5">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default CruiseLanding;
