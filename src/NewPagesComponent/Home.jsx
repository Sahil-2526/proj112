import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useNavigate } from 'react-router-dom';

// Import SVGs
import LaptopBg from '../assets/hero_section.svg?react';
import TabletBg from '../assets/tablet_hero_section.svg?react';
import PhoneBg from '../assets/phone_hero_section.svg?react';

// IMPORT IMAGES
import MangaTypography from '../assets/typo.png';
import LogoImg from '../assets/logo.png'; 

const Home = () => {
  const containerRef = useRef(null);
  const navigate = useNavigate();

  // --- Animation Setup ---
  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 });

      tl.fromTo(".mission-data", 
        { y: 30, opacity: 0, filter: "blur(5px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 0.6, stagger: 0.1, ease: "power4.out" }
      )
      .fromTo(".stamp-seal", 
        { scale: 2, opacity: 0, rotation: 45 },
        { scale: 1, opacity: 0.8, rotation: -12, duration: 0.4, ease: "elastic.out(1, 0.5)" },
        "-=0.2"
      )
      // Animate the logo sliding in slightly from the LEFT
      .fromTo(".bg-logo-corner",
        { x: -50, opacity: 0 },
        { x: 0, opacity: 0.4, duration: 1.5, ease: "power3.out" },
        0
      );

    }, containerRef);
    return () => ctx.revert();
  }, []);

  const characterLogic = `
    w-full h-full object-contain relative 
    [&_*]:transition-all [&_*]:duration-500 [&_*]:ease-out
    [&_#orange-character]:cursor-pointer
    [&_#orange-character]:[transform-box:fill-box] 
    [&_#orange-character]:origin-center
    [&_#orange-character:hover]:scale-[1.1] 
    [&_#orange-character:hover]:-rotate-6
  `;

  return (
    <section 
      ref={containerRef}
      id="home" 
      className="relative w-full h-[50vh] md:h-screen overflow-hidden flex items-center justify-center" 
    >
      
      {/* SHIFTED: LOGO PUSHED FURTHER DOWN ON TABLET (md:top-32) */}
      <div className="hidden min-[530px]:block bg-logo-corner absolute top-20 left-6 md:top-52 md:left-12 lg:top-36 lg:left-18 z-10 pointer-events-none mix-blend-screen opacity-40">
        <img 
          src={LogoImg} 
          alt="Ahouba Logo" 
          className="h-[45px] md:h-[75px] lg:h-[95px] left-[50px] object-contain drop-shadow-2xl"
        />
      </div>

      {/* MANGA MISSION DOSSIER */}
      <div className="absolute z-20 flex flex-col items-start justify-center text-left pointer-events-none select-none
                      w-[65%] top-[42%] left-[52%] -translate-x-1/2 -translate-y-1/2
                      md:w-[50%] md:top-[45%] md:left-[50%]
                      lg:w-[40%] lg:top-[48%]">
        
        {/* HEADER DATA */}
        <div className="mission-data flex items-center justify-between w-full border-b-2 border-black/10 pb-0 mb-2 pt-10">
           <div className="flex flex-col">
              <span className="text-[8px] md:text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-widest">
                Mission ID: <span className="text-orange-700">2026-AHB</span>
              </span>
              <span className="text-[10px] md:text-xs font-black text-black uppercase tracking-tighter">
                CLASSIFIED // LEVEL 5
              </span>
           </div>
           <div className="flex gap-[2px] h-4 md:h-6 opacity-60">
              {[...Array(8)].map((_, i) => (
                <div key={i} className={`w-[2px] md:w-[3px] bg-black ${i % 2 === 0 ? 'h-full' : 'h-2/3 self-end'}`} />
              ))}
           </div>
        </div>

        {/* TYPOGRAPHY IMAGE - Sitting alone again with proper margins */}
        <img 
          src={MangaTypography} 
          alt="Ahouba Typography" 
          className="mission-data w-full max-w-[180px] md:max-w-[280px] lg:max-w-[320px] object-contain mt-4 mb-1 md:mt-6 md:mb-2 mix-blend-multiply drop-shadow-xl"
        />
        
        {/* SUBTITLE */}
        <div className="mission-data flex items-center gap-3 relative z-10">
           <div className="bg-black text-white text-[8px] md:text-[10px] font-bold px-2 py-0.5 uppercase skew-x-[-10deg]">
             Target: IIITM
           </div>
           <span className="text-xs md:text-sm font-black text-zinc-400 writing-vertical-lr">
             覚醒
           </span>
           <p className="text-[8px] md:text-[10px] font-bold text-zinc-500 uppercase tracking-wide max-w-[200px] leading-tight">
             Initiate sequence for the ultimate technical convergence.
           </p>
        </div>

        {/* --- INITIALIZE BUTTON --- */}
        <div className="mission-data mt-3 md:mt-4 relative group pointer-events-auto cursor-pointer inline-block z-10">
          <div className="absolute inset-0 bg-black translate-x-1 translate-y-1 transition-transform group-hover:translate-x-1.5 group-hover:translate-y-1.5"></div>
          
          <button 
            onClick={() => navigate('/EventPage')}
            className="relative px-5 py-2 md:px-8 md:py-2.5 bg-orange-700 text-white font-black italic text-[10px] md:text-base uppercase tracking-widest border-2 border-black hover:bg-white hover:text-orange-700 transition-colors duration-300 flex items-center gap-2 overflow-hidden"
          >
             <div className="absolute inset-0 bg-white translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-300 mix-blend-difference"></div>
             
             <span className="relative z-10">Initialize</span>
             <svg className="relative z-10 w-3 h-3 md:w-4 md:h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
          </button>
        </div>

        <div className="stamp-seal absolute -right-4 top-10 md:-right-10 md:top-12 border-4 border-red-600/30 text-red-600/30 rounded-full w-20 h-20 md:w-28 md:h-28 flex items-center justify-center -rotate-12 pointer-events-none mix-blend-multiply z-10">
           <div className="border border-red-600/30 rounded-full w-[90%] h-[90%] flex items-center justify-center">
              <span className="font-black text-[10px] md:text-xs uppercase tracking-widest opacity-80 animate-pulse text-center">
                S-Rank <br/> Only
              </span>
           </div>
        </div>

      </div>

      {/* SVG BACKGROUNDS */}
      <PhoneBg 
        className={`block min-[324px]:hidden ${characterLogic}  
          [&_#orange-character]:scale-[1.1]
          [&_#white-div]:scale-y-[1.1] [&_#black-background]:scale-y-[1.1]
          [&_#white-div]:origin-bottom [&_#black-background]:origin-bottom
        `}
      />

      <TabletBg 
        className={`hidden min-[324px]:block min-[463px]:hidden ${characterLogic} top-0
          [&_#orange-character]:scale-[2]
          [&_#white-div]:scale-y-[1] [&_#black-background]:scale-y-[1.15]
          [&_#white-div]:origin-bottom [&_#black-background]:origin-bottom
        `}
      />

      <LaptopBg 
        className={`hidden min-[463px]:block ${characterLogic} scale-[1] top-0 lg:top-30
          [&_#orange-character]:scale-[1.9] 
          [&_#orange-character:hover]:scale-[2.1]
          [&_#white-div]:scale-y-[100%] [&_#black-background]:scale-y-[100%]
          [&_#white-div]:origin-center [&_#black-background]:origin-center
        `}
      />
    </section>
  );
};

export default Home;