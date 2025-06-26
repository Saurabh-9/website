import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Star } from 'lucide-react';

const Clients = () => {
  // Array of 18 brand logo image paths
  const brandLogos = [
    "public/lovable-uploads/Stroom.webp",
    "public/lovable-uploads/Client 2.jpg",
    "public/lovable-uploads/client 3.png",
    "public/lovable-uploads/client  4.png",
    "public/lovable-uploads/client 5.png",
    "public/lovable-uploads/client 6.jpeg",
    "public/lovable-uploads/client 7.jpeg",
    "public/lovable-uploads/client 8.webp",
    "public/lovable-uploads/client 9.png",
    "public/lovable-uploads/client 10.png",
    "public/lovable-uploads/client 11.webp",
    "public/lovable-uploads/client 12.png",
    "public/lovable-uploads/client 13.png",
    "public/lovable-uploads/client 14.png",
    "public/lovable-uploads/client 15.png",
    "public/lovable-uploads/logo16.webp",
    
  ];

  return (
    <section id="clients" className="section-padding">
      <div className="container-custom">
        {/* Section Heading */}
        <div className="text-center mb-16 animate-on-scroll animate-scale-in">
          <h2 className="text-4xl font-bold mb-6">
            Trusted by <span className="gradient-text">Leading Brands</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto mb-12">
            We're proud to serve diverse clients across India, from retail chains to restaurants, 
            helping them achieve excellence in food distribution.
          </p>
        </div>

        {/* Brand Logos Carousel - images only, no frames */}
        <div className="overflow-x-hidden w-full mb-20">
          <div className="whitespace-nowrap animate-brand-carousel flex items-center gap-8">
            {brandLogos.map((logoSrc, idx) => (
              <img
                key={idx}
                src={logoSrc}
                alt={`Brand Logo ${idx + 1}`}
                className="h-20 object-contain transition-all duration-300"
                style={{ maxWidth: '180px' }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Clients;
