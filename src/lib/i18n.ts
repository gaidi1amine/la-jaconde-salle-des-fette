import type { Locale } from "./site";

// UI strings only. Page copy lives in the page/section components, written
// natively per language (Arabic is written, not machine-translated word for word).
export const ui = {
  fr: {
    skip: "Aller au contenu",
    call: "Appeler",
    whatsapp: "WhatsApp",
    directions: "Itinéraire",
    menu: "Menu",
    close: "Fermer",
    switchTo: "العربية",
    previewNotice: "Aperçu de proposition, réalisé pour présentation",
    loadMap: "Afficher la carte",
  },
  ar: {
    skip: "انتقل إلى المحتوى",
    call: "اتصل",
    whatsapp: "واتساب",
    directions: "الاتجاهات",
    menu: "القائمة",
    close: "إغلاق",
    switchTo: "Français",
    previewNotice: "نسخة تجريبية مقترحة للعرض",
    loadMap: "عرض الخريطة",
  },
} as const satisfies Record<Locale, Record<string, string>>;

export const t = (locale: Locale) => ui[locale];

/** Path of the same page in the other locale. */
export function altPath(pathname: string, to: Locale): string {
  const clean = pathname.replace(/^\/ar(?=\/|$)/, "") || "/";
  return to === "ar" ? `/ar${clean === "/" ? "/" : clean}` : clean;
}
