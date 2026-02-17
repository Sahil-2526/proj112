import React from 'react';
import homeBg from '../assets/about_section.svg';
const Home = () => {
  return (
    <section 
      id="home" 
      className="relative w-full h-screen overflow-hidden flex items-center justify-center border-1 border-black"
    >
      {/* 1. Changed 'w-full h-full' to 'w-3/4 h-3/4' to physically shrink the container.
        2. Changed 'bg-cover' to 'bg-contain' to ensure the image fits inside the smaller box.
        3. Added 'bg-no-repeat' to prevent tiling.
      */}
      <div 
        className="relative w-[95vw] h-[95vh] bg-contain bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${homeBg})` }}
      />
    </section>
  );
};

export default Home;