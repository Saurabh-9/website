import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { useNavigate } from 'react-router-dom';

const teamMembers = [
	{
		name: 'Bonita Aranha',
		position: 'Founder',
		image: '/lovable-uploads/15b03643-e0e4-424f-b9d8-6bc6cec632cd.png',
	},
	{
		name: 'Dr. Harshul Vora',
		position: 'Chief Innovation Officer',
		image: '/lovable-uploads/13b0f033-f86a-439c-b1ef-ec5ab9a0ff0f.png',
	},
	{
		name: 'Dilip Malani',
		position: 'Co-Founder',
		image: '/lovable-uploads/b5e3ce80-fb57-47d6-9d64-9b2ae8eb0f8b.png',
	},

	{
		name: 'Asish Kumar Pal',
		position: 'Chief Technical Officer',
		image: '/lovable-uploads/6009bd62-834d-41af-8e53-1a8aeae7f976.png',
	},
];

const TeamHomeSection = () => {
	const navigate = useNavigate();
	useEffect(() => {
		AOS.init({
			duration: 900,
			once: false,
			offset: 80,
			easing: 'ease-in-out',
			mirror: true,
			anchorPlacement: 'top-bottom',
			delay: 0,
		});
	}, []);

	return (
		<section className="py-20 bg-white">
			<div className="container-custom mx-auto px-4">
				<h2 className="text-4xl md:text-5xl font-bold text-center mb-10 text-[#070432]">
					Meet Our Leaders
				</h2>
				<div className="flex flex-col sm:flex-row flex-wrap justify-center gap-y-8 gap-x-8 md:gap-x-16 mb-10">
					{teamMembers.map((member, idx) => (
						<div
							key={member.name}
							className="flex flex-col items-center w-full sm:w-60"
							data-aos={idx % 2 === 0 ? 'fade-up' : 'zoom-in'}
							data-aos-delay={idx * 120}
							data-aos-duration="900"
							data-aos-easing="ease-in-out"
						>
							<img
								src={member.image}
								alt={member.name}
								className="w-48 h-64 sm:w-60 sm:h-80 object-cover mb-4 shadow-lg rounded-2xl"
								style={{ minHeight: 192, minWidth: 160 }}
							/>
							<div className="font-bold text-lg sm:text-xl text-[#070432] mb-1">
								{member.name}
							</div>
							<div className="text-base text-gray-600 mb-2">
								{member.position}
							</div>
						</div>
					))}
				</div>
				<div className="flex justify-center">
					<button
						className="px-8 py-3 rounded-lg bg-[#FFA500] text-white font-semibold shadow hover:bg-[#ffb733] transition-all duration-300 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-[#FFA500] focus:ring-offset-2"
						onClick={() => {
							navigate('/team');
							setTimeout(() => {
								window.scrollTo({ top: 0, behavior: 'auto' });
							}, 100);
						}}
					>
						Know More
					</button>
				</div>
			</div>
		</section>
	);
};

export default TeamHomeSection;
