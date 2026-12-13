import React from 'react';
import { motion } from 'framer-motion';
import { invitationData } from '../data/invitationData';
import { FloralDivider, KalashAndBananaLeaf } from './ornaments/RoyalOrnaments';

export function HostsSection() {
  const { hosts } = invitationData;

  return (
    <section id="hosts" className="relative py-14 sm:py-18 px-6 sm:px-10 overflow-hidden">
      <div className="max-w-2xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
        >
          <span className="font-royal-serif uppercase tracking-[0.26em] text-xs font-semibold text-[#315B38]">
            {hosts.englishHeading}
          </span>

          <h2 className="font-gujarati-display text-3xl sm:text-5xl font-bold text-[#800020] mt-2">
            {hosts.heading}
          </h2>

          <FloralDivider className="!my-5" />

          {/* Framed Royal Host Crest */}
          <div className="inline-block rounded-2xl border-2 border-[#C69B45] bg-gradient-to-b from-[#FFF9EF] to-[#F8EBD5] px-8 sm:px-14 py-6 sm:py-8 shadow-[0_14px_32px_-16px_rgba(128,0,32,0.22)]">
            <p className="font-gujarati-display text-3xl sm:text-4xl font-bold text-[#800020]">
              {hosts.familyName}
            </p>
            <p className="font-royal-serif uppercase tracking-[0.2em] text-xs text-[#9A7022] font-semibold mt-1.5">
              {hosts.familyNameEnglish}
            </p>
          </div>

          <p className="font-gujarati text-base sm:text-lg text-[#4E232A] leading-[1.85] mt-8 max-w-xl mx-auto">
            {hosts.closingMessage}
          </p>
        </motion.div>
      </div>

      {/* Subtle Corner Kalash & Banana Leaf Accents */}
      <div className="hidden sm:block absolute -bottom-2 left-4 w-24 h-24 opacity-60 pointer-events-none">
        <KalashAndBananaLeaf className="w-full h-full" />
      </div>
      <div className="hidden sm:block absolute -bottom-2 right-4 w-24 h-24 opacity-60 pointer-events-none">
        <KalashAndBananaLeaf flip className="w-full h-full" />
      </div>
    </section>
  );
}
