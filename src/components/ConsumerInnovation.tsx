import React from "react";
import { FlaskConical, Salad, Tag, Package, Brain, Apple } from "lucide-react";

const capabilities = [
  {
    icon: Tag, // Product Labelling
    title: "Product Labelling",
    desc: "Compliant and compelling labelling support to meet FSSAI & global standards, driving trust and shelf appeal.",
    iconColor: "text-beacon-gold-500"
  },
  {
    icon: Package, // Packaging Innovation
    title: "Packaging Innovation",
    desc: "Guidance on eco-friendly, innovative packaging solutions that protect and market your product effectively.",
    iconColor: "text-beacon-green-600"
  },
  {
    icon: Brain, // Consumer Insights
    title: "Consumer Insights",
    desc: "Leverage consumer neuroscience and trend analysis for products that win hearts, minds, and carts.",
    iconColor: "text-beacon-gold-700"
  },
  {
    icon: Salad, // Scalable Processes
    title: "Scalable Processes",
    desc: "Streamline and scale food production with optimized, quality-driven process solutions.",
    iconColor: "text-beacon-green-700"
  },
  {
    icon: FlaskConical, // Innovation Strategies
    title: "Innovation Strategies",
    desc: "End-to-end frameworks for food innovation—from ideation to market launch, adapted to your audience.",
    iconColor: "text-beacon-gold-400"
  },
  {
    icon: Apple, // Nutrition Science
    title: "Nutrition Science",
    desc: "Integrate advanced nutrition research into product development for healthier, market-leading food solutions.",
    iconColor: "text-beacon-green-500"
  },
];

const ConsumerInnovation = () => (
  <section className="py-16 bg-white">
    <div className="container-custom">
      <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center">
        Consumer-Driven Food Innovation for <br className="hidden md:inline" />
        <span className="gradient-text">Market Differentiation</span>
      </h2>
      <p className="max-w-3xl mx-auto text-center text-lg text-gray-700 mb-12">
        We create products that stand out, grounded in consumer neuroscience, taste, experience, and trend analysis. Our strategies ensure every product meets evolving consumer preferences and business objectives—driving brand differentiation and commercial success.
      </p>
      {/* Capabilities Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-8 mt-8">
        {capabilities.map((cap, idx) => (
          <div
            key={cap.title}
            className="bg-beacon-gold-100/90 rounded-2xl shadow-lg p-7 flex flex-col items-center text-beacon-green-900 animate-on-scroll"
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            <div className="bg-beacon-gold-200 rounded-full flex items-center justify-center mb-4 p-3">
              <cap.icon className={`w-10 h-10 drop-shadow ${cap.iconColor}`} aria-label={cap.title} />
            </div>
            <h3 className="font-bold text-lg mb-2 text-beacon-gold-700 text-center">{cap.title}</h3>
            <p className="text-gray-700 text-sm text-center">{cap.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default ConsumerInnovation;

