import { MapPin, Mail, ExternalLink, Heart } from 'lucide-react';

const footerLinks = {
  attractions: [
    { name: 'Helicopter Tours', href: '#attractions' },
    { name: 'High Roller', href: '#attractions' },
    { name: 'Bellagio Fountains', href: '#attractions' },
    { name: 'Night Walking Tours', href: '#attractions' },
    { name: 'Rooftop Bars', href: '#attractions' },
  ],
  guides: [
    { name: 'Nighttime Views', href: '#guide' },
    { name: 'Nightlife Attractions', href: '#guide' },
    { name: 'Rooftop Views', href: '#guide' },
    { name: 'Night Tours', href: '#guide' },
    { name: 'Photo Spots', href: '#guide' },
  ],
  company: [
    { name: 'About Us', href: '#' },
    { name: 'Contact', href: 'mailto:info@vegasnightattractions.com' },
    { name: 'Privacy Policy', href: '#' },
    { name: 'Terms of Service', href: '#' },
  ],
};

const socialLinks = [
  { name: 'Instagram', href: '#', icon: 'IG' },
  { name: 'Twitter', href: '#', icon: 'X' },
  { name: 'Facebook', href: '#', icon: 'FB' },
  { name: 'YouTube', href: '#', icon: 'YT' },
];

export default function Footer() {
  const scrollToSection = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="relative bg-vegas-surface border-t border-white/10">
      {/* Neon Top Border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-neon-pink via-neon-cyan to-neon-pink" />

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 relative">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <path
                    d="M70 10 A40 40 0 1 0 70 90 A30 30 0 1 1 70 10"
                    fill="none"
                    stroke="#FF0055"
                    strokeWidth="4"
                    style={{ filter: 'drop-shadow(0 0 8px #FF0055)' }}
                  />
                  <path
                    d="M20 85 L25 70 L30 70 L32 60 L35 60 L37 75 L40 75 L42 55 L48 55 L50 80 L55 80 L58 65 L62 65 L65 78 L70 78 L72 68 L75 68 L78 85 Z"
                    fill="none"
                    stroke="#00F0FF"
                    strokeWidth="2"
                    style={{ filter: 'drop-shadow(0 0 4px #00F0FF)' }}
                  />
                </svg>
              </div>
              <span className="font-display text-2xl">
                <span className="text-white">VEGAS</span>{' '}
                <span className="text-neon-pink">NIGHTS</span>
              </span>
            </div>

            <p className="text-white/60 text-sm leading-relaxed mb-6 max-w-sm">
              Your ultimate guide to the best nighttime attractions on the Las Vegas Strip. 
              Discover helicopter tours, observation wheels, fountain shows, and more.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-white/60 text-sm">
                <MapPin size={16} className="text-neon-cyan" />
                <span>Las Vegas Strip, Nevada</span>
              </div>
              <div className="flex items-center gap-3 text-white/60 text-sm">
                <Mail size={16} className="text-neon-cyan" />
                <a 
                  href="mailto:info@vegasnightattractions.com"
                  className="hover:text-neon-pink transition-colors"
                >
                  info@vegasnightattractions.com
                </a>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-3 mt-6">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-neon-pink hover:border-neon-pink/50 transition-all"
                  aria-label={social.name}
                >
                  <span className="text-xs font-bold">{social.icon}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Attractions Links */}
          <div>
            <h3 className="font-display text-lg text-white mb-4 tracking-wider">
              ATTRACTIONS
            </h3>
            <ul className="space-y-3">
              {footerLinks.attractions.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-white/60 hover:text-neon-pink text-sm transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Guides Links */}
          <div>
            <h3 className="font-display text-lg text-white mb-4 tracking-wider">
              GUIDES
            </h3>
            <ul className="space-y-3">
              {footerLinks.guides.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-white/60 hover:text-neon-cyan text-sm transition-colors"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="font-display text-lg text-white mb-4 tracking-wider">
              COMPANY
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      if (link.href.startsWith('#')) {
                        e.preventDefault();
                        scrollToSection(link.href);
                      }
                    }}
                    className="text-white/60 hover:text-neon-gold text-sm transition-colors inline-flex items-center gap-1"
                  >
                    {link.name}
                    {!link.href.startsWith('#') && link.href !== '#' && (
                      <ExternalLink size={12} />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Affiliate Disclosure */}
      <div className="border-t border-white/10 bg-vegas-black/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="text-white/50 text-xs max-w-2xl">
              <span className="font-semibold text-white/70">Affiliate Disclosure:</span>{' '}
              This website contains affiliate links. If you book through these links, 
              we may earn a commission at no extra cost to you. This helps us maintain 
              the site and provide free content. Thank you for your support!
            </div>
            <div className="flex items-center gap-2 text-white/40 text-xs">
              <span>Made with</span>
              <Heart size={12} className="text-neon-pink fill-neon-pink" />
              <span>in Vegas</span>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-white/5 bg-vegas-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-white/40 text-xs">
            <p>© {new Date().getFullYear()} Vegas Night Attractions. All rights reserved.</p>
            <p>
              Not affiliated with MGM Resorts, Caesars Entertainment, or other mentioned properties.
            </p>
          </div>
        </div>
      </div>

      {/* Background Decoration */}
      <div 
        className="absolute bottom-0 left-0 right-0 h-32 opacity-5 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at bottom, #FF0055 0%, transparent 70%)',
        }}
      />
    </footer>
  );
}
