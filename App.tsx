import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import BentoGrid from './components/BentoGrid';
import InfoSection from './components/InfoSection';
import ReefAI from './components/ReefAI';
import Footer from './components/Footer';
import GrowthVisualizer from './components/GrowthVisualizer';
import MeetTheCorals from './components/MeetTheCorals';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-ln-black selection:bg-ln-neon selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Marquee text=" RESTORE // PROTECT // ACCELERATE // " />
        <BentoGrid />
        <GrowthVisualizer />
        <InfoSection />
        <MeetTheCorals />
        <Marquee text=" REEF VELOCITY // OCEAN HEALTH // " reverse outline />
        <ReefAI />
      </main>
      <Footer />
    </div>
  );
};

export default App;