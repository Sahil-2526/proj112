import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gintoki from "../assets/gintoki.webp";

gsap.registerPlugin(ScrollTrigger);

const EventSection = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "20% 60%",
          end: "bottom 80%",
          toggleActions: "play none none reverse"
        }
      });

      tl.fromTo(textRef.current, 
        { x: -100, opacity: 0 }, 
        { x: 0, opacity: 1, duration: 1, ease: "power3.out" }
      )
      .fromTo(imageRef.current,
        { x: 100, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.2, ease: "power3.out" },
        "-=0.8" 
      );
    }, sectionRef);

    return () => ctx.revert(); 
  }, []);

  return (
    <section 
      ref={sectionRef} 
      id="event" 
      className="relative w-full h-screen flex items-center justify-center overflow-hidden border-1 border-black"
    >
      <div className="w-full h-[60vh] bg-white/80 shadow-2xl z-10 flex items-center justify-center">
      </div>

      <h2 
        ref={textRef}
        // Mobile: text-6xl, left-2
        // Laptop (md): text-9xl, left-5
        className="absolute left-2 md:left-5 z-20 font-bs text-6xl md:text-9xl font-bold text-black uppercase leading-none select-none tracking-tight"
        style={{ 
          writingMode: 'vertical-rl', 
          textOrientation: 'mixed',   
          top: '50%',
          transform: 'translateY(-58%)' 
        }}
      >
        EVENTS
      </h2>

      <div 
        ref={imageRef}
        // Mobile: w-full, h-[60vh]
        // Laptop (md): w-1/2, h-[80vh]
        className="absolute right-0 top-10 md:top-0 h-[60vh] md:h-[80vh] w-full md:w-1/2 z-20 pointer-events-none tracking-tight"
        style={{ 
          backgroundImage: `url(${gintoki})`,
          backgroundSize: 'contain',
          backgroundPosition: 'right bottom',
          backgroundRepeat: 'no-repeat'
        }}
      />
    </section>
  );
};

export default EventSection;