import React from "react";const cardData = [  {    icon: "🌍",    title: "Global Expertise",    desc: "Decades of international experience in food innovation, safety, and commercialization."  },  {    icon: "🔬",    title: "Science-Driven Solutions",    desc: "Latest research and technology for safe, market-ready products and strategies."  },  {    icon: "🤝",    title: "Trusted Partnerships",    desc: "Collaboration with leading brands, research institutes, and regulatory bodies worldwide."  },  {    icon: "🚀",    title: "End-to-End Support",    desc: "From ideation to launch, we guide you at every step for successful food product development."  }];const WhyChooseUs = () => (  <section className="py-12 bg-white/90" id="why-choose-us">    <div className="container-custom mx-auto px-2">      <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-beacon-green-700" data-aos="fade-up">Why Choose Us?</h2>      <div className="grid md:grid-cols-4 gap-6">        {cardData.map((card, idx) => (          <div            key={card.title}            className="bg-white rounded-xl shadow p-4 flex flex-col items-center text-center hover:scale-105 transition-transform duration-300"
            data-aos="zoom-in"
            data-aos-delay={100 * idx}
          >
            <span className="text-3xl mb-2" aria-hidden>{card.icon}</span>
            <h3 className="font-semibold text-lg mb-1">{card.title}</h3>
            <p className="text-gray-600 text-sm">{card.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
