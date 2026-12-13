import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Users, Sparkles, Home } from 'lucide-react';
import { invitationData } from '../data/invitationData';
import { FloralDivider } from './ornaments/RoyalOrnaments';

function CornerFiligree({ position }) {
  const rotations = {
    tl: '',
    tr: 'rotate-90',
    br: 'rotate-180',
    bl: '-rotate-90',
  };
  const coords = {
    tl: 'top-2 left-2',
    tr: 'top-2 right-2',
    br: 'bottom-2 right-2',
    bl: 'bottom-2 left-2',
  };

  return (
    <svg
      viewBox="0 0 36 36"
      className={`absolute ${coords[position]} ${rotations[position]} w-6 h-6 text-[#C69B45]/75 pointer-events-none`}
      fill="none"
      aria-hidden="true"
    >
      <path d="M2 24 V8 Q2 2 8 2 H24" stroke="currentColor" strokeWidth="1.6" />
      <path d="M6 18 V10 Q6 6 10 6 H18" stroke="#800020" strokeOpacity="0.45" strokeWidth="1" />
      <circle cx="8" cy="8" r="2" fill="currentColor" />
    </svg>
  );
}

export function FamilyDetailsSection() {
  const { family } = invitationData;

  const cards = [
    {
      key: 'bride',
      icon: Heart,
      accent: 'from-[#800020] to-[#A61B3B]',
      data: family.bride,
      highlight: true,
    },
    {
      key: 'parents',
      icon: Home,
      accent: 'from-[#315B38] to-[#467A4E]',
      data: family.parents,
      highlight: false,
    },
    {
      key: 'maternalUncle',
      icon: Sparkles,
      accent: 'from-[#9A7022] to-[#C69B45]',
      data: family.maternalUncle,
      highlight: true,
    },
    {
      key: 'familyNote',
      icon: Users,
      accent: 'from-[#800020] to-[#315B38]',
      data: family.familyNote,
      highlight: false,
    },
  ];

  return (
    <section id="family-details" className="relative py-14 sm:py-18 px-5 sm:px-10">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <span className="font-royal-serif uppercase tracking-[0.25em] text-xs font-semibold text-[#315B38]">
            {family.sectionSubtitle}
          </span>
          <h2 className="font-gujarati-display text-3xl sm:text-5xl font-bold text-[#800020] mt-2">
            {family.sectionTitle}
          </h2>
          <FloralDivider className="!my-4" />
          <p className="inline-block font-ui text-[11px] sm:text-xs text-[#7D5A20] bg-[#F8EBD5] border border-[#C69B45]/45 rounded-full px-3.5 py-1">
            {family.demoNotice}
          </p>
        </motion.div>

        {/* Ornate Two-Column Family Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {cards.map((card, index) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, delay: index * 0.1 }}
                whileHover={{ y: -3 }}
                className={`relative rounded-2xl p-6 sm:p-7 text-center border transition-shadow duration-300 ${
                  card.highlight
                    ? 'bg-gradient-to-b from-[#FFF9EF] to-[#F8EBD5] border-[#C69B45] shadow-[0_12px_30px_-14px_rgba(128,0,32,0.22)]'
                    : 'bg-[#FFF9EF]/90 border-[#C69B45]/60 shadow-[0_8px_24px_-14px_rgba(90,0,22,0.15)]'
                }`}
              >
                <CornerFiligree position="tl" />
                <CornerFiligree position="tr" />
                <CornerFiligree position="bl" />
                <CornerFiligree position="br" />

                {/* Top Medallion Icon */}
                <div
                  className={`w-11 h-11 mx-auto mb-3.5 rounded-full bg-gradient-to-br ${card.accent} flex items-center justify-center text-[#FFF5E6] shadow-md ring-4 ring-[#FFF5E6]`}
                >
                  <Icon className="w-5 h-5" />
                </div>

                <p className="font-gujarati text-xs sm:text-sm font-semibold text-[#315B38]">
                  {card.data.roleGujarati}
                </p>
                <p className="font-royal-serif uppercase tracking-[0.18em] text-[11px] text-[#9A7022] font-semibold mt-0.5 mb-3">
                  {card.data.roleEnglish}
                </p>

                <h3 className="font-gujarati-display text-xl sm:text-2xl font-bold text-[#800020] leading-snug">
                  {card.data.nameGujarati}
                </h3>
                <p className="font-ui text-xs text-[#6B4249] mt-1 font-medium">
                  {card.data.nameEnglish}
                </p>

                <div className="my-3 h-[1px] w-16 mx-auto bg-[#C69B45]/45" />

                <p className="font-gujarati text-xs sm:text-sm text-[#4F252C]">
                  {card.data.detail}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
