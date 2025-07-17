import React from 'react';
import { Linkedin } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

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
		image: '/lovable-uploads/13b0f033-f86a-439c-b1ef-ec5ab9a0ff0f.png',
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
		name: 'Subrata Sen',
		position: 'Bakery',
		image: '/lovable-uploads/Sen.png',
	},
	{
		name: 'Mahabir Singh',
		position: 'FROZEN / RTC / RTE',
		image: '/lovable-uploads/Singh.png',
	},
	
	{
		name: 'Anand Sarkar',
		position: 'Packaging Expert',
		image: '/lovable-uploads/Advisor.png',
	},
	{
		name: 'Gautam Patekar',
		position: 'Pet Food',
		image: '/lovable-uploads/Advisory.png',
	}
];

const TeamPage = () => (
	<div className="min-h-screen bg-gradient-to-br from-[#FFA500]/10 via-white to-[#001f3f]/10 flex flex-col font-['Playfair_Display']">
		<Header />
		<main className="flex-1 py-12 px-4 md:px-0">
			<div className="max-w-5xl mx-auto">
				<h1 className="text-3xl md:text-4xl font-extrabold text-center mb-12 text-[#001f3f] bg-gradient-to-r from-[#FFA500] via-[#FFD966] to-[#001f3f] text-transparent bg-clip-text animate-on-scroll" data-aos="fade-up">
					Meet Our Team
				</h1>
				<section className="mb-16">
					<h2 className="text-2xl font-semibold text-[#001f3f] mb-8 text-center animate-on-scroll" data-aos="fade-up" data-aos-delay="100">
						Founding Members
					</h2>
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
						{foundingMembers.map((member, idx) => (
							<div key={idx} className="group flex flex-col items-center w-full max-w-xs p-4 rounded-xl transition-all duration-300 bg-white shadow-md hover:bg-[#001f3f] hover:text-white focus-within:shadow-xl animate-on-scroll" data-aos="slide-up" data-aos-delay={idx * 100} style={{ transition: 'background 0.3s ease' }}>
								<div className="relative w-full aspect-square mb-4 flex items-center justify-center overflow-hidden">
									<img
										src={member.image}
										alt={member.name}
										className="w-full h-full object-cover rounded-xl shadow-lg relative z-10 transition-transform duration-300 group-hover:scale-105 group-focus:scale-105 group-active:scale-105"
										style={{
											aspectRatio: '1/1',
											minHeight: '176px',
											minWidth: '176px',
											maxHeight: '320px',
											maxWidth: '320px',
											objectPosition:
												member.name === 'Asish Kumar Pal' ? 'center 15%' : 'center 10%'
										}}
										loading="lazy"
									/>
								</div>
								<div className="font-bold text-lg mb-1 text-center group-hover:text-white">
									{member.name}
								</div>
								<div className="text-sm text-gray-600 mb-2 text-center group-hover:text-[#FFD966]">
									{member.position}
								</div>
								{member.linkedin && (
									<a
										href={member.linkedin}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#001f3f] hover:bg-[#FFA500] transition-colors mt-2 group-hover:bg-[#FFD966] group-hover:text-[#001f3f]"
										aria-label="LinkedIn"
									>
										<Linkedin className="w-5 h-5 text-white group-hover:text-[#001f3f]" />
									</a>
								)}
							</div>
						))}
					</div>
				</section>
				<section>
					<h2 className="text-2xl font-semibold text-[#001f3f] mb-8 text-center animate-on-scroll" data-aos="fade-up" data-aos-delay="200">
						Advisory Board
					</h2>
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 justify-items-center">
						{advisoryBoard.map((member, idx) => (
							<div key={idx} className="group flex flex-col items-center w-full max-w-xs p-4 rounded-xl transition-all duration-300 bg-white shadow-md hover:bg-[#001f3f] hover:text-white focus-within:shadow-xl animate-on-scroll" data-aos="slide-up" data-aos-delay={200 + idx * 100} style={{ transition: 'background 0.3s ease' }}>
								<div className="relative w-full aspect-square mb-4 flex items-center justify-center overflow-hidden">
									<img
										src={member.image}
										alt={member.name}
										className="w-full h-full object-cover rounded-xl shadow-lg relative z-10 transition-transform duration-300 group-hover:scale-105 group-focus:scale-105 group-active:scale-105"
										style={{
											aspectRatio: '1/1',
											minHeight: '176px',
											minWidth: '176px',
											maxHeight: '320px',
											maxWidth: '320px',
											objectPosition:
												member.name === 'Subrata Sen'
													? 'center 5%'
													: member.name === 'Anand Sarkar'
														? 'center 2%'
														: 'center 20%'
										}}
										loading="lazy"
									/>
								</div>
								<div className="font-bold text-lg mb-1 text-center group-hover:text-white">
									{member.name}
								</div>
								<div className="text-sm text-gray-600 mb-2 text-center group-hover:text-[#FFD966]">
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

export default TeamPage;
