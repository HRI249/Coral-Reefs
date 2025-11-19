import React from 'react';
import { CoralProfile } from '../types';
import { ArrowRight } from 'lucide-react';

const corals: CoralProfile[] = [
  {
    id: '01',
    name: 'Staghorn',
    scientificName: 'Acropora cervicornis',
    role: 'Reef Builder',
    importance: 'Provides complex habitat for fish.',
    stats: { growth: 98, resilience: 45, depth: '0-30m' },
    image: 'https://images.unsplash.com/photo-1533200845235-f69509634b17?q=80&w=2670&auto=format&fit=crop'
  },
  {
    id: '02',
    name: 'Elkhorn',
    scientificName: 'Acropora palmata',
    role: 'Wave Breaker',
    importance: 'Critical for shoreline protection.',
    stats: { growth: 85, resilience: 60, depth: '0-15m' },
    image: 'https://images.unsplash.com/photo-1546026423-cc4642628d2b?q=80&w=2574&auto=format&fit=crop'
  },
  {
    id: '03',
    name: 'Brain Coral',
    scientificName: 'Diploria labyrinthiformis',
    role: 'Foundation',
    importance: 'Long-term structural integrity.',
    stats: { growth: 25, resilience: 95, depth: '1-50m' },
    image: 'https://images.unsplash.com/photo-1519334782838-a61d9f40d122?q=80&w=2574&auto=format&fit=crop'
  }
];

const MeetTheCorals: React.FC = () => {
  return (
    <section className="bg-ln-black py-24 px-4 md:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center mb-16">
           <div className="h-20 w-2 bg-ln-neon mr-6"></div>
           <div>
               <h2 className="text-6xl md:text-8xl font-header font-bold uppercase text-white leading-none">
                  Meet The <br/><span className="text-transparent text-stroke hover:text-ln-neon hover:text-stroke-neon transition-all">Corals</span>
               </h2>
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {corals.map((coral) => (
               <div key={coral.id} className="group relative bg-ln-gray border border-gray-800 hover:border-ln-neon transition-all duration-500 overflow-hidden">
                   {/* Image Header */}
                   <div className="h-64 overflow-hidden relative clip-diagonal-reverse">
                       <div className="absolute inset-0 bg-ln-neon/20 opacity-0 group-hover:opacity-100 z-10 transition-opacity duration-300"></div>
                       <img src={coral.image} alt={coral.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter grayscale group-hover:grayscale-0" />
                       <div className="absolute top-4 right-4 bg-black text-ln-neon font-bold font-header text-xl px-3 py-1 -skew-x-12 z-20">
                           #{coral.id}
                       </div>
                   </div>

                   {/* Content */}
                   <div className="p-8 relative">
                       <div className="mb-4">
                           <h3 className="text-4xl font-header font-bold text-white uppercase mb-1">{coral.name}</h3>
                           <p className="text-ln-neon font-mono italic text-sm">{coral.scientificName}</p>
                       </div>

                       <div className="space-y-4 mb-8">
                           <p className="text-gray-400 text-sm font-body leading-relaxed">
                               {coral.importance}
                           </p>
                           
                           {/* Stats Bars */}
                           <div className="space-y-3 pt-4 border-t border-gray-800">
                               <div>
                                   <div className="flex justify-between text-xs font-mono text-gray-500 mb-1">
                                       <span>GROWTH SPEED</span>
                                       <span>{coral.stats.growth}/100</span>
                                   </div>
                                   <div className="w-full bg-black h-1">
                                       <div className="bg-white h-full transition-all duration-1000 group-hover:bg-ln-neon" style={{ width: `${coral.stats.growth}%` }}></div>
                                   </div>
                               </div>
                               <div>
                                   <div className="flex justify-between text-xs font-mono text-gray-500 mb-1">
                                       <span>RESILIENCE</span>
                                       <span>{coral.stats.resilience}/100</span>
                                   </div>
                                   <div className="w-full bg-black h-1">
                                       <div className="bg-white h-full transition-all duration-1000 group-hover:bg-ln-neon" style={{ width: `${coral.stats.resilience}%` }}></div>
                                   </div>
                               </div>
                           </div>
                       </div>

                       <button className="w-full py-3 border border-white text-white font-header font-bold uppercase hover:bg-ln-neon hover:text-black hover:border-ln-neon transition-all flex items-center justify-center gap-2 group/btn">
                           <span>Full Profile</span>
                           <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                       </button>
                   </div>
               </div>
           ))}
        </div>
      </div>
    </section>
  );
};

export default MeetTheCorals;