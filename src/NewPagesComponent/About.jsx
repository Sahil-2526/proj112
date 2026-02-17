import React from 'react';

// 1. Import your different images
import laptopBg from '../assets/about_section.svg';      // Laptop
import tabletBg from '../assets/tablet_about.svg';  // Tablet
import mobileBg from '../assets/phone_about.svg';  // Mobile

const Home = () => {
  return (
    <section 
      id="home" 
      // Flexbox centers the image container perfectly in the screen
      className="relative w-full h-screen overflow-hidden flex items-center justify-center"
    >
      <picture className="flex items-center justify-center w-full h-full ">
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

        {/* MOBILE (Default) & Main Image styling */}
        <img 
          src={mobileBg} 
          alt="About Background"
          // logic: 
          // 1. w-[95vw] h-[95vh]: Sets the image size to 95% of the viewport (like your div example).
          // 2. object-contain: Ensures the whole image is visible (like bg-contain).
          className="w-[95vw] h-[95vh] object-contain object-center"
        />
      </picture>
    </section>
  );
};

export default Home;