import { m } from "framer-motion";

// عنوان سكشن بخط دهبي تحته. center = في النص، وإلا بيبدأ من بداية السطر
const SectionTitle = ({ children, center = false, as = "h2", className = "" }) => {
  const Tag = m[as];
  return (
    <Tag
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`text-3xl md:text-4xl font-bold text-gray-900 relative pb-3 ${
        center ? "w-fit mx-auto text-center" : ""
      } ${className}`}
    >
      {children}
      <span
        className={`absolute bottom-0 w-16 h-1 bg-brand rounded-full ${
          center ? "inset-x-0 mx-auto" : "start-0"
        }`}
      />
    </Tag>
  );
};

export default SectionTitle;
