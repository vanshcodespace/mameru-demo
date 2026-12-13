import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Volume2, VolumeX } from 'lucide-react';

export function FloatingControls({ isMusicPlaying, onToggleMusic, showScrollTop }) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    if (!showScrollTop) {
      setShowTop(false);
      return;
    }
    const onScroll = () => {
      setShowTop(window.scrollY > 360);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [showScrollTop]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5">
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 10 }}
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
            className="w-11 h-11 rounded-full bg-[#FFF5E6]/95 hover:bg-[#F8EBD5] text-[#800020] border border-[#C69B45] shadow-lg flex items-center justify-center cursor-pointer transition-transform active:scale-95"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Floating Instrumental Music Toggle */}
      <button
        type="button"
        onClick={onToggleMusic}
        aria-label={isMusicPlaying ? 'Pause instrumental music' : 'Play instrumental music'}
        title={isMusicPlaying ? 'Pause Raga Instrumental' : 'Play Raga Instrumental'}
        className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full border shadow-lg backdrop-blur-xs cursor-pointer transition-all active:scale-95 ${
          isMusicPlaying
            ? 'bg-[#800020] text-[#F5DE93] border-[#C69B45]'
            : 'bg-[#FFF5E6]/95 text-[#800020] border-[#C69B45] hover:bg-[#F8EBD5]'
        }`}
      >
        {isMusicPlaying ? (
          <>
            <Volume2 className="w-4 h-4 animate-pulse" />
            <span className="font-ui text-xs font-semibold hidden sm:inline">
              Music On
            </span>
          </>
        ) : (
          <>
            <VolumeX className="w-4 h-4" />
            <span className="font-ui text-xs font-semibold hidden sm:inline">
              Music
            </span>
          </>
        )}
      </button>
    </div>
  );
}
