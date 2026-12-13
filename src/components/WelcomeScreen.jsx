import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { invitationData } from '../data/invitationData';
import {
  TemplePillar,
  MarigoldToran,
  HangingMarigoldGarland,
  KalashAndBananaLeaf,
  MandapArchHeader,
} from './ornaments/RoyalOrnaments';

export function WelcomeScreen({ onOpen }) {
  const { welcome } = invitationData;

  return (
    <motion.section
      key="welcome-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.05,
        filter: 'blur(4px)',
        transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
      }}
      className="relative min-h-[100dvh] w-full flex items-center justify-center bg-royal-parchment px-3 py-6 sm:px-6 overflow-hidden"
    >
      {/* Subtle Mandala Watermark Aura Behind Card */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.07]"
        aria-hidden="true"
      >
        <div className="w-[540px] h-[540px] sm:w-[760px] sm:h-[760px] rounded-full border-[18px] border-dashed border-[#C69B45]" />
      </div>

      {/* Main Royal Entrance Card */}
      <motion.div
        initial={{ y: 24, opacity: 0, scale: 0.97 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-3xl bg-[#FFF5E6] royal-double-frame rounded-2xl overflow-hidden"
      >
        {/* Top Scalloped Mandap Arch */}
        <MandapArchHeader className="-mb-6 sm:-mb-10 relative z-10" />

        {/* Hanging Marigold & Mango-Leaf Toran */}
        <div className="relative z-20 -mt-1 sm:-mt-2 px-2 sm:px-6">
          <MarigoldToran />
        </div>

        {/* Left & Right Royal Temple Pillars (visible on sm+ and sleek edge accents on mobile) */}
        <div className="hidden sm:block absolute left-1.5 top-20 bottom-4 w-12 md:w-16 z-10 opacity-90 pointer-events-none">
          <TemplePillar side="left" className="w-full h-full" />
        </div>
        <div className="hidden sm:block absolute right-1.5 top-20 bottom-4 w-12 md:w-16 z-10 opacity-90 pointer-events-none">
          <TemplePillar side="right" className="w-full h-full" />
        </div>

        {/* Hanging Side Marigold Garlands */}
        <div className="hidden md:block absolute left-16 top-28 w-8 z-20">
          <HangingMarigoldGarland length={4} />
        </div>
        <div className="hidden md:block absolute right-16 top-28 w-8 z-20">
          <HangingMarigoldGarland length={4} />
        </div>

        {/* Bottom Left & Right Banana Leaves + Sacred Kalash */}
        <div className="absolute -bottom-3 -left-3 sm:left-10 w-24 h-24 sm:w-32 sm:h-32 z-10 opacity-85">
          <KalashAndBananaLeaf className="w-full h-full" />
        </div>
        <div className="absolute -bottom-3 -right-3 sm:right-10 w-24 h-24 sm:w-32 sm:h-32 z-10 opacity-85">
          <KalashAndBananaLeaf flip className="w-full h-full" />
        </div>

        {/* Center Sacred Content */}
        <div className="relative z-20 flex flex-col items-center text-center px-6 sm:px-20 pt-2 pb-16 sm:pb-20">
          {/* Lord Ganesha Motif */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.8 }}
            className="relative w-36 h-36 sm:w-44 sm:h-44 -mt-2 mb-2 flex items-center justify-center"
          >
            <img
              src="/images/ganesha-motif.jpg"
              alt="શ્રી ગણેશાય નમઃ — Lord Ganesha Auspicious Motif"
              className="w-full h-full object-contain blend-artwork-ivory"
            />
          </motion.div>

          {/* ॥ શ્રી ગણેશાય નમઃ ॥ */}
          <motion.p
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.7 }}
            className="font-gujarati text-base sm:text-lg font-semibold tracking-wide text-[#800020] mb-3"
          >
            {welcome.ganeshaInvocation}
          </motion.p>

          {/* Subtle English Seal */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="font-royal-serif uppercase tracking-[0.26em] text-[11px] sm:text-xs text-[#315B38] font-semibold mb-2"
          >
            {welcome.englishTag}
          </motion.span>

          {/* Main Heading: મામેરું આમંત્રણ */}
          <motion.h1
            initial={{ y: 14, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.55, duration: 0.8 }}
            className="font-gujarati-display text-4xl sm:text-6xl font-bold text-[#800020] leading-tight drop-shadow-xs"
          >
            {welcome.heading}
          </motion.h1>

          {/* Decorative Gold Rule */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.7, duration: 0.7 }}
            className="my-4 h-[2px] w-40 sm:w-56 bg-gradient-to-r from-transparent via-[#C69B45] to-transparent"
          />

          {/* Subtitle */}
          <motion.p
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.75, duration: 0.7 }}
            className="font-gujarati text-base sm:text-xl text-[#4E232A] max-w-md leading-relaxed mb-8"
          >
            {welcome.subtitle}
          </motion.p>

          {/* Royal Open Invitation CTA Button */}
          <motion.button
            type="button"
            onClick={onOpen}
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.7 }}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="btn-gold-sheen relative overflow-hidden group inline-flex items-center gap-3 px-8 sm:px-10 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-[#800020] via-[#961130] to-[#800020] text-[#FFF5E6] border-2 border-[#C69B45] shadow-[0_10px_28px_-6px_rgba(128,0,32,0.45)] cursor-pointer focus:outline-none focus-visible:ring-4 focus-visible:ring-[#C69B45]/50"
          >
            <Sparkles className="w-4 h-4 text-[#E5C983] transition-transform duration-500 group-hover:rotate-45" />
            <span className="font-gujarati text-lg sm:text-xl font-semibold tracking-wide">
              {welcome.openButtonText}
            </span>
            <Sparkles className="w-4 h-4 text-[#E5C983] transition-transform duration-500 group-hover:-rotate-45" />
          </motion.button>
        </div>
      </motion.div>
    </motion.section>
  );
}
