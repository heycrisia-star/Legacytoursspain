import React, { useEffect } from 'react';
import { ArrowLeft, AlertCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { BRAND_INFO } from '../data/campaign2027';

interface LegalPageProps {
  type: 'privacy' | 'terms';
  onNavigate: (path: string) => void;
}

const LegalPage: React.FC<LegalPageProps> = ({ type, onNavigate }) => {
  const { language } = useLanguage();
  const isEs = language === 'es';

  useEffect(() => {
    const title =
      type === 'privacy'
        ? isEs
          ? 'Política de privacidad | Legacy Tours Spain'
          : 'Privacy Policy | Legacy Tours Spain'
        : isEs
          ? 'Términos y condiciones | Legacy Tours Spain'
          : 'Terms of Service | Legacy Tours Spain';
    document.title = title;
  }, [type, isEs]);

  return (
    <div className="bg-[#F9F8F6] min-h-[75vh] py-12 sm:py-16 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto space-y-8">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 text-xs font-display font-bold uppercase tracking-widest text-neutral-600 hover:text-premium-gold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{isEs ? 'Volver al inicio' : 'Back to home'}</span>
        </button>

        <div className="bg-white rounded-3xl border border-neutral-200 p-7 sm:p-10 shadow-sm space-y-6">
          <div className="flex items-start gap-3 p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-sans leading-relaxed">
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
            <p>
              {isEs
                ? 'Documento en fase de revisión: el texto legal definitivo (razón social, NIF, base jurídica, retención de datos y política exacta de cancelación/reembolsos) debe ser validado por el titular y su gestoría antes de publicar.'
                : 'Draft notice pending review: final legal wording (company details, tax ID, data retention and exact cancellation/refund policy) must be approved by the owner and legal advisor before publication.'}
            </p>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase text-neutral-900">
            {type === 'privacy'
              ? isEs
                ? 'Política de privacidad'
                : 'Privacy Policy'
              : isEs
                ? 'Términos de servicio'
                : 'Terms of Service'}
          </h1>

          {type === 'privacy' ? (
            <div className="space-y-4 text-sm font-sans text-neutral-700 leading-relaxed">
              <p>
                <strong>{isEs ? 'Contacto del proyecto: ' : 'Project contact: '}</strong>
                Legacy Tours Spain · {BRAND_INFO.addressShort} ·{' '}
                <a href={`mailto:${BRAND_INFO.email}`} className="underline hover:text-premium-gold">
                  {BRAND_INFO.email}
                </a>{' '}
                · {BRAND_INFO.phoneDisplay}.
              </p>
              <p>
                {isEs
                  ? 'Las reservas online se gestionan a través de FareHarbor, cuya política de privacidad y condiciones de tratamiento de datos se aplican durante el proceso de reserva.'
                  : 'Online bookings are processed through FareHarbor, whose own privacy policy applies during the checkout flow.'}
              </p>
              <p>
                {isEs
                  ? 'Este sitio solo envía eventos analíticos opcionales (Google Analytics 4) cuando aceptas las cookies en el aviso correspondiente.'
                  : 'This site only sends optional analytics events (Google Analytics 4) when you accept cookies in the consent banner.'}
              </p>
              <p>
                {isEs
                  ? 'Si nos contactas por WhatsApp o correo electrónico, utilizaremos tus datos únicamente para responder a tu consulta.'
                  : 'If you contact us via WhatsApp or email, we will use your details solely to respond to your inquiry.'}
              </p>
            </div>
          ) : (
            <div className="space-y-4 text-sm font-sans text-neutral-700 leading-relaxed">
              <p>
                {isEs
                  ? 'Los tours ofrecidos por Legacy Tours Spain son recorridos privados en tuk-tuk eléctrico de estilo vintage por el exterior de los monumentos de Barcelona. No incluyen entradas a monumentos, museos ni recogida en hoteles.'
                  : 'Tours operated by Legacy Tours Spain are private exterior sightseeing rides aboard vintage-style electric tuk-tuks in Barcelona. Admission tickets and hotel pickup are not included.'}
              </p>
              <p>
                {isEs
                  ? 'Cada vehículo admite un máximo de 4 pasajeros (incluidos niños). Los grupos de 5 a 8 personas requieren dos vehículos privados sujetos a disponibilidad.'
                  : 'Each vehicle accommodates a maximum of 4 passengers (including children). Groups of 5–8 require two private vehicles subject to availability.'}
              </p>
              <p>
                {isEs
                  ? 'Los precios, horarios disponibles, condiciones de cancelación, reembolsos y actuación en caso de lluvia o fuerza mayor se rigen por la confirmación exacta emitida por FareHarbor o el canal de reserva utilizado.'
                  : 'Pricing, departure availability, cancellation terms, refunds and weather procedures are governed by the exact confirmation issued by FareHarbor or your booking channel.'}
              </p>
              <p>
                {isEs
                  ? 'Para consultas o confirmaciones previas, contacta con nosotros en '
                  : 'For inquiries or prior confirmations, please contact us at '}
                <a href={`mailto:${BRAND_INFO.email}`} className="underline hover:text-premium-gold">
                  {BRAND_INFO.email}
                </a>{' '}
                {isEs ? 'o por teléfono/WhatsApp en ' : 'or via phone/WhatsApp at '}
                {BRAND_INFO.phoneDisplay}.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LegalPage;
