import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { AnimatePresence, m } from "framer-motion";
import { Menu, X, ShoppingBag, Languages } from "lucide-react";
import { toggleCart } from "@/redux/slices/cartSlice";
import { useI18n } from "@/i18n/context";

const navItems = [
  { key: "nav.home", href: "/" },
  { key: "nav.products", href: "/products" },
  { key: "nav.about", href: "/about" },
  { key: "nav.contact", href: "/contact" },
];

const LangButton = ({ className = "", onClick }) => {
  const { t, toggleLang, lang } = useI18n();
  return (
    <button
      type="button"
      onClick={() => {
        toggleLang();
        onClick?.();
      }}
      lang={lang === "ar" ? "en" : "ar"}
      aria-label={t("lang.switchLabel")}
      className={`flex items-center gap-1.5 rounded-full border border-gray-200 px-3 h-9 text-sm font-medium text-gray-700 hover:border-brand hover:text-brand-ink transition-colors duration-200 ${className}`}
    >
      <Languages size={16} />
      {t("lang.switchTo")}
    </button>
  );
};

export default function Navbar() {
  const { t } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const [openedAt, setOpenedAt] = useState(null);
  const { pathname } = useLocation();
  const dispatch = useDispatch();
  const totalItems = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0),
  );

  // اقفل القايمة لو الصفحة اتغيرت (مثلاً بزرار الرجوع)
  if (isOpen && openedAt !== pathname) {
    setIsOpen(false);
  }

  const openMenu = () => {
    setOpenedAt(pathname);
    setIsOpen(true);
  };
  const closeMenu = () => setIsOpen(false);

  // امنع سكرول الصفحة وإنت فاتح القايمة، واقفلها بـ Esc
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  return (
    <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-40">
      <nav className="relative max-w-6xl mx-auto flex items-center justify-between h-16 md:h-18 px-4 sm:px-6">
        {/* Logo */}
        <NavLink
          to="/"
          onClick={closeMenu}
          className="text-lg sm:text-xl font-bold text-ink whitespace-nowrap"
        >
          {t("brand.first")}{" "}
          <span className="text-brand-ink">{t("brand.second")}</span>
        </NavLink>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <li key={item.href}>
              <NavLink
                to={item.href}
                end={item.href === "/"}
                className={({ isActive }) =>
                  "text-sm font-medium pb-1 border-b-2 transition-colors duration-200 " +
                  (isActive
                    ? "text-brand-ink border-brand"
                    : "text-gray-700 border-transparent hover:text-brand-ink")
                }
              >
                {t(item.key)}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Language + Cart + Hamburger */}
        <div className="flex items-center gap-1 sm:gap-2">
          <LangButton className="hidden md:flex" />

          <button
            type="button"
            onClick={() => {
              closeMenu();
              dispatch(toggleCart());
            }}
            className="relative w-11 h-11 flex items-center justify-center rounded-full hover:bg-gray-50 text-gray-700 hover:text-brand-ink transition-colors duration-200"
            aria-label={`${t("nav.cart")}${totalItems ? ` (${totalItems})` : ""}`}
          >
            <ShoppingBag size={22} strokeWidth={1.8} />
            {totalItems > 0 && (
              <span className="absolute top-0.5 end-0.5 min-w-4.5 h-4.5 px-1 flex items-center justify-center rounded-full bg-brand text-ink text-[10px] font-bold ring-2 ring-white">
                {totalItems > 99 ? "99+" : totalItems}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => (isOpen ? closeMenu() : openMenu())}
            className="md:hidden w-11 h-11 flex items-center justify-center rounded-full hover:bg-gray-50 text-gray-700 transition-colors duration-200"
            aria-label={isOpen ? t("nav.closeMenu") : t("nav.openMenu")}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu: بيظهر فوق الصفحة بدل ما يزقها لتحت */}
      <AnimatePresence>
        {isOpen && (
          <>
            <m.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMenu}
              className="md:hidden fixed inset-x-0 top-16 bottom-0 bg-black/40"
              aria-hidden="true"
            />
            <m.div
              id="mobile-menu"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="md:hidden absolute inset-x-0 top-full bg-white border-b border-gray-100 shadow-lg"
            >
              <ul className="flex flex-col px-4 pt-3">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <NavLink
                      to={item.href}
                      end={item.href === "/"}
                      onClick={closeMenu}
                      className={({ isActive }) =>
                        "flex items-center rounded-xl px-4 py-3.5 text-base font-medium transition-colors duration-200 " +
                        (isActive
                          ? "bg-brand/10 text-brand-ink"
                          : "text-gray-800 hover:bg-gray-50")
                      }
                    >
                      {t(item.key)}
                    </NavLink>
                  </li>
                ))}
              </ul>
              <div className="px-8 pt-2 pb-5">
                <LangButton onClick={closeMenu} />
              </div>
            </m.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
