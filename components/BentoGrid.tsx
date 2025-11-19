import React from 'react';
import { Zap, Anchor, Activity, Droplet } from 'lucide-react';
import { ReefStat } from '../types';

const stats: ReefStat[] = [
  { id: 1, label: 'Growth Rate', value: '+450%', description: 'Faster than natural accretion via fragmentation.' },
  { id: 2, label: 'Survival Rate', value: '92.4%', description: 'Outplanting success in protected zones.' },
  { id: 3, label: 'Bio-Mass', value: '1200kg', description: 'Carbonate structure added annually.' },
  { id: 4, label: 'Biodiversity', value: 'Rank S', description: 'Habitat support for 500+ marine species.' },
];

const BentoGrid: React.FC = () => {
  return (
    <section id="stats" className="bg-ln-black py-24 px-4 md:px-8 relative">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <h2 className="text-5xl md:text-7xl font-header font-bold uppercase text-white leading-none">
            Reef <span className="text-ln-neon">Telemetry</span>
          </h2>
          <div className="mt-4 md:mt-0 flex items-center space-x-2">
             <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
             <span className="font-mono text-xs text-gray-400">LIVE DATA FEED</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, idx) => (
            <div key={stat.id} className="bg-ln-gray group hover:bg-white transition-colors duration-300 p-8 relative overflow-hidden -skew-x-6 border-l-4 border-ln-neon">
              <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-100 transition-opacity">
                 {idx === 0 && <Zap className="text-ln-neon group-hover:text-black" size={40} />}
                 {idx === 1 && <Anchor className="text-ln-neon group-hover:text-black" size={40} />}
                 {idx === 2 && <Activity className="text-ln-neon group-hover:text-black" size={40} />}
                 {idx === 3 && <Droplet className="text-ln-neon group-hover:text-black" size={40} />}
              </div>
              
              <span className="block text-xs font-mono text-gray-500 group-hover:text-black mb-2">DATAPOINT_0{stat.id}</span>
              <h3 className="text-4xl md:text-5xl font-header font-bold text-white group-hover:text-ln-black mb-2">{stat.value}</h3>
              <p className="text-xl font-header uppercase text-ln-neon group-hover:text-ln-black mb-4">{stat.label}</p>
              <p className="font-body text-sm text-gray-400 group-hover:text-gray-800 leading-tight">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

        {/* Big Image Section */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 h-[400px] relative -skew-x-6 overflow-hidden group">
                <img src="https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?q=80&w=2670&auto=format&fit=crop" alt="Planting" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 filter grayscale group-hover:grayscale-0" />
                <div className="absolute bottom-0 left-0 bg-ln-neon p-4 skew-x-6 m-6">
                    <span className="text-black font-header font-bold text-2xl uppercase">Structure Deployment</span>
                </div>
            </div>
            <div className="bg-white p-8 -skew-x-6 flex flex-col justify-center">
                <h3 className="text-4xl font-header font-bold text-black uppercase mb-4">Why It Matters</h3>
                <p className="text-ln-black font-body text-lg mb-6">
                    Coral nurseries act as the "pit stop" for damaged reefs. We cultivate fragments in optimal conditions before returning them to the race track (the ocean floor).
                </p>
                <button className="self-start px-6 py-3 bg-black text-white font-header font-bold uppercase hover:bg-ln-neon hover:text-black transition-colors">
                    Read Technical Report
                </button>
            </div>
        </div>
      </div>
    </section>
  );
};

export default BentoGrid;