import React from "react";
import Header from "@/components/Header";
import Footer from "../../components/Footer";
import { motion } from "framer-motion";
import 'aos/dist/aos.css';
import AOS from 'aos';
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { ShieldCheck, ClipboardList, FileCheck2, BookCheck } from "lucide-react";

const foodSafetyCards = [
  {
    icon: <ClipboardList className="w-8 h-8 text-[#FFB347] mb-2 animate-bounce-once" />,
    text: "Incoming raw material checks",
    info: "We ensure all incoming raw materials meet strict quality and safety standards.",
  },
  {
    icon: <FileCheck2 className="w-8 h-8 text-[#FFD966] mb-2 animate-bounce-once" />,
    text: "Finished goods / Final product release parameters",
    info: "We verify finished goods against release parameters for safety and compliance.",
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-[#FFB347] mb-2 animate-bounce-once" />,
    text: "Regulatory compliance of food ingredient",
    info: "We help you comply with all food ingredient regulations and standards.",
  },
  {
    icon: <BookCheck className="w-8 h-8 text-[#FFD966] mb-2 animate-bounce-once" />,
    text: "Setting up analytical / chemical testing",
    info: "We set up robust analytical and chemical testing for product safety.",
  },
];

const ServiceFoodSafety = () => {
  useScrollAnimation();
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    AOS.init({ duration: 600, once: true });
  }, []);

  const [hoveredCard, setHoveredCard] = React.useState<number | null>(null);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <Header />
      </motion.header>

      <main className="min-h-screen flex flex-col items-center pt-32 md:pt-36 lg:pt-40 pb-16 bg-white">
        <div className="flex flex-col md:flex-row w-full max-w-6xl bg-white rounded-2xl shadow-xl overflow-hidden">
          
          {/* Image */}
          <div className="w-full md:w-1/2 h-64 md:h-auto relative">
            <img
              src="/lovable-uploads/kk.avif"
              alt="Food Safety Visual"
              className="w-full h-full object-cover rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none"
            />
          </div>

          {/* Content */}
          <div className="w-full md:w-1/2 flex flex-col justify-center p-6 md:p-10 bg-[#FFF7E0]">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#001f3f] mb-4 md:mb-6">
              Food Safety, Quality and Regulations
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-6 md:mb-8">
              From training to documentation, we ensure compliance with food safety
              standards and regulations. Our team helps you build robust quality
              systems and maintain the highest standards.
            </p>

            {/* Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {foodSafetyCards.map((card, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center text-center p-4 bg-white rounded-xl shadow relative cursor-pointer overflow-hidden group"
                  data-aos={idx % 2 === 0 ? "fade-up" : "fade-down"}
                  onMouseEnter={() => setHoveredCard(idx)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  {card.icon}
                  <div className="font-semibold text-[#001f3f] mt-2">{card.text}</div>

                  {/* Hover Info Box */}
                  <div
                    className={`absolute inset-0 bg-white bg-opacity-95 p-3 rounded-xl flex items-center justify-center text-sm text-gray-700 font-medium transition-all duration-300
                    ${hoveredCard === idx ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                  >
                    {card.info}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
};

export default ServiceFoodSafety;
