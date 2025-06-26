
import React from "react";
import { Button } from "@/components/ui/button";
import { Twitter, Linkedin, Mail } from "lucide-react";

const BlogJoinConversation = () => (
  <section className="py-12 bg-gradient-to-r from-beacon-green-100/60 to-beacon-gold-100/50">
    <div className="container-custom max-w-4xl mx-auto text-center">
      <h2 className="text-2xl font-bold mb-4">Join the Conversation!</h2>
      <p className="text-gray-700 mb-6">Share your thoughts, follow us for news, or collaborate—Beacon is a community for all passionate about food science & innovation in India.</p>
      <div className="flex flex-wrap justify-center gap-4">
        <Button variant="secondary" className="flex items-center gap-2">
          <Twitter className="w-4 h-4" /> Follow on Twitter
        </Button>
        <Button variant="secondary" className="flex items-center gap-2">
          <Linkedin className="w-4 h-4" /> Connect on LinkedIn
        </Button>
        <Button variant="secondary" className="flex items-center gap-2">
          <Mail className="w-4 h-4" /> Subscribe via Email
        </Button>
      </div>
    </div>
  </section>
);

export default BlogJoinConversation;
