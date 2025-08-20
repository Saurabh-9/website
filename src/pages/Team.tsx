import React, { useEffect, useState } from 'react';
import { Linkedin } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AOS from 'aos';
import 'aos/dist/aos.css';

const foundingMembers = [
  {
    name: 'Bonita Aranha',
    position: 'Founder',
    linkedin: 'https://www.linkedin.com/in/bonita-aranha-4ab10188/',
    image: '/lovable-uploads/15b03643-e0e4-424f-b9d8-6bc6cec632cd.png',
    info: "Bonita Aranha, founder of Beacon Global Food Consultancy, is a visionary leader with a deep-rooted passion for innovation in the food industry. A distinguished alumna of CFTRI, Bonita's drive to create a one-stop solution for the global food industry led to the establishment of Beacon. Her expertise in product development, technical proficiency and profound understanding of global food and beverage trends are pivotal to the company's success.",
  },
  {
    name: 'Dr. Harshul Vora',
    position: 'Chief Innovation Officer',
    image: '/lovable-uploads/13b0f033-f86a-439c-b1ef-ec5ab9a0ff0f.png',
    linkedin: 'https://www.linkedin.com/in/dr-harshul-vora-bb11549/?originalSubdomain=au',
    info: "Dr. Harshul Vora leads the Beverage category at Beacon Global Food Consultancy, bringing over 38 years of expertise. With a proven track record at multinational B2B and B2C organizations, Dr. Vora excels in product innovation, industry insights, and global market strategies. His extensive experience in developing over 100 successful beverage products empowers clients to achieve excellence and innovation in the beverage industry. Dr. Vora's guidance nurtures the next generation of food technologists and entrepreneurs, driving significant growth and success for Beacon's clients both in India and globally.",
  },
  {
    name: 'Dilip Malani',
    position: 'Co-Founder',
    image: '/lovable-uploads/b5e3ce80-fb57-47d6-9d64-9b2ae8eb0f8b.png',
    linkedin: 'https://www.linkedin.com/in/dilip-malani-25901282/',
    info: "Dilip Malani, co-founder of Beacon Global Food Consultancy, brings a wealth of experience from CFTRI and FMCG companies. With expertise in leadership, product innovation, business strategy and brand development, Dilip's visionary approach drives our company forward. His passion for excellence and entrepreneurial spirit make him an invaluable asset to our team.",
  },
  {
    name: 'Asish Kumar Pal',
    position: 'Chief Technical Officer',
    image: '/lovable-uploads/6009bd62-834d-41af-8e53-1a8aeae7f976.png',
    linkedin: 'https://www.linkedin.com/in/asish-kumar-pal/',
    info: "Ashish Kumar Pal, our Chief Technical Officer at Beacon Global Food Consultancy, excels in managing turnkey, brownfield and greenfield projects, showcasing his broad expertise in setting up and optimizing large-scale food and beverage operations. With over four decades in the industry, his journey is marked by significant achievements in project management, factory operations and market strategies. As a CFTRI alumnus, Ashish combines innovation with tradition, leveraging his deep industry knowledge to drive impactful results. A key asset and a trusted partner guiding Beacon's success.",
  },
];

const advisoryBoard = [
  {
    name: 'Subrata Sen',
    position: 'Bakery',
    image: '/lovable-uploads/Sen.png',
    info: "Mr. Subrata Sen as our Technical Advisor in Baking. With over 30 years of extensive experience, both in India and abroad, with industry leaders like Britannia, ITC, and Olam, he brings valuable expertise in Product Development and Factory Operations - including production, quality, maintenance and operational excellence. His knowledge will greatly enhance our team.",
  },
  {
    name: 'Mahabir Singh',
    position: 'FROZEN / RTC / RTE',
    image: '/lovable-uploads/Singh.png',
    info: "Mahabir Singh leads the Frozen/RTC/RTE category at Beacon Global Food Consultancy with over two decades of expertise. With a proven track record at Neo Foods, Kohinoor Foods, and Tasty Bite Eatables Ltd., Mahabir excels in operations management, product development, quality control, and greenfield projects. His experience empowers clients to navigate the food industry with confidence, driving remarkable success.",
  },
  {
    name: 'Anand Sarkar',
    position: 'Packaging Expert',
    image: '/lovable-uploads/Advisor.png',
    info: 'Anand is an expert in packaging',
  },
  {
    name: 'Gautam Patekar',
    position: 'Pet Food',
    image: '/lovable-uploads/Advisory.png',
    info: "Gautam is an expert food technologist specializing in pet food formulations across India and Europe. With a focus on sustainable nutrition, he excels in integrating innovative ingredients, particularly insect protein into pet food products. Gautam's commitment to sustainability drives positive change in the industry, showcasing his dedication to excellence and innovation. Previously, Gautam made significant contributions at Mars Pet Nutrition India, further enhancing his expertise in the field.",
  },
];

