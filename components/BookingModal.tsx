import React from 'react';
import { X, MessageCircle, ExternalLink, ShieldCheck } from 'lucide-react';
import { BOOKING_URL, BRAND_INFO_SAFE } from './bookingHelpers';
import { useLanguage } from '../context/LanguageContext';
import { trackEvent } from '../utils/analytics';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenGuide: () => void;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose }) => {
  const { language } = useLanguage();
  const isEs = language === 'es';

  if (!isOpen) return null;

  const whatsappUrl = `https://wa.me/${BRAND_INFO_SAFE.whatsapp}?text=${encodeURIComponent(
    isEs
      ? 'Hola Legacy Tours Spain, quiero consultar disponibilidad para un tour privado.'
      : 'Hello Legacy Tours Spain, I would like to check availability for a private tour.'
  )}`;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="absolute inset-0 bg-black/55 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-lg bg-[#F9F8F6] border border-neutral-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        <div className="flex items-center justify-between px-6 py-5 border-b border-neutral-200 bg-white">
          <h2 className="text-xl font-display font-bold text-neutral-900 tracking-wider uppercase">
            {isEs ? 'Reserva directa' : 'Book Direct'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={isEs ? 'Cerrar' : 'Close'}
            className="p-2 text-neutral-500 hover:text-neutral-900 transition-colors rounded-full hover:bg-neutral-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="p-6 rounded-2xl border border-premium-gold/40 bg-white shadow-sm space-y-4">
            <div className="space-y-1">
              <h3 className="font-display font-bold text-lg text-neutral-900 uppercase tracking-wide">
                {isEs ? 'Disponibilidad en tiempo real' : 'Live availability on FareHarbor'}
              </h3>
              <p className="text-sm text-neutral-600 font-sans leading-relaxed">
                {isEs
                  ? 'Elige fecha, hora y tour cultural directamente en nuestro calendario oficial FareHarbor.'
                  : 'Select your date, departure time and cultural tour directly on our official FareHarbor calendar.'}
              </p>
            </div>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackEvent('check_availability_click', { location: 'booking_modal', tour: 'general' });
                onClose();
              }}
              className="w-full py-3.5 bg-neutral-900 hover:bg-premium-gold text-white font-display font-bold uppercase tracking-widest text-xs rounded-full flex items-center justify-center gap-2 shadow-md transition-colors"
            >
              <span>{isEs ? 'Ver disponibilidad' : 'Check availability'}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="p-6 rounded-2xl border border-neutral-200 bg-white shadow-sm space-y-4">
            <div className="space-y-1">
              <h3 className="font-display font-bold text-base text-neutral-900 uppercase tracking-wide">
                {isEs ? '¿Prefieres consultarnos antes?' : 'Prefer to ask first?'}
              </h3>
              <p className="text-sm text-neutral-600 font-sans leading-relaxed">
                {isEs
                  ? 'Atención personal por WhatsApp para grupos de 5–8 personas, dudas sobre niños, carritos o idioma.'
                  : 'Personal assistance on WhatsApp for groups of 5–8, children, strollers or language confirmation.'}
              </p>
            </div>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackEvent('whatsapp_click', { location: 'booking_modal' });
                onClose();
              }}
              className="w-full py-3.5 bg-white hover:bg-stone-100 text-neutral-900 border border-neutral-300 font-display font-bold uppercase tracking-widest text-xs rounded-full flex items-center justify-center gap-2 transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-700" />
              <span>WhatsApp · {BRAND_INFO_SAFE.phone}</span>
            </a>
          </div>

          <div className="flex items-center justify-center gap-2 text-xs text-neutral-500 font-sans pt-1">
            <ShieldCheck className="w-4 h-4 text-emerald-700" />
            <span>
              {isEs
                ? 'Tours 100 % privados · Máximo 4 pasajeros por coche'
                : '100% private tours · Up to 4 guests per vehicle'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
