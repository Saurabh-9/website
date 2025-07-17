import React, { useEffect, useRef } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { FaLinkedin } from 'react-icons/fa';
import gsap from 'gsap';
import SplitType from 'split-type';

const featuredMembers = [
	{
		name: 'Bonita Aranha',
		designation: 'Founder',
		image: '/lovable-uploads/15b03643-e0e4-424f-b9d8-6bc6cec632cd.png',
		linkedin: 'https://www.linkedin.com/in/bonita-aranha-4ab10188/',
	},
	{
		name: 'Dr. Harshul Vora',
		designation: 'Chief Innovation Officer',
		image: '/lovable-uploads/13b0f033-f86a-439c-b1ef-ec5ab9a0ff0f.png',
		linkedin: 'https://www.linkedin.com/in/dr-harshul-vora-bb11549/?originalSubdomain=au',
	},
	{
		name: 'Dilip Malani',
		designation: 'Co-Founder',
		image: '/lovable-uploads/b5e3ce80-fb57-47d6-9d64-9b2ae8eb0f8b.png',
		linkedin: 'https://www.linkedin.com/in/dilip-malani-25901282/',
	},
	
	{
		name: 'Asish Kumar Pal',
		designation: 'Chief Technical Officer',
		image: '/lovable-uploads/6009bd62-834d-41af-8e53-1a8aeae7f976.png',
		linkedin: 'https://www.linkedin.com/in/asish-kumar-pal/',
	},
];

const TeamAOS = () => {
	const sectionRef = useRef<HTMLDivElement>(null);
	const headingRef = useRef<HTMLHeadingElement>(null);

	useEffect(() => {
		AOS.init({
			duration: 900,
			once: false, // allow repeat animations
			offset: 80,
			easing: 'ease-in-out',
			mirror: true, // animate out as well as in
			anchorPlacement: 'top-bottom',
			delay: 0,
			debounceDelay: 50,
			throttleDelay: 99,
		});
		// Refresh AOS on resize for responsiveness
		const onResize = () => AOS.refresh();
		window.addEventListener('resize', onResize);
		return () => window.removeEventListener('resize', onResize);
	}, []);

	// Split reveal animation for heading
	useEffect(() => {
		if (headingRef.current) {
			const split = new SplitType(headingRef.current, { types: 'words,chars' });
			const chars = headingRef.current.querySelectorAll('.char');
			gsap.set(chars, { opacity: 0, y: 40, letterSpacing: '0.2em' });
			gsap.to(chars, {
				opacity: 1,
				y: 0,
				letterSpacing: '0.05em',
				stagger: 0.04,
				duration: 0.7,
				ease: 'power3.out',
				delay: 0.2,
			});
		}
	}, []);

	// Scroll-based background transition
	useEffect(() => {
		const section = sectionRef.current;
		if (!section) return;
		const onScroll = () => {
			const rect = section.getBoundingClientRect();
			const winH = window.innerHeight;
			let progress = 0;
			if (rect.top < winH && rect.bottom > 0) {
				progress = Math.min(1, Math.max(0, 1 - rect.top / winH));
			}
			section.style.background = `linear-gradient(180deg, #FFF8E7 ${progress * 100}%, #fff 100%)`;
		};
		window.addEventListener('scroll', onScroll);
		onScroll();
		return () => window.removeEventListener('scroll', onScroll);
	}, []);

	return (
		<section ref={sectionRef} className="pt-16 pb-16 bg-white relative overflow-hidden transition-colors duration-700">
			<div className="container-custom mx-auto px-4">
				<h2
					ref={headingRef}
					className="text-5xl md:text-6xl font-extrabold text-center mb-6 font-['Playfair_Display'] relative z-10 split-reveal-heading text-black"
					data-aos="fade-up"
				>
					Meet Our Leaders
				</h2>
				<p className="text-lg text-center mb-12 text-[#FFA500] max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="120">
					Our leadership and advisory board bring decades of experience in food innovation, supply chain, and business growth. Connect with us to learn more about our expertise and vision.
				</p>
				<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
					{featuredMembers.map((member, idx) => (
						<div
							key={member.name}
							className="bg-white rounded-xl shadow-xl p-6 flex flex-col items-center transition-transform duration-500 hover:-translate-y-2 hover:bg-[#001f3f] hover:text-white group animate-on-scroll"
							data-aos={idx % 2 === 0 ? 'fade-up' : 'zoom-in'}
							data-aos-delay={idx * 120}
							data-aos-duration="900"
							data-aos-easing="ease-in-out"
							style={{ transition: 'background 0.3s ease' }}
						>
							<div className={`w-full h-72 mb-4 rounded-xl overflow-hidden shadow-lg border-4 border-[#FFA500]${member.name === 'Asish Kumar Pal' ? '' : ''}`}>
								<img
									src={member.image}
									alt={member.name}
									className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
									style={member.name === 'Asish Kumar Pal' ? { objectPosition: 'center 35%' } : {}}
									loading="lazy"
								/>
							</div>
							<div className="text-center">
								<h3 className="text-2xl font-bold mb-1 group-hover:text-white">{member.name}</h3>
								<p className="text-[#FFA500] font-semibold mb-2 group-hover:text-[#FFD966]">{member.designation}</p>
								{member.linkedin && (
									<a
										href={member.linkedin}
										target="_blank"
										rel="noopener noreferrer"
										className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#001f3f] hover:bg-[#FFA500] text-white hover:text-[#001f3f] shadow transition-colors duration-300 mt-2 group-hover:bg-[#FFD966] group-hover:text-[#001f3f]"
										aria-label="LinkedIn"
									>
										<FaLinkedin size={22} />
									</a>
								)}
							</div>
						</div>
					))}
				</div>
				<div className="w-full flex justify-center mt-10">
					<a
						// href="/team"
						className="inline-block px-8 py-3 text-lg font-bold rounded-full bg-[#001f3f] text-white shadow-lg hover:bg-[#FFA500] hover:text-[#001f3f] transition-colors duration-200 cursor-pointer"
						style={{ scrollBehavior: 'smooth' }}
						onClick={() => window.location.assign('/team')}
					>
						Know More
					</a>
				</div>
			</div>
			{/* Parallax/reveal effect for section title */}
			<div
				className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-40 pointer-events-none z-0"
				aria-hidden
			>
				<div className="w-full h-full bg-gradient-to-b from-[#FFA500]/10 to-transparent blur-2xl" />
			</div>
		</section>
	);
};

export default TeamAOS;
