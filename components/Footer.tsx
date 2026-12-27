import React from 'react';
import { Phone, Mail, Instagram, MapPin } from 'lucide-react';
import { SOCIAL_LINKS, GOOGLE_MAPS_URL } from '../constants';
import { useLanguage } from '../context/LanguageContext';
import { BRAND_INFO, CULTURAL_TOURS_2027 } from '../data/campaign2027';

interface FooterProps {
  onOpenFAQ: () => void;
  contactRef: React.RefObject<HTMLDivElement>;
  onNavigate?: (path: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onOpenFAQ, contactRef, onNavigate }) => {
  const { t, language } = useLanguage();
  const isEs = language === 'es';

  const handleLink = (e: React.MouseEvent, path: string) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer ref={contactRef} className="border-t border-neutral-200 bg-white pt-14 pb-24 px-6 text-premium-text">
      <div className="max-w-6xl mx-auto flex flex-col items-center text-center space-y-12">
        {/* Contact Us */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          <div className="flex flex-col items-center space-y-2.5">
            <div className="p-3 bg-[#F9F8F6] rounded-full text-premium-gold">
              <Phone className="w-5 h-5" />
            </div>
            <h4 className="font-display font-bold uppercase tracking-widest text-xs">
              {t('footer.callUs') || (isEs ? 'Teléfono / WhatsApp' : 'Call / WhatsApp')}
            </h4>
            <a
              href={BRAND_INFO.phoneHref}
              className="block text-neutral-700 hover:text-premium-gold transition-colors font-sans text-sm"
            >
              {BRAND_INFO.phoneDisplay}
            </a>
          </div>

          <div className="flex flex-col items-center space-y-2.5">
            <div className="p-3 bg-[#F9F8F6] rounded-full text-premium-gold">
              <Mail className="w-5 h-5" />
            </div>
            <h4 className="font-display font-bold uppercase tracking-widest text-xs">
              {t('footer.email') || 'Email'}
            </h4>
            <a
              href={`mailto:${BRAND_INFO.email}`}
              className="text-neutral-700 hover:text-premium-gold transition-colors font-sans text-sm"
            >
              {BRAND_INFO.email}
            </a>
          </div>

          <div className="flex flex-col items-center space-y-2.5">
            <div className="p-3 bg-[#F9F8F6] rounded-full text-premium-gold">
              <MapPin className="w-5 h-5" />
            </div>
            <h4 className="font-display font-bold uppercase tracking-widest text-xs">
              {t('footer.locateUs') || (isEs ? 'Punto de encuentro' : 'Meeting Point')}
            </h4>
            <a
              href={GOOGLE_MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-700 hover:text-premium-gold transition-colors font-sans text-xs px-4 leading-relaxed"
            >
              {isEs ? BRAND_INFO.addressNoteEs : BRAND_INFO.addressNoteEn}
            </a>
          </div>
        </div>

        {/* 4 Cultural Tour links */}
        <div className="w-full pt-8 border-t border-neutral-100 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs font-sans text-neutral-600">
          {[...CULTURAL_TOURS_2027].reverse().map((tour) => (
            <a
              key={tour.id}
              href={`/tours/${tour.slug}`}
              onClick={(e) => handleLink(e, `/tours/${tour.slug}`)}
              className="hover:text-premium-gold transition-colors font-medium"
            >
              {tour.name}
            </a>
          ))}
        </div>

        {/* Logo */}
        <div className="flex flex-col items-center">
          <img
            src="https://res.cloudinary.com/dk7xpxrvh/image/upload/v1771317526/ultimo_intento_yrsutn.png"
            alt="Legacy Tours Spain"
            onError={(e) => {
              (e.currentTarget as HTMLImageElement).src = '/logo-legacy.png';
            }}
            className="h-28 w-auto object-contain"
          />
        </div>

        {/* Socials */}
        <div className="flex flex-wrap justify-center items-center gap-5">
          {SOCIAL_LINKS.map((link) => {
            let IconComponent: React.ReactNode;
            if (link.icon === 'instagram') IconComponent = <Instagram className="w-6 h-6" />;
            else if (link.icon === 'facebook') {
              IconComponent = (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              );
            } else if (link.icon === 'tiktok') {
              IconComponent = (
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
              );
            }
            if (!IconComponent) return null;
            return (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3.5 rounded-2xl bg-[#F9F8F6] border border-neutral-200 text-neutral-700 hover:bg-neutral-900 hover:text-premium-gold transition-colors"
                aria-label={link.name}
              >
                {IconComponent}
              </a>
            );
          })}
        </div>

        {/* Quick Links — REAL legal links */}
        <div className="flex flex-wrap gap-6 text-xs text-neutral-600 font-sans uppercase tracking-widest border-t border-neutral-100 pt-8 w-full justify-center items-center">
          <a href="/blog" onClick={(e) => handleLink(e, '/blog')} className="hover:text-premium-gold font-bold transition-colors">
            Blog
          </a>
          <a
            href="/barcelona-cruise-private-tour"
            onClick={(e) => handleLink(e, '/barcelona-cruise-private-tour')}
            className="hover:text-premium-gold transition-colors"
          >
            {isEs ? 'Cruceros' : 'Cruise Tours'}
          </a>
          <button type="button" onClick={onOpenFAQ} className="hover:text-premium-gold transition-colors">
            {t('nav.faq') || 'FAQ'}
          </button>
          <a href="/privacy" onClick={(e) => handleLink(e, '/privacy')} className="hover:text-premium-gold transition-colors">
            {isEs ? 'Política de privacidad' : 'Privacy Policy'}
          </a>
          <a href="/terms" onClick={(e) => handleLink(e, '/terms')} className="hover:text-premium-gold transition-colors">
            {isEs ? 'Términos de servicio' : 'Terms of Service'}
          </a>
        </div>

        <p className="text-[11px] text-neutral-500 font-sans tracking-wide max-w-xl mx-auto leading-relaxed">
          {isEs
            ? 'Legacy Tours Spain · Proyecto local y familiar · Los primeros tuk-tuks eléctricos de estilo vintage de Barcelona.'
            : "Legacy Tours Spain · Local, family-run project · Barcelona's first vintage-style electric tuk-tuk tours."}
        </p>

        <p className="text-[10px] text-neutral-400 font-sans tracking-widest uppercase">
          © {new Date().getFullYear()} Legacy Tours Spain. {t('footer.rights') || 'All rights reserved.'}
        </p>
      </div>
    </footer>
  );
};

export default Footer;