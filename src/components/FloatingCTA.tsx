import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, FileText, X, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const FloatingCTA = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 300;
      setIsVisible(scrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = '/contact';
    }
    setIsExpanded(false);
  };

  const ctaOptions = [
    {
      icon: Phone,
      label: "Call Us",
      action: () => window.open('tel:+1-555-0123'),
      color: "bg-[#070432] hover:bg-[#1a1740] text-[#FFA500]"
    },
    {
      icon: MessageCircle,
      label: "Get Quote",
      action: scrollToContact,
      color: "bg-[#FFA500] hover:bg-[#FFD966] text-[#070432]"
    },
    {
      icon: Users,
      label: "Join Team",
      action: () => {
        navigate('/apply');
        setIsExpanded(false);
      },
      color: "bg-blue-600 hover:bg-blue-700"
    },
    {
      icon: FileText,
      label: "Brochure",
      action: () => window.open('#'),
      color: "bg-gray-600 hover:bg-gray-700"
    }
  ];

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isExpanded && (
        <div className="mb-4 space-y-3 animate-fade-in">
          {ctaOptions.map((option, index) => (
            <div key={index} className="flex items-center justify-end">
              <span className="bg-black/80 text-white px-3 py-1 rounded-lg text-sm mr-3 whitespace-nowrap">
                {option.label}
              </span>
              <Button
                onClick={option.action}
                className={`w-12 h-12 rounded-full shadow-lg ${option.color} hover:scale-110 transition-all duration-200`}
              >
                <option.icon className="w-5 h-5 text-white" />
              </Button>
            </div>
          ))}
        </div>
      )}
      
      <Button
        onClick={() => setIsExpanded(!isExpanded)}
        className={`w-14 h-14 rounded-full shadow-lg transition-all duration-300 ${
          isExpanded 
            ? 'bg-red-500 hover:bg-red-600 rotate-45' 
            : 'bg-beacon-green-500 hover:bg-beacon-green-600'
        }`}
      >
        {isExpanded ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <Phone className="w-6 h-6 text-white" />
        )}
      </Button>
    </div>
  );
};

export default FloatingCTA;
