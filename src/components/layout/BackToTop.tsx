import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { useTranslation } from "react-i18next";

export function BackToTop() {
  const { t } = useTranslation();
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label={t("float.top")}
      onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
      className="fixed bottom-24 end-4 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-steel bg-coal text-light shadow-card sm:end-6"
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
