import React, { useEffect } from 'react';
import { X, ChevronDown, ChevronUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { COMPLIANT_FAQS_ES, COMPLIANT_FAQS_EN } from '../data/campaign2027';

interface FAQModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const FAQModal: React.FC<FAQModalProps> = ({ isOpen, onClose }) => {
  const { language } = useLanguage();
  const isEs = language === 'es';
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  const faqs = isEs ? COMPLIANT_FAQS_ES : COMPLIANT_FAQS_EN;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
    >
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-2xl max-h-[82vh] bg-white border border-neutral-200 rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-6 border-b border-neutral-100 bg-white">
          <h2 className="text-2xl font-display font-bold text-neutral-900 tracking-wide uppercase">
            {isEs ? 'Preguntas frecuentes' : 'Frequently Asked Questions'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={isEs ? 'Cerrar' : 'Close'}
            className="p-2 text-neutral-500 hover:text-neutral-900 transition-colors rounded-full hover:bg-neutral-100"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 divide-y divide-neutral-100">
          {faqs.map((faq, index) => (
            <div key={index}>
              <button
                type="button"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                aria-expanded={openIndex === index}
                className="w-full flex items-center justify-between gap-4 py-4 text-left"
              >
                <span
                  className={`text-base font-display font-semibold tracking-wide transition-colors ${
                    openIndex === index ? 'text-premium-gold' : 'text-neutral-900'
                  }`}
                >
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-premium-gold shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-neutral-400 shrink-0" />
                )}
              </button>

              {openIndex === index && (
                <div className="pb-4 pr-6">
                  <p className="text-sm text-neutral-600 font-sans leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQModal;