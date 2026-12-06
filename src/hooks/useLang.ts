import { useTranslation } from "react-i18next";
import type { Lang } from "../config/site";
import { toLang } from "../lib/language";

export function useLang(): Lang {
  const { i18n } = useTranslation();
  return toLang(i18n.language);
}
