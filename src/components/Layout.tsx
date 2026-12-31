import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MessageCircle, ChevronUp, Car, MapPin, Tag } from 'lucide-react';
import { cn } from '@/lib/utils';
import mrsLogo from '@/assets/mrs-logo.png';

interface LayoutProps {
  children: React.ReactNode;
}

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Our Fleet', href: '/inventory' },
  { name: 'Services', href: '/services' },
  { name: 'Locations', href: '/#locations' },
  { name: 'Offers', href: '/#offers' },
  { name: 'Contact', href: '/contact' },
];

export default function Layout({ children }: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowBackToTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToBookingForm = () => {
    if (location.pathname === '/') {
      document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = '/#booking-form';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-card focus:px-4 focus:py-2 focus:text-foreground">Skip to content</a>
      <header className={cn(isScrolled || !isHome ? "header-sticky" : "header-home")}>
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between gap-5 py-3">
            <div className="flex justify-start lg:w-0 lg:flex-1">
              <Link to="/" className="flex shrink-0 items-center gap-3" aria-label="MRS Car Rental home">
                <img 
                  src={mrsLogo} 
                  alt="MRS Car Rental Logo" 
                  className="h-11 w-auto rounded-sm object-contain sm:h-12"
                />
              </Link>
            </div>

            <nav aria-label="Main navigation" className="hidden items-center gap-6 xl:flex">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    "nav-link",
                    location.pathname === item.href.split('#')[0] && item.href !== '/#locations' && item.href !== '/#offers' && "active",
                    !isScrolled && isHome && "nav-link-on-dark"
                  )}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            <div className="hidden items-center justify-end gap-3 xl:flex">
              <a
                href="tel:+2348026149390"
                className={cn("inline-flex items-center gap-2 px-2 py-2 text-sm font-semibold transition-colors hover:text-primary", !isScrolled && isHome && "text-secondary-foreground")}
              >
                <Phone className="h-4 w-4" />
                <span>0802 614 9390</span>
              </a>
              <button
                onClick={scrollToBookingForm}
                className="btn-primary px-5 py-2.5"
              >
                Book Now
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                type="button"
                className={cn(
                  "focus-ring inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors xl:hidden",
                  isScrolled || !isHome ? "text-foreground hover:bg-muted" : "text-secondary-foreground hover:bg-secondary-foreground/10"
                )}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={mobileMenuOpen}
              >
                {mobileMenuOpen ? (
                  <X className="block h-6 w-6" aria-hidden="true" />
                ) : (
                  <Menu className="block h-6 w-6" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="absolute left-0 right-0 top-full z-50 border-t border-border/70 bg-card text-card-foreground shadow-elegant xl:hidden">
            <nav aria-label="Mobile navigation" className="mx-auto max-w-[1440px] px-4 py-4 sm:px-6">
              <div className="grid gap-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={cn(
                    "focus-ring flex min-h-12 items-center justify-between rounded-xl px-4 text-base font-semibold transition-colors hover:bg-accent",
                    location.pathname === item.href.split('#')[0] && item.href !== '/#locations' && item.href !== '/#offers' && "bg-accent text-accent-foreground"
                  )}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.name}
                  {item.name === 'Our Fleet' && <Car className="h-4 w-4" aria-hidden="true" />}
                  {item.name === 'Locations' && <MapPin className="h-4 w-4" aria-hidden="true" />}
                  {item.name === 'Offers' && <Tag className="h-4 w-4" aria-hidden="true" />}
                </Link>
              ))}
              <Link to="/faqs" className="focus-ring flex min-h-12 items-center rounded-xl px-4 text-base font-semibold text-muted-foreground hover:bg-accent hover:text-foreground" onClick={() => setMobileMenuOpen(false)}>FAQs</Link>
              </div>
              <div className="mt-4 grid gap-3 border-t border-border pt-4">
                <a
                  href="tel:+2348026149390"
                  className="flex min-h-12 items-center gap-2 px-4 font-semibold text-foreground hover:text-primary"
                >
                  <Phone className="h-4 w-4" />
                  0802 614 9390
                </a>
                <button
                  onClick={() => {
                    scrollToBookingForm();
                    setMobileMenuOpen(false);
                  }}
                  className="btn-primary min-h-12 w-full"
                >
                  Book Now
                </button>
              </div>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main id="main-content">{children}</main>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground">
        <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-10 lg:py-16">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 xl:grid-cols-4">
            <div className="md:col-span-2">
              <div className="mb-5 flex items-center gap-3">
                <img 
                  src={mrsLogo} 
                  alt="MRS Car Rental Logo" 
                  className="h-12 w-auto rounded-sm object-contain"
                />
              </div>
              <p className="max-w-lg text-sm leading-7 text-secondary-foreground/70 sm:text-base">
                Premium car rental and chauffeur-driven transportation across Lagos, Abuja and beyond. Travel with comfort, care and confidence.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="https://wa.me/2348026149390"
                  className="whatsapp-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp Us
                </a>
                <a
                  href="https://instagram.com/mrs_car_rental"
                  className="social-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow us on Instagram"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C8.396 0 7.966.01 6.75.048 5.537.085 4.717.222 3.999.42c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.33 4.857.194 5.677.157 6.890.119 8.106.11 8.536.11 12.155c0 3.619.01 4.049.048 5.265.037 1.213.174 2.033.372 2.75.305.789.717 1.459 1.384 2.126s1.337 1.079 2.126 1.384c.717.198 1.537.335 2.75.372 1.216.037 1.646.048 5.265.048s4.049-.01 5.265-.048c1.213-.037 2.033-.174 2.75-.372.789-.305 1.459-.717 2.126-1.384s1.079-1.337 1.384-2.126c.198-.717.335-1.537.372-2.75.037-1.216.048-1.646.048-5.265s-.01-4.049-.048-5.265c-.037-1.213-.174-2.033-.372-2.75-.305-.789-.717-1.459-1.384-2.126S19.13.935 18.341.63c-.717-.198-1.537-.335-2.75-.372C14.375.01 13.945 0 10.326 0h1.691zm0 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0 3.653c-2.68 0-4.857 2.175-4.857 4.857 0 2.68 2.177 4.857 4.857 4.857 2.682 0 4.857-2.177 4.857-4.857 0-2.682-2.175-4.857-4.857-4.857zm0 8.008c-1.74 0-3.151-1.412-3.151-3.151s1.411-3.151 3.151-3.151 3.151 1.411 3.151 3.151-1.411 3.151-3.151 3.151zm6.193-8.208c-.626 0-1.134-.508-1.134-1.134s.508-1.134 1.134-1.134 1.134.508 1.134 1.134-.508 1.134-1.134 1.134z"/>
                  </svg>
                </a>
                <a
                  href="https://www.facebook.com/share/1CT2r3hAey/?mibextid=wwXIfr"
                  className="social-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow us on Facebook"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-primary">Explore</h3>
              <ul className="space-y-3 text-sm text-secondary-foreground/70">
                {[...navigation, { name: 'FAQs', href: '/faqs' }].map((item) => (
                  <li key={item.name}>
                    <Link
                      to={item.href}
                      className="transition-colors hover:text-secondary-foreground"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-primary">Contact</h3>
              <div className="space-y-3 text-sm leading-6 text-secondary-foreground/70">
                <p>2 Akin Adesola Street<br />Victoria Island, Lagos 101241, Nigeria</p>
                <a
                  href="tel:+2348026149390"
                  className="block transition-colors hover:text-secondary-foreground"
                >
                  0802 614 9390
                </a>
                <a
                  href="tel:+2348033647423"
                  className="block transition-colors hover:text-secondary-foreground"
                >
                  0803 364 7423
                </a>
                <a
                  href="mailto:info@mrscarrental.com"
                  className="block transition-colors hover:text-secondary-foreground"
                >
                  info@mrscarrental.com
                </a>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-secondary-foreground/15 pt-6 text-xs text-secondary-foreground/55 sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} MRS Car Rental. All rights reserved.</p>
            <p>Premium chauffeur-driven transportation in Lagos &amp; Abuja.</p>
          </div>
        </div>
      </footer>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="back-to-top"
          aria-label="Back to top"
        >
          <ChevronUp className="h-6 w-6" />
        </button>
      )}
    </div>
  );
}