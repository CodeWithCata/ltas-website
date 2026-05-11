export const siteConfig = {
  name: "Liceul Teoretic Anghel Saligny",
  shortName: "Anghel Saligny",
  location: "Cernavodă, România",
  address: "Str. Anghel Saligny, Nr. 1, Cernavodă, Județul Constanța",
  phone: "+40 241 123 456",
  email: "contact@liceulanghelsaligny.ro",
  founded: 1972,
  social: {
    facebook: "https://facebook.com/anghelsaligny",
    instagram: "https://instagram.com/anghelsaligny",
    youtube: "https://youtube.com/@anghelsaligny",
  },
} as const;

export type SiteConfig = typeof siteConfig;