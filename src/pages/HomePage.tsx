import { motion } from "motion/react";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-12 pt-12 pb-24 px-8 max-w-[1376px] mx-auto w-full items-center">
      {/* Text-based Hero Section */}
      <section className="w-full pt-10 pb-20 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-3xl"
        >
          <span className="font-sans text-[10px] uppercase tracking-[0.4em] text-gray-400 mb-6 block">
            lifestyle & newborn photography
          </span>
          <h2 className="font-serif text-5xl md:text-7xl text-text-main leading-tight mb-8">
            Capturing the <br />
            <span className="italic text-taupe-accent font-normal">quiet beauty</span> of <br />
            everyday moments
          </h2>
          <p className="font-sans text-sm tracking-widest text-gray-500 uppercase max-w-lg mx-auto leading-relaxed">
            Preserving honest connections and timeless emotions through an ethereal, editorial lens.
          </p>
        </motion.div>
      </section>

      {/* Philosophy Section */}
      <section className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-16 py-20 border-t border-soft-beige">
        <div className="flex flex-col gap-4">
          <h3 className="font-serif text-2xl">The Philosophy</h3>
          <p className="font-light text-on-surface-variant leading-relaxed">
            I believe that the most beautiful moments are the honest ones. My approach to photography is rooted in a desire to document genuine connection, quiet joy, and the fleeting beauty of the present.
          </p>
        </div>
        <div className="flex flex-col gap-4">
          <h3 className="font-serif text-2xl">The Experience</h3>
          <p className="font-light text-on-surface-variant leading-relaxed">
            With a focus on natural light and minimalist aesthetics, I strive to create imagery that feels both intimate and timeless, allowing your unique story to remain the focal point.
          </p>
        </div>
      </section>
    </div>
  );
}
