import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    { label: 'About Us', href: '#about' },
    { label: 'Our Team', href: '#team' },
    { label: 'Our Services', href: '#services' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-white text-[#070432] relative z-20 border-t border-gray-200">
      <div className="w-full px-2 py-3 flex flex-col items-center justify-center">
        <div className="flex flex-wrap justify-center items-center gap-6 w-full">
          {footerLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => {
                const el = document.getElementById(link.href.replace('#', ''));
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-[#070432] hover:text-[#FFA500] transition-colors duration-200 text-sm font-medium px-2 py-1"
            >
              {link.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap justify-center items-center gap-4 mt-2">
          <a href="#" className="text-gray-500 hover:text-[#FFA500] text-xs transition-colors">Privacy Policy</a>
          <a href="#" className="text-gray-500 hover:text-[#FFA500] text-xs transition-colors">Terms of Service</a>
          <a href="#" className="text-gray-500 hover:text-[#FFA500] text-xs transition-colors">Cookie Policy</a>
        </div>
        <div className="text-gray-400 text-xs mt-2 text-center w-full">© {currentYear} Beacon Global Foods. All rights reserved.</div>
      </div>
    </footer>
  );
};

export default Footer;

