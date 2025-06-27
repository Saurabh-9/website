import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";


import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { ShieldCheck, ClipboardList, FileCheck2, Users, BookCheck, CheckCircle, Layers } from "lucide-react";

const foodSafetyCards = [
  {
    icon: <ClipboardList className="w-10 h-10 text-beacon-green-600 mb-3 animate-bounce-once" />, // Incoming raw material checks
    text: "Incoming raw material checks",
  },
  {
    icon: <FileCheck2 className="w-10 h-10 text-beacon-gold-600 mb-3 animate-bounce-once" />, // Finished goods / Final product release parameters
    text: "Finished goods / Final product release parameters",
  },
  {
    icon: <ShieldCheck className="w-10 h-10 text-beacon-green-600 mb-3 animate-bounce-once" />, // Regulatory compliance of food ingredient
    text: "Regulatory compliance of food ingredient",
  },
  {
    icon: <BookCheck className="w-10 h-10 text-beacon-gold-600 mb-3 animate-bounce-once" />, // Setting up analytical / chemical testing
    text: "Setting up analytical / chemical testing",
  },
 
];

const ServiceFoodSafety = () => {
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
              <img src="/lovable-uploads/food 2.jpg" alt="Food Safety Visual" className="w-full h-full object-cover rounded-2xl shadow-xl" style={{ minHeight: 0, minWidth: 0 }} />
            </div>
          </div>
          {/* Right content */}
          <div className="md:w-1/2 w-full flex flex-col justify-center p-10 bg-white">
            <h1 className="text-4xl md:text-5xl font-extrabold text-beacon-green-700 mb-6 leading-tight animate-fade-in-up">Food Safety, Quality and Regulations</h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8 animate-fade-in-up">From training to documentation, we ensure compliance with food safety standards and regulations. Our team helps you build robust quality systems and maintain the highest standards.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {foodSafetyCards.map((card, idx) => (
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

export default ServiceFoodSafety;
