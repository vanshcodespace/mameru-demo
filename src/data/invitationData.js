/**
 * Central Invitation Configuration
 * -----------------------------------------------------------
 * Edit this single file to customize all Gujarati & English text,
 * family names, dates, venue, Google Maps URL, and branding.
 * All personal names below are clearly marked demo placeholders.
 */
export const invitationData = {
  // Section 1: Grand Welcome Screen
  welcome: {
    ganeshaInvocation: '॥ શ્રી ગણેશાય નમઃ ॥',
    heading: 'મામેરું આમંત્રણ',
    subtitle: 'પ્રેમ, લાગણી અને આશીર્વાદનો પવિત્ર પ્રસંગ',
    openButtonText: 'આમંત્રણ ખોલો',
    englishTag: 'Royal Gujarati Mameru Ceremony',
  },

  // Section 2: Invitation Message
  message: {
    auspiciousVerse: 'મંગલમ ભગવાન વિષ્ણુઃ, મંગલમ ગરુડધ્વજઃ',
    mainMessage:
      'સ્નેહના બંધન અને શુભ પ્રસંગોની આ પવિત્ર ઘડીએ અમારા આંગણે પધારવા આપ સૌનું હાર્દિક સ્વાગત છે.',
    subNote:
      'મામાના વાત્સલ્ય, કુટુંબના સ્નેહ અને વડીલોના આશીર્વાદથી સજ્જ આ મંગલ અવસરે આપની ઉપસ્થિતિ અમારો આનંદ બમણો કરશે.',
  },

  // Section 3: Mameru Ceremony Showcase
  ceremony: {
    heading: 'મામેરું',
    englishTitle: 'The Sacred Mosalu Tradition',
    caption:
      'મામા અને મોસાળ પક્ષ દ્વારા ભાવભીના સ્નેહ, પાનેતર, ઘરચોળું, ચુંદડી, મીઠાઈ અને મંગલ શુકનની ભેટ સાથે કન્યાને અપાતા અનમોલ આશીર્વાદ.',
    highlights: [
      { gujarati: 'શુભ શુકન', label: 'Auspicious Blessings' },
      { gujarati: 'પટોળું અને ચુંદડી', label: 'Traditional Attire & Gifts' },
      { gujarati: 'મોસાળનો પ્રેમ', label: 'Maternal Family Love' },
    ],
  },

  // Section 4: Family Details (Editable Demo Placeholders)
  family: {
    sectionTitle: 'પરિવાર પરિચય',
    sectionSubtitle: 'Family Details · Demo Placeholders',
    demoNotice: 'Demo placeholder details — easily customizable in src/data/invitationData.js',
    bride: {
      roleGujarati: 'શુભ લક્ષ્મી સ્વરૂપા કન્યા',
      roleEnglish: 'The Bride',
      nameGujarati: 'ચિ. આર્યા',
      nameEnglish: 'Aarya Patel (Demo Name)',
      detail: 'પટેલ પરિવારની લાડકવાયી સુપુત્રી',
    },
    parents: {
      roleGujarati: 'માતા – પિતા',
      roleEnglish: "Bride's Parents",
      nameGujarati: 'સૌ. મીનાબેન તથા શ્રી રમેશભાઈ પટેલ',
      nameEnglish: 'Smt. Meenaben & Shri Rameshbhai Patel (Demo)',
      detail: 'નિવાસ: બોડકદેવ, અમદાવાદ',
    },
    maternalUncle: {
      roleGujarati: 'મામા – મામી (મોસાળ પક્ષ)',
      roleEnglish: 'Maternal Uncle & Family',
      nameGujarati: 'શ્રી હર્ષદભાઈ તથા સૌ. કાજલબેન શાહ',
      nameEnglish: 'Shri Harshadbhai & Smt. Kajalben Shah (Demo)',
      detail: 'શ્રી શાહ પરિવાર · મોસાળ પક્ષ, વડોદરા',
    },
    familyNote: {
      roleGujarati: 'સ્નેહી પરિવારજનો',
      roleEnglish: 'Extended Family & Blessings',
      nameGujarati: 'દાદા-દાદી, કાકા-કાકી, ભાઈ-બહેન તથા સમસ્ત પટેલ અને શાહ પરિવાર',
      nameEnglish: 'With loving blessings from elders, siblings & relatives',
      detail: 'આપ સૌના સાથ અને શુભાશિષની નમ્ર અપેક્ષા',
    },
  },

  // Section 5: Event Details & Countdown
  event: {
    sectionTitle: 'શુભ પ્રસંગની વિગત',
    sectionSubtitle: 'Ceremony Schedule & Venue',
    // ISO timestamp used for Countdown Timer & Calendar Export (IST +05:30)
    isoStart: '2026-12-20T18:00:00+05:30',
    isoEnd: '2026-12-20T22:00:00+05:30',
    date: {
      label: 'DATE',
      gujaratiLabel: 'તારીખ',
      primary: 'Saturday, 20 December 2026',
      gujarati: 'શનિવાર, ૨૦ ડિસેમ્બર ૨૦૨૬',
      tithi: 'માગશર સુદ અગિયારસ (શુભ મુહૂર્ત)',
    },
    time: {
      label: 'TIME',
      gujaratiLabel: 'સમય',
      primary: '6:00 PM onwards',
      gujarati: 'સાંજે ૬:૦૦ કલાકથી',
      note: 'મામેરું વધામણાં અને સ્નેહ ભોજન',
    },
    venue: {
      label: 'VENUE',
      gujaratiLabel: 'સ્થળ',
      primary: 'Shri Sundaram Hall, Ahmedabad',
      gujarati: 'શ્રી સુંદરમ હોલ, અમદાવાદ',
      address: 'Sindhu Bhavan Marg, Bodakdev, Ahmedabad, Gujarat 380054 (Demo Venue)',
      mapUrl: 'https://www.google.com/maps/search/?api=1&query=Shri+Sundaram+Hall+Ahmedabad',
    },
  },

  // Section 6: Hosts / Nimantrak
  hosts: {
    heading: 'નિમંત્રક',
    englishHeading: 'With Warmest Regards',
    familyName: 'શ્રી પટેલ પરિવાર',
    familyNameEnglish: 'Shri Patel Family (Demo Hosts)',
    closingMessage:
      'આપના આગમનથી અમારા આંગણે આનંદ અને ઉમંગના રંગો ખીલી ઊઠશે. પરિવારજનો સહ પધારી શુભ પ્રસંગની શોભા વધારવા અને નવદંપતીને આશીર્વાદ આપવા ભાવભર્યું આમંત્રણ છે.',
  },

  // Section 7: Footer & Branding
  footer: {
    closingWishes: 'શુભમ ભવતુ · આપના સ્નેહ અને આશીર્વાદ સદા અમારા પર રહે',
    madeWithLove: 'Made with love by Atelier & Pixels',
    brandName: 'ATELIER & PIXELS',
    brandTagline: 'Digital Invitations, Crafted with Love.',
  },

  // WhatsApp Share Message Template
  share: {
    whatsappText:
      '॥ શ્રી ગણેશાય નમઃ ॥\n\nમામેરું આમંત્રણ — શ્રી પટેલ પરિવાર\n\nસ્નેહના બંધન અને શુભ પ્રસંગોની આ પવિત્ર ઘડીએ અમારા આંગણે પધારવા આપ સૌનું હાર્દિક સ્વાગત છે.\n\n📅 તારીખ: Saturday, 20 December 2026\n🕕 સમય: 6:00 PM onwards\n📍 સ્થળ: Shri Sundaram Hall, Ahmedabad\n\nઆમંત્રણ જોવા માટે નીચેની લિંક ખોલો:\n',
  },
};
