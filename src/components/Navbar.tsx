import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  // Close menu when location changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "About", path: "/about" },
    { name: "Rates", path: "/rates" },
  ];

  return (
    <header id="main-header" className="w-full bg-nav-bg sticky top-0 z-50 shadow-sm">
      <div className="w-full px-8 md:px-16 h-24 flex items-center justify-between">
        <Link to="/" className="flex flex-col items-center group relative z-[60]">
          <h1 className="font-script text-4xl leading-none text-text-main tracking-normal transition-opacity group-hover:opacity-80">
            rebecca duffield
          </h1>
          <span className="font-sans text-[10px] uppercase tracking-[0.4em] mt-1 text-text-main">
            photography
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-12 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm tracking-widest uppercase hover:text-gray-600 transition-colors ${
                location.pathname === link.path ? "border-b border-taupe-accent pb-1" : ""
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/book"
            className="text-sm tracking-widest uppercase border border-taupe-accent text-taupe-accent px-6 py-2 rounded hover:bg-taupe-accent/10 transition-all font-sans"
          >
            Book now
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden z-[60] text-text-main p-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X size={28} strokeWidth={1.5} /> : <Menu size={28} strokeWidth={1.5} />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-nav-bg z-50 flex flex-col items-center justify-center pt-24"
          >
            <nav className="flex flex-col items-center gap-10">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    to={link.path}
                    className={`text-2xl tracking-[0.2em] uppercase font-serif ${
                      location.pathname === link.path ? "text-taupe-accent" : "text-text-main"
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.1 }}
                className="mt-4"
              >
                <Link
                  to="/book"
                  className="text-lg tracking-widest uppercase border border-taupe-accent text-taupe-accent px-10 py-4 hover:bg-taupe-accent/10 transition-all font-sans"
                >
                  Book now
                </Link>
              </motion.div>
            </nav>
            

          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
