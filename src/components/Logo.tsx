import React from "react";

// Beacon-inspired 'O' symbol
const BeaconO = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ verticalAlign: "middle" }}>
    <circle cx="12" cy="12" r="9" stroke="#f5b800" strokeWidth="3" fill="none" />
    <circle cx="12" cy="12" r="4" fill="#f5b800" />
  </svg>
);

// Stylized 'A' with upward arrow
const BeaconA = ({ color = "#0b0b3b", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ verticalAlign: "middle" }}>
    <path d="M12 3L21 21H17L12 12L7 21H3L12 3Z" fill={color} />
    <polyline points="9,14 12,10 15,14" stroke="#f5b800" strokeWidth="2" fill="none" />
  </svg>
);

const Logo = ({ className = "", textClassName = "" }) => (
  <div className={`flex items-center ${className}`} style={{ minWidth: "0" }}>
    {/* Lighthouse icon left */}
    <img
      src="/lovable-uploads/LOGO.png"
      alt="Lighthouse Logo"
      className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white object-cover mr-4"
      style={{ alignSelf: "center" }}
    />
    {/* Wordmark */}
    <div className={`flex flex-col justify-center ${textClassName}`} style={{ minWidth: "7.5rem", lineHeight: 1.1 }}>
      <div className="flex items-center">
        <span style={{ fontFamily: "'Unbounded', 'Syne', sans-serif", color: "#0b0b3b", fontWeight: 700, fontSize: "1.5rem", letterSpacing: "-0.04em", textTransform: "uppercase" }}>B</span>
        <span style={{ fontFamily: "'Unbounded', 'Syne', sans-serif", color: "#0b0b3b", fontWeight: 700, fontSize: "1.5rem", letterSpacing: "-0.04em", textTransform: "uppercase" }}>E</span>
        <span style={{ display: 'inline-flex', alignItems: 'center', margin: '0 -0.32em' }}>
          <BeaconA color="#0b0b3b" size={24} />
        </span>
        <span style={{ fontFamily: "'Unbounded', 'Syne', sans-serif", color: "#0b0b3b", fontWeight: 700, fontSize: "1.5rem", letterSpacing: "-0.04em", textTransform: "uppercase" }}>C</span>
        <BeaconO size={24} />
        <span style={{ fontFamily: "'Unbounded', 'Syne', sans-serif", color: "#0b0b3b", fontWeight: 700, fontSize: "1.5rem", letterSpacing: "-0.04em", textTransform: "uppercase" }}>N</span>
        <span style={{ width: "0.7em" }}></span>
        <span style={{ fontFamily: "'Unbounded', 'Syne', sans-serif", color: "#0b0b3b", fontWeight: 700, fontSize: "1.5rem", letterSpacing: "0.02em", textTransform: "uppercase" }}>G</span>
        <span style={{ fontFamily: "'Unbounded', 'Syne', sans-serif", color: "#0b0b3b", fontWeight: 700, fontSize: "1.5rem", letterSpacing: "0.02em", textTransform: "uppercase" }}>L</span>
        <BeaconO size={24} />
        <span style={{ fontFamily: "'Unbounded', 'Syne', sans-serif", color: "#0b0b3b", fontWeight: 700, fontSize: "1.5rem", letterSpacing: "0.02em", textTransform: "uppercase" }}>B</span>
        <span style={{ fontFamily: "'Unbounded', 'Syne', sans-serif", color: "#0b0b3b", fontWeight: 700, fontSize: "1.5rem", letterSpacing: "0.02em", textTransform: "uppercase" }}>A</span>
        <span style={{ fontFamily: "'Unbounded', 'Syne', sans-serif", color: "#0b0b3b", fontWeight: 700, fontSize: "1.5rem", letterSpacing: "0.02em", textTransform: "uppercase" }}>L</span>
      </div>
      <span
        className="text-[0.6rem] font-medium uppercase tracking-widest mt-2 text-right w-full"
        style={{
          fontFamily: "'JetBrains Mono', 'IBM Plex Mono', monospace",
          color: "#0b0b3b",
          letterSpacing: "0.13em",
        }}
      >
        GUIDING FOOD INNOVATION
      </span>
    </div>
  </div>
);

export default Logo;
