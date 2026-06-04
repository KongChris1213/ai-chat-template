// ============================================================
//  UDFYLD DENNE FIL FOR HVER NY KUNDE
//  Det er den eneste fil du skal redigere for at komme i gang!
// ============================================================

const KUNDE = {

  // ── Grundoplysninger ─────────────────────────────────────
  navn:       "Virksomhedens navn",          // f.eks. "The Barber Studio"
  type:       "Type virksomhed",             // f.eks. "Herrefrisør"
  adresse:    "Adresse, By",
  website:    "www.eksempel.dk",
  telefon:    "XX XX XX XX",                 // eller null hvis ingen
  instagram:  "@instagramnavn",              // eller null hvis ingen
  email:      "kontakt@eksempel.dk",

  // ── Åbningstider ─────────────────────────────────────────
  åbningstider: {
    "Mandag–fredag": "09:00–17:00",
    "Lørdag":        "10:00–14:00",
    "Søndag":        "Lukket",
  },

  // ── Services & priser ────────────────────────────────────
  // Tilføj eller fjern linjer efter behov
  services: [
    { navn: "Service 1", pris: "XXX kr" },
    { navn: "Service 2", pris: "fra XXX kr" },
    { navn: "Service 3", pris: "XXX kr" },
  ],

  // ── Aktuelt tilbud (eller null hvis ingen) ───────────────
  tilbud: "🎉 Beskriv evt. tilbud her — eller sæt til null",
  // tilbud: null,

  // ── Booking ──────────────────────────────────────────────
  bookingLink: "https://book.eksempel.dk",   // eller null
  bookingSystem: "SimplyBook.me",            // f.eks. SimplyBook.me / Acuity / Manuel

  // ── Om virksomheden ──────────────────────────────────────
  om: "Kort beskrivelse af virksomheden til chat-assistenten. Jo mere specifik, jo bedre svar.",

  // ── Chat-design ──────────────────────────────────────────
  // Primærfarve (guld er standard — skift til kundens brandfarve)
  farve: "#c9a84c",

  // Hurtigvalg-knapper der vises i chatten
  hurtigvalg: [
    "Priser 💈",
    "Åbningstider 🕐",
    "Book en tid 📅",
    "Find os 📍",
  ],
};

// Gør tilgængelig globalt
if (typeof module !== 'undefined') module.exports = KUNDE;
