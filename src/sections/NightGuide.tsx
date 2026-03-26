import { useState, useRef, useEffect } from 'react';
import { Camera, Binoculars, Martini, Footprints, Sparkles, ChevronRight, MapPin, Star, ExternalLink } from 'lucide-react';

interface GuideCategory {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: React.ElementType;
  attractions: {
    name: string;
    description: string;
    price: string;
    rating: number;
    affiliateLink: string;
  }[];
}

const guideCategories: GuideCategory[] = [
  {
    id: 'views',
    title: 'Best Nighttime Views',
    description: 'Spectacular vantage points to witness the glittering Las Vegas skyline',
    image: '/images/eiffel-tower.jpg',
    icon: Binoculars,
    attractions: [
      {
        name: 'High Roller Observation Wheel',
        description: '550ft above the Strip for panoramic 360° views',
        price: 'From $23.50',
        rating: 4.8,
        affiliateLink: 'https://www.getyourguide.com/las-vegas-l58/las-vegas-high-roller-at-the-linq-ticket-t47670/?partner_id=PHIGTBO&utm_medium=online_publisher',
      },
      {
        name: 'Eiffel Tower Viewing Deck',
        description: 'Half-scale tower with stunning Strip views',
        price: 'From $28',
        rating: 4.7,
        affiliateLink: 'https://www.viator.com/tours/Las-Vegas/Eiffel-Tower-Viewing-Deck/d684-5696ETLV?pid=P00292126&mcid=42383&medium=link',
      },
      {
        name: 'STRAT Observation Deck',
        description: 'Indoor and outdoor decks at 1,149 feet',
        price: 'From $20',
        rating: 4.6,
        affiliateLink: 'https://www.viator.com/tours/Las-Vegas/STRAT-Hotel-Casino-and-SkyPod-Observation-Deck/d684-175985P1?pid=P00292126&mcid=42383&medium=link',
      },
    ],
  },
  {
    id: 'nightlife',
    title: 'Best Nightlife Attractions',
    description: 'The hottest spots for entertainment and excitement after dark',
    image: '/images/fremont-street.jpg',
    icon: Sparkles,
    attractions: [
      {
        name: 'Fremont Street Experience',
        description: '12.5 million LED canopy light show',
        price: 'Free',
        rating: 4.8,
        affiliateLink: 'https://www.viator.com/tours/Las-Vegas/Fremont-Street-History-Walking-Tour/d684-6756FCCWT?pid=P00292126&mcid=42383&medium=link',
      },
      {
        name: 'The Sphere',
        description: 'Immersive entertainment venue with exterior LED display',
        price: 'Varies',
        rating: 4.9,
        affiliateLink: 'https://www.getyourguide.com/las-vegas-l58/las-vegas-the-sphere-experience-the-wizard-of-oz-t969545/?partner_id=PHIGTBO&utm_medium=online_publisher',
      },
      {
        name: 'Bellagio Fountain Shows',
        description: 'Choreographed water, music, and light performances',
        price: 'Free',
        rating: 4.9,
        affiliateLink: 'https://www.bellagio.com/en/entertainment/fountains-of-bellagio.html',
      },
    ],
  },
  {
    id: 'rooftop',
    title: 'Best Rooftop Views',
    description: 'Elevated bars and lounges with breathtaking panoramas',
    image: '/images/rooftop-bar.jpg',
    icon: Martini,
    attractions: [
      {
        name: 'Skyfall Lounge',
        description: 'Panoramic views from the Delano',
        price: 'Varies',
        rating: 4.7,
        affiliateLink: 'https://www.viator.com/Las-Vegas/d684-ttd?sortOrder=RECOMMENDED&q=rooftop+bar&pid=P00292126&mcid=42383&medium=link',
      },
      {
        name: 'Ghostbar',
        description: 'Indoor/outdoor lounge at Palms',
        price: 'Varies',
        rating: 4.6,
        affiliateLink: 'https://www.viator.com/Las-Vegas/d684-ttd?sortOrder=RECOMMENDED&q=rooftop+bar&pid=P00292126&mcid=42383&medium=link',
      },
      {
        name: 'VooDoo Rooftop',
        description: 'Rio\'s famous rooftop nightclub',
        price: 'Varies',
        rating: 4.5,
        affiliateLink: 'https://www.viator.com/Las-Vegas/d684-ttd?sortOrder=RECOMMENDED&q=rooftop+bar&pid=P00292126&mcid=42383&medium=link',
      },
    ],
  },
  {
    id: 'tours',
    title: 'Best Night Tours',
    description: 'Guided experiences to explore the Strip\s secrets',
    image: '/images/night-tour.jpg',
    icon: Footprints,
    attractions: [
      {
        name: 'Helicopter Night Flight',
        description: 'Aerial tour over the neon-lit Strip',
        price: 'From $134',
        rating: 4.9,
        affiliateLink: 'https://www.viator.com/tours/Las-Vegas/Las-Vegas-Strip-Night-Flight-by-Helicopter-with-Transport/d684-5847NIGHT?pid=P00292126&mcid=42383&medium=link',
      },
      {
        name: 'Guided Walking Tour',
        description: 'Expert-led exploration of Strip highlights',
        price: 'From $45',
        rating: 4.7,
        affiliateLink: 'https://www.viator.com/tours/Las-Vegas/Fremont-Street-History-Walking-Tour/d684-6756FCCWT?pid=P00292126&mcid=42383&medium=link',
      },
      {
        name: 'Party Bus Tour',
        description: 'Cruise the Strip in style with drinks included',
        price: 'From $89',
        rating: 4.6,
        affiliateLink: 'https://www.viator.com/Las-Vegas/d684-ttd?sortOrder=RECOMMENDED&q=party+bus&pid=P00292126&mcid=42383&medium=link',
      },
    ],
  },
  {
    id: 'photos',
    title: 'Best Nighttime Photo Spots',
    description: 'Instagram-worthy locations for the perfect Vegas shot',
    image: '/images/sphere.jpg',
    icon: Camera,
    attractions: [
      {
        name: 'Welcome to Vegas Sign',
        description: 'Iconic photo opportunity day or night',
        price: 'Free',
        rating: 4.8,
        affiliateLink: 'https://www.viator.com/Las-Vegas/d684-ttd?sortOrder=RECOMMENDED&q=welcome+sign+tour&pid=P00292126&mcid=42383&medium=link',
      },
      {
        name: 'The Sphere Exterior',
        description: 'World\'s largest LED screen as backdrop',
        price: 'Free',
        rating: 4.9,
        affiliateLink: 'https://www.getyourguide.com/las-vegas-l58/las-vegas-the-sphere-experience-the-wizard-of-oz-t969545/?partner_id=PHIGTBO&utm_medium=online_publisher',
      },
      {
        name: 'Bellagio Conservatory',
        description: 'Seasonal floral displays with fountain views',
        price: 'Free',
        rating: 4.7,
        affiliateLink: 'https://www.bellagio.com/en/entertainment/fountains-of-bellagio.html',
      },
    ],
  },
];

