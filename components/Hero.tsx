import React from 'react';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <header className="relative w-full h-screen overflow-hidden bg-ln-black clip-diagonal">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1546026423-cc4642628d2b?q=80&w=2574&auto=format&fit=crop" 
          alt="Coral Reef" 
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ln-black via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-ln-black/80 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-6 md:px-12 max-w-7xl mx-auto pt-20">
        <div className="flex items-center space-x-4 mb-4">
          <div className="h-[2px] w-12 bg-ln-neon"></div>
          <span className="text-ln-neon font-wide uppercase tracking-widest text-sm md:text-base">Est. 2025 // Sector 7G</span>
        </div>

        <h1 className="text-7xl md:text-9xl font-header font-bold uppercase leading-none text-white tracking-tighter">
          Restoring <br />
          <span className="text-transparent text-stroke hover:text-ln-neon hover:text-stroke-neon transition-all duration-500">The Deep</span>
        </h1>

        <p className="mt-8 max-w-md text-gray-300 font-body text-lg leading-relaxed border-l-4 border-ln-neon pl-6">
          Accelerating coral growth through advanced nursery techniques. 
          We bring Formula 1 precision to marine ecosystem restoration.
        </p>

        <div className="mt-12 flex flex-wrap gap-4">
            <a href="#growth-telemetry" className="group relative px-8 py-4 bg-ln-neon overflow-hidden -skew-x-12">
                <div className="absolute inset-0 w-full h-full bg-white/20 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
                <span className="relative block font-header font-bold text-xl text-ln-black skew-x-12 uppercase">Initiate Protocol</span>
            </a>
            <a href="#stats" className="group px-8 py-4 border border-white hover:border-ln-neon transition-colors -skew-x-12">
                <span className="block font-header font-bold text-xl text-white group-hover:text-ln-neon transition-colors skew-x-12 uppercase">View Telemetry</span>
            </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce text-ln-neon">
        <ChevronDown size={32} />
      </div>
    </header>
  );
};

export default Hero;