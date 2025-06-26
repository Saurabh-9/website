
import React from "react";
import { Card } from "@/components/ui/card";
import { User } from "lucide-react";

const testimonials = [
  {
    name: "Ajay B.",
    role: "Food Industry Analyst",
    text: "Beacon's blog is my go-to for deep, meaningful updates about innovation and Indian foodtech."
  },
  {
    name: "Prof. Swati Menon",
    role: "Professor, Food Science",
    text: "I recommend these articles to all my students—always current, always relevant."
  },
  {
    name: "Vikram Singh",
    role: "Startup Founder",
    text: "Thanks to Beacon, we made smarter decisions scaling our processed food facility!"
  }
];

const BlogTestimonials = () => (
  <section className="py-10 bg-beacon-green-50">
    <div className="container-custom max-w-5xl mx-auto">
      <h2 className="text-xl md:text-2xl font-bold text-center mb-6">What Experts & Clients Say</h2>
      <div className="flex flex-col md:flex-row gap-4 justify-center items-stretch">
        {testimonials.map((t) => (
          <Card key={t.name} className="p-6 flex-1 flex flex-col items-center text-center bg-white shadow hover-lift">
            <User className="w-9 h-9 text-beacon-green-500 mb-2" />
            <blockquote className="italic text-gray-700 mb-2">"{t.text}"</blockquote>
            <span className="font-semibold text-beacon-green-700">{t.name}</span>
            <span className="text-sm text-gray-400">{t.role}</span>
          </Card>
        ))}
      </div>
    </div>
  </section>
);

export default BlogTestimonials;
