import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { Tag, ClipboardList, FileCheck2, CheckCircle, Users, Layers, Award } from "lucide-react";

const labellingCards = [
  {
    icon: <Tag className="w-10 h-10 text-beacon-green-600 mb-3 animate-bounce-once" />, // Product labelling
    text: "Product labelling",
  },
  {
    icon: <ClipboardList className="w-10 h-10 text-beacon-gold-600 mb-3 animate-bounce-once" />, // Nutritional Labelling
    text: "Nutritional Labelling",
  },
  {
    icon: <FileCheck2 className="w-10 h-10 text-beacon-green-600 mb-3 animate-bounce-once" />, // Claim substantiation
    text: "Claim substantiation",
  },
  {
    icon: <Award className="w-10 h-10 text-beacon-gold-600 mb-3 animate-bounce-once" />, // FSSAI, ISO, FDA, Halal, Kosher etc
    text: "FSSAI, ISO, FDA, Halal, Kosher etc",
  },
 
];

const ServiceLabellingLicensing = () => {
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
              <img src="/lovable-uploads/lebelling 2.avif" alt="Labelling Visual" className="w-full h-full object-cover rounded-2xl shadow-xl" style={{ borderRadius: "0", boxShadow: "none" }}
/>
            </div>
          </div>
          {/* Right content */}
          <div className="md:w-1/2 w-full flex flex-col justify-center p-10 bg-white">
            <h1 className="text-4xl md:text-5xl font-extrabold text-beacon-green-700 mb-6 leading-tight animate-fade-in-up">Labelling, Licensing and Certification</h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8 animate-fade-in-up">Let us assist you in obtaining necessary certifications and ensuring compliance with labeling and licensing requirements. We help you navigate complex regulations and launch with confidence.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {labellingCards.map((card, idx) => (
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

export default ServiceLabellingLicensing;
