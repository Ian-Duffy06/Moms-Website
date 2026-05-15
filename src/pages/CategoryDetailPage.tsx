import React from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ChevronLeft } from "lucide-react";
import { PORTFOLIO_DATA } from "../constants";

export default function CategoryDetailPage() {
  const { categorySlug } = useParams<{ categorySlug: string }>();

  // Find the original category name from the slug
  const categoryName = Object.keys(PORTFOLIO_DATA).find(
    (key) => key.toLowerCase().replace(/[ &]/g, "-").replace(/-+/g, "-") === categorySlug
  );

  const data = categoryName ? PORTFOLIO_DATA[categoryName] : null;

  if (!data) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen pt-20">
        <h1 className="text-2xl font-serif">Gallery Not Found</h1>
        <Link to="/portfolio" className="mt-4 text-taupe-accent border-b border-taupe-accent hover:text-black transition-colors">
          Return to Portfolio
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[1200px] mx-auto px-8 pt-10 pb-32 flex flex-col items-center">
      <div className="w-full flex justify-start mb-12">
        <Link 
          to="/portfolio" 
          className="flex items-center gap-2 text-gray-400 hover:text-taupe-accent transition-colors group"
        >
          <ChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="text-[10px] uppercase tracking-[0.3em] font-sans">Back to Portfolio</span>
        </Link>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center text-center max-w-2xl mb-20"
      >
        <h1 className="font-serif text-3xl md:text-5xl mb-6 tracking-wide uppercase">
          {categoryName}
        </h1>
        <p className="font-serif italic text-base md:text-lg text-gray-600 leading-relaxed">
          {data.description}
        </p>
      </motion.div>

      <div className="w-full grid grid-cols-1 gap-12">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="w-full aspect-[4/5] md:aspect-video overflow-hidden rounded-2xl shadow-xl"
        >
          <img 
            src={data.image} 
            alt={categoryName}
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>

      <div className="mt-32 text-center">
        <p className="text-gray-400 font-sans text-[10px] uppercase tracking-[0.4em] mb-12">
          CURATING MOMENTS THAT LAST FOREVER
        </p>
        <Link 
          to="/book" 
          className="px-12 py-4 border border-taupe-accent text-taupe-accent hover:bg-taupe-accent hover:text-white transition-all text-sm tracking-widest uppercase"
        >
          Inquire Now
        </Link>
      </div>
    </div>
  );
}
