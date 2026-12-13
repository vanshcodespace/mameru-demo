# Royal Gujarati Mameru Ceremony Invitation

A handcrafted digital Gujarati Mameru ("મામેરું") invitation built with React, Vite, Tailwind CSS, Framer Motion, and Lucide React.

## Features
- **Grand Welcome Screen**: Full-screen warm ivory & antique gold royal entrance with carved temple pillars, marigold & mango-leaf torans, sacred kalash & banana leaves, falling petals, Lord Ganesha motif, and an animated `"આમંત્રણ ખોલો"` reveal transition.
- **Mameru Ceremony Showcase**: Custom traditional illustration inside an ornate arched Gujarati jharokha frame.
- **Single-File Customization**: Update all Gujarati/English text, family names (currently clearly marked demo placeholders), event date/time, Google Maps link, and WhatsApp share message in `src/data/invitationData.js`.
- **Interactive Guest Utilities**:
  - Live Countdown Timer to `Saturday, 20 December 2026` at `6:00 PM IST`
  - Google Maps `"View Location"` button
  - Add to Calendar (Google Calendar & `.ics` download)
  - Share on WhatsApp & Copy Link
  - Interactive RSVP modal with local persistence & optional WhatsApp reply
  - Floating local Web Audio Raga instrumental music toggle & Back-to-Top button

## Local Development
```bash
npm install
npm run dev
```

## Production Build & Vercel Deployment
```bash
npm run build
```
The repository includes `vercel.json` configured for Vite (`dist` output directory). Deploy directly by connecting the repository to Vercel or running `vercel` in this directory.
