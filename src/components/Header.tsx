import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate, useLocation } from 'react-router-dom';
import Logo from "./Logo";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showServices, setShowServices] = useState(false);
  const [dropdownHover, setDropdownHover] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const scrollOrNavigate = () => {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      } else if (sectionId === 'contact') {
        navigate('/contact');
        // Optionally, scroll after navigation
        setTimeout(() => {
          const el = document.getElementById('contact');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 400);
      }
    };
    if (location.pathname !== '/') {
      if (sectionId === 'contact') {
        navigate('/contact');
        setTimeout(() => {
          const el = document.getElementById('contact');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }, 400);
      } else {
        navigate('/');
        setTimeout(scrollOrNavigate, 400);
      }
    } else {
      scrollOrNavigate();
    }
    setIsMenuOpen(false);
  };

  const navItems = [
    { label: 'Home', href: 'home' },
    { label: 'About', href: '/about', isPage: true },
    { label: 'Services', href: 'services' },
    { label: 'Team', href: 'team' },
    { label: 'Contact', href: '/contact', isPage: true },
  ];

  const serviceDropdown = [
    { label: 'Ideation', path: '/services/ideation' },
    { label: 'Product Development and Packaging', path: '/services/product-development-packaging' },
    { label: 'Plant Setup and Full-Scale', path: '/services/plant-setup-full-scale' },
    { label: 'Food Safety, Quality and Regulations', path: '/services/food-safety-quality' },
    { label: 'Labelling, Licensing and Certification', path: '/services/labelling-licensing' },
  ];

  const dropdownVisible = showServices || dropdownHover;
  let hideDropdownTimeout: NodeJS.Timeout;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="container-custom">
        <nav className="flex items-center justify-between py-4">
          {/* Logo aligned left */}
          <div className="flex items-center space-x-3 cursor-pointer mr-auto" onClick={() => navigate('/')}> 
            <Logo />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8 font-['Playfair_Display'] serif">
            {navItems.map((item) =>
              item.label === 'Services' ? (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => {
                    clearTimeout(hideDropdownTimeout);
                    setShowServices(true);
                  }}
                  onMouseLeave={() => {
                    hideDropdownTimeout = setTimeout(() => setShowServices(false), 120);
                  }}
                >
                  <button
                    className={`font-medium transition-colors duration-300 hover:text-beacon-green-500 ${
                      isScrolled ? 'text-gray-900' : 'text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                  {dropdownVisible && (
                    <div
                      className="absolute left-0 top-full mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-200 z-50 py-2 animate-fade-in"
                      onMouseEnter={() => {
                        clearTimeout(hideDropdownTimeout);
                        setDropdownHover(true);
                      }}
                      onMouseLeave={() => {
                        setDropdownHover(false);
                        hideDropdownTimeout = setTimeout(() => setShowServices(false), 120);
                      }}
                    >
                      {serviceDropdown.map((service) => (
                        <button
                          key={service.path}
                          onClick={() => {
                            setShowServices(false);
                            setDropdownHover(false);
                            navigate(service.path);
                          }}
                          className="block w-full text-left px-5 py-3 text-gray-800 hover:bg-beacon-green-50 hover:text-beacon-green-700 font-semibold transition-colors rounded-lg"
                        >
                          {service.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <button
                  key={item.href}
                  onClick={() => {
                    if (item.isPage) {
                      navigate(item.href);
                    } else {
                      scrollToSection(item.href);
                    }
                  }}
                  className={`font-medium transition-colors duration-300 hover:text-beacon-green-500 ${
                    isScrolled ? 'text-gray-900' : 'text-white'
                  }`}
                >
                  {item.label}
                </button>
              )
            )}
          </div>

          {/* Get Quote button on desktop */}
          <div className="hidden lg:flex ml-6">
            <Button
              onClick={() => scrollToSection('contact')}
              className="btn-primary bg-[#fdbb32] text-black hover:bg-[#FFD966] border-none"
            >
              Get Quote
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className={`w-6 h-6 ${isScrolled ? 'text-gray-900' : 'text-white'}`} />
            ) : (
              <Menu className={`w-6 h-6 ${isScrolled ? 'text-gray-900' : 'text-white'}`} />
            )}
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-white shadow-xl border-t border-gray-200">
            <div className="py-6 px-4 space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => {
                    if (item.isPage) {
                      navigate(item.href);
                    } else {
                      scrollToSection(item.href);
                    }
                  }}
                  className="block w-full text-left py-2 text-gray-900 font-medium hover:text-beacon-green-500 transition-colors"
                >
                  {item.label}
                </button>
              ))}
              <div className="border-t border-gray-200 pt-4">
                <a
                  href="mailto:info@beaconglobalfoods.com"
                  className="flex items-center space-x-2 text-gray-600"
                >
                  <Mail className="w-4 h-4" />
                  <span>info@beaconglobalfoods.com</span>
                </a>
              </div>
              <Button
                onClick={() => scrollToSection('contact')}
                className="btn-primary w-full mt-4 bg-[#fdbb32] text-black hover:bg-[#FFD966] border-none"
              >
                Get Quote
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
