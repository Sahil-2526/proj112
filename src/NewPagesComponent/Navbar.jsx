import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Navbar = () => {
  const navRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(navRef.current, 
        { y: -100, opacity: 0 }, 
        { y: 0, opacity: 1, duration: 1, ease: 'power4.out', delay: 0.5 }
      );

      gsap.fromTo(".nav-item",
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power2.out', delay: 1 }
      );
    }, navRef);

    return () => ctx.revert();
  }, []);

  const navItems = ['HOME', 'ABOUT', 'EVENT', 'PEOPLE', 'SPONSORS'];

  return (
    <nav 
      ref={navRef}
      className="fixed top-5 md:top-10 left-0 right-0 z-50 w-full pointer-events-none will-change-transform transform-gpu"
    >
      {/* Mobile: py-2, gap-3, overflow-x-auto (scrollable if needed) */}
      {/* Laptop (md): py-2, gap-20 (Original structure preserved) */}
      <div className="bg-black/90 backdrop-blur-md border-b border-white/10 py-2 flex justify-start md:justify-center items-center gap-4 md:gap-20 pointer-events-auto overflow-x-auto px-4 md:px-0 no-scrollbar ">
        {navItems.map((item) => (
          <button
            key={item}
            // Mobile: text-sm, tracking-normal
            // Laptop (md): text-2xl, tracking-[0.2em]
            className="nav-item font-bhayakafont text-white font-bold hover:text-yellow-500 transition-colors duration-300 text-sm md:text-2xl tracking-tight flex items-center gap-1 md:gap-2 group uppercase flex-shrink-0"
          >
            <span className="w-0 h-[2px] md:h-[3px] bg-yellow-500 transition-all duration-300 group-hover:w-4 md:group-hover:w-6 rounded-full"></span>
            {item}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;