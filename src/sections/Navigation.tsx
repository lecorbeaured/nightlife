import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { name: 'Home', href: '#hero', type: 'anchor' },
  { name: 'Attractions', href: '#attractions', type: 'anchor' },
  { name: 'Guide', href: '#guide', type: 'anchor' },
  { name: 'FAQ', href: '#faq', type: 'anchor' },
  { name: 'Blog', href: '/blog', type: 'route' },
];

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-vegas-black/90 backdrop-blur-md border-b border-white/10'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a 
              href="#hero" 
              onClick={(e) => { e.preventDefault(); scrollToSection('#hero'); }}
              className="flex items-center gap-2 group"
            >
              <div className="w-10 h-10 relative">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <path
                    d="M70 10 A40 40 0 1 0 70 90 A30 30 0 1 1 70 10"
                    fill="none"
                    stroke="#FF0055"
                    strokeWidth="4"
                    className="transition-all duration-300 group-hover:stroke-neon-cyan"
                    style={{
                      filter: 'drop-shadow(0 0 8px #FF0055)',
                    }}
                  />
                  <path
                    d="M20 85 L25 70 L30 70 L32 60 L35 60 L37 75 L40 75 L42 55 L48 55 L50 80 L55 80 L58 65 L62 65 L65 78 L70 78 L72 68 L75 68 L78 85 Z"
                    fill="none"
                    stroke="#00F0FF"
                    strokeWidth="2"
                    style={{
                      filter: 'drop-shadow(0 0 4px #00F0FF)',
                    }}
                  />
                </svg>
              </div>
              <span className="font-display text-xl md:text-2xl tracking-wider hidden sm:block">
                <span className="text-white">VEGAS</span>{' '}
                <span className="text-neon-pink">NIGHTS</span>
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    if (link.type === 'anchor') {
                      e.preventDefault()
                      scrollToSection(link.href)
                    }
                  }}
                  className="text-white/80 hover:text-white font-medium text-sm uppercase tracking-wider transition-colors duration-300 relative group"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-neon-pink transition-all duration-300 group-hover:w-full" 
                    style={{ boxShadow: '0 0 10px #FF0055' }}
                  />
                </a>
              ))}
              <a
                href="#attractions"
                onClick={(e) => { e.preventDefault(); scrollToSection('#attractions'); }}
                className="btn-neon-pink text-sm py-2 px-6"
              >
                Book Now
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-white"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed inset-0 z-40 bg-vegas-black/98 backdrop-blur-lg transition-all duration-500 md:hidden ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-full gap-8">
          {navLinks.map((link, index) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                if (link.type === 'anchor') {
                  e.preventDefault()
                  scrollToSection(link.href)
                } else {
                  setIsMobileMenuOpen(false)
                }
              }}
              className="font-display text-3xl text-white hover:text-neon-pink transition-colors duration-300"
              style={{ 
                animationDelay: `${index * 100}ms`,
                textShadow: '0 0 20px rgba(255, 0, 85, 0.5)',
              }}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#attractions"
            onClick={(e) => { e.preventDefault(); scrollToSection('#attractions'); }}
            className="btn-neon-pink mt-4"
          >
            Book Now
          </a>
        </div>
      </div>
    </>
  );
}
