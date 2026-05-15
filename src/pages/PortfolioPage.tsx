import { motion, AnimatePresence } from "motion/react";
import React, { useState, useCallback, useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { PORTFOLIO_CATEGORIES, PORTFOLIO_DATA } from "../constants";

export default function PortfolioPage() {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const mobileScrollRef = useRef<HTMLDivElement>(null);
  const carouselSectionRef = useRef<HTMLDivElement>(null);

  const colors = [
    "#9BA898", // Sage
    "#8E6E5D", // Rust
    "#A68B7C", // Adobe
    "#C7B5A7", // Terracotta
    "#D6CDC2", // Warm Grey
    "#74605A", // Taupe
    "#AF2D2D", // Deep Red
    "#D35400", // Burnt Orange
    "#5D6D7E", // Steel
    "#2E4053", // Dark
  ];

  const handleSelection = useCallback((index: number) => {
    setActiveIndex(index);
    if (mobileScrollRef.current) {
      const cardWidth = mobileScrollRef.current.offsetWidth;
      mobileScrollRef.current.scrollTo({
        left: index * cardWidth,
        behavior: "smooth"
      });
    }

    // Scroll the carousel section into center frame on mobile selection
    // Accounting for the sticky navbar height (h-24 = 96px)
    if (window.innerWidth < 768 && carouselSectionRef.current) {
      const navbarHeight = 96;
      const viewportHeight = window.innerHeight;
      const elementRect = carouselSectionRef.current.getBoundingClientRect();
      const elementTop = elementRect.top + window.scrollY;
      const elementHeight = elementRect.height;
      
      const targetScroll = elementTop + (elementHeight / 2) - ((viewportHeight + navbarHeight) / 2);
      
      window.scrollTo({
        top: targetScroll,
        behavior: 'smooth'
      });
    }
  }, []);

  const handleMobileScroll = () => {
    if (mobileScrollRef.current) {
      const { scrollLeft, offsetWidth } = mobileScrollRef.current;
      const index = Math.round(scrollLeft / offsetWidth);
      if (index !== activeIndex) {
        setActiveIndex(index);
      }
    }
  };

  const handlePrev = useCallback(() => {
    const n = PORTFOLIO_CATEGORIES.length;
    setActiveIndex(prev => (prev - 1 + n) % n);
  }, []);

  const handleNext = useCallback(() => {
    const n = PORTFOLIO_CATEGORIES.length;
    setActiveIndex(prev => (prev + 1) % n);
  }, []);

  return (
    <div 
      className="flex flex-col items-center pt-10 pb-20 px-8 max-w-[1200px] mx-auto w-full min-h-screen overflow-hidden"
    >
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-serif text-4xl md:text-5xl mb-12"
      >
        Portfolio
      </motion.h1>

      {/* Categories Navigation */}
      <div className="flex flex-col items-center gap-y-10 md:gap-y-8 mb-12 z-10 relative">
        <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-6 md:gap-x-10 max-w-4xl">
          {PORTFOLIO_CATEGORIES.slice(0, 7).map((cat, idx) => (
            <React.Fragment key={cat}>
              <button
                onClick={() => handleSelection(idx)}
                className={`text-[10px] tracking-widest uppercase transition-all pb-1 cursor-pointer whitespace-nowrap px-2 md:px-0 ${
                  activeIndex === idx 
                    ? "text-taupe-accent border-b border-taupe-accent" 
                    : "text-gray-400 hover:text-text-main"
                }`}
              >
                {cat}
              </button>
              {idx < 6 && (
                <div className="w-1 h-1 rounded-full bg-black/20 hidden md:block mx-1" />
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="flex flex-col items-center gap-y-4">
          <div className="flex flex-col items-center mb-1">
            <h3 className="text-sm font-sans tracking-[0.3em] uppercase text-taupe-accent/80 font-medium border-b border-taupe-accent/20 pb-1 px-4">
              Limited Bookings
            </h3>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-x-6 md:gap-x-12">
            {PORTFOLIO_CATEGORIES.slice(7).map((cat, idx) => {
              const actualIdx = idx + 7;
              return (
                <React.Fragment key={cat}>
                  <button
                    onClick={() => handleSelection(actualIdx)}
                    className={`text-[10px] tracking-widest uppercase transition-all pb-1 cursor-pointer whitespace-nowrap ${
                      activeIndex === actualIdx 
                        ? "text-taupe-accent border-b border-taupe-accent" 
                        : "text-gray-400 hover:text-text-main"
                    }`}
                  >
                    {cat}
                  </button>
                  {idx < (PORTFOLIO_CATEGORIES.length - 7) - 1 && (
                    <div className="w-1.5 h-1.5 rounded-full bg-black/70 hidden md:block" />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </div>

      {/* Vertical Rotating Stack Carousel SECTION */}
      <div ref={carouselSectionRef} className="w-full relative min-h-[550px]">
        
        {/* Navigation Arrows - Desktop Only */}
        <button 
          onClick={handlePrev}
          className="hidden md:flex absolute left-0 -left-4 top-1/2 -translate-y-1/2 z-30 p-4 text-taupe-accent hover:scale-110 transition-transform bg-white/20 hover:bg-white/40 rounded-full backdrop-blur-sm"
          aria-label="Previous category"
        >
          <ChevronLeft size={32} strokeWidth={1.5} />
        </button>

        <button 
          onClick={handleNext}
          className="hidden md:flex absolute right-0 -right-4 top-1/2 -translate-y-1/2 z-30 p-4 text-taupe-accent hover:scale-110 transition-transform bg-white/20 hover:bg-white/40 rounded-full backdrop-blur-sm"
          aria-label="Next category"
        >
          <ChevronRight size={32} strokeWidth={1.5} />
        </button>

        {/* MOBILE VERSION: Horizontal Scroll */}
        <div 
          ref={mobileScrollRef}
          onScroll={handleMobileScroll}
          className="md:hidden flex overflow-x-auto snap-x snap-mandatory no-scrollbar w-screen -mx-8 px-8 items-center h-[550px]"
        >
          {PORTFOLIO_CATEGORIES.map((cat, idx) => (
            <div 
              key={`mobile-${cat}`}
              className="min-w-full h-full flex items-center justify-center snap-center px-4"
              onClick={() => {
                const slug = cat.toLowerCase().replace(/[ &]/g, "-").replace(/-+/g, "-");
                navigate(`/portfolio/${slug}`);
              }}
            >
              <div 
                className="w-full h-[520px] rounded-[32px] overflow-hidden shadow-2xl flex flex-col"
                style={{ backgroundColor: colors[idx % colors.length] }}
              >
                <div className="h-2/3 w-full relative">
                  <img src={PORTFOLIO_DATA[cat]?.image} alt={cat} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 p-8 text-white flex flex-col justify-center">
                  <h4 className="font-serif text-2xl mb-2 text-white">
                    {cat}
                  </h4>
                  <p className="italic font-serif text-xs leading-relaxed text-white/90 mb-6 line-clamp-3">
                    {PORTFOLIO_DATA[cat]?.description}
                  </p>
                  <button className="text-[10px] uppercase tracking-widest border-b border-white/40 pb-1 hover:border-white transition-all w-fit">
                    view photos —&gt;
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* DESKTOP VERSION: 3D Stack */}
        <div 
          ref={containerRef}
          className="hidden md:flex relative w-full h-[550px] items-center justify-center perspective-[1000px] group/container z-0"
        >
          <div className="absolute inset-0 flex items-center justify-center">
             <AnimatePresence initial={false}>
            {PORTFOLIO_CATEGORIES.map((cat, idx) => {
              const n = PORTFOLIO_CATEGORIES.length;
              let distance = idx - activeIndex;
              
              if (distance > n / 2) distance -= n;
              if (distance < -n / 2) distance += n;

              if (Math.abs(distance) > 5) return null;

              const isActive = idx === activeIndex;

              let x = 0;
              let scale = 1;
              let opacity = 1;
              let zIndex = 20 - Math.abs(distance);

              if (isActive) {
                x = 0;
                scale = 1;
                opacity = 1;
              } else {
                const baseOffset = 100; 
                const secondaryOffset = 60;
                x = (baseOffset + (Math.abs(distance) - 1) * secondaryOffset) * (distance > 0 ? 1 : -1);
                
                scale = Math.max(0.7, 1 - Math.abs(distance) * 0.05);
                opacity = Math.abs(distance) > 2 ? 0 : 1 - Math.abs(distance) * 0.3;
              }

              return (
                <motion.div
                  key={cat}
                  initial={false}
                  animate={{ 
                    x, 
                    scale, 
                    opacity: opacity > 0 ? opacity : 0,
                    zIndex,
                    rotateY: isActive ? 0 : (distance > 0 ? -10 : 10)
                  }}
                  transition={{ 
                    type: "spring", 
                    stiffness: 260, 
                    damping: 26 
                  }}
                  className={`absolute w-full max-w-4xl rounded-[32px] overflow-hidden shadow-2xl cursor-pointer preserve-3d transition-shadow hover:shadow-taupe-accent/10`}
                  style={{ 
                    backgroundColor: colors[idx % colors.length],
                    height: '520px',
                    transformStyle: 'preserve-3d',
                    pointerEvents: Math.abs(distance) > 2 ? 'none' : 'auto'
                  }}
                  onClick={() => {
                    if (isActive) {
                      const slug = cat.toLowerCase().replace(/[ &]/g, "-").replace(/-+/g, "-");
                      navigate(`/portfolio/${slug}`);
                    } else {
                      handleSelection(idx);
                    }
                  }}
                >
                  <AnimatePresence mode="wait">
                    {isActive ? (
                      <motion.div 
                        key="active-content"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col md:flex-row gap-8 md:gap-12 items-center p-8 md:p-16 h-full w-full"
                      >
                        {/* Text Content */}
                        <div className="flex-1 text-white flex flex-col justify-center h-full text-left">
                          <h4 className="font-serif text-2xl mb-8 tracking-wide text-white">
                            {cat}
                          </h4>
                          <div className="max-w-xs">
                            <p className="italic font-serif text-sm md:text-base leading-relaxed text-white/90">
                              {PORTFOLIO_DATA[cat]?.description}
                            </p>
                            <button className="mt-8 text-[10px] uppercase tracking-widest border-b border-white/40 pb-1 hover:border-white transition-all w-fit">
                              view photos —&gt;
                            </button>
                          </div>
                        </div>

                        {/* Featured Image */}
                        <div className="flex-1 w-full aspect-square md:aspect-auto md:h-full relative overflow-hidden rounded-2xl group">
                          <motion.img
                            initial={{ scale: 1.1, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 1 }}
                            src={PORTFOLIO_DATA[cat]?.image}
                            alt={cat}
                            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                          />
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div 
                        key="inactive-label"
                        className="w-full h-full flex flex-col items-center justify-start py-12 px-12 bg-black/5 hover:bg-black/0 transition-colors"
                      >
                         <span className="text-white/40 text-[10px] tracking-[0.3em] font-serif uppercase">
                            {cat}
                         </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  </div>
);
}
