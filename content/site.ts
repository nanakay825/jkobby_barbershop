// content/site.ts
export const site = {
  name: "JKOBBY BARBERSHOP",
  tagline: "Look Good. Feel Good. Book your chair today.",
  whatsapp: "233558700221",
  phoneDisplay: "055 870 0221", // For display purposes
  phoneLink: "+233558700221",   // For the tel: link
  email: "kpobijames@gmail.com",

  location: {
    label: "Zenu, Kpone-Katamanso Municipal District",
    gps: "GB-065-6347",
    address: "Zenu, Kpone-Katamanso Municipal District, Greater Accra Region, Ghana",
    coords: { lat: 5.71218, lng: -0.051064 },
    mapsLink: "https://maps.app.goo.gl/dgATGyNnsCvgK8Lf7",
    mapEmbed: "https://www.google.com/maps?q=JKOBBY+BARBER+SHOP,+Zenu,+Ghana&z=17&output=embed",
  },

  socials: {
    tiktok: "https://www.tiktok.com/@jkobbyindustries",
  },

  hours: [
    { day: "Mon, Wed - Sat", open: "8:00 AM", close: "9:00 PM" },
    { day: "Sunday", open: "2:00 PM", close: "9:00 PM" },
    { day: "Tuesday", open: "Closed", close: "" },
  ],
} as const;