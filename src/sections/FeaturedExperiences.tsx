import { useEffect, useRef, useState } from 'react';
import { Plane, Circle, Droplets, Users, Wine, ArrowRight, Clock, Star } from 'lucide-react';

interface Experience {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  price: string;
  duration: string;
  rating: number;
  reviews: number;
  icon: React.ElementType;
  affiliateLink: string;
  cta: string;
  features: string[];
}

const experiences: Experience[] = [
  {
    id: 'helicopter',
    title: 'Helicopter Night Flights',
    subtitle: 'Soar Above The Neon Glow',
    description: 'Experience Las Vegas from above with a breathtaking helicopter tour over the dazzling Strip. See iconic landmarks like the Bellagio fountains, High Roller, and the Sphere from a bird\'s eye view.',
    image: '/images/helicopter-tour.jpg',
    price: 'From $134',
    duration: '15-30 min',
    rating: 4.9,
    reviews: 2847,
    icon: Plane,
    cta: 'Book Tour',
    affiliateLink: 'https://www.viator.com/tours/Las-Vegas/Las-Vegas-Strip-Night-Flight-by-Helicopter-with-Transport/d684-5847NIGHT?pid=P00292126&mcid=42383&medium=link',
    features: ['Aerial views of the Strip', 'Professional pilot narration', 'Hotel pickup available', 'Complimentary champagne'],
  },
  {
    id: 'highroller',
    title: 'High Roller Night Ride',
    subtitle: '550ft Above The City',
    description: 'Ride the world\'s tallest observation wheel at night for 360-degree views of Las Vegas. The 30-minute rotation offers unparalleled views of the glittering city below.',
    image: '/images/high-roller.jpg',
    price: 'From $23.50',
    duration: '30 min',
    rating: 4.8,
    reviews: 5234,
    icon: Circle,
    cta: 'Book Now',
    affiliateLink: 'https://www.getyourguide.com/las-vegas-l58/las-vegas-the-sphere-experience-the-wizard-of-oz-t969545/?partner_id=PHIGTBO&utm_medium=online_publisher',
    features: ['550ft observation height', 'Climate-controlled cabins', 'Happy Hour option available', 'Stunning night views'],
  },
  {
    id: 'bellagio',
    title: 'Bellagio Fountain Viewing',
    subtitle: 'Water & Light Symphony',
    description: 'Witness the iconic Bellagio fountains in all their glory after dark. The choreographed water show set to music creates a magical atmosphere that\'s completely free to enjoy.',
    image: '/images/bellagio-fountains.jpg',
    price: 'Free',
    duration: '3-5 min shows',
    rating: 4.9,
    reviews: 15234,
    icon: Droplets,
    cta: 'View Info',
    affiliateLink: 'https://www.bellagio.com/en/entertainment/fountains-of-bellagio.html',
    features: ['Free attraction', 'Shows every 15 min', 'Front Strip location', 'Romantic atmosphere'],
  },
  {
    id: 'tours',
    title: 'Night Walking Tours',
    subtitle: 'Explore The Neon Jungle',
    description: 'Join expert guides for an immersive walking tour of the Las Vegas Strip. Learn about the history, architecture, and hidden stories behind the world\'s most famous boulevard.',
    image: '/images/night-tour.jpg',
    price: 'From $45',
    duration: '2-3 hours',
    rating: 4.7,
    reviews: 1234,
    icon: Users,
    cta: 'Book Tour',
    affiliateLink: 'https://www.viator.com/tours/Las-Vegas/Fremont-Street-History-Walking-Tour/d684-6756FCCWT?pid=P00292126&mcid=42383&medium=link',
    features: ['Expert local guides', 'Small group sizes', 'Hidden gems revealed', 'Photo opportunities'],
  },
  {
    id: 'rooftop',
    title: 'Rooftop Bar Experiences',
    subtitle: 'Sip Above The Lights',
    description: 'Elevate your night at Las Vegas\'s most stunning rooftop bars. Enjoy craft cocktails with panoramic views of the Strip\'s neon brilliance from exclusive vantage points.',
    image: '/images/rooftop-bar.jpg',
    price: 'Varies',
    duration: 'Open late',
    rating: 4.6,
    reviews: 3456,
    icon: Wine,
    cta: 'Explore Bars',
    affiliateLink: 'https://www.viator.com/Las-Vegas/d684-ttd?sortOrder=RECOMMENDED&q=rooftop+bar&pid=P00292126&mcid=42383&medium=link',
    features: ['Panoramic Strip views', 'Craft cocktails', 'VIP access options', 'Live DJ entertainment'],
  },
];

