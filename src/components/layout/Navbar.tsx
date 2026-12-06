import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { site } from "../../config/site";
import { useActiveSection } from "../../hooks/useActiveSection";
import { useFocusTrap } from "../../hooks/useFocusTrap";
import { useLang } from "../../hooks/useLang";
import { setLanguage } from "../../i18n";
import { cn } from "../../lib/cn";
import { Logo } from "../brand/Logo";

const NAV_ITEMS = [
  { id: "home", label: "nav.home" },
  { id: "about", label: "nav.about" },
  { id: "services", label: "nav.services" },
  { id: "gallery", label: "nav.gallery" },
  { id: "contact", label: "nav.contact" },
] as const;

const NAV_IDS = NAV_ITEMS.map((item) => item.id);

export function Navbar() {
  const { t, i18n } = useTranslation();
  const lang = useLang();
  const active = useActiveSection(NAV_IDS);
  const reduce = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  useFocusTrap(open, panelRef, () => setOpen(false));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };

  const hiddenX = i18n.dir() === "rtl" ? "-100%" : "100%";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
        scrolled ? "border-steel bg-white/90 py-2 shadow-card backdrop-blur-xl" : "border-steel/70 bg-white/80 py-3 backdrop-blur-md",
      )}
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-glow to-transparent" />
      <div className="mx-auto flex w-full max-w-content items-center gap-3 px-4 sm:px-6 lg:px-8">
        <a href="#home" aria-label={site.shortName[lang]} className="min-w-0 rounded-full" onClick={(event) => { event.preventDefault(); go("home"); }}>
          <Logo variant="mark" lang={lang} className="h-10 w-10 sm:hidden" />
          <Logo variant="full" lang={lang} className="hidden sm:inline-flex" />
        </a>

        <nav aria-label={t("nav.menu")} className="ms-auto hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? "true" : undefined}
              onClick={(event) => {
                event.preventDefault();
                go(item.id);
              }}
              className={cn(
                "rounded-full px-3 py-2 text-sm font-medium transition",
                active === item.id ? "text-glow" : "text-muted hover:text-light",
              )}
            >
              {t(item.label)}
            </a>
          ))}
        </nav>

        <div className="ms-auto flex items-center gap-2 lg:ms-3">
          <div role="group" aria-label={t("nav.language")} className="flex rounded-full border border-steel bg-coal/70 p-1">
            <button
              type="button"
              aria-pressed={lang === "en"}
              aria-label={t("nav.switchToEnglish")}
              onClick={() => setLanguage("en")}
              className={cn(
                "min-h-9 min-w-9 rounded-full px-2 text-xs font-bold",
                lang === "en" ? "bg-glow text-night" : "text-muted",
              )}
            >
              EN
            </button>
            <button
              type="button"
              aria-pressed={lang === "ar"}
              aria-label={t("nav.switchToArabic")}
              onClick={() => setLanguage("ar")}
              className={cn(
                "min-h-9 min-w-9 rounded-full px-2 font-display text-base font-bold",
                lang === "ar" ? "bg-glow text-night" : "text-muted",
              )}
            >
              ع
            </button>
          </div>
          <a
            href={`tel:${site.phone.tel}`}
            className="hidden min-h-11 items-center gap-2 rounded-full bg-gradient-to-br from-glow to-glow-2 px-4 text-sm font-semibold text-night shadow-glow lg:inline-flex"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            {t("nav.callNow")}
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-steel text-light lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t("nav.closeMenu") : t("nav.openMenu")}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open ? (
          <>
            <div className="fixed inset-0 z-[60] bg-black/60 lg:hidden" onClick={() => setOpen(false)} />
            <motion.div
              id="mobile-menu"
              ref={panelRef}
              role="dialog"
              aria-modal="true"
              aria-label={t("nav.menu")}
              className="fixed inset-y-0 end-0 z-[70] flex w-[min(100%,20rem)] flex-col gap-2 border-s border-steel bg-coal p-5 lg:hidden"
              initial={reduce ? false : { x: hiddenX }}
              animate={{ x: 0 }}
              exit={reduce ? undefined : { x: hiddenX }}
              transition={{ type: "tween", duration: 0.28 }}
            >
              <div className="mb-3 flex items-center justify-between">
                <Logo variant="full" lang={lang} />
                <button
                  type="button"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-steel"
                  aria-label={t("nav.closeMenu")}
                  onClick={() => setOpen(false)}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  aria-current={active === item.id ? "true" : undefined}
                  onClick={(event) => {
                    event.preventDefault();
                    go(item.id);
                  }}
                  className={cn(
                    "rounded-2xl px-3 py-3 text-lg font-semibold",
                    active === item.id ? "bg-glow/15 text-glow" : "text-light",
                  )}
                >
                  {t(item.label)}
                </a>
              ))}
              <a
                href={`tel:${site.phone.tel}`}
                className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gradient-to-br from-glow to-glow-2 px-4 font-semibold text-night"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {t("nav.callNow")}
              </a>
            </motion.div>
          </>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
