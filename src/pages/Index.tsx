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
import Chatbot from "@/components/Chatbot";
import TeamAOS from '@/components/TeamAOS';
import ParallaxSection from '@/components/ParallaxSection';
import WhyChooseUs from '@/components/WhyChooseUs';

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
        <WhyChooseUs />
        <ParallaxSection backgroundImage="/lovable-uploads/lab.jpg">
          <div className="text-center text-white py-16" data-aos="fade-in">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Lab-Driven Innovation</h2>
            <p className="text-lg md:text-xl max-w-2xl mx-auto">Our state-of-the-art labs and expert team ensure every product meets the highest standards of safety and quality.</p>
          </div>
        </ParallaxSection>
        <TeamAOS />
        <CFTRICollaboration />
        <Services />
        <Industries />
        <Clients />
        <Testimonials />
        {/* CTA instead of Contact section */}
        <div className="w-full flex justify-center py-16 bg-beacon-green-50">
          <button
            className="inline-block px-10 py-4 text-lg font-bold rounded-full bg-beacon-green-600 text-white shadow-lg hover:bg-beacon-gold-500 transition-colors duration-200"
            onClick={() => window.location.assign('/contact')}
          >
            Get in Touch with Us
          </button>
        </div>
      </main>
      <Footer />
      <FloatingCTA />
      <Chatbot />
    </div>
  );
};

export default Index;
