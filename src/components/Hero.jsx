import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import img1 from "../assets/d5-render--_eNaluvWv0-unsplash.jpg?w=1920&format=webp";

const Hero = () => {
  return (
    <div
      className="relative w-full h-screen bg-cover bg-center flex justify-start items-center overflow-hidden"
      style={{ backgroundImage: `url(${img1})` }}
    >
      <div className="absolute inset-0 bg-linear-to-l from-black/70 via-black/35 to-black/10" />

      <div className="relative z-10 text-start text-white p-6 md:p-15 font-ibm">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-4xl md:text-5xl font-bold"
        >
          حياة راقية، أناقة خالدة
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mt-4 text-lg md:text-xl max-w-2xl mx-auto md:w-md"
        >
          اكتشف مجموعتنا المختارة من الأثاث المصنوع يدوياً، حيث يلتقي التراث
          الفني مع التصميم المعاصر لإنشاء مساحات لا تُنسى.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.35, ease: "easeOut" }}
          className="mt-6"
        >
          <Link
            to="/products"
            className="inline-block bg-[#CBA65E] hover:bg-[#AF8B47] text-white font-medium rounded-lg text-sm px-6 py-3 transition-colors duration-300 focus:outline-none focus:ring-4 focus:ring-[#CBA65E]/40"
          >
            استكشف المجموعات
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
