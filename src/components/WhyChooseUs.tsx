import React from "react";

const WhyChooseUs = () => (
  <section className="py-10 bg-white/90">
    <div className="container-custom mx-auto px-2">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-8 text-beacon-green-700">Why Choose Us?</h2>
      <div className="grid md:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow p-4 flex flex-col items-center text-center hover:scale-105 transition-transform">
          <span className="text-3xl mb-2 text-beacon-gold-500">🌍</span>
          <h3 className="font-semibold text-lg mb-1">Global Expertise</h3>
          <p className="text-gray-600 text-sm">Decades of international experience in food innovation, safety, and commercialization.</p>
        </div>
        <div className="bg-white rounded-xl shadow p-4 flex flex-col items-center text-center hover:scale-105 transition-transform">
          <span className="text-3xl mb-2 text-beacon-green-600">🔬</span>
          <h3 className="font-semibold text-lg mb-1">Science-Driven Solutions</h3>
          <p className="text-gray-600 text-sm">Latest research and technology for safe, market-ready products and strategies.</p>
        </div>
        <div className="bg-white rounded-xl shadow p-4 flex flex-col items-center text-center hover:scale-105 transition-transform">
          <span className="text-3xl mb-2 text-beacon-gold-500">🤝</span>
          <h3 className="font-semibold text-lg mb-1">Trusted Partnerships</h3>
          <p className="text-gray-600 text-sm">Collaboration with leading brands, research institutes, and regulatory bodies worldwide.</p>
        </div>
        <div className="bg-white rounded-xl shadow p-4 flex flex-col items-center text-center hover:scale-105 transition-transform">
          <span className="text-3xl mb-2 text-beacon-green-600">🚀</span>
          <h3 className="font-semibold text-lg mb-1">End-to-End Support</h3>
          <p className="text-gray-600 text-sm">From ideation to launch, we guide you at every step for successful food product development.</p>
        </div>
      </div>
    </div>
  </section>
);

export default WhyChooseUs;
