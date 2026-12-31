import { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowRight, BadgeCheck, Car, Check, ChevronLeft, ChevronRight, Clock3, FileBadge2, MapPin, MessageCircle, Pause, Play, Plane, ShieldCheck, Star, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import BookingForm from '@/components/BookingForm';
import FleetCard from '@/components/FleetCard';
import Seo from '@/components/Seo';
import pradoImage from '@/assets/suv.jpg';
import camryImage from '@/assets/toyota-camry.jpg';
import hiaceImage from '@/assets/hiace.jpg';
import coasterImage from '@/assets/coaster.jpg';
import ceoImage from '@/assets/ceo-rahaman-olawale.jpg';
import airportImage from '@/assets/service-airport-transfer.jpg';
import corporateImage from '@/assets/service-corporate-travel.jpg';
import familyImage from '@/assets/service-family-travel.jpg';
import eventsImage from '@/assets/service-events.jpg';
import vipImage from '@/assets/service-vip-transport.jpg';
import lagosImage from '@/assets/location-lagos.jpg';
import abujaImage from '@/assets/location-abuja.jpg';

const fleetData = [
  {
    id: 'prado',
    image: pradoImage,
    title: 'Toyota Prado',
    description: 'A composed SUV choice for executive travel, family journeys and interstate trips.',
    features: ['AC', 'Professional Chauffeur', '7 Seats'],
    seats: '7 Seats',
    bookingType: 'Prado',
    years: '2010–2018 · 2025',
  },
  {
    id: 'camry',
    image: camryImage,
    title: 'Toyota Camry',
    description: 'Comfortable executive transportation for meetings, airport transfers and city travel.',
    features: ['AC', 'Professional Chauffeur', '4 Seats'],
    seats: '4 Seats',
    bookingType: 'Camry',
    years: '2008–2016',
  },
  {
    id: 'hiace',
    image: hiaceImage,
    title: 'Toyota Hiace',
    description: 'Practical group travel for airport pickups, company outings and family occasions.',
    features: ['AC', 'Professional Chauffeur', '14 Seats'],
    seats: '14 Seats',
    bookingType: 'Hice',
    years: '2015 · 2022–2023 · 2025–2026',
  },
  {
    id: 'coaster',
    image: coasterImage,
    title: 'Toyota Coaster',
    description: 'Spacious transportation for conferences, weddings, tours and organised group travel.',
    features: ['AC', 'Professional Chauffeur', '25 Seats'],
    seats: '25 Seats',
    bookingType: 'Coaster',
    years: '2015 · 2022',
  },
];

const testimonials = [
  { name: 'Adebayo Johnson', role: 'Business Executive', content: 'MRS Car Rental provided exceptional service for our corporate event. The chauffeur was professional and the vehicle was immaculate. Highly recommended!', rating: 5 },
  { name: 'Sarah Okafor', role: 'Event Planner', content: 'Used their services for a wedding transportation. Everything was perfectly organized and on time. The luxury sedan was exactly what we needed.', rating: 5 },
  { name: 'Michael Adebayo', role: 'Frequent Traveler', content: 'Reliable airport transfers every time. Their booking system is easy to use and the drivers are always punctual and courteous.', rating: 5 },
  { name: 'Chioma Nwosu', role: 'CEO, TechStart', content: 'We book executive car rentals monthly for our board meetings. MRS always delivers premium vehicles with professional chauffeurs. Outstanding service.', rating: 5 },
  { name: 'Emmanuel Ogundele', role: 'Tour Operator', content: 'Our clients love the Hiace buses for group tours. Clean, comfortable and the drivers know every route in Lagos. A reliable partner for our business.', rating: 5 },
  { name: 'Fatima Bello', role: 'Wedding Planner', content: 'The wedding car rental was flawless. The decorated luxury sedan arrived early and the chauffeur was so polite. The bride was thrilled!', rating: 5 },
  { name: 'Olumide Adeyemi', role: 'Bank Manager', content: 'Airport pickup from MMIA was seamless even at midnight. The driver tracked my flight and was waiting with a sign. Best airport car rental in Lagos.', rating: 5 },
  { name: 'Ngozi Eze', role: 'Real Estate Agent', content: 'I use MRS for client property viewings across Abuja. The SUVs are perfect for rough roads and my clients always comment on the comfort.', rating: 5 },
];

const slides = fleetData.map((vehicle, index) => ({
  ...vehicle,
  category: ['Executive SUV', 'Executive sedan', 'Group travel', 'Corporate transport'][index],
  imageAlt: `${vehicle.title} vehicle from the MRS Car Rental fleet`,
}));

const services = [
  { title: 'Airport pickup & drop-off', copy: 'Thoughtful transfers to and from Lagos and Abuja international airports.', image: airportImage, icon: Plane },
  { title: 'Corporate travel', copy: 'Reliable transport for business meetings, conferences and executive schedules.', image: corporateImage, icon: Car },
  { title: 'Family journeys', copy: 'Comfortable private travel for family outings and personal trips.', image: familyImage, icon: Users },
  { title: 'Events & special occasions', copy: 'Chauffeur-driven transport for weddings, celebrations and important days.', image: eventsImage, icon: Star },
  { title: 'VIP transportation', copy: 'Discreet, considered service for executives and special guests.', image: vipImage, icon: ShieldCheck },
];

const reasons = [
  { icon: BadgeCheck, title: 'Registered Nigerian business', copy: 'A local team serving journeys across Nigeria.' },
  { icon: Users, title: 'Professional chauffeurs', copy: 'A courteous chauffeur option for the journeys you plan.' },
  { icon: Clock3, title: 'Flexible arrangements', copy: 'Hourly, daily and longer travel needs can be discussed with our team.' },
  { icon: Car, title: 'A considered fleet', copy: 'Sedans, SUVs and group transport for different kinds of travel.' },
  { icon: Plane, title: 'Airport transfers', copy: 'Pickup and drop-off for Lagos and Abuja airport journeys.' },
  { icon: MapPin, title: 'Lagos, Abuja & beyond', copy: 'City travel and interstate journeys are welcome.' },
  { icon: MessageCircle, title: 'Convenient booking', copy: 'Send your trip details online, by phone or through WhatsApp.' },
  { icon: ShieldCheck, title: 'Dedicated support', copy: 'Speak with the MRS team when you need help planning a trip.' },
];

const durations = [
  { title: '6 hours', copy: 'A flexible option for focused city plans.' },
  { title: '24 hours', copy: 'A full day of convenient movement.' },
  { title: 'Weekly', copy: 'For extended visits and multi-day schedules.' },
  { title: 'Monthly', copy: 'For longer stays and ongoing transport needs.' },
];

const homeJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'MRS Car Rental',
  url: 'https://mrscarrental.com',
  telephone: '+2348026149390',
  description: 'Premium car rental and chauffeur-driven transportation across Lagos, Abuja and beyond.',
  address: [
    { '@type': 'PostalAddress', addressLocality: 'Lagos', addressCountry: 'NG' },
    { '@type': 'PostalAddress', addressLocality: 'Abuja', addressCountry: 'NG' },
  ],
  areaServed: [
    { '@type': 'City', name: 'Lagos' },
    { '@type': 'City', name: 'Abuja' },
    { '@type': 'Place', name: 'Victoria Island, Lagos' },
    { '@type': 'Place', name: 'Ikoyi, Lagos' },
    { '@type': 'Place', name: 'Lekki, Lagos' },
    { '@type': 'Place', name: 'Ikeja, Lagos' },
    { '@type': 'Place', name: 'Maitama, Abuja' },
    { '@type': 'Place', name: 'Wuse, Abuja' },
    { '@type': 'Place', name: 'Asokoro, Abuja' },
    { '@type': 'Place', name: 'Garki, Abuja' },
  ],
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
};

