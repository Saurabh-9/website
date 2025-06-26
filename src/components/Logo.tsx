import React from "react";

const Logo = ({
  className = "",
  textClassName = "",
}: { className?: string; textClassName?: string }) => (
  <span className={`flex items-center space-x-3 ${className}`}>
    <img src="/public/lovable-uploads/beacon-logo.png" alt="Beacon Logo" className="w-14 h-14 rounded-full shadow-md bg-white" />
    <span className={`font-['Playfair_Display'] text-left ${textClassName}`}>
      <span className="block font-extrabold text-2xl md:text-3xl text-black underline underline-offset-4 tracking-tight">BEACON</span>
      <span className="block font-serif text-xl md:text-2xl text-black -mt-1">Global Foods</span>
    </span>
  </span>
);

export default Logo;
