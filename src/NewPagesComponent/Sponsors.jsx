import React, { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SPONSOR_DATA = [
  { 
    id: 1, 
    rank: 2, 
    role: "GUARDIAN LEFT", 
    name: "SHUEISHA", 
    kanji: "弐", 
    image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop",
    accent: "shadow-blue-500",
    textAccent: "text-blue-400"
  },
  { 
    id: 2, 
    rank: 1, 
    role: "THE EMPEROR", 
    name: "BANDAI NAMCO", 
    kanji: "壱", 
    image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=800&auto=format&fit=crop",
    accent: "shadow-yellow-500", 
    textAccent: "text-yellow-400"
  },
  { 
    id: 3, 
    rank: 3, 
    role: "GUARDIAN RIGHT", 
    name: "TOEI ANIMATION", 
    kanji: "参", 
    image: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?q=80&w=800&auto=format&fit=crop",
    accent: "shadow-red-500",
    textAccent: "text-red-400"
  },
];

const Sponsor = () => {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);
  const titleRef = useRef(null);
  const mandalaRef = useRef(null);
  const cardsRef = useRef([]);
  
  const [activeId, setActiveId] = useState(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      // 1. Continuous Mandala Spin
      gsap.to(mandalaRef.current, {
        rotation: 360,
        duration: 60,
        repeat: -1,
        ease: "linear"
      });

      // 2. Responsive Animation Logic
      let mm = gsap.matchMedia();

      // DESKTOP: 3D Mouse Parallax & Entrance
      mm.add("(min-width: 800px)", () => {
        const handleMouseMove = (e) => {
          // --- INCREASED MULTIPLIER FOR MORE MOVEMENT (40) ---
          const xPos = (e.clientX / window.innerWidth - 0.5) * 40;
          const yPos = (e.clientY / window.innerHeight - 0.5) * 40;
          
          gsap.to(containerRef.current, {
            rotateY: xPos,
            rotateX: -yPos,
            duration: 1,
            ease: "power2.out"
          });
        };
        window.addEventListener('mousemove', handleMouseMove);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            toggleActions: "play none none reverse"
          }
        });

        tl.fromTo(titleRef.current,
          { z: 500, opacity: 0, letterSpacing: "100px" },
          { z: 0, opacity: 1, letterSpacing: "0px", duration: 1.2, ease: "expo.out" }
        );

        const center = cardsRef.current[1];
        const sides = [cardsRef.current[0], cardsRef.current[2]];

        tl.fromTo(center,
          { y: 800, opacity: 0, scale: 0.5, filter: "brightness(0)" },
          { y: 0, opacity: 1, scale: 1, filter: "brightness(1)", duration: 1, ease: "circ.out" },
          "-=0.5"
        )
        .fromTo(sides,
          { y: 1000, opacity: 0, rotationY: (i) => i === 0 ? 90 : -90 }, 
          { y: 0, opacity: 1, rotationY: 0, duration: 1.2, stagger: 0.2, ease: "power4.out" },
          "-=0.8"
        );

        return () => window.removeEventListener('mousemove', handleMouseMove);
      });

      // MOBILE: Simple Fade Up
      mm.add("(max-width: 799px)", () => {
        gsap.fromTo(titleRef.current,
          { y: 50, opacity: 0 },
          { y: 0, opacity: 1, duration: 1, ease: "power2.out", 
            scrollTrigger: { trigger: sectionRef.current, start: "top 80%" }
          }
        );

        gsap.fromTo(".sponsor-card",
          { y: 100, opacity: 0 },
          { 
            y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: "power2.out",
            scrollTrigger: { trigger: containerRef.current, start: "top 75%" }
          }
        );
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCardClick = (id) => {
    setActiveId(prev => prev === id ? null : id);
  };

  return (
    <section 
      ref={sectionRef} 
      id="sponsors" 
      className="relative w-full min-h-screen md:h-[150vh] flex flex-col items-center justify-center overflow-hidden bg-[#050505]/30 perspective-2000 py-20 md:py-0"
    >
      {/* --- BACKGROUND --- */}
      
      {/* Mandala */}
      <div 
        ref={mandalaRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100vw] h-[100vw] md:w-[150vh] md:h-[150vh] opacity-30 pointer-events-none z-0"
      >
        <svg viewBox="0 0 500 500" className="w-full h-full text-white fill-current">
           <circle cx="250" cy="250" r="240" fill="none" stroke="currentColor" strokeWidth="1" />
           <circle cx="250" cy="250" r="180" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="10 20" />
           <path d="M250 10 L300 180 L480 250 L300 320 L250 490 L200 320 L20 250 L200 180 Z" fill="none" stroke="currentColor" strokeWidth="1" />
           <rect x="150" y="150" width="200" height="200" fill="none" stroke="currentColor" strokeWidth="1" transform="rotate(45 250 250)" />
        </svg>
      </div>

      {/* Sakura Rain */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div key={i} 
               className="absolute w-2 h-3 md:w-3 md:h-4 bg-pink-300/40 rounded-[100%_0%_100%_0%] animate-[spin_5s_linear_infinite]"
               style={{
                 top: '-10%',
                 left: `${Math.random() * 100}%`,
                 animation: `fall ${5 + Math.random() * 5}s linear infinite, spin ${3 + Math.random() * 4}s linear infinite`,
                 opacity: Math.random() * 0.7
               }}
          />
        ))}
        <style>{`
          @keyframes fall {
            0% { transform: translateY(-10vh) translateX(0); opacity: 0; }
            50% { opacity: 1; }
            100% { transform: translateY(120vh) translateX(50px); opacity: 0; }
          }
        `}</style>
      </div>

      {/* Fog Overlay */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none mix-blend-screen bg-[url('https://upload.wikimedia.org/wikipedia/commons/2/20/Halftone_Gaussian_Blur.svg')] bg-cover animate-pulse" />

      {/* --- TITLE --- */}
      <div ref={titleRef} className="relative z-20 mb-12 md:mb-10 text-center mix-blend-difference px-4">
        <div className="inline-block border-b-2 border-white pb-2 mb-2">
           <span className="text-[10px] md:text-xs font-mono tracking-[1em] text-white uppercase">Official Partners</span>
        </div>
        <h2 className="font-bs text-6xl md:text-[10rem] font-black text-black uppercase tracking-tighter leading-none drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
          SPONSORS
        </h2>
      </div>

      {/* --- CARDS CONTAINER --- */}
      <div 
        ref={containerRef}
        className="relative z-10 flex flex-col md:flex-row items-center md:items-end justify-center gap-8 md:gap-12 transform-style-3d will-change-transform pb-10"
      >
        
        {SPONSOR_DATA.map((sponsor, index) => {
          const isCenter = sponsor.rank === 1;
          
          const cardSize = isCenter 
            ? "w-[85vw] h-[450px] md:w-[450px] md:h-[600px] z-30 order-first md:order-none md:mb-10" 
            : "w-[85vw] h-[380px] md:w-[320px] md:h-[450px] z-20 opacity-90 hover:opacity-100 md:mb-0";

          const rotateStyle = isCenter 
            ? {} 
            : { transform: `rotateY(${index === 0 ? '15deg' : '-15deg'})` };

          return (
            <div
              key={sponsor.id}
              ref={el => cardsRef.current[index] = el}
              onClick={() => handleCardClick(sponsor.id)}
              className={`sponsor-card group relative perspective-1000 transition-all duration-700 ease-out ${cardSize}
                          ${activeId === sponsor.id ? 'active' : ''}`}
              style={window.innerWidth > 800 ? rotateStyle : {}}
            >
              {/* --- THE MONOLITH CARD --- */}
              <div className={`relative w-full h-full bg-black/30 border-[1px] border-white/20 transition-all duration-500
                               /* Hover & Active Effects */
                               group-hover:border-white group-[.active]:border-white
                               group-hover:scale-105 group-[.active]:scale-105
                               group-hover:shadow-[0_0_50px_rgba(255,255,255,0.1)] group-[.active]:shadow-[0_0_50px_rgba(255,255,255,0.1)]
                               ${isCenter ? 'group-hover:shadow-[0_0_80px_rgba(255,215,0,0.3)] group-[.active]:shadow-[0_0_80px_rgba(255,215,0,0.3)]' : ''}`}
                   style={{
                     clipPath: "polygon(10% 0, 90% 0, 100% 10%, 100% 90%, 90% 100%, 10% 100%, 0 90%, 0 10%)"
                   }}
              >
                
                {/* --- INNER CONTENT --- */}
                <div className="absolute inset-[2px] bg-[#0a0a0a] overflow-hidden"
                     style={{
                       clipPath: "polygon(10% 0, 90% 0, 100% 10%, 100% 90%, 90% 100%, 10% 100%, 0 90%, 0 10%)"
                     }}
                >
                  
                  {/* IMAGE LAYER */}
                  <div className="absolute inset-0 z-0">
                    <img 
                      src={sponsor.image} 
                      alt={sponsor.name} 
                      loading="lazy"
                      className="w-full h-full object-cover opacity-40 grayscale contrast-150 transition-all duration-700 
                                 group-hover:opacity-100 group-[.active]:opacity-100
                                 group-hover:grayscale-0 group-[.active]:grayscale-0
                                 group-hover:scale-110 group-[.active]:scale-110"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] opacity-20 pointer-events-none" />
                  </div>

                  {/* DECORATIVE ELEMENTS */}
                  <div className="absolute inset-0 z-10 p-5 flex flex-col justify-between">
                    
                    {/* Top: Rank Kanji */}
                    <div className="flex justify-between items-start">
                      <div className={`text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-transparent opacity-50 transition-opacity duration-500
                                       group-hover:opacity-100 group-[.active]:opacity-100`}>
                        {sponsor.kanji}
                      </div>
                      
                      <div className="w-10 h-10 border-2 border-white/30 rounded-full flex items-center justify-center animate-[spin_10s_linear_infinite] 
                                      group-hover:border-white group-[.active]:border-white
                                      group-hover:animate-[spin_2s_linear_infinite] group-[.active]:animate-[spin_2s_linear_infinite]">
                         <div className="w-6 h-6 border border-white/50 rounded-sm rotate-45" />
                      </div>
                    </div>

                    {/* Center: Locked Status */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none transition-opacity duration-300
                                    group-hover:opacity-0 group-[.active]:opacity-0">
                       <div className="border border-white/20 px-3 py-1 text-[9px] tracking-[0.4em] text-white/50 uppercase backdrop-blur-sm">
                         System Locked
                       </div>
                    </div>

                    {/* Bottom: Name & Role */}
                    <div className="relative">
                      <div className={`h-1 w-10 ${sponsor.textAccent.replace('text', 'bg')} mb-3 transition-all duration-500 
                                       group-hover:w-full group-[.active]:w-full`} />
                      <p className="text-[10px] font-mono text-gray-400 tracking-widest uppercase mb-1">
                        {sponsor.role}
                      </p>
                      <h3 className="text-2xl md:text-3xl font-black text-white uppercase leading-none italic mix-blend-difference">
                        {sponsor.name}
                      </h3>
                    </div>

                  </div>

                  {/* HOVER GLOW */}
                  <div className={`absolute inset-0 z-20 pointer-events-none opacity-0 transition-opacity duration-500 mix-blend-overlay bg-gradient-to-t from-${sponsor.accent.replace('shadow-', '')}/50 to-transparent
                                   group-hover:opacity-100 group-[.active]:opacity-100`} />
                  
                </div>
              </div>
              
              {/* REFLECTION SHADOW */}
              <div className="absolute -bottom-8 left-4 right-4 h-3 bg-black/50 blur-lg rounded-[100%] transition-all duration-500 hidden md:block
                              group-hover:bg-white/20" />

            </div>
          );
        })}

      </div>
    </section>
  );
};

export default Sponsor;