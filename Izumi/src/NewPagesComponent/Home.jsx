import React from 'react';
import homeBg from '../assets/hero_section.svg'; 

const Home = () => {
  return (
    <section 
      id="home" 
      className="relative w-full h-screen overflow-hidden border-1 border-black"
    >
      {/* 1. added 'absolute inset-0' to make it fill the section
          2. added 'bg-cover bg-center' so the SVG scales correctly
      */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center top-30"
        style={{ backgroundImage: `url(${homeBg})` }}
      />
    </section>
  );
};

export default Home;