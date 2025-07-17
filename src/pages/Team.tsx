import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Linkedin } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AOS from 'aos';
import 'aos/dist/aos.css';

const foundingMembers = [
	{
		name: 'Bonita Aranha',
		position: 'Founder',
		image: '/lovable-uploads/15b03643-e0e4-424f-b9d8-6bc6cec632cd.png',
		linkedin: 'https://www.linkedin.com/in/bonita-aranha-4ab10188/',
	},
	{
		name: 'Dr. Harshul Vora',
		position: 'Chief Innovation Officer',
		image: '/lovable-uploads/Screenshot2025-06-26at11.43.44AM.png',
		linkedin: 'https://www.linkedin.com/in/dr-harshul-vora-bb11549/?originalSubdomain=au',
	},
	{
		name: 'Dilip Malani',
		position: 'Co-Founder',
		image: '/lovable-uploads/b5e3ce80-fb57-47d6-9d64-9b2ae8eb0f8b.png',
		linkedin: 'https://www.linkedin.com/in/dilip-malani-25901282/',
	},
	
	{
		name: 'Asish Kumar Pal',
		position: 'Chief Technical Officer',
		image: '/lovable-uploads/6009bd62-834d-41af-8e53-1a8aeae7f976.png',
		linkedin: 'https://www.linkedin.com/in/asish-kumar-pal/',
	},
];

const advisoryBoard = [
	{
		name: 'Dr. S. R. Singh',
		position: 'Food Science Advisor',
		image: '/lovable-uploads/advisor1.png',
	},
	{
		name: 'Megha Phull',
		position: 'Industry Advisor',
		image: '/lovable-uploads/Screenshot2025-06-26at5.19.41PM.png',
	},
	{
		name: 'Kapil Kumar',
		position: 'Business Advisor',
		image: '/lovable-uploads/Screenshot2025-06-26at5.32.17PM.png',
	},
	{
		name: 'Srinivas Rao Cherukuri',
		position: 'Strategy Advisor',
		image: '/lovable-uploads/Screenshot2025-06-26at5.21.34PM.png',
	},
];

let aosInitialized = false;
const Team = () => {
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

	return (
		<div className="min-h-screen bg-white flex flex-col">
			<Header />
			<main className="flex-1 py-12 px-4 md:px-0 pt-32">
				<div className="max-w-7xl mx-auto">
					<h1 className="text-3xl md:text-4xl font-bold text-center mb-12 text-[#070432]">
						Our Team
					</h1>
					<section className="mb-16">
						<h2 className="text-2xl font-semibold text-[#070432] mb-8 text-center">
							Founding Team
						</h2>
						<div className="flex flex-wrap justify-center gap-x-16 gap-y-12 mb-16">
							{foundingMembers.map((member, idx) => (
								<div
									key={idx}
									className="flex flex-col items-center group"
									data-aos={idx % 2 === 0 ? 'fade-up' : 'zoom-in'}
									data-aos-delay={idx * 120}
									data-aos-duration="900"
									data-aos-easing="ease-in-out"
									style={{ width: '260px' }}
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
									<div className="text-base text-gray-600 mb-2">
										{member.position}
									</div>
									{member.linkedin && (
										<a
											href={member.linkedin}
											target="_blank"
											rel="noopener noreferrer"
											className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#070432] hover:bg-[#FFA500] transition-colors"
										>
											<Linkedin className="w-5 h-5 text-white" />
										</a>
									)}
								</div>
							))}
						</div>
					</section>
					<section>
						<h2 className="text-2xl font-semibold text-[#070432] mb-8 text-center">
							Advisory Team
						</h2>
						<div className="flex flex-wrap justify-center gap-x-16 gap-y-12">
							{advisoryBoard.map((member, idx) => (
								<div
									key={idx}
									className="flex flex-col items-center group"
									data-aos={idx % 2 === 0 ? 'fade-up' : 'zoom-in'}
									data-aos-delay={idx * 120}
									data-aos-duration="900"
									data-aos-easing="ease-in-out"
									style={{ width: '260px' }}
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
									<div className="text-base text-gray-600 mb-2">
										{member.position}
									</div>
								</div>
							))}
						</div>
					</section>
				</div>
			</main>
			<Footer />
		</div>
	);
};

export default Team;
