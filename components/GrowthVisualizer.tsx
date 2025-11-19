import React, { useState, useEffect } from 'react';
import { Play, Pause, FastForward, RotateCcw } from 'lucide-react';

const GrowthVisualizer: React.FC = () => {
  const [stage, setStage] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const maxStage = 100;

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isPlaying) {
      interval = setInterval(() => {
        setStage(prev => {
          if (prev >= maxStage) {
            setIsPlaying(false);
            return maxStage;
          }
          return prev + 1;
        });
      }, 50);
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const getStageLabel = (val: number) => {
    if (val < 15) return 'STAGE 1: FRAGMENTATION';
    if (val < 50) return 'STAGE 2: ENCRUSTING';
    if (val < 85) return 'STAGE 3: BRANCHING';
    return 'STAGE 4: OUTPLANT READY';
  };

  const getStageData = (val: number) => {
    const weeks = Math.floor(val * 0.52); // Approx 52 weeks in a year
    const size = (2 + (val / 100) * 25).toFixed(1); // Starts at 2cm, ends at ~27cm
    return { weeks, size };
  };

  const { weeks, size } = getStageData(stage);

  return (
    <section id="growth-telemetry" className="bg-ln-gray py-24 px-4 md:px-8 border-t border-b border-ln-neon/20 relative overflow-hidden">
       <div className="absolute top-0 left-0 w-full h-1 bg-ln-neon shadow-[0_0_15px_rgba(218,246,1,0.7)]"></div>
       
       <div className="max-w-7xl mx-auto">
          <div className="mb-12 flex flex-col md:flex-row justify-between items-end">
              <div>
                  <h2 className="text-5xl md:text-7xl font-header font-bold uppercase text-white leading-none">
                      Growth <span className="text-ln-neon">Telemetry</span>
                  </h2>
                  <p className="text-gray-400 font-mono mt-2">SIMULATION YEAR: 2025 // ACCELERATED MODE</p>
              </div>
              <div className="font-wide text-xl text-ln-neon border border-ln-neon px-4 py-1 rounded-full animate-pulse mt-4 md:mt-0">
                  LIVE_SIMULATION
              </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Visualization Display */}
              <div className="lg:col-span-2 bg-black border border-gray-800 relative h-[500px] rounded-lg overflow-hidden group">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-gray-900 to-black opacity-50"></div>
                  
                  {/* Grid Lines */}
                  <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

                  {/* The Coral SVG */}
                  <div className="absolute inset-0 flex items-center justify-center">
                      <svg width="400" height="400" viewBox="0 0 200 200" className="drop-shadow-[0_0_10px_rgba(218,246,1,0.5)] transition-all duration-300">
                          {/* Base Rock */}
                          <path d="M80,180 Q100,170 120,180 L115,190 H85 Z" fill="#333" stroke="#555" strokeWidth="1" />
                          
                          {/* Dynamic Coral Growth */}
                          <g transform="translate(100, 180) scale(1, -1)">
                              {/* Main Stem - Always visible but grows */}
                              <path 
                                d={`M-2,0 L-2,${10 + stage * 0.8} Q0,${15 + stage * 0.8} 2,${10 + stage * 0.8} L2,0 Z`} 
                                fill="#DAF601" opacity="0.8"
                              />
                              
                              {/* Branch Left - Appears after stage 25 */}
                              <path 
                                d={`M-2,${20 + stage * 0.2} Q-15,${35 + stage * 0.4} -${10 + (stage > 25 ? (stage-25) * 0.5 : 0)},${30 + (stage > 25 ? (stage-25) * 0.8 : 0)}`} 
                                stroke="#DAF601" strokeWidth={stage > 25 ? (stage - 25) * 0.1 : 0} fill="none" strokeLinecap="round"
                                className="transition-all duration-300"
                              />

                              {/* Branch Right - Appears after stage 40 */}
                              <path 
                                d={`M2,${30 + stage * 0.2} Q15,${45 + stage * 0.3} ${10 + (stage > 40 ? (stage-40) * 0.5 : 0)},${40 + (stage > 40 ? (stage-40) * 0.7 : 0)}`} 
                                stroke="#DAF601" strokeWidth={stage > 40 ? (stage - 40) * 0.1 : 0} fill="none" strokeLinecap="round"
                                className="transition-all duration-300"
                              />

                               {/* Branch Top - Appears after stage 60 */}
                               <path 
                                d={`M0,${stage * 0.8} Q-5,${stage * 0.9} 0,${stage * 1.1}`} 
                                stroke="#DAF601" strokeWidth={stage > 60 ? (stage - 60) * 0.1 : 0} fill="none" strokeLinecap="round"
                                className="transition-all duration-300"
                              />
                          </g>
                      </svg>
                  </div>

                  {/* Overlay HUD */}
                  <div className="absolute top-4 left-4">
                      <div className="text-xs font-mono text-ln-neon mb-1">GROWTH_CAM_01</div>
                      <div className="text-3xl font-header font-bold text-white">{getStageLabel(stage)}</div>
                  </div>
              </div>

              {/* Controls & Stats */}
              <div className="flex flex-col justify-between bg-ln-black p-6 border-l-4 border-ln-neon relative">
                  
                  {/* Metrics */}
                  <div className="space-y-8">
                      <div>
                          <label className="text-xs font-mono text-gray-500 uppercase">Time Elapsed</label>
                          <div className="text-5xl font-header font-bold text-white">{weeks} <span className="text-lg text-ln-neon">WEEKS</span></div>
                      </div>
                      <div>
                          <label className="text-xs font-mono text-gray-500 uppercase">Vertical Accretion</label>
                          <div className="text-5xl font-header font-bold text-white">{size} <span className="text-lg text-ln-neon">CM</span></div>
                          <div className="w-full bg-gray-800 h-2 mt-2 rounded-full overflow-hidden">
                              <div className="h-full bg-ln-neon transition-all duration-100 ease-out" style={{ width: `${stage}%` }}></div>
                          </div>
                      </div>
                  </div>

                  {/* Controls */}
                  <div className="mt-12">
                      <div className="flex items-center justify-between mb-4">
                           <span className="font-mono text-xs text-ln-neon">MANUAL OVERRIDE</span>
                           <span className="font-mono text-xs text-white">{stage}%</span>
                      </div>
                      <input 
                        type="range" 
                        min="0" 
                        max="100" 
                        value={stage} 
                        onChange={(e) => { setIsPlaying(false); setStage(Number(e.target.value)); }}
                        className="w-full h-4 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-ln-neon hover:accent-white transition-all"
                      />
                      
                      <div className="flex space-x-4 mt-8">
                          <button 
                            onClick={() => setIsPlaying(!isPlaying)}
                            className="flex-1 bg-white hover:bg-ln-neon text-black font-bold py-4 px-6 skew-x-12 transition-colors flex items-center justify-center group"
                          >
                             <span className="-skew-x-12 flex items-center gap-2">
                                {isPlaying ? <Pause size={20} /> : <Play size={20} />}
                                {isPlaying ? 'HALT' : 'INITIATE'}
                             </span>
                          </button>
                          <button 
                             onClick={() => { setIsPlaying(false); setStage(0); }}
                             className="w-16 bg-gray-800 hover:bg-gray-700 text-white flex items-center justify-center skew-x-12"
                          >
                             <RotateCcw size={20} className="-skew-x-12" />
                          </button>
                      </div>
                  </div>
              </div>
          </div>
       </div>
    </section>
  );
};

export default GrowthVisualizer;