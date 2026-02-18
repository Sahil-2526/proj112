import React, { useLayoutEffect, useRef, useState } from 'react';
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
  
  const [activeId, setActiveId] = useState(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      let mm = gsap.matchMedia();

      gsap.fromTo(titleRef.current,
        { y: -50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: "power4.out" }
      );

      // Desktop
      mm.add("(min-width: 800px)", () => {
        gsap.fromTo(cardsRef.current,
          { y: 100, opacity: 0, rotateY: 30, z: -100 },
          { 
            y: 0, opacity: 1, rotateY: 0, z: 0,
            duration: 0.8, stagger: 0.15, ease: "power3.out",
            scrollTrigger: { trigger: gridRef.current, start: "top bottom" }
          }
        );
      });

      // Mobile
      mm.add("(max-width: 799px)", () => {
        gsap.fromTo(cardsRef.current,
          { y: 50, opacity: 0 },
          { 
            y: 0, opacity: 1, 
            duration: 0.6, stagger: 0.1, ease: "power2.out",
            scrollTrigger: { trigger: gridRef.current, start: "top bottom" }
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
      id="people" 
      className="relative w-full min-h-screen flex flex-col justify-center items-center overflow-hidden bg-gray-50/30 perspective-2000 py-20 mt-50 lg:mt-0"
    >
      <div className="absolute inset-0 z-0 opacity-10 pointer-events-none" 
           style={{
             backgroundImage: 'repeating-conic-gradient(#000 0% 0.0025%, transparent 0.0025% 0.005%, transparent 0.5%)',
             backgroundPosition: 'center',
           }} 
      />

      <div ref={titleRef} className="relative z-20 mb-10 text-center">
        <h2 className="font-bs text-6xl md:text-8xl font-black text-black uppercase tracking-tighter leading-none mix-blend-multiply">
          PEOPLE
        </h2>
        <div className="h-2 w-20 bg-black mt-2 mx-auto" />
      </div>

      <div 
        ref={gridRef}
        // INCREASED GAP FOR MOBILE: gap-16 (was gap-8)
        className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 md:gap-15 w-[85%] max-w-7xl group/grid perspective-1000"
      >
        
        {PEOPLE_DATA.map((person, index) => (
          <div
            key={person.id}
            ref={el => cardsRef.current[index] = el}
            onClick={() => handleCardClick(person.id)}
            className={`group relative h-[320px] w-full cursor-pointer perspective-1000 transition-all duration-500 will-change-transform
                       ${activeId === person.id ? 'active' : ''} 
                       group-hover/grid:blur-[2px] group-hover/grid:scale-95 group-hover/grid:opacity-60
                       hover:!blur-none hover:!scale-110 hover:!opacity-100 hover:!z-50
                       [&.active]:!blur-none [&.active]:!scale-110 [&.active]:!opacity-100 [&.active]:!z-50`}
          >
            <div className="relative w-full h-full bg-white border-4 border-black transition-all duration-300
                            shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]
                            group-hover:shadow-[20px_20px_0px_0px_#fbbf24] group-[.active]:shadow-[20px_20px_0px_0px_#fbbf24]
                            group-hover:-translate-y-4 group-[.active]:-translate-y-4
                            group-hover:-rotate-2 group-[.active]:-rotate-2"
            >
              
              <div className="absolute inset-0 z-20 bg-[url('https://upload.wikimedia.org/wikipedia/commons/2/20/Halftone_Gaussian_Blur.svg')] bg-[length:6px_6px] opacity-20 pointer-events-none 
                              group-hover:opacity-0 group-[.active]:opacity-0 transition-opacity duration-300" />

              <div className="w-full h-[75%] relative overflow-hidden border-b-4 border-black bg-black">
                <img 
                  src={person.image} 
                  alt={person.name} 
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover grayscale contrast-125 brightness-110 
                             transition-all duration-500 ease-out
                             group-hover:grayscale-0 group-[.active]:grayscale-0
                             group-hover:scale-110 group-[.active]:scale-110"
                />
                
                <div className="absolute top-0 left-0 font-black text-4xl px-3 py-2 z-30 
                                text-white mix-blend-difference pointer-events-none
                                opacity-0 transition-opacity duration-300
                                group-hover:opacity-50 group-[.active]:opacity-50">
                  {person.kanji}
                </div>

                <svg className="absolute bottom-0 right-0 w-32 h-32 text-yellow-400 
                                opacity-0 transition-all duration-300 transform translate-y-4 translate-x-4 z-20
                                group-hover:opacity-50 group-[.active]:opacity-50
                                group-hover:translate-y-0 group-[.active]:translate-y-0
                                group-hover:translate-x-0 group-[.active]:translate-x-0" viewBox="0 0 100 100">
                  <path fill="currentColor" d="M100 100 L 0 100 L 50 50 Z" />
                </svg>
              </div>

              <div className="h-[25%] relative bg-white flex flex-col justify-center px-4 overflow-hidden">
                <div className="absolute inset-0 bg-black transform translate-y-full transition-transform duration-300 ease-in-out
                                group-hover:translate-y-0 group-[.active]:translate-y-0" />
                
                <div className="relative z-10 transition-colors duration-300 
                                group-hover:text-white group-[.active]:text-white">
                  <h3 className="font-black text-xl md:text-2xl uppercase leading-none tracking-tighter truncate">
                    {person.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="h-[2px] w-4 bg-black transition-colors
                                     group-hover:bg-yellow-400 group-[.active]:bg-yellow-400" />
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