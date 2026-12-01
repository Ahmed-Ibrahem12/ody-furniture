import { useEffect, useRef, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { m } from "framer-motion";
import {
  ArrowRight,
  ShoppingCart,
  ShieldCheck,
  Truck,
  RotateCcw,
  Check,
  Minus,
  Plus,
} from "lucide-react";
import furnitureProducts, {
  getEffectivePrice,
  getProductText,
} from "@/data/furnituredata";
import { addToCart } from "@/redux/slices/cartSlice";
import ProductCard from "@/components/ProductCard";
import SectionTitle from "@/components/SectionTitle";
import { useI18n } from "@/i18n/context";

const container = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.05 } },
};
const item = {
  hidden: { opacity: 0, y: 10 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.3, ease: "easeOut" } },
};

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { lang, t, formatPrice } = useI18n();
  const [isAdded, setIsAdded] = useState(false);
  const [qty, setQty] = useState(1);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const product = furnitureProducts.find((p) => p.id === String(id).trim());

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center py-32 px-6 text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          {t("product.notFoundTitle")}
        </h1>
        <p className="text-gray-600 mb-6 text-sm">{t("product.notFoundText")}</p>
        <Link
          to="/products"
          className="bg-ink text-white px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-brand-ink transition-colors duration-300"
        >
          {t("product.back")}
        </Link>
      </div>
    );
  }

  const text = getProductText(product, lang);
  const hasDiscount = product.discountPercentage > 0;
  const finalPrice = getEffectivePrice(product);

  const relatedProducts = furnitureProducts
    .filter((p) => p.room === product.room && p.id !== product.id)
    .slice(0, 4);

  const stockHash = product.id
    .split("")
    .reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const stockCount = 2 + (stockHash % 15);

  const handleAddToCart = () => {
    for (let i = 0; i < qty; i++) dispatch(addToCart(product));
    setIsAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setIsAdded(false), 1500);
  };

  // لو جاي من جوه الموقع ارجع خطوة، ولو فاتح الرابط مباشرة روح لصفحة المنتجات
  const goBack = () =>
    window.history.state?.idx > 0 ? navigate(-1) : navigate("/products");

  return (
    <div className="min-h-screen bg-gray-50 py-10 md:py-16 px-4 md:px-8 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <button
          type="button"
          onClick={goBack}
          className="flex items-center gap-1.5 text-gray-600 hover:text-gray-900 mb-8 font-medium text-sm transition-colors duration-200"
        >
          <ArrowRight className="w-4 h-4 ltr:rotate-180" />
          {t("product.back")}
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* الصورة */}
          <m.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="lg:col-span-6"
          >
            <div className="relative aspect-square md:aspect-4/3 lg:aspect-square bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 p-4 md:p-6">
              <img
                src={product.image || product.thumbnail}
                alt={text.title}
                fetchPriority="high"
                className="w-full h-full object-cover rounded-2xl"
              />
              {hasDiscount && (
                <span className="absolute top-6 start-6 md:top-8 md:start-8 bg-brand text-ink text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                  {t("common.off", { n: product.discountPercentage })}
                </span>
              )}
            </div>
          </m.div>

          {/* المعلومات */}
          <m.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="lg:col-span-6 flex flex-col"
          >
            <m.div variants={item}>
              <Link
                to={`/products?room=${product.room}`}
                className="inline-block text-xs font-bold text-brand-ink bg-brand/15 hover:bg-brand/25 px-3 py-1 rounded-full mb-4 transition-colors"
              >
                {t(`rooms.${product.room}`)}
              </Link>
            </m.div>

            <m.h1
              variants={item}
              className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 leading-tight"
            >
              {text.title}
            </m.h1>

            <m.p
              variants={item}
              className="text-gray-600 text-sm md:text-base leading-relaxed mb-6"
            >
              {text.description}
            </m.p>

            <m.dl
              variants={item}
              className="grid grid-cols-2 gap-4 bg-white p-4 rounded-2xl border border-gray-100 mb-6"
            >
              <div>
                <dt className="text-xs text-gray-500">{t("product.wood")}</dt>
                <dd className="text-sm font-bold text-gray-900 mt-0.5">{text.wood_type}</dd>
              </div>
              <div className="border-s border-gray-100 ps-4">
                <dt className="text-xs text-gray-500">{t("product.finish")}</dt>
                <dd className="text-sm font-bold text-gray-900 mt-0.5">{text.finish}</dd>
              </div>
            </m.dl>

            <m.div variants={item} className="flex flex-wrap items-baseline gap-x-4 mb-3">
              <span className="text-3xl font-bold text-brand-ink">{formatPrice(finalPrice)}</span>
              {hasDiscount && (
                <span className="text-gray-500 line-through text-base">
                  {formatPrice(product.price)}
                </span>
              )}
            </m.div>

            <m.div variants={item} className="mb-8">
              {stockCount <= 4 ? (
                <span className="inline-flex items-center gap-1.5 text-red-700 text-xs font-bold bg-red-50 px-3 py-1.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
                  {t("product.lowStock", { n: stockCount })}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-green-800 text-xs font-bold bg-green-50 px-3 py-1.5 rounded-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-600" />
                  {t("product.inStock")}
                </span>
              )}
            </m.div>

            {/* الكمية + زر الإضافة */}
            <m.div variants={item} className="flex gap-3 mb-8">
              <div className="flex items-center rounded-xl border border-gray-200 bg-white">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(q + 1, stockCount))}
                  className="w-11 h-full flex items-center justify-center text-gray-600 hover:text-brand-ink"
                  aria-label={t("cart.increase")}
                >
                  <Plus size={16} />
                </button>
                <span className="w-8 text-center font-bold" aria-live="polite">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(q - 1, 1))}
                  disabled={qty <= 1}
                  className="w-11 h-full flex items-center justify-center text-gray-600 hover:text-brand-ink disabled:opacity-30"
                  aria-label={t("cart.decrease")}
                >
                  <Minus size={16} />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                className={`flex-1 flex items-center justify-center gap-2 py-4 rounded-xl font-bold text-sm transition-colors duration-200 shadow-sm active:scale-[0.98] ${
                  isAdded
                    ? "bg-green-700 text-white"
                    : "bg-ink text-white hover:bg-brand-ink"
                }`}
              >
                {isAdded ? <Check className="w-5 h-5" /> : <ShoppingCart className="w-5 h-5" />}
                {isAdded ? t("product.added") : t("product.add")}
              </button>
            </m.div>

            <m.ul
              variants={item}
              className="border-t border-gray-200 pt-6 grid grid-cols-3 gap-2 text-center text-[11px] md:text-xs text-gray-600 font-medium"
            >
              <li className="flex flex-col items-center gap-1.5">
                <Truck className="w-5 h-5 text-brand-ink" />
                {t("product.freeDelivery")}
              </li>
              <li className="flex flex-col items-center gap-1.5 border-x border-gray-200 px-2">
                <ShieldCheck className="w-5 h-5 text-brand-ink" />
                {t("product.warranty")}
              </li>
              <li className="flex flex-col items-center gap-1.5">
                <RotateCcw className="w-5 h-5 text-brand-ink" />
                {t("product.returns")}
              </li>
            </m.ul>
          </m.div>
        </div>

        {relatedProducts.length > 0 && (
          <section className="mt-20">
            <SectionTitle center className="mb-8">
              {t("product.related")}
            </SectionTitle>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
              {relatedProducts.map((related) => (
                <ProductCard key={related.id} product={related} size="sm" />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}

export default ProductDetails;
