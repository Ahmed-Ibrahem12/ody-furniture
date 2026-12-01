import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { ShoppingCart, Check } from "lucide-react";
import { addToCart } from "@/redux/slices/cartSlice";
import { getEffectivePrice, getProductText } from "@/data/furnituredata";
import { useI18n } from "@/i18n/context";

// كارت المنتج المستخدم في الرئيسية وصفحة المنتجات و"قد يعجبك أيضاً"
// size="sm" للكروت الصغيرة، و showCartButton لزرار الإضافة السريعة للسلة
const ProductCard = ({ product, size = "md", showCartButton = false }) => {
  const { lang, t, formatPrice } = useI18n();
  const dispatch = useDispatch();
  const [isAdded, setIsAdded] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const text = getProductText(product, lang);
  const hasDiscount = product.discountPercentage > 0;
  const small = size === "sm";

  const handleAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(addToCart(product));
    setIsAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setIsAdded(false), 1200);
  };

  return (
    <Link
      to={`/products/${product.id}`}
      className={`group block bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-200 ${
        small ? "p-3" : "p-4"
      }`}
    >
      <div
        className={`relative overflow-hidden rounded-lg bg-gray-100 ${
          small ? "mb-3" : "mb-4"
        }`}
      >
        <img
          src={product.thumbnail}
          alt={text.title}
          loading="lazy"
          decoding="async"
          width="400"
          height="300"
          className={`w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
            small ? "h-36" : "h-48"
          }`}
        />
        {hasDiscount && (
          <span className="absolute top-2 start-2 bg-brand text-ink text-[11px] font-bold px-2 py-0.5 rounded-md">
            {t("common.off", { n: product.discountPercentage })}
          </span>
        )}

        {showCartButton && (
          <button
            type="button"
            onClick={handleAdd}
            className={`absolute bottom-2 end-2 w-10 h-10 rounded-full flex items-center justify-center shadow-md transition-colors duration-150 ${
              isAdded
                ? "bg-green-700 text-white"
                : "bg-white text-gray-800 hover:bg-ink hover:text-white"
            }`}
            aria-label={t("products.addToCart", { title: text.title })}
          >
            {isAdded ? <Check size={17} /> : <ShoppingCart size={17} />}
          </button>
        )}
      </div>

      <h3
        className={`font-bold text-gray-900 truncate ${
          small ? "text-sm" : "text-base"
        }`}
      >
        {text.title}
      </h3>

      {!small && (
        <p className="text-gray-500 text-xs mt-1 truncate">
          {text.wood_type} · {text.finish}
        </p>
      )}

      <div className="flex flex-wrap items-baseline gap-x-2 mt-1.5">
        <span className={`text-brand-ink font-bold ${small ? "text-sm" : ""}`}>
          {formatPrice(getEffectivePrice(product))}
        </span>
        {hasDiscount && (
          <span className="text-gray-500 text-xs line-through">
            {formatPrice(product.price)}
          </span>
        )}
      </div>
    </Link>
  );
};

export default ProductCard;
