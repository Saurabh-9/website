import React, { useEffect } from 'react';
import AOS from 'aos';

const ParallaxSection = ({
  backgroundImage = '/lovable-uploads/lab-bg.jpg', // Change to your image path
  overlay = true,
  overlayColor = 'rgba(61, 61, 77, 0.45)',
  children,
  stats = null,
}) => {
  useEffect(() => {
    AOS.refresh();
  });

  return (
    <section
      className="relative w-full min-h-[60vh] flex flex-col items-center justify-end overflow-hidden"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundAttachment:
          typeof window !== 'undefined' && window.innerWidth < 768 ? 'scroll' : 'fixed',
        backgroundPosition:
          typeof window !== 'undefined' && window.innerWidth < 768 ? 'center top' : 'center',
        backgroundRepeat: 'no-repeat',
        backgroundSize: 'cover',
      }}
      data-aos="fade-in"
    >
  {/* Overlay for readability */}
  {overlay && (
    <div className="absolute inset-0" style={{ background: overlayColor, zIndex: 1 }} />
  )}

  {/* Stats box (if needed, keep it centered instead of bottom) */}
  {stats && (
    <div
      className="relative z-10 flex flex-col items-center justify-center text-white px-6 py-4 rounded-xl shadow-lg backdrop-blur-md bg-[rgba(200, 191, 191, 0.1)] border border-white/20"
      data-aos="fade-up"
    >
      {stats.map((stat, idx) => (
        <div
          key={idx}
          className="text-xl md:text-xl font-bold mb-1 text-center"
        >
          {stat.value}
          <span className="block text-base md:text-xl font-normal mt-1">{stat.label}</span>
        </div>
      ))}
    </div>
  )}

  {/* Text shifted to bottom */}
  {children && (
    <div
      className="relative z-10 max-w-2xl text-center px-6 py-6 mb-10"
      data-aos="zoom-in"
    >
      {/* Always render children as a block element for animation reliability */}
      <div className="relative text-3xl md:text-4xl font-bold leading-snug text-white drop-shadow-lg">
        {children}
      </div>
    </div>
  )}

  {/* Fade-out mask at the bottom to create a hide effect as you scroll to the next section */}
  <div className="absolute bottom-0 left-0 w-full h-24 md:h-32 pointer-events-none" style={{ zIndex: 2, background: 'linear-gradient(to bottom, rgba(255,255,255,0) 0%, #fff 100%)' }} />
</section>

  );
};

export default ParallaxSection;
