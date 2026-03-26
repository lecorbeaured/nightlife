import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Heart, Star } from 'lucide-react';

export default function AboutUs() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = 'About Us | Vegas Night Attractions';
  }, []);

  return (
    <div className="min-h-screen bg-vegas-black text-white">
      {/* Header */}
      <div className="relative bg-vegas-surface border-b border-white/10 py-16">
        <div className="absolute inset-0 bg-gradient-to-r from-neon-pink/5 to-neon-cyan/5" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-white/60 hover:text-neon-pink transition-colors mb-8"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>
          <span className="inline-block px-4 py-1.5 bg-neon-pink/10 border border-neon-pink/30 rounded-full text-neon-pink text-sm font-medium mb-4">
            Who We Are
          </span>
          <h1 className="font-display text-5xl sm:text-6xl text-white mb-4">
            ABOUT <span className="text-neon-pink neon-glow-pink">US</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl">
            Your go-to guide for the best nighttime experiences in Las Vegas.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-neon-pink/20 flex items-center justify-center">
              <Star size={20} className="text-neon-pink" />
            </div>
            <h2 className="font-display text-3xl text-white">Our Mission</h2>
          </div>
          <p className="text-white/70 leading-relaxed">
            Vegas Night Attractions was built by travelers for travelers. We cut through the noise and focus
            on what matters: the best nighttime experiences the city has to offer — every budget, every style.
          </p>
          <p className="text-white/70 leading-relaxed mt-4">
            From helicopter tours over the glittering Strip to free fountain shows outside the Bellagio,
            we help you make the most of your Vegas nights.
          </p>
        </section>

        <section>
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-neon-cyan/20 flex items-center justify-center">
              <MapPin size={20} className="text-neon-cyan" />
            </div>
            <h2 className="font-display text-3xl text-white">What We Cover</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              'Helicopter & aerial night tours',
              'Observation decks & rooftop views',
              'Iconic attractions (Bellagio, Sphere, High Roller)',
              'Rooftop bars & lounges',
              'Night walking & guided tours',
              'Hotel recommendations & booking',
              'Photo spots & hidden gems',
              'Budget tips & insider advice',
            ].map((item, i) => (
              <div key={i} className="flex items-start gap-2 text-white/70 text-sm">
                <span className="text-neon-pink mt-0.5">✦</span>
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="p-6 rounded-xl bg-vegas-surface border border-white/10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-neon-gold/20 flex items-center justify-center">
              <Heart size={20} className="text-neon-gold" />
            </div>
            <h2 className="font-display text-2xl text-white">How We're Supported</h2>
          </div>
          <p className="text-white/70 leading-relaxed text-sm">
            We earn small commissions through affiliate partnerships with Viator and GetYourGuide when
            you book through our links — at no extra cost to you. This keeps the site free and up-to-date.
            We only recommend experiences we genuinely believe in.
          </p>
        </section>

        <section className="text-center">
          <p className="text-white/60 mb-4">Questions or suggestions? We'd love to hear from you.</p>
          <a
            href="mailto:info@vegasnightattractions.com"
            className="inline-flex items-center gap-2 px-6 py-3 bg-neon-pink text-white font-semibold rounded-lg hover:bg-neon-pink/80 transition-colors"
          >
            Get in Touch
          </a>
        </section>
      </div>
    </div>
  );
}
