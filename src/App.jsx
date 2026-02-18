import React, { useState, useLayoutEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';

// Components
import Navbar from './NewPagesComponent/Navbar.jsx';
import Gatekeeper from './NewPagesComponent/Gatekeeper.jsx';
import Home from './NewPagesComponent/Home.jsx';
import About from './NewPagesComponent/About.jsx';
import Event from './NewPagesComponent/Event.jsx';
import People from './NewPagesComponent/People.jsx';
import Sponsors from './NewPagesComponent/Sponsors.jsx';

// Images
import backgroundImage from './assets/black_clover.webp';

function App() {
  const [gatePassed, setGatePassed] = useState(() => {
    return sessionStorage.getItem('ahouba_gate_passed') === 'true';
  });

  const [imageLoaded, setImageLoaded] = useState(false);
  const mainContentRef = useRef(null); // Ref for performant animation targeting

  // --- OPTIMIZATION 1: useLayoutEffect + GSAP Context ---
  // Runs before the browser paints to prevent flashes/jitters
  useLayoutEffect(() => {
    if (!gatePassed) return;

    // Create a GSAP Context for proper React 18 cleanup
    let ctx = gsap.context(() => {
      // Preload Image Logic
      const img = new Image();
      img.src = backgroundImage;

      const handleReveal = () => {
        if (imageLoaded) return; // Prevent double-firing
        setImageLoaded(true);
        
        // GPU-Accelerated Reveal
        gsap.to(mainContentRef.current, { 
          opacity: 1, 
          duration: 1.5, 
          ease: "power2.out",
          delay: 0.2 // Small delay to let React finish rendering child components
        });
      };

      img.onload = handleReveal;
      
      // Safety: If image is cached, onload might not fire, so check .complete
      if (img.complete) handleReveal();

      // Fallback: Force reveal after 3s if internet is slow
      setTimeout(handleReveal, 3000); 
    });

    return () => ctx.revert(); // CLEANUP: Kills animations if component unmounts
  }, [gatePassed]);

  // --- OPTIMIZATION 2: Memoize Callback ---
  const handleSelect = useCallback((mode) => {
    if (mode === '3d') {
      window.location.href = 'https://3d.ahouba.com';
    } else {
      sessionStorage.setItem('ahouba_gate_passed', 'true');
      setGatePassed(true);
    }
  }, []);

  if (!gatePassed) return <Gatekeeper onSelect={handleSelect} />;

  return (
    <div className="relative w-full min-h-screen bg-black overflow-x-hidden">
      
      {/* FIXED BACKGROUND LAYER */}
      {/* Added pointer-events-none so scrolling doesn't get blocked by this layer */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        {/* Layer 1: Base Gradient */}
        <div className="absolute inset-0 bg-radial-gradient from-[#1a1a1a] to-black" />

        {/* Layer 2: High-Res Image with GPU Hints */}
        <div 
          className="absolute inset-0 transition-transform duration-[2000ms] ease-out"
          style={{
            backgroundImage: `url(${backgroundImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            // OPTIMIZATION 3: 'will-change' tells browser to put this on its own GPU layer
            willChange: 'transform, opacity', 
            opacity: imageLoaded ? 1 : 0,
            transform: imageLoaded ? 'scale(1)' : 'scale(1.1)',
            transitionProperty: 'opacity, transform'
          }}
        />
        
        {/* Shadow Overlay */}
        <div className={`absolute inset-0 bg-black/40 transition-opacity duration-1000 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`} />
      </div>

      {/* SCROLLABLE CONTENT LAYER */}
      {/* Targeted via Ref instead of class for better performance */}
      <div
        ref={mainContentRef} 
        className="relative z-10 opacity-0 w-full will-change-opacity"
      >
        <Navbar />
        
        <section id="people" className="w-full h-[70vh] md:h-screen flex items-center justify-center">
          <Home />
        </section>

        <section id="people" className="w-full h-[70vh] md:h-screen flex items-center justify-center">
          <About />
        </section>
        
        <section id="people" className="w-full h-[70vh] md:h-screen flex items-center justify-center">
          <Event />
        </section>

        <section id="people" className="w-screen h-[70vh] md:h-screen flex items-center justify-center">
          <People />
        </section>

        <section id="people" className="w-screen h-[70vh] md:h-screen flex items-center justify-center">
          <Sponsors />
        </section>
      </div>
    </div>
  );
}

export default App;