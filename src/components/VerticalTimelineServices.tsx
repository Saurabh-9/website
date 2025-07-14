import React, { useEffect } from "react";
import { ClipboardList, PackageCheck, Building2, ShieldCheck, Tag } from "lucide-react";
import AOS from 'aos';
import 'aos/dist/aos.css';

const services = [
  {
    icon: <ClipboardList className="w-8 h-8 text-[#FFA500]" />,
    title: "Ideation",
    desc: "Market research, consumer insight, and creative brainstorming for new product ideas.",
  },
  {
    icon: <PackageCheck className="w-8 h-8 text-[#001f3f]" />,
    title: "Product Development & Packaging",
    desc: "End-to-end development, prototyping, and packaging solutions for your products.",
  },
  {
    icon: <Building2 className="w-8 h-8 text-[#FFA500]" />,
    title: "Plant Setup & Full-Scale",
    desc: "Facility design, machinery selection, and turnkey project management for manufacturing.",
  },
  {
    icon: <ShieldCheck className="w-8 h-8 text-[#001f3f]" />,
    title: "Food Safety & Quality",
    desc: "Regulatory compliance, analytical testing, and quality assurance for safe products.",
  },
  {
    icon: <Tag className="w-8 h-8 text-[#FFA500]" />,
    title: "Labelling & Licensing",
    desc: "Compliant labelling, claim substantiation, and certification guidance.",
  },
];

const VerticalTimelineServices = () => {
  useEffect(() => {
    AOS.init({ duration: 700, once: true });
  }, []);
  return (
    <section className="w-full py-16 px-2 sm:px-6 lg:px-0 flex flex-col items-center bg-white relative">
      <h2 className="text-3xl md:text-4xl font-extrabold text-[#001f3f] mb-12 text-center">Our Services Journey</h2>
      <div className="relative w-full max-w-4xl mx-auto flex flex-col">
        {/* Timeline vertical line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-[#FFA500] to-[#001f3f] z-0 md:block hidden" style={{ minHeight: '100%' }} />
        <div className="absolute left-4 md:left-1/2 md:transform md:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-[#FFA500] to-[#001f3f] z-0 md:hidden" style={{ minHeight: '100%' }} />
        <ul className="space-y-16">
          {services.map((service, idx) => (
            <li
              key={service.title}
              className={`relative flex flex-col md:flex-row items-center md:items-stretch ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              data-aos={idx % 2 === 0 ? 'fade-right' : 'fade-left'}
              data-aos-delay={100 * idx}
            >
              {/* Card */}
              <div className={`w-full md:w-1/2 flex ${idx % 2 === 0 ? 'justify-end' : 'justify-start'} md:pr-8 md:pl-8`}>
                <div className="bg-white border border-[#FFA500] rounded-xl shadow-xl p-6 flex flex-col items-center text-center transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
                  <div className="mb-2 flex items-center justify-center">
                    <span className="inline-block w-8 h-8 rounded-full bg-[#FFD966] text-[#001f3f] font-bold flex items-center justify-center mr-2 shadow-md">{idx + 1}</span>
                    {service.icon}
                  </div>
                  <div className="text-xl font-semibold text-[#001f3f] mb-2">{service.title}</div>
                  <div className="text-gray-700 text-base font-medium">{service.desc}</div>
                </div>
              </div>
              {/* Timeline dot */}
              <div className="absolute md:left-1/2 left-4 md:transform md:-translate-x-1/2 top-1/2 -translate-y-1/2 z-10 pointer-events-none">
                <span className="block w-6 h-6 rounded-full bg-white border-4 border-[#FFA500] shadow-lg" />
              </div>
            </li>
          ))}
        </ul>
      </div>
      {/* Optional: Scroll indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
        <span className="block w-4 h-4 rounded-full bg-[#FFA500] animate-bounce" />
      </div>
    </section>
  );
};

export default VerticalTimelineServices;
