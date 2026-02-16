import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import gintoki from "../assets/gintoki.webp";

// 1. Register the plugin
gsap.registerPlugin(ScrollTrigger);

const EventSection = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);
  const imageRef = useRef(null);

  useLayoutEffect(() => {
    // 2. Use gsap.context for proper React cleanup
    let ctx = gsap.context(() => {
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current, // The element that triggers the animation
          start: "20% 60%",            // Animation starts when top of section hits 60% of viewport
          end: "bottom 80%",
          toggleActions: "play none none reverse" // Play on enter, reverse on leave
        }
      });

      // 3. Add animations to the timeline
      tl.fromTo(textRef.current, 
        { x: -100, opacity: 0 }, 
        { x: 0, opacity: 1, duration: 1, ease: "power3.out" }
      )
      .fromTo(imageRef.current,
        { x: 100, opacity: 0 },
        { x: 0, opacity: 1, duration: 1.2, ease: "power3.out" },
        "-=0.8" // Start this animation 0.8s before the text finishes (overlap)
      );

    }, sectionRef); // Scope selector

    return () => ctx.revert(); // Cleanup on unmount
  }, []);

  return (
    <section 
      ref={sectionRef} // Attach ref to the section
      id="event" 
      className="relative w-full h-screen flex items-center justify-center overflow-hidden border-1 border-black"
    >
      {/* 1. The White Div (Background Layer) */}
      <div className="w-full h-[60vh] bg-white/80 shadow-2xl z-10 flex items-center justify-center">
        {/* Optional content */}
      </div>

      {/* 2. The Text (Foreground Layer) */}
      <h2 
        ref={textRef}
        className="absolute left-5 z-20 font-bs text-8xl md:text-9xl font-bold text-black uppercase leading-none select-none tracking-tight"
        style={{ 
          writingMode: 'vertical-rl', 
          textOrientation: 'mixed',   
          top: '50%',
          transform: 'translateY(-58%)' 
        }}
      >
        EVENTS
      </h2>

      {/* 3. The Image (Gintoki) */}
      <div 
        ref={imageRef}
        className="absolute right-0 top-0 h-[80vh] w-[80vw] md:w-1/2 z-20 pointer-events-none"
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