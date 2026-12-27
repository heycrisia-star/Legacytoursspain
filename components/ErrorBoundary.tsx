import React from 'react';
import { BRAND_INFO } from '../data/campaign2027';

interface ErrorBoundaryState {
  hasError: boolean;
}

class ErrorBoundary extends React.Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error): void {
    console.error('Legacy Tours Spain UI error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#F9F8F6] text-[#1a1a1a] flex items-center justify-center p-6 text-center">
          <div className="max-w-md bg-white border border-neutral-200 rounded-3xl p-8 shadow-lg space-y-5">
            <h1 className="font-display text-3xl font-bold uppercase tracking-tight">Legacy Tours Spain</h1>
            <p className="text-sm text-neutral-600 leading-relaxed">
              We are momentarily unable to display part of the page. You can check live availability directly on FareHarbor or contact us on WhatsApp.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href={BRAND_INFO.generalBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-neutral-900 text-white font-display font-bold text-xs uppercase tracking-widest hover:bg-premium-gold transition-colors"
              >
                Check availability
              </a>
              <a
                href={`https://wa.me/${BRAND_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full border border-neutral-300 text-neutral-900 font-display font-bold text-xs uppercase tracking-widest hover:border-premium-gold transition-colors"
              >
                WhatsApp {BRAND_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
