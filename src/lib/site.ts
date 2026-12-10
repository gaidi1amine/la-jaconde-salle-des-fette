// Single source of truth for the business. Fill ONLY with verified facts from
// the prospect report (reports/<id>_<slug>.md). Leave a field undefined rather
// than inventing it: components hide themselves when data is missing.

export type Locale = "fr" | "ar";

export const site = {
  name: "La Joconde",
  nameAr: undefined as string | undefined,
  /** Local format, digits only, e.g. "93346916". */
  phone: "28888885" as string | undefined,
  /** Only if the business PUBLICLY lists WhatsApp. Never assume. */
  whatsapp: "28888885" as string | undefined,
  email: "lajocondesousse@gmail.com" as string | undefined,
  address: "Zone Industrielle, Kalaa Kebira, Sousse 4060" as string | undefined,
  addressAr: undefined as string | undefined,
  city: "Sousse",
  /** Google Maps place URL (share link). */
  mapsUrl: "https://www.google.com/maps/place/Salle+des+f%C3%AAtes+La+Joconde/@35.9010368,10.5299436,17z/data=!3m1!4b1!4m6!3m5!1s0x12fd894ccbc4eba7:0x6cfb3f3e334948ae" as string | undefined,
  /** Coordinates for schema.org and the map embed, if known. */
  geo: { lat: 35.9010368, lng: 10.5299436 } as { lat: number; lng: number } | undefined,
  /** Opening hours as schema.org strings, e.g. ["Mo-Fr 09:00-18:00", "Sa 09:00-13:00"]. */
  hours: [] as string[],
  social: {
    facebook: "https://www.facebook.com/Lajocondesousse/" as string | undefined,
    instagram: undefined as string | undefined,
  },
  /** schema.org type: Dentist, MedicalClinic, RealEstateAgent, Hotel, LodgingBusiness, AutoRental, FurnitureStore, BeautySalon, Restaurant, ... */
  schemaType: "EventVenue",
  /** true while this is a sales preview: shows the discreet preview notice. */
  isPreview: true,
  plusCode: "WG2H+CX Sousse",
  /** Google rating as read 2026-12-10. */
  rating: { value: "4,1", count: 38, dist: [21, 9, 4, 0, 4] },
};

/** +216 international form for links. */
export const intlPhone = (local: string) => `+216${local.replace(/\D/g, "").replace(/^216/, "")}`;

/** Display form: "93 346 916". */
export const displayPhone = (local: string) =>
  local.replace(/\D/g, "").replace(/^216/, "").replace(/(\d{2})(\d{3})(\d{3})/, "$1 $2 $3");

export const waLink = (local: string, text?: string) =>
  `https://wa.me/${intlPhone(local).slice(1)}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const dirOf = (locale: Locale) => (locale === "ar" ? "rtl" : "ltr");
