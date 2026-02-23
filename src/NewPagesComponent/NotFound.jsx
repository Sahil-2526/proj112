import React, { useLayoutEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import SEO from '../components/SEO.jsx';

const NotFound = () => {
  const navigate = useNavigate();
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      // Animate the big "404" with a glitch/shake effect
      gsap.fromTo(".error-code", 
        { scale: 0.5, opacity: 0, rotate: -10 },
        { scale: 1, opacity: 1, rotate: 0, duration: 1, ease: "elastic.out(1, 0.3)" }
      );
      
      // Infinite floating animation for the character or text
      gsap.to(".floating-panel", {
        y: 20,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="fixed inset-0 bg-black flex flex-col items-center justify-center z-[500] overflow-hidden">
      <SEO title="404 - Lost Chapter" description="The chapter you are looking for has been redacted or does not exist." />
      
      {/* Background Screentone Effect */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: `radial-gradient(#fff 1px, transparent 0)`, backgroundSize: '15px 15px' }} />

      <div className="relative z-10 text-center px-6">
        <h1 className="error-code text-[15rem] md:text-[20rem] font-black text-white/10 italic leading-none select-none">
          404
        </h1>
        
        <div className="floating-panel absolute inset-0 flex flex-col items-center justify-center">
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter italic bg-orange-700 px-6 py-2 skew-x-[-10deg] shadow-[10px_10px_0px_0px_#fff]">
            LOST CHAPTER
          </h2>
          
          <p className="mt-8 text-zinc-400 font-mono tracking-widest text-sm md:text-base max-w-md">
            THE PAGE YOU ARE LOOKING FOR HAS BEEN SEALED OR DELETED FROM THE ARCHIVES.
          </p>

          <button 
            onClick={() => navigate('/')}
            className="mt-12 px-10 py-4 bg-white text-black font-black italic uppercase tracking-tighter border-4 border-orange-700 hover:bg-orange-700 hover:text-white transition-all duration-300 active:scale-95 shadow-[8px_8px_0px_0px_rgba(194,65,12,1)]"
          >
            RETURN TO BASE ➔
          </button>
        </div>
      </div>

      {/* Decorative Kanji */}
      <div className="absolute bottom-10 right-10 opacity-20 hidden md:block">
        <span className="text-8xl font-black text-white writing-vertical-rl">迷子</span>
      </div>
    </div>
  );
};

export default NotFound;