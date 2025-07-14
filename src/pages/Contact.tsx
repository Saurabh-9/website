import React, { useEffect } from "react";
import Contact from "../components/Contact";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Chatbot from "../components/Chatbot";
import { FaWhatsapp } from "react-icons/fa";
import { Mail, Phone } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const CONTACT_PHONE = "+1 (555) 012-3456";
const CONTACT_EMAIL = "info@beaconglobalfoods.com";

const ContactPage = () => {
  const location = useLocation();
  useScrollAnimation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [location.pathname]);

  return (
    <>
      <Header />
      <main key={location.pathname} className="min-h-screen bg-white pt-24 pb-16">
        {/* Hero Banner with Overlay Text */}
        <div className="relative w-full h-[340px] md:h-[440px] flex items-center justify-center mb-10 animate-on-scroll overflow-hidden rounded-2xl shadow-lg" style={{ boxShadow: '0 8px 32px 0 rgba(37,211,102,0.18)' }}>
          <img
            src="/lovable-uploads/contactus.jpg" // Use a different, visually appealing image
            alt="Contact our team"
            className="absolute inset-0 w-full h-full object-cover object-center z-0"
            style={{ filter: "brightness(0.55)" }}
          />
          <div className="relative z-10 flex flex-col items-center justify-center w-full h-full px-4 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 drop-shadow-lg">Let’s Connect!</h2>
            <p className="text-lg md:text-2xl text-white font-medium max-w-2xl mx-auto drop-shadow-lg">
              Our team is here to help you with any questions or business inquiries. Reach out and we’ll respond within 24 hours!
            </p>
          </div>
        </div>
        <div className="animate-on-scroll" style={{ boxShadow: '0 8px 32px 0 rgba(37,211,102,0.18)' }}>
          <Contact />
        </div>
      </main>
      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/919731129776"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed left-6 bottom-6 z-50 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-2xl hover:bg-[#1ebe57] transition-colors"
        style={{ boxShadow: '0 8px 32px 0 rgba(37,211,102,0.18)' }}
      >
        <FaWhatsapp className="w-8 h-8 text-white" />
      </a>
      <Chatbot />
      <Footer />
    </>
  );
};

export default ContactPage;
