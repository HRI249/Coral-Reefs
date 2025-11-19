import React from 'react';
import { Github, Twitter, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-ln-black border-t border-gray-800 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-16">
          <div>
            <h2 className="text-8xl font-header font-bold text-white uppercase leading-none tracking-tight">
              Nursery<br/><span className="text-ln-neon">Grounds</span>
            </h2>
          </div>
          <div className="mt-8 md:mt-0 flex space-x-6">
             <a href="#" className="w-12 h-12 border border-white flex items-center justify-center rounded-full hover:bg-ln-neon hover:border-ln-neon hover:text-black transition-all">
                <Twitter size={20} />
             </a>
             <a href="#" className="w-12 h-12 border border-white flex items-center justify-center rounded-full hover:bg-ln-neon hover:border-ln-neon hover:text-black transition-all">
                <Instagram size={20} />
             </a>
             <a href="#" className="w-12 h-12 border border-white flex items-center justify-center rounded-full hover:bg-ln-neon hover:border-ln-neon hover:text-black transition-all">
                <Github size={20} />
             </a>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-gray-800 pt-12">
            <div>
                <h4 className="text-white font-bold font-header uppercase mb-4">Explore</h4>
                <ul className="space-y-2 font-body text-gray-400 text-sm">
                    <li><a href="#" className="hover:text-ln-neon">The Mission</a></li>
                    <li><a href="#" className="hover:text-ln-neon">Telemetry</a></li>
                    <li><a href="#" className="hover:text-ln-neon">Merch</a></li>
                </ul>
            </div>
            <div>
                <h4 className="text-white font-bold font-header uppercase mb-4">Partners</h4>
                <ul className="space-y-2 font-body text-gray-400 text-sm">
                    <li><a href="#" className="hover:text-ln-neon">OceanX</a></li>
                    <li><a href="#" className="hover:text-ln-neon">Coral Gardeners</a></li>
                    <li><a href="#" className="hover:text-ln-neon">Reef Restoration Fdn</a></li>
                </ul>
            </div>
             <div>
                <h4 className="text-white font-bold font-header uppercase mb-4">Legal</h4>
                <ul className="space-y-2 font-body text-gray-400 text-sm">
                    <li><a href="#" className="hover:text-ln-neon">Privacy Policy</a></li>
                    <li><a href="#" className="hover:text-ln-neon">Terms of Service</a></li>
                </ul>
            </div>
             <div>
                <h4 className="text-white font-bold font-header uppercase mb-4">Newsletter</h4>
                <div className="flex border-b border-white pb-2">
                    <input type="email" placeholder="EMAIL ADDRESS" className="bg-transparent w-full outline-none text-white placeholder-gray-600 font-mono text-sm" />
                    <button className="text-ln-neon font-bold uppercase text-sm">Sub</button>
                </div>
            </div>
        </div>

        <div className="mt-20 flex justify-between items-center font-mono text-xs text-gray-600 uppercase">
            <span>© 2025 REEF VELOCITY. All rights reserved.</span>
            <span>Designed by Gemini</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;