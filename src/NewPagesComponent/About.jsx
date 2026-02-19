import React from "react";

// 1. Import SVGs as React Components
import LaptopBg from "../assets/about_section.svg?react"; 
import TabletBg from "../assets/tablet_about_ahouba.svg?react"; 
import MobileBg from "../assets/phone_about_ahouba.svg?react";

const About = () => {

  return (
    <section
      id="about"
      className="relative w-full h-screen overflow-hidden flex items-center justify-center lg:mt-0"
    >
      
      {/* ------------------------------------------------------
          1. MOBILE VIEW (Visible 0px -> 571px)
          ------------------------------------------------------ */}
      <MobileBg
        className={`block min-[572px]:hidden w-[95vw] h-[95vh] object-contain object-center
          
          /* --- TEXT POSITIONING FOR MOBILE --- */
          /* Ensures transform works from the center of the text */
          [&_#aboutahouba]:[transform-box:fill-box] 
          [&_#aboutahouba]:origin-center
          
          /* 👇 ADJUST THESE NUMBERS to match the Laptop position */
          /* Example: Move Up (-y) or Down (y), Left (-x) or Right (x) */
          [&_#aboutahouba]:translate-y-[-180%] 
          [&_#aboutahouba]:translate-x-[-49%] 
          [&_#aboutahouba]:scale-[0.1]
        `}
      />

      {/* ------------------------------------------------------
          2. TABLET VIEW (Visible 572px -> 807px)
          ------------------------------------------------------ */}
      <TabletBg
        className={`hidden min-[572px]:block min-[808px]:hidden w-full h-full object-contain object-center
          
          /* --- TEXT POSITIONING FOR TABLET --- */
          [&_#aboutahouba]:[transform-box:fill-box] 
          [&_#aboutahouba]:origin-center
          
          /* 👇 ADJUST THESE NUMBERS to match the Laptop position */
          [&_#aboutahouba]:translate-y-[-145%]
          [&_#aboutahouba]:translate-x-[-43%]
          [&_#aboutahouba]:scale-[0.2]
        `}
      />

      {/* ------------------------------------------------------
          3. LAPTOP VIEW (Visible 808px and UP)
          ------------------------------------------------------ */}
      <LaptopBg
        // Laptop is the reference (baseline), so we usually don't move the internal text here
        // unless you want to move it globally.
        className="hidden min-[808px]:block w-full h-full object-contain object-center relative top-[-28vh] lg:top-0 
        [&_#aboutahouba]:scale-[0.7]
        [&_#aboutahouba]:translate-y-[5%]
          [&_#aboutahouba]:translate-x-[3%]"
      />
    </section>
  );
};

export default About;