import React from 'react';
import { CarFront, Zap, Eye } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

const Experience: React.FC = () => {
  const { language } = useLanguage();
  const isEs = language === 'es';

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 bg-white border-b border-neutral-200/70">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {/* Feature 1 */}
          <div className="flex flex-col items-center text-center space-y-4 p-8 rounded-3xl bg-[#F9F8F6] border border-neutral-200/70">
            <div className="w-14 h-14 rounded-2xl bg-white border border-neutral-200/70 text-premium-gold flex items-center justify-center">
              <CarFront className="w-7 h-7" />
            </div>
            <div className="space-y-2">
              <h3 className="text-base font-display font-bold text-neutral-900 uppercase tracking-wider">
                {isEs ? 'Estética vintage y privacidad' : 'Vintage style & privacy'}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 font-sans leading-relaxed">
                {isEs
                  ? 'Tuk-tuks eléctricos de estética vintage para hasta 4 pasajeros por coche (incluidos niños). 100 % privado: nunca mezclamos grupos.'
                  : 'Vintage-style electric tuk-tuks seating up to 4 passengers per car (including children). 100% private: we never mix groups.'}
              </p>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="flex flex-col items-center text-center space-y-4 p-8 rounded-3xl bg-[#F9F8F6] border border-neutral-200/70">
            <div className="w-14 h-14 rounded-2xl bg-white border border-neutral-200/70 text-premium-gold flex items-center justify-center">
              <Zap className="w-7 h-7" />
            </div>
            <div className="space-y-2">
              <h3 className="text-base font-display font-bold text-neutral-900 uppercase tracking-wider">
                {isEs ? '100 % eléctrico y silencioso' : '100% electric & quiet'}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 font-sans leading-relaxed">
                {isEs
                  ? 'Desplazamiento suave y sin emisiones para escuchar las historias de tu guía y disfrutar de Barcelona con calma.'
                  : 'Smooth, zero-emission rides so you can hear your guide’s stories and enjoy Barcelona at a relaxed pace.'}
              </p>
            </div>
          </div>

          {/* Feature 3 */}
          <div className="flex flex-col items-center text-center space-y-4 p-8 rounded-3xl bg-[#F9F8F6] border border-neutral-200/70">
            <div className="w-14 h-14 rounded-2xl bg-white border border-neutral-200/70 text-premium-gold flex items-center justify-center">
              <Eye className="w-7 h-7" />
            </div>
            <div className="space-y-2">
              <h3 className="text-base font-display font-bold text-neutral-900 uppercase tracking-wider">
                {isEs ? 'Vistas exteriores y miradores' : 'Exterior sights & viewpoints'}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 font-sans leading-relaxed">
                {isEs
                  ? 'Admira las fachadas modernistas desde el vehículo, con paradas fotográficas en el exterior del MNAC (2 h) y un segundo punto en Montjuïc (3 h).'
                  : 'Take in Modernist façades from the street, with scheduled photo stops outside the MNAC (2 h) and a second Montjuïc spot (3 h).'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;