export default function Home() {
  const [selectedCarType, setSelectedCarType] = useState('');
  const [activeSlide, setActiveSlide] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);
  const [isTestimonialsVisible, setIsTestimonialsVisible] = useState(false);
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const currentSlide = slides[activeSlide];

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setIsTestimonialsVisible(entry.isIntersecting), { threshold: 0.15 });
    if (testimonialsRef.current) observer.observe(testimonialsRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (carouselPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setActiveSlide((current) => (current + 1) % slides.length), 7000);
    return () => window.clearInterval(timer);
  }, [carouselPaused]);

  const scrollToBookingForm = (carType?: string) => {
    if (carType) setSelectedCarType(carType);
    document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const showSlide = (direction: number) => {
    setActiveSlide((current) => (current + direction + slides.length) % slides.length);
  };

  return (
    <div className="min-h-screen">
      <Seo
        title="Car Rental in Lagos & Abuja Nigeria | Chauffeur Car Hire"
        description="Affordable car rental in Lagos and Abuja Nigeria. Rent SUVs, sedans and luxury cars with airport pickup, chauffeur, wedding and corporate car hire at the best prices."
        path="/"
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }} />

      <section
        className="hero-section"
        aria-label="Featured MRS Car Rental vehicles"
        aria-roledescription="carousel"
        onMouseEnter={() => setCarouselPaused(true)}
        onMouseLeave={() => setCarouselPaused(false)}
        onFocusCapture={() => setCarouselPaused(true)}
        onBlurCapture={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setCarouselPaused(false);
        }}
      >
        <div className="hero-overlay" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-36 top-12 h-[32rem] w-[32rem] rounded-full border border-secondary-foreground/10" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-20 top-28 h-[25rem] w-[25rem] rounded-full border border-primary/20" aria-hidden="true" />
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-4 pb-14 pt-32 sm:px-6 sm:pb-20 sm:pt-36 lg:px-10 lg:pt-40">
          <div className="grid items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-14">
            <div className="max-w-2xl">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-secondary-foreground/20 bg-secondary-foreground/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-secondary-foreground/80">
                <span className="h-1.5 w-1.5 rounded-full bg-primary" /> Chauffeur-driven · Lagos · Abuja
              </p>
              <h1 className="font-display text-5xl font-medium leading-[1.05] tracking-tight text-secondary-foreground sm:text-6xl lg:text-7xl">
                Experience luxury.<br />
                <span className="text-primary">Travel without limits.</span>
              </h1>
              <p className="mt-6 max-w-xl text-base leading-7 text-secondary-foreground/75 sm:text-lg sm:leading-8">
                Premium car rental and chauffeur-driven transportation across Lagos, Abuja and beyond. Discover comfort, reliability and thoughtful service with MRS Car Rental.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button type="button" onClick={() => scrollToBookingForm(currentSlide.bookingType)} className="btn-primary min-h-12 px-7">
                  Book This Vehicle <ArrowRight className="h-4 w-4" />
                </button>
                <Link to="/inventory" className="btn-secondary btn-secondary-on-dark min-h-12">
                  Explore Our Fleet
                </Link>
              </div>
              <div className="mt-11 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-secondary-foreground/15 pt-5 text-xs font-semibold uppercase tracking-[0.12em] text-secondary-foreground/55">
                <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" /> Professional service</span>
                <span className="inline-flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> Lagos &amp; Abuja</span>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-2xl lg:ml-auto">
              <div className="absolute -inset-4 rounded-[2rem] border border-secondary-foreground/10 sm:-inset-6" aria-hidden="true" />
              <div className="relative overflow-hidden rounded-[1.6rem] border border-secondary-foreground/15 bg-card shadow-elegant">
                <div className="flex items-center justify-between border-b border-border/70 px-4 py-3 sm:px-6">
                  <span className="text-xs font-bold uppercase tracking-[0.18em] text-muted-foreground">MRS Fleet · {currentSlide.category}</span>
                  <span className="text-xs font-semibold text-foreground">0{activeSlide + 1} <span className="text-muted-foreground">/ 0{slides.length}</span></span>
                </div>
                <div className="relative flex h-[280px] items-center justify-center bg-muted px-5 sm:h-[390px] sm:px-8 lg:h-[420px]">
                  {slides.map((slide, index) => (
                    <img
                      key={slide.id}
                      src={slide.image}
                      alt={slide.imageAlt}
                      className={`absolute inset-0 h-full w-full object-contain p-3 transition-all duration-700 sm:p-6 ${index === activeSlide ? 'scale-100 opacity-100' : 'scale-[0.98] opacity-0'}`}
                      aria-hidden={index !== activeSlide}
                      loading={index === 0 ? 'eager' : 'lazy'}
                    />
                  ))}
                  <span className="absolute bottom-4 left-4 rounded-full border border-border/60 bg-card/90 px-3 py-1.5 text-xs font-semibold text-foreground backdrop-blur sm:bottom-6 sm:left-6">{currentSlide.years}</span>
                </div>
                <div className="flex items-center justify-between gap-4 px-4 py-4 sm:px-6 sm:py-5">
                  <div className="min-w-0">
                    <p className="site-kicker mb-1">{currentSlide.category}</p>
                    <h2 className="truncate font-display text-2xl font-semibold text-foreground sm:text-3xl">{currentSlide.title}</h2>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button type="button" onClick={() => showSlide(-1)} className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-muted" aria-label="Previous vehicle">
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button type="button" onClick={() => showSlide(1)} className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-muted" aria-label="Next vehicle">
                      <ChevronRight className="h-5 w-5" />
                    </button>
                    <button type="button" onClick={() => setCarouselPaused((paused) => !paused)} className="focus-ring inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-muted" aria-label={carouselPaused ? 'Play vehicle slideshow' : 'Pause vehicle slideshow'}>
                      {carouselPaused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
                    </button>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex justify-center gap-2" role="group" aria-label="Choose a featured vehicle">
                {slides.map((slide, index) => (
                  <button key={slide.id} type="button" onClick={() => setActiveSlide(index)} aria-label={`Show ${slide.title} slide`} aria-pressed={index === activeSlide} className={`h-2.5 rounded-full transition-all ${index === activeSlide ? 'w-8 bg-primary' : 'w-2.5 bg-secondary-foreground/35 hover:bg-secondary-foreground/60'}`} />
                ))}
              </div>
            </div>
          </div>
          <button type="button" onClick={() => document.getElementById('booking-form')?.scrollIntoView({ behavior: 'smooth' })} className="mx-auto mt-12 hidden items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-secondary-foreground/55 transition-colors hover:text-secondary-foreground lg:flex">
            Discover MRS <ArrowDown className="h-4 w-4" />
          </button>
        </div>
      </section>

      <section id="booking-form" className="scroll-mt-24 bg-background px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 text-center">
            <p className="site-kicker mb-3">Plan your journey</p>
            <h2 className="section-title">A smoother way to get moving.</h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">Choose your vehicle, share your itinerary and our team will help coordinate the details.</p>
          </div>
          <BookingForm preselectedCarType={selectedCarType} />
        </div>
      </section>

      <section id="fleet" className="scroll-mt-24 bg-card px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 flex flex-col gap-5 md:mb-14 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="site-kicker mb-3">The MRS collection</p>
              <h2 className="section-title">Choose the right way to travel.</h2>
              <p className="mt-4 text-base leading-7 text-muted-foreground">Explore bookable vehicle types from the current MRS selection, from executive city travel to comfortable group journeys.</p>
            </div>
            <Link to="/inventory" className="btn-outline shrink-0">View All Vehicles <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {fleetData.map((vehicle) => (
              <div key={vehicle.id}>
                <FleetCard image={vehicle.image} title={vehicle.title} description={vehicle.description} features={vehicle.features} seats={vehicle.seats} onBookNow={() => scrollToBookingForm(vehicle.bookingType)} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="scroll-mt-24 bg-muted px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-[1440px]">
          <div className="mx-auto mb-10 max-w-2xl text-center md:mb-14">
            <p className="site-kicker mb-3">Service, considered</p>
            <h2 className="section-title">Every journey, thoughtfully arranged.</h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">From the airport to a special occasion, MRS makes getting there feel effortless.</p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-5">
            {services.map((service) => (
              <article key={service.title} className="service-card group">
                <div className="relative aspect-[4/3] overflow-hidden bg-muted">
                  <img src={service.image} alt={`${service.title} in a Nigerian setting`} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-x-0 bottom-0 h-20" style={{ background: 'linear-gradient(0deg, hsl(var(--secondary) / .55), transparent)' }} aria-hidden="true" />
                  <span className="absolute bottom-3 left-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-secondary-foreground/20 bg-secondary/85 text-primary backdrop-blur"><service.icon className="h-5 w-5" /></span>
                </div>
                <div className="p-5">
                  <h3 className="font-display text-xl font-semibold leading-tight text-foreground">{service.title}</h3>
                  <p className="mt-2 min-h-[72px] text-sm leading-6 text-muted-foreground">{service.copy}</p>
                  <button type="button" onClick={() => scrollToBookingForm()} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-foreground transition-colors hover:text-primary">Book This Service <ArrowRight className="h-4 w-4" /></button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary px-4 py-16 text-secondary-foreground sm:px-6 sm:py-20 lg:px-10">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <p className="site-kicker mb-3">Your journey, your schedule</p>
            <h2 className="font-display text-4xl leading-tight sm:text-5xl">Flexible travel, on your terms.</h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-secondary-foreground/70 sm:text-base">Whether you need a few hours on the road or a longer arrangement, speak with our team about a rental period that suits your plans.</p>
            <Link to="/contact" className="btn-primary mt-7">Discuss your plans <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            {durations.map((duration, index) => (
              <div key={duration.title} className="rounded-2xl border border-secondary-foreground/15 bg-secondary-foreground/5 p-4 sm:p-6">
                <span className="mb-5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-primary text-primary-foreground"><span className="text-xs font-extrabold">0{index + 1}</span></span>
                <h3 className="font-display text-2xl font-semibold sm:text-3xl">{duration.title}</h3>
                <p className="mt-2 text-xs leading-5 text-secondary-foreground/65 sm:text-sm">{duration.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="offers" className="scroll-mt-24 bg-background px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-[1440px] overflow-hidden rounded-[2rem] border border-border/70 bg-card shadow-card">
          <div className="grid lg:grid-cols-[1.1fr_0.9fr]">
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14">
              <p className="site-kicker mb-3">MRS offers</p>
              <h2 className="font-display text-4xl leading-tight text-foreground sm:text-5xl">Exclusive offers.<br />Exceptional journeys.</h2>
              <p className="mt-5 max-w-xl text-base leading-7 text-muted-foreground">We occasionally share special offers on selected vehicles and travel periods. Contact our team for current availability and details.</p>
              <Link to="/contact" className="btn-primary mt-7 w-fit">Explore Available Offers <ArrowRight className="h-4 w-4" /></Link>
            </div>
            <div className="relative min-h-[250px] overflow-hidden bg-muted lg:min-h-[380px]">
              <img src={corporateImage} alt="Executive vehicle outside a modern Lagos office" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0" style={{ background: 'linear-gradient(90deg, hsl(var(--card) / .15), hsl(var(--secondary) / .08))' }} aria-hidden="true" />
              <div className="absolute bottom-5 right-5 rounded-2xl border border-secondary-foreground/20 bg-secondary/85 px-4 py-3 text-sm font-semibold text-secondary-foreground backdrop-blur">Selected journeys · Contact for details</div>
            </div>
          </div>
        </div>
      </section>

      <section id="locations" className="scroll-mt-24 bg-card px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 max-w-3xl">
            <p className="site-kicker mb-3">Where MRS moves</p>
            <h2 className="section-title">From Lagos to Abuja, and beyond.</h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">Enjoy reliable chauffeur-driven transportation across Lagos, Abuja and other destinations. Interstate travel is welcome, giving you the freedom to travel beyond city boundaries with confidence.</p>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {[
              { city: 'Lagos', image: lagosImage, alt: 'Lagos Island skyline near Victoria Island', places: ['Victoria Island', 'Ikoyi', 'Lekki', 'Ikeja', 'Lagos Mainland'] },
              { city: 'Abuja', image: abujaImage, alt: 'Modern Abuja city avenue and surrounding landscape', places: ['Maitama', 'Wuse', 'Asokoro', 'Garki', 'Abuja City Centre'] },
            ].map((area) => (
              <article key={area.city} className="group relative min-h-[390px] overflow-hidden rounded-[1.75rem] bg-secondary sm:min-h-[460px]">
                <img src={area.image} alt={area.alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(0deg, hsl(var(--secondary) / .96) 0%, hsl(var(--secondary) / .62) 42%, hsl(var(--secondary) / .08) 100%)' }} aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-secondary-foreground sm:p-9">
                  <p className="site-kicker mb-2">Service coverage</p>
                  <h3 className="font-display text-4xl font-medium sm:text-5xl">{area.city}</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {area.places.map((place) => <span key={place} className="rounded-full border border-secondary-foreground/25 bg-secondary-foreground/10 px-3 py-1.5 text-xs font-medium text-secondary-foreground/90 backdrop-blur">{place}</span>)}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 max-w-2xl">
            <p className="site-kicker mb-3">The MRS difference</p>
            <h2 className="section-title">Good journeys begin with trust.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((item) => (
              <article key={item.title} className="rounded-2xl border border-border/70 bg-card p-5 sm:p-6">
                <span className="mb-5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-accent text-primary"><item.icon className="h-5 w-5" /></span>
                <h3 className="font-display text-xl font-semibold text-foreground">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="scroll-mt-24 bg-background px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -bottom-4 -left-4 h-2/3 w-2/3 rounded-[2rem] bg-accent sm:-bottom-6 sm:-left-6" aria-hidden="true" />
            <img src={ceoImage} alt="MRS Car Rental founder Rahaman Olawale" loading="lazy" className="relative aspect-[4/3] w-full rounded-[2rem] object-cover object-top shadow-elegant" />
            <div className="absolute bottom-4 right-4 rounded-2xl border border-secondary-foreground/20 bg-secondary/90 px-4 py-3 text-secondary-foreground backdrop-blur sm:bottom-6 sm:right-6">
              <p className="text-xs uppercase tracking-[0.16em] text-primary">MRS Car Rental</p>
              <p className="mt-1 text-sm font-semibold">Service with care</p>
            </div>
          </div>
          <div>
            <p className="site-kicker mb-3">About MRS Car Rental</p>
            <h2 className="section-title">Redefining the way Nigeria moves.</h2>
            <p className="mt-5 text-base leading-8 text-muted-foreground">MRS Car Rental provides premium car rental and chauffeur-driven transportation services across Lagos, Abuja and beyond. From executive sedans and SUVs to spacious buses for group transportation, we make every journey more comfortable, convenient and memorable.</p>
            <p className="mt-4 text-base leading-8 text-muted-foreground">Whether you need an airport transfer, corporate transportation, family travel, a vehicle for a special occasion or VIP transportation, MRS Car Rental is committed to dependable service and an exceptional travel experience.</p>
            <Link to="/about" className="btn-outline mt-7">Discover our story <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <section className="bg-secondary px-4 py-16 text-secondary-foreground sm:px-6 sm:py-24 lg:px-10">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <p className="site-kicker mb-3">Registered. Reliable. Trusted.</p>
            <h2 className="font-display text-4xl leading-tight sm:text-5xl">A Nigerian business built around better journeys.</h2>
            <p className="mt-5 text-base leading-7 text-secondary-foreground/70">MRS Car Rental is a registered Nigerian business. We will display the official registration document here once it is provided.</p>
          </div>
          <div className="flex min-h-[280px] flex-col items-center justify-center rounded-[1.75rem] border border-dashed border-secondary-foreground/30 bg-secondary-foreground/5 p-7 text-center sm:min-h-[340px]">
            <span className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/15 text-primary"><FileBadge2 className="h-8 w-8" /></span>
            <h3 className="font-display text-2xl font-semibold">Official CAC registration document</h3>
            <p className="mt-3 max-w-sm text-sm leading-6 text-secondary-foreground/65">The certificate has not been supplied yet. No registration number, seal or certificate image is shown until the official document is received.</p>
          </div>
        </div>
      </section>

      <section ref={testimonialsRef} className="overflow-hidden bg-muted py-16 sm:py-24" aria-label="Customer testimonials">
        <div className="mx-auto mb-10 max-w-[1440px] px-4 text-center sm:px-6 lg:px-10 md:mb-14">
          <p className="site-kicker mb-3">In their own words</p>
          <h2 className="section-title">What our clients say.</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">A selection of feedback currently featured by MRS Car Rental.</p>
        </div>
        <div className="overflow-hidden">
          <div className={`marquee-track flex w-max gap-4 px-4 sm:gap-5 sm:px-6 ${isTestimonialsVisible ? 'animate-marquee' : ''}`}>
            {[...testimonials, ...testimonials].map((testimonial, index) => (
              <article key={`${testimonial.name}-${index}`} className="testimonial-card flex w-[min(84vw,390px)] shrink-0 flex-col justify-between sm:w-[390px]">
                <div>
                  <div className="mb-5 flex items-center gap-1" aria-label={`${testimonial.rating} out of 5 stars`}>
                    {[...Array(testimonial.rating)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current text-primary" aria-hidden="true" />)}
                  </div>
                  <p className="font-display text-xl leading-8 text-foreground">“{testimonial.content}”</p>
                </div>
                <div className="mt-7 border-t border-border pt-4">
                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.12em] text-muted-foreground">{testimonial.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <div className="mt-9 text-center">
          <Link to="/contact" className="btn-outline">Speak with our team <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <section className="bg-secondary px-4 py-16 text-secondary-foreground sm:px-6 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-4xl text-center">
          <p className="site-kicker mb-3">Make the next trip yours</p>
          <h2 className="font-display text-4xl leading-tight sm:text-6xl">Ready when you are.</h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-secondary-foreground/70">Tell us where you’re going, when you’d like to travel and which vehicle suits your plans.</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <button type="button" onClick={() => scrollToBookingForm()} className="btn-primary min-h-12">Start a booking <ArrowRight className="h-4 w-4" /></button>
            <a href="tel:+2348026149390" className="btn-secondary btn-secondary-on-dark min-h-12">Call 0802 614 9390</a>
          </div>
          <div className="mt-7 flex items-center justify-center gap-2 text-sm text-secondary-foreground/60"><Check className="h-4 w-4 text-primary" /> Lagos · Abuja · Interstate journeys welcome</div>
        </div>
      </section>
    </div>
  );
}