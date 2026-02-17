import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Sponsor = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo(titleRef.current,
        { scale: 0.5, opacity: 0 }, 
        {
          scale: 1,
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
      id="sponsors" 
      className="relative w-full h-screen overflow-hidden flex justify-center items-center border-1 border-black"
    >
      <div 
        ref={titleRef}
        // Mobile: h-auto, top-0
        // Laptop (md): h-[10vw], top-30
        className="z-20 text-center mix-blend-difference bg-black h-auto md:h-[10vw] relative top-0 md:top-30"
      >
        {/* Mobile: text-5xl. Laptop: text-9xl */}
        <h2 className="font-bs text-5xl md:text-9xl font-bold text-white uppercase tracking-tight p-4 md:p-0">
          SPONSORS
        </h2>
      </div>
    </section>
  );
};

export default Sponsor;