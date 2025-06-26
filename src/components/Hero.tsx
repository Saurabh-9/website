import React, { useEffect, useState } from 'react';
import { ChevronRight, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import useCounter from '@/hooks/useCounter';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  // Animated counters for stats
  const expCount = useCounter(100, 1200, 20, currentSlide === 0); // years expertise
  const clientsCount = useCounter(50, 1200, 20, currentSlide === 1);
  const supportCount = useCounter(24, 1200, 10, currentSlide === 2);

  const slides = [
    {
      image: "public/lovable-uploads/Hero1.png", // Your lab hands/science image
      title: "Science-led Product Innovation",
      subtitle: "From bench to shelf: expertise in R&D, safety, and rapid commercialization",
    },
    {
      image: "/lovable-uploads/5f050f88-e665-432d-bb17-421a78c5b356.png", // Your QA/inspection scientist
      title: "Excellence in Food Safety & Quality",
      subtitle: "Backed by CFTRI alumni—driven to set new industry benchmarks",
    },
    {
      image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1440&q=80", // Glassware/lab
      title: "Advanced Food Technology Solutions",
      subtitle: "Blending science, tradition and technology for the future of F&B",
    },
    {
      image: "public/lovable-uploads/Hero2.png", // Indian sweets/culture
      title: "Celebrating Indian Heritage, Delivering Global Standards",
      subtitle: "Multi-generational team with diverse global market expertise",
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [slides.length]);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = '/contact';
    }
  };

  const scrollToAbout = () => {
    const element = document.getElementById('about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Animation for bounce-once on mouse enter
  const [ctaBounce, setCtaBounce] = useState(false);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Decorative SVG Backgrounds */}
      <svg className="absolute left-0 top-0 w-96 h-96 opacity-30 pointer-events-none z-0 animate-spin-slow" viewBox="0 0 400 400" fill="none">
        <circle cx="200" cy="200" r="180" fill="#F6A622" fillOpacity="0.18" />
        <circle cx="120" cy="80" r="60" fill="#1ebe57" fillOpacity="0.12" />
      </svg>
      <svg className="absolute right-0 bottom-0 w-80 h-80 opacity-20 pointer-events-none z-0 animate-pulse" viewBox="0 0 320 320" fill="none">
        <ellipse cx="160" cy="160" rx="140" ry="100" fill="#25D366" fillOpacity="0.13" />
      </svg>
      {/* Background Slider */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
              loading={index === 0 ? 'eager' : 'lazy'}
            />
            <div className="absolute inset-0 bg-black/40" />
          </div>
        ))}
      </div>

      {/* Floating Elements - REMOVED */}

      {/* Content */}
      <div className="relative z-10 text-center text-white max-w-4xl mx-auto px-4 entrance-fade">
        <div className="animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="gradient-text">BEACON</span>
            <br />
            <span className="text-white">Global Foods</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-2xl mx-auto leading-relaxed">
            {slides[currentSlide].subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            {/* CTA Get Started button with bounce on hover */}
            <Button
              onClick={scrollToContact}
              className={`btn-primary group ${ctaBounce ? "animate-bounce-once" : ""}`}
              onMouseEnter={() => setCtaBounce(true)}
              onAnimationEnd={() => setCtaBounce(false)}
            >
              Get Started
              <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button onClick={scrollToAbout} variant="outline" className="btn-secondary group">
              <Play className="mr-2 w-5 h-5" />
              Learn More
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto mt-10 stagger-children">
            <div className="text-center animate-stagger-fade-in">
              <div className="text-3xl font-bold mb-2">
                {currentSlide === 0 ? expCount : 100}+
              </div>
              <div className="text-white/80">Years Combined Expertise</div>
            </div>
            <div className="text-center animate-stagger-fade-in">
              <div className="text-3xl font-bold mb-2">
                {currentSlide === 1 ? clientsCount : 50}+
              </div>
              <div className="text-white/80">Global Clients</div>
            </div>
            <div className="text-center animate-stagger-fade-in">
              <div className="text-3xl font-bold mb-2">
                {currentSlide === 2 ? supportCount : '24/7'}
              </div>
              <div className="text-white/80">Consultancy Support</div>
            </div>
          </div>
        </div>
      </div>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide ? 'bg-white' : 'bg-white/50'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Scroll Indicator - REMOVED */}
    </section>
  );
};

export default Hero;
