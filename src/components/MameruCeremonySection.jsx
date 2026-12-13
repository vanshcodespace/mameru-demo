import React from 'react';
import { motion } from 'framer-motion';
import { invitationData } from '../data/invitationData';
import {
  FloralDivider,
  HangingMarigoldGarland,
  KalashAndBananaLeaf,
} from './ornaments/RoyalOrnaments';

export function MameruCeremonySection() {
  const { ceremony } = invitationData;

  return (
    <section
      id="mameru-ceremony"
      className="relative py-12 sm:py-16 px-4 sm:px-10 bg-soft-cream-textured border-y border-[#C69B45]/35 overflow-hidden"
    >
      {/* Decorative Hanging Garlands Flanking the Section */}
      <div className="hidden sm:block absolute left-3 md:left-7 top-0 w-9 z-10 opacity-90">
        <HangingMarigoldGarland length={5} />
      </div>
      <div className="hidden sm:block absolute right-3 md:right-7 top-0 w-9 z-10 opacity-90">
        <HangingMarigoldGarland length={5} />
      </div>

      <div className="max-w-3xl mx-auto relative z-20">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
          className="text-center mb-8"
        >
          <span className="font-royal-serif uppercase tracking-[0.28em] text-xs font-semibold text-[#315B38]">
            {ceremony.englishTitle}
          </span>
          <h2 className="font-gujarati-display text-4xl sm:text-6xl font-bold text-[#800020] mt-2 leading-tight">
            {ceremony.heading}
          </h2>
          <FloralDivider className="!my-4" />
        </motion.div>

        {/* Ornate Jharokha / Mandap Arch Illustration Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-2xl"
        >
          {/* Outer Gold Filigree Frame with Arched Top */}
          <div className="relative rounded-t-[110px] sm:rounded-t-[170px] rounded-b-2xl border-2 border-[#C69B45] bg-[#F8EBD5] p-3 sm:p-5 shadow-[0_18px_45px_-18px_rgba(128,0,32,0.28)]">
            <div className="relative rounded-t-[98px] sm:rounded-t-[156px] rounded-b-xl border border-[#800020]/30 bg-gradient-to-b from-[#FFF5E6]/80 to-[#F8EBD5] overflow-hidden pt-4 sm:pt-6 pb-2 px-2">
              {/* Subtle Floating Aura Behind Illustration */}
              <motion.div
                animate={{ opacity: [0.45, 0.75, 0.45] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="pointer-events-none absolute inset-x-10 top-6 h-40 rounded-full bg-radial from-[#E5C983]/35 to-transparent blur-xl"
                aria-hidden="true"
              />

              {/* Custom Mameru Illustration */}
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                className="relative z-10"
              >
                <img
                  src="/images/mameru-ceremony.jpg"
                  alt="ગુજરાતી મામેરું પ્રસંગ — Maternal uncle and family presenting traditional gifts, patola saree, sweets, and blessings"
                  className="w-full h-auto rounded-lg blend-artwork-cream select-none"
                  loading="lazy"
                />
              </motion.div>
            </div>

            {/* Sacred Kalash & Banana Leaf Accents at Bottom Corners */}
            <div className="absolute -bottom-4 -left-4 sm:-left-6 w-20 h-20 sm:w-28 sm:h-28 z-20">
              <KalashAndBananaLeaf className="w-full h-full" />
            </div>
            <div className="absolute -bottom-4 -right-4 sm:-right-6 w-20 h-20 sm:w-28 sm:h-28 z-20">
              <KalashAndBananaLeaf flip className="w-full h-full" />
            </div>
          </div>
        </motion.div>

        {/* Caption & Cultural Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, delay: 0.15 }}
          className="text-center mt-10 max-w-xl mx-auto"
        >
          <p className="font-gujarati text-base sm:text-lg text-[#4B2027] leading-relaxed">
            {ceremony.caption}
          </p>

          <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-4">
            {ceremony.highlights.map((item, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-[#C69B45]/50 bg-[#FFF5E6]/85 px-2.5 py-3 shadow-xs"
              >
                <p className="font-gujarati text-xs sm:text-sm font-semibold text-[#800020]">
                  {item.gujarati}
                </p>
                <p className="font-ui text-[10px] sm:text-xs text-[#315B38] mt-0.5 font-medium">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
