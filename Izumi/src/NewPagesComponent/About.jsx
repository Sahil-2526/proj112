import React from 'react';
import homeBg from '../assets/about_section.svg';

const Home = () => {
  return (
    <section 
      id="home" 
      className="relative w-full h-screen overflow-hidden flex items-center justify-center"
    >
      {/* 1. Main Container mimicking the image dimensions */}
      <div 
        className="relative w-[95vw] h-[95vh] bg-contain bg-center bg-no-repeat flex items-center justify-center p-6"
        style={{ backgroundImage: `url(${homeBg})` }}
      >
        
        {/* 2. Text Content Box - Centered OVER the image */}
        <div className="relative z-10 max-w-2xl md:max-w-3xl lg:max-w-4xl px-8 py-10 md:px-12 md:py-14 text-center">
          
          {/* Stylized Background for readability */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md -skew-x-6 border-y-2 border-[#E46A9F]/50 shadow-[20px_0px_50px_rgba(0,0,0,0.8)] -z-10" />

          

          {/* Decorative Elements around the text */}
          <div className="absolute -top-4 -left-4 w-12 h-12 border-t-4 border-l-4 border-[#E46A9F]" />
          <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-4 border-r-4 border-[#E46A9F]" />
          
          <div className="mt-8 flex justify-center gap-3">
             <div className="h-1 w-20 bg-gradient-to-r from-transparent via-[#E46A9F] to-transparent" />
          </div>
        </div>

      </div>

      {/* Background Shadow Kanji */}
      <div className="absolute bottom-10 left-10 opacity-5 pointer-events-none select-none hidden md:block">
        <span className="text-[12rem] font-black text-white leading-none">祭</span>
      </div>
    </section>
  );
};

export default Home;