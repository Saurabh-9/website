import React, { useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Linkedin } from 'lucide-react';

const Team = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const teamMembers = [
    {
      id: 1,
      name: "Bonita Aranha",
      role: "Founder",
      bio: "Visionary founder of Beacon Global Foods, Bonita leads with a passion for driving sustainable food distribution solutions and empowering Indian agri-innovation.",
      image: "/lovable-uploads/15b03643-e0e4-424f-b9d8-6bc6cec632cd.png",
      linkedin: "https://www.linkedin.com/in/bonita-aranha-4ab10188/",
      email: "bonita@beaconglobalfoods.com"
    },
   
    {
      id: 2,
      name: "Dilip Malani",
      role: "Co-Founder",
      bio: "A driving force behind growth, Dilip combines operational mastery with a keen understanding of the food distribution landscape.",
      image: "/lovable-uploads/b5e3ce80-fb57-47d6-9d64-9b2ae8eb0f8b.png",
      linkedin: "https://www.linkedin.com/in/dilip-malani-25901282/",
      email: "dilip@beaconglobalfoods.com"
    },
     {
      id: 3,
      name: "Dr. Harshul Vora",
      role: "Chief Innovation Officer",
      bio: "Steering innovation at Beacon Global Foods, Dr. Vora brings deep research expertise and global insights to unlock new market possibilities.",
      image: "/lovable-uploads/13b0f033-f86a-439c-b1ef-ec5ab9a0ff0f.png",
      linkedin: "https://www.linkedin.com/in/dr-harshul-vora-bb11549/?originalSubdomain=au",
      email: "harshul@beaconglobalfoods.com"
    },
    {
      id: 4,
      name: "Asish Kumar Pal",
      role: "Chief Technical Officer",
      bio: "Crafting scalable tech solutions, Asish leads the digital transformation at Beacon Global Foods with a focus on efficiency and quality.",
      image: "/lovable-uploads/6009bd62-834d-41af-8e53-1a8aeae7f976.png",
      linkedin: "https://www.linkedin.com/in/asish-kumar-pal/",
      email: "asish@beaconglobalfoods.com"
    }
  ];

  return (
    <section id="team" className="section-padding bg-white min-h-screen pt-56">
      <div className="container-custom">
        <div className="text-center mb-16 animate-on-scroll">
          <h2 className="text-4xl font-bold mb-6">
            Meet Our <span className="gradient-text">Leadership Team</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Our experienced team combines deep industry knowledge with innovative approaches 
            to deliver exceptional food distribution solutions across India.
          </p>
        </div>

        <div className="flex flex-row flex-wrap justify-center items-stretch gap-x-10 gap-y-12">
          {teamMembers.map((member, index) => (
            <Card
              key={member.id}
              className="group hover-lift animate-on-scroll bg-white border-0 shadow-lg overflow-hidden"
              style={{ animationDelay: `${index * 0.1}s`, width: '260px', minHeight: '420px' }}
            >
              <div className="relative overflow-hidden bg-gray-100 flex items-center justify-center" style={{ height: "16rem" }}>
                <img
                  src={member.image}
                  alt={`${member.name} - ${member.role} at Beacon Global Foods`}
                  className="w-full h-full object-cover mx-auto transition-transform duration-300 group-hover:scale-105 bg-white rounded-xl shadow"
                  style={{ objectPosition: (index === 0 || index === 3) ? "top center" : "center" }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-4 w-full">
                    <div className="flex space-x-3">
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                        aria-label={`${member.name}'s LinkedIn profile`}
                      >
                        <Linkedin className="w-5 h-5" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-1">
                  {member.name}
                </h3>
                <p className="text-beacon-green-600 font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {member.bio}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;

