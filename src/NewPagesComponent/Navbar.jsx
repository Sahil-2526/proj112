import React, { useLayoutEffect, useRef, useState, useEffect } from 'react';
import { gsap } from 'gsap';

const Navbar = () => {
  const navRef = useRef(null);
  const fullBarRef = useRef(null);
  const brandingRef = useRef(null);
  const [activeSection, setActiveSection] = useState('home');

  // --- SCROLLSPY LOGIC ---
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'event', 'people', 'sponsors'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline();

      // 1. Full Width Bar Slash
      tl.fromTo(fullBarRef.current,
        { scaleX: 0, transformOrigin: "left" },
        { scaleX: 1, duration: 1, ease: "expo.inOut" }
      )

      // 3. Branding Text Reveal
      .fromTo(brandingRef.current,
        { x: -20, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.4, ease: "power2.out" },
        "-=0.2"
      )
      // 4. Links Slide in (Staggered from left)
      .fromTo(".nav-item",
        { x: -30, opacity: 0, skewX: 10 },
        { x: 0, opacity: 1, skewX: 0, stagger: 0.08, duration: 0.5, ease: "power4.out" },
        "-=0.3"
      );
    });

    return () => ctx.revert();
  }, []);

  const navItems = [
    { label: 'HOME', id: 'home' },
    { label: 'ABOUT', id: 'about' },
    { label: 'EVENT', id: 'event' },
    { label: 'PEOPLE', id: 'people' }
  ];

  return (
    <nav ref={navRef} className="fixed top-0 left-0 w-full z-[100] pointer-events-none">
      
      {/* THE FULL WIDTH BAR */}
      <div 
        ref={fullBarRef}
        className="absolute top-6 left-0 w-full h-20 bg-black border-y-4 border-black flex items-center justify-start px-10 pointer-events-auto shadow-[0px_10px_30px_rgba(0,0,0,0.5)]"
      >
        <div className="absolute inset-0 opacity-10 pointer-events-none"
             style={{ backgroundImage: `radial-gradient(white 1px, transparent 0)`, backgroundSize: '8px 8px' }} 
        />

        {/* LEFT: Branding Area */}
        <div className="flex items-center gap-6 group cursor-pointer overflow-hidden h-full mr-8">
          <div 
           
            className="relative w-14 h-14 bg-orange-700 border-4 border-black flex items-center justify-center shadow-[4px_4px_0px_0px_white] z-20 group-hover:bg-white group-hover:shadow-[4px_4px_0px_0px_#b91c1c] transition-all duration-300"
          >
            <span className="text-white group-hover:text-black font-serif font-black text-3xl select-none">秘</span>
          </div>
          
          <div ref={brandingRef} className="hidden lg:block italic z-10 whitespace-nowrap">
            <h1 className="text-4xl font-black text-white tracking-tighter leading-none uppercase">Ahouba</h1>
            <p className="text-[10px] font-mono tracking-[0.5em] text-orange-700 font-bold">CHAPTER: REVELATION</p>
          </div>
        </div>

        {/* CENTER-LEFT: Nav Group (Shifted to make room on the right) */}
        <div className="flex items-center gap-2 md:gap-4 h-full">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="nav-item group relative h-full flex items-center px-6 overflow-hidden"
            >
              <div className={`absolute inset-0 bg-orange-700 transition-transform duration-300 ease-out 
                ${activeSection === item.id ? 'translate-y-0' : 'translate-y-full group-hover:translate-y-0'}`} 
              />
              
              <span className={`relative z-10 text-xl font-black italic tracking-tighter transition-colors duration-300
                ${activeSection === item.id ? 'text-black' : 'text-white group-hover:text-black'}`}>
                {item.label}
              </span>
              
              <div className={`absolute bottom-2 left-0 w-full h-1 bg-white transition-transform duration-300 origin-left
                ${activeSection === item.id ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} 
              />
            </a>
          ))}

          {/* SPONSORS */}
          <a 
            href="#sponsors"
            className={`nav-item ml-4 px-8 py-2 border-2 border-black transition-all duration-300 transform active:scale-95 whitespace-nowrap
            ${activeSection === 'sponsors' 
              ? 'bg-orange-700 text-white translate-y-1 shadow-none' 
              : 'bg-white text-black hover:bg-orange-700 hover:text-white shadow-[4px_4px_0px_0px_#b91c1c]'}`}
          >
            <span className="font-black italic tracking-tighter text-xl uppercase">
              SPONSORS
            </span>
          </a>
        </div>

        {/* Speed Lines Overlay */}
        <div className="absolute inset-0 opacity-5 pointer-events-none"
             style={{ backgroundImage: `repeating-linear-gradient(90deg, transparent, transparent 40px, white 40px, white 41px)` }} />
      </div>

      {/* TOP DECORATIVE BORDER */}
      <div className="absolute top-0 left-0 w-full h-2 bg-black" />
    </nav>
  );
};

export default Navbar;