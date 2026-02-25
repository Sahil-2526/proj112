import React, { useState, useEffect, useRef, useLayoutEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import one from '../assets/EventPage/1.jpeg';
import two from '../assets/EventPage/2.jpg';
import three from '../assets/EventPage/3.jpeg';
import four from '../assets/EventPage/4.jpeg';

// Array for sequential image mapping
const IMAGE_SEQUENCE = [one, two, three, four];

// ==========================================
// 1. DATA (Reordered & Categorized)
// ==========================================
const RAW_EVENT_DATA = [
  // --- TECHNICAL EVENTS ---
  { id: 0, nodeId: "01", chapter: "EVENT 01", title: "COMPETITIVE\nPROGRAMMING", desc: "Test your algorithmic prowess in a high-stakes race against the clock.", link: "https://unstop.com/hackathons/ahouba-competitive-programming-code-senpai-ahouba-30-indian-institute-of-information-technology-iiit-senapati-1647264", category: "TECHNICAL" },
  { id: 1, nodeId: "02", chapter: "EVENT 02", title: "IDEATHON", desc: "Where creativity meets circuitry. Design visual masterpieces using code and hardware.", link: "https://unstop.com/competitions/idea-hashira-ahouba-30-indian-institute-of-information-technology-iiit-senapati-manipur-1647712", category: "TECHNICAL" },
  { id: 2, nodeId: "03", chapter: "EVENT 03", title: "HACKATHON\n[ONLINE]", desc: "Global collaboration from your own desk. Build the future of software and web.", link: "https://unstop.com/hackathons/zen-hack-ai-hackathon-ahouba-30-indian-institute-of-information-technology-iiit-senapati-manipur-1643498", category: "TECHNICAL" },
  { id: 3, nodeId: "04", chapter: "EVENT 04", title: "CODE-\nHUNT", desc: "Solve riddles hidden within source code to find the ultimate treasure.", link: "https://unstop.com/competitions/great-pirate-hunt-code-hunt-ahouba-30-indian-institute-of-information-technology-iiit-senapati-manipur-1647613", category: "TECHNICAL" },
  { id: 4, nodeId: "05", chapter: "EVENT 05", title: "CTF", desc: "Navigate through vulnerabilities and secure the system in this cybersecurity challenge.", link: "https://unstop.com/competitions/capture-the-flag-ahouba-30-indian-institute-of-information-technology-iiit-senapati-manipur-1643843", category: "TECHNICAL" },
  { id: 5, nodeId: "06", chapter: "EVENT 06", title: "TYPING TEST", desc: "Speed and accuracy are your only weapons. Reach the highest WPM to win.", link: "https://unstop.com/competitions/the-kaisen-keystroke-ahouba-30-indian-institute-of-information-technology-iiit-senapati-manipur-1643802", category: "TECHNICAL" },
  { id: 6, nodeId: "07", chapter: "EVENT 07", title: "AUDIO EDITING", desc: "Master the waves. Create immersive soundscapes and crystal clear mixes.", link: "https://unstop.com/competitions/oto-no-jutsu-ahouba-30-indian-institute-of-information-technology-iiit-senapati-manipur-1647677", category: "TECHNICAL" },
  { id: 7, nodeId: "08", chapter: "EVENT 08", title: "VIDEO EDITING", desc: "Stitch reality together. Tell a story through motion, cuts, and color grading.", link: "https://unstop.com/events/render-x-ahouba-30-indian-institute-of-information-technology-iiit-senapati-manipur-1647706", category: "TECHNICAL" },
  { id: 8, nodeId: "09", chapter: "EVENT 09", title: "UI/UX DESIGN", desc: "Craft seamless user journeys and beautiful interfaces that define the digital age.", link: "https://unstop.com/competitions/ui-no-jutsu-ahouba-30-indian-institute-of-information-technology-iiit-senapati-manipur-1647697", category: "TECHNICAL" },
  { id: 9, nodeId: "10", chapter: "EVENT 10", title: "APP DEVELOPMENT", desc: "Build functional mobile solutions that solve real-world problems in real time.", link: "https://unstop.com/hackathons/appsprint-ahouba-30-indian-institute-of-information-technology-iiit-senapati-manipur-1643803", category: "TECHNICAL" },
  { id: 10, nodeId: "11", chapter: "EVENT 11", title: "3-D DESIGN", desc: "Model three-dimensional worlds and characters from a blank digital canvas.", link: "https://unstop.com/competitions/3d-titans-rise-of-creators-ahouba-30-indian-institute-of-information-technology-iiit-senapati-manipur-1647650", category: "TECHNICAL" },
  { id: 11, nodeId: "12", chapter: "EVENT 12", title: "VALORANT [ONLINE]", desc: "Tactical precision meets supernatural abilities. Secure the site with your team.", link: "https://unstop.com/competitions/e-blitz-ahouba-30-indian-institute-of-information-technology-iiit-senapati-manipur-1643797", category: "TECHNICAL" },
  { id: 12, nodeId: "13", chapter: "EVENT 13", title: "BGMI\n[ONLINE]", desc: "Drop into the battlegrounds and be the last squad standing in this tactical shooter.", link: "https://unstop.com/competitions/bgmi-ahouba-30-indian-institute-of-information-technology-iiit-senapati-manipur-1643546", category: "TECHNICAL" },
  { id: 13, nodeId: "14", chapter: "EVENT 14", title: "FREE FIRE [ONLINE]", desc: "Fast-paced survival. Outwit and outgun your opponents in the ultimate showdown.", link: "https://unstop.com/events/free-fire-ahouba-30-indian-institute-of-information-technology-iiit-senapati-manipur-1643605", category: "TECHNICAL" },
  { id: 14, nodeId: "15", chapter: "EVENT 15", title: "CHESS [ON-SITE]", desc: "The ultimate game of strategy. Outmaneuver the grandmasters in physical combat.", link: "https://unstop.com/events/the-final-move-chess-tournament-ahouba-30-indian-institute-of-information-technology-iiit-senapati-manipur-1647739", category: "TECHNICAL" },
  { id: 15, nodeId: "16", chapter: "EVENT 16", title: "MINI-MILITIA [ON-SITE]", desc: "A mystery gaming challenge designed to test your reflexes across multiple genres.", link: "https://unstop.com/events/mini-militia-classic-esports-tournament-ahouba-30-indian-institute-of-information-technology-iiit-senapati-manipu-1647791", category: "TECHNICAL" },
  { id: 16, nodeId: "17", chapter: "EVENT 17", title: "ARCADE", desc: "Relive the classics. High scores and flashing lights await the arcade king.", link: "", category: "TECHNICAL" },
  { id: 17, nodeId: "18", chapter: "EVENT 18", title: "ROBOWAR", desc: "Sparks will fly. Metal-on-metal destruction in the ultimate bot arena.", link: "https://unstop.com/competitions/mecha-ragnarok-ahouba-30-indian-institute-of-information-technology-iiit-senapati-manipur-1644228", category: "TECHNICAL" },
  { id: 18, nodeId: "19", chapter: "EVENT 19", title: "LINE FOLLOWER", desc: "Precision engineering. Program your bot to navigate the path with zero error.", link: "https://unstop.com/competitions/shinobis-path-line-follower-ahouba-30-indian-institute-of-information-technology-iiit-senapati-manipur-1643909", category: "TECHNICAL" },
  { id: 19, nodeId: "20", chapter: "EVENT 20", title: "ROBO RACE", desc: "Built for speed. Drag race your robotic creations to the finish line.", link: "https://unstop.com/competitions/velocity-shinkansen-ahouba-30-indian-institute-of-information-technology-iiit-senapati-manipur-1644256", category: "TECHNICAL" },
  { id: 20, nodeId: "21", chapter: "EVENT 21", title: "CIRCUIT DESIGN", desc: "Logic gates and electron flows. Bridge the gap between components.", link: "https://unstop.com/competitions/design-no-jutsu-ahouba-30-indian-institute-of-information-technology-iiit-senapati-manipur-1647690", category: "TECHNICAL" },
  { id: 21, nodeId: "22", chapter: "EVENT 22", title: "PCB DESIGN", desc: "The architecture of hardware. Lay out the traces that power modern devices.", link: "https://unstop.com/competitions/board-forgemaster-ahouba-30-indian-institute-of-information-technology-iiit-senapati-manipur-1644262", category: "TECHNICAL" },
  { id: 22, nodeId: "23", chapter: "EVENT 23", title: "DRONE RACE", desc: "Aero-dynamic dominance. Navigate the air gates at blistering speeds.", link: "https://unstop.com/competitions/sky-hunters-drone-assembly-race-ahouba-30-indian-institute-of-information-technology-iiit-senapati-manipur-1644271", category: "TECHNICAL" },
  { id: 23, nodeId: "24", chapter: "EVENT 24", title: "SUMO FIGHT", desc: "Pure power. Push the opponent out of the ring using clever weight distribution.", link: "", category: "TECHNICAL" },
  { id: 24, nodeId: "25", chapter: "EVENT 25", title: "SCRAP TECH", desc: "Innovation from waste. Build functional tech using only recycled materials.", link: "https://unstop.com/competitions/reforge-innovation-scrap-cum-innovation-tech-expo-ahouba-30-indian-institute-of-information-technology-iiit-1647272", category: "TECHNICAL" },

  // --- CULTURAL EVENTS ---
  { id: 25, nodeId: "26", chapter: "EVENT 26", title: "SOLO DANCE (IIITM)", desc: "Showcase your rhythm and expression. The stage is yours to conquer.", link: "https://unstop.com/events/solo-dance-competition-ahouba-30-indian-institute-of-information-technology-iiit-senapati-manipur-1647221", category: "CULTURAL" },
  { id: 26, nodeId: "27", chapter: "EVENT 27", title: "SOLO DANCE (OPEN)", desc: "Open to all challengers. Define elegance and energy in a solo performance.", link: "https://unstop.com/events/solo-dance-competition-ahouba-30-indian-institute-of-information-technology-iiit-senapati-manipur-1647007", category: "CULTURAL" },
  { id: 27, nodeId: "28", chapter: "EVENT 28", title: "GROUP DANCE (IIITM)", desc: "Synchronized chaos. Unite in motion and set the floor on fire.", link: "https://unstop.com/events/group-dance-competition-ahouba-30-indian-institute-of-information-technology-iiit-senapati-manipur-1647022", category: "CULTURAL" },
  { id: 28, nodeId: "29", chapter: "EVENT 29", title: "GROUP DANCE (OPEN)", desc: "The ultimate crew showdown. Coordination is key to victory.", link: "https://unstop.com/events/group-dance-competition-ahouba-30-indian-institute-of-information-technology-iiit-senapati-manipur-1643535", category: "CULTURAL" },
  { id: 29, nodeId: "30", chapter: "EVENT 30", title: "SINGING", desc: "Let your voice resonate. A battle of melodies and vocal prowess.", link: "https://unstop.com/events/singing-competition-ahouba-30-indian-institute-of-information-technology-iiit-senapati-manipur-1647204", category: "CULTURAL" },
  { id: 30, nodeId: "31", chapter: "EVENT 31", title: "DRAWING", desc: "Manifest your imagination on canvas. Where art meets passion.", link: "https://unstop.com/events/drawing-competition-ahouba-30-indian-institute-of-information-technology-iiit-senapati-manipur-1647048", category: "CULTURAL" },
  { id: 31, nodeId: "32", chapter: "EVENT 32", title: "DEBATE", desc: "A clash of ideologies. Convince, conquer, and command the room.", link: "https://unstop.com/events/debate-ahouba-30-indian-institute-of-information-technology-iiit-senapati-manipur-1647033", category: "CULTURAL" },
  { id: 32, nodeId: "33", chapter: "EVENT 33", title: "COSPLAY", desc: "Bring fiction to reality. Embody your favorite characters in style.", link: "https://unstop.com/events/cosplay-ahouba-30-indian-institute-of-information-technology-iiit-senapati-manipur-1644312", category: "CULTURAL" },
  { id: 33, nodeId: "34", chapter: "EVENT 34", title: "POETRY", desc: "Weave words into emotions. The power of verse and rhyme.", link: "https://unstop.com/events/poetry-competition-ahouba-30-indian-institute-of-information-technology-iiit-senapati-manipur-1644298", category: "CULTURAL" },
];

// 2. Image Mapping Logic (1 -> 2 -> 3 -> 4 -> Repeat)
const EVENT_DATA = RAW_EVENT_DATA.map((event, index) => ({
  ...event,
  bgImg: IMAGE_SEQUENCE[index % IMAGE_SEQUENCE.length],
  titleSize: event.titleSize || "text-[6vw] md:text-[4vw] lg:text-[3.5vw]",
  descSize: "text-[3.5vw] md:text-[1.2vw]",
  link: event.link ? event.link : `/events/${event.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
}));

const EventPage = () => {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isSidebarHovered, setIsSidebarHovered] = useState(false);
  const isAnimating = useRef(false);
  const stringPathRef = useRef(null);
  const itemRefs = useRef([]);

  const TOTAL_EVENTS = EVENT_DATA.length;

  useEffect(() => {
    if (itemRefs.current[activeIndex]) {
      itemRefs.current[activeIndex].scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [activeIndex]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const stringPath = stringPathRef.current;
      const waveConfig = { p1: 0, p2: 0, p3: 0, amp: 80 };
      gsap.to(waveConfig, {
        p1: Math.PI * 4, p2: Math.PI * 2, p3: Math.PI * 3,
        amp: 180, repeat: -1, duration: 15, yoyo: true, ease: "sine.inOut",
        onUpdate: () => {
          const a = waveConfig.amp;
          const y2 = 500 + Math.cos(waveConfig.p2) * (a * 1.3);
          const y3 = 500 + Math.sin(waveConfig.p3) * (a * 0.8);
          const newPath = `M-200,500 C200,200 500,${y2} 720,${y3} C940,${y2} 1300,500 1700,500`;
          if (stringPath) stringPath.setAttribute("d", newPath);
        }
      });
    });
    return () => ctx.revert();
  }, []);

  const getShortestDiff = (index) => {
    let diff = (index - activeIndex) % TOTAL_EVENTS;
    if (diff < 0) diff += TOTAL_EVENTS;
    if (diff > TOTAL_EVENTS / 2) diff -= TOTAL_EVENTS;
    return diff;
  };

  const nextEvent = useCallback(() => {
    if (isAnimating.current) return;
    isAnimating.current = true;
    setActiveIndex((prev) => (prev + 1) % TOTAL_EVENTS);
    setTimeout(() => { isAnimating.current = false; }, 800);
  }, [TOTAL_EVENTS]);

  const prevEvent = useCallback(() => {
    if (isAnimating.current) return;
    isAnimating.current = true;
    setActiveIndex((prev) => (prev - 1 + TOTAL_EVENTS) % TOTAL_EVENTS);
    setTimeout(() => { isAnimating.current = false; }, 800);
  }, [TOTAL_EVENTS]);

  const goToEvent = useCallback((index) => {
    if (isAnimating.current || activeIndex === index) return;
    isAnimating.current = true;
    setActiveIndex(index);
    setTimeout(() => { isAnimating.current = false; }, 800);
  }, [activeIndex]);

  const handleWheel = useCallback((e) => {
    // Correct scroll isolation: Do not trigger page shift if mouse is in right div
    if (isAnimating.current || isSidebarHovered) return;
    if (e.deltaY > 30) nextEvent();
    else if (e.deltaY < -30) prevEvent();
  }, [nextEvent, prevEvent, isSidebarHovered]);

  const touchStartY = useRef(0);
  const handleTouchStart = (e) => { touchStartY.current = e.touches[0].clientY; };
  const handleTouchEnd = (e) => {
    if (isSidebarHovered) return;
    const touchEndY = e.changedTouches[0].clientY;
    const diff = touchStartY.current - touchEndY;
    if (Math.abs(diff) > 50) {
      if (diff > 0) nextEvent();
      else prevEvent();
    }
  };

  const handleEventClick = (index, link) => {
    const diff = getShortestDiff(index);
    if (diff === 0) {
      if (link.startsWith('http')) window.open(link, '_blank', 'noopener,noreferrer');
      else navigate(link);
    } else if (diff === 1) nextEvent();
    else if (diff === -1) prevEvent();
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowDown" || e.key === "ArrowRight") nextEvent();
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") prevEvent();
      if (e.key === "Enter") {
        const currentLink = EVENT_DATA[activeIndex].link;
        if (currentLink.startsWith('http')) window.open(currentLink, '_blank');
        else navigate(currentLink);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, navigate, nextEvent, prevEvent]);

  const getContainerStyles = (index) => {
    const diff = getShortestDiff(index);
    let style = { clipPath: 'polygon(35% 60%, 35% 60%, 35% 60%)', opacity: 0, zIndex: 0, pointerEvents: 'none', backgroundColor: '#3f3f46', transitionDuration: '800ms' };
    if (diff === 0) style = { ...style, clipPath: 'polygon(1% 1%, 99% 1%, 35% 56%)', opacity: 1, zIndex: 40, pointerEvents: 'auto', backgroundColor: '#52525b' };
    else if (diff === 1) style = { ...style, clipPath: 'polygon(99% 3%, 99% 99%, 38% 60%)', opacity: 0.8, zIndex: 30, pointerEvents: 'auto', backgroundColor: '#3f3f46' };
    else if (diff === 2) style = { ...style, clipPath: 'polygon(97% 99%, 1% 99%, 35% 64%)', opacity: 0.5, zIndex: 20, pointerEvents: 'none', backgroundColor: '#27272a' };
    else if (diff === -1) style = { ...style, clipPath: 'polygon(1% 97%, 1% 3%, 32% 60%)', opacity: 0.25, zIndex: 10, pointerEvents: 'auto', backgroundColor: '#18181b' };
    return style;
  };

  const getContentStyles = (index) => {
    const diff = getShortestDiff(index);
    if (diff === 0) return { top: '22%', left: '41%', transform: 'translate(-50%, -50%) scale(1)' };
    if (diff === 1) return { top: '50%', left: '75%', transform: 'translate(-50%, -50%) scale(0.85)' };
    if (diff === 2) return { top: '82%', left: '45%', transform: 'translate(-50%, -50%) scale(0.6)' };
    if (diff === -1) return { top: '50%', left: '15%', transform: 'translate(-50%, -50%) scale(0.4)' };
    return { top: '50%', left: '50%', transform: 'translate(-50%, -50%) scale(0.1)' };
  };

  return (
    <div
      className="fixed inset-0 w-full h-full bg-zinc-950 overflow-hidden select-none font-sans touch-none overscroll-none"
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="absolute inset-0 z-0 pointer-events-none opacity-30 mix-blend-multiply" style={{ backgroundImage: `radial-gradient(#111 1px, transparent 0)`, backgroundSize: '16px 16px' }} />

      <div className="absolute inset-0 z-0 pointer-events-none opacity-80 mix-blend-screen filter drop-shadow-[0_0_15px_rgba(255,51,0,0.8)]">
        <svg className="w-full h-full" viewBox="0 0 1440 900" fill="none" preserveAspectRatio="none">
          <path ref={stringPathRef} d="M-200,500 C200,200 500,500 720,500 C940,500 1300,500 1700,500" stroke="#ff3300" strokeWidth="6" strokeLinecap="round" />
        </svg>
      </div>

      <div className="absolute top-4 left-4 md:top-8 md:left-8 z-50 pointer-events-none">
        <h1 className="text-white text-3xl md:text-6xl font-black italic tracking-tighter uppercase drop-shadow-[3px_3px_0px_rgba(194,65,12,1)]">
          EVENTS
        </h1>
        <div className="text-orange-600 font-bold tracking-[0.2em] text-[8px] md:text-[10px] mt-1 uppercase">{TOTAL_EVENTS} EVENTS IN TOTAL</div>
      </div>

      {/* RIGHT SIDEBAR */}
      <div 
        className="absolute right-1 md:right-6 top-1/2 -translate-y-1/2 z-50 h-[70vh] w-40 md:w-80 flex flex-col justify-center pointer-events-auto text-right"
        onMouseEnter={() => setIsSidebarHovered(true)}
        onMouseLeave={() => setIsSidebarHovered(false)}
      >
        <div className="h-full w-full overflow-y-auto no-scrollbar mask-fade-y flex flex-col gap-2 md:gap-4 py-32 scroll-smooth">
          {EVENT_DATA.map((event, index) => {
            const isActive = index === activeIndex;
            const isFirstTechnical = index === 0;
            const isFirstCultural = event.category === "CULTURAL" && (index === 0 || EVENT_DATA[index - 1].category === "TECHNICAL");

            return (
              <React.Fragment key={event.id}>
                {isFirstTechnical && (
                  <div className="mb-2 pr-2 border-r-2 border-orange-600/50">
                    <span className="text-[10px] md:text-xs font-black text-purple-800 tracking-[0.25em] uppercase italic block whitespace-normal break-words">
                      TECHNICAL EVENTS
                    </span>
                  </div>
                )}
                {isFirstCultural && (
                  <div className="mt-8 mb-2 pr-2 border-r-2 border-orange-600/50">
                    <span className="text-[10px] md:text-xs font-black text-purple-800 tracking-[0.25em] uppercase italic block whitespace-normal break-words">
                      CULTURAL EVENTS
                    </span>
                  </div>
                )}
                <div 
                  ref={el => itemRefs.current[index] = el}
                  onClick={() => goToEvent(index)} 
                  className={`group flex items-center justify-end gap-1 md:gap-3 cursor-pointer transition-all duration-300 ${isActive ? 'opacity-100' : 'opacity-20 hover:opacity-100'}`}
                >
                  <span className={`text-[8px] md:text-xs font-black transition-all duration-300 whitespace-normal break-words max-w-[80%] ${isActive ? 'text-orange-500 scale-125 origin-right' : 'text-white'}`}>
                    {event.nodeId} - {event.title.replace('\n', ' ')}
                  </span>
                  <div className={`h-[2px] flex-shrink-0 transition-all duration-300 ${isActive ? 'w-4 md:w-8 bg-orange-600 shadow-[0_0_10px_rgba(234,88,12,0.8)]' : 'w-1 md:w-3 bg-white'}`} />
                </div>
              </React.Fragment>
            );
          })}
        </div>
      </div>

      <div className="absolute inset-0 w-full h-full z-10 pointer-events-none">
        {EVENT_DATA.map((event, index) => {
          const diff = getShortestDiff(index);
          const isVisible = (diff >= -1 && diff <= 2);
          const isNearby = (diff >= -2 && diff <= 3);
          const styles = getContainerStyles(index);

          return (
            <div key={event.id} className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: styles.zIndex }}>
              <div
                className={`group absolute inset-0 w-full h-full overflow-hidden transition-all ease-[cubic-bezier(0.25,1,0.5,1)] hover:!duration-150 ${isVisible ? 'cursor-pointer pointer-events-auto' : 'pointer-events-none'}`}
                style={{ clipPath: styles.clipPath, opacity: styles.opacity, backgroundColor: styles.backgroundColor, transitionDuration: styles.transitionDuration }}
                onClick={() => handleEventClick(index, event.link)}
              >
                {isNearby && (
                  <>
                    <img src={event.bgImg} alt="" loading="lazy" className={`absolute inset-0 w-full h-full object-cover transition-all duration-[400ms] group-hover:scale-110 ${diff === 0 ? 'grayscale-[20%] contrast-100 scale-100 opacity-90' : 'grayscale contrast-150 brightness-50 opacity-30'} group-hover:grayscale-0 group-hover:opacity-100`} />
                    <div className="absolute inset-0 bg-zinc-950/40 mix-blend-multiply transition-opacity group-hover:opacity-0 pointer-events-none" />

                    <div
                      className="absolute flex flex-col items-center justify-center text-center transition-all ease-[cubic-bezier(0.25,1,0.5,1)] w-[90vw] md:w-[65vw] lg:w-[45vw] pointer-events-none"
                      style={{ ...getContentStyles(index), transitionDuration: styles.transitionDuration }}
                    >
                      {isVisible && (
                        <div className="relative flex flex-col items-center w-full px-4 py-2">
                          <div className="flex items-center gap-2 mb-3 md:mb-6 transition-transform group-hover:-translate-y-1">
                            <div className={`w-6 md:w-8 h-1 skew-x-[-20deg] ${diff === 0 ? 'bg-orange-600' : 'bg-white/40'}`} />
                            <span className={`text-[10px] lg:text-xs font-black tracking-[0.2em] uppercase ${diff === 0 ? 'text-orange-500' : 'text-white/80'}`}>
                              {event.chapter}
                            </span>
                            <div className={`w-6 md:w-8 h-1 skew-x-[-20deg] ${diff === 0 ? 'bg-orange-600' : 'bg-white/40'}`} />
                          </div>

                          <h2 className={`font-black italic tracking-tighter leading-none uppercase drop-shadow-[2px_2px_10px_rgba(0,0,0,0.8)] whitespace-pre-wrap break-words transition-all group-hover:text-white ${event.titleSize} ${diff === 0 ? 'text-white' : 'text-zinc-400'}`}>
                            {event.title}
                          </h2>

                          <div className="mt-4 md:mt-8 relative w-full max-w-[60%] md:max-w-[80%]">
                            <p className={`text-zinc-200 font-medium italic px-4 py-2 md:py-4 bg-zinc-950/80 border-l-4 border-orange-600 backdrop-blur-md transition-opacity ${event.descSize} ${diff === 0 ? 'opacity-100' : 'opacity-0'}`}>
                              {event.desc}
                            </p>
                          </div>

                          {diff === 0 && (
                            <div className="absolute top-[100%] mt-6 left-[45%] -translate-x-1/2 w-full flex flex-col gap-1 items-center justify-center pointer-events-none">
                              <span className="text-orange-500 font-black text-[10px] md:text-xs tracking-[0.2em] uppercase animate-pulse drop-shadow-[0_0_10px_rgba(249,115,22,0.8)]">
                                [ CLICK TO ]
                              </span>
                              <span className="text-orange-500 font-black text-[10px] md:text-xs tracking-[0.2em] uppercase animate-pulse drop-shadow-[0_0_10px_rgba(249,115,22,0.8)]">
                                REGISTER
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                      {isVisible && <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[40vw] md:text-[30vw] lg:text-[25vw] font-black text-white/5 italic tracking-tighter select-none -z-10 mix-blend-overlay transition-all group-hover:text-white/10 group-hover:scale-105">{event.nodeId}</div>}
                    </div>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <style jsx="true">{`
        .no-scrollbar::-webkit-scrollbar { display: none !important; }
        .no-scrollbar { -ms-overflow-style: none !important; scrollbar-width: none !important; }
        .mask-fade-y {
          mask-image: linear-gradient(to bottom, transparent, black 10%, black 90%, transparent);
          -webkit-mask-image: linear-gradient(to bottom, transparent, black 10%, black 90%, transparent);
        }
      `}</style>
    </div>
  );
};

export default EventPage;