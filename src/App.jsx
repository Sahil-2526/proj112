import React, { useState, useLayoutEffect, useRef, useCallback, Suspense } from 'react';
import { gsap } from 'gsap';

// Core Components (Load immediately)
import Navbar from './NewPagesComponent/Navbar.jsx';
import Gatekeeper from './NewPagesComponent/Gatekeeper.jsx'; // Restored Gatekeeper
import Home from './NewPagesComponent/Home.jsx';

// Heavy Components (Lazy Load for Performance)
const About = React.lazy(() => import('./NewPagesComponent/About.jsx'));
const Event = React.lazy(() => import('./NewPagesComponent/Event.jsx'));
const People = React.lazy(() => import('./NewPagesComponent/People.jsx'));
const Sponsors = React.lazy(() => import('./NewPagesComponent/Sponsors.jsx'));

import backgroundImage from './assets/black_clover.webp';

function App() {
  // 1. Gatekeeper State Logic
  const [gatePassed, setGatePassed] = useState(() => {
    return sessionStorage.getItem('ahouba_gate_passed') === 'true';
  });

  const [imageLoaded, setImageLoaded] = useState(false);
  const mainContentRef = useRef(null);

  // 2. Handle Gate Selection
  const handleSelect = useCallback((mode) => {
    if (mode === '3d') {
      window.location.href = 'https://3d.ahouba.com';
    } else {
      sessionStorage.setItem('ahouba_gate_passed', 'true');
      setGatePassed(true);
    }
  }, []);

  useLayoutEffect(() => {
    // Don't run animations if we are at the Gatekeeper
    if (!gatePassed) return;

    let ctx = gsap.context(() => {
      const img = new Image();
      img.src = backgroundImage;
      
      const handleReveal = () => {
        if (imageLoaded) return;
        setImageLoaded(true);
        gsap.to(mainContentRef.current, { 
          opacity: 1, 
          duration: 1, 
          ease: "power2.out" 
        });
      };

      img.onload = handleReveal;
      if (img.complete) handleReveal();
    });
    return () => ctx.revert();
  }, [gatePassed]); // Dependency ensures this runs after gate is passed

  // 3. Render Gatekeeper if not passed
  if (!gatePassed) return <Gatekeeper onSelect={handleSelect} />;

  return (
    <div className="relative w-full min-h-screen bg-black overflow-x-hidden selection:bg-yellow-500 selection:text-black">
      
      {/* BACKGROUND: Static on mobile for performance */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000"
          style={{
            backgroundImage: `url(${backgroundImage})`,
            opacity: imageLoaded ? 0.6 : 0, 
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/90" />
      </div>

      {/* Main Content */}
      <div ref={mainContentRef} className="relative z-10 opacity-0 w-full">
        <Navbar />
        
        <section id="home" className="w-full h-screen flex items-center justify-center">
          <Home />
        </section>

        <Suspense fallback={<div className="py-20 text-center text-white/20">Loading...</div>}>
          <section id="about" className="w-full h-screen flex items-center justify-center">
            <About />
          </section>
          
          <section id="event" className="w-full min-h-screen flex items-center justify-center py-10">
            <Event />
          </section>

          {/* NO GAP: h-auto allows natural stacking */}
          <section id="people" className="w-full h-auto">
            <People />
          </section>

          <section id="sponsors" className="w-full h-auto">
            <Sponsors />
          </section>
        </Suspense>
      </div>
    </div>
  );
}

export default App;