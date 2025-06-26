import React from "react";
import { useInView } from "@/hooks/useInView";

interface ProcessStepCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  details: string[];
  animationDelay?: number; // milliseconds
  image?: string; // NEW: lab/food tech image
}

const ProcessStepCard: React.FC<ProcessStepCardProps> = ({
  title,
  description,
  icon,
  details,
  animationDelay = 0,
  image,
}) => {
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.2 });

  return (
    <div
      ref={ref}
      className={`
        opacity-0
        translate-y-8
        transition-all duration-700 ease-out
        ${isInView ? "opacity-100 translate-y-0 animate-process-pop" : ""}
      `}
      style={{
        animationDelay: isInView ? `${animationDelay}ms` : undefined,
        willChange: "transform, opacity"
      }}
    >
      <div className="text-center hover-lift bg-white/90 backdrop-blur-sm border-0 shadow-lg rounded-3xl p-8 flex flex-col items-center min-h-[400px]">
        {/* Image + Icon area */}
        <div className="relative mx-auto mb-4 flex flex-col items-center justify-center">
          {image && (
            <img
              src={image}
              alt="Process illustration"
              className="w-24 h-20 object-cover rounded-xl shadow-xl border-4 border-beacon-green-100 mb-2 animate-scale-in"
              loading="lazy"
            />
          )}
          <div className="w-16 h-16 bg-gradient-to-br from-beacon-gold-500 to-beacon-green-600 rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg">
            {icon}
          </div>
        </div>
        <h4 className="font-playfair text-xl font-bold text-gray-900 mb-2">{title}</h4>
        <p className="text-gray-600 text-base mb-4">{description}</p>
        <ul className="space-y-2 mt-auto text-left">
          {details.map((detail, i) => (
            <li key={i} className="flex items-center gap-2 text-beacon-green-700 text-sm">
              <span className="w-2 h-2 rounded-full bg-beacon-green-600 inline-block"></span>
              <span className="text-gray-700">{detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ProcessStepCard;
