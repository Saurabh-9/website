import React from "react";
import Header from "@/components/Header";
import Footer from "../../components/Footer";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { Building2, Settings, CheckCircle, Layers } from "lucide-react";
import { motion } from "framer-motion";
import 'aos/dist/aos.css';
import AOS from 'aos';

const plantSetupCards = [
  {
    icon: <Building2 className="w-10 h-10 text-[#FFA500] mb-2 animate-bounce-once" />,
    text: "Plant design layout",
    info: "We design efficient plant layouts for optimal workflow and safety.",
  },
  {
    icon: <Settings className="w-10 h-10 text-beacon-gold-600 mb-2 animate-bounce-once" />,
    text: "Machinery Selection",
    info: "We help you select the best machinery for your production needs.",
  },
  {
    icon: <CheckCircle className="w-10 h-10 text-[#FFA500] mb-2 animate-bounce-once" />,
    text: "Turnkey Projects",
    info: "We manage turnkey projects from concept to commissioning.",
  },
  {
    icon: <Layers className="w-10 h-10 text-beacon-gold-600 mb-2 animate-bounce-once" />,
    text: "Green and brown field Projects",
    info: "We provide full-scale support for both greenfield and brownfield projects.",
  },
];

const ServicePlantSetup = () => {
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
              src="/lovable-uploads/ps.jpg"
              alt="Plant Setup Visual"
              className="w-full h-full object-cover rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none"
            />
          </div>

          {/* Content */}
          <div className="w-full md:w-1/2 flex flex-col justify-center p-6 md:p-10 bg-[#FFF7E0]">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#001f3f] mb-4 md:mb-6">
              Plant Setup and Full-Scale Commercialization
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-6 md:mb-8">
              Whether it's copacker selection or plant design, we provide end-to-end support for your manufacturing needs. Our team ensures your facility is optimized for efficiency, safety, and scalability.
            </p>

            {/* Plant Setup Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {plantSetupCards.map((card, idx) => (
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

export default ServicePlantSetup;
