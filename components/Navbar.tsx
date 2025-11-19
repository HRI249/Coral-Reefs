import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-ln-black/90 backdrop-blur-md py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-4 md:px-8 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center space-x-2 cursor-pointer group">
             <div className="w-10 h-10 bg-ln-neon flex items-center justify-center transform -skew-x-12 group-hover:scale-110 transition-transform">
                <span className="text-ln-black font-header font-bold text-xl skew-x-12">CN</span>
             </div>
             <div className="hidden md:block">
                <h1 className="font-wide text-sm tracking-widest uppercase text-white">Coral<span className="text-ln-neon">Nursery</span></h1>
             </div>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8 font-header uppercase tracking-wider text-sm font-bold">
            <a href="#about" className="hover:text-ln-neon transition-colors">The Mission</a>
            <a href="#stats" className="hover:text-ln-neon transition-colors">Telemetry</a>
            <a href="#restoration" className="hover:text-ln-neon transition-colors">Restoration</a>
            <a href="#ai-uplink" className="bg-white text-ln-black px-6 py-2 -skew-x-12 hover:bg-ln-neon transition-colors">
              <span className="skew-x-12 block">Reef.AI Uplink</span>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-white hover:text-ln-neon transition-colors"
            onClick={() => setIsMenuOpen(true)}
          >
            <Menu size={32} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-ln-black z-[60] transform transition-transform duration-500 ease-in-out ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex justify-end p-8">
          <button onClick={() => setIsMenuOpen(false)} className="text-white hover:text-ln-neon">
            <X size={32} />
          </button>
        </div>
        <div className="flex flex-col items-center justify-center h-full space-y-8 pb-20">
          <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-4xl font-header font-bold uppercase text-stroke hover:text-ln-neon hover:text-stroke-neon transition-all">The Mission</a>
          <a href="#stats" onClick={() => setIsMenuOpen(false)} className="text-4xl font-header font-bold uppercase text-stroke hover:text-ln-neon hover:text-stroke-neon transition-all">Telemetry</a>
          <a href="#restoration" onClick={() => setIsMenuOpen(false)} className="text-4xl font-header font-bold uppercase text-stroke hover:text-ln-neon hover:text-stroke-neon transition-all">Restoration</a>
          <a href="#ai-uplink" onClick={() => setIsMenuOpen(false)} className="text-4xl font-header font-bold uppercase text-ln-neon">Reef.AI</a>
        </div>
      </div>
    </>
  );
};

export default Navbar;