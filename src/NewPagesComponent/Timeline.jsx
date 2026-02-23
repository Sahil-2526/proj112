import React, { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TIMELINE_DATA = {
  "DAY 01": { 
    date: "21 MARCH", 
    events: [
      { name: "LEGEND OF THE LOST CODE", code: "CODE-HUNT", time: "10:00 AM", fee: "₹150", venue: "OFFLINE", size: "large" },
      { name: "3D TITANS", code: "3D DESIGN", time: "10:00 AM", fee: "₹150", venue: "OFFLINE", size: "small" },
      { name: "ROBO RACE", code: "ECE-NODE", time: "01:00 PM", fee: "₹300", venue: "OFFLINE", size: "medium" },
      { name: "RENDER-X", code: "VIDEO EDIT", time: "01:30 PM", fee: "₹100", venue: "OFFLINE", size: "small" },
      { name: "UI NO JUTSU", code: "TECH ART", time: "02:00 PM", fee: "₹100", venue: "OFFLINE", size: "wide" },
    ]
  },
  "DAY 02": { 
    date: "22 MARCH", 
    events: [
      { name: "APPSPRINT", code: "APP DEV", time: "09:30 AM", fee: "₹150", venue: "OFFLINE", size: "large" },
      { name: "KAISEN KEYSTROKE", code: "TYPING", time: "09:30 AM", fee: "₹100", venue: "OFFLINE", size: "small" },
      { name: "DRONE ASSEMBLY", code: "ECE-FLIGHT", time: "12:00 PM", fee: "₹600", venue: "OFFLINE", size: "wide" },
      { name: "OTO NO JUTSU", code: "AUDIO EDIT", time: "02:00 PM", fee: "₹100", venue: "OFFLINE", size: "small" },
      { name: "VALORANT", code: "E-BLITZ", time: "09:00 PM", fee: "₹400", venue: "ONLINE", size: "medium" },
    ]
  },
  "DAY 03": { 
    date: "23 MARCH", 
    events: [
      { name: "CHESS (ON-SITE)", code: "E-BLITZ", time: "09:00 AM", fee: "₹100", venue: "OFFLINE", size: "medium" },
      { name: "SUMO FIGHT", code: "ROBOTICS", time: "10:00 AM", fee: "₹300", venue: "OFFLINE", size: "small" },
      { name: "CODE SENPAI", code: "CP", time: "11:00 AM", fee: "₹150", venue: "OFFLINE", size: "large" },
      { name: "ROBOWAR", code: "DESTRUCTION", time: "01:00 PM", fee: "₹300", venue: "OFFLINE", size: "wide" },
      { name: "PROTOCOL 2501", code: "CTF", time: "01:30 PM", fee: "₹200", venue: "OFFLINE", size: "small" },
    ]
  }
};

const Timeline = () => {
  const [activeDay, setActiveDay] = useState("DAY 01");
  const gridRef = useRef(null);

  const switchDay = (day) => {
    if (day === activeDay) return;
    gsap.to(gridRef.current, {
      opacity: 0,
      scale: 0.95,
      duration: 0.2,
      onComplete: () => {
        setActiveDay(day);
        gsap.fromTo(gridRef.current, 
          { opacity: 0, scale: 1.05 }, 
          { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.7)" }
        );
      }
    });
  };

  // Helper for Bento sizing logic
  const getBentoClass = (size) => {
    switch(size) {
      case 'large': return 'md:col-span-3 md:row-span-2'; // Big square
      case 'wide': return 'md:col-span-4 md:row-span-1'; // Horizontal rectangle
      case 'medium': return 'md:col-span-2 md:row-span-1'; // Standard rectangle
      case 'small': return 'md:col-span-1 md:row-span-1'; // Square
      default: return 'md:col-span-2 md:row-span-1';
    }
  };

  return (
    <section id="timeline" className="relative w-full py-20 bg-black/40 backdrop-blur-md overflow-hidden border-y-2 border-orange-700/20">
      {/* Background Screentone */}
      <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#fff_1.5px,transparent_0)] bg-[length:24px_24px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
          <div>
            <h2 className="text-6xl md:text-8xl font-black text-white italic tracking-tighter uppercase leading-none">
              MISSION <span className="text-orange-700">LOGS</span>
            </h2>
            <div className="flex items-center gap-4 mt-4">
              <span className="h-0.5 w-12 bg-orange-700" />
              <p className="text-zinc-400 font-mono text-[10px] tracking-[0.5em] uppercase">Archive: {activeDay} // {TIMELINE_DATA[activeDay].date}</p>
            </div>
          </div>

          {/* Chapter Selectors (Bento Style Buttons) */}
          <div className="flex gap-2 p-1 bg-white/5 border border-white/10 rounded-sm">
            {Object.keys(TIMELINE_DATA).map((day) => (
              <button
                key={day}
                onClick={() => switchDay(day)}
                className={`px-6 py-2 font-black text-xs italic transition-all duration-300 border-2 
                  ${activeDay === day 
                    ? 'bg-orange-700 text-white border-white shadow-[4px_4px_0px_0px_#fff]' 
                    : 'text-zinc-500 border-transparent hover:text-white'}`}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        {/* BENTO GRID */}
        <div 
          ref={gridRef} 
          className="grid grid-cols-1 md:grid-cols-6 auto-rows-[160px] gap-4"
        >
          {TIMELINE_DATA[activeDay].events.map((event, index) => (
            <div 
              key={index}
              className={`group relative bg-white border-[3px] border-black flex flex-col justify-between p-6 transition-all duration-300
                shadow-[4px_4px_0px_0px_#000] hover:shadow-[10px_10px_0px_0px_#b91c1c] hover:-translate-y-1 overflow-hidden
                ${getBentoClass(event.size)}`}
            >
              <div className="flex justify-between items-start z-10">
                <div className="bg-orange-700 text-white px-2 py-0.5 text-[10px] font-black italic shadow-[2px_2px_0px_0px_#000]">
                  {event.time}
                </div>
                <div className="text-[9px] font-mono font-bold text-black opacity-30 group-hover:opacity-100 transition-opacity">
                  ID: AHB-{index + 101}
                </div>
              </div>

              <div className="z-10">
                <h3 className={`${event.size === 'large' ? 'text-4xl' : 'text-xl'} font-black text-black uppercase leading-none group-hover:text-orange-700 transition-colors`}>
                  {event.name}
                </h3>
                <p className="text-orange-700 font-bold text-[10px] tracking-widest mt-2">{event.code}</p>
              </div>

              <div className="mt-4 flex justify-between items-end border-t-2 border-black/5 pt-4 z-10">
                <span className="text-[10px] font-black text-zinc-400 uppercase tracking-tighter">Loc: {event.venue}</span>
                <span className="text-xs font-black text-black bg-yellow-400 px-2 py-0.5">{event.fee}</span>
              </div>
              
              {/* Kanji Background Decoration (Large Cards Only) */}
              {event.size === 'large' && (
                <div className="absolute -bottom-4 -right-2 opacity-[0.05] pointer-events-none group-hover:opacity-10 transition-opacity">
                   <span className="text-[10rem] font-black text-black italic">極</span>
                </div>
              )}

              {/* Halftone Overlay */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-5 pointer-events-none bg-[url('https://upload.wikimedia.org/wikipedia/commons/2/20/Halftone_Gaussian_Blur.svg')] bg-repeat" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Timeline;