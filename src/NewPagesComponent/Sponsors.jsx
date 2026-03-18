import React, { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const getImg = (name) => {
  return new URL(`../assets/sponsors/${name}`, import.meta.url).href;
};
const getArtistImg = (name) => {
  return new URL(`../assets/sponsors/artist/${name}`, import.meta.url).href;
};

gsap.registerPlugin(ScrollTrigger);

// ==========================================
// 🎨 ARTIST OF HONOR DATA (Manual Array)
// ==========================================
const ARTISTS_DATA = [
  { id: 'art-1', name: 'MEEWAKCHING', image: getArtistImg('meewakching.webp'), kanji: '芸', websiteLink: '', mapLink: '' },
  { id: 'art-2', name: 'VAANI BHASIN', image: getArtistImg('vaani.jpg'), kanji: '芸', websiteLink: '', mapLink: ''},
  { id: 'art-3', name: 'DJ TASHA', image: getArtistImg('tasha.jpg'), kanji: '芸', websiteLink: '', mapLink: '' },
  { id: 'art-4', name: 'SORRI SENJAM', image: '', kanji: '芸', websiteLink: '', mapLink: '' },
  { id: 'art-5', name: 'BENITA', image: getArtistImg('benita.webp'), kanji: '芸', websiteLink: '', mapLink: '' },
  { id: 'art-6', name: 'YARSIN CHANU', image: getArtistImg('yarshin.jpg'), kanji: '芸', websiteLink: '', mapLink: '', zoomClass: 'scale-[1.6] group-hover:scale-[1.7]' },
  { id: 'art-7', name: 'INNOCENT EYES', image: '', kanji: '芸', websiteLink: '', mapLink: '' }
];

// ==========================================
// 🛠️ MASTER SPONSOR LAYOUT CONFIGURATION
// ==========================================
const SPONSOR_LAYOUT = [
  {
    id: "row-1-title",
    rowClass: "flex flex-col items-center w-full",
    categoryWrapperClass: "flex flex-col items-center w-full",
    headingClass: "text-xl md:text-3xl font-black text-orange-500 uppercase tracking-[0.2em] mb-4 drop-shadow-md text-center",
    gridClass: "flex flex-col items-center",
    cardClass: "w-[240px] h-[240px] sm:w-[280px] sm:h-[240px] md:w-[400px] md:h-[280px]",
    categories: [
      {
        title: "TITLE SPONSOR",
        sponsors: [
          { id: 't1', name: 'HDFC', image: getImg('hdfc.png'), kanji: '王', websiteLink: '', mapLink: '' }
        ]
      }
    ]
  },
  {
    id: "row-2-co-plat",
    rowClass: "flex flex-row flex-nowrap justify-center items-center gap-4 sm:gap-16 md:gap-40 w-full",
    categoryWrapperClass: "flex flex-col items-center",
    headingClass: "text-[11px] sm:text-lg md:text-2xl font-semibold italic text-white/80 uppercase tracking-widest mb-2 md:mb-4 drop-shadow-md text-center",
    gridClass: "flex flex-col items-center",
    cardClass: "w-[150px] h-[150px] sm:w-[260px] sm:h-[220px] md:w-[360px] md:h-[260px]",
    categories: [
      {
        title: "CO-TITLE SPONSOR",
        sponsors: [
          { id: 'ct1', name: 'DIT', image: getImg('dit.webp'), kanji: '力', websiteLink: '', mapLink: '' }
        ]
      },
      {
        title: "PLATINUM SPONSOR",
        sponsors: [
          { id: 'p1', name: 'MPHC', image: getImg('mphc.jpg'), kanji: '金', websiteLink: '', mapLink: '' }
        ]
      }
    ]
  },
  {
    id: "row-3-flag-assoc-food",
    rowClass: "flex flex-row flex-nowrap justify-center items-center gap-2 sm:gap-4 md:gap-8 lg:gap-24 w-full",
    categoryWrapperClass: "flex flex-col items-center",
    headingClass: "text-[9px] sm:text-base md:text-2xl font-semibold italic text-white/80 uppercase tracking-widest mb-2 md:mb-4 drop-shadow-md text-center",
    gridClass: "flex flex-col items-center",
    cardClass: "w-[105px] h-[115px] sm:w-[170px] sm:h-[150px] md:w-[220px] md:h-[180px] lg:w-[320px] lg:h-[240px]",
    categories: [
      {
        title: "FLAGSHIP SPONSOR",
        sponsors: [
          { id: 'f1', name: 'BABINA', image: getImg('babina.png'), kanji: '旗', websiteLink: '', mapLink: '' }
        ]
      },
      {
        title: "ASSOCIATE SPONSOR",
        sponsors: [
          { id: 'a1', name: 'SHIJA', image: getImg('shija.png'), kanji: '結', websiteLink: '', mapLink: '' }
        ]
      },
      {
        title: "FOOD SPONSOR",
        sponsors: [
          { id: 'fo1', name: 'CAFFE IN', image: '', kanji: '食', websiteLink: '', mapLink: 'https://maps.app.goo.gl/exampleShijaLink' }
        ]
      }
    ]
  },
  {
    id: "row-4-gold",
    rowClass: "flex flex-col items-center w-full mt-4 md:mt-0",
    categoryWrapperClass: "flex flex-col items-center w-full",
    headingClass: "text-sm md:text-xl font-semibold italic text-white/80 uppercase tracking-widest mb-4 drop-shadow-md text-center",
    gridClass: "flex flex-wrap justify-center gap-2 md:gap-4 w-full px-2",
    cardClass: "w-[145px] h-[145px] sm:w-[180px] sm:h-[180px] md:w-[280px] md:h-[220px]",
    categories: [
      {
        title: "RECOGNIZED SPONSORS",
        sponsors: [
          { id: 'g1', name: 'SOCIAL MADHYAM', image: getImg('social-madhyam.jpg'), kanji: '協', websiteLink: '', mapLink: '' },
          { id: 'g2', name: 'TOKYO EATS\n(Theme follower)', image: '', kanji: '協', websiteLink: '', mapLink: '' },
          { id: 'g3', name: 'MANGA STALL\n(Book & Comics)', image: '', kanji: '協', websiteLink: '', mapLink: '' },
          { id: 'g4', name: 'UNACCO\n(Associate + Recognized)\nInstitute Partner', image: getImg('unacco.jpg'), kanji: '協', websiteLink: '', mapLink: '' },
          { id: 'g5', name: 'BSNL\n(Telecom Partner)', image: getImg('bsnl.webp'), kanji: '協', websiteLink: '', mapLink: '' },
          { id: 'g6', name: 'MAYFLOS', image: getImg('mayflos.avif'), kanji: '協', websiteLink: '', mapLink: '' },
        ]
      }
    ]
  },
  {
    id: "row-5-silver",
    rowClass: "flex flex-col items-center w-full",
    categoryWrapperClass: "flex flex-col items-center w-full",
    headingClass: "text-sm md:text-xl font-semibold italic text-white/80 uppercase tracking-widest mb-4 drop-shadow-md text-center",
    gridClass: "flex flex-wrap justify-center gap-2 md:gap-4 w-full px-2",
    cardClass: "w-[145px] h-[145px] sm:w-[180px] sm:h-[180px] md:w-[280px] md:h-[220px]",
    categories: [
      {
        title: "MEDIA SPONSORS",
        sponsors: [
          { id: 's1', name: 'INDIAN EXPRESS', image: getImg('indian-express.jpg'), kanji: '協', websiteLink: '', mapLink: '' },
          { id: 's2', name: 'SANGAI', image: getImg('sangai.png'), kanji: '協', websiteLink: '', mapLink: '' },
        ]
      }
    ]
  },
  {
    id: "row-6-bronze",
    rowClass: "flex flex-col items-center w-full",
    categoryWrapperClass: "flex flex-col items-center w-full",
    headingClass: "text-sm md:text-xl font-semibold italic text-white/80 uppercase tracking-widest mb-4 drop-shadow-md text-center",
    gridClass: "flex flex-wrap justify-center gap-2 md:gap-4 w-full px-2",
    cardClass: "w-[145px] h-[145px] sm:w-[180px] sm:h-[180px] md:w-[280px] md:h-[220px]",
    categories: [
      {
        title: "OTHER SPONSORS",
        sponsors: [
          { id: 'b1', name: 'WOW MOMOS', image: getImg('wowmomos.jpg'), kanji: '協', websiteLink: '', mapLink: '' },
          { id: 'b2', name: 'DOMINOS', image: getImg('dominos.png'), kanji: '協', websiteLink: '', mapLink: '' },
          { id: 'b3', name: 'MI 4', image: '', kanji: '協', websiteLink: '', mapLink: '' },
          { id: 'b4', name: 'GLOBLIZ', image: '', kanji: '協', websiteLink: '', mapLink: '' },
          { id: 'b5', name: 'CODE XP', image: getImg('codexp.png'), kanji: '協', websiteLink: '', mapLink: '' },
          { id: 'b6', name: 'CANARA', image: getImg('canara.png'), kanji: '協', websiteLink: '', mapLink: '' },
          { id: 'b7', name: 'ICICI', image: getImg('icici.jpg'), kanji: '協', websiteLink: '', mapLink: '' },
          { id: 'b8', name: 'HOMELY', image: getImg('homely.png'), kanji: '協', websiteLink: '', mapLink: '' },
          { id: 'b9', name: 'DHS', image: getImg('dhs.png'), kanji: '協', websiteLink: '', mapLink: '' },
          { id: 'b10', name: 'RISHAB', image: '', kanji: '協', websiteLink: '', mapLink: '' },
          { id: 'b11', name: 'BALAJI', image: '', kanji: '協', websiteLink: '', mapLink: '' },
          { id: 'b12', name: 'R&A ENTERPRISES', image: '', kanji: '協', websiteLink: '', mapLink: '' },
          { id: 'b13', name: 'USHA ENTERPRISES', image: '', kanji: '協', websiteLink: '', mapLink: '' },
        ]
      }
    ]
  }
];

// --- VERTICAL ARTIST CARD ---
const ArtistCard = ({ artist, containerClass }) => {  
  const handleCardClick = () => {
    if (artist.websiteLink) window.open(artist.websiteLink, "_blank", "noopener,noreferrer");
    else if (artist.mapLink) window.open(artist.mapLink, "_blank", "noopener,noreferrer");
  };

  const nameParts = artist.name.split('\n');
  
  const imgScaleClass = artist.zoomClass || "scale-100 group-hover:scale-[1.10]";

  return (
    <div 
      onClick={handleCardClick}
      className={`artist-card-item opacity-0 group relative cursor-pointer flex flex-col bg-slate-50 border-2 border-slate-300 transition-all duration-300 hover:border-orange-500 hover:z-20 hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(249,115,22,0.4)] ${containerClass}`}
      style={{ clipPath: "polygon(0 0, 85% 0, 100% 10%, 100% 100%, 15% 100%, 0 90%)" }}
    >
      <div className="absolute inset-0 z-0 opacity-30 mix-blend-multiply pointer-events-none bg-[radial-gradient(circle,rgba(0,0,0,0.4)_1px,transparent_1px)] [background-size:4px_4px]" />

      <div className="absolute inset-0 overflow-hidden flex items-center justify-center bg-white/40 z-0">
         <img 
           src={artist.image} 
           alt={artist.name}
           className={`w-full h-full object-cover opacity-90 filter grayscale contrast-125 transition-all duration-700 group-hover:grayscale-0 ${imgScaleClass}`}
         />
         <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,transparent,transparent_2px,rgba(249,115,22,0.1)_2px,rgba(249,115,22,0.1)_4px)] opacity-50 pointer-events-none group-hover:opacity-20 transition-opacity duration-500" />
      </div>

      {/* DECREASED GRADIENT */}
      <div className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-slate-50/90 via-slate-50/30 to-transparent z-0 pointer-events-none" />

      <div className="absolute inset-0 z-10 flex flex-col justify-between p-3 sm:p-5 pointer-events-none">
          <div className="flex justify-between items-start flex-row-reverse">
              <span className="text-xl sm:text-3xl md:text-5xl font-black text-slate-800/60 drop-shadow-md group-hover:text-orange-500 transition-colors duration-300">{artist.kanji}</span>
              
              <div className="border-2 border-slate-800 px-1 md:px-2 py-0.5 md:py-1 bg-white/90 transition-colors duration-300 group-hover:bg-orange-500 group-hover:border-orange-500">
                  <div className="relative overflow-hidden h-[6px] sm:h-[10px] w-[35px] sm:w-[50px] md:w-[65px] flex items-center justify-center">
                      <span className="absolute text-[4px] md:text-[8px] font-mono text-slate-800 font-bold uppercase tracking-widest transition-transform duration-300 group-hover:-translate-y-full">HONOR</span>
                      <span className="absolute text-[4px] md:text-[8px] font-mono text-white font-black uppercase tracking-widest translate-y-full transition-transform duration-300 group-hover:translate-y-0">VIP.ART</span>
                  </div>
              </div>
          </div>

          <div className="relative text-right flex flex-col items-end w-full overflow-hidden">
              <h3 className="text-[13px] sm:text-[15px] md:text-[16px] font-black italic text-black uppercase leading-tight tracking-tighter whitespace-pre-wrap group-hover:-translate-x-1 transition-transform duration-300 border-r-4 md:border-r-[6px] border-slate-900 group-hover:border-orange-500 pr-2 sm:pr-3 py-1 drop-shadow-sm w-full">
                {nameParts[0]}
                {nameParts.length > 1 && (
                  <span className="hidden sm:inline">
                    {'\n'}{nameParts.slice(1).join('\n')}
                  </span>
                )}
              </h3>
              <div className="w-12 sm:w-20 h-[3px] sm:h-[5px] bg-slate-900 mt-1 transition-all duration-300 group-hover:w-full group-hover:bg-orange-500" />
          </div>
      </div>
      <div className="absolute inset-0 z-30 bg-gradient-to-tr from-orange-500/30 to-transparent translate-y-full transition-transform duration-500 ease-out mix-blend-overlay group-hover:translate-y-0 pointer-events-none" />
    </div>
  );
};


