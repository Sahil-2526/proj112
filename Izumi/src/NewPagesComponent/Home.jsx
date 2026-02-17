import React from 'react';
import homeBg from '../assets/hero_section.svg'; 

const Home = () => {
  return (
    <section 
      id="home" 
      className="relative w-full h-screen overflow-hidden border-1 border-black"
    >
      <div 
        // Mobile: bg-center or bg-top to focus on character face
        // Laptop: bg-center
        className="absolute inset-0 w-full h-full bg-cover bg-center md:bg-center top-0 md:top-30"
        style={{ backgroundImage: `url(${homeBg})` }}
      />
    </section>
  );
};

export default Home;