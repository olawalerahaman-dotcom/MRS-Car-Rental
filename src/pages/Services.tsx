import { Plane, Heart, Building, Users, MapPin, Car, ArrowRight, BriefcaseBusiness, Luggage } from 'lucide-react';
import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';
import airportImage from '@/assets/service-airport-transfer.jpg';
import corporateImage from '@/assets/service-corporate-travel.jpg';
import familyImage from '@/assets/service-family-travel.jpg';
import eventsImage from '@/assets/service-events.jpg';
import vipImage from '@/assets/service-vip-transport.jpg';
import coasterImage from '@/assets/coaster.jpg';
import lagosImage from '@/assets/location-lagos.jpg';
import abujaImage from '@/assets/location-abuja.jpg';

const services = [
  {
    icon: Plane,
    title: 'Airport pickup & drop-off',
    description: 'Professional transfers to and from Murtala Muhammed International Airport in Lagos and Nnamdi Azikiwe International Airport in Abuja.',
    image: airportImage,
    imageAlt: 'Chauffeur meeting travellers beside an executive car at a Lagos airport',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Corporate & business travel',
    description: 'Dependable transportation for executives, business meetings, conferences and corporate engagements.',
    image: corporateImage,
    imageAlt: 'Executive arriving at a modern Lagos office by car',
  },
  {
    icon: Users,
    title: 'Family & personal trips',
    description: 'Comfortable transportation for family outings, private journeys and personal travel.',
    image: familyImage,
    imageAlt: 'Nigerian family preparing for a private journey beside an SUV',
  },
  {
    icon: Heart,
    title: 'Events & special occasions',
    description: 'Chauffeur-driven vehicles for weddings, celebrations, parties, anniversaries and other special occasions.',
    image: eventsImage,
    imageAlt: 'Guests arriving for a Nigerian wedding beside a premium sedan',
  },
  {
    icon: Luggage,
    title: 'Group transportation',
    description: 'Comfortable group movement for airport transfers, family outings, company trips and organised events.',
    image: coasterImage,
    imageAlt: 'Toyota Coaster bus available for group transportation',
  },
  {
    icon: Car,
    title: 'VIP transportation',
    description: 'Premium transportation solutions for VIP clients, executives and special guests.',
    image: vipImage,
    imageAlt: 'Discreet executive vehicles and chauffeur team outside a hotel',
  },
  {
    icon: MapPin,
    title: 'City travel',
    description: 'Arrange private transport for visitors and residents moving around Lagos and Abuja.',
    image: lagosImage,
    imageAlt: 'Lagos city skyline and roadway at sunset',
  },
];

const process = [
  { step: '01', title: 'Share your plans', description: 'Choose a vehicle and send your itinerary through the existing booking form.' },
  { step: '02', title: 'Coordinate with MRS', description: 'Our team will follow up to confirm the details of your journey.' },
  { step: '03', title: 'Travel with comfort', description: 'Enjoy chauffeur-driven transportation arranged for your plans.' },
];

const servicesJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "MRS Car Rental - Car Hire Service in Lagos & Abuja",
  "provider": {
    "@type": "LocalBusiness",
    "name": "MRS Car Rental",
    "url": "https://mrscarrental.com",
    "telephone": "+2348026149390",
    "areaServed": [
      { "@type": "City", "name": "Lagos" },
      { "@type": "City", "name": "Abuja" }
    ]
  },
  "serviceType": "Car Hire Service",
  "description": "Premium chauffeur-driven car hire service in Lagos and Abuja. Airport transfers, wedding transportation, corporate events, group travel, city tours, and executive travel.",
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Car Hire Services",
    "itemListElement": services.map((s, i) => ({
      "@type": "Offer",
      "itemOffered": {
        "@type": "Service",
        "name": s.title,
        "description": s.description
      },
      "position": i + 1
    }))
  }
};

