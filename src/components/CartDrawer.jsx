import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { m, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { X, Trash2, Minus, Plus, ShoppingBag } from "lucide-react";
import {
  closeCart,
  removeFromCart,
  incrementQty,
  decrementQty,
} from "@/redux/slices/cartSlice";
import { getEffectivePrice, getProductText } from "@/data/furnituredata";
import { useI18n } from "@/i18n/context";

const CartDrawer = () => {
  const dispatch = useDispatch();
  const { lang, isRTL, t, formatPrice } = useI18n();
  const { items, isOpen } = useSelector((state) => state.cart);
  const closeRef = useRef(null);

  const subtotal = items.reduce(
    (sum, item) => sum + getEffectivePrice(item) * item.quantity,
    0,
  );
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  // اقفل بـ Esc، وامنع سكرول الصفحة ورا السلة
  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && dispatch(closeCart());
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, dispatch]);

  // السلة بتطلع من ناحية أيقونة السلة: شمال في العربي، يمين في الإنجليزي
  const hiddenX = isRTL ? "-100%" : "100%";

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <m.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => dispatch(closeCart())}
            className="fixed inset-0 bg-black/50 z-40"
            aria-hidden="true"
          />

          <m.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="cart-title"
            initial={{ x: hiddenX }}
            animate={{ x: 0 }}
            exit={{ x: hiddenX }}
            transition={{ type: "tween", duration: 0.3, ease: "easeOut" }}
            className="fixed top-0 end-0 h-full w-full sm:w-[420px] bg-white z-50 flex flex-col shadow-2xl"
          >
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <h2 id="cart-title" className="text-lg font-bold text-gray-900">
                {t("cart.title", { count: totalItems })}
              </h2>
              <button
                ref={closeRef}
                type="button"
                onClick={() => dispatch(closeCart())}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 text-gray-600 transition-colors duration-200"
                aria-label={t("cart.close")}
              >
                <X size={20} />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6">
                <ShoppingBag size={56} className="text-gray-300" />
                <p className="text-gray-600 text-sm">{t("cart.empty")}</p>
                <Link
                  to="/products"
                  onClick={() => dispatch(closeCart())}
                  className="bg-ink hover:bg-brand-ink text-white text-sm font-medium px-6 py-2.5 rounded-xl transition-colors duration-300"
                >
                  {t("cart.browse")}
                </Link>
              </div>
            ) : (
              <ul className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-4">
                {items.map((item) => {
                  const text = getProductText(item, lang);
                  return (
                    <li
                      key={item.id}
                      className="flex gap-3 pb-4 border-b border-gray-100 last:border-0"
                    >
                      <img
                        src={item.thumbnail}
                        alt=""
                        className="w-20 h-20 object-cover rounded-lg bg-gray-100 shrink-0"
                      />

                      <div className="flex-1 min-w-0 flex flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            to={`/products/${item.id}`}
                            onClick={() => dispatch(closeCart())}
                            className="font-bold text-gray-900 text-sm truncate hover:text-brand-ink"
                          >
                            {text.title}
                          </Link>
                          <button
                            type="button"
                            onClick={() => dispatch(removeFromCart(item.id))}
                            className="text-gray-400 hover:text-red-600 transition-colors duration-200 p-1 -m-1 shrink-0"
                            aria-label={t("cart.remove")}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>

                        <p className="text-brand-ink font-bold text-sm mt-1">
                          {formatPrice(getEffectivePrice(item))}
                        </p>

                        <div className="flex items-center gap-2 mt-auto pt-2">
                          <div className="flex items-center gap-1 border border-gray-200 rounded-full px-1">
                            <button
                              type="button"
                              onClick={() => dispatch(incrementQty(item.id))}
                              className="w-7 h-7 flex items-center justify-center text-gray-600 hover:text-brand-ink"
                              aria-label={t("cart.increase")}
                            >
                              <Plus size={15} />
                            </button>
                            <span className="text-sm font-medium w-5 text-center">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => dispatch(decrementQty(item.id))}
                              disabled={item.quantity <= 1}
                              className="w-7 h-7 flex items-center justify-center text-gray-600 hover:text-brand-ink disabled:opacity-30"
                              aria-label={t("cart.decrease")}
                            >
                              <Minus size={15} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}

            {items.length > 0 && (
              <div className="border-t border-gray-100 p-5 flex flex-col gap-4">
                <div className="flex items-center justify-between text-gray-900">
                  <span className="font-medium">{t("cart.total")}</span>
                  <span className="font-bold text-lg">{formatPrice(subtotal)}</span>
                </div>
                <Link
                  to="/checkout"
                  onClick={() => dispatch(closeCart())}
                  className="w-full block text-center bg-ink text-white py-3.5 rounded-xl font-medium hover:bg-brand-ink transition-colors duration-300"
                >
                  {t("cart.checkout")}
                </Link>
              </div>
            )}
          </m.aside>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
