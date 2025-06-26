import React from "react";
import { Globe, Award, Users, Truck } from "lucide-react";

const features = [
	{
		icon: (
			<Globe className="w-6 h-6 text-beacon-green-600 icon-animate-float" />
		),
		title: "Global Reach",
		desc: "Serving clients across 50+ countries with reliable supply chain networks",
	},
	{
		icon: (
			<Award className="w-6 h-6 text-beacon-green-600 icon-animate-float" />
		),
		title: "Quality Certified",
		desc: "ISO 22000 certified with rigorous quality control and food safety standards",
	},
	{
		icon: (
			<Users className="w-6 h-6 text-beacon-green-600 icon-animate-float" />
		),
		title: "Expert Team",
		desc: "Industry professionals with decades of experience in food distribution",
	},
	{
		icon: (
			<Truck className="w-6 h-6 text-beacon-green-600 icon-animate-float" />
		),
		title: "Fast Delivery",
		desc: "Efficient logistics ensuring fresh products reach you on time, every time",
	},
];

const whyChooseUs = [
	{
		icon: <Award className="w-8 h-8 text-beacon-gold-500" />,
		title: "Award-Winning Service",
		desc: "Recognized for excellence in food innovation and client satisfaction.",
	},
	{
		icon: <Users className="w-8 h-8 text-beacon-green-600" />,
		title: "Personalized Support",
		desc: "Dedicated account managers for every client.",
	},
	{
		icon: <Globe className="w-8 h-8 text-blue-400" />,
		title: "Global Sourcing",
		desc: "Access to exclusive global suppliers and products.",
	},
	{
		icon: <Truck className="w-8 h-8 text-beacon-green-400" />,
		title: "Reliable Delivery",
		desc: "99% on-time delivery rate across all regions.",
	},
];

const About = () => {
	return (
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
				<circle
					cx="210"
					cy="210"
					r="200"
					fill="#25D366"
					fillOpacity="0.1"
				/>
				<circle
					cx="80"
					cy="120"
					r="60"
					fill="#F6A622"
					fillOpacity="0.13"
				/>
			</svg>
			<div className="container-custom grid md:grid-cols-2 gap-12 items-center relative z-10">
				{/* Text Section */}
				<div>
					<h2 className="text-5xl font-extrabold mb-6 leading-tight entrance-fade animate-on-scroll animate-scale-in">
						Leading the Future of{" "}
						<span className="gradient-text">
							Food Distribution
						</span>
					</h2>
					<p className="text-lg text-gray-600 mb-10 entrance-fade animate-on-scroll animate-scale-in" style={{ animationDelay: '0.18s' }}>
						For over two decades, Beacon Global Foods has been at the
						forefront of premium food distribution,
						<br />
						connecting quality suppliers with discerning restaurants,
						retailers, and food service providers worldwide. Our
						commitment to excellence, innovation, and sustainability
						has made us a trusted partner in the global food industry.
					</p>
					{/* Feature Icons - use staggered fade-in */}
					<div className="grid md:grid-cols-2 gap-6 mb-8 stagger-children">
						{features.map((f, i) => (
							<div
								key={i}
								className="flex items-start space-x-3 rounded-lg bg-white shadow px-4 py-3 animate-stagger-fade-in animate-on-scroll animate-scale-in"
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
					{/* The animated visual element and its caption have been removed */}
				</div>
				{/* Right-side Images */}
				<div className="flex flex-col gap-4 entrance-fade animate-on-scroll animate-scale-in" style={{ animationDelay: '0.22s' }}>
					<div className="rounded-2xl overflow-hidden shadow-lg animate-stagger-fade-in animate-on-scroll animate-scale-in">
						<img
							src="/lovable-uploads/bf6605be-6e81-4d98-9c2f-44710a2a15de.png"
							alt="Food laboratory scientists working"
							className="w-full h-48 object-cover"
						/>
					</div>
					<div className="flex gap-4">
						<div className="w-1/2 rounded-2xl overflow-hidden shadow-lg animate-stagger-fade-in animate-on-scroll animate-scale-in">
							<img
								src="/lovable-uploads/5f050f88-e665-432d-bb17-421a78c5b356.png"
								alt="Quality food inspection process"
								className="w-full h-24 object-cover"
							/>
						</div>
						<div className="w-1/2 rounded-2xl overflow-hidden shadow-lg animate-stagger-fade-in animate-on-scroll animate-scale-in">
							<img
								src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=400&q=80"
								alt="Lab glassware and food science"
								className="w-full h-24 object-cover"
							/>
						</div>
					</div>
				</div>
			</div>
			{/* Why Choose Us Section */}
			<div className="container-custom mt-16 relative z-10">
				<h3 className="text-3xl font-bold mb-8 text-center text-beacon-green-700">
					Why Choose Us?
				</h3>
				<div className="grid grid-cols-1 md:grid-cols-4 gap-8">
					{whyChooseUs.map((item, idx) => (
						<div
							key={idx}
							className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center hover:scale-105 transition-transform animate-on-scroll animate-scale-in"
						>
							<div className="mb-4">{item.icon}</div>
							<div className="font-semibold text-lg mb-2">
								{item.title}
							</div>
							<div className="text-gray-500 text-sm">
								{item.desc}
							</div>
						</div>
					))}
				</div>
			</div>
		</section>
	);
};

export default About;
