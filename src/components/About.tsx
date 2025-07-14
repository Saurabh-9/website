import React from "react";
import { Globe, Award, Users, Truck } from "lucide-react";
import ScrollFadeIn from "./ScrollFadeIn";
import { useLocation } from "react-router-dom";

const features = [
	{
		icon: (
			<Globe className="w-6 h-6 text-[#FFA500] icon-animate-float" />
		),
		title: "Global Reach",
		desc: "Serving clients across 50+ countries with reliable supply chain networks",
	},
	{
		icon: (
			<Award className="w-6 h-6 text-[#FFA500] icon-animate-float" />
		),
		title: "Quality Certified",
		desc: "ISO 22000 certified with rigorous quality control and food safety standards",
	},
	{
		icon: (
			<Users className="w-6 h-6 text-[#FFA500] icon-animate-float" />
		),
		title: "Expert Team",
		desc: "Industry professionals with decades of experience in food distribution",
	},
	{
		icon: (
			<Truck className="w-6 h-6 text-[#FFA500] icon-animate-float" />
		),
		title: "Fast Delivery",
		desc: "Efficient logistics ensuring fresh products reach you on time, every time",
	},
];

const About = () => {
	const location = useLocation();
	return (
		<ScrollFadeIn key={location.key} y={40} duration={0.7}>
			<section
				id="about"
				className="relative bg-gray-50 py-16 overflow-hidden"
			>
				{/* Decorative SVG */}
				<svg
					className="absolute -top-24 -left-32 w-[420px] h-[420px] opacity-20 pointer-events-none z-0 animate-spin-slow"
					viewBox="0 0 420 420"
					fill="none"
				>
					<circle cx="210" cy="210" r="200" fill="#25D366" fillOpacity="0.1" />
					<circle cx="80" cy="120" r="60" fill="#F6A622" fillOpacity="0.13" />
				</svg>
				<div className="container-custom grid md:grid-cols-2 gap-12 items-center relative z-10">
					{/* Text Section */}
					<div data-aos="fade-right" data-aos-duration="800" data-aos-once="true">
						<h2 className="text-5xl font-extrabold mb-6 leading-tight">
							Leading the Future of{" "}
							<span className="gradient-text">Food Distribution</span>
						</h2>
						<p className="text-lg text-gray-600 mb-10">
							For over two decades, Beacon Global Foods has been at the
							forefront of premium food distribution,
							<br />
							connecting quality suppliers with discerning restaurants,
							retailers, and food service providers worldwide. Our
							commitment to excellence, innovation, and sustainability
							has made us a trusted partner in the global food industry.
						</p>
						{/* Feature Icons */}
						<div className="grid md:grid-cols-2 gap-6 mb-8">
							{features.map((f, i) => (
								<div
									key={i}
									className="flex items-start space-x-3 rounded-lg bg-white shadow px-4 py-3"
									data-aos="fade-up"
									data-aos-delay={i * 100}
									data-aos-duration="600"
									data-aos-once="true"
								>
									<span>{f.icon}</span>
									<div>
										<strong className="block text-md font-semibold">
											{f.title}
										</strong>
										<span className="block text-gray-500 text-sm">
											{f.desc}
										</span>
									</div>
								</div>
							))}
						</div>
					</div>
					{/* Right-side Images */}
					<div data-aos="fade-left" data-aos-duration="800" data-aos-once="true" className="flex flex-col h-full">
						<div className="flex flex-col md:flex-col h-full">
							{/* First image always on top */}
							<div className="w-full min-h-[160px] md:flex-1" style={{ flexBasis: '60%' }}>
								<img
									src="/lovable-uploads/lab1.jpg"
									alt="Food laboratory scientists working"
									className="w-full h-48 md:h-full object-cover block rounded-t-2xl rounded-b-none shadow-none"
									style={{ borderBottomLeftRadius: 0, borderBottomRightRadius: 0 }}
								/>
							</div>
							{/* On mobile, stack the two images vertically; on md+, show side by side */}
							<div className="flex flex-col md:flex-row w-full h-auto md:h-[110px]">
								<div className="w-full md:w-1/2 h-32 md:h-full">
									<img
										src="/lovable-uploads/5f050f88-e665-432d-bb17-421a78c5b356.png"
										alt="Quality food inspection process"
										className="w-full h-full object-cover block rounded-none shadow-none"
									/>
								</div>
								<div className="w-full md:w-1/2 h-32 md:h-full">
									<img
										src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=400&q=80"
										alt="Lab glassware and food science"
										className="w-full h-full object-cover block rounded-none shadow-none"
									/>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
		</ScrollFadeIn>
	);
};

export default About;
