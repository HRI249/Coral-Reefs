import React from 'react';

const InfoSection: React.FC = () => {
  return (
    <section id="restoration" className="bg-ln-black py-24 relative overflow-hidden">
        {/* Background geometric shapes */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-[#0A0A0A] -skew-x-12 transform translate-x-1/4"></div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                <div className="order-2 md:order-1 space-y-8">
                    <h2 className="text-6xl font-header font-bold uppercase leading-none">
                        The <span className="text-stroke hover:text-stroke-neon transition-all">Nursery</span> <br/> 
                        <span className="text-ln-neon">Protocol</span>
                    </h2>
                    <div className="space-y-6 text-gray-300 font-body text-lg">
                        <p>
                            Coral nurseries are essentially <strong className="text-white">bio-engineering labs</strong> situated in the open ocean. 
                            We harvest small fragments of resilient coral colonies—survivors of heatwaves and storms—and attach them to suspended structures.
                        </p>
                        <p>
                            These structures, often shaped like trees or tables, maximize water flow and minimize sediment accumulation. 
                            This "mid-water" environment allows corals to grow at <strong className="text-ln-neon">3-4x their normal rate</strong>, unhindered by predators or sand competition.
                        </p>
                    </div>
                    
                    <div className="flex flex-col space-y-4 border-l-2 border-white pl-6 mt-8">
                        <div className="flex items-center space-x-4 group cursor-pointer">
                            <span className="text-ln-neon font-header text-2xl font-bold">01</span>
                            <span className="text-white font-header text-xl uppercase group-hover:translate-x-2 transition-transform">Fragmentation</span>
                        </div>
                        <div className="flex items-center space-x-4 group cursor-pointer">
                            <span className="text-ln-neon font-header text-2xl font-bold">02</span>
                            <span className="text-white font-header text-xl uppercase group-hover:translate-x-2 transition-transform">Acclimation</span>
                        </div>
                        <div className="flex items-center space-x-4 group cursor-pointer">
                            <span className="text-ln-neon font-header text-2xl font-bold">03</span>
                            <span className="text-white font-header text-xl uppercase group-hover:translate-x-2 transition-transform">Outplanting</span>
                        </div>
                    </div>
                </div>

                <div className="order-1 md:order-2 relative">
                    <div className="relative z-10 border-4 border-white p-2">
                        <img src="https://images.unsplash.com/photo-1583212292454-1fe6229603b7?q=80&w=2574&auto=format&fit=crop" alt="Diver working" className="w-full h-auto grayscale hover:grayscale-0 transition-all duration-500" />
                    </div>
                    {/* Decor elements */}
                    <div className="absolute -bottom-6 -right-6 w-full h-full border-4 border-ln-neon z-0"></div>
                    <div className="absolute -top-12 -right-12 text-9xl font-header font-bold text-ln-gray opacity-20 select-none">CN-04</div>
                </div>
            </div>
        </div>
    </section>
  );
};

export default InfoSection;