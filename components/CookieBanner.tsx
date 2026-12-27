import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { getCookieConsent, setCookieConsent } from '../utils/analytics';

interface CookieBannerProps {
  onNavigate?: (path: string) => void;
}

const CookieBanner: React.FC<CookieBannerProps> = ({ onNavigate }) => {
  const { language } = useLanguage();
  const isEs = language === 'es';
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(getCookieConsent() === 'unset');
  }, []);

  if (!visible) return null;

  const handleChoice = (choice: 'accepted' | 'rejected') => {
    setCookieConsent(choice);
    setVisible(false);
  };

  return (
    <div
      className="fixed bottom-0 inset-x-0 sm:bottom-5 sm:left-5 sm:right-auto sm:max-w-md z-50 bg-neutral-900/95 backdrop-blur-md text-white sm:rounded-2xl px-4 py-2.5 sm:p-4 shadow-2xl border-t sm:border border-white/10"
      role="region"
      aria-label={isEs ? 'Preferencias de cookies' : 'Cookie preferences'}
    >
      <div className="flex flex-wrap sm:flex-col items-center sm:items-start justify-between gap-2.5">
        <p className="text-[11px] sm:text-xs font-sans text-white/85 leading-snug flex-1 min-w-[170px]">
          {isEs
            ? 'Analítica opcional (GA4) solo con tu permiso.'
            : 'Optional analytics (GA4) only with your consent.'}{' '}
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('/privacy')}
              className="underline text-premium-gold hover:text-white transition-colors"
            >
              {isEs ? 'Privacidad' : 'Privacy'}
            </button>
          )}
        </p>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => handleChoice('accepted')}
            className="px-3.5 py-1.5 rounded-full bg-premium-gold text-neutral-950 font-display font-bold text-[10px] uppercase tracking-wider hover:bg-amber-400 transition-colors"
          >
            {isEs ? 'Aceptar' : 'Accept'}
          </button>
          <button
            type="button"
            onClick={() => handleChoice('rejected')}
            className="px-3.5 py-1.5 rounded-full bg-white/10 text-white font-display font-bold text-[10px] uppercase tracking-wider hover:bg-white/20 transition-colors"
          >
            {isEs ? 'Rechazar' : 'Decline'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieBanner;
