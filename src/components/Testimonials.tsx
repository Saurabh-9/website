import React, { useState, useEffect } from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import ScrollFadeIn from '@/components/ScrollFadeIn';
import { motion } from 'framer-motion';

const navy = '#070432';
const amber = '#FFA500';

const Testimonials = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Megha Phull",
      position: "Founder",
      company: "Zealo Foods",
      image: "/lovable-uploads/Megha Phull.png",
      content: "We collaborated closely with Mr. Dilip Malani at Beacon Global Foods to significantly extend the shelf life of our mithais. Thanks to their expertise, we achieved shelf lives of up to 4 months, all without adding preservatives or altering our packaging. This enhancement ensures our mithais remain fresh and delicious for an extended period. Beacon Global Foods is a reliable partner and I highly recommend their services.",
      rating: 5
    },
    {
      name: "STROOM TEAM",
      company: "Drips Foods Private Limited",
      image: "/lovable-uploads/STROOM.png",
      content: "Working with Beacon Global Foods Consultancy has been a fantastic experience. They've enhanced our Stroom bars, improving taste and health benefits with their expertise in ingredient optimization. Additionally, their strategic guidance was key to the successful launch of our new nutrition bars. Their commitment to excellence makes them an invaluable partner. Highly recommend!",
      rating: 5
    },
    {
      name: "Srinivas Rao Cherukuri",
      position: "CEO",
      company: "ORILL FOODS PVT LTD",
      image: "/lovable-uploads/Orill.png",
      content: "Beacon Global Consultancy has been an indispensable partner for Orill Foods. Their expertise in formulation, cost optimization, and technology integration has propelled our projects to success. Their unwavering commitment makes them a valuable asset, and I highly recommend their services.",
      rating: 5
    },
    {
      name: "Hashinka Wickramaratne",
      position: "Director ",
      company: "Swift Aroma (Sri Lanka)",
      image: "/lovable-uploads/Swift.png",
      content: "We recently worked with Beacon at Swift Aroma Pvt Limited, and they exceeded our expectations. Their professionalism, attention to detail, and innovative solutions made a significant impact on our operations. Beacon’s team understood our specific needs and delivered tailored solutions that added real value. We highly recommend them to any company seeking strategic support and expert consultancy, as their commitment to excellence is clear in everything they do.",
      rating: 5
    },
    {
      name: "Kapil Kumar",
      position: "Co-Founder",
      company: "Liquii Beverages Pvt Ltd",
      image: "/lovable-uploads/Liquii.png",
      content: "Beacon has been our partner since day one, guiding us from product development to commercialization. Their expertise and support have been instrumental in turning our vision into reality. With their deep industry knowledge and hands-on approach, we were able to navigate every challenge confidently and launch a successful, high-quality product.",
      rating: 5
    },
    {
      name: "Ankur Aggarwal",
      position: "CEO & Director",
      company: "Punjab Agriventures Ltd",
      image: "/lovable-uploads/Punjab.png",
      content: "Bonita's dedication and expertise at Beacon Global Food Consultancy are unparalleled. Her support structure and efficient turnaround times have been invaluable for Punjab Agriventures Ltd.",
       rating: 5
    },
    {
      name: "Ishaan Bhandari",
      position: "CEO and Co-Founder",
      company: "Mizala Foods",
      image: "/lovable-uploads/Mizzala.png",
      content: "Working with Beacon Global Food Consultancy has been transformative for Mizala Foods. Their expert guidance on seasoning formulation and product development propelled us to new heights. Wishing Beacon continued success; their consultancy is unmatched.",
       rating: 5
    },{
      company: "Pran Foods Ltd",
      location: "Bangladesh",
      image: "/lovable-uploads/Pran.png",
      content: "We highly value Beacon's role in swiftly developing our R&D samples. Their prompt response to our inquiries has made our collaboration a pleasure. Beacon's expertise in developing instant teas, coupled with cost-effective solutions and vendor connections, has been instrumental in our success.",
        rating: 5
    },
    {
      name: "Prashant Kaushal",
      position: "Director",
      company: "Mosha Food & Beverages Pvt Ltd",
      image: "/lovable-uploads/Mosha.png",
      content: "I'm delighted with Beacon Global Food Consultancy's support throughout our product development. Their expertise in product selection and formulation has been invaluable. Thanks to Beacon, we're launching our first food product this month. I highly recommend Beacon's services to anyone in the food industry.",
       rating: 5
    },{
      name: "Jeetu Mayani",
      position: "Director",
      company: " Nasanta Food & Drink Pvt Ltd",
      image: "/lovable-uploads/Natsnsha.png",
      content: "Beacon Global Food Consultancy has been incredibly helpful, knowledgeable, and adaptable in our collaboration. Their expertise in new product development, particularly in sauces and seasoning, has been invaluable. We eagerly anticipate future business endeavors with Beacon",
      rating: 5
    }
  ];


  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="relative section-padding bg-gradient-to-br from-white to-gray-50 overflow-hidden" data-aos="fade-up" data-aos-delay="100" data-aos-duration="900" data-aos-easing="ease-in-out">
      {/* Decorative SVG */}
      <svg className="absolute -top-24 right-0 w-[420px] h-[420px] opacity-20 pointer-events-none z-0 animate-spin-slow" viewBox="0 0 420 420" fill="none">
        <circle cx="210" cy="210" r="200" fill={amber} fillOpacity="0.10" />
        <circle cx="320" cy="120" r="60" fill={navy} fillOpacity="0.13" />
      </svg>
      <div className="container-custom relative z-10">
        <ScrollFadeIn y={40} duration={0.7}>
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              What Our <span style={{ color: amber }}>Clients Say</span>
            </h2>
            <p className="text-gray-700 text-lg max-w-3xl mx-auto mb-12">
              Hear from our partners and clients about their experience with Beacon Global Foods.
            </p>
          </div>
        </ScrollFadeIn>
        {/* Testimonial Card Slider */}
        <div className="flex flex-col items-center">
          <ScrollFadeIn y={30} duration={0.7}>
            <motion.div
              className="relative w-full max-w-2xl mx-auto"
              whileHover={{ scale: 1.03 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <Card className="rounded-3xl px-8 py-10 bg-white/90 border-0 shadow-xl">
                <CardContent className="flex flex-col items-center text-center">
                  <div className="mb-4">
                    <img
                      src={testimonials[currentTestimonial].image}
                      alt={testimonials[currentTestimonial].name || testimonials[currentTestimonial].company}
                      className="w-24 h-24 rounded-full object-cover mx-auto"
                    />
                  </div>
                  <div className="mb-4">
                    <Quote className="w-8 h-8" style={{ color: amber }} />
                    <p className="text-lg md:text-xl text-gray-700 font-serif italic">
                      "{testimonials[currentTestimonial].content}"
                    </p>
                  </div>
                  <div className="font-semibold text-lg" style={{ color: navy }}>
                    {testimonials[currentTestimonial].name || testimonials[currentTestimonial].company}
                  </div>
                  <div className="text-gray-500 text-sm">
                    {testimonials[currentTestimonial].position && `${testimonials[currentTestimonial].position}, `}
                    {testimonials[currentTestimonial].company}
                    {testimonials[currentTestimonial].location ? `, ${testimonials[currentTestimonial].location}` : ''}
                  </div>
                </CardContent>
              </Card>
              {/* Slider Controls */}
              <div className="flex justify-center items-center gap-6 mt-8">
                <Button
                  onClick={prevTestimonial}
                  variant="outline"
                  size="sm"
                  className="rounded-full w-12 h-12 p-0"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </Button>
                <div className="flex space-x-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentTestimonial(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentTestimonial ? '' : 'bg-gray-300'
                      }`}
                      style={{ background: index === currentTestimonial ? amber : '#e5e7eb' }}
                      aria-label={`Go to testimonial ${index + 1}`}
                    />
                  ))}
                </div>
                <Button
                  onClick={nextTestimonial}
                  variant="outline"
                  size="sm"
                  className="rounded-full w-12 h-12 p-0"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </Button>
              </div>
            </motion.div>
          </ScrollFadeIn>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
