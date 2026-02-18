import React, { useRef, useLayoutEffect, useState, useMemo } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const YourNameSection = ({ globalTriggerRef }) => {
  const sectionRef = useRef(null);
  const bigDivRef = useRef(null);
  const stringPathRef = useRef(null);
  const auroraContainerRef = useRef(null);
  
  const [activeIndex, setActiveIndex] = useState(0);

  const data = useMemo(() => {
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    return alphabet.map((char, index) => ({
      id: char,
      title: `NODE ${char}`,
      desc: `THREAD OF FATE ${index < 9 ? '0' + (index + 1) : index + 1}`,
      bio: `Timeline diverging at Node ${char}. The comet trail leaves a soft glow across the winter horizon. The cold air carries the sound of the lake's heartbeat.`,
      img: [
        "https://images.unsplash.com/photo-1506318137071-a8bcbf6d919d?q=80&w=500&auto=format&fit=crop", 
        "https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=500&auto=format&fit=crop", 
        "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?q=80&w=500&auto=format&fit=crop"
      ][index % 3]
    }));
  }, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const stringPath = stringPathRef.current;
      const waveConfig = { p1: 0, p2: 0, p3: 0, amp: 60 };

      gsap.to(waveConfig, {
        p1: Math.PI * 4, p2: Math.PI * 2, p3: Math.PI * 3,
        amp: 150, repeat: -1, duration: 14, yoyo: true, ease: "sine.inOut",
        onUpdate: () => {
          const a = waveConfig.amp;
          const y1 = 450 + Math.sin(waveConfig.p1) * a;
          const y2 = 450 + Math.cos(waveConfig.p2) * (a * 1.3); 
          const y3 = 450 + Math.sin(waveConfig.p3) * (a * 0.8);
          const newPath = `M-200,450 C200,200 500,${y2} 720,${y3} C940,${y2} 1300,${y1} 1700,450`;
          stringPath.setAttribute("d", newPath);
        }
      });

      // Subtle glow animation for the monochromatic "aurora"
      const layers = gsap.utils.toArray(".aurora-layer");
      layers.forEach((layer, i) => {
        gsap.to(layer, {
          x: "random(-15, 15)%",
          y: "random(-10, 10)%",
          opacity: "random(0.1, 0.2)", // Kept very subtle for B&W theme
          duration: "random(6, 12)",
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: i * 0.5
        });
      });

      const flakes = gsap.utils.toArray(".snowflake");
      flakes.forEach((flake) => {
        gsap.set(flake, { 
          x: gsap.utils.random(0, window.innerWidth), 
          y: gsap.utils.random(-100, -10),
          opacity: gsap.utils.random(0.4, 0.9),
          scale: gsap.utils.random(0.3, 0.7)
        });
        gsap.to(flake, {
          y: window.innerHeight + 100,
          x: `+=${gsap.utils.random(-40, 40)}`, 
          rotation: gsap.utils.random(0, 360),
          duration: gsap.utils.random(10, 25),
          ease: "none",
          repeat: -1,
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleItemClick = (index) => {
    if (index === activeIndex) return;
    const tl = gsap.timeline();
    tl.to(bigDivRef.current, { opacity: 0, scale: 0.98, duration: 0.2, ease: "power2.in", onComplete: () => setActiveIndex(index) })
      .to(bigDivRef.current, { opacity: 1, scale: 1, duration: 0.4, ease: "power2.out" });
  };

  return (
    <div ref={sectionRef} className="relative w-full h-screen overflow-hidden flex flex-col items-center justify-center px-4 md:px-10 bg-black font-sans">
      
      {/* --- BLACK AND WHITE GRADIENT BACKGROUND --- */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#000000] via-[#1a1a1a] to-[#000000] -z-20"></div>
      
      {/* MANGA TEXTURE OVERLAY */}
      <div className="absolute inset-0 opacity-[0.15] pointer-events-none z-0" 
           style={{ backgroundImage: `radial-gradient(white 1px, transparent 0)`, backgroundSize: '16px 16px' }} 
      />
      
      {/* MONOCHROMATIC CELESTIAL GLOWS */}
      <div ref={auroraContainerRef} className="absolute inset-0 z-0 pointer-events-none overflow-hidden mix-blend-overlay opacity-30">
        <div className="aurora-layer absolute top-0 left-[10%] w-[80%] h-[300px] bg-white rounded-full blur-[120px] origin-center"></div>
        <div className="aurora-layer absolute bottom-0 right-[10%] w-[60%] h-[400px] bg-zinc-600 rounded-full blur-[150px] origin-center"></div>
      </div>

      {/* THE RED THREAD (FOCAL POINT) */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-50 mix-blend-screen">
        <svg className="string-svg w-full h-full" viewBox="0 0 1440 900" fill="none" preserveAspectRatio="none">
            <path ref={stringPathRef} d="M-200,450 C200,200 400,800 720,450 C1040,100 1240,700 1700,450" stroke="#C2410C" strokeWidth="3" strokeLinecap="round" filter="url(#string-glow)"/>
            <defs><filter id="string-glow"><feGaussianBlur stdDeviation="3" result="blur" /><feComposite in="SourceGraphic" in2="blur" operator="over" /></filter></defs>
        </svg>
      </div>

      {/* --- HEADING --- */}
      <div className="relative z-30 flex flex-col items-center mb-10"> 
        <h1 className="text-white text-5xl md:text-7xl font-black tracking-tighter uppercase italic drop-shadow-[4px_4px_0px_rgba(194,65,12,0.6)]">
          EVENTS
        </h1>
        <div className="w-40 h-1.5 bg-orange-700 mt-2 skew-x-[-20deg]"></div>
      </div>

      {/* --- SYMMETRICAL STAGE --- */}
      <div className="relative z-10 flex flex-col md:flex-row w-full max-w-7xl h-[65vh] gap-8 md:gap-16 justify-center items-center">
        
        {/* LEFT LIST */}
        <div className="w-full md:w-[40%] h-full overflow-y-auto no-scrollbar mask-fade flex flex-col">
          <div className="flex flex-col gap-8 py-10 pr-6">
            {data.map((item, i) => (
                <div 
                  key={item.id} 
                  onClick={() => handleItemClick(i)} 
                  className="group cursor-pointer flex items-center gap-6 transition-all duration-500"
                >
                  <span className={`text-xs font-black italic transition-all duration-300 ${activeIndex === i ? "text-orange-600 scale-125" : "text-zinc-600"}`}>
                    {i < 9 ? `0${i + 1}` : i + 1}
                  </span>
                  <div className="list-item-text flex flex-col">
                    <h4 
                      className={`text-2xl md:text-5xl font-black italic tracking-tighter transition-all duration-500 leading-none uppercase ${activeIndex === i ? "text-white" : "text-zinc-800 group-hover:text-zinc-500"}`}
                      style={{ 
                        transform: activeIndex === i ? 'scale(1.05) skewX(-10deg)' : 'scale(1)',
                        transformOrigin: 'left center'       
                      }}
                    >
                      {item.title}
                    </h4>
                  </div>
                </div>
            ))}
          </div>
        </div>

        {/* RIGHT DISPLAY */}
        <div className="w-full md:w-[60%] h-full flex items-center justify-center">
          <div 
            ref={bigDivRef} 
            className="relative w-full h-full bg-[#111] border-l-8 border-orange-700 shadow-[20px_20px_0px_0px_rgba(0,0,0,1)] p-10 flex flex-col justify-center overflow-hidden"
          >
            {/* Fine Screen-tone Texture inside card */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `radial-gradient(white 1px, transparent 0)`, backgroundSize: '6px 6px' }} />

            <div className="absolute top-10 right-10 w-40 h-40 md:w-56 md:h-56 border-2 border-white/20 shadow-2xl overflow-hidden z-20 pointer-events-none -rotate-2">
                <img src={data[activeIndex].img} alt="" className="w-full h-full object-cover grayscale contrast-125 brightness-75 mix-blend-screen" />
            </div>

            <div className="relative z-10 w-full max-w-[70%] text-left">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-14 h-2 bg-orange-700 skew-x-[-20deg]"></div>
                <span className="text-orange-600 text-[11px] font-black tracking-[0.4em] uppercase italic">TIMELINE // {data[activeIndex].id}</span>
              </div>
              <h2 className="text-4xl md:text-[5vw] font-black text-white mb-5 tracking-tighter leading-[0.8] uppercase italic">
                {data[activeIndex].title}
              </h2>
              <p className="text-sm md:text-xl text-zinc-500 leading-tight font-medium pl-5 border-l-2 border-orange-700/50 py-2 italic uppercase">
                {data[activeIndex].bio}
              </p>
            </div>
            
            <div className="absolute bottom-10 right-10 opacity-10 text-3xl font-black text-white italic tracking-tighter select-none uppercase">End_Of_Chapter</div>
          </div>
        </div>
      </div>

      {/* SNOW LAYER */}
      <div className="absolute inset-0 z-50 pointer-events-none overflow-hidden">
        {[...Array(60)].map((_, i) => (
            <div key={`snow-${i}`} className="snowflake absolute bg-white rounded-full" style={{ width: '3px', height: '3px', boxShadow: '0 0 10px white' }} />
        ))}
      </div>

      <style jsx="true">{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .mask-fade {
            mask-image: linear-gradient(to bottom, transparent, black 15%, black 85%, transparent);
            -webkit-mask-image: linear-gradient(to bottom, transparent, black 15%, black 85%, transparent);
        }
      `}</style>
    </div>
  );
};

export default YourNameSection;