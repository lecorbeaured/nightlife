import { useEffect, useState } from 'react';

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 z-[100] bg-vegas-black flex flex-col items-center justify-center">
      {/* Neon Grid Background */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 0, 85, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 0, 85, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />
      
      {/* Content */}
      <div className="relative z-10 text-center">
        {/* Neon Moon Logo */}
        <div className="mb-8 relative">
          <div className="w-24 h-24 mx-auto relative">
            <svg viewBox="0 0 100 100" className="w-full h-full">
              {/* Crescent Moon */}
              <path
                d="M70 10 A40 40 0 1 0 70 90 A30 30 0 1 1 70 10"
                fill="none"
                stroke="#FF0055"
                strokeWidth="3"
                className="animate-pulse"
                style={{
                  filter: 'drop-shadow(0 0 10px #FF0055) drop-shadow(0 0 20px #FF0055)',
                }}
              />
              {/* Vegas Skyline Silhouette */}
              <path
                d="M20 85 L25 70 L30 70 L32 60 L35 60 L37 75 L40 75 L42 55 L48 55 L50 80 L55 80 L58 65 L62 65 L65 78 L70 78 L72 68 L75 68 L78 85 Z"
                fill="none"
                stroke="#00F0FF"
                strokeWidth="1.5"
                style={{
                  filter: 'drop-shadow(0 0 5px #00F0FF)',
                }}
              />
            </svg>
          </div>
        </div>
        
        {/* Loading Text */}
        <h2 className="font-display text-3xl md:text-4xl tracking-widest mb-2">
          <span className="text-white">ENTERING</span>{' '}
          <span className="text-neon-pink neon-glow-pink">THE STRIP</span>
        </h2>
        
        {/* Progress Bar */}
        <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden mt-6 mx-auto">
          <div 
            className="h-full bg-gradient-to-r from-neon-pink via-neon-cyan to-neon-pink transition-all duration-100 ease-out"
            style={{ 
              width: `${progress}%`,
              boxShadow: '0 0 20px rgba(255, 0, 85, 0.8)',
            }}
          />
        </div>
        
        {/* Percentage */}
        <p className="text-neon-cyan font-mono text-sm mt-3">
          {progress}%
        </p>
      </div>
      
      {/* Corner Decorations */}
      <div className="absolute top-8 left-8 w-16 h-16 border-l-2 border-t-2 border-neon-pink/50" />
      <div className="absolute top-8 right-8 w-16 h-16 border-r-2 border-t-2 border-neon-cyan/50" />
      <div className="absolute bottom-8 left-8 w-16 h-16 border-l-2 border-b-2 border-neon-cyan/50" />
      <div className="absolute bottom-8 right-8 w-16 h-16 border-r-2 border-b-2 border-neon-pink/50" />
    </div>
  );
}
