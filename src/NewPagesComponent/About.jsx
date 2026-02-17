import React from "react";

// Images
import laptopBg from "../assets/about_section.svg"; // Laptop
import tabletBg from "../assets/tablet_about.svg"; // Tablet
import mobileBg from "../assets/phone_about.svg";  // Mobile

const About = () => {
  return (
    <section
      id="about"
      className="relative w-full h-screen overflow-hidden flex items-center justify-center "
    >
      {/* --- TEXT OVERLAY CENTERED --- */}
      <div className="absolute inset-0 flex top-45 md:top-30 lg:top-45 lg:left-[-15vw] justify-center z-10 pointer-events-none flex justify-center">
        <h1 className="text-white text-[8vw] md:text-[8vw] lg:text-[9vw] font-bold font-oswald tracking-tighter uppercase drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)] text-center">
          ABOUT AHOUBA
        </h1>
      </div>

      {/* --- BACKGROUND IMAGES --- */}
      <picture className="flex relative w-full h-full items-center justify-center">
        {/* LAPTOP */}
        <source media="(min-width: 1024px)" srcSet={laptopBg} />

        {/* TABLET */}
        <source media="(min-width: 768px)" srcSet={tabletBg} />

        {/* MOBILE */}
        <img
          src={mobileBg}
          alt="About Background"
          className="w-[95vw] h-[95vh] object-contain object-center"
        />
      </picture>
    </section>
  );
};

export default About;
