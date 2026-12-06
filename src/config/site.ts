/**
 * All business facts live here. Edit this file to change the phone number,
 * hours, map, registration, and public site URL — components read from it.
 *
 * siteUrl is a placeholder. Replace it with the real domain before launch,
 * then update public/robots.txt and public/sitemap.xml to the same origin.
 */
export const site = {
  siteUrl: "https://norarasheedi.com",
  name: {
    en: "Nora Rasheedi Plumbing & Electrical Maintenance Company",
    ar: "نوره الرشيدي للسباكة والكهرباء",
  },
  shortName: {
    en: "Nora Rasheedi",
    ar: "نوره الرشيدي",
  },
  tagline: {
    en: "Plumbing • Electrical • Tile & Paint • Building Maintenance",
    ar: "سباكة • كهرباء • بلاط ودهان • صيانة مباني",
  },
  logo: {
    en: { wordmark: "NORA RASHEEDI", sub: "HOME SERVICES" },
    ar: { wordmark: "نوره الرشيدي", sub: "خدمات المنازل" },
  },
  cr: "7033987160",
  phone: {
    display: "+966 58 266 5912",
    tel: "+966582665912",
    whatsapp: "https://wa.me/966582665912",
  },
  maps: {
    link: "https://maps.app.goo.gl/ju1zYpa1bHBwnpoT7?g_st=awb",
    /**
     * Short maps.app.goo.gl links cannot be embedded.
     * Replace mapEmbedUrl with the URL from Google Maps → Share → Embed a map.
     */
    mapEmbedUrl:
      "https://www.google.com/maps?q=Nora+Al+Rasheedi+Plumbing+and+Electrical&output=embed",
  },
  country: "SA",
  countryName: {
    en: "Saudi Arabia",
    ar: "السعودية",
  },
  timezone: "Asia/Riyadh",
  payments: ["mada", "apple", "samsung", "google", "cash"] as const,
  /**
   * Working hours (owner will edit):
   * Sat–Thu 8:00 AM – 11:00 PM, Fri 4:00 PM – 11:00 PM
   * If you change the display text, update `periods` so the open/closed badge stays true.
   * `days` uses JavaScript order: 0 Sunday … 5 Friday, 6 Saturday. Minutes are from midnight.
   */
  hours: {
    display: {
      en: "Sat–Thu 8:00 AM – 11:00 PM, Fri 4:00 PM – 11:00 PM",
      ar: "السبت–الخميس 8:00 ص – 11:00 م، الجمعة 4:00 م – 11:00 م",
    },
    periods: [
      { days: [6, 0, 1, 2, 3, 4], open: 8 * 60, close: 23 * 60 },
      { days: [5], open: 16 * 60, close: 23 * 60 },
    ],
  },
} as const;

export type Lang = "en" | "ar";
export type PaymentId = (typeof site.payments)[number];
