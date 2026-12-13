import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { invitationData } from '../data/invitationData';
import {
  MarigoldToran,
  FloralDivider,
  MandapArchHeader,
} from './ornaments/RoyalOrnaments';

export function InvitationMessageSection() {
  const { welcome, message } = invitationData;

  return (
    <section className="relative pt-0 pb-12 sm:pb-16 text-center">
      {/* Ornate Mandap Arch & Toran at the top of the opened invitation */}
      <MandapArchHeader className="-mb-5 sm:-mb-9" />
      <div className="px-2 sm:px-6 -mt-1">
        <MarigoldToran />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-2xl mx-auto px-5 sm:px-10 pt-4"
      >
        {/* Top Auspicious Invocation */}
        <div className="inline-flex flex-col items-center">
          <img
            src="/images/ganesha-motif.jpg"
            alt="Lord Ganesha Blessing"
            className="w-24 h-24 sm:w-28 sm:h-28 object-contain blend-artwork-ivory mb-2"
          />
          <p className="font-gujarati text-sm sm:text-base font-semibold text-[#800020] tracking-wide">
            {welcome.ganeshaInvocation}
          </p>
          <p className="font-gujarati text-xs sm:text-sm text-[#315B38] mt-1 font-medium">
            {message.auspiciousVerse}
          </p>
        </div>

        <FloralDivider />

        {/* Main Gujarati Invitation Message */}
        <blockquote className="relative px-2 sm:px-6">
          <span
            className="block font-royal-serif text-5xl text-[#C69B45]/50 leading-none select-none -mb-3"
            aria-hidden="true"
          >
            “
          </span>
          <p className="font-gujarati-display text-2xl sm:text-3xl md:text-[2rem] font-semibold text-[#800020] leading-[1.65] tracking-normal">
            {message.mainMessage}
          </p>
          <span
            className="block font-royal-serif text-5xl text-[#C69B45]/50 leading-none select-none -mt-1"
            aria-hidden="true"
          >
            ”
          </span>
        </blockquote>

        <p className="font-gujarati text-sm sm:text-base text-[#52282F] leading-relaxed max-w-xl mx-auto mt-2">
          {message.subNote}
        </p>

        {/* Animated Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="mt-8 flex flex-col items-center gap-1.5 text-[#967028]"
        >
          <span className="font-royal-serif uppercase tracking-[0.24em] text-[11px] font-semibold">
            Scroll to Celebrate
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="w-8 h-8 rounded-full border border-[#C69B45]/60 flex items-center justify-center bg-[#F8EBD5]/70"
          >
            <ChevronDown className="w-4 h-4 text-[#800020]" />
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
