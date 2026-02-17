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

      // 1. Text Animation: Enters from LEFT (x: -100)
      tl.fromTo(textRef.current, 
        { x: -100, opacity: 0 }, 
        { x: 0, opacity: 1, duration: 1, ease: "power3.out" }
      )
      // 2. Image Animation: Enters from RIGHT (x: 100)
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
      className="relative mt-100 lg:mt-0 w-full h-screen flex items-center justify-center overflow-hidden "
    >
      {/* White Div: Centered vertically, aligned right internally */}
      <div className="w-full h-[60vh] bg-white/80 shadow-2xl z-10 flex items-end justify-end">
        <div 
          ref={imageRef}
          className="relative h-full w-full md:w-1/2 z-20 pointer-events-none tracking-tight"
          style={{ 
            backgroundImage: `url(${gintoki})`,
            backgroundSize: 'contain',
            backgroundPosition: 'right bottom', 
            backgroundRepeat: 'no-repeat'
          }}
        />
      </div>

      <h2 
        ref={textRef}
        // ✅ CHANGED: Moved back to LEFT side (left-2 / md:left-5)
        className="absolute left-2 md:left-5 z-20 font-bs text-6xl md:text-9xl font-bold text-black uppercase leading-none select-none tracking-tight"
        style={{ 
          writingMode: 'vertical-rl', 
          textOrientation: 'mixed',   
          // ✅ ALIGNMENT FIX: 
          // 20% is exactly where the top of the 60vh centered div begins.
          top: '16%', 
          // Removed 'transform' so it doesn't shift off this line.
        }}
      >
        EVENTS
      </h2>
    </section>
  );
};

export default EventSection;