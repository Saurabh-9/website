import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ClipboardList, Users, BarChart2, Layers, FlaskConical, CheckCircle, Lightbulb, Rocket, Search, TrendingUp, ShieldCheck, BookCheck } from "lucide-react";
import { motion } from "framer-motion";
import 'aos/dist/aos.css';
import AOS from 'aos';

const ideationVisual = "/lovable-uploads/ideation2.jpeg";

const ideationCards = [
  {
    icon: <ClipboardList className="w-10 h-10 text-[#FFA500] mb-3 animate-bounce-once" />,
    text: "Market research & Consumer Insight",
    info: "We conduct deep market research and gather consumer insights to inform product ideation and strategy.",
  },
  {
    icon: <Users className="w-10 h-10 text-beacon-gold-600 mb-3 animate-bounce-once" />,
    text: "Understanding Consumer Demand",
    info: "We analyze consumer needs and preferences to guide innovation and product development.",
  },
  {
    icon: <BarChart2 className="w-10 h-10 text-[#FFA500] mb-3 animate-bounce-once" />,
    text: "Trend Analysis",
    info: "We identify and leverage market trends to create relevant and competitive products.",
  },
  {
    icon: <Layers className="w-10 h-10 text-beacon-gold-600 mb-3 animate-bounce-once" />,
    text: "Competitive Landscape",
    info: "We assess competitors and market positioning to ensure your product stands out.",
  },
 
];

const processSteps = [
  {
    icon: <Search className="w-8 h-8 text-[#FFA500] mb-2" />, title: "Research & Discovery", desc: "Deep dive into market, trends, and consumer needs."
  },
  {
    icon: <Lightbulb className="w-8 h-8 text-beacon-gold-500 mb-2" />, title: "Idea Generation", desc: "Creative brainstorming and concept ideation."
  },
  {
    icon: <TrendingUp className="w-8 h-8 text-blue-500 mb-2" />, title: "Validation & Feasibility", desc: "Screening, validation, and feasibility analysis."
  },
  {
    icon: <Rocket className="w-8 h-8 text-[#FFD580] mb-2" />, title: "Prototyping & Launch", desc: "Rapid prototyping and go-to-market planning."
  }
];

const IdeationPage = () => {
  useScrollAnimation();
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    AOS.init({ duration: 600, once: true });
    const handleClickOutside = (e: MouseEvent) => {
      const modal = document.getElementById('service-modal');
      if (modal && !modal.contains(e.target as Node)) {
        setActiveCard(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  const [activeCard, setActiveCard] = React.useState<number|null>(null);
  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <Header />
      </motion.header>
      <main className="min-h-screen bg-white pt-24 pb-16 font-['Playfair_Display'] flex flex-col relative overflow-x-hidden" style={{ background: 'linear-gradient(135deg, #FFA500 0%, #001f3f 100%)' }}>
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
           <img
  src={ideationVisual}
  alt="Ideation Visual"
  className="w-full h-full object-cover"
  style={{ borderRadius: "0", boxShadow: "none" }}
/>
          </div>
          {/* Right content */}
          <div className="md:w-1/2 w-full flex flex-col justify-center p-10 bg-white">
            <h1 className="text-4xl md:text-5xl font-extrabold text-[#FFA500] mb-6 leading-tight animate-fade-in-up">IDEATION</h1>
            <p className="text-lg md:text-xl text-gray-700 mb-8 animate-fade-in-up">From understanding consumer demand to competitive landscape analysis, we help you conceptualize and innovate.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {ideationCards.map((card, idx) => (
                <div
                  key={idx}
                  className="bg-white rounded-xl shadow-lg p-8 flex flex-col items-center text-center animate-on-scroll hover:scale-105 transition-transform duration-300 relative cursor-pointer"
                  onMouseEnter={() => setActiveCard(idx)}
                  onMouseLeave={() => setActiveCard(null)}
                  style={{ position: 'relative' }}
                >
                  {card.icon}
                  <div className="text-lg font-semibold text-[#FFA500] animate-on-scroll mt-2">{card.text}</div>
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

export default IdeationPage;
