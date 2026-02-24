import React from "react";

// 1. Import SVGs as React Components
import LaptopBg from "../assets/about_section.svg?react"; 
import TabletBg from "../assets/tablet_about_ahouba.svg?react"; 
import MobileBg from "../assets/phone_about_ahouba.svg?react";

const About = () => {
  return (
    <section
      id="about"
      className="relative w-full h-screen overflow-hidden flex items-center justify-center"
    >
      {/* --- TOP RIGHT HEADING --- */}
      {/* GAP FIX:
          Changed `md:top-40` to `md:top-32`.
          This moves the "ABOUT AHOUBA" title upwards by 2rem (32px), 
          increasing the gap between it and the main text box below.
      */}
      <div className="absolute top-8 right-5 md:top-32 md:right-35 z-20 flex flex-col items-end pointer-events-none select-none">
        <div className="flex items-center gap-2 md:gap-3">
          <span className="text-orange-700 font-black text-lg md:text-2xl tracking-[0.3em]">概要</span>
          <div className="h-[2px] w-6 md:w-12 bg-orange-700 shadow-[0_0_10px_#E46A9F]" />
        </div>
        
        <h1 className="font-black text-4xl sm:text-5xl md:text-5xl lg:text-6xl text-white mt-1 tracking-tighter drop-shadow-[4px_4px_0px_rgba(228,106,159,0.4)]">
          ABOUT <span className="text-orange-700">AHOUBA</span>
        </h1>
        
        <p className="text-[9px] sm:text-[10px] md:text-xs text-orange-700 mt-1 tracking-[0.4em] md:tracking-[0.5em] uppercase">
          Technical Revelation // Node 02
        </p>
      </div>

      {/* --- TEXT OVERLAY CONTAINER --- */}
      <div className="absolute z-10 w-[78%] max-w-[320px] md:max-w-[70%] lg:max-w-[50%] pointer-events-none
                      top-[50%] left-1/2 -translate-x-1/2 -translate-y-1/2
                      min-[572px]:top-[45%] 
                      min-[808px]:top-[50%]
                      lg:top-[50%]">
        
        <div className="pointer-events-auto bg-black p-5 py-6 md:p-6 border-l-2 border-orange-700 rounded-r-sm shadow-2xl min-h-fit flex items-center">
          <p className="text-[3.8vw] leading-snug min-[450px]:text-sm md:text-lg lg:text-xl text-[#F1ECF7]/90 text-justify">
            <span className="text-orange-700 font-bold drop-shadow-[0_0_8px_rgba(228,106,159,0.5)]">Ahouba</span> is the annual technical fest of 
            <span className="text-orange-700 font-bold"> IIIT Manipur</span>, organized by its students. 
            The fest features technical competitions such as coding contests, quizzes, and problem-solving challenges, along with workshops and talks. 
            Students from various colleges participate in both team and individual events. 
            Designed for different skill levels, Ahouba promotes practical, hands-on learning while encouraging engagement.
          </p>
        </div>
      </div>

      {/* ------------------------------------------------------
          1. MOBILE VIEW
          ------------------------------------------------------ */}
      <MobileBg
        className={`block min-[572px]:hidden w-full h-full object-cover object-center
          [&_#aboutahouba]:opacity-0 
          [&_#aboutahouba]:[transform-box:fill-box] 
          [&_#aboutahouba]:origin-center
        `}
      />

      {/* ------------------------------------------------------
          2. TABLET VIEW
          ------------------------------------------------------ */}
      <TabletBg
        className={`hidden min-[572px]:block min-[808px]:hidden w-full h-full object-contain object-center
          [&_#aboutahouba]:opacity-0 
          [&_#aboutahouba]:[transform-box:fill-box] 
          [&_#aboutahouba]:origin-center
          [&_#aboutahouba]:translate-y-[-145%]
          [&_#aboutahouba]:translate-x-[-43%]
          [&_#aboutahouba]:scale-[0.2]
        `}
      />

      {/* ------------------------------------------------------
          3. LAPTOP VIEW
          ------------------------------------------------------ */}
      <LaptopBg
        className="hidden min-[808px]:block w-full h-full object-contain object-center relative top-[-14vh] lg:top-0 
          [&_#aboutahouba]:opacity-0 
          [&_#aboutahouba]:scale-[0.7]
          [&_#aboutahouba]:translate-y-[5%]
          [&_#aboutahouba]:translate-x-[3%]"
      />
    </section>
  );
};

export default About;