// --- SPONSOR CARD ---
const SponsorCard = ({ sponsor, containerClass }) => {
  const handleCardClick = () => {
    if (sponsor.websiteLink) window.open(sponsor.websiteLink, "_blank", "noopener,noreferrer");
    else if (sponsor.mapLink) window.open(sponsor.mapLink, "_blank", "noopener,noreferrer");
  };

  const nameParts = sponsor.name.split('\n');

  return (
    <div 
      onClick={handleCardClick}
      className={`sponsor-card-item opacity-0 group relative cursor-pointer bg-black/40 border border-white/20 transition-all duration-300 hover:border-white hover:z-20 hover:-translate-y-2 ${containerClass}`}
      style={{ clipPath: "polygon(10% 0, 100% 0, 100% 90%, 90% 100%, 0 100%, 0 10%)" }}
    >
      <div className="absolute inset-0 overflow-hidden flex items-center justify-center bg-black/20">
         <img 
           src={sponsor.image} 
           alt={sponsor.name}
           className="w-full h-full object-contain p-2 sm:p-4 md:p-6 opacity-60 grayscale transition-all duration-500 group-hover:opacity-100 group-hover:grayscale-0 group-hover:scale-110 scale-[1.3] group-hover:scale-[1.4]"
         />
         <div className="absolute inset-0 bg-[linear-gradient(transparent_50%,rgba(0,0,0,0.8)_50%)] bg-[length:100%_4px] opacity-40 pointer-events-none group-hover:opacity-10" />
      </div>

      {/* DECREASED GRADIENT */}
      <div className="absolute inset-x-0 bottom-0 h-[40%] bg-gradient-to-t from-slate-50/90 via-slate-50/30 to-transparent z-0 pointer-events-none" />

      <div className="absolute inset-0 z-10 flex flex-col justify-between p-2 sm:p-3 md:p-5 pointer-events-none">
          <div className="flex justify-between items-start">
              <span className="text-sm sm:text-2xl md:text-3xl font-black text-slate-800/60 group-hover:text-orange-500 transition-colors duration-300">{sponsor.kanji}</span>
              <div className="border border-white/30 px-1 md:px-2 py-0.5 md:py-1 bg-black/50 transition-colors duration-300 group-hover:border-orange-500 group-hover:bg-orange-500">
                  <div className="relative overflow-hidden h-[6px] sm:h-[10px] w-[30px] sm:w-[45px] md:w-[60px] flex items-center justify-center">
                      <span className="absolute text-[4px] md:text-[8px] font-mono text-slate-800 font-bold uppercase tracking-widest transition-transform duration-300 group-hover:-translate-y-full">SYS.LCK</span>
                      <span className="absolute text-[4px] md:text-[8px] font-mono text-white font-black uppercase tracking-widest translate-y-full transition-transform duration-300 group-hover:translate-y-0">SYS.UNL</span>
                  </div>
              </div>
          </div>
          <div className="relative">
              <div className="w-4 sm:w-8 h-[2px] sm:h-[3px] bg-slate-900 mb-1 md:mb-2 transition-all duration-300 group-hover:w-full group-hover:bg-orange-500 group-hover:shadow-none" />
              <h3 className="text-[13px] sm:text-[15px] md:text-[16px] font-black italic text-black uppercase leading-tight tracking-tight drop-shadow-sm group-hover:translate-x-2 transition-transform duration-300 whitespace-pre-wrap">
                {nameParts[0]}
                {nameParts.length > 1 && (
                  <span className="hidden sm:inline">
                    {'\n'}{nameParts.slice(1).join('\n')}
                  </span>
                )}
              </h3>
          </div>
      </div>
      <div className="absolute inset-0 z-30 bg-white translate-y-full transition-transform duration-300 ease-out mix-blend-overlay group-hover:translate-y-0 pointer-events-none opacity-20" />
    </div>
  );
};

