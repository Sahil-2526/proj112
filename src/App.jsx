import React, {
  useState,
  useLayoutEffect,
  useEffect,
  useRef,
  useCallback,
  Suspense,
} from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useLocation,
  useNavigate,
  Navigate,
} from "react-router-dom";
import { gsap } from "gsap";

// Main Landing Sections
import Navbar from "./NewPagesComponent/Navbar.jsx";
import Gatekeeper from "./NewPagesComponent/Gatekeeper.jsx";
import MangaMenu from "./NewPagesComponent/Menu.jsx";
import Home from "./NewPagesComponent/Home.jsx";
import Footer from "./NewPagesComponent/Footer.jsx";
// import Timeline from "./NewPagesComponent/Timeline.jsx";

// Separate Pages
import EventPage from "./OtherPages/EventPage.jsx";

import NotFound from "./NewPagesComponent/NotFound.jsx";

// Lazy Load for performance
const ComingSoon = React.lazy(
  () => import("./NewPagesComponent/Comingsoon.jsx"),
);

const About = React.lazy(() => import("./NewPagesComponent/About.jsx"));
const Event = React.lazy(() => import("./NewPagesComponent/Event.jsx"));
// const TimelinePage = React.lazy(() => import("./NewPagesComponent/Timeline.jsx"));
const People = React.lazy(() => import("./NewPagesComponent/People.jsx"));
const Sponsors = React.lazy(() => import("./NewPagesComponent/Sponsors.jsx"));

import backgroundImage from "./assets/black_clover.jpeg";

// ==========================================
// MAIN LANDING COMPONENT
// ==========================================
const MainLanding = ({
  gatePassed,
  handleSelect,
  imageLoaded,
  setImageLoaded,
  mainContentRef,
}) => {
  const location = useLocation();
  const navigate = useNavigate();

  useLayoutEffect(() => {
    if (!gatePassed) return;

    let ctx = gsap.context(() => {
      const revealContent = () => {
        gsap.to(mainContentRef.current, {
          opacity: 1,
          visibility: "visible",
          duration: 0.8,
          ease: "power2.out",
        });

        const pendingScroll = sessionStorage.getItem("pendingScroll");
        if (pendingScroll) {
          setTimeout(() => {
            document
              .getElementById(pendingScroll)
              ?.scrollIntoView({ behavior: "smooth" });
            sessionStorage.removeItem("pendingScroll");
          }, 200);
        }
      };

      const img = new Image();
      img.src = backgroundImage;

      if (img.complete) {
        setImageLoaded(true);
        revealContent();
      } else {
        img.onload = () => {
          setImageLoaded(true);
          revealContent();
        };
      }
    });

    return () => ctx.revert();
  }, [gatePassed, location.pathname, setImageLoaded, mainContentRef]);

  // Intercept the Gatekeeper selection
  const handleGateChoice = (mode) => {
    if (mode === "3d") {
      navigate("/ComingSoon");
    } else {
      handleSelect(mode);
    }
  };

  if (!gatePassed) return <Gatekeeper onSelect={handleGateChoice} />;

  return (
    <div className="relative w-full min-h-screen bg-black overflow-x-hidden selection:bg-yellow-500 selection:text-black font-['Orbitron']">
      {/* GLOBAL BACKGROUND */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div
          // UPDATED: Removed 'bg-fixed'. Relies on the parent 'fixed inset-0' to hold position.
          // This is generally more stable across browsers for a static wallpaper feel.
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000"
          style={{
            backgroundImage: `url(${backgroundImage})`,
            opacity: imageLoaded ? 0.6 : 0,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/90" />
      </div>

      <div
        ref={mainContentRef}
        className="relative z-10 opacity-0 invisible w-full"
      >
        <Navbar />

        {/* HOME SECTION */}
        <section
          id="home"
          className="w-full h-auto md:h-screen flex items-center justify-center pt-24 pb-0 md:py-0"
        >
          <Home />
        </section>

        <Suspense
          fallback={
            <div className="py-20 text-center text-white/20 uppercase tracking-widest animate-pulse">
              Initializing Node...
            </div>
          }
        >
          {/* ABOUT SECTION */}
          <section
            id="about"
            className="w-full h-auto md:h-screen flex items-center justify-center pt-0 pb-0 md:py-0"
          >
            <About />
          </section>

          {/* EVENT SECTION */}
          <section
            id="event"
            className="w-full h-auto py-0 -mt-20 md:mt-0 md:mb-0 md:py-0"
          >
            <Event />

          {/* <section
            id="timeline"
            className="w-full h-auto py-0 -mt-20 md:mt-0 md:mb-0 md:py-0"
          >
            <TimelinePage />
          </section> */}

          </section>

          {/* PEOPLE SECTION */}
          <section
            id="people"
            className="w-full h-auto py-4 mt-20 md:mt-30 md:py-0"
          >
            <People />
          </section>

          {/* SPONSORS SECTION */}
          <section id="sponsors" className="w-full h-auto pt-0 pb-10 md:py-0">
            <Sponsors />
          </section>

          <Footer />
        </Suspense>
      </div>
    </div>
  );
};

// ==========================================
// ROOT APP COMPONENT
// ==========================================
function App() {
  const [gatePassed, setGatePassed] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const mainContentRef = useRef(null);

  const handleSelect = useCallback((mode) => {
    if (mode === "2d") {
      setGatePassed(true);
    }
  }, []);

  return (
    <Router>
      <MangaMenu />
      <Routes>
        <Route
          path="/"
          element={
            <MainLanding
              gatePassed={gatePassed}
              handleSelect={handleSelect}
              imageLoaded={imageLoaded}
              setImageLoaded={setImageLoaded}
              mainContentRef={mainContentRef}
            />
          }
        />

        {/* MAIN EVENT PAGE */}
        <Route path="/EventPage" element={<EventPage />} />

        {/* MISSING: INDIVIDUAL EVENT ROUTES */}
        {/* These links are generated in EventPage.jsx. We redirect them to ComingSoon for now. */}
        <Route
          path="/events/:eventId"
          element={
            <Suspense fallback={<div className="bg-black h-screen" />}>
              <ComingSoon />
            </Suspense>
          }
        />

        {/* MISSING: PEOPLE PAGE ROUTE */}
        {/* Linked from the 'Explore More' button in People.jsx */}
        <Route
          path="/PeoplePage"
          element={
            <Suspense fallback={<div className="bg-black h-screen" />}>
              <ComingSoon />
            </Suspense>
          }
        />

        {/* COMING SOON PAGE */}
        <Route
          path="/ComingSoon"
          element={
            <Suspense
              fallback={
                <div className="h-screen w-screen bg-black flex items-center justify-center text-white">
                  LOADING SEAL...
                </div>
              }
            >
              <ComingSoon />
            </Suspense>
          }
        />

        {/* FALLBACK: REDIRECT UNKNOWN ROUTES TO HOME */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;