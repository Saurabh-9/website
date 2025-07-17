import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import Logo from './Logo';
import { motion } from 'framer-motion';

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
    { label: 'Team', href: '/team', isPage: true },
    { label: 'Blog', href: '/blog', isPage: true }, // Added Blog link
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
        isScrolled || location.pathname.startsWith('/blog') || location.pathname.startsWith('/team') || location.pathname.startsWith('/contact')
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-white/95 backdrop-blur-md shadow-lg'
      }`}
    >
      <div className="container-custom">
        <nav className="flex items-center justify-between py-4">
          {/* Logo aligned left */}
          <div className="flex items-center space-x-3 cursor-pointer mr-auto min-w-0"
            onClick={() => navigate('/')}
          >
            <Logo />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8 font-['Playfair_Display'] serif">
            {navItems.map((item, idx) =>
              item.label === 'Services' ? (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setShowServices(true)}
                  onMouseLeave={() => setShowServices(false)}
                  onFocus={() => setShowServices(true)}
                  onBlur={() => setShowServices(false)}
                >
                  <motion.button
                    className={`font-medium text-black transition-colors duration-300 hover:text-[#FFA500]`}
                    whileHover={{ scale: 1.08, color: '#FFA500' }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * idx, type: 'spring', stiffness: 120 }}
                  >
                    Services
                  </motion.button>
                  {showServices && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-200 z-50"
                      onMouseEnter={() => setShowServices(true)}
                      onMouseLeave={() => setShowServices(false)}
                    >
                      <ul className="py-2">
                        {serviceDropdown.map((service) => (
                          <li key={service.path}>
                            <button
                              className="block w-full text-left px-6 py-3 text-gray-900 hover:bg-[#FFA500]/10 hover:text-[#FFA500] font-medium transition-colors duration-200"
                              onClick={() => navigate(service.path)}
                            >
                              {service.label}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </div>
              ) : (
                <motion.button
                  key={item.href}
                  onClick={() => {
                    if (item.isPage) {
                      navigate(item.href);
                    } else {
                      scrollToSection(item.href);
                    }
                  }}
                  className={`font-medium text-black transition-colors duration-300 hover:text-[#FFA500]`}
                  whileHover={{ scale: 1.08, color: '#FFA500' }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * idx, type: 'spring', stiffness: 120 }}
                >
                  {item.label}
                </motion.button>
              )
            )}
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
                  className={`block w-full text-left py-2 font-medium transition-colors duration-300 
                    ${isScrolled ? 'text-black' : 'text-white'} hover:text-[#FFA500]`}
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
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