const Sponsor = () => {
  const sectionRef = useRef(null);
  const containerRef = useRef(null);

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      gsap.utils.toArray(".section-title").forEach((title) => {
        gsap.fromTo(title,
          { y: -100, opacity: 0, scale: 2 },
          { y: 0, opacity: 1, scale: 1, duration: 1, ease: "expo.out", scrollTrigger: { trigger: title, start: "top 85%" } }
        );
      });

      gsap.set(".sponsor-card-item", { y: 60, opacity: 0, rotateX: 30 });
      gsap.set(".artist-card-item", { y: 60, opacity: 0, rotateX: -30 }); 

      ScrollTrigger.batch(".sponsor-card-item", {
        onEnter: batch => gsap.to(batch, { y: 0, opacity: 1, rotateX: 0, stagger: 0.05, duration: 0.6, ease: "power2.out", overwrite: true }),
        start: "top bottom", once: true 
      });

      ScrollTrigger.batch(".artist-card-item", {
        onEnter: batch => gsap.to(batch, { y: 0, opacity: 1, rotateX: 0, stagger: 0.05, duration: 0.6, ease: "power2.out", overwrite: true }),
        start: "top bottom", once: true 
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const sizeArtist = "w-[140px] h-[160px] sm:w-[220px] sm:h-[260px] md:w-[280px] md:h-[310px]";

  return (
    <section ref={sectionRef} id="sponsors" className="relative w-full min-h-screen bg-[#0a0a0a]/30 overflow-hidden flex flex-col items-center py-20 md:py-32">
      <div className="absolute inset-0 z-0 pointer-events-none opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent" />
      
      <div className="section-title relative z-20 text-center mb-16 md:mb-20 pointer-events-none select-none">
        <h2 className="text-3xl sm:text-5xl md:text-8xl font-black italic text-white uppercase tracking-tighter leading-none mix-blend-difference">SPONSORS</h2>
        <div className="w-full h-2 bg-white mt-2 skew-x-[-20deg]" />
      </div>

      <div ref={containerRef} className="relative z-10 w-full px-2 md:px-4 flex flex-col items-center gap-10 md:gap-16 pb-20">
        {SPONSOR_LAYOUT.map((row) => (
          <div key={row.id} className={row.rowClass}>
            {row.categories.map((category, catIndex) => (
              <div key={`${row.id}-cat-${catIndex}`} className={row.categoryWrapperClass}>
                <h3 className={row.headingClass}>{category.title}</h3>
                <div className={row.gridClass}>
                  {category.sponsors.map(sponsor => (
                    <SponsorCard key={sponsor.id} sponsor={sponsor} containerClass={row.cardClass} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="section-title relative z-20 text-center mt-20 md:mt-32 mb-10 md:mb-16 pointer-events-none select-none">
        <h2 className="text-3xl sm:text-5xl md:text-7xl font-black italic text-white uppercase tracking-tighter leading-none mix-blend-difference">ARTIST OF HONOR</h2>
        <div className="w-full h-1 md:h-2 bg-white mt-2 skew-x-[-20deg]" />
      </div>

      <div className="relative z-10 w-full px-2 md:px-4 flex flex-wrap justify-center gap-4 md:gap-8 pb-32">
        {ARTISTS_DATA.map(artist => (
          <ArtistCard key={artist.id} artist={artist} containerClass={sizeArtist} />
        ))}
      </div>

    </section>
  );
};

export default Sponsor;