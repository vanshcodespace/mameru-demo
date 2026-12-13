import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Clock,
  MapPin,
  ExternalLink,
  CalendarPlus,
  Share2,
  CheckCircle2,
  Copy,
  Check,
} from 'lucide-react';
import { invitationData } from '../data/invitationData';
import { FloralDivider } from './ornaments/RoyalOrnaments';
import {
  downloadICS,
  getGoogleCalendarUrl,
  getWhatsAppShareUrl,
} from '../utils/calendarAndShare';

function useCountdown(targetIso) {
  const compute = () => {
    const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);
    return { days, hours, minutes, seconds, completed: diff === 0 };
  };

  const [timeLeft, setTimeLeft] = useState(compute);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(compute());
    }, 1000);
    return () => clearInterval(timer);
  }, [targetIso]);

  return timeLeft;
}

export function EventDetailsSection({ onOpenRsvp, rsvpSubmitted }) {
  const { event } = invitationData;
  const countdown = useCountdown(event.isoStart);
  const [showCalendarOptions, setShowCalendarOptions] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const handleCopyInviteLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      // Fallback ignored if clipboard is unavailable
    }
  };

  const countdownUnits = [
    { value: countdown.days, gujarati: 'દિવસ', english: 'Days' },
    { value: countdown.hours, gujarati: 'કલાક', english: 'Hours' },
    { value: countdown.minutes, gujarati: 'મિનિટ', english: 'Minutes' },
    { value: countdown.seconds, gujarati: 'સેકન્ડ', english: 'Seconds' },
  ];

  return (
    <section
      id="event-details"
      className="relative py-14 sm:py-18 px-5 sm:px-10 bg-soft-cream-textured border-y border-[#C69B45]/35"
    >
      <div className="max-w-4xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="text-center mb-10"
        >
          <span className="font-royal-serif uppercase tracking-[0.26em] text-xs font-semibold text-[#315B38]">
            {event.sectionSubtitle}
          </span>
          <h2 className="font-gujarati-display text-3xl sm:text-5xl font-bold text-[#800020] mt-2">
            {event.sectionTitle}
          </h2>
          <FloralDivider className="!my-4" />
        </motion.div>

        {/* Live Ceremony Countdown Timer */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
          className="mb-10 max-w-xl mx-auto rounded-2xl border border-[#C69B45] bg-[#FFF5E6] px-4 py-5 sm:px-6 shadow-[0_12px_30px_-14px_rgba(128,0,32,0.2)]"
        >
          <p className="text-center font-gujarati text-xs sm:text-sm font-semibold text-[#800020] mb-3.5">
            {countdown.completed
              ? '॥ શુભ પ્રસંગનો આરંભ થઈ ચૂક્યો છે ॥'
              : 'શુભ મામેરું પ્રસંગને બાકી સમય · Countdown to Ceremony'}
          </p>
          <div className="grid grid-cols-4 gap-2 sm:gap-3">
            {countdownUnits.map((unit) => (
              <div
                key={unit.english}
                className="rounded-xl bg-gradient-to-b from-[#800020] to-[#630018] text-[#FFF5E6] py-2.5 sm:py-3 px-1 text-center border border-[#C69B45]/70 shadow-sm"
              >
                <div className="font-royal-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#F5DE93] tabular-nums">
                  {String(unit.value).padStart(2, '0')}
                </div>
                <div className="font-gujarati text-[11px] sm:text-xs font-medium text-[#FFF5E6]/95 mt-0.5">
                  {unit.gujarati}
                </div>
                <div className="font-ui text-[9px] uppercase tracking-wider text-[#E5C983]/80">
                  {unit.english}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Three Arch-Topped Event Detail Cards: DATE · TIME · VENUE */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {/* 1. DATE */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            whileHover={{ y: -4 }}
            className="flex flex-col items-center text-center rounded-t-[64px] rounded-b-2xl border-2 border-[#C69B45]/80 bg-[#FFF5E6] px-5 pt-8 pb-7 shadow-[0_14px_32px_-16px_rgba(128,0,32,0.22)]"
          >
            <div className="w-13 h-13 rounded-full bg-[#800020] text-[#E5C983] flex items-center justify-center border-2 border-[#C69B45] shadow-md mb-4">
              <Calendar className="w-6 h-6" />
            </div>
            <span className="font-royal-serif uppercase tracking-[0.25em] text-xs font-bold text-[#315B38]">
              {event.date.label}
            </span>
            <span className="font-gujarati text-xs text-[#9A7022] font-semibold mt-0.5">
              {event.date.gujaratiLabel}
            </span>
            <div className="my-3 h-[1px] w-12 bg-[#C69B45]/60" />
            <h3 className="font-royal-serif text-xl sm:text-2xl font-bold text-[#800020] leading-snug">
              {event.date.primary}
            </h3>
            <p className="font-gujarati text-sm sm:text-base font-semibold text-[#4B2027] mt-1.5">
              {event.date.gujarati}
            </p>
            <p className="font-gujarati text-xs text-[#315B38] mt-1">
              {event.date.tithi}
            </p>
          </motion.div>

          {/* 2. TIME */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            whileHover={{ y: -4 }}
            className="flex flex-col items-center text-center rounded-t-[64px] rounded-b-2xl border-2 border-[#C69B45]/80 bg-[#FFF5E6] px-5 pt-8 pb-7 shadow-[0_14px_32px_-16px_rgba(128,0,32,0.22)]"
          >
            <div className="w-13 h-13 rounded-full bg-[#315B38] text-[#FFF5E6] flex items-center justify-center border-2 border-[#C69B45] shadow-md mb-4">
              <Clock className="w-6 h-6" />
            </div>
            <span className="font-royal-serif uppercase tracking-[0.25em] text-xs font-bold text-[#315B38]">
              {event.time.label}
            </span>
            <span className="font-gujarati text-xs text-[#9A7022] font-semibold mt-0.5">
              {event.time.gujaratiLabel}
            </span>
            <div className="my-3 h-[1px] w-12 bg-[#C69B45]/60" />
            <h3 className="font-royal-serif text-xl sm:text-2xl font-bold text-[#800020] leading-snug">
              {event.time.primary}
            </h3>
            <p className="font-gujarati text-sm sm:text-base font-semibold text-[#4B2027] mt-1.5">
              {event.time.gujarati}
            </p>
            <p className="font-gujarati text-xs text-[#315B38] mt-1">
              {event.time.note}
            </p>
          </motion.div>

          {/* 3. VENUE */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            whileHover={{ y: -4 }}
            className="flex flex-col items-center text-center rounded-t-[64px] rounded-b-2xl border-2 border-[#C69B45]/80 bg-[#FFF5E6] px-5 pt-8 pb-7 shadow-[0_14px_32px_-16px_rgba(128,0,32,0.22)]"
          >
            <div className="w-13 h-13 rounded-full bg-[#800020] text-[#E5C983] flex items-center justify-center border-2 border-[#C69B45] shadow-md mb-4">
              <MapPin className="w-6 h-6" />
            </div>
            <span className="font-royal-serif uppercase tracking-[0.25em] text-xs font-bold text-[#315B38]">
              {event.venue.label}
            </span>
            <span className="font-gujarati text-xs text-[#9A7022] font-semibold mt-0.5">
              {event.venue.gujaratiLabel}
            </span>
            <div className="my-3 h-[1px] w-12 bg-[#C69B45]/60" />
            <h3 className="font-royal-serif text-xl sm:text-2xl font-bold text-[#800020] leading-snug">
              {event.venue.primary}
            </h3>
            <p className="font-gujarati text-sm font-semibold text-[#4B2027] mt-1.5">
              {event.venue.gujarati}
            </p>
            <p className="font-ui text-xs text-[#6B4249] mt-1 leading-relaxed">
              {event.venue.address}
            </p>
            <a
              href={event.venue.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#800020] hover:bg-[#640018] text-[#FFF5E6] border border-[#C69B45] font-ui text-xs font-semibold tracking-wide shadow-sm transition-transform active:scale-95"
            >
              <MapPin className="w-3.5 h-3.5 text-[#E5C983]" />
              <span>View Location</span>
              <ExternalLink className="w-3 h-3 opacity-80" />
            </a>
          </motion.div>
        </div>

        {/* Interactive Utility Action Bar: Calendar · WhatsApp Share · RSVP */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="mt-10 flex flex-col items-center gap-4"
        >
          <div className="flex flex-wrap items-center justify-center gap-3">
            {/* Add to Calendar Toggle */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowCalendarOptions((prev) => !prev)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FFF5E6] hover:bg-[#F8EBD5] text-[#800020] border border-[#C69B45] font-ui text-xs sm:text-sm font-semibold shadow-sm transition-all cursor-pointer active:scale-95"
              >
                <CalendarPlus className="w-4 h-4 text-[#9A7022]" />
                <span>Add to Calendar</span>
              </button>

              {showCalendarOptions && (
                <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 w-56 rounded-xl border border-[#C69B45] bg-[#FFF5E6] shadow-xl p-1.5 z-30">
                  <a
                    href={getGoogleCalendarUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setShowCalendarOptions(false)}
                    className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-ui font-medium text-[#3B171D] hover:bg-[#F8EBD5]"
                  >
                    <span>Google Calendar</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#9A7022]" />
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      downloadICS();
                      setShowCalendarOptions(false);
                    }}
                    className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-ui font-medium text-[#3B171D] hover:bg-[#F8EBD5] cursor-pointer text-left"
                  >
                    <span>Apple / Outlook (.ics)</span>
                    <CalendarPlus className="w-3.5 h-3.5 text-[#9A7022]" />
                  </button>
                </div>
              )}
            </div>

            {/* WhatsApp Share Button */}
            <a
              href={getWhatsAppShareUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#315B38] hover:bg-[#26492C] text-[#FFF5E6] border border-[#C69B45]/80 font-ui text-xs sm:text-sm font-semibold shadow-sm transition-all active:scale-95"
            >
              <Share2 className="w-4 h-4 text-[#E5C983]" />
              <span>Share on WhatsApp</span>
            </a>

            {/* RSVP Button */}
            <button
              type="button"
              onClick={onOpenRsvp}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#800020] to-[#9E1233] hover:from-[#6B001A] hover:to-[#800020] text-[#FFF5E6] border border-[#C69B45] font-ui text-xs sm:text-sm font-semibold shadow-md transition-all cursor-pointer active:scale-95"
            >
              <CheckCircle2 className="w-4 h-4 text-[#E5C983]" />
              <span>
                {rsvpSubmitted ? 'RSVP Recorded ✓ (Edit)' : 'RSVP · શુભેચ્છા મોકલો'}
              </span>
            </button>

            {/* Copy Link Button */}
            <button
              type="button"
              onClick={handleCopyInviteLink}
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-full bg-[#FFF5E6] hover:bg-[#F8EBD5] text-[#4E232A] border border-[#C69B45]/60 font-ui text-xs font-medium transition-all cursor-pointer active:scale-95"
              title="Copy Invitation Link"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#315B38]" />
                  <span className="text-[#315B38]">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#9A7022]" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
