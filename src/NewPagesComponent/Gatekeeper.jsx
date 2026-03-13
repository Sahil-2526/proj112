// src/NewPagesComponent/Gatekeeper.jsx
import React, { useState, useEffect } from 'react';
import './Gatekeeper.css';
import logo from "../assets/logo.png";

const Gatekeeper = ({ onSelect }) => {
  const [timeLeft, setTimeLeft] = useState(10);

  useEffect(() => {
    // 1. Immediate bypass for search engine crawlers (Googlebot, etc.)
    const isBot = /bot|googlebot|crawler|spider|robot|crawling/i.test(navigator.userAgent);
    if (isBot) {
      onSelect('2d');
      return;
    }

    if (timeLeft === 0) {
      onSelect('2d');
      return;
    }

    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, onSelect]);

  return (
    <div className="manga-gate fixed inset-0 z-[200] bg-black overflow-hidden">
      <div className="speed-lines"></div>

      <div className="choice-stage">
        {/* 2. Changed 3D Panel to an actual <a> tag so crawlers can index the 3D site link */}
        <a href="https://3d.ahouba.com/" className="manga-panel p-3d block cursor-pointer no-underline">
          <div className="panel-image anime-bg"></div>
          <div className="panel-overlay blue-tint"></div>
          <div className="panel-content">
            <h2 className="panel-text italic font-black">DIGITAL</h2>
            <span className="sub-text font-mono tracking-widest text-white">ENTER 3D WORLD</span>
          </div>
        </a>

        {/* 2D / Manga Cover Side */}
        <div
          className="manga-panel p-2d cursor-pointer"
          onClick={(e) => {
            e.preventDefault();
            onSelect('2d');
          }}
          role="button"
          tabIndex={0}
        >
          <div className="panel-image manga-bg"></div>
          <div className="panel-overlay orange-tint"></div>
          <div className="panel-content">
            <h2 className="panel-text italic font-black">UNIVERSE</h2>
            <span className="sub-text font-mono tracking-widest">ENTER 2D MANGA</span>
          </div>
        </div>
      </div>

      <div className="impact-zone">
        <div className="relative flex flex-col items-center justify-center">
          {/* LOGO */}
          <img
            src={logo}
            alt="Ahouba Logo"
            className="w-24 md:w-32 mb-4"
          />

          {/* TITLE */}
          <h1 className="logo-seal bg-orange-700 border-4 border-black shadow-[4px_4px_0px_0px_white]">
            AHOUBA
          </h1>
        </div>
        <h1 className="vs-title font-black italic">CHOOSE<br /><span>YOUR SIDE</span></h1>

        <div className="gate-timer border-2 border-white/20">
          <div className="timer-progress bg-orange-700 shadow-[0_0_15px_#C2410C]" style={{ width: `${timeLeft * 10}%` }}></div>
          <span className="timer-count font-mono tracking-tighter">INITIALIZING IN {timeLeft}S</span>
        </div>
      </div>
    </div>
  );
};

export default Gatekeeper;