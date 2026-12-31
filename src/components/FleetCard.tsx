import { Car, Users, Snowflake, User } from 'lucide-react';

interface FleetCardProps {
  image: string;
  title: string;
  description: string;
  features: string[];
  seats?: string;
  years?: string;
  onBookNow: () => void;
}

export default function FleetCard({ 
  image, 
  title, 
  description, 
  features, 
  seats,
  years,
  onBookNow 
}: FleetCardProps) {
  return (
    <article className="fleet-card group">
      <div className="relative aspect-[4/3] overflow-hidden bg-muted">
        <img
          src={image}
          alt={`${title} available for chauffeur-driven rental with MRS Car Rental`}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          loading="lazy"
        />
        {seats && (
          <div className="absolute right-4 top-4 rounded-full border border-border/60 bg-card/95 px-3 py-1 text-xs font-bold text-foreground shadow-card backdrop-blur">
            {seats}
          </div>
        )}
      </div>
      
      <div className="p-5 sm:p-6">
        <h3 className="mb-2 font-display text-2xl leading-tight text-foreground">{title}</h3>
        {years && <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-primary">Model years · {years}</p>}
        <p className="mb-5 text-sm leading-6 text-muted-foreground">{description}</p>
        
        <div className="mb-6 flex flex-wrap gap-x-4 gap-y-2">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
              {feature.toLowerCase().includes('ac') && <Snowflake className="h-4 w-4 text-primary" />}
              {feature.toLowerCase().includes('chauffeur') && <User className="h-4 w-4 text-primary" />}
              {feature.toLowerCase().includes('seat') && <Users className="h-4 w-4 text-primary" />}
              {!feature.toLowerCase().includes('ac') && 
               !feature.toLowerCase().includes('chauffeur') && 
               !feature.toLowerCase().includes('seat') && 
               <Car className="h-4 w-4 text-primary" />}
              <span>{feature}</span>
            </div>
          ))}
        </div>
        
        <button
          onClick={onBookNow}
          className="btn-primary w-full"
        >
          Book This Car
        </button>
      </div>
    </article>
  );
}