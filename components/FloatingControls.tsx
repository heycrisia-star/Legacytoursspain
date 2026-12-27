import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BRAND_INFO } from '../data/campaign2027';
import { trackEvent } from '../utils/analytics';

const FloatingControls: React.FC = () => {
  const { language } = useLanguage();
  const isEs = language === 'es';

  const whatsappMessage = encodeURIComponent(
    isEs
      ? 'Hola Legacy Tours Spain, me gustaría información sobre los tours privados en tuk-tuk eléctrico vintage en Barcelona.'
      : 'Hello Legacy Tours Spain, I would like information about your private vintage electric tuk-tuk tours in Barcelona.'
  );
  const whatsappUrl = `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${whatsappMessage}`;

  return (
    <div className="fixed bottom-16 right-4 sm:bottom-6 sm:right-6 z-40">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={isEs ? 'Contactar por WhatsApp (+34 635 096 002)' : 'Contact via WhatsApp (+34 635 096 002)'}
        onClick={() => trackEvent('whatsapp_click', { location: 'floating_button' })}
        className="flex items-center gap-2.5 bg-neutral-900/95 hover:bg-neutral-800 text-white p-3.5 sm:px-5 sm:py-3.5 rounded-full shadow-lg hover:shadow-xl border border-premium-gold/40 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-premium-gold focus-visible:ring-offset-2"
      >
        <MessageCircle className="w-5 h-5 text-emerald-400 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline font-display font-bold uppercase tracking-wider text-[11px] whitespace-nowrap">
          WhatsApp · {BRAND_INFO.phoneDisplay}
        </span>
      </a>
    </div>
  );
};

export default FloatingControls;