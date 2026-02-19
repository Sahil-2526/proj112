import React, { useLayoutEffect, useRef, useState, useEffect, useMemo } from 'react';
import { gsap } from 'gsap';

const Navbar = () => {
  const navRef = useRef(null);
  const fullBarRef = useRef(null);
  const brandingRef = useRef(null);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = useMemo(() => [
    { label: 'HOME', id: 'home' },
    { label: 'ABOUT', id: 'about' },
    { label: 'EVENT', id: 'event' },
    { label: 'PEOPLE', id: 'people' }
  ], []);

  // --- OPTIMIZED SCROLLSPY LOGIC ---
  useEffect(() => {
    let ticking = false; 

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const sections = ['home', 'about', 'event', 'people', 'sponsors'];
          const scrollPosition = window.scrollY + window.innerHeight / 3; 

          for (const section of sections) {
            const element = document.getElementById(section);
            if (element) {
              const { offsetTop, offsetHeight } = element;
              if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
                setActiveSection((prev) => (prev !== section ? section : prev));
                break;
              }
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- HARDWARE ACCELERATED ANIMATIONS ---
  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { force3D: true } });

      tl.fromTo(fullBarRef.current,
        { scaleX: 0, transformOrigin: "left" },
        { scaleX: 1, duration: 1, ease: "expo.inOut" }
      )
      .fromTo(brandingRef.current,
        { x: -20, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.4, ease: "power2.out" },
        "-=0.2"
      )
      .fromTo(".nav-item",
        { x: -30, opacity: 0, skewX: 10 },
        { x: 0, opacity: 1, skewX: 0, stagger: 0.08, duration: 0.5, ease: "power4.out" },
        "-=0.3"
      );
    });

    return () => ctx.revert();
  }, []);

  return (
    <nav ref={navRef} className="fixed top-0 left-0 w-full z-[100] pointer-events-none select-none">
      
      {/* THE FULL WIDTH BAR 
          Changed mobile height: h-12
          Changed mobile top offset: top-4 
          Changed mobile padding: px-1 
      */}
      <div 
        ref={fullBarRef}
        className="absolute top-4 md:top-6 left-0 w-full h-12 md:h-20 bg-black border-y-4 border-black flex items-center justify-start px-1 md:px-10 pointer-events-auto shadow-[0px_10px_30px_rgba(0,0,0,0.5)] will-change-transform"
      >
        <div className="absolute inset-0 opacity-10 pointer-events-none"
             style={{ backgroundImage: `radial-gradient(white 1px, transparent 0)`, backgroundSize: '8px 8px' }} 
        />

        {/* LEFT: Branding Area */}
        <div className="hidden md:flex items-center gap-6 group cursor-pointer overflow-hidden h-full mr-8 shrink-0">
          <div className="relative w-14 h-14 bg-orange-700 border-4 border-black flex items-center justify-center shadow-[4px_4px_0px_0px_white] z-20 group-hover:bg-white group-hover:shadow-[4px_4px_0px_0px_#b91c1c] transition-all duration-300 transform-gpu">
            <span className="text-white group-hover:text-black font-serif font-black text-3xl select-none">秘</span>
          </div>
          
          <div ref={brandingRef} className="hidden lg:block italic z-10 whitespace-nowrap will-change-transform">
            <h1 className="text-4xl font-black text-white tracking-tighter leading-none uppercase">Ahouba</h1>
            <p className="text-[10px] font-mono tracking-[0.5em] text-orange-700 font-bold">CHAPTER: REVELATION</p>
          </div>
        </div>

        {/* CENTER-LEFT: Nav Group */}
        <div className="flex items-center gap-1 md:gap-4 h-full w-full overflow-x-auto no-scrollbar flex-nowrap pl-1 md:pl-0">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              // Adjusted mobile padding (px-2) 
              className="nav-item shrink-0 group relative h-full flex items-center px-2 md:px-6 overflow-hidden transform-gpu"
            >
              <div className={`absolute inset-0 bg-orange-700 transition-transform duration-300 ease-out will-change-transform
                ${activeSection === item.id ? 'translate-y-0' : 'translate-y-full group-hover:translate-y-0'}`} 
              />
              
              {/* Adjusted mobile text size (text-xs) */}
              <span className={`relative z-10 text-xs md:text-xl font-black italic tracking-tighter transition-colors duration-300
                ${activeSection === item.id ? 'text-black' : 'text-white group-hover:text-black'}`}>
                {item.label}
              </span>
              
              <div className={`absolute bottom-1 md:bottom-2 left-0 w-full h-1 bg-white transition-transform duration-300 origin-left will-change-transform
                ${activeSection === item.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} 
              />
            </a>
          ))}

          {/* SPONSORS */}
          <a 
            href="#sponsors"
            // Adjusted mobile padding (px-3 py-1) and left margin (ml-1)
            className={`nav-item shrink-0 ml-1 md:ml-4 px-3 md:px-8 py-1 md:py-2 border-2 border-black transition-all duration-300 transform-gpu active:scale-95 whitespace-nowrap
            ${activeSection === 'sponsors' 
              ? 'bg-orange-700 text-white translate-y-[2px] shadow-none' 
              : 'bg-white text-black hover:bg-orange-700 hover:text-white shadow-[2px_2px_0px_0px_#b91c1c] md:shadow-[4px_4px_0px_0px_#b91c1c]'}`}
          >
            {/* Adjusted mobile text size (text-xs) */}
            <span className="font-black italic tracking-tighter text-xs md:text-xl uppercase">
              SPONSORS
            </span>
          </a>
          
          <div className="w-10 shrink-0 md:hidden"></div>
        </div>

        <div className="absolute inset-0 opacity-5 pointer-events-none"
             style={{ backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 40px, white 40px, white 41px)` }} />
      </div>

      <div className="absolute top-0 left-0 w-full h-2 bg-black" />

      <style jsx="true">{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </nav>
  );
};

export default Navbar;