import { useEffect, useState } from "react";
import { AnimatePresence, m } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useI18n } from "@/i18n/context";

const SCROLL_THRESHOLD = 400;

const ScrollToTop = () => {
  const { t } = useI18n();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsVisible(window.scrollY > SCROLL_THRESHOLD);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <m.button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          initial={{ opacity: 0, y: 10, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.8 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-6 end-6 z-30 w-11 h-11 rounded-full bg-ink text-white shadow-lg flex items-center justify-center hover:bg-brand-ink transition-colors duration-300"
          aria-label={t("common.backToTop")}
        >
          <ArrowUp size={20} />
        </m.button>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTop;
