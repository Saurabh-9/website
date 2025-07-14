import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import ScrollFadeIn from '@/components/ScrollFadeIn';
import { motion } from 'framer-motion';

const navy = '#070432';
const amber = '#FFA500';

const Clients = () => {
  // Array of 18 brand logo image paths
  const brandLogos = [
    "/lovable-uploads/Stroom.webp",
    "/lovable-uploads/Client 2.jpg",
    "/lovable-uploads/client 3.png",
    "/lovable-uploads/client  4.png",
    "/lovable-uploads/client 5.png",
    "/lovable-uploads/client 6.jpeg",
    "/lovable-uploads/client 7.jpeg",
    "/lovable-uploads/client 8.webp",
    "/lovable-uploads/client 9.png",
    "/lovable-uploads/client 10.png",
    "/lovable-uploads/client 11.webp",
    "/lovable-uploads/client 12.png",
    "/lovable-uploads/client 13.png",
    "/lovable-uploads/client 14.png",
    "/lovable-uploads/client 15.png",
    "/lovable-uploads/logo16.webp",

  ];

  return (
    <section id="clients" className="section-padding" data-aos="fade-up" data-aos-delay="100" data-aos-duration="900" data-aos-easing="ease-in-out">
      <div className="container-custom">
        {/* Section Heading */}
        <ScrollFadeIn y={40} duration={0.7}>
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6">
              Trusted by <span style={{ color: amber }}>Leading Brands</span>
            </h2>
            <p className="text-gray-700 text-lg max-w-3xl mx-auto mb-12">
              We're proud to serve diverse clients across India, from retail chains to restaurants,
              helping them achieve excellence in food distribution.
            </p>
          </div>
        </ScrollFadeIn>
        {/* Brand Logos Carousel - images only, no frames */}
        <ScrollFadeIn y={30} duration={0.7}>
          <div className="overflow-x-hidden w-full mb-20">
            <div className="whitespace-nowrap flex items-center gap-8 animate-brand-carousel">
              {brandLogos.map((logoSrc, idx) => (
                <motion.img
                  key={idx}
                  src={logoSrc}
                  alt={`Brand Logo ${idx + 1}`}
                  className="h-20 object-contain transition-all duration-300 bg-white shadow-md"
                  style={{ maxWidth: '180px' }}
                  whileHover={{ scale: 1.12, boxShadow: `0 0 0 4px ${amber}33, 0 8px 32px 0 ${navy}22` }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                />
              ))}
            </div>
          </div>
        </ScrollFadeIn>
      </div>
    </section>
  );
};

export default Clients;
