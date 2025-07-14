import React from "react";
import Header from "@/components/Header";
import Footer from "../../components/Footer";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { Building2, Settings, CheckCircle, Users, ClipboardList, ShieldCheck, PackageCheck, RefreshCw, Layers, FileCheck2 } from "lucide-react";
import { motion } from "framer-motion";
import 'aos/dist/aos.css';
import AOS from 'aos';

const plantSetupCards = [
  {
    icon: <Building2 className="w-10 h-10 text-[#FFA500] mb-3 animate-bounce-once" />,
    text: "Plant design layout",
    info: "We design efficient plant layouts for optimal workflow and safety.",
  },
  {
    icon: <Settings className="w-10 h-10 text-beacon-gold-600 mb-3 animate-bounce-once" />,
    text: "Machinery Selection",
    info: "We help you select the best machinery for your production needs.",
  },
  {
    icon: <CheckCircle className="w-10 h-10 text-[#FFA500] mb-3 animate-bounce-once" />,
    text: "Turnkey Projects",
    info: "We manage turnkey projects from concept to commissioning.",
  },
  {
    icon: <Layers className="w-10 h-10 text-beacon-gold-600 mb-3 animate-bounce-once" />,
    text: "Green and brown field Projects",
  },
];

const ServicePlantSetup = () => {
  useScrollAnimation();
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    AOS.init({ duration: 600, once: true });
  }, []);
  const [activeCard, setActiveCard] = React.useState<number|null>(null);
  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <Header />
      </motion.header>
      <main className="min-h-screen bg-white pt-24 pb-16 flex flex-col" style={{ background: 'linear-gradient(135deg, #FFA500 0%, #001f3f 100%)' }}>
        <div className="flex flex-col md:flex-row w-full max-w-7xl mx-auto rounded-3xl shadow-2xl overflow-hidden animate-fade-in-up" style={{background: "#FFD966"}}>
          {/* Left visual */}
          <div className="md:w-1/2 w-full flex flex-col items-center justify-center p-0 bg-[#FFD966] min-h-[400px] relative">
            <div className="absolute inset-0 w-full h-full">
              <img src="/lovable-uploads/fulls scale2.jpg" alt="Plant Setup Visual" className="w-full h-full object-cover rounded-2xl shadow-xl" style={{ minHeight: 0, minWidth: 0 }} />
            </div>
          </div>
          {/* Right content */}
          <div className="md:w-1/2 w-full flex flex-col justify-center p-10 bg-white">
            <h1 className="text-4xl md:text-5xl font-extrabold text-[#FFA500] mb-6 leading-tight animate-fade-in-up">Plant Setup and Full-Scale Commercialization</h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8 animate-fade-in-up">Whether it's copacker selection or plant design, we provide end-to-end support for your manufacturing needs. Our team ensures your facility is optimized for efficiency, safety, and scalability.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {plantSetupCards.map((card, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl shadow-lg p-8 flex flex-col items-center text-center animate-on-scroll hover:scale-105 transition-transform duration-300 relative cursor-pointer"
                  data-aos={idx % 2 === 0 ? "fade-up" : "zoom-in"}
                  style={{ position: 'relative' }}
                  onMouseEnter={() => setActiveCard(idx)}
                  onMouseLeave={() => setActiveCard(null)}
                >
                  {card.icon}
                  <div className="text-lg font-semibold text-[#001f3f] animate-on-scroll mt-2">{card.text}</div>
                  <div
                    className={`absolute left-0 bottom-0 w-full bg-white border border-[#FFA500] rounded-xl shadow-2xl p-4 z-10 transition-all duration-300 ease-in-out ${activeCard === idx ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'}`}
                    style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.18)', minHeight: '60px' }}
                  >
                    <div className="text-sm text-gray-700 font-medium">{card.info}</div>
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
