import type { Lang } from "../config/site";

export function toLang(language: string | undefined): Lang {
  return language?.toLowerCase().startsWith("ar") ? "ar" : "en";
}
