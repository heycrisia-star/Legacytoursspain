import React, { useState, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import ErrorBoundary from './components/ErrorBoundary';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import BrandStory from './components/BrandStory';
import Experience from './components/Experience';
import ToursGrid from './components/ToursGrid';
import TourPage from './components/TourPage';
import Reviews from './components/Reviews';
import FAQSection from './components/FAQSection';
import Footer from './components/Footer';
import FAQModal from './components/FAQModal';
import FloatingControls from './components/FloatingControls';
import CookieBanner from './components/CookieBanner';
import LegalPage from './components/LegalPage';
import InstantBookingForm from './components/InstantBookingForm';
import { useLanguage } from './context/LanguageContext';
import LanguageSelector from './components/LanguageSelector';
import CruiseLanding from './components/CruiseLanding';
import BookingModal from './components/BookingModal';
import BlogIndex from './components/Blog/BlogIndex';
import BlogPostView from './components/Blog/BlogPostView';
import { BLOG_POSTS } from './data/blogPosts';
import { CULTURAL_TOURS_2027 } from './data/campaign2027';

function App() {
  const { t, language } = useLanguage();
  const isEs = language === 'es';
  const [isFAQOpen, setIsFAQOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showPinPrompt, setShowPinPrompt] = useState(false);
  const [pin, setPin] = useState('');
  const [currentPath, setCurrentPath] = useState(window.location.pathname);
  const longPressTimer = useRef<number | null>(null);

  const navigate = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  React.useEffect(() => {
    const handlePopState = () => setCurrentPath(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Track GA4 pageviews on client-side navigation (respects consent set in index.html / CookieBanner)
  React.useEffect(() => {
    if (typeof window !== 'undefined' && (window as any).gtag) {
      (window as any).gtag('config', 'G-RS5S51C7J5', {
        page_path: currentPath,
        page_location: window.location.href,
      });
    }
  }, [currentPath]);

  const contactRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { key: 'tours', label: t('nav.tours') || 'Tours' },
    { key: 'reviews', label: t('nav.reviews') || (isEs ? 'Reseñas' : 'Reviews') },
    { key: 'galeria', label: isEs ? 'Galería' : 'Gallery' },
    { key: 'blog', label: 'Blog' },
    { key: 'faq', label: t('nav.faq') || 'FAQ' },
    { key: 'contact', label: t('nav.contact') || (isEs ? 'Contacto' : 'Contact') },
  ];

  // Hidden access trigger: Long press on logo (optimized for mobile 1.2s hold)
  const handleLogoPressStart = () => {
    if (longPressTimer.current) clearTimeout(longPressTimer.current);
    longPressTimer.current = window.setTimeout(() => {
      setShowPinPrompt(true);
    }, 1200);
  };

  const handleLogoPressEnd = () => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
  };

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pin === '1234') {
      setIsBookingOpen(true);
      setShowPinPrompt(false);
      setPin('');
    } else {
      alert(t('admin.incorrect') || 'Código incorrecto');
      setPin('');
    }
  };

  const scrollToSection = (id: string) => {
    if (id === 'blog') {
      navigate('/blog');
      return;
    }

    const doScroll = () => {
      if (id === 'contact' && contactRef.current) {
        contactRef.current.scrollIntoView({ behavior: 'smooth' });
      } else {
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: 'smooth' });
        else if (id === 'faq') setIsFAQOpen(true);
      }
    };

    if (currentPath !== '/') {
      navigate('/');
      setTimeout(doScroll, 120);
      return;
    }

    doScroll();
  };

  // Match dynamic routes
  const currentPostSlug = currentPath.startsWith('/blog/') ? currentPath.replace('/blog/', '').replace(/\/$/, '') : null;
  const currentPost = currentPostSlug ? BLOG_POSTS.find((p) => p.slug === currentPostSlug) : null;

  const currentTourSlug = currentPath.startsWith('/tours/') ? currentPath.replace('/tours/', '').replace(/\/$/, '') : null;
  const currentTour = currentTourSlug ? CULTURAL_TOURS_2027.find((tr) => tr.slug === currentTourSlug) : null;

  return (
    <ErrorBoundary>
      <div className="min-h-screen overflow-x-clip bg-premium-bg text-premium-text selection:bg-premium-gold/30 selection:text-black font-sans antialiased">
        {/* Fixed Header — compact on mobile to keep Hero car & CTA cleanly above the fold */}
        <header className="fixed top-0 inset-x-0 z-40 bg-white/95 backdrop-blur-md border-b border-black/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 sm:h-20 flex justify-between items-center gap-2">
            {/* Logo */}
            <div
              onMouseDown={handleLogoPressStart}
              onMouseUp={handleLogoPressEnd}
              onTouchStart={handleLogoPressStart}
              onTouchEnd={handleLogoPressEnd}
              className="cursor-pointer shrink-0"
            >
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('/');
                }}
                className="block"
              >
                <img
                  src="https://res.cloudinary.com/dk7xpxrvh/image/upload/v1771317526/ultimo_intento_yrsutn.png"
                  alt="Legacy Tours Spain"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).src = '/logo-legacy.png';
                  }}
                  className="h-12 sm:h-16 w-auto object-contain"
                />
              </a>
            </div>

            <div className="flex items-center gap-2 sm:gap-5">
              {/* Desktop Nav */}
              <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
                {navItems.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => scrollToSection(item.key)}
                    className={`text-xs font-sans font-semibold tracking-widest uppercase transition-colors ${
                      (item.key === 'blog' && currentPath.startsWith('/blog')) ||
                      (item.key === 'tours' && currentPath.startsWith('/tours'))
                        ? 'text-premium-gold'
                        : 'text-neutral-600 hover:text-premium-gold'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>

              <LanguageSelector />

              {/* Mobile Hamburger */}
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-2.5 rounded-xl text-neutral-800 hover:bg-neutral-100 transition-colors"
                aria-label={isMobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6 text-neutral-900" />
                ) : (
                  <Menu className="w-6 h-6 text-neutral-900" />
                )}
              </button>
            </div>
          </div>

          {/* Mobile Nav Dropdown */}
          {isMobileMenuOpen && (
            <div className="lg:hidden bg-white border-b border-neutral-200 px-6 py-5 shadow-xl">
              <nav className="flex flex-col space-y-2" aria-label="Mobile navigation">
                {navItems.map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      scrollToSection(item.key);
                    }}
                    className={`text-left text-base font-display font-bold uppercase tracking-wider py-2.5 transition-colors ${
                      item.key === 'blog' && currentPath.startsWith('/blog')
                        ? 'text-premium-gold'
                        : 'text-neutral-800 hover:text-premium-gold'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>
          )}
        </header>

        <main className="flex flex-col pt-16 sm:pt-20">
          {currentPath === '/privacy' ? (
            <LegalPage type="privacy" onNavigate={navigate} />
          ) : currentPath === '/terms' ? (
            <LegalPage type="terms" onNavigate={navigate} />
          ) : currentPath === '/barcelona-cruise-private-tour' ? (
            <CruiseLanding />
          ) : currentTour ? (
            <TourPage tour={currentTour} onNavigate={navigate} />
          ) : currentPath.startsWith('/blog/') && currentPost ? (
            <BlogPostView
              post={currentPost}
              onBack={() => navigate('/blog')}
              onSelectPost={(slug) => navigate(`/blog/${slug}`)}
              onOpenBooking={() => setIsBookingModalOpen(true)}
            />
          ) : currentPath === '/blog' || currentPath.startsWith('/blog/') ? (
            <BlogIndex
              onSelectPost={(slug) => navigate(`/blog/${slug}`)}
              onOpenBooking={() => setIsBookingModalOpen(true)}
            />
          ) : (
            <>
              <Hero onOpenBooking={() => setIsBookingModalOpen(true)} />
              <div id="tours">
                <ToursGrid onNavigate={navigate} />
              </div>
              <div id="reviews">
                <Reviews />
              </div>
              <Gallery />
              <Experience />
              <BrandStory />
              <FAQSection />
            </>
          )}
        </main>

        <Footer
          onOpenFAQ={() => setIsFAQOpen(true)}
          contactRef={contactRef}
          onNavigate={navigate}
        />

        <FloatingControls />
        <CookieBanner onNavigate={navigate} />

        {isBookingOpen && <InstantBookingForm onClose={() => setIsBookingOpen(false)} />}

        <FAQModal isOpen={isFAQOpen} onClose={() => setIsFAQOpen(false)} />

        <BookingModal
          isOpen={isBookingModalOpen}
          onClose={() => setIsBookingModalOpen(false)}
          onOpenGuide={() => {}}
        />

        {/* Hidden Admin PIN Prompt Modal */}
        {showPinPrompt && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md">
            <div className="bg-white p-8 rounded-3xl shadow-2xl max-w-xs w-full text-center space-y-4">
              <h3 className="font-display font-bold uppercase tracking-widest text-neutral-900 text-sm">
                Acceso Gestor Legacy
              </h3>
              <p className="text-xs text-neutral-400 font-sans">Introduce tu clave de 4 dígitos</p>
              <form onSubmit={handlePinSubmit} className="space-y-4">
                <input
                  type="password"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={4}
                  autoFocus
                  placeholder="••••"
                  className="w-full text-center text-3xl font-mono tracking-[0.5em] border-b-2 border-premium-gold py-2 focus:outline-none bg-transparent"
                  value={pin}
                  onChange={(p) => setPin(p.target.value)}
                />
                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setShowPinPrompt(false);
                      setPin('');
                    }}
                    className="flex-1 py-3 text-xs font-bold uppercase tracking-widest text-neutral-500 bg-neutral-100 rounded-xl hover:bg-neutral-200 transition-colors"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-premium-gold text-white rounded-xl text-xs font-bold uppercase tracking-widest hover:bg-yellow-600 transition-colors shadow-md"
                  >
                    Entrar
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </ErrorBoundary>
  );
}

export default App;