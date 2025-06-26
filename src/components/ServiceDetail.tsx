import React from "react";

interface ServiceDetailProps {
  title: string;
  description: string;
  image?: string;
  bullets?: string[];
}

const ServiceDetail: React.FC<ServiceDetailProps> = ({ title, description, image, bullets }) => (
  <main className="min-h-screen bg-white pt-24 pb-16 font-['Playfair_Display']">
    <section className="max-w-5xl mx-auto px-4 py-12 flex flex-col md:flex-row items-center gap-10 animate-on-scroll">
      {image && (
        <div className="flex-shrink-0 w-full md:w-1/2 mb-8 md:mb-0 animate-on-scroll">
          <img
            src={image}
            alt={title}
            className="rounded-2xl shadow-xl w-full h-64 md:h-96 object-cover object-center"
            loading="lazy"
          />
        </div>
      )}
      <div className="flex-1 animate-on-scroll">
        <h1 className="text-4xl md:text-5xl font-bold text-beacon-green-700 mb-6 text-center md:text-left animate-on-scroll">{title}</h1>
        <p className="text-lg md:text-xl text-gray-700 text-justify mb-8 animate-on-scroll">{description}</p>
        {bullets && bullets.length > 0 && (
          <ul className="list-disc pl-6 text-gray-700 space-y-2 animate-on-scroll">
            {bullets.map((item, idx) => (
              <li key={idx} className="text-base md:text-lg animate-on-scroll">{item}</li>
            ))}
          </ul>
        )}
      </div>
    </section>
  </main>
);

export default ServiceDetail;
