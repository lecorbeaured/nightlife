import { useEffect, useState } from 'react';
import Navigation from './sections/Navigation';
import Hero from './sections/Hero';
import FeaturedExperiences from './sections/FeaturedExperiences';
import NightGuide from './sections/NightGuide';
import FAQ from './sections/FAQ';
import Footer from './sections/Footer';
import LoadingScreen from './sections/LoadingScreen';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-vegas-black text-white overflow-x-hidden">
      {isLoading && <LoadingScreen />}
      <Navigation />
      <main>
        <Hero />
        <FeaturedExperiences />
        <NightGuide />
        <FAQ />
      </main>

      {/* Hotel Booking Widget */}
      <section id="hotels" className="py-20 bg-vegas-black">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 bg-neon-pink/10 border border-neon-pink/30 rounded-full text-neon-pink text-sm font-medium mb-4">
            Best Rates Guaranteed
          </span>
          <h2 className="font-display text-3xl sm:text-4xl text-white mb-4">
            Find Your <span className="text-neon-pink neon-glow-pink">Vegas Hotel</span>
          </h2>
          <p className="text-white/60 mb-8">
            Compare rates and book the perfect Strip hotel for your nightlife experience.
          </p>
          <iframe
            id="stay22-widget"
            width="100%"
            height="428"
            src="https://www.stay22.com/embed/69c49e04a1633b345c693765"
            frameBorder="0"
            title="Find Hotels in Las Vegas"
            style={{ borderRadius: '12px' }}
          />
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default App;
