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
      // Added 'items-start' to control vertical placement better
      className="relative w-full h-screen overflow-hidden flex justify-center mt-100"
    >
      <div 
        ref={titleRef}
        // CHANGED:
        // 1. w-fit: Wraps the width strictly around the text.
        // 2. h-fit: Wraps the height strictly around the text.
        // 3. px-4: Adds small side padding so text doesn't touch the edge.
        className="z-20 text-center mix-blend-difference bg-black w-fit h-fit relative top-20 md:top-30 px-4"
      >
        {/* Removed extra padding inside h2 to keep box tight */}
        <h2 className="font-bs text-5xl md:text-9xl font-bold text-white uppercase tracking-tight leading-none">
          SPONSORS
        </h2>
      </div>
    </section>
  );
};

export default Sponsor;