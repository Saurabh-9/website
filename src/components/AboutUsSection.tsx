import React from "react";
import { motion } from "framer-motion";

const features = [
	{
		title: "New Product Development",
		description:
			"We create custom recipes tailored to your target audience, blending culinary creativity with technical expertise to bring your food ideas to life.",
		image: "/lovable-uploads/ideation.png",
	},
	{
		title: "Prototype & Sampling",
		description:
			"Test flavors, textures, and shelf stability with our rapid prototyping and sampling process—ensuring your product is market-ready and delicious.",
		image: "/lovable-uploads/ideation2.jpeg",
	},
	{
		title: "Cost Modeling & Quotation",
		description:
			"Benefit from transparent costing and detailed planning. We help you understand every cost driver and optimize your product for profitability.",
		image: "/lovable-uploads/Pachaging.png",
	},
	{
		title: "Talk to a Food Expert",
		description:
			"Access our expert network of chefs, nutritionists, and food technologists for guidance at every stage of your product journey.",
		image: "/lovable-uploads/Quality.png",
	},
];

const AboutUsSection: React.FC = () => (
	<section
		className="w-full py-20 px-4 bg-white section-padding"
		data-aos="fade-up"
		data-aos-delay="100"
		data-aos-duration="900"
		data-aos-easing="ease-in-out"
		style={{ fontFamily: "Times New Roman, Times, serif" }}
	>
		<div className="max-w-6xl mx-auto text-center mb-16">
			<h2 className="text-4xl md:text-5xl font-bold text-[#FFA500] mb-4 font-['Playfair_Display'] tracking-tight">
				Why Partner with Beacon?
			</h2>
			<p className="text-2xl md:text-3xl text-gray-700 mb-6 font-['Playfair_Display']">
				Navigating the Food Industry with Confidence and Clarity
			</p>
			<p
				className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto font-['Playfair_Display']"
				style={{ fontSize: 18 }}
			>
				Beacon Global Food Consultancy empowers food businesses to innovate and
				grow. Our team of industry veterans guides you from concept to launch,
				ensuring every product is safe, delicious, and commercially viable. We
				combine deep technical knowledge with a passion for food, helping you
				overcome challenges and seize new opportunities in a dynamic market.
			</p>
		</div>
		<div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
			{features.map((feature) => (
				<motion.div
					key={feature.title}
					className="bg-[#FFF8E7] border border-[#FFD580] rounded-3xl p-10 shadow-lg flex flex-col items-center group min-h-[260px] w-full cursor-pointer transition-all"
					whileHover={{ scale: 1.05 }}
					transition={{ type: 'spring', stiffness: 220, damping: 18 }}
				>
					<motion.img
						src={feature.image}
						alt={feature.title}
						className="w-20 h-20 mb-4 rounded-2xl object-cover shadow-md"
						whileHover={{ y: -10, boxShadow: '0 8px 32px 0 rgba(7,4,50,0.18)' }}
						transition={{ type: 'spring', stiffness: 200 }}
					/>
					<motion.h3
						className="text-2xl md:text-3xl font-bold text-[#FFA500] mb-3 font-['Playfair_Display'] group-hover:text-[#ffb733] group-hover:underline transition-all"
						whileHover={{ color: '#FFA500', textDecoration: 'underline', scale: 1.04 }}
						transition={{ duration: 0.2 }}
					>
						{feature.title}
					</motion.h3>
					<p
						className="text-gray-700 text-lg md:text-xl font-['Playfair_Display'] text-center"
						style={{ fontSize: 18 }}
					>
						{feature.description}
					</p>
				</motion.div>
			))}
		</div>
	</section>
);

export default AboutUsSection;
