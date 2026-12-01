import { m } from "framer-motion";
import { Phone, Mail, MapPin } from "lucide-react";
import { useI18n } from "@/i18n/context";

const LinkedinIcon = ({ size = 22 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.114 20.452H3.558V9h3.556v11.452z" />
  </svg>
);

const EMAIL = "ahmedibrahem8642@gmail.com";

const Contact = () => {
  const { t } = useI18n();

  const methods = [
    { icon: Phone, label: t("contact.call"), value: "01153025370", href: "tel:01153025370", ltr: true },
    { icon: Mail, label: t("contact.email"), value: EMAIL, href: `mailto:${EMAIL}`, ltr: true },
    {
      icon: LinkedinIcon,
      label: t("contact.follow"),
      value: "LinkedIn",
      href: "https://www.linkedin.com/in/ahmed-ibrahem122/",
      external: true,
      ltr: true,
    },
    { icon: MapPin, label: t("contact.location"), value: t("contact.locationValue") },
  ];

  return (
    <div className="flex flex-col">
      <section className="bg-ink py-20 px-4 text-center text-white">
        <m.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl md:text-5xl font-bold"
        >
          {t("contact.title")}
        </m.h1>
        <m.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-gray-300 mt-4 max-w-lg mx-auto"
        >
          {t("contact.subtitle")}
        </m.p>
      </section>

      <section className="bg-white py-16 px-4 md:px-8 lg:px-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {methods.map((item, i) => {
            const Icon = item.icon;
            const Wrapper = item.href ? m.a : m.div;
            return (
              <Wrapper
                key={item.label}
                {...(item.href && {
                  href: item.href,
                  target: item.external ? "_blank" : undefined,
                  rel: item.external ? "noopener noreferrer" : undefined,
                })}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className={`flex flex-col items-center text-center gap-3 p-8 rounded-2xl border border-gray-100 shadow-sm transition-all duration-300 ${
                  item.href ? "hover:shadow-md hover:-translate-y-1 hover:border-brand/40" : ""
                }`}
              >
                <span className="w-14 h-14 rounded-full bg-brand/15 flex items-center justify-center text-brand-ink">
                  <Icon size={24} />
                </span>
                <h2 className="text-gray-900 font-bold">{item.label}</h2>
                <p className="text-gray-600 text-sm break-all" dir={item.ltr ? "ltr" : undefined}>
                  {item.value}
                </p>
              </Wrapper>
            );
          })}
        </div>
      </section>

      <section className="bg-gray-50 py-16 px-4 text-center">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">{t("contact.ctaTitle")}</h2>
        <p className="text-gray-600 mt-3 max-w-lg mx-auto">{t("contact.ctaText")}</p>
        <a
          href={`mailto:${EMAIL}`}
          className="inline-block mt-6 bg-brand hover:bg-brand-hover text-ink font-bold px-8 py-3 rounded-xl transition-colors duration-300"
        >
          {t("contact.ctaButton")}
        </a>
      </section>
    </div>
  );
};

export default Contact;
