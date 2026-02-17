import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const People = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(titleRef.current,
        { x: 100, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section 
      ref={sectionRef} 
      id="sponsor" 
      className="relative w-full h-screen overflow-hidden border-t border-white/10 left-0 border-1 border-black"
    >
      <div 
        ref={titleRef}
        // Mobile: top-32, left-5
        // Laptop (md): top-25, left-5
        className="absolute top-32 md:top-25 left-5 z-20 text-right"
      >
        {/* Mobile: text-6xl. Laptop: text-9xl */}
        <h2 className="font-bs text-6xl md:text-9xl font-bold text-black uppercase tracking-tighter leading-none tracking-tight">
          PEOPLE
        </h2>
      </div>
    </section>
  );
};

export default People;