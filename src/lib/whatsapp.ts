import { site } from "../config/site";

export function buildWhatsAppUrl(message: string): string {
  return `${site.phone.whatsapp}?text=${encodeURIComponent(message)}`;
}
