import { lazy, Suspense } from "react";
import { Route, Routes, useParams } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import ScrollToTop from "./components/Scrolltotop";
import ToTop from "./components/ToTop";
import Home from "./pages/Home";

// باقي الصفحات بتتحمل لما المستخدم يفتحها بس، عشان أول تحميل يبقى أخف
const AboutUs = lazy(() => import("./pages/AboutUs"));
const Contact = lazy(() => import("./pages/Contact"));
const Products = lazy(() => import("./pages/Products"));
const ProductDetails = lazy(() => import("./pages/ProductDetails"));
const Checkout = lazy(() => import("./pages/Checkout"));
const NotFound = lazy(() => import("./pages/NotFound"));

const PageLoader = () => (
  <div className="min-h-[60vh] flex items-center justify-center">
    <span className="w-8 h-8 border-2 border-gray-200 border-t-[#CBA65E] rounded-full animate-spin" />
  </div>
);

// key بالـ id عشان حالة الصفحة (زي "تمت الإضافة") تتصفّر لما تنقل لمنتج تاني
const ProductDetailsRoute = () => {
  const { id } = useParams();
  return <ProductDetails key={id} />;
};

const App = () => {
  return (
    <>
      <Navbar />
      <ToTop />
      <main className="min-h-[60vh]">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetailsRoute />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <CartDrawer />
      <ScrollToTop />
      <Footer />
    </>
  );
};

export default App;
