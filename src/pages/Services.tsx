import React from "react";
import Services from "../components/Services";
import Logo from "../components/Logo";
import SectionScrollCards from "../components/SectionScrollCards";
import Header from "../components/Header";

const ServicesPage = () => {
  return (
    <>
      <Header />
      <div className="flex flex-col items-start mt-8 mb-4 animate-on-scroll ml-8">
        <div className="flex items-center gap-4">
          <div>
            <span className="block font-extrabold text-3xl md:text-4xl text-black underline underline-offset-4 tracking-tight">
              BEACON
            </span>
            <span className="block font-serif text-2xl md:text-3xl text-black -mt-2">
              Global Foods
            </span>
          </div>
        </div>
      </div>
      <Logo />
      <SectionScrollCards />
      <Services />
    </>
  );
};

export default ServicesPage;
