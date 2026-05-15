import { motion, AnimatePresence } from "motion/react";
import React, { useState } from "react";

interface PricingOption {
  label: string;
  price: string;
}

interface Package {
  title: string;
  options: PricingOption[];
  features: string[];
}

const ServiceCard: React.FC<{ pkg: Package; index: number }> = ({ pkg, index }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="bg-linen-white p-8 md:p-12 flex flex-col items-center text-center border border-soft-beige h-full"
    >
      <h2 className="font-serif text-2xl tracking-widest uppercase mb-4">{pkg.title}</h2>
      <div className="mb-6 min-h-[4rem] flex flex-col justify-center gap-3">
        {pkg.options.map((opt, i) => (
          <div key={i} className="flex flex-wrap items-baseline justify-center gap-x-2 gap-y-1 text-[#333333] max-w-[280px] mx-auto">
            <span className="font-sans font-light text-[10px] md:text-[11px] uppercase tracking-widest">{opt.label}</span>
            <span className="font-serif font-bold text-base whitespace-nowrap">{opt.price}</span>
          </div>
        ))}
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden w-full flex flex-col items-center"
          >
            <ul className="flex flex-col gap-4 text-xs font-light text-on-surface-variant mb-8 pt-6 border-t border-soft-beige/50 w-full">
              {pkg.features.map((feat, idx) => (
                <li key={idx} className="flex items-center gap-3 text-left">
                  <span className="w-1 h-1 bg-taupe-accent rounded-full shrink-0" />
                  {feat.includes("Clients receive") ? (
                    <span>
                      Clients receive an online gallery with <span className="font-bold">all</span> edited photos
                    </span>
                  ) : feat}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="mt-auto text-[10px] uppercase tracking-[0.2em] text-gray-400 hover:text-taupe-accent transition-colors font-medium border-b border-transparent hover:border-taupe-accent pb-0.5"
      >
        {isExpanded ? "Close Details" : "See Details"}
      </button>
    </motion.div>
  );
};

export default function RatesPage() {
  const packages: Package[] = [
    {
      title: "FAMILY SESSION",
      options: [
        { label: "Single Family", price: "$225" },
        { label: "Extended Family Session", price: "$425" }
      ],
      features: [
        "Clients receive an online gallery with all edited photos"
      ]
    },
    {
      title: "BEACH SESSION",
      options: [
        { label: "Family Session", price: "$350" },
        { label: "Extended Beach Session", price: "$550" }
      ],
      features: [
        "Clients receive an online gallery with all edited photos"
      ]
    },
    {
      title: "IN HOME NEWBORN SESSION",
      options: [
        { label: "Newborn Only", price: "$275" },
        { label: "Newborn + Family", price: "$350" }
      ],
      features: [
        "Sessions usually last 2+ hours",
        "Clients receive an online gallery with all edited photos"
      ]
    },
    {
      title: "BABY & BRIDAL SHOWERS",
      options: [
        { label: "2 hour event", price: "$350" },
        { label: "Each additional hour", price: "$125" }
      ],
      features: [
        "An additional travel fee may apply",
        "Custom pricing for events with 75+ guests",
        "Clients receive an online gallery with all edited photos"
      ]
    },
    {
      title: "KIDS BIRTHDAY PARTY",
      options: [
        { label: "2 hour party", price: "$300" },
        { label: "Each additional hour", price: "$100" }
      ],
      features: [
        "An additional travel fee may apply",
        "Custom pricing for events with 50+ guests",
        "Clients receive an online gallery with all edited photos"
      ]
    }
  ];

  return (
    <div className="flex flex-col items-center py-20 px-8 max-w-[1400px] mx-auto w-full">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-serif text-5xl mb-20 text-center uppercase tracking-widest"
      >
        Investment
      </motion.h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full">
        {packages.map((pkg, i) => (
          <ServiceCard key={i} pkg={pkg} index={i} />
        ))}
      </div>
    </div>
  );
}
