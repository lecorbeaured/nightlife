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
    // Simulate loading time for assets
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
          <h2 className="font-display text-3xl sm:text-4xl text-white mb-4">
            Find Your <span className="text-neon-pink neon-glow-pink">Vegas Hotel</span>
          </h2>
          <p className="text-white/60 mb-8">Compare rates and book the perfect hotel for your Vegas nightlife experience.</p>
          <iframe
            src="https://getyourguide.stay22.com/ebss/71RKgpvzrx"
            width="100%"
            height="500"
            style={{ border: 'none', borderRadius: '12px' }}
            title="Book Hotels in Las Vegas"
          />
        </div>
      </section>
      <Footer />
    </div>
  );
}

export default App;
