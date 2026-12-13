import React from 'react';
import { invitationData } from '../data/invitationData';
import { MarigoldToran } from './ornaments/RoyalOrnaments';

export function FooterSection() {
  const { footer } = invitationData;

  return (
    <footer className="relative bg-gradient-to-b from-[#6C001B] to-[#4A0012] text-[#FFF5E6] overflow-hidden">
      {/* Top Gold Trim */}
      <div className="h-1.5 w-full bg-gradient-to-r from-[#9A7022] via-[#E5C983] to-[#9A7022]" />

      {/* Subtle Marigold Floral Border */}
      <div className="opacity-85 -mt-1 px-2 sm:px-6">
        <MarigoldToran />
      </div>

      <div className="max-w-2xl mx-auto px-6 pt-2 pb-10 text-center">
        {/* Gujarati Closing Wishes */}
        <p className="font-gujarati text-sm sm:text-base text-[#F5DE93] leading-relaxed">
          {footer.closingWishes}
        </p>

        <div className="my-6 h-[1px] w-32 mx-auto bg-gradient-to-r from-transparent via-[#C69B45]/60 to-transparent" />

        {/* Discreet Premium Brand Signature */}
        <div className="space-y-1">
          <p className="font-ui text-xs text-[#FFF5E6]/85">
            {footer.madeWithLove}
          </p>
          <p className="font-royal-serif uppercase tracking-[0.34em] text-xs font-bold text-[#E5C983] pt-1">
            {footer.brandName}
          </p>
          <p className="font-royal-serif italic text-xs text-[#FFF5E6]/70">
            {footer.brandTagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
