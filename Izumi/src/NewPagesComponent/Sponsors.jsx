import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

const Sponsor = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      
      // Animate the Title (Scale up from center)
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

    return () => ctx.revert(); // Cleanup
  }, []);

  return (
    <section 
      ref={sectionRef} 
      id="sponsors" 
      // Added 'flex justify-center items-center' to center everything
      className="relative w-full h-screen  overflow-hidden flex justify-center border-1 border-black"
    >
      {/* --- CENTER TEXT --- */}
      <div 
        ref={titleRef}
        // Removed absolute positioning, now it flows naturally in the center
        className="z-20 text-center mix-blend-difference bg-black h-[10vw] relative top-30"
      >
        <h2 className="font-bs 6xl md:text-9xl font-bold text-white uppercase tracking-tight">
          SPONSORS
        </h2>
      </div>

    </section>
  );
};

export default Sponsor;