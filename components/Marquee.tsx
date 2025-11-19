import React from 'react';

interface MarqueeProps {
  text: string;
  reverse?: boolean;
  outline?: boolean;
}

const Marquee: React.FC<MarqueeProps> = ({ text, reverse = false, outline = false }) => {
  return (
    <div className="relative overflow-hidden py-4 bg-ln-neon">
      <div className={`whitespace-nowrap flex ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}>
        {[...Array(10)].map((_, i) => (
          <span 
            key={i} 
            className={`text-6xl md:text-8xl font-header font-bold uppercase mx-4 ${outline ? 'text-stroke-black text-transparent' : 'text-ln-black'}`}
            style={{ WebkitTextStroke: outline ? '2px black' : '0' }}
          >
            {text} <span className="opacity-0">.</span>
          </span>
        ))}
      </div>
    </div>
  );
};

export default Marquee;