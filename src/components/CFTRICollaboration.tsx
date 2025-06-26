import React from 'react';
import { Award, Users, Target, Zap } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const CFTRICollaboration = () => {
  const achievements = [
    {
      icon: Award,
      title: "ISO 22000 Certified",
      description: "Achieved through rigorous CFTRI guidance and quality protocols"
    },
    {
      icon: Users,
      title: "Joint Research Programs",
      description: "Collaborative research initiatives for food safety innovation"
    },
    {
      icon: Target,
      title: "Quality Benchmarks",
      description: "Setting new industry standards through scientific methodologies"
    },
    {
      icon: Zap,
      title: "Technology Transfer",
      description: "Implementing cutting-edge food preservation technologies"
    }
  ];

  return (
    <section className="section-padding bg-gradient-to-br from-gray-50 to-white">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-16 animate-on-scroll">
          <span className="text-beacon-green-600 font-semibold text-sm uppercase tracking-wide">
            Strategic Partnership
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-6">
            Collaborating with 
            <span className="gradient-text"> CFTRI</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Our partnership with the Central Food Technological Research Institute (CFTRI) strengthens our commitment 
            to excellence, innovation, and food safety standards that exceed industry benchmarks.
          </p>
        </div>

        {/* Partnership Visual */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="animate-on-scroll">
            <div className="bg-white p-8 rounded-2xl shadow-xl">
              <div className="flex items-center justify-center space-x-8 mb-8">
                <div className="text-center">
                  <img
                    src="public/lovable-uploads/beacon-logo.png"
                    alt="Beacon Global Foods"
                    className="w-20 h-20 rounded-xl object-cover mx-auto mb-2" // square frame
                  />
                  <span className="text-sm font-semibold text-gray-700">Beacon Global Foods</span>
                </div>
                <div className="flex items-center">
                  <div className="w-8 h-0.5 bg-beacon-green-500"></div>
                  <div className="w-4 h-4 bg-beacon-green-500 rounded-full mx-2 flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                  <div className="w-8 h-0.5 bg-beacon-green-500"></div>
                </div>
                <div className="text-center">
                  <img
                    src="public/lovable-uploads/Screenshot 2025-06-24 at 2.39.16 PM.png"
                    alt="CFTRI"
                    className="w-20 h-20 rounded-xl object-cover mx-auto mb-2" // square frame
                  />
                  <span className="text-sm font-semibold text-gray-700">CFTRI Research</span>
                </div>
              </div>
              
              <div className="text-center">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Proud Indian Innovation</h3>
                <p className="text-gray-600">
                  As a proud Indian company, we leverage indigenous research and development to serve global markets
                  with products that meet international standards while celebrating our heritage.
                </p>
              </div>
            </div>
          </div>

          <div className="animate-on-scroll">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              Building Trust Through Scientific Excellence
            </h3>
            <p className="text-gray-600 mb-6">
              Our collaboration with CFTRI, one of India's premier food research institutions, ensures that every 
              product we distribute meets the highest standards of quality, safety, and nutritional value.
            </p>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-beacon-green-500 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Research-Driven Quality</h4>
                  <p className="text-gray-600 text-sm">Scientific validation of all food safety protocols</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-beacon-green-500 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Innovation Pipeline</h4>
                  <p className="text-gray-600 text-sm">Continuous development of new preservation technologies</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-beacon-green-500 rounded-full mt-2"></div>
                <div>
                  <h4 className="font-semibold text-gray-900">Industry Leadership</h4>
                  <p className="text-gray-600 text-sm">Setting benchmarks for the food distribution industry</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Achievements Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {achievements.map((achievement, index) => (
            <Card 
              key={index} 
              className="text-center hover-lift animate-on-scroll"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-beacon-green-100 to-beacon-gold-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <achievement.icon className="w-8 h-8 text-beacon-green-600" />
                </div>
                <CardTitle className="text-lg">{achievement.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>{achievement.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CFTRICollaboration;
