import { ArrowRight, Car, Clock3, MapPin, ShieldCheck, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import ceoImage from '@/assets/ceo-rahaman-olawale.jpg';
import Seo from '@/components/Seo';

const values = [
  { icon: ShieldCheck, title: 'Reliability', copy: 'Thoughtful coordination and dependable transportation for the journey ahead.' },
  { icon: Users, title: 'Professional service', copy: 'A chauffeur option for business, family, airport and special-occasion travel.' },
  { icon: Car, title: 'Comfort for every plan', copy: 'A mix of sedans, SUVs and group vehicles for different travel needs.' },
];

const aboutJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  name: 'About MRS Car Rental',
  description: 'MRS Car Rental provides premium chauffeur-driven transportation across Lagos, Abuja and beyond.',
  mainEntity: {
    '@type': 'LocalBusiness',
    name: 'MRS Car Rental',
    url: 'https://mrscarrental.com',
    founder: { '@type': 'Person', name: 'Rahaman Olawale', jobTitle: 'Founder & CEO' },
    areaServed: [{ '@type': 'City', name: 'Lagos' }, { '@type': 'City', name: 'Abuja' }],
  },
};

export default function About() {
  return (
    <div className="min-h-screen pt-20">
      <Seo
        title="About MRS Car Rental — Lagos & Abuja"
        description="Learn about MRS Car Rental, offering chauffeur-driven transportation across Lagos, Abuja and beyond."
        path="/about"
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }} />

      <section className="bg-secondary px-4 py-16 text-secondary-foreground sm:px-6 sm:py-24 lg:px-10">
        <div className="mx-auto max-w-[1440px]">
          <p className="site-kicker mb-4">The MRS story</p>
          <h1 className="max-w-4xl font-display text-5xl leading-tight sm:text-6xl">Redefining the way Nigeria moves.</h1>
          <p className="mt-5 max-w-3xl text-base leading-7 text-secondary-foreground/70 sm:text-lg">
            Premium car rental and chauffeur-driven transportation across Lagos, Abuja and beyond — with comfort, reliability and care at the heart of every journey.
          </p>
        </div>
      </section>

      <section className="bg-background px-4 py-16 sm:px-6 sm:py-24 lg:px-10">
        <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16">
          <div>
            <p className="site-kicker mb-3">Who we are</p>
            <h2 className="section-title">Travel that feels considered.</h2>
            <p className="mt-5 text-base leading-8 text-muted-foreground">
              MRS Car Rental provides premium car rental and chauffeur-driven transportation services across Lagos, Abuja and beyond. From executive sedans and luxury SUVs to spacious buses for group transportation, we make every journey more comfortable, convenient and memorable.
            </p>
            <p className="mt-4 text-base leading-8 text-muted-foreground">
              Whether you need an airport transfer, corporate transportation, family travel, a vehicle for a special occasion or VIP transportation, MRS Car Rental is committed to dependable service and an exceptional travel experience.
            </p>
            <Link to="/inventory" className="btn-outline mt-7">Explore the fleet <ArrowRight className="h-4 w-4" /></Link>
          </div>
          <div className="relative mx-auto w-full max-w-xl">
            <div className="absolute -bottom-4 -left-4 h-2/3 w-2/3 rounded-[2rem] bg-accent sm:-bottom-6 sm:-left-6" aria-hidden="true" />
            <img src={ceoImage} alt="Rahaman Olawale, founder and CEO of MRS Car Rental" loading="lazy" className="relative aspect-[4/3] w-full rounded-[2rem] object-cover object-top shadow-elegant" />
            <div className="absolute bottom-4 right-4 max-w-[80%] rounded-2xl border border-secondary-foreground/20 bg-secondary/90 px-4 py-3 text-secondary-foreground backdrop-blur sm:bottom-6 sm:right-6">
              <p className="text-xs uppercase tracking-[0.16em] text-primary">Leadership</p>
              <p className="mt-1 font-display text-lg font-semibold">Rahaman Olawale</p>
              <p className="text-xs text-secondary-foreground/70">Founder &amp; CEO · 15+ years in transportation</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-muted px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-10 max-w-2xl">
            <p className="site-kicker mb-3">What guides us</p>
            <h2 className="section-title">The details make the difference.</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {values.map((value) => (
              <article key={value.title} className="rounded-2xl border border-border/70 bg-card p-6 shadow-card sm:p-8">
                <span className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent text-primary"><value.icon className="h-5 w-5" /></span>
                <h3 className="font-display text-2xl font-semibold text-foreground">{value.title}</h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{value.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-card px-4 py-16 sm:px-6 sm:py-20 lg:px-10">
        <div className="mx-auto grid max-w-[1440px] gap-4 sm:grid-cols-3">
          {[
            { icon: MapPin, title: 'Lagos & Abuja', copy: 'City journeys across two major Nigerian centres.' },
            { icon: Clock3, title: '24/7 availability', copy: 'Transportation support whenever your plans call for it.' },
            { icon: Car, title: 'Interstate welcome', copy: 'Travel beyond city boundaries with confidence.' },
          ].map((item) => (
            <div key={item.title} className="flex gap-4 rounded-2xl border border-border/70 bg-background p-5 sm:p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent text-primary"><item.icon className="h-5 w-5" /></span>
              <div><h3 className="font-semibold text-foreground">{item.title}</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">{item.copy}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary px-4 py-16 text-center text-secondary-foreground sm:px-6 sm:py-20 lg:px-10">
        <div className="mx-auto max-w-3xl">
          <p className="site-kicker mb-3">Your journey starts here</p>
          <h2 className="font-display text-4xl sm:text-5xl">Let’s plan something memorable.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-secondary-foreground/70 sm:text-base">Choose a vehicle and share your trip details with the MRS team.</p>
          <Link to="/#booking-form" className="btn-primary mt-7">Book a ride <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>
    </div>
  );
}