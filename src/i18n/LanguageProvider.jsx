import { useCallback, useEffect, useMemo, useState } from "react";
import { LanguageContext } from "./context";
import translations from "./translations";

const STORAGE_KEY = "aurelien_lang";
const SUPPORTED = ["ar", "en"];

const getInitialLang = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (SUPPORTED.includes(saved)) return saved;
  } catch {
    // localStorage ممكن يبقى مقفول (وضع التصفح الخفي مثلاً)
  }
  return "ar";
};

const lookup = (dict, key) =>
  key.split(".").reduce((node, part) => (node == null ? node : node[part]), dict);

const formatNumber = (value) =>
  Number(value).toLocaleString("en-US", {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });

export default function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(getInitialLang);
  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = dir;
    document.title = translations[lang].meta.title;
    document
      .querySelector('meta[name="description"]')
      ?.setAttribute("content", translations[lang].meta.description);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // تجاهل
    }
  }, [lang, dir]);

  // t("nav.home") أو t("products.showing", { shown: 4, total: 10 })
  const t = useCallback(
    (key, vars) => {
      let value = lookup(translations[lang], key);
      if (value === undefined) value = lookup(translations.ar, key) ?? key;
      if (typeof value === "string" && vars) {
        value = value.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? "");
      }
      return value;
    },
    [lang],
  );

  const formatPrice = useCallback(
    (value) =>
      lang === "ar"
        ? `${formatNumber(value)} ج.م`
        : `EGP ${formatNumber(value)}`,
    [lang],
  );

  const value = useMemo(
    () => ({
      lang,
      dir,
      isRTL: dir === "rtl",
      t,
      formatPrice,
      setLang: (next) => SUPPORTED.includes(next) && setLangState(next),
      toggleLang: () => setLangState((prev) => (prev === "ar" ? "en" : "ar")),
    }),
    [lang, dir, t, formatPrice],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}
