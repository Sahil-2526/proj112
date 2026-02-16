import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger to detect when we scroll to this section
gsap.registerPlugin(ScrollTrigger);

const People = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      
      // Animate the Title (Slide in from Right)
      gsap.fromTo(titleRef.current,
        { x: 100, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%", // Starts when top of section hits 60% of viewport
            toggleActions: "play none none reverse"
          }
        }
      );

    }, sectionRef);

    return () => ctx.revert(); // Cleanup
  }, []);

  return (
    <section 
      ref={sectionRef} 
      id="sponsor" 
      className="relative w-full h-screen overflow-hidden border-t border-white/10 left-0 border-1 border-black"
    >
      {/* --- TOP RIGHT TEXT --- */}
      <div 
        ref={titleRef}
        className="absolute top-10 left-0 md:top-25 md:left-5 z-20 text-right"
      >
        <h2 className="font-bs text-6xl md:text-9xl font-bold text-black uppercase tracking-tighter leading-none tracking-tight ">
          PEOPLE
        </h2>
      </div>
     

    </section>
  );
};

export default People;