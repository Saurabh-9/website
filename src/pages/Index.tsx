import React, { useEffect } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Services from '@/components/Services';
import CFTRICollaboration from '@/components/CFTRICollaboration';
import Testimonials from '@/components/Testimonials';
import Footer from '@/components/Footer';
import FloatingCTA from '@/components/FloatingCTA';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import Team from '@/components/Team';
import Clients from '@/components/Clients';
import Industries from '@/components/Industries';
import ConsumerInnovation from "@/components/ConsumerInnovation";
import Chatbot from "@/components/Chatbot";

const Index = () => {
  useScrollAnimation();

  // Preload critical images
  useEffect(() => {
    const criticalImages = [
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080&q=80',
      'https://images.unsplash.com/photo-1542838132-92c53300491e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080&q=80',
    ];

    criticalImages.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <ConsumerInnovation />
        <Industries />
        <CFTRICollaboration />
        <Team />
        <Clients />
        <Testimonials />
        {/* CTA instead of Contact section */}
        <div className="w-full flex justify-center py-16 bg-beacon-green-50">
          <a
            href="/contact"
            className="inline-block px-10 py-4 text-lg font-bold rounded-full bg-beacon-green-600 text-white shadow-lg hover:bg-beacon-gold-500 transition-colors duration-200"
          >
            Get in Touch with Us
          </a>
        </div>
      </main>
      <Footer />
      <FloatingCTA />
      <Chatbot />
    </div>
  );
};

export default Index;
