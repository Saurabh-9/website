import React from "react";

const Logo = ({ className = "", textClassName = "" }) => (
  <div className={`flex items-center ${className}`} style={{ minWidth: "0" }}>
    {/* Lighthouse icon left */}
    <img
      src="/lovable-uploads/LOGO.png"
      alt="Lighthouse Logo"
      className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-white object-cover mr-4"
      style={{ alignSelf: "center" }}
    />

    {/* Wordmark */}
    <div
      className={`flex flex-col justify-center ${textClassName}`}
      style={{ minWidth: "7.5rem", lineHeight: 1.1 }}
    >
      {/* Gradient Text: BEACON GLOBAL */}
      <div
        style={{
          fontFamily: "'Playfair Display', serif",
          fontWeight: 700,
          fontSize: "1.9rem",
          textTransform: "uppercase",
          background:
            "linear-gradient(90deg, #0b0b3b 0%, #5e3c1b 40%, #f5b800 100%)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        BEACON GLOBAL
      </div>

      {/* Tagline */}
      <span
        className="text-[0.85rem] font-medium tracking-wide mt-2"
        style={{
          fontWeight: 700,
          fontSize: "1.2rem",
          fontFamily: "'Playfair Display', serif",
          color: "#3d4a63",
        }}
      >
        Reimagining Food Business
      </span>
    </div>
  </div>
);

export default Logo;
