import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Navbar = () => {
  const navRef = useRef(null);

  useLayoutEffect(() => {
    // gsap.context() is the React best-practice for cleanup & performance
    let ctx = gsap.context(() => {
      
      // 1. Navbar Container Animation
      gsap.fromTo(navRef.current, 
        { y: -100, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, ease: 'power4.out', delay: 0.5 }
      );

      // 2. Button Stagger Animation (Using class selector is faster here)
      gsap.fromTo(".nav-item",
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power2.out', delay: 1 }
      );

    }, navRef); // Scope all selectors to this ref

    return () => ctx.revert(); // Cleanup on unmount/re-render
  }, []);

  const navItems = ['HOME', 'ABOUT', 'EVENT', 'PEOPLE', 'SPONSORS'];

  return (
    <nav 
      ref={navRef}
      // Added 'will-change-transform' to force GPU usage and smooth out the frame rate
      className="fixed top-10 left-0 right-0 z-50 w-full pointer-events-none will-change-transform transform-gpu"
    >
      <div className="bg-black/90 backdrop-blur-md border-b border-white/10 py-2 flex justify-center items-center gap-10 md:gap-20 pointer-events-auto">
        {navItems.map((item) => (
          <button
            key={item}
            // Added 'nav-item' class for the GSAP selector
            className="nav-item font-bs text-white font-bold hover:text-yellow-500 transition-colors duration-300 text-xl md:text-2xl tracking-[0.2em] flex items-center gap-2 group uppercase tracking-tight"
          >
            {/* Optimized the hover effect to prevent layout thrashing */}
            <span className="w-0 h-[3px] bg-yellow-500 transition-all duration-300 group-hover:w-6 rounded-full"></span>
            {item}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;