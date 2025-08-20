import React from "react";
import Header from "@/components/Header";
import Footer from "../../components/Footer";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { Tag, ClipboardList, FileCheck2, Award } from "lucide-react";
import { motion } from "framer-motion";
import 'aos/dist/aos.css';
import AOS from 'aos';

const labellingCards = [
  {
    icon: <Tag className="w-10 h-10 text-[#FFA500] mb-3 animate-bounce-once" />,
    text: "Product labelling",
    info: "We help you create compliant and attractive product labels for every market.",
  },
  {
    icon: <ClipboardList className="w-10 h-10 text-beacon-gold-600 mb-3 animate-bounce-once" />,
    text: "Nutritional Labelling",
    info: "We ensure your nutritional labels meet all regulatory requirements.",
  },
  {
    icon: <FileCheck2 className="w-10 h-10 text-[#FFA500] mb-3 animate-bounce-once" />,
    text: "Claim substantiation",
    info: "We substantiate product claims for legal and marketing compliance.",
  },
  {
    icon: <Award className="w-10 h-10 text-beacon-gold-600 mb-3 animate-bounce-once" />,
    text: "FSSAI, ISO, FDA, Halal, Kosher etc",
    info: "We guide you through certifications like FSSAI, ISO, FDA, Halal, Kosher, and more.",
  },
];

const ServiceLabellingLicensing = () => {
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

          {/* Left visual */}
          <div className="w-full md:w-1/2 h-64 md:h-auto relative">
            <img
              src="/lovable-uploads/ff.jpg"
              alt="Labelling Visual"
              className="w-full h-full object-cover rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none"
            />
          </div>

          {/* Right content */}
          <div className="w-full md:w-1/2 flex flex-col justify-center p-6 md:p-10 bg-[#FFF7E0]">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#FFA500] mb-4 md:mb-6">
              Labelling, Licensing and Certification
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-6 md:mb-8">
              Let us assist you in obtaining necessary certifications and ensuring compliance with labeling and licensing requirements. We help you navigate complex regulations and launch with confidence.
            </p>

            {/* Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {labellingCards.map((card, idx) => (
                <div
                  key={idx}
                  className="relative flex flex-col items-center text-center p-6 bg-white rounded-xl shadow cursor-pointer overflow-hidden group"
                  data-aos={idx % 2 === 0 ? "fade-up" : "fade-down"}
                  onMouseEnter={() => setHoveredCard(idx)}
                  onMouseLeave={() => setHoveredCard(null)}
                >
                  {/* Icon and Text */}
                  {card.icon}
                  <div className="font-semibold text-[#001f3f] mt-2">{card.text}</div>

                  {/* Hover Info */}
                  <div
                    className={`absolute bottom-0 left-0 right-0 bg-white p-4 rounded-xl shadow-md text-sm text-gray-700 font-medium transform transition-all duration-300
                      ${hoveredCard === idx ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'}`}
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

export default ServiceLabellingLicensing;
