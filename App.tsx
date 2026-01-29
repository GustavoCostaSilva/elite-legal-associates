import React, { memo, useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import PracticeAreas from './components/PracticeAreas';
import About from './components/About';
import Testimonials from './components/Testimonials';
import ContactWhatsApp from './components/ConsultationForm';
import Footer from './components/Footer';
import NeuralBackground from './components/ui/flow-field-background';

// Memoizing sections to prevent unnecessary re-renders
const MemoizedHero = memo(Hero);
const MemoizedPracticeAreas = memo(PracticeAreas);
const MemoizedAbout = memo(About);
const MemoizedTestimonials = memo(Testimonials);
const MemoizedContact = memo(ContactWhatsApp);
const MemoizedFooter = memo(Footer);

function App() {
  // Only show NeuralBackground on desktop
  const [showBackground, setShowBackground] = useState(false);

  useEffect(() => {
    const isDesktop = window.innerWidth >= 768;
    setShowBackground(isDesktop);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-background-dark selection:bg-accent-gold/30 selection:text-white relative">
      {/* Only render background on desktop */}
      {showBackground && (
        <NeuralBackground
          color="#c5a059"
          particleCount={150}
          speed={0.3}
          trailOpacity={0.06}
        />
      )}

      <Navbar />

      <main className="flex-grow relative z-10 overflow-x-hidden">
        <MemoizedHero />
        <MemoizedPracticeAreas />
        <MemoizedAbout />
        <MemoizedTestimonials />
        <MemoizedContact />
      </main>

      <MemoizedFooter />
    </div>
  );
}

export default App;