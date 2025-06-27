import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { Building2, Settings, CheckCircle, Users, ClipboardList, ShieldCheck, PackageCheck, RefreshCw, Layers, FileCheck2 } from "lucide-react";

const plantSetupCards = [
  {
    icon: <Building2 className="w-10 h-10 text-beacon-green-600 mb-3 animate-bounce-once" />, // Plant design layout
    text: "Plant design layout",
  },
  {
    icon: <Settings className="w-10 h-10 text-beacon-gold-600 mb-3 animate-bounce-once" />, // Machinery Selection
    text: "Machinery Selection",
  },
  {
    icon: <CheckCircle className="w-10 h-10 text-beacon-green-600 mb-3 animate-bounce-once" />, // Turnkey Projects
    text: "Turnkey Projects",
  },
  {
    icon: <Layers className="w-10 h-10 text-beacon-gold-600 mb-3 animate-bounce-once" />, // Green and brown field Projects
    text: "Green and brown field Projects",
  },
 
];

const ServicePlantSetup = () => {
  useScrollAnimation();
  React.useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, []);
  return (
    <>
      <Header />
      <main className="min-h-screen bg-white pt-24 pb-16 flex flex-col" style={{ fontFamily: 'Times New Roman, Times, serif' }}>
        <div className="flex flex-col md:flex-row w-full max-w-7xl mx-auto rounded-3xl shadow-2xl overflow-hidden animate-fade-in-up" style={{background: "#FFD966"}}>
          {/* Left visual */}
          <div className="md:w-1/2 w-full flex flex-col items-center justify-center p-0 bg-[#FFD966] min-h-[400px] relative">
            <div className="absolute inset-0 w-full h-full">
              <img src="/lovable-uploads/fulls scale2.jpg" alt="Plant Setup Visual" className="w-full h-full object-cover rounded-2xl shadow-xl" style={{ minHeight: 0, minWidth: 0 }} />
            </div>
          </div>
          {/* Right content */}
          <div className="md:w-1/2 w-full flex flex-col justify-center p-10 bg-white">
            <h1 className="text-4xl md:text-5xl font-extrabold text-beacon-green-700 mb-6 leading-tight animate-fade-in-up">Plant Setup and Full-Scale Commercialization</h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8 animate-fade-in-up">Whether it's copacker selection or plant design, we provide end-to-end support for your manufacturing needs. Our team ensures your facility is optimized for efficiency, safety, and scalability.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {plantSetupCards.map((card, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl shadow-lg p-8 flex flex-col items-center text-center animate-on-scroll hover:scale-105 transition-transform duration-300"
                >
                  {card.icon}
                  <div className="text-lg font-semibold text-beacon-green-700 animate-on-scroll mt-2">{card.text}</div>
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
