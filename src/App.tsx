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
      
      <Footer />
    </div>
  );
}

export default App;
