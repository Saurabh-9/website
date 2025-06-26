import React from "react";
import { motion } from "framer-motion";

const industries = [
	{
		name: "Bakery",
		desc: "Fresh bread, pastries, cakes, and innovative baked goods.",
		image: "public/lovable-uploads/bakery.webp",
	},
	{
		name: "Beverage",
		desc: "Juices, soft drinks, teas, coffee, and functional beverages.",
		image: "public/lovable-uploads/bevrages'.jpg",
	},
	{
		name: "Confectionery",
		desc: "Chocolates, candies, gums, and sweet treats.",
		image: "public/lovable-uploads/Confectionery.webp",
	},
	{
		name: "Spices and Condiments",
		desc: "Blends, seasonings, sauces, and culinary enhancers.",
		image: "public/lovable-uploads/Spices and Condiments .jpg",
	},
	{
		name: "Vegan / Plant-Based",
		desc: "Meat alternatives, dairy-free, and plant-powered foods.",
		image: "public/lovable-uploads/Vegan : Plant-Based.jpg",
	},
	{
		name: "Nutraceuticals",
		desc: "Supplements, vitamins, and functional nutrition products.",
		image: "public/lovable-uploads/Nutraceuticals.jpeg",
	},
	{
		name: "Functional and Novel Foods",
		desc: "Foods with added health benefits and innovative ingredients.",
		image: "public/lovable-uploads/Functional and Novel Foods.jpg",
	},
	{
		name: "INFANT-NUTRITION",
		desc: "Infant formula, baby cereals, and toddler nutrition.",
		image: "public/lovable-uploads/INFANT-NUTRITION.jpg",
	},
	{
		name: "Pet Foods",
		desc: "Nutritious and safe foods for pets and companion animals.",
		image: "public/lovable-uploads/Pet Foods.jpg",
	},
	{
		name: "Frozen / RTC / RTE",
		desc: "Frozen foods, ready-to-cook, and ready-to-eat meals.",
		image: "public/lovable-uploads/Frozen : RTC : RTE.webp",
	},
	{
		name: "Dairy",
		desc: "Milk, cheese, yogurt, and dairy-based innovations.",
		image: "public/lovable-uploads/Dairy.jpg",
	},
	{
		name: "Savoury",
		desc: "Snacks, extruded products, and savory treats.",
		image: "public/lovable-uploads/Savoury.jpg",
	},
	{
		name: "Dry Blends and Premixes",
		desc: "Bakery, beverage, and culinary premixes and blends.",
		image: "public/lovable-uploads/Dry Blends and Premixes.avif",
	},
	{
		name: "Health Foods/ Supplements",
		desc: "Nutritional bars, powders, and dietary supplements.",
		image: "public/lovable-uploads/Health Foods: Supplements.webp",
	},
	{
		name: "Organic Foods",
		desc: "Certified organic products across all food categories.",
		image: "public/lovable-uploads/Organic Foods.jpg",
	},
	{
		name: "Traditional Foods",
		desc: "Ethnic, regional, and heritage food specialties.",
		image: "public/lovable-uploads/Traditional Foods.jpg",
	},
];

const DURATION = 24; // seconds for one full loop (slower for more cards)

function MarqueeAllIndustries() {
	const CARD_WIDTH = 220; // px
	const GAP = 24; // px
	const marqueeItems = [...industries, ...industries]; // duplicate for seamless loop
	const totalWidth = (CARD_WIDTH + GAP) * marqueeItems.length;
	const halfWidth = totalWidth / 2;
	return (
		<div className="relative w-full h-[270px] overflow-x-hidden">
			<motion.div
				className="absolute top-0 left-0 flex gap-6"
				style={{ width: totalWidth + "px" }}
				animate={{
					x: [-halfWidth, 0], // left to right
				}}
				transition={{
					repeat: Infinity,
					repeatType: "loop",
					duration: 24,
					ease: "linear",
				}}
				initial={{ x: -halfWidth }}
			>
				{marqueeItems.map((item, i) => (
					<div
						key={item.name + i}
						className="bg-white rounded-2xl shadow-xl flex flex-col items-center p-4 text-center hover:scale-105 transition-transform duration-300 group cursor-pointer min-w-[220px] max-w-[220px]"
						style={{ width: 220 }}
					>
						<img
							src={item.image}
							alt={item.name}
							className="h-32 w-32 object-contain mb-2 drop-shadow-md"
							loading="lazy"
						/>
						<div className="font-bold text-base mb-1 text-gray-900 group-hover:text-beacon-gold-700 transition-colors">
							{item.name}
						</div>
						<div className="text-gray-500 text-sm leading-tight">
							{item.desc}
						</div>
					</div>
				))}
			</motion.div>
		</div>
	);
}

const Industries: React.FC = () => {
	return (
		<section
			id="industries"
			className="py-16 bg-gradient-to-br from-beacon-green-50 to-white"
		>
			<div className="container-custom">
				<div className="text-center mb-12 animate-on-scroll">
					<span className="text-beacon-green-600 font-semibold text-sm uppercase tracking-wide">
						<motion.span
							initial={{ x: -200 }}
							animate={{ x: [ -200, 200, 0 ] }}
							transition={{ duration: 2, ease: 'easeInOut' }}
							style={{ display: 'inline-block' }}
						>
							Diverse Industry Expertise
						</motion.span>
					</span>
					<h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
						Diverse Industry{" "}
						<span className="gradient-text">Expertise</span>
					</h2>
					<p className="text-gray-600 text-lg max-w-2xl mx-auto">
						We serve every major food sector with deep technical and market
						knowledge.
					</p>
				</div>
				{/* Single animated row with all cards */}
				<MarqueeAllIndustries />
			</div>
		</section>
	);
};

export default Industries;