export default function Services() {
  return (
    <div className="min-h-screen pt-20">
      <Seo
        title="Car Hire Lagos & Abuja — Airport, Wedding, Corporate"
        description="Airport car rental, wedding cars, chauffeur service, corporate and executive car hire in Lagos and Abuja. SUV, luxury and group travel across Nigeria."
        path="/services"
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }} />
      {/* Hero Section */}
      <section className="bg-secondary px-4 py-16 text-secondary-foreground sm:px-6 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-[1440px]">
          <div className="max-w-3xl">
            <p className="site-kicker mb-4">MRS services · Lagos &amp; Abuja</p>
            <h1 className="font-display text-5xl leading-tight sm:text-6xl">A better journey, whatever brings you here.</h1>
            <p className="mt-5 max-w-2xl text-base leading-7 text-secondary-foreground/70 sm:text-lg">Premium chauffeur-driven transport for airport arrivals, business travel, family plans, events and group journeys.</p>
            <Link to="/#booking-form" className="btn-primary mt-8">Plan a journey <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      <section className="bg-background px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 max-w-2xl sm:mb-14">
            <p className="site-kicker mb-3">Service, considered</p>
            <h2 className="section-title">Made for the way you travel.</h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">Select the service that fits your plans and continue through the existing MRS booking process.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <article key={service.title} className="service-card group">
                <div className="relative aspect-[16/10] overflow-hidden bg-muted">
                  <img src={service.image} alt={service.imageAlt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-x-0 bottom-0 h-20" style={{ background: 'linear-gradient(0deg, hsl(var(--secondary) / .55), transparent)' }} aria-hidden="true" />
                  <span className="absolute bottom-4 left-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-secondary-foreground/20 bg-secondary/85 text-primary backdrop-blur"><service.icon className="h-5 w-5" /></span>
                </div>
                <div className="p-5 sm:p-6">
                  <h3 className="font-display text-2xl font-semibold text-foreground">{service.title}</h3>
                  <p className="mt-3 min-h-[72px] text-sm leading-6 text-muted-foreground">{service.description}</p>
                  <Link to="/#booking-form" className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-foreground transition-colors hover:text-primary">Book This Service <ArrowRight className="h-4 w-4" /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-muted px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 max-w-2xl">
            <p className="site-kicker mb-3">How it works</p>
            <h2 className="section-title">Simple from the first step.</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {process.map((item) => (
              <div key={item.step} className="relative rounded-2xl border border-border/70 bg-card p-6 sm:p-8">
                <div className="mb-6 flex h-11 w-11 items-center justify-center rounded-full bg-accent text-sm font-extrabold text-accent-foreground">
                  {item.step}
                </div>
                <h3 className="font-display text-2xl font-semibold text-foreground">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-card px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 max-w-2xl">
            <p className="site-kicker mb-3">Across Nigeria</p>
            <h2 className="section-title">Lagos, Abuja and beyond.</h2>
            <p className="mt-4 text-base leading-7 text-muted-foreground">Interstate travel is welcome. Contact MRS to discuss your destination and itinerary.</p>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {[
              { city: 'Lagos', places: 'Victoria Island · Ikoyi · Lekki · Ikeja · Lagos Mainland', image: lagosImage },
              { city: 'Abuja', places: 'Maitama · Wuse · Asokoro · Garki · Abuja City Centre', image: abujaImage },
            ].map((area) => (
              <article key={area.city} className="group relative min-h-[340px] overflow-hidden rounded-[1.75rem] bg-secondary sm:min-h-[410px]">
                <img src={area.image} alt={`${area.city} service area`} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(0deg, hsl(var(--secondary) / .95), hsl(var(--secondary) / .08) 80%)' }} aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-secondary-foreground sm:p-8">
                  <h3 className="font-display text-4xl sm:text-5xl">{area.city}</h3>
                  <p className="mt-3 max-w-lg text-sm leading-6 text-secondary-foreground/80">{area.places}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary px-4 py-16 text-center text-secondary-foreground sm:px-6 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <p className="site-kicker mb-3">Let’s plan your next trip</p>
          <h2 className="font-display text-4xl sm:text-5xl">A service for the way you move.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-secondary-foreground/70 sm:text-base">Share your itinerary and the MRS team will help coordinate the right arrangement.</p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <Link to="/#booking-form" className="btn-primary">Book a service <ArrowRight className="h-4 w-4" /></Link>
            <Link to="/contact" className="btn-secondary btn-secondary-on-dark">Contact MRS</Link>
          </div>
        </div>
      </section>
    </div>
  );
}