import React from 'react';

// 1. Import all 3 SVGs
import LaptopBg from '../assets/hero_section.svg?react';
import TabletBg from '../assets/tablet_hero_section.svg?react';
import PhoneBg from '../assets/phone_hero_section.svg?react';

const Home = () => {
  // 2. Shared Logic
  const characterLogic = `
    w-full h-full object-contain relative 
    
    /* --- SHARED INTERACTIVITY --- */
    [&_*]:transition-all [&_*]:duration-500 [&_*]:ease-out
    [&_#orange-character]:cursor-pointer
    [&_#orange-character]:[transform-box:fill-box] 
    [&_#orange-character]:origin-center

    /* --- CHARACTER SCALING --- */
    [&_#orange-character:hover]:scale-[1.7] 
    [&_#orange-character:hover]:-rotate-12
    
    /* Hover effects for background elements */
    [&_#orange-character:hover_~_#white-div]:translate-y-2
  `;

  return (
    <section 
      id="home" 
      className="relative w-full h-[50vh] md:h-screen overflow-hidden flex items-center justify-center" 
    >
      {/* ------------------------------------------------------
          1. PHONE VIEW (Visible 0px -> 323px)
          ------------------------------------------------------ */}
      <PhoneBg 
        // LOGIC: Visible by default, Hidden at 324px
        className={`block min-[324px]:hidden ${characterLogic} top-0
          /* Phone Specific Scales */
          [&_#orange-character]:scale-[3] 
          [&_#white-div]:scale-y-[1.1] [&_#black-background]:scale-y-[1.1]
          [&_#white-div]:origin-bottom [&_#black-background]:origin-bottom
        `}
        aria-label="Phone Hero"
      />

      {/* ------------------------------------------------------
          2. TABLET VIEW (Visible 324px -> 463px)
          ------------------------------------------------------ */}
      <TabletBg 
        // LOGIC: Hidden default, Block at 324px, Hidden again at 463px
        className={`hidden min-[324px]:block min-[463px]:hidden ${characterLogic} top-0
          /* Tablet Specific Scales (Intermediate size) */
          [&_#orange-character]:scale-[2.5] 
          [&_#white-div]:scale-y-[1.15] [&_#black-background]:scale-y-[1.15]
          [&_#white-div]:origin-bottom [&_#black-background]:origin-bottom
        `}
        aria-label="Tablet Hero"
      />

      {/* ------------------------------------------------------
          3. LAPTOP VIEW (Visible 463px and UP)
          ------------------------------------------------------ */}
      <LaptopBg 
        // LOGIC: Hidden default, Block at 463px
        className={`hidden min-[463px]:block ${characterLogic} scale-[1] top-0 lg:top-30
          /* Laptop Specific Scales */
          [&_#orange-character]:scale-[1.9] 
          [&_#orange-character:hover]:scale-[2.1]
          
          /* Reset backgrounds for desktop */
          [&_#white-div]:scale-y-[100%] [&_#black-background]:scale-y-[100%]
          [&_#white-div]:origin-center [&_#black-background]:origin-center
        `}
        aria-label="Laptop Hero"
      />
    </section>
  );
};

export default Home;