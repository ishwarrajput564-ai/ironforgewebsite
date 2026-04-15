import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Gift, ArrowRight } from 'lucide-react';

export default function FreeTrialPopup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      const hasSeenPopup = localStorage.getItem('hasSeenPopup');
      if (!hasSeenPopup) {
        setIsOpen(true);
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const closePopup = () => {
    setIsOpen(false);
    localStorage.setItem('hasSeenPopup', 'true');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closePopup}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-2xl bg-brand-black border border-brand-red overflow-hidden flex flex-col md:flex-row"
          >
            <button
              onClick={closePopup}
              className="absolute top-4 right-4 z-20 text-white/50 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="w-full md:w-1/2 relative h-48 md:h-auto">
              <img
                src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=800&auto=format&fit=crop"
                alt="Gym"
                className="w-full h-full object-cover grayscale"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-brand-red/40 mix-blend-multiply" />
              <div className="absolute inset-0 flex items-center justify-center">
                <Gift className="w-20 h-20 text-white opacity-50" />
              </div>
            </div>

            <div className="w-full md:w-1/2 p-10 flex flex-col justify-center">
              <span className="text-brand-red font-bold uppercase tracking-[0.2em] text-xs mb-2">Exclusive Offer</span>
              <h2 className="text-4xl mb-4 leading-tight">YOUR FIRST <br />WORKOUT IS <br /><span className="text-brand-red">ON US.</span></h2>
              <p className="text-gray-400 text-sm mb-8">
                Claim your free 3-day pass today and experience the Iron Forge difference. No commitment required.
              </p>
              
              <a
                href="#contact"
                onClick={closePopup}
                className="bg-brand-red hover:bg-red-700 text-white py-4 px-6 font-display text-xl tracking-wide flex items-center justify-center gap-2 transition-all hover:scale-105"
              >
                CLAIM MY PASS
                <ArrowRight className="w-5 h-5" />
              </a>
              
              <button
                onClick={closePopup}
                className="mt-4 text-[10px] text-gray-500 uppercase tracking-widest hover:text-white transition-colors"
              >
                No thanks, I'll pay full price
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
