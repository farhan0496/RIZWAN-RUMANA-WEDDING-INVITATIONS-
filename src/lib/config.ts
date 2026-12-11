export const config = {
  couple: {
    order: "Rizwan & Rumana",
    groomFirst: "Rizwan",
    brideFirst: "Rumana",
    groom: {
      name: "Rizwan",
      father: "A.C. Eramullan",
      mother: "Hyrunnisa Sulaiman",
      siblings: ["Irfan", "Riza"],
    },
    bride: {
      name: "Rumana",
      father: "Ismail T.P",
      mother: "Sareena K",
      paternalGrandparents: [
        { name: "Mammu", late: true },
        { name: "Aleema", late: true },
      ],
      maternalGrandparents: [
        { name: "Muhammed K", late: true },
        { name: "Asiya K", late: true },
      ],
      siblings: ["Saifudeensha", "Sahir Nakash"],
    },
  },
  wedding: {
    displayDate: "26 December 2026",
    displayDateShort: "26 · 12 · 2026",
    isoDateTime: "2026-12-26T00:00:00+05:30",
  },
  celebration: {
    eventTitle: "Wedding Ceremony · Nikah",
    date: "26 December 2026",
    time: "",
    venueName: "",
    venueAddress: "",
  },
  location: {
    venueName: "",
    venueAddress: "",
    directionsUrl: "",
  },
  footer: {
    thanks:
      "Thank you for being part of our special beginning. Your presence, love, and prayers mean the world to us.",
  },
} as const;

export const isPlaceholder = (v: string) => v.trim() === "";