function GuideAccordionItem({ 
  category, 
  isOpen, 
  onToggle,
  index 
}: { 
  category: GuideCategory; 
  isOpen: boolean; 
  onToggle: () => void;
  index: number;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState(0);
  const itemRef = useRef<HTMLDivElement>(null);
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

    if (itemRef.current) {
      observer.observe(itemRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (contentRef.current) {
      setContentHeight(contentRef.current.scrollHeight);
    }
  }, [category.attractions]);

  const Icon = category.icon;

  return (
    <div
      ref={itemRef}
      className={`transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div 
        className={`relative overflow-hidden rounded-xl border transition-all duration-500 ${
          isOpen 
            ? 'border-neon-pink/50 bg-vegas-surface/80' 
            : 'border-white/10 bg-vegas-surface/40 hover:border-white/20'
        }`}
        style={{
          boxShadow: isOpen ? '0 0 30px rgba(255, 0, 85, 0.15)' : 'none',
        }}
      >
        {/* Header */}
        <button
          onClick={onToggle}
          className="w-full p-5 sm:p-6 flex items-center gap-4 text-left"
        >
          {/* Icon */}
          <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
            isOpen ? 'bg-neon-pink/20' : 'bg-white/5'
          }`}>
            <Icon size={24} className={isOpen ? 'text-neon-pink' : 'text-neon-cyan'} />
          </div>

          {/* Title & Description */}
          <div className="flex-1">
            <h3 className={`font-display text-xl sm:text-2xl transition-colors ${
              isOpen ? 'text-neon-pink' : 'text-white'
            }`}>
              {category.title}
            </h3>
            <p className="text-white/50 text-sm mt-0.5 hidden sm:block">{category.description}</p>
          </div>

          {/* Arrow */}
          <ChevronRight 
            size={24} 
            className={`text-white/50 transition-transform duration-300 ${
              isOpen ? 'rotate-90 text-neon-pink' : ''
            }`}
          />
        </button>

        {/* Content */}
        <div 
          className="overflow-hidden transition-all duration-500 ease-out"
          style={{ height: isOpen ? contentHeight : 0 }}
        >
          <div ref={contentRef} className="p-5 sm:p-6 pt-0">
            {/* Background Image */}
            <div className="relative h-40 sm:h-48 rounded-lg overflow-hidden mb-6">
              <img
                src={category.image}
                alt={category.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-vegas-surface via-vegas-surface/50 to-transparent" />
            </div>

            {/* Attractions List */}
            <div className="space-y-4">
              {category.attractions.map((attraction, i) => (
                <div 
                  key={i}
                  className="flex items-start gap-4 p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-white">{attraction.name}</h4>
                      <span className="flex items-center gap-1 text-xs text-neon-gold">
                        <Star size={12} className="fill-neon-gold" />
                        {attraction.rating}
                      </span>
                    </div>
                    <p className="text-white/60 text-sm">{attraction.description}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-neon-cyan font-semibold text-sm">{attraction.price}</p>
                    <a
                      href={attraction.affiliateLink}
                      className="inline-flex items-center gap-1 text-xs text-white/50 hover:text-neon-pink transition-colors mt-1"
                    >
                      {attraction.price === "Free" ? "View Info" : "Book Now"}
                      <ExternalLink size={12} />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function NightGuide() {
  const [openCategory, setOpenCategory] = useState<string | null>('views');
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

  const toggleCategory = (id: string) => {
    setOpenCategory(openCategory === id ? null : id);
  };

  return (
    <section 
      id="guide" 
      ref={sectionRef}
      className="relative py-20 md:py-32 bg-vegas-black"
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-vegas-black via-vegas-surface/30 to-vegas-black" />

      {/* Neon Line Decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-pink to-transparent" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-1.5 bg-neon-cyan/10 border border-neon-cyan/30 rounded-full text-neon-cyan text-sm font-medium mb-4">
            Night Experience Guide
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-white mb-4">
            YOUR <span className="text-neon-cyan neon-glow-cyan">NIGHT GUIDE</span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            Curated recommendations for the ultimate Las Vegas night experience. 
            Click each category to explore the best spots.
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {guideCategories.map((category, index) => (
            <GuideAccordionItem
              key={category.id}
              category={category}
              isOpen={openCategory === category.id}
              onToggle={() => toggleCategory(category.id)}
              index={index}
            />
          ))}
        </div>

        {/* Quick Tips */}
        <div className={`mt-12 p-6 rounded-xl bg-gradient-to-r from-neon-pink/10 to-neon-cyan/10 border border-white/10 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <h3 className="font-display text-xl text-white mb-4 flex items-center gap-2">
            <Sparkles size={20} className="text-neon-gold" />
            Pro Tips for Your Vegas Night
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              'Book attractions in advance for better rates',
              'Wear comfortable shoes for walking the Strip',
              'Stay hydrated - Vegas nights can be long',
              'Download the RTC app for easy bus transportation',
            ].map((tip, i) => (
              <div key={i} className="flex items-start gap-2 text-white/70 text-sm">
                <MapPin size={16} className="text-neon-pink mt-0.5 flex-shrink-0" />
                {tip}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
