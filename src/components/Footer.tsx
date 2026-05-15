import React, { useState } from "react";
import { Instagram, Facebook, Phone, Mail, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const [activePopup, setActivePopup] = useState<"phone" | "email" | null>(null);
  const [showCopyFeedback, setShowCopyFeedback] = useState(false);

  const phoneNumber = "(818) 618-3615";
  const emailAddress = "rsleder@msn.com";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress);
      setShowCopyFeedback(true);
      setTimeout(() => {
        setShowCopyFeedback(false);
        setActivePopup(null);
      }, 1500);
    } catch (err) {
      console.error("Failed to copy!", err);
    }
  };

  const handleCall = () => {
    window.location.href = `tel:${phoneNumber.replace(/\D/g, "")}`;
    setActivePopup(null);
  };

  return (
    <footer id="main-footer" className="bg-linen-white border-t border-soft-beige w-full mt-auto relative">
      <div className="grid grid-cols-1 md:grid-cols-3 items-center w-full px-8 md:px-16 py-8 gap-8">
        {/* Left: Social Icons */}
        <div className="flex justify-center md:justify-start space-x-2">
          <a
            href="https://www.facebook.com/rebeccaduffieldphotography/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-taupe-accent transition-colors p-3 inline-flex items-center justify-center"
            aria-label="Facebook"
          >
            <Facebook size={24} strokeWidth={1.5} />
          </a>
          <a
            href="https://www.instagram.com/rebeccaduffieldphotography/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-taupe-accent transition-colors p-3 inline-flex items-center justify-center"
            aria-label="Instagram"
          >
            <Instagram size={24} strokeWidth={1.5} />
          </a>
        </div>

        {/* Center: Contact Info */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
          <button
            onClick={() => setActivePopup("phone")}
            className="flex items-center gap-2 text-gray-400 hover:text-taupe-accent transition-colors font-sans text-[13px] uppercase tracking-widest whitespace-nowrap"
          >
            <Phone size={18} strokeWidth={1.5} />
            {phoneNumber}
          </button>
          <button
            onClick={() => setActivePopup("email")}
            className="flex items-center gap-2 text-gray-400 hover:text-taupe-accent transition-colors font-sans text-[13px] uppercase tracking-widest whitespace-nowrap"
          >
            <Mail size={18} strokeWidth={1.5} />
            {emailAddress}
          </button>
        </div>

        {/* Right: Copyright */}
        <div className="flex justify-center md:justify-end">
          <span className="font-sans text-[10px] uppercase tracking-widest text-gray-400 text-center md:text-right">
            © {currentYear} Rebecca Duffield Photography
          </span>
        </div>
      </div>

      {/* Popups */}
      <AnimatePresence>
        {activePopup && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActivePopup(null)}
              className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white p-8 md:p-10 shadow-2xl max-w-sm w-full rounded-2xl flex flex-col items-center text-center"
            >
              <button 
                onClick={() => setActivePopup(null)}
                className="absolute top-4 right-4 text-gray-300 hover:text-taupe-accent transition-colors"
              >
                <X size={20} />
              </button>

              <div className="w-12 h-12 bg-linen-white rounded-full flex items-center justify-center mb-6 text-taupe-accent">
                {activePopup === "phone" ? <Phone size={24} /> : <Mail size={24} />}
              </div>

              <h3 className="font-serif text-xl mb-2 text-on-surface">
                {activePopup === "phone" ? "Call Request" : "Email Request"}
              </h3>
              <p className="font-sans text-[11px] uppercase tracking-wider text-gray-400 mb-8">
                {activePopup === "phone" ? phoneNumber : emailAddress}
              </p>

              <div className="flex flex-col gap-3 w-full">
                {activePopup === "phone" ? (
                  <button
                    onClick={handleCall}
                    className="w-full py-4 bg-taupe-accent text-white hover:bg-taupe-accent/90 transition-colors text-[10px] uppercase tracking-[0.2em] font-medium"
                  >
                    Call Now
                  </button>
                ) : (
                  <button
                    onClick={handleCopyEmail}
                    disabled={showCopyFeedback}
                    className="w-full py-4 bg-taupe-accent text-white hover:bg-taupe-accent/90 transition-colors text-[10px] uppercase tracking-[0.2em] font-medium disabled:bg-green-600 disabled:opacity-100"
                  >
                    {showCopyFeedback ? "Email Copied!" : "Copy Email Address"}
                  </button>
                )}
                <button
                  onClick={() => setActivePopup(null)}
                  className="w-full py-4 border border-soft-beige text-gray-400 hover:bg-linen-white transition-colors text-[10px] uppercase tracking-[0.2em] font-medium"
                >
                  Cancel
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </footer>
  );
}