let aosInitialized = false;
const Team = () => {
  const [activeTab, setActiveTab] = useState("founding");
  const [selectedMember, setSelectedMember] = useState(null);

  useEffect(() => {
    if (!aosInitialized) {
      AOS.init({
        duration: 900,
        once: false,
        offset: 80,
        easing: 'ease-in-out',
        mirror: true,
        anchorPlacement: 'top-bottom',
        delay: 0,
      });
      aosInitialized = true;
    }
    AOS.refresh();
  });

  const currentMembers =
    activeTab === "founding" ? foundingMembers : advisoryBoard;

  return (
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      <main className="flex-1 py-12 px-4 md:px-0 pt-32">
        <div className="max-w-7xl mx-auto">

          {/* Toggle buttons */}
          <div className="flex justify-center mb-10 space-x-4">
            <button
              onClick={() => setActiveTab("founding")}
              className={`px-6 py-2 rounded-full font-semibold transition ${
                activeTab === "founding"
                  ? "bg-[#070432] text-white"
                  : "bg-gray-200 text-[#070432]"
              }`}
            >
              Founding Team
            </button>
            <button
              onClick={() => setActiveTab("advisory")}
              className={`px-6 py-2 rounded-full font-semibold transition ${
                activeTab === "advisory"
                  ? "bg-[#070432] text-white"
                  : "bg-gray-200 text-[#070432]"
              }`}
            >
              Advisory Team
            </button>
          </div>

          {/* Members */}
          <section className="mb-16">
            <h2 className="text-2xl font-semibold text-[#070432] mb-8 text-center">
              {activeTab === "founding" ? "Founding Team" : "Advisory Team"}
            </h2>
            <div className="flex flex-wrap justify-center gap-x-16 gap-y-12">
              {currentMembers.map((member, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center group cursor-pointer"
                  data-aos={idx % 2 === 0 ? 'fade-up' : 'zoom-in'}
                  data-aos-delay={idx * 120}
                  data-aos-duration="900"
                  data-aos-easing="ease-in-out"
                  style={{ width: '260px' }}
                  onClick={() => setSelectedMember(member)}
                >
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-60 h-80 object-cover mb-4 shadow-lg rounded-2xl border-4 border-transparent group-hover:border-[#070432] transition-all duration-300"
                    style={{ minHeight: 320, minWidth: 240 }}
                  />
                  <div className="font-bold text-xl text-[#070432] mb-1">
                    {member.name}
                  </div>

                  <div className="flex items-center space-x-2 text-base text-gray-600 mb-2">
                    <span>{member.position}</span>
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#070432] hover:bg-[#FFA500] transition-colors"
                      >
                        <Linkedin className="w-4 h-4 text-white" />
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />

      {/* Horizontal Modal */}
      {selectedMember && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-xl shadow-xl p-6 max-w-4xl w-full relative flex flex-col md:flex-row gap-6">
            {/* Close */}
            <button
              onClick={() => setSelectedMember(null)}
              className="absolute top-3 right-3 text-gray-600 hover:text-black text-xl font-bold"
            >
              ✖
            </button>

            {/* Image Left */}
            <img
              src={selectedMember.image}
              alt={selectedMember.name}
              className="w-48 h-64 object-cover rounded-lg border-2 border-gray-200 shadow-md mx-auto md:mx-0"
            />

            {/* Info Right */}
            <div className="flex-1 text-left">
              <h3 className="text-2xl font-bold text-[#070432] mb-2">
                {selectedMember.name}
              </h3>
              <p className="text-gray-600 mb-4">{selectedMember.position}</p>
              <p className="text-gray-700 whitespace-pre-line leading-relaxed">
                {selectedMember.info}
              </p>
              {selectedMember.linkedin && (
                <div className="mt-4">
                  <a
                    href={selectedMember.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#070432] hover:text-[#FFA500] font-medium"
                  >
                    <Linkedin size={20} /> View LinkedIn
                  </a>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Team;
