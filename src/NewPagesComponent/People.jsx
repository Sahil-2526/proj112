import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const PEOPLE_DATA = [
  { id: 1, kanji: "壱", name: "AKIRA TORIYAMA", role: "THE LEGEND", image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=800&auto=format&fit=crop" },
  { id: 2, kanji: "弐", name: "EIICHIRO ODA", role: "THE KING", image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?q=80&w=800&auto=format&fit=crop" },
  { id: 3, kanji: "参", name: "MASASHI KISHIMOTO", role: "THE NINJA", image: "https://images.unsplash.com/photo-1531384441138-2736e62e0919?q=80&w=800&auto=format&fit=crop" },
  { id: 4, kanji: "四", name: "TITE KUBO", role: "THE SOUL", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop" }
];

const People = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const gridRef = useRef(null);
  const cardsRef = useRef([]);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          toggleActions: "play none none reverse"
        }
      });

      tl.fromTo(titleRef.current,
        { y: -50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power4.out" }
      );

      // --- NEW ENTRANCE ANIMATION: "Cards Coming In" ---
      // No scaling. Just movement (y) and rotation (rotateY)
      tl.fromTo(cardsRef.current,
        { 
          y: 100,      // Start from below
          opacity: 0, 
          rotateY: 30, // Slight 3D turn
          z: -100      // Start "further back"
        },
        { 
          y: 0, 
          opacity: 1, 
          rotateY: 0,
          z: 0,
          duration: 0.8, 
          stagger: 0.15, // Dealing effect
          ease: "power3.out" // Smooth landing
        },
        "-=0.6"
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      id="people" 
      className="relative w-full min-h-screen flex flex-col justify-center items-center overflow-hidden mt-60 pt-40 pb-20 bg-gray-50/30 perspective-2000"
    >
      {/* Background: Manga Speed Lines */}
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" 
           style={{
             backgroundImage: 'repeating-conic-gradient(#000 0% 0.0025%, transparent 0.0025% 0.005%, transparent 0.5%)',
             backgroundPosition: 'center',
           }} 
      />

      {/* --- TITLE --- */}
      <div ref={titleRef} className="absolute top-20 left-5 md:left-20 z-20">
        <h2 className="font-bs text-6xl md:text-8xl font-black text-black uppercase tracking-tighter leading-none mix-blend-multiply">
          PEOPLE
        </h2>
        <div className="h-2 w-full bg-black mt-2 origin-left scale-x-50" />
      </div>

      {/* --- CARDS GRID --- */}
      <div 
        ref={gridRef}
        className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-15 w-[85%] max-w-7xl group/grid perspective-1000"
      >
        
        {PEOPLE_DATA.map((person, index) => (
          <div
            key={person.id}
            ref={el => cardsRef.current[index] = el}
            className="group/card relative h-[320px] w-full cursor-pointer perspective-1000 transition-all duration-500
                       group-hover/grid:blur-[2px] group-hover/grid:scale-95 group-hover/grid:opacity-60
                       hover:!blur-none hover:!scale-110 hover:!opacity-100 hover:!z-50"
          >
            {/* --- CARD CONTAINER --- */}
            <div className="relative w-full h-full bg-white border-4 border-black transition-all duration-300
                            shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]
                            group-hover/card:shadow-[20px_20px_0px_0px_#fbbf24] 
                            group-hover/card:-translate-y-4 group-hover/card:-rotate-2"
            >
              
              <div className="absolute inset-0 z-20 bg-[url('https://upload.wikimedia.org/wikipedia/commons/2/20/Halftone_Gaussian_Blur.svg')] bg-[length:6px_6px] opacity-20 pointer-events-none group-hover/card:opacity-0 transition-opacity duration-300" />

              {/* Image Area */}
              <div className="w-full h-[75%] relative overflow-hidden border-b-4 border-black bg-black">
                <img 
                  src={person.image} 
                  alt={person.name} 
                  className="w-full h-full object-cover grayscale contrast-125 brightness-110 
                             transition-all duration-500 ease-out
                             group-hover/card:grayscale-0 group-hover/card:scale-110"
                />
                
                {/* JAPANESE NUMBER BADGE - Inverted Color of IMAGE
                   - mix-blend-difference against the COLOR image
                   - text-white base makes the math work: White - Image Color = Inverted Color
                */}
                <div className="absolute top-0 left-0 font-black text-4xl px-3 py-2 z-30 
                                text-white mix-blend-difference pointer-events-none
                                opacity-0 group-hover/card:opacity-50 transition-opacity duration-300">
                  {person.kanji}
                </div>

                <svg className="absolute bottom-0 right-0 w-32 h-32 text-yellow-400 opacity-0 group-hover/card:opacity-50 transition-all duration-300 transform translate-y-4 translate-x-4 group-hover/card:translate-y-0 group-hover/card:translate-x-0 z-20" viewBox="0 0 100 100">
                  <path fill="currentColor" d="M100 100 L 0 100 L 50 50 Z" />
                </svg>
              </div>

              {/* Text Area */}
              <div className="h-[25%] relative bg-white flex flex-col justify-center px-4 overflow-hidden">
                <div className="absolute inset-0 bg-black transform translate-y-full group-hover/card:translate-y-0 transition-transform duration-300 ease-in-out" />
                
                <div className="relative z-10 transition-colors duration-300 group-hover/card:text-white">
                  <h3 className="font-black text-xl md:text-2xl uppercase leading-none tracking-tighter truncate">
                    {person.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="h-[2px] w-4 bg-black group-hover/card:bg-yellow-400 transition-colors" />
                    <p className="font-mono text-[10px] font-bold uppercase tracking-widest">
                      {person.role}
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default People;