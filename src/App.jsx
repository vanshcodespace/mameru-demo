import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { WelcomeScreen } from './components/WelcomeScreen';
import { InvitationMessageSection } from './components/InvitationMessageSection';
import { MameruCeremonySection } from './components/MameruCeremonySection';
import { FamilyDetailsSection } from './components/FamilyDetailsSection';
import { EventDetailsSection } from './components/EventDetailsSection';
import { HostsSection } from './components/HostsSection';
import { FooterSection } from './components/FooterSection';
import { RsvpModal } from './components/RsvpModal';
import { FloatingControls } from './components/FloatingControls';
import { FallingPetals } from './components/ornaments/FallingPetals';
import { TemplePillar } from './components/ornaments/RoyalOrnaments';
import { ragaAudio } from './utils/ragaAudio';

const RSVP_STORAGE_KEY = 'gujarati_mameru_rsvp_v1';

export default function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isRsvpOpen, setIsRsvpOpen] = useState(false);
  const [petalCount, setPetalCount] = useState(12);
  const [rsvpData, setRsvpData] = useState(() => {
    try {
      const saved = window.localStorage.getItem(RSVP_STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    const updatePetals = () => {
      setPetalCount(window.innerWidth < 640 ? 8 : 14);
    };
    updatePetals();
    window.addEventListener('resize', updatePetals);
    return () => {
      window.removeEventListener('resize', updatePetals);
      ragaAudio.stop();
    };
  }, []);

  const handleOpenInvitation = () => {
    setIsOpened(true);
    window.scrollTo(0, 0);
    // Gently begin local Raga instrumental upon explicit user click
    const started = ragaAudio.start();
    if (started) setIsMusicPlaying(true);
  };

  const handleToggleMusic = () => {
    const nowPlaying = ragaAudio.toggle();
    setIsMusicPlaying(nowPlaying);
  };

  const handleSaveRsvp = (payload) => {
    setRsvpData(payload);
    try {
      window.localStorage.setItem(RSVP_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage errors in restricted environments
    }
  };

  return (
    <div className="relative min-h-screen bg-royal-parchment text-[#3B171D]">
      {/* Subtle Ambient Falling Flower Petals */}
      <FallingPetals count={petalCount} />

      <AnimatePresence mode="wait">
        {!isOpened ? (
          <WelcomeScreen key="welcome" onOpen={handleOpenInvitation} />
        ) : (
          <motion.main
            key="invitation-scroll"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 py-3 px-2 sm:py-8 sm:px-6 lg:px-8"
          >
            {/* Outer Framed Royal Patrika Container */}
            <div className="relative mx-auto max-w-4xl bg-[#FFF5E6] royal-double-frame rounded-2xl overflow-hidden">
              {/* Subtle Left & Right Temple Pillar Borders on Larger Screens */}
              <div
                className="hidden lg:block pointer-events-none absolute left-0 top-24 bottom-24 w-10 opacity-35 z-10"
                aria-hidden="true"
              >
                <TemplePillar side="left" className="w-full h-full" />
              </div>
              <div
                className="hidden lg:block pointer-events-none absolute right-0 top-24 bottom-24 w-10 opacity-35 z-10"
                aria-hidden="true"
              >
                <TemplePillar side="right" className="w-full h-full" />
              </div>

              <div className="relative z-20">
                {/* Section 2: Invitation Message */}
                <InvitationMessageSection />

                {/* Section 3: Mameru Ceremony Visual Highlight */}
                <MameruCeremonySection />

                {/* Section 4: Family Details */}
                <FamilyDetailsSection />

                {/* Section 5: Event Details, Countdown & Interactive Actions */}
                <EventDetailsSection
                  onOpenRsvp={() => setIsRsvpOpen(true)}
                  rsvpSubmitted={Boolean(rsvpData)}
                />

                {/* Section 6: Hosts / Nimantrak */}
                <HostsSection />

                {/* Section 7: Royal Footer & Atelier & Pixels Branding */}
                <FooterSection />
              </div>
            </div>
          </motion.main>
        )}
      </AnimatePresence>

      {/* Floating Music Toggle & Back-to-Top */}
      <FloatingControls
        isMusicPlaying={isMusicPlaying}
        onToggleMusic={handleToggleMusic}
        showScrollTop={isOpened}
      />

      {/* Interactive RSVP Modal */}
      <RsvpModal
        isOpen={isRsvpOpen}
        onClose={() => setIsRsvpOpen(false)}
        existingRsvp={rsvpData}
        onSubmitRsvp={handleSaveRsvp}
      />
    </div>
  );
}
