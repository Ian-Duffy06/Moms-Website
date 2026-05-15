import { motion } from "motion/react";
import { Link } from "react-router-dom";

export default function AboutPage() {
  return (
    <div className="flex flex-col items-center py-20 px-8 max-w-[1200px] mx-auto w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative aspect-[3/4] overflow-hidden border border-soft-beige"
        >
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDRYtEOyQii9dhB0jGN9SiWbB4bn4jCO3vA8qmSa6ioJY9adGaUFXlciX7dHlnkWGgd8BGNHePVh1WfMg_nNKK5k3aPJfwR0ml9i6H-f1ZzS6oMZ1Suo331qPwSDMqdQNZkEAkXpT-MPqCbUGDzFQUoOzW2h2eG5BZZ-_7wtGR_ZN__jloWMfsnlJcO7EEV9zzn6vatujryYSYyFuoxfNlFTeefC7lG6a2yJEPQJg-DzBC7DDBtKlr0oMFQOr3qggnsJuyffXhBOOc"
            alt="Rebecca Duffield"
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="flex flex-col gap-6"
        >
          <span className="font-sans text-[10px] uppercase tracking-[0.2em] text-gray-400">The Story</span>
          <h1 className="font-serif text-4xl md:text-5xl leading-tight">
            Capturing light, <br />
            <span className="italic text-taupe-accent font-normal">preserving life.</span>
          </h1>
          <div className="font-body-lg text-body-lg flex flex-col gap-6 text-on-surface-variant font-light leading-relaxed">
            <p>
              I believe that the most beautiful moments are the honest ones. My approach to photography is rooted in a desire to document genuine connection, quiet joy, and the fleeting beauty of the present.
            </p>
            <p>
              Drawing inspiration from natural light and the raw emotions of everyday life, I strive to create imagery that feels both intimate and timeless. Whether it's a quiet morning with a newborn or the chaotic laughter of a family gathering, my goal is to weave a visual narrative that resonates deeply.
            </p>
            <p>
              With a background in fine art and a love for minimalist aesthetics, I focus on keeping the frame uncluttered, allowing your unique story to remain the focal point. Let's create something beautiful together.
            </p>
          </div>
          <div className="pt-8 items-start">
            <Link
              to="/book"
              className="px-10 py-4 border border-taupe-accent text-taupe-accent font-sans text-xs uppercase tracking-widest hover:bg-taupe-accent/10 transition-all shadow-sm active:scale-95"
            >
              Inquire About a Session
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
