import { useState } from "react";
import { m } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import craftImg from "../assets/austin-ramsey-rbi4q0-b-8g-unsplash (2).jpg?w=900&format=webp";
import furnitureProducts from "@/data/furnituredata";
import { useI18n } from "@/i18n/context";
import ProductCard from "./ProductCard";
import SectionTitle from "./SectionTitle";
import Testimonials from "./Testimonials";

const collections = ["living", "bedroom", "dining"]
  .map((room) => {
    const product = furnitureProducts.find((p) => p.room === room);
    return product ? { room, src: product.thumbnail } : null;
  })
  .filter(Boolean);

const bestSellers = furnitureProducts
  .slice()
  .sort((a, b) => b.discountPercentage - a.discountPercentage)
  .slice(0, 8);

const fadeIn = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay },
});

const Newsletter = () => {
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | invalid | done

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setStatus("invalid");
      return;
    }
    setStatus("done");
    setEmail("");
  };

  return (
    <section className="flex flex-col gap-4 items-center justify-center py-16 px-4 bg-gray-50 text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
        {t("newsletter.title")}
      </h2>
      <p className="text-gray-600 max-w-xl">{t("newsletter.text")}</p>

      {status === "done" ? (
        <p
          role="status"
          className="mt-4 flex items-center gap-2 text-green-800 bg-green-50 border border-green-100 rounded-xl px-5 py-3 text-sm font-medium"
        >
          <CheckCircle2 size={18} />
          {t("newsletter.success")}
        </p>
      ) : (
        <form
          noValidate
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-3 mt-4 w-full max-w-md"
        >
          <div className="flex-1">
            <label htmlFor="newsletter-email" className="sr-only">
              {t("newsletter.placeholder")}
            </label>
            <input
              id="newsletter-email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === "invalid") setStatus("idle");
              }}
              placeholder={t("newsletter.placeholder")}
              aria-invalid={status === "invalid"}
              aria-describedby={status === "invalid" ? "newsletter-error" : undefined}
              className={`w-full px-4 py-3 rounded-xl border bg-white text-start focus:outline-none focus:ring-4 ${
                status === "invalid"
                  ? "border-red-300 focus:ring-red-100"
                  : "border-gray-300 focus:border-brand focus:ring-brand/20"
              }`}
            />
            {status === "invalid" && (
              <p id="newsletter-error" className="text-red-600 text-xs mt-1.5 text-start">
                {t("newsletter.invalid")}
              </p>
            )}
          </div>
          <button
            type="submit"
            className="h-[50px] bg-ink text-white px-7 rounded-xl font-medium hover:bg-brand-ink transition-colors duration-300"
          >
            {t("newsletter.button")}
          </button>
        </form>
      )}
    </section>
  );
};

const Featured = () => {
  const { t } = useI18n();
  const stats = t("featured.stats");

  return (
    <div className="flex flex-col">
      {/* المجموعات المختارة */}
      <section className="bg-white py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-6xl mx-auto flex flex-col gap-8">
          <SectionTitle>{t("featured.collections")}</SectionTitle>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {collections.map((item, index) => (
              <m.div key={item.room} {...fadeIn(index * 0.1)}>
                <Link
                  to={`/products?room=${item.room}`}
                  className="relative block overflow-hidden rounded-2xl group shadow-md bg-ink"
                >
                  <img
                    src={item.src}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-0 start-0 p-6 w-full">
                    <h3 className="text-white text-2xl font-bold drop-shadow-md">
                      {t(`rooms.${item.room}`)}
                    </h3>
                    <div className="h-1 w-8 bg-brand mt-2 rounded-full group-hover:w-20 transition-all duration-500 ease-out" />
                  </div>
                </Link>
              </m.div>
            ))}
          </div>
        </div>
      </section>

      {/* الأكثر مبيعاً */}
      <section className="bg-gray-50 py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-6xl mx-auto flex flex-col gap-8">
          <SectionTitle>{t("featured.bestSellers")}</SectionTitle>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
            {bestSellers.map((product, index) => (
              <m.div key={product.id} {...fadeIn((index % 4) * 0.06)}>
                <ProductCard product={product} size="sm" />
              </m.div>
            ))}
          </div>

          <Link
            to="/products"
            className="mx-auto flex items-center gap-2 border border-gray-300 hover:border-ink text-gray-900 font-medium text-sm px-6 py-3 rounded-xl transition-colors duration-200"
          >
            {t("featured.browseAll")}
            <ArrowLeft size={16} className="ltr:rotate-180" />
          </Link>
        </div>
      </section>

      <Testimonials />

      {/* فن الصناعة اليدوية */}
      <section className="bg-white py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-10 items-center justify-between">
          <m.div
            {...fadeIn()}
            className="flex flex-col gap-5 max-w-xl"
          >
            <SectionTitle>{t("featured.craftTitle")}</SectionTitle>
            <p className="text-gray-600 leading-relaxed">{t("featured.craftText")}</p>
            <p className="text-gray-800 font-medium italic border-s-4 border-brand ps-4">
              {t("featured.craftQuote")}
            </p>

            <dl className="flex flex-row gap-8 mt-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <dt className="sr-only">{stat.label}</dt>
                  <dd className="font-bold text-2xl text-brand-ink">{stat.number}</dd>
                  <dd className="text-gray-600 text-sm mt-1">{stat.label}</dd>
                </div>
              ))}
            </dl>
          </m.div>

          <m.div {...fadeIn(0.1)} className="w-full md:w-auto">
            <img
              src={craftImg}
              alt={t("featured.craftAlt")}
              loading="lazy"
              decoding="async"
              className="w-full md:w-[420px] h-80 object-cover rounded-2xl shadow-lg"
            />
          </m.div>
        </div>
      </section>

      <Newsletter />
    </div>
  );
};

export default Featured;
