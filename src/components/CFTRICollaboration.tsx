import React from 'react';
import { Award, Users, Target, Zap, GraduationCap, FlaskConical } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import ScrollFadeIn from '@/components/ScrollFadeIn';
import { motion } from 'framer-motion';

const navy = '#070432';
const amber = '#FFA500';

const CFTRICollaboration = () => {
  const achievements = [
    {
      icon: Award,
      title: 'ISO 22000 Certified',
      description: 'Achieved through rigorous CFTRI guidance and quality protocols',
    },
    {
      icon: Users,
      title: 'Joint Research Programs',
      description: 'Collaborative research initiatives for food safety innovation',
    },
    {
      icon: Target,
      title: 'Quality Benchmarks',
      description: 'Setting new industry standards through scientific methodologies',
    },
    {
      icon: Zap,
      title: 'Technology Transfer',
      description: 'Implementing cutting-edge food preservation technologies',
    },
  ];

  const alumniCompanies = [
    { name: 'ITC', logo: '/lovable-uploads/ITC.png' },
    { name: 'Britannia', logo: '/lovable-uploads/Britannia.png' },
    { name: 'Olam', logo: '/lovable-uploads/Olam.png' },
    { name: 'Firmenich', logo: '/lovable-uploads/Firmenich.png' },
    { name: 'Doehler', logo: '/lovable-uploads/Doehler.png' },
  ];

  return (
    <>
      <section className="section-padding bg-gradient-to-br from-white to-gray-50">
        <div className="container-custom">
          {/* Header */}
          <ScrollFadeIn y={40} duration={0.7}>
            <div className="text-center mb-16">
              <span className="font-semibold text-sm uppercase tracking-wide" style={{ color: amber }}>
                Strategic Partnership
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-6">
                Collaborating with <span style={{ color: navy }}>CFTRI</span>
              </h2>
              <p className="text-gray-700 text-lg max-w-3xl mx-auto">
                Our partnership with the Central Food Technological Research Institute (CFTRI) strengthens our commitment
                to excellence, innovation, and food safety standards that exceed industry benchmarks.
              </p>
            </div>
          </ScrollFadeIn>

          {/* Partnership Visual */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <ScrollFadeIn y={40} duration={0.7}>
              <div className="bg-white p-8 rounded-2xl shadow-xl flex flex-col items-center">
                <div className="flex items-center justify-center space-x-8 mb-8">
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-full bg-[#070432] flex items-center justify-center mx-auto mb-2 overflow-hidden">
                      <img
                        src="/lovable-uploads/beacon-logo.png"
                        alt="Beacon Global Foods"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-sm font-semibold text-gray-700">Beacon Global Foods</span>
                  </div>
                  <div className="flex items-center">
                    <div className="w-8 h-0.5" style={{ background: navy }}></div>
                    <div className="w-4 h-4" style={{ background: amber, borderRadius: '9999px' }}></div>
                    <div className="w-8 h-0.5" style={{ background: navy }}></div>
                  </div>
                  <div className="text-center">
                    <div className="w-20 h-20 rounded-full bg-[#070432] flex items-center justify-center mx-auto mb-2 overflow-hidden">
                      <img
                        src="/lovable-uploads/Screenshot2025-06-24at2.39.16PM.png"
                        alt="CFTRI"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="text-sm font-semibold text-gray-700">CFTRI Research</span>
                  </div>
                </div>
                <div className="text-center">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Proud Indian Innovation</h3>
                  <p className="text-gray-700">
                    As a proud Indian company, we leverage indigenous research and development to serve global markets
                    with products that meet international standards while celebrating our heritage.
                  </p>
                </div>
              </div>
            </ScrollFadeIn>

            <ScrollFadeIn y={40} duration={0.7}>
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Building Trust Through Scientific Excellence
                </h3>
                <p className="text-gray-700 mb-6">
                  Our collaboration with CFTRI, one of India's premier food research institutions, ensures that every
                  product we distribute meets the highest standards of quality, safety, and nutritional value.
                </p>
                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full mt-2" style={{ background: amber }}></div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Research-Driven Quality</h4>
                      <p className="text-gray-700 text-sm">Scientific validation of all food safety protocols</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full mt-2" style={{ background: amber }}></div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Innovation Pipeline</h4>
                      <p className="text-gray-700 text-sm">Continuous development of new preservation technologies</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <div className="w-2 h-2 rounded-full mt-2" style={{ background: amber }}></div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Industry Leadership</h4>
                      <p className="text-gray-700 text-sm">Setting benchmarks for the food distribution industry</p>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollFadeIn>
          </div>

          {/* Achievements Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <ScrollFadeIn key={index} y={30} delay={index * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.07, boxShadow: `0 0 0 4px ${amber}33, 0 8px 32px 0 ${navy}22` }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <Card className="text-center bg-white border-0 shadow-xl rounded-2xl">
                    <CardHeader>
                      <div
                        className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                        style={{ background: `${amber}22` }}
                      >
                        <achievement.icon className="w-8 h-8" style={{ color: navy }} />
                      </div>
                      <CardTitle className="text-lg" style={{ color: navy }}>{achievement.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-gray-700">{achievement.description}</CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              </ScrollFadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CFTRI Alumni Section */}
      <section className="relative w-full py-14 md:py-20 bg-white overflow-hidden">
        {/* Subtle background image left */}
        <div className="absolute left-0 top-0 w-1/2 h-full hidden md:block" style={{ zIndex: 0 }}>
          <img src="/lovable-uploads/CFTRI-building.jpg" alt="CFTRI Mysuru" className="w-full h-full object-cover opacity-20 blur-sm" />
        </div>
        <div className="relative z-10 container-custom mx-auto px-4 flex flex-col md:flex-row items-center gap-10">
          {/* Right: Content */}
          <div className="w-full md:w-1/2 flex flex-col justify-center items-start">
            <span className="inline-block bg-[#001f3f] text-white text-xs font-bold px-4 py-1 rounded-full mb-4 shadow animate-fade-in" data-aos="fade-up">CFTRI Alumni</span>
            <h2 className="text-2xl md:text-4xl font-extrabold mb-4 text-[#001f3f]" data-aos="fade-up">Founded by Alumni of CFTRI – India’s Premier Food Research Institute</h2>
            <p className="text-base md:text-lg text-gray-700 mb-6" data-aos="fade-up" data-aos-delay="100">
              At the heart of Beacon Global Food Consultancy lies the deep-rooted expertise of its founding team — alumni of the prestigious Central Food Technological Research Institute (CFTRI), Mysuru. With decades of combined experience in food innovation, safety, and commercialization, our CFTRI-trained experts bring world-class food science to every project.
            </p>
            <div className="flex flex-row gap-4 mb-6" data-aos="fade-up" data-aos-delay="200">
              <GraduationCap className="w-7 h-7 text-[#FFA500]" />
              <FlaskConical className="w-7 h-7 text-[#001f3f]" />
            </div>
            <div className="flex flex-wrap gap-4 items-center" data-aos="slide-right" data-aos-delay="300">
              {alumniCompanies.map(company => (
                <div key={company.name} className="flex items-center gap-2 bg-white rounded-lg shadow px-3 py-1">
                  <img src={company.logo} alt={company.name} className="w-8 h-8 object-contain" />
                  <span className="text-xs font-semibold text-[#001f3f]">{company.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CFTRICollaboration;
