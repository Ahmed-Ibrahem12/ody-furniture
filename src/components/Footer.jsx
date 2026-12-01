import { NavLink } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import { useI18n } from "@/i18n/context";

const LinkedinIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.114 20.452H3.558V9h3.556v11.452z" />
  </svg>
);

const PHONE = "01153025370";
const EMAIL = "ahmedibrahem8642@gmail.com";

const links = [
  { key: "nav.home", to: "/" },
  { key: "nav.products", to: "/products" },
  { key: "nav.about", to: "/about" },
  { key: "nav.contact", to: "/contact" },
];

const Footer = () => {
  const { t } = useI18n();

  return (
    <footer className="bg-ink text-white pt-16 pb-8 px-4 md:px-8 lg:px-16">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* لوجو ووصف */}
          <div className="flex flex-col gap-4">
            <NavLink to="/" className="text-xl font-bold text-white w-fit">
              {t("brand.first")} <span className="text-brand">{t("brand.second")}</span>
            </NavLink>
            <p className="text-gray-400 leading-relaxed text-sm">{t("footer.about")}</p>
            <a
              href="https://www.linkedin.com/in/ahmed-ibrahem122/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-10 h-10 mt-1 flex items-center justify-center rounded-full border border-gray-700 hover:border-brand hover:text-brand transition-colors duration-300"
            >
              <LinkedinIcon size={18} />
            </a>
          </div>

          {/* روابط سريعة */}
          <nav className="flex flex-col gap-3" aria-label={t("footer.quickLinks")}>
            <h3 className="text-lg font-bold mb-2">
              {t("footer.quickLinks")}
              <span className="block w-10 h-0.5 bg-brand mt-2" />
            </h3>
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className="text-gray-400 hover:text-brand transition-colors duration-300 text-sm w-fit"
              >
                {t(link.key)}
              </NavLink>
            ))}
          </nav>

          {/* تواصل معنا */}
          <div className="flex flex-col gap-3">
            <h3 className="text-lg font-bold mb-2">
              {t("footer.contactUs")}
              <span className="block w-10 h-0.5 bg-brand mt-2" />
            </h3>
            <a
              href={`tel:${PHONE}`}
              className="flex items-center gap-2 text-gray-400 hover:text-brand transition-colors duration-300 text-sm w-fit"
            >
              <Phone size={16} className="shrink-0" />
              <span dir="ltr">{PHONE}</span>
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center gap-2 text-gray-400 hover:text-brand transition-colors duration-300 text-sm w-fit break-all"
            >
              <Mail size={16} className="shrink-0" />
              <span dir="ltr">{EMAIL}</span>
            </a>
            <p className="flex items-center gap-2 text-gray-400 text-sm">
              <MapPin size={16} className="shrink-0" />
              {t("footer.location")}
            </p>
          </div>
        </div>

        <div className="w-full h-px bg-gray-800" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-3 text-gray-400 text-xs">
          <p>{t("footer.rights", { year: new Date().getFullYear() })}</p>
          <p>{t("footer.madeWith")}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
