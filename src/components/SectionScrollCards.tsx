import React, { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const services = [
  {
    title: "Global Supply Chain",
    desc: "Seamless logistics and sourcing for food brands worldwide. Reliable, efficient, and always on time.",
    icon: "/icons/supply-chain.svg",
    bg: "linear-gradient(120deg, #fffbe6 60%, #f5b800 100%)"
  },
  {
    title: "Cold Storage & Freshness",
    desc: "State-of-the-art cold storage solutions to keep products fresh and safe from source to shelf.",
    icon: "/icons/cold-storage.svg",
    bg: "linear-gradient(120deg, #e6f7fa 60%, #2cd6ff 100%)"
  },
  {
    title: "Quality Assurance",
    desc: "Rigorous quality checks and certifications for every shipment. Trust and transparency, guaranteed.",
    icon: "/icons/quality.svg",
    bg: "linear-gradient(120deg, #f6f6ff 60%, #0b0b3b 100%)"
  },
  {
    title: "Last-Mile Delivery",
    desc: "Fast, flexible delivery options for retailers and restaurants. Your food, delivered with care.",
    icon: "/icons/delivery.svg",
    bg: "linear-gradient(120deg, #fff6f0 60%, #f5b800 100%)"
  }
];

const SectionScrollCards = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ container: ref });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  // Calculate which card is active based on scroll progress
  const cardIndex = useTransform(progress, [0, 1], [0, services.length - 1]);

  return (
    <div
      ref={ref}
      className="relative h-[500vh] overflow-y-scroll snap-y snap-mandatory"
      style={{ background: "#fff" }}
    >
      <div className="sticky top-0 h-screen flex items-center justify-center transition-colors duration-700">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            className="absolute top-0 left-0 w-full h-full flex items-center justify-center"
            style={{
              background: service.bg,
              zIndex: i
            }}
            initial={{ opacity: 0, scale: 0.95, filter: "blur(12px)" }}
            animate={cardIndex.get() === i ? {
              opacity: 1,
              scale: 1,
              filter: "blur(0px)",
              y: 0,
              boxShadow: "0 8px 32px 0 rgba(30,30,60,0.12)"
            } : {
              opacity: 0,
              scale: 0.95,
              filter: "blur(12px)",
              y: 40,
              boxShadow: "none"
            }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
          >
            <motion.div
              className="max-w-lg mx-auto bg-white/80 rounded-2xl shadow-xl p-10 flex flex-col items-center gap-6 backdrop-blur-md"
              initial={{ y: 60, opacity: 0 }}
              animate={cardIndex.get() === i ? { y: 0, opacity: 1 } : { y: 60, opacity: 0 }}
              transition={{ duration: 0.7, ease: "easeInOut" }}
            >
              <motion.img 
                src={service.icon} 
                alt={service.title} 
                className="w-16 h-16 mb-4 drop-shadow-lg"
                initial={{ rotate: -12, scale: 0.8 }}
                animate={cardIndex.get() === i ? { rotate: 0, scale: 1 } : { rotate: -12, scale: 0.8 }}
                transition={{ type: "spring", stiffness: 200, damping: 20 }}
              />
              <motion.h2 
                className="text-3xl font-bold mb-2 text-[#0b0b3b] tracking-tight"
                initial={{ letterSpacing: "0.2em" }}
                animate={cardIndex.get() === i ? { letterSpacing: "0.01em" } : { letterSpacing: "0.2em" }}
                transition={{ duration: 0.5 }}
              >
                {service.title}
              </motion.h2>
              <motion.p 
                className="text-lg text-gray-600 text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={cardIndex.get() === i ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.5 }}
              >
                {service.desc}
              </motion.p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default SectionScrollCards;
