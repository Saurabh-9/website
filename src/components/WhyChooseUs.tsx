
import React from "react";
const cardData = [
  {
    icon: "🍽️",
    desc: "120+ years of expertise across food categories",
  },
  {
    icon: "🌏",
    desc: "100% CFTRI-led leadership team with global experience",
  },
  {
    icon: "🤝",
    desc: "Execution beyond consulting — from ideation to packaging & manufacturing",
  },
  {
    icon: "🏆",
    desc: "Proven success stories — from rehydration supplements in the Middle East to clean-label gravies in India",
  },
  {
    icon: "🌱",
    desc: "Future-ready focus on clean-label, plant-based, high-protein, and sustainable foods",
  },
];

const WhyChooseUs = () => (
  <section className="py-12 bg-white/90" id="why-choose-us">
    <div className="container-custom mx-auto px-2">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-beacon-green-700" data-aos="fade-up">Why Choose Us?</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
        {cardData.map((card, idx) => (
          <div
            key={card.desc}
            className="bg-white rounded-xl shadow p-6 flex flex-col items-center text-center hover:scale-105 transition-transform duration-300"
            data-aos="zoom-in"
            data-aos-delay={100 * idx}
          >
            <span className="text-3xl mb-3 text-[#FFA500]" aria-hidden>{card.icon}</span>
            <p className="text-gray-800 text-base font-medium">{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
