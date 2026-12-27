import React, { useState } from 'react';
import { ChevronDown, ChevronUp, MapPin, MessageCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BRAND_INFO, COMPLIANT_FAQS_ES, COMPLIANT_FAQS_EN } from '../data/campaign2027';
import { trackEvent } from '../utils/analytics';

const FAQSection: React.FC = () => {
  const { language } = useLanguage();
  const isEs = language === 'es';
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqs = isEs ? COMPLIANT_FAQS_ES : COMPLIANT_FAQS_EN;

  return (
    <section id="faq" className="py-16 sm:py-24 px-4 sm:px-6 bg-white border-b border-neutral-200/70">
      <div className="max-w-4xl mx-auto space-y-10">
        <div className="text-center space-y-3">
          <p className="text-xs font-sans font-semibold tracking-[0.28em] uppercase text-premium-gold">
            {isEs ? 'Información práctica' : 'Practical information'}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-900 uppercase tracking-tight">
            {isEs ? 'Preguntas frecuentes' : 'Frequently Asked Questions'}
          </h2>
          <p className="inline-flex items-center justify-center gap-2 text-xs sm:text-sm font-sans text-neutral-600">
            <MapPin className="w-4 h-4 text-premium-gold shrink-0" />
            <span>{isEs ? BRAND_INFO.addressNoteEs : BRAND_INFO.addressNoteEn}</span>
          </p>
        </div>

        <div className="divide-y divide-neutral-200 rounded-3xl border border-neutral-200 bg-[#F9F8F6] px-5 sm:px-8">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left focus:outline-none focus-visible:text-premium-gold"
                >
                  <span
                    className={`font-display text-base sm:text-lg font-semibold tracking-wide transition-colors ${
                      isOpen ? 'text-premium-gold' : 'text-neutral-900'
                    }`}
                  >
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-premium-gold shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-neutral-500 shrink-0" />
                  )}
                </button>
                {isOpen && (
                  <div className="pb-5 pr-6 text-sm font-sans text-neutral-700 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="text-center">
          <a
            href={`https://wa.me/${BRAND_INFO.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent('whatsapp_click', { location: 'faq_section' })}
            className="inline-flex items-center gap-2 text-xs font-display font-bold uppercase tracking-widest text-neutral-800 hover:text-premium-gold transition-colors underline decoration-neutral-300 underline-offset-4"
          >
            <MessageCircle className="w-4 h-4 text-emerald-700" />
            <span>
              {isEs
                ? '¿Dudas sobre niños, carritos o idioma? Escríbenos por WhatsApp'
                : 'Questions about children, strollers or language? Message us on WhatsApp'}
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
