import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, CheckCircle2, Send } from 'lucide-react';
import { invitationData } from '../data/invitationData';

export function RsvpModal({ isOpen, onClose, existingRsvp, onSubmitRsvp }) {
  const [guestName, setGuestName] = useState(existingRsvp?.guestName || '');
  const [guestsCount, setGuestsCount] = useState(existingRsvp?.guestsCount || '2');
  const [attending, setAttending] = useState(existingRsvp?.attending || 'yes');
  const [blessing, setBlessing] = useState(existingRsvp?.blessing || '');
  const [savedNow, setSavedNow] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSavedNow(false);
    }
  }, [isOpen]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    const payload = {
      guestName: guestName.trim(),
      guestsCount,
      attending,
      blessing: blessing.trim(),
      submittedAt: new Date().toISOString(),
    };
    onSubmitRsvp(payload);
    setSavedNow(true);
  };

  const handleSendWhatsAppRsvp = () => {
    const statusText =
      attending === 'yes'
        ? `હા, અમે ${guestsCount} પરિવારજનો મામેરું પ્રસંગે જરૂર પધારીશું.`
        : 'માફ કરશો, અનિવાર્ય કારણસર ઉપસ્થિત રહી શકીશું નહીં, પરંતુ અમારા આશીર્વાદ સદા સાથે છે.';
    const msg = `॥ શ્રી ગણેશાય નમઃ ॥\n\nRSVP — ${invitationData.welcome.heading}\nનામ: ${guestName}\nપ્રતિભાવ: ${statusText}${blessing ? `\nશુભેચ્છા: ${blessing}` : ''}`;
    window.open(`https://wa.me/?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A0610]/70 backdrop-blur-xs p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.94, y: 16, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.94, y: 16, opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-2xl bg-[#FFF5E6] border-2 border-[#C69B45] p-6 sm:p-7 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => {
                setSavedNow(false);
                onClose();
              }}
              aria-label="Close RSVP dialog"
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-[#F8EBD5] hover:bg-[#E5C983]/40 flex items-center justify-center text-[#800020] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {savedNow ? (
              <div className="text-center py-4 space-y-4">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#315B38]/15 text-[#315B38] flex items-center justify-center border border-[#315B38]/30">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-gujarati-display text-2xl font-bold text-[#800020]">
                  આભાર! આપનો પ્રતિભાવ નોંધાયો છે
                </h3>
                <p className="font-ui text-xs sm:text-sm text-[#4E232A]">
                  Thank you, <span className="font-semibold">{guestName}</span>. Your response is saved locally on this device. You may also share it directly with the hosts via WhatsApp.
                </p>
                <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-2">
                  <button
                    type="button"
                    onClick={handleSendWhatsAppRsvp}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#315B38] hover:bg-[#26492C] text-[#FFF5E6] font-ui text-xs font-semibold cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send via WhatsApp</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSavedNow(false);
                      onClose();
                    }}
                    className="px-5 py-2.5 rounded-full border border-[#C69B45] text-[#800020] font-ui text-xs font-semibold cursor-pointer"
                  >
                    Back to Invitation
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="text-center">
                  <span className="font-royal-serif uppercase tracking-[0.22em] text-[11px] font-semibold text-[#315B38]">
                    Kindly Respond
                  </span>
                  <h3 className="font-gujarati-display text-2xl sm:text-3xl font-bold text-[#800020] mt-1">
                    આપનો શુભ પ્રતિભાવ
                  </h3>
                </div>

                <div>
                  <label className="block font-ui text-xs font-semibold text-[#4E232A] mb-1">
                    Guest / Family Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g., Shri Maheshbhai Patel & Family"
                    className="w-full rounded-xl border border-[#C69B45]/70 bg-[#FFF9EF] px-3.5 py-2.5 font-ui text-sm text-[#3B171D] focus:outline-none focus:ring-2 focus:ring-[#800020]/30"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-ui text-xs font-semibold text-[#4E232A] mb-1">
                      Attendance
                    </label>
                    <select
                      value={attending}
                      onChange={(e) => setAttending(e.target.value)}
                      className="w-full rounded-xl border border-[#C69B45]/70 bg-[#FFF9EF] px-3 py-2.5 font-ui text-sm text-[#3B171D] focus:outline-none focus:ring-2 focus:ring-[#800020]/30"
                    >
                      <option value="yes">Joyfully Attending</option>
                      <option value="no">Sending Blessings</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-ui text-xs font-semibold text-[#4E232A] mb-1">
                      Number of Guests
                    </label>
                    <select
                      value={guestsCount}
                      onChange={(e) => setGuestsCount(e.target.value)}
                      disabled={attending === 'no'}
                      className="w-full rounded-xl border border-[#C69B45]/70 bg-[#FFF9EF] px-3 py-2.5 font-ui text-sm text-[#3B171D] disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-[#800020]/30"
                    >
                      {['1', '2', '3', '4', '5', '6+'].map((n) => (
                        <option key={n} value={n}>
                          {n} {n === '1' ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-ui text-xs font-semibold text-[#4E232A] mb-1">
                    Blessings / Message (Optional)
                  </label>
                  <textarea
                    rows={2}
                    value={blessing}
                    onChange={(e) => setBlessing(e.target.value)}
                    placeholder="શુભ આશીર્વાદ અથવા સંદેશ..."
                    className="w-full rounded-xl border border-[#C69B45]/70 bg-[#FFF9EF] px-3.5 py-2 font-ui text-sm text-[#3B171D] focus:outline-none focus:ring-2 focus:ring-[#800020]/30"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-full bg-gradient-to-r from-[#800020] to-[#9E1233] text-[#FFF5E6] border border-[#C69B45] font-ui text-sm font-semibold shadow-md cursor-pointer hover:brightness-110 transition-all"
                >
                  Confirm RSVP
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
