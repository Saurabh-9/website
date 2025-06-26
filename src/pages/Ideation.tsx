import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ClipboardList, Users, BarChart2, Layers, FlaskConical, CheckCircle, Lightbulb, Rocket, Search, TrendingUp } from "lucide-react";
import IdeationVisuals from "@/components/IdeationVisuals";

const ideationVisual = "/lovable-uploads/ideation 2.jpeg";

const ideationCards = [
  {
    icon: <ClipboardList className="w-10 h-10 text-beacon-green-600 mb-3 animate-bounce-once" />, // Market research
    text: "Market research & Consumer Insight",
  },
  {
    icon: <Users className="w-10 h-10 text-beacon-gold-600 mb-3 animate-bounce-once" />, // Understanding Consumer Demand
    text: "Understanding Consumer Demand",
  },
  {
    icon: <BarChart2 className="w-10 h-10 text-beacon-green-600 mb-3 animate-bounce-once" />, // Trend Analysis
    text: "Trend Analysis",
  },
  {
    icon: <Layers className="w-10 h-10 text-beacon-gold-600 mb-3 animate-bounce-once" />, // Competitive Landscape
    text: "Competitive Landscape",
  },
  {
    icon: <FlaskConical className="w-10 h-10 text-beacon-green-600 mb-3 animate-bounce-once" />, // Ingredients Insight
    text: "Ingredients Insight",
  },
];

const processSteps = [
  {
    icon: <Search className="w-8 h-8 text-beacon-green-600 mb-2" />, title: "Research & Discovery", desc: "Deep dive into market, trends, and consumer needs."
  },
  {
    icon: <Lightbulb className="w-8 h-8 text-beacon-gold-500 mb-2" />, title: "Idea Generation", desc: "Creative brainstorming and concept ideation."
  },
  {
    icon: <TrendingUp className="w-8 h-8 text-blue-500 mb-2" />, title: "Validation & Feasibility", desc: "Screening, validation, and feasibility analysis."
  },
  {
    icon: <Rocket className="w-8 h-8 text-beacon-green-400 mb-2" />, title: "Prototyping & Launch", desc: "Rapid prototyping and go-to-market planning."
  }
];

const IdeationPage = () => {
  useScrollAnimation();
  React.useEffect(() => { window.scrollTo({ top: 0, behavior: "smooth" }); }, []);
  return (
    <>
      <Header />
      <main className="min-h-screen bg-white pt-24 pb-16 font-['Playfair_Display'] flex flex-col relative overflow-x-hidden">
        {/* Decorative SVGs */}
        <svg className="absolute -top-32 -left-32 w-[420px] h-[420px] opacity-20 pointer-events-none z-0 animate-spin-slow" viewBox="0 0 420 420" fill="none">
          <circle cx="210" cy="210" r="200" fill="#25D366" fillOpacity="0.10" />
          <circle cx="80" cy="120" r="60" fill="#F6A622" fillOpacity="0.13" />
        </svg>
        <svg className="absolute -bottom-32 right-0 w-[320px] h-[320px] opacity-20 pointer-events-none z-0 animate-pulse" viewBox="0 0 320 320" fill="none">
          <ellipse cx="160" cy="160" rx="140" ry="100" fill="#FFD966" fillOpacity="0.13" />
        </svg>
        <div className="flex flex-col md:flex-row w-full max-w-7xl mx-auto rounded-3xl shadow-2xl overflow-hidden animate-fade-in-up relative z-10" style={{background: "#FFD966"}}>
          {/* Left visual */}
          <div className="md:w-1/2 w-full flex flex-col items-center justify-center p-8 gap-6 bg-[#FFD966]">
            <img src={ideationVisual} alt="Ideation Visual" className="w-full max-w-md rounded-2xl shadow-xl object-cover" style={{minHeight: 320}} />
          </div>
          {/* Right content */}
          <div className="md:w-1/2 w-full flex flex-col justify-center p-10 bg-white">
            <h1 className="text-4xl md:text-5xl font-extrabold text-beacon-green-700 mb-6 leading-tight animate-fade-in-up">IDEATION</h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8 animate-fade-in-up">From understanding consumer demand to competitive landscape analysis, we help you conceptualize and innovate.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {ideationCards.map((card, idx) => (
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
        {/* Our Ideation Process Stepper */}
        <div className="max-w-5xl mx-auto mt-16 mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-beacon-green-700">Our Ideation Process</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {processSteps.map((step, idx) => (
              <div key={idx} className="bg-white rounded-2xl shadow-lg p-8 flex flex-col items-center text-center animate-on-scroll animate-scale-in hover:scale-105 transition-transform">
                {step.icon}
                <div className="font-semibold text-lg mb-2 text-beacon-green-700">{step.title}</div>
                <div className="text-gray-500 text-sm">{step.desc}</div>
                {idx < processSteps.length - 1 && (
                  <div className="hidden md:block absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-1/2 w-8 h-1 bg-beacon-gold-400 rounded-full" />
                )}
              </div>
            ))}
          </div>
        </div>
        {/* Visual Gallery */}
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-8 text-beacon-green-700">Ideation in Action</h2>
          <IdeationVisuals />
        </div>
      </main>
      <Footer />
    </>
  );
};

export default IdeationPage;
