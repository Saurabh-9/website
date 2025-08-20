import React, { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import ScrollFadeIn from "./ScrollFadeIn";

const industries = [
	{
		name: "Bakery",
		desc: "Fresh bread, pastries, cakes, and innovative baked goods.",
		image: "  /lovable-uploads/bakery.webp",
	},
	{
		name: "Beverage",
		desc: "Juices, soft drinks, teas, coffee, and functional beverages.",
		image: "/lovable-uploads/bevrages'.jpg",
	},
	{
		name: "Confectionery",
		desc: "Chocolates, candies, gums, and sweet treats.",
		image: "/lovable-uploads/Confectionery.webp",
	},
	{
		name: "Spices and Condiments",
		desc: "Blends, seasonings, sauces, and culinary enhancers.",
		image: "/lovable-uploads/Spices.jpg",
	},
	{
		name: "Vegan / Plant-Based",
		desc: "Meat alternatives, dairy-free, and plant-powered foods.",
		image: "/lovable-uploads/Vegan.jpg",
	},
	{
		name: "Nutraceuticals",
		desc: "Supplements, vitamins, and functional nutrition products.",
		image: "/lovable-uploads/Nutraceuticals.jpeg",
	},
	{
		name: "Functional and Novel Foods",
		desc: "Foods with added health benefits and innovative ingredients.",
		image: "/lovable-uploads/Functional.jpg",
	},
	{
		name: "INFANT-NUTRITION",
		desc: "Infant formula, baby cereals, and toddler nutrition.",
		image: "/lovable-uploads/INFANT-NUTRITION.jpg",
	},
	{
		name: "Pet Foods",
		desc: "Nutritious and safe foods for pets and companion animals.",
		image: "/lovable-uploads/PetFoods.jpg",
	},
	{
		name: "Frozen / RTC / RTE",
		desc: "Frozen foods, ready-to-cook, and ready-to-eat meals.",
		image: "/lovable-uploads/Frozen.webp",
	},
	{
		name: "Dairy",
		desc: "Milk, cheese, yogurt, and dairy-based innovations.",
		image: "/lovable-uploads/Dairy.jpg",
	},
	{
		name: "Savoury",
		desc: "Snacks, extruded products, and savory treats.",
		image: "/lovable-uploads/Savoury.jpg",
	},
	{
		name: "Dry Blends and Premixes",
		desc: "Bakery, beverage, and culinary premixes and blends.",
		image: "/lovable-uploads/DryBlendsandPremixes.avif",
	},
	{
		name: "Health Foods/ Supplements",
		desc: "Nutritional bars, powders, and dietary supplements.",
		image: "lovable-uploads/HealthFoods:Supplements.webp",
	},
	{
		name: "Organic Foods",
		desc: "Certified organic products across all food categories.",
		image: "/lovable-uploads/OrganicFoods.jpg",
	},
	{
		name: "Traditional Foods",
		desc: "Ethnic, regional, and heritage food specialties.",
		image: "/lovable-uploads/TraditionalFoods.jpg",
	},
];

const navy = "#070432";
const amber = "#FFA500";

const Industries: React.FC = () => {
	const sectionRef = useRef<HTMLDivElement>(null);

	// Scroll-based background transition
	useEffect(() => {
		const section = sectionRef.current;
		if (!section) return;
		const onScroll = () => {
			const rect = section.getBoundingClientRect();
			const windowHeight = window.innerHeight;
			const start = windowHeight * 0.7;
			const end = windowHeight * 0.2;
			let progress = 0;
			if (rect.top < start && rect.bottom > end) {
				progress = Math.min(1, Math.max(0, (start - rect.top) / (start - end)));
			}
			section.style.background = `linear-gradient(180deg, #f8f9fa ${100 - progress * 100}%, #fff ${progress * 100}%)`;
		};
		window.addEventListener("scroll", onScroll);
		onScroll();
		return () => window.removeEventListener("scroll", onScroll);
	}, []);

	// Show all 16 cards, 4 per row, 4 rows
	const displayedIndustries = industries.slice(0, 16);
	return (
		<section
			id="industries"
			ref={sectionRef}
			className="py-16 transition-colors duration-700"
			data-aos="fade-up"
			data-aos-delay="100"
			data-aos-duration="900"
			data-aos-easing="ease-in-out"
		>
			<div className="container-custom">
				<ScrollFadeIn y={40} duration={0.7}>
					<div className="text-center mb-16">
						<h2
							className="text-4xl md:text-5xl font-bold mb-6"
							style={{ color: navy }}
							data-aos="fade-up"
							data-aos-delay="120"
							data-aos-duration="900"
							data-aos-easing="ease-in-out"
						>
							Diverse Industry Expertise
						</h2>
						<p
							className="text-lg max-w-3xl mx-auto mb-12"
							style={{ color: amber }}
							data-aos="fade-up"
							data-aos-delay="180"
							data-aos-duration="900"
							data-aos-easing="ease-in-out"
						>
							Diverse Industry Expertise
						</p>
					</div>
				</ScrollFadeIn>
				{/* 4 cards per row, 4 rows, with animation */}
				<div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 items-stretch">
					{displayedIndustries.map((item, idx) => (
						<motion.div
							key={item.name}
							className="flex flex-col items-center justify-between cursor-pointer group h-full"
							initial={{ opacity: 0, y: 40 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: false, amount: 0.3 }}
							transition={{ duration: 0.5, delay: (idx % 4) * 0.08 + Math.floor(idx / 4) * 0.15, ease: 'easeInOut' }}
							data-aos="zoom-in-up"
							data-aos-delay={120 + idx * 60}
							data-aos-duration="700"
							data-aos-easing="ease-in-out"
						>
							<motion.div
							className="w-full h-28 sm:h-36 md:h-48 lg:h-60 overflow-hidden rounded-xl shadow-lg bg-white group-hover:shadow-2xl group-hover:scale-[1.06] group-hover:ring-2 group-hover:ring-[#FFA500] transition-all duration-200 flex"
								whileHover={{ scale: 1.06, boxShadow: "0 8px 32px 0 #FFA50055, 0 2px 16px 0 #07043233" }}
								transition={{ type: "spring", stiffness: 300, damping: 18 }}
							>
								<motion.img
									src={item.image}
									alt={item.name}
									className="object-cover w-full h-full transition-transform duration-200 group-hover:scale-110"
									whileHover={{ scale: 1.10 }}
									whileInView={{ scale: 1 }}
									loading="lazy"
								/>
							</motion.div>
							<motion.div
							className="font-semibold text-sm sm:text-base text-gray-900 text-center mt-2"
								initial={{ opacity: 0, y: 30 }}
								whileInView={{ opacity: 1, y: 0 }}
								viewport={{ once: false, amount: 0.3 }}
								transition={{ duration: 0.5, delay: 0.1 + (idx % 4) * 0.08 + Math.floor(idx / 4) * 0.15, ease: 'easeInOut' }}
								data-aos="fade-up"
								data-aos-delay={180 + idx * 60}
								data-aos-duration="700"
								data-aos-easing="ease-in-out"
							>
								{item.name}
							</motion.div>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
};

export default Industries;
