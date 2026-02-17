import React from 'react';

// ✅ 1. Import your images
import laptopBg from '../assets/hero_section.svg';
import tabletBg from '../assets/hero_section.svg'; 
import mobileBg from '../assets/hero_section.svg'; 

const Home = () => {
  return (
    <section 
      id="home" 
      // ✅ CHANGE: 
      // 1. h-[50vh]: Sets height to 50% of screen on Mobile.
      // 2. md:h-screen: Resets height to 100% of screen on Tablet and larger.
      className="relative w-full h-[50vh] md:h-screen overflow-hidden" 
    >
      <picture>
        {/* LAPTOP (Min-width: 1024px) */}
        <source 
          media="(min-width: 1024px)" 
          srcSet={laptopBg} 
        />
        
        {/* TABLET (Min-width: 768px) */}
        <source 
          media="(min-width: 768px)" 
          srcSet={tabletBg} 
        />

        {/* MOBILE (Default) */}
        <img 
          src={mobileBg} 
          alt="Hero Background"
          className="absolute inset-0 w-full h-full object-contain object-center top-[-8vh] sm:top-10 md:top-30"
        />
      </picture>
    </section>
  );
};

export default Home;