function ExperienceCard({ experience, index }: { experience: Experience; index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const Icon = experience.icon;

  return (
    <div
      ref={cardRef}
      className={`group relative transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div 
        className={`relative overflow-hidden rounded-xl bg-vegas-surface border border-white/10 transition-all duration-500 ${
          isHovered ? 'border-neon-pink/50 scale-[1.02]' : ''
        }`}
        style={{
          boxShadow: isHovered ? '0 0 40px rgba(255, 0, 85, 0.2)' : 'none',
        }}
      >
        {/* Image */}
        <div className="relative h-56 sm:h-64 overflow-hidden">
          <img
            src={experience.image}
            alt={experience.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-vegas-surface via-transparent to-transparent" />
          
          {/* Price Badge */}
          <div className="absolute top-4 right-4 px-3 py-1.5 bg-neon-pink/90 backdrop-blur-sm rounded-full">
            <span className="text-sm font-semibold text-white">{experience.price}</span>
          </div>

          {/* Icon */}
          <div className="absolute top-4 left-4 w-10 h-10 rounded-full bg-vegas-black/80 backdrop-blur-sm flex items-center justify-center border border-white/20">
            <Icon size={20} className="text-neon-cyan" />
          </div>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6">
          {/* Title */}
          <h3 className="font-display text-2xl sm:text-3xl text-white mb-1 group-hover:text-neon-pink transition-colors">
            {experience.title}
          </h3>
          <p className="text-neon-cyan text-sm mb-3">{experience.subtitle}</p>

          {/* Description */}
          <p className="text-white/60 text-sm leading-relaxed mb-4 line-clamp-2">
            {experience.description}
          </p>

          {/* Features */}
          <div className="flex flex-wrap gap-2 mb-4">
            {experience.features.slice(0, 2).map((feature, i) => (
              <span 
                key={i}
                className="text-xs px-2 py-1 bg-white/5 rounded text-white/70"
              >
                {feature}
              </span>
            ))}
          </div>

          {/* Meta */}
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-4 text-sm text-white/60">
              <span className="flex items-center gap-1">
                <Clock size={14} className="text-neon-cyan" />
                {experience.duration}
              </span>
              <span className="flex items-center gap-1">
                <Star size={14} className="text-neon-gold fill-neon-gold" />
                {experience.rating}
              </span>
            </div>
            <span className="text-xs text-white/40">({experience.reviews.toLocaleString()} reviews)</span>
          </div>

          {/* CTA Button */}
          <a
            href={experience.affiliateLink}
            className="flex items-center justify-center gap-2 w-full py-3 bg-transparent border border-neon-pink text-white font-medium rounded-lg transition-all duration-300 group-hover:bg-neon-pink"
            style={{
              boxShadow: isHovered ? '0 0 20px rgba(255, 0, 85, 0.5)' : 'none',
            }}
          >
            {experience.cta}
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </div>
  );
}

export default function FeaturedExperiences() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section 
      id="attractions" 
      ref={sectionRef}
      className="relative py-20 md:py-32 bg-vegas-black"
    >
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255, 0, 85, 0.5) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-1.5 bg-neon-pink/10 border border-neon-pink/30 rounded-full text-neon-pink text-sm font-medium mb-4">
            Featured Experiences
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-white mb-4">
            DISCOVER THE <span className="text-neon-pink neon-glow-pink">NIGHT</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            From soaring above the Strip to walking its neon-lit streets, 
            these are the must-experience attractions that make Vegas unforgettable after dark.
          </p>
        </div>

        {/* Experience Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {experiences.slice(0, 3).map((experience, index) => (
            <ExperienceCard key={experience.id} experience={experience} index={index} />
          ))}
        </div>

        {/* Second Row - 2 Cards Centered */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto mt-6 lg:mt-8">
          {experiences.slice(3).map((experience, index) => (
            <ExperienceCard key={experience.id} experience={experience} index={index + 3} />
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={`text-center mt-16 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <p className="text-white/60 mb-4">Ready to experience Las Vegas after dark?</p>
          <a 
            href="#guide"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#guide')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 text-neon-cyan hover:text-white transition-colors"
          >
            View Complete Night Guide
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
