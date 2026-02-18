import React, { useLayoutEffect, useRef } from 'react';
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

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      // 1. Dynamic Background Parallax (Mouse Move)
      const handleMouseMove = (e) => {
        const { clientX, clientY } = e;
        const xPos = (clientX / window.innerWidth - 0.5) * 20;
        const yPos = (clientY / window.innerHeight - 0.5) * 20;

        gsap.to(containerRef.current, {
          rotateY: xPos,
          rotateX: -yPos,
          duration: 1,
          ease: "power2.out",
          transformPerspective: 1000
        });
      };

      window.addEventListener('mousemove', handleMouseMove);

      // 2. Mandala Spin (Continuous)
      gsap.to(mandalaRef.current, {
        rotation: 360,
        duration: 60,
        repeat: -1,
        ease: "linear"
      });

      // 3. Entrance Animation
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          end: "bottom bottom",
          toggleActions: "play none none reverse"
        }
      });

      tl.fromTo(titleRef.current,
        { z: 500, opacity: 0, letterSpacing: "100px" },
        { z: 0, opacity: 1, letterSpacing: "0px", duration: 1.2, ease: "expo.out" }
      );

      const rank1 = cardsRef.current[1]; // Center
      const rank2 = cardsRef.current[0]; // Left
      const rank3 = cardsRef.current[2]; // Right

      tl.fromTo(rank1,
        { y: 800, opacity: 0, scale: 0.5, filter: "brightness(0)" },
        { y: 0, opacity: 1, scale: 1, filter: "brightness(1)", duration: 1, ease: "circ.out" },
        "-=0.5"
      )
      .fromTo([rank2, rank3],
        { y: 1000, opacity: 0, rotationY: (i) => i === 0 ? 90 : -90 }, 
        { y: 0, opacity: 1, rotationY: 0, duration: 1.2, stagger: 0.2, ease: "power4.out" },
        "-=0.8"
      );

      return () => window.removeEventListener('mousemove', handleMouseMove);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      id="sponsors" 
      className="relative w-full h-[150vh] flex flex-col items-center justify-center overflow-hidden bg-[#050505]/50 perspective-2000 mt-155"
    >
      {/* --- ATMOSPHERE & BACKGROUND --- */}
      

      {/* 2. Sakura (Cherry Blossom) Rain */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div key={i} 
               className="absolute w-3 h-4 bg-pink-300/40 rounded-[100%_0%_100%_0%] animate-[spin_5s_linear_infinite]"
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

      {/* 3. Fog/Mist Overlay */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none mix-blend-screen bg-[url('https://upload.wikimedia.org/wikipedia/commons/2/20/Halftone_Gaussian_Blur.svg')] bg-cover animate-pulse" />


      {/* --- TITLE --- */}
      <div ref={titleRef} className="relative z-20 mb-10 text-center mix-blend-difference">
        <h2 className="font-bs text-7xl md:text-[8rem] font-black text-black/80 uppercase tracking-tighter leading-none drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
          SPONSORS
        </h2>
      </div>

      {/* --- 3D CONTAINER FOR CARDS --- */}
      <div 
        ref={containerRef}
        // Reduced gap for tighter layout with smaller cards
        className="relative z-10 flex flex-col md:flex-row items-end justify-center gap-4 md:gap-8 transform-style-3d will-change-transform pb-20"
      >
        
        {SPONSOR_DATA.map((sponsor, index) => {
          const isCenter = sponsor.rank === 1;
          
          // --- REDUCED SIZES ---
          // Center: w-350px (was 450px), h-500px (was 600px)
          // Sides: w-280px (was 320px), h-400px (was 450px)
          const cardSize = isCenter 
            ? "w-[80vw] md:w-[350px] h-[500px] z-30 mb-8" 
            : "w-[70vw] md:w-[280px] h-[400px] z-20 opacity-80 hover:opacity-100 mb-0";

          const rotateStyle = isCenter 
            ? {} 
            : { transform: index === 0 ? 'rotateY(15deg)' : 'rotateY(-15deg)' };

          return (
            <div
              key={sponsor.id}
              ref={el => cardsRef.current[index] = el}
              className={`group relative perspective-1000 transition-all duration-700 ease-out ${cardSize}`}
              style={rotateStyle}
            >
              {/* --- THE MONOLITH CARD --- */}
              <div className={`relative w-full h-full bg-black/30 border-[1px] border-white/20 transition-all duration-500
                               group-hover:border-white group-hover:scale-105 group-hover:shadow-[0_0_50px_rgba(255,255,255,0.1)]
                               ${isCenter ? 'group-hover:shadow-[0_0_80px_rgba(255,215,0,0.3)]' : ''}`}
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
                      className="w-full h-full object-cover opacity-40 grayscale contrast-150 transition-all duration-700 
                                 group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.5)_50%)] bg-[length:100%_4px] opacity-20 pointer-events-none" />
                  </div>

                  {/* DECORATIVE ELEMENTS */}
                  <div className="absolute inset-0 z-10 p-5 flex flex-col justify-between">
                    
                    {/* Top: Rank Kanji */}
                    <div className="flex justify-between items-start">
                      <div className={`text-5xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500`}>
                        {sponsor.kanji}
                      </div>
                      
                      <div className="w-10 h-10 border-2 border-white/30 rounded-full flex items-center justify-center animate-[spin_10s_linear_infinite] group-hover:border-white group-hover:animate-[spin_2s_linear_infinite]">
                         <div className="w-6 h-6 border border-white/50 rounded-sm rotate-45" />
                      </div>
                    </div>

                    {/* Center: "Locked" Status */}
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none group-hover:opacity-0 transition-opacity duration-300">
                       <div className="border border-white/20 px-3 py-1 text-[9px] tracking-[0.4em] text-white/50 uppercase backdrop-blur-sm">
                         System Locked
                       </div>
                    </div>

                    {/* Bottom: Name & Role */}
                    <div className="relative">
                      <div className={`h-1 w-10 ${sponsor.textAccent.replace('text', 'bg')} mb-3 transition-all duration-500 group-hover:w-full`} />
                      <p className="text-[10px] font-mono text-gray-400 tracking-widest uppercase mb-1">
                        {sponsor.role}
                      </p>
                      <h3 className="text-2xl md:text-3xl font-black text-white uppercase leading-none italic mix-blend-difference">
                        {sponsor.name}
                      </h3>
                    </div>

                  </div>

                  {/* HOVER GLOW */}
                  <div className={`absolute inset-0 z-20 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay bg-gradient-to-t from-${sponsor.accent.replace('shadow-', '')}/50 to-transparent`} />
                  
                </div>
              </div>
              
              {/* REFLECTION SHADOW */}
              <div className="absolute -bottom-8 left-4 right-4 h-3 bg-black/50 blur-lg rounded-[100%] group-hover:bg-white/20 transition-all duration-500" />

            </div>
          );
        })}

      </div>
    </section>
  );
};

export default Sponsor;