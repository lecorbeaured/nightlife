import { useState, useRef, useEffect } from 'react';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
}

const faqData: FAQItem[] = [
  {
    question: 'What is there to do in Vegas at night?',
    answer: 'Las Vegas offers endless nighttime entertainment options. The Strip comes alive with free attractions like the Bellagio Fountains and Fremont Street Experience. You can ride the High Roller observation wheel, take helicopter tours over the city, explore world-class nightclubs, enjoy rooftop bars with panoramic views, or catch spectacular shows including Cirque du Soleil performances. Many casinos also offer 24-hour gaming and dining options.',
  },
  {
    question: 'What are the best night views in Vegas?',
    answer: 'The best nighttime views in Vegas include the High Roller observation wheel (550ft up), the Eiffel Tower viewing deck at Paris Las Vegas, the STRAT observation deck (1,149 feet), and various rooftop bars like Skyfall Lounge and Ghostbar. For a unique perspective, helicopter night flights offer breathtaking aerial views of the entire Strip illuminated in neon.',
  },
  {
    question: 'What are the best night attractions on the Strip?',
    answer: 'The top night attractions on the Las Vegas Strip include: The Bellagio Fountains (free water shows every 15 minutes after 8pm), The Sphere (immersive entertainment venue), The High Roller (world\'s tallest observation wheel), Fremont Street Experience (downtown\'s LED canopy light show), and various iconic casino resorts with their unique themes and attractions.',
  },
  {
    question: 'Is the High Roller better at night?',
    answer: 'Yes, the High Roller is significantly better at night! While daytime rides offer clear views of the surrounding mountains, nighttime rides showcase the spectacular neon glow of the Las Vegas Strip in all its glory. The 30-minute rotation gives you plenty of time to take photos and enjoy the 360-degree views of the illuminated city. The "Happy Half Hour" cabins with open bars are especially popular for night rides.',
  },
  {
    question: 'What are the best helicopter night tours?',
    answer: 'The best helicopter night tours include: 5 Star Helicopter Tours (offering 15-30 minute flights over the Strip), Papillon Helicopters (narrated tours with views of downtown and the Strip), and Maverick Helicopters (luxury tours with hotel pickup). Prices typically range from $134-$229, and most include views of the Bellagio Fountains, High Roller, Sphere, and Fremont Street.',
  },
  {
    question: 'What time do the Bellagio fountains start?',
    answer: 'The Bellagio Fountains operate on the following schedule: Monday-Friday: Shows every 30 minutes from 3:00 PM to 7:30 PM, then every 15 minutes from 8:00 PM to midnight. Saturday, Sunday & Holidays: Shows every 30 minutes from 12:00 PM to 7:30 PM, then every 15 minutes from 8:00 PM to midnight. Each show lasts 3-5 minutes with different musical accompaniments.',
  },
  {
    question: 'Are there free things to do in Vegas at night?',
    answer: 'Absolutely! Many of Vegas\'s best nighttime attractions are free: The Bellagio Fountains, Fremont Street Experience\'s Viva Vision light show, The Sphere\'s exterior LED display, The Mirage Volcano show, The Circus Circus midway acts, window shopping at luxury boutiques, and simply walking the Strip to see the themed resorts. The Welcome to Fabulous Las Vegas sign is also free to visit.',
  },
  {
    question: 'What should I wear for Vegas nightlife?',
    answer: 'Las Vegas nightlife dress codes vary by venue. Most nightclubs require upscale attire - men should wear collared shirts and dress shoes, while women typically wear cocktail dresses or stylish outfits. Rooftop bars and lounges are usually smart casual. For walking the Strip, comfortable shoes are essential as you\'ll likely cover several miles. Always check specific venue dress codes before heading out.',
  },
];

function FAQAccordionItem({ 
  item, 
  isOpen, 
  onToggle,
  index 
}: { 
  item: FAQItem; 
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
  }, [item.answer]);

  return (
    <div
      ref={itemRef}
      className={`transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${index * 75}ms` }}
    >
      <div 
        className={`relative rounded-xl border transition-all duration-300 ${
          isOpen 
            ? 'border-neon-cyan/50 bg-vegas-surface/60' 
            : 'border-white/10 bg-vegas-surface/30 hover:border-white/20'
        }`}
        style={{
          boxShadow: isOpen ? '0 0 20px rgba(0, 240, 255, 0.15)' : 'none',
        }}
      >
        {/* Question Button */}
        <button
          onClick={onToggle}
          className="w-full p-5 sm:p-6 flex items-center gap-4 text-left"
        >
          <HelpCircle 
            size={22} 
            className={`flex-shrink-0 transition-colors ${
              isOpen ? 'text-neon-cyan' : 'text-white/40'
            }`}
          />
          
          <span className={`flex-1 font-medium transition-colors ${
            isOpen ? 'text-white' : 'text-white/80'
          }`}>
            {item.question}
          </span>
          
          <ChevronDown 
            size={22} 
            className={`flex-shrink-0 text-white/40 transition-all duration-300 ${
              isOpen ? 'rotate-180 text-neon-cyan' : ''
            }`}
          />
        </button>

        {/* Answer */}
        <div 
          className="overflow-hidden transition-all duration-300 ease-out"
          style={{ height: isOpen ? contentHeight : 0 }}
        >
          <div ref={contentRef} className="px-5 sm:px-6 pb-5 sm:pb-6">
            <div className="pt-2 border-t border-white/10">
              <p className="text-white/70 leading-relaxed pt-4">
                {item.answer}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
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

  const toggleQuestion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section 
      id="faq" 
      ref={sectionRef}
      className="relative py-20 md:py-32 bg-vegas-black"
    >
      {/* Background Pattern */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0, 240, 255, 0.5) 1px, transparent 0)`,
          backgroundSize: '50px 50px',
        }}
      />

      {/* Neon Line Decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-cyan to-transparent" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className={`text-center mb-12 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <span className="inline-block px-4 py-1.5 bg-neon-gold/10 border border-neon-gold/30 rounded-full text-neon-gold text-sm font-medium mb-4">
            Got Questions?
          </span>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl text-white mb-4">
            FREQUENTLY <span className="text-neon-gold neon-glow-gold">ASKED</span>
          </h2>
          <p className="text-white/60 text-lg max-w-xl mx-auto">
            Everything you need to know about experiencing Las Vegas after dark.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {faqData.map((item, index) => (
            <FAQAccordionItem
              key={index}
              item={item}
              isOpen={openIndex === index}
              onToggle={() => toggleQuestion(index)}
              index={index}
            />
          ))}
        </div>

        {/* Contact CTA */}
        <div className={`mt-12 text-center transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <div className="inline-flex items-center gap-3 px-6 py-4 rounded-xl bg-white/5 border border-white/10">
            <MessageCircle size={24} className="text-neon-pink" />
            <div className="text-left">
              <p className="text-white font-medium">Still have questions?</p>
              <p className="text-white/50 text-sm">We&apos;re here to help plan your perfect Vegas night</p>
            </div>
            <a 
              href="mailto:info@vegasnightattractions.com"
              className="ml-4 px-4 py-2 bg-neon-pink/20 hover:bg-neon-pink/30 text-neon-pink rounded-lg text-sm font-medium transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
