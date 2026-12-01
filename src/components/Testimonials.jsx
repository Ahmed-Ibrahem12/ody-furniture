import { m } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { useI18n } from "@/i18n/context";

const RATINGS = [5, 5, 4];

const Testimonials = () => {
  const { t } = useI18n();
  const items = t("testimonials.items");

  return (
    <section className="bg-white py-16 px-4 md:px-8 lg:px-16">
      <m.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-3"
      >
        {t("testimonials.title")}
      </m.h2>
      <p className="text-gray-600 text-center mb-12 max-w-lg mx-auto">
        {t("testimonials.subtitle")}
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {items.map((item, index) => (
          <m.figure
            key={item.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-gray-50 rounded-2xl p-6 flex flex-col gap-4 border border-gray-100"
          >
            <Quote className="text-brand" size={28} aria-hidden="true" />

            <blockquote className="text-gray-700 text-sm leading-relaxed flex-1">
              {item.text}
            </blockquote>

            <div
              className="flex items-center gap-1"
              role="img"
              aria-label={`${RATINGS[index]}/5`}
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className={
                    i < RATINGS[index]
                      ? "text-brand fill-brand"
                      : "text-gray-200 fill-gray-200"
                  }
                />
              ))}
            </div>

            <figcaption className="flex items-center gap-3 pt-3 border-t border-gray-200">
              <span
                className="w-10 h-10 rounded-full bg-brand/15 flex items-center justify-center text-brand-ink font-bold text-sm shrink-0"
                aria-hidden="true"
              >
                {item.name.charAt(0)}
              </span>
              <span>
                <span className="block font-bold text-gray-900 text-sm">{item.name}</span>
                <span className="block text-gray-500 text-xs">{item.city}</span>
              </span>
            </figcaption>
          </m.figure>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
