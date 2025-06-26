import React from 'react';
import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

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
    services: [
      { label: 'Supply Chain Management', href: '#services' },
      { label: 'Quality Assurance', href: '#services' },
      { label: 'Global Distribution', href: '#services' },
      { label: 'Custom Solutions', href: '#services' },
    ],
    resources: [
      { label: 'Blog & Insights', href: '/blog', isRoute: true },
      { label: 'Careers', href: '/apply', isRoute: true },
      { label: 'Food Safety Guide', href: '#' },
      { label: 'Industry Reports', href: '#' },
    ]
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
            <div className="flex items-center space-x-3 mb-4">
              <img
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&h=40&q=80"
                alt="Beacon Global Foods"
                className="w-12 h-12 rounded-full object-cover border-2 border-beacon-gold-500"
              />
              <div>
                <h3 className="text-xl font-bold tracking-tight text-black">Beacon Global Foods</h3>
                <p className="text-gray-400 text-sm">Premium Food Distribution</p>
              </div>
            </div>
            <p className="text-gray-400 mb-4 leading-relaxed max-w-xs">
              Leading the future of premium food distribution with quality, reliability, 
              and innovation at the heart of everything we do.
            </p>
            {/* Contact Info */}
            <div className="space-y-2 w-full flex flex-col items-center md:items-start">
              <a href="tel:+1-555-012-3456" className="flex items-center space-x-2 text-gray-400 hover:text-beacon-green-400 transition-colors duration-200 text-sm">
                <Phone className="w-4 h-4" />
                <span>+1 (555) 012-3456</span>
              </a>
              <a href="mailto:info@beaconglobalfoods.com" className="flex items-center space-x-2 text-gray-400 hover:text-beacon-green-400 transition-colors duration-200 text-sm">
                <Mail className="w-4 h-4" />
                <span>info@beaconglobalfoods.com</span>
              </a>
              <div className="flex items-center space-x-2 text-gray-400 text-sm">
                <MapPin className="w-4 h-4" />
                <span>123 Commerce Drive, NY 10001</span>
              </div>
            </div>
          </div>

          {/* Links Section */}
          <div className="flex-1 min-w-[180px] flex flex-col items-center md:items-start text-center md:text-left mb-8 md:mb-0">
            <h4 className="text-lg font-semibold mb-4 text-white">Company</h4>
            <ul className="space-y-2">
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

          <div className="flex-1 min-w-[180px] flex flex-col items-center md:items-start text-center md:text-left mb-8 md:mb-0">
            <h4 className="text-lg font-semibold mb-4 text-white">Services</h4>
            <ul className="space-y-2">
              {footerLinks.services.map((link) => (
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

          <div className="flex-1 min-w-[220px] flex flex-col items-center md:items-start text-center md:text-left">
            <h4 className="text-lg font-semibold mb-4 text-white">Resources</h4>
            <ul className="space-y-2 mb-6">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  {link.isRoute ? (
                    <a
                      href={link.href}
                      className="text-white hover:text-beacon-gold-500 transition-colors duration-200 story-link text-sm"
                    >
                      {link.label}
                    </a>
                  ) : (
                    <a
                      href={link.href}
                      className="text-white hover:text-beacon-gold-500 transition-colors duration-200 story-link text-sm"
                    >
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
            {/* Newsletter */}
            <div className="w-full">
              <h5 className="font-semibold mb-2">Stay Updated</h5>
              <form
                className="flex focus-within:ring-2 focus-within:ring-beacon-gold-500 rounded-lg transition group"
                onSubmit={(e) => {
                  e.preventDefault();
                }}
              >
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:border-beacon-green-500 text-sm transition-all duration-200 group-focus-within:ring-2 group-focus-within:ring-beacon-gold-500"
                />
                <button className="px-4 py-2 bg-beacon-green-600 hover:bg-beacon-green-700 focus:bg-beacon-gold-500 text-white rounded-r-lg transition-colors duration-200 flex items-center justify-center hover:scale-105 active:scale-95"
                  type="submit"
                  aria-label="Subscribe to newsletter"
                >
                  <Mail className="w-4 h-4" />
                </button>
              </form>
            </div>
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

