import { useEffect, useRef } from 'react';
import { ChevronDown, MapPin, Star } from 'lucide-react';

// Particle component for neon background effect
function NeonParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let particles: Array<{
      x: number;
      y: number;
      size: number;
      speedY: number;
      color: string;
      opacity: number;
    }> = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createParticles = () => {
      particles = [];
      const particleCount = window.innerWidth < 768 ? 50 : 100;
      
      for (let i = 0; i < particleCount; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 3 + 1,
          speedY: Math.random() * 0.5 + 0.2,
          color: Math.random() > 0.5 ? '#FF0055' : '#00F0FF',
          opacity: Math.random() * 0.5 + 0.2,
        });
      }
    };

    const animate = () => {
      ctx.fillStyle = 'rgba(5, 5, 5, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle) => {
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.globalAlpha = particle.opacity;
        ctx.fill();

        // Add glow effect
        ctx.shadowBlur = 15;
        ctx.shadowColor = particle.color;

        particle.y += particle.speedY;

        if (particle.y > canvas.height) {
          particle.y = 0;
          particle.x = Math.random() * canvas.width;
        }
      });

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;

      animationId = requestAnimationFrame(animate);
    };

    resize();
    createParticles();
    animate();

    window.addEventListener('resize', () => {
      resize();
      createParticles();
    });

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ opacity: 0.6 }}
    />
  );
}

export default function Hero() {
  const scrollToAttractions = () => {
    const element = document.querySelector('#attractions');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: 'url(/images/hero-vegas-strip.jpg)',
        }}
      >
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-vegas-black/70 via-vegas-black/50 to-vegas-black" />
      </div>

      {/* Neon Particles */}
      <NeonParticles />

      {/* Grid Overlay */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 0, 85, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 240, 255, 0.5) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px',
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-8">
          <MapPin size={16} className="text-neon-pink" />
          <span className="text-sm text-white/80">Las Vegas Strip, Nevada</span>
          <span className="w-1 h-1 rounded-full bg-white/30" />
          <Star size={14} className="text-neon-gold fill-neon-gold" />
          <span className="text-sm text-white/80">#1 Nightlife Destination</span>
        </div>

        {/* Main Heading */}
        <h1 className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl leading-none mb-4">
          <span className="block text-white tracking-wider">LAS VEGAS</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-neon-pink via-white to-neon-cyan tracking-wider animate-pulse">
            AFTER DARK
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-lg sm:text-xl md:text-2xl text-white/80 max-w-2xl mx-auto mb-4 font-light">
          Experience the most exciting nighttime attractions on the Las Vegas Strip
        </p>

        {/* Description */}
        <p className="text-sm sm:text-base text-white/60 max-w-xl mx-auto mb-10">
          From helicopter tours above the neon glow to the world-famous Bellagio fountains, 
          discover why Vegas truly comes alive after sunset.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
          <button 
            onClick={scrollToAttractions}
            className="btn-neon-pink text-lg w-full sm:w-auto"
          >
            Explore The Night
          </button>
          <a 
            href="#guide"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#guide')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-neon-cyan text-lg w-full sm:w-auto"
          >
            View Guide
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 sm:gap-8 max-w-lg mx-auto">
          {[
            { value: '50+', label: 'Night Attractions' },
            { value: '24/7', label: 'Entertainment' },
            { value: '4.9', label: 'Visitor Rating' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="font-display text-2xl sm:text-3xl md:text-4xl text-neon-cyan neon-glow-cyan">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-white/60 mt-1">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-xs text-white/50 uppercase tracking-widest">Scroll to Explore</span>
        <ChevronDown 
          size={24} 
          className="text-neon-pink animate-bounce"
          style={{ filter: 'drop-shadow(0 0 10px #FF0055)' }}
        />
      </div>

      {/* Corner Decorations */}
      <div className="absolute top-24 left-4 sm:left-8 w-20 h-20 border-l-2 border-t-2 border-neon-pink/30" />
      <div className="absolute top-24 right-4 sm:right-8 w-20 h-20 border-r-2 border-t-2 border-neon-cyan/30" />
      <div className="absolute bottom-24 left-4 sm:left-8 w-20 h-20 border-l-2 border-b-2 border-neon-cyan/30" />
      <div className="absolute bottom-24 right-4 sm:right-8 w-20 h-20 border-r-2 border-b-2 border-neon-pink/30" />
    </section>
  );
}
