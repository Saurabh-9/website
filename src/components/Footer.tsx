import React from 'react';
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import Logo from './Logo';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { label: 'About Us', href: '#about' },
      { label: 'Our Team', href: '#team' },
      { label: 'Our Services', href: '#services' },
      { label: 'Testimonials', href: '#testimonials' },
      { label: 'Contact', href: '#contact' },
    ],
  };

  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: '#', label: 'Instagram' },
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gradient-to-r from-[#232526] to-[#414345] text-white overflow-hidden relative z-20">
      {/* Main Footer */}
      <div className="container-custom py-10 px-4">
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-10">
          {/* Company Info */}
          <div className="flex-1 min-w-[220px] mb-8 md:mb-0 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="flex items-center space-x-8 mb-4"> {/* Increased space-x-8 for more gap */}
              <Logo className="w-16 h-16 flex-shrink-0" />
              
            </div>
            <p className="text-gray-400 mb-4 leading-relaxed max-w-xs">
              Leading the future of premium food distribution with quality, reliability, 
              and innovation at the heart of everything we do.
            </p>
            {/* Contact Info */}
            <div className="space-y-2 w-full flex flex-col items-center md:items-start">
              <a href="tel:+1-555-012-3456" className="flex items-center space-x-2 text-gray-400 hover:text-beacon-green-400 transition-colors duration-200 text-sm">
                <Phone className="w-4 h-4" />
                <span>+91 6364596825</span>
              </a>
              <a href="mailto:info@beaconglobalfoods.com" className="flex items-center space-x-2 text-gray-400 hover:text-beacon-green-400 transition-colors duration-200 text-sm">
                <Mail className="w-4 h-4" />
                <span>info@beaconglobalfood.com</span>
              </a>
              <div className="flex items-center space-x-2 text-gray-400 text-sm">
                <MapPin className="w-4 h-4" />
                <span>FF-51,Gaur City Centre,Noida, Uttar Pradesh 201306, India</span>
              </div>
            </div>
          </div>

          {/* Links Section - Company only, horizontal */}
          <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left mb-8 md:mb-0 justify-center">
            <h4 className="text-lg font-semibold mb-4 text-white">Company</h4>
            <ul className="flex flex-wrap gap-6 justify-center md:justify-start">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <button
                    onClick={() => scrollToSection(link.href)}
                    className="text-white hover:text-beacon-gold-500 transition-colors duration-200 story-link text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-[#33363a]">
        <div className="container-custom py-4 px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-gray-400 text-xs md:text-sm">
              © {currentYear} Beacon Global Foods. All rights reserved.
            </div>
            {/* Social Links */}
            <div className="flex items-center space-x-3">
              {socialLinks.map((social, i) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-beacon-green-600 transition-all duration-300 hover:scale-110 focus:ring-2 focus:ring-beacon-gold-500"
                  aria-label={social.label}
                  style={{ transitionDelay: `${i * 60}ms` }}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
            <div className="flex space-x-4 text-gray-400 text-xs md:text-sm">
              <a href="#" className="hover:text-beacon-gold-500 transition-colors duration-200">Privacy Policy</a>
              <a href="#" className="hover:text-beacon-gold-500 transition-colors duration-200">Terms of Service</a>
              <a href="#" className="hover:text-beacon-gold-500 transition-colors duration-200">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>

      {/* Animation/overlay accent (optional, subtle effect at footer bottom) */}
      <div className="pointer-events-none absolute left-0 right-0 bottom-0 h-2 bg-gradient-to-r from-[#232526] via-beacon-green-400 to-beacon-gold-500 opacity-60 blur-[2px]" />
    </footer>
  );
};

export default Footer;

