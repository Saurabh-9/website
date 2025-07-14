import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const ParallaxSection = ({
  backgroundImage = '/lovable-uploads/lab-bg.jpg', // Change to your image path
  overlay = true,
  overlayColor = 'rgba(30,30,60,0.45)',
  children,
  stats = null,
}) => {
  useEffect(() => {
    AOS.init({ duration: 900, once: false, offset: 80, easing: 'ease-in-out', mirror: true, anchorPlacement: 'top-bottom', delay: 0 });
  }, []);

  return (
    <section
      className="relative w-full min-h-[60vh] flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundAttachment: typeof window !== 'undefined' && window.innerWidth < 768 ? 'scroll' : 'fixed',
        backgroundPosition: typeof window !== 'undefined' && window.innerWidth < 768 ? 'center top' : 'center',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
      }}
      data-aos="fade-in"
    >
      {/* Overlay for readability */}
      {overlay && (
        <div className="absolute inset-0" style={{ background: overlayColor, zIndex: 1 }} />
      )}
      {/* Optional: Stats or text in parallax */}
      {stats && (
        <div className="relative z-10 flex flex-col items-center justify-center text-white" data-aos="fade-up">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-4xl md:text-6xl font-bold mb-2 animate__animated animate__fadeInUp animate__delay-1s">
              {stat.value}
              <span className="block text-lg md:text-2xl font-normal mt-1">{stat.label}</span>
            </div>
          ))}
        </div>
      )}
      {/* Children content */}
      <div className="relative z-10 w-full flex flex-col items-center justify-center" data-aos="slide-up">
        {children}
      </div>
      {/* Diagonal SVG edge for extra style */}
      <svg className="absolute bottom-0 left-0 w-full h-16 md:h-24" viewBox="0 0 100 10" preserveAspectRatio="none" style={{ zIndex: 2 }}>
        <polygon fill="#fff" points="0,10 100,0 100,10" />
      </svg>
    </section>
  );
};

export default ParallaxSection;
