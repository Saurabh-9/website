import React from "react";
import Header from "@/components/Header";
import Footer from "../../components/Footer";
import { motion } from "framer-motion";
import 'aos/dist/aos.css';
import AOS from 'aos';
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { ClipboardList, PackageCheck, ShieldCheck, RefreshCw } from "lucide-react";

const bulletCards = [
  {
    icon: <ClipboardList className="w-12 h-12 text-[#FFA500] mb-2 animate-bounce-once" />,
    text: "End-to-end project management",
    info: "We manage your product development from concept to launch, ensuring every step is seamless and efficient.",
  },
  {
    icon: <PackageCheck className="w-12 h-12 text-beacon-gold-600 mb-2 animate-bounce-once" />,
    text: "Collaboration with packaging suppliers",
    info: "We work closely with trusted packaging suppliers to deliver innovative and compliant packaging solutions.",
  },
  {
    icon: <ShieldCheck className="w-12 h-12 text-[#FFA500] mb-2 animate-bounce-once" />,
    text: "Regulatory and nutritional compliance",
    info: "Our team ensures your products meet all regulatory and nutritional standards for market readiness.",
  },
  {
    icon: <RefreshCw className="w-12 h-12 text-beacon-gold-600 mb-2 animate-bounce-once" />,
    text: "Iterative prototyping and feedback loops",
    info: "We use iterative prototyping and feedback to refine your product for optimal quality and performance.",
  },
];

const ServiceProductDev = () => {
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
              src="/lovable-uploads/pp.avif"
              alt="Product Packaging Visuals"
              className="w-full h-full object-cover rounded-t-2xl md:rounded-l-2xl md:rounded-tr-none"
            />
          </div>

          {/* Content */}
          <div className="w-full md:w-1/2 flex flex-col justify-center p-6 md:p-10 bg-[#FFF7E0]">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#001f3f] mb-4 md:mb-6">
              Product Development and Packaging
            </h1>
            <p className="text-sm sm:text-base md:text-lg text-gray-700 mb-6 md:mb-8">
              Our team specializes in new product development, reformulation, and packaging, ensuring quality and market readiness. We guide you from concept to shelf, focusing on innovation, quality, and cost-effectiveness.
            </p>

            {/* Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {bulletCards.map((card, idx) => (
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

export default ServiceProductDev;
