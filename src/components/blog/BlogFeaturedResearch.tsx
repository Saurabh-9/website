
import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, User, Tag, Clock, Eye } from "lucide-react";

// Example featured research article — you can update this as needed.
const featured = {
  id: 11,
  title: "Beacon's Breakthroughs: New Protein Isolate Improves Shelf Life",
  excerpt: "A spotlight on our recent research improving food safety through innovative protein engineering.",
  author: "Dr. Nivedita Rao",
  date: "2024-06-13",
  category: "Biotechnology",
  image: "https://images.unsplash.com/photo-1457530378978-8bac673b8062?auto=format&fit=crop&w=800&h=400&q=80",
  readTime: "7 min read",
  views: "640",
  tags: ["Protein", "Research", "Food Safety"]
};

const BlogFeaturedResearch = () => (
  <section className="pt-2 pb-10 bg-white">
    <div className="container-custom max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-4 text-center">🔬 Featured Research</h2>
      <Card className="mx-auto max-w-3xl group border-2 border-blue-200 bg-gradient-to-br from-blue-50 via-white to-white hover-lift overflow-hidden">
        <div className="relative">
          <img src={featured.image} alt={featured.title} className="w-full h-56 object-cover" />
          <span className="absolute top-3 left-3 bg-beacon-green-600 text-white px-3 py-1 rounded text-xs font-semibold">
            {featured.category}
          </span>
        </div>
        <CardHeader>
          <CardTitle className="text-2xl">{featured.title}</CardTitle>
          <CardDescription>{featured.excerpt}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center flex-wrap gap-4 justify-between text-gray-500 mb-2">
            <div className="flex items-center gap-2"><User className="w-4 h-4" /> {featured.author}</div>
            <div className="flex items-center gap-2"><Calendar className="w-4 h-4" /> {new Date(featured.date).toLocaleDateString()}</div>
            <div className="flex items-center gap-2"><Eye className="w-4 h-4" /> {featured.views}</div>
          </div>
          <div className="flex gap-2 mb-2">
            {featured.tags.map((t) => (
              <span key={t} className="bg-beacon-gold-100 text-beacon-gold-800 px-2 py-0.5 rounded-full text-xs flex items-center">
                <Tag className="w-3 h-3 mr-0.5" /> {t}
              </span>
            ))}
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500 flex items-center gap-2"><Clock className="w-4 h-4" />{featured.readTime}</span>
            <a href="#" className="text-beacon-green-600 font-semibold hover:underline">Read the full article</a>
          </div>
        </CardContent>
      </Card>
    </div>
  </section>
);

export default BlogFeaturedResearch;
