import React, { useEffect, useState } from 'react';

const heroImages = [
	{
		src: '/lovable-uploads/ss.webp',

		heading: 'Reimagining the Food Business with Science & Strategy',
		subtext:
			'Beacon Global Food is India’s first CFTRI-alumni-led food & beverage consultancy, helping brands move from idea to market with confidence, compliance, and speed.',

	},
	{
		src: '/lovable-uploads/cdc-wCo9UwZEa18-unsplash.jpg',
	
		heading: 'We are consultants, not manufacturers.',
		subtext:
			'Our role is to guide, strategize, and execute across product development, compliance, and factory scale-up—ensuring your food idea is safe, market-ready, and future-proof.',

	},
	{
	src: '/lovable-uploads/eiliv-aceron-ErG9KJUoSME-unsplash.jpg',
	
	heading: 'Transforming Ideas into Market-Ready Food Brands',
	subtext:
		'From your kitchen concept to supermarket shelves, Beacon Global Food is your partner in turning bold food ideas into scalable, compliant, and profitable businesses.',
	services: [
		'Product Development & R&D → Beverages, bakery, sauces, plant-based, nutraceuticals',
		'Factory Setup & Scale-Up → Turnkey projects, vendor mapping, QA systems',
		'Food Safety & Compliance → FSSAI, FDA, labeling, claims, certification',
		'Growth Strategy → Positioning, clean-label/alt-protein roadmaps, market entry',
	],
}

];

const Hero = () => {
	const [currentImage, setCurrentImage] = useState(0);

	useEffect(() => {
		const timer = setInterval(() => {
			setCurrentImage((prev) => (prev + 1) % heroImages.length);
		}, 5000); // Change image every 5 seconds
		return () => clearInterval(timer);
	}, []);

	return (
		<section
			id="home"
			className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-gradient-to-br from-[#001f3f] via-[#FFA500]/10 to-[#FFD966]/30"
			aria-label="Navigating the Future of Food Hero Section"
		>
			{/* Animated Image Slideshow as Full Background */}
			<div className="absolute inset-0 w-full h-full z-0">
				{heroImages.map((img, idx) => (
					<img
						key={img.src}
						src={img.src}
						
						className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
							currentImage === idx ? 'opacity-100' : 'opacity-0'
						}`}
						loading={idx === 0 ? 'eager' : 'lazy'}
						style={{ zIndex: currentImage === idx ? 2 : 1 }}
					/>
				))}
				<div className="absolute inset-0 bg-black/40" />
			</div>
			{/* Hero Content with dark gradient overlay for readability */}
			<div
				className="absolute left-0 bottom-0 w-full px-8 pb-16 z-10 flex flex-col items-start justify-end"
				style={{ pointerEvents: 'none' }}
				aria-label="Beacon Global Food Consultancy Hero Content"
			>
				{/* Full-height dark gradient overlay for maximum text readability */}
				<div className="pointer-events-none absolute left-0 bottom-0 w-full h-full bg-gradient-to-t from-black/80 via-black/60 to-transparent z-0" />
				<div className="relative w-full max-w-7xl">
					{/* Black gradient background behind text */}
					<div className="absolute -inset-x-4 -inset-y-4 bg-gradient-to-t from-black/90 via-black/70 to-black/40 rounded-2xl z-0" />
					<div className="relative z-10 p-4">
						<h1 className="text-2xl md:text-3xl lg:text-6xl font-extrabold mb-6 text-white drop-shadow-lg text-left leading-relaxed tracking-tight">
							{heroImages[currentImage].heading}
						</h1>
						<p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed text-left max-w-4xl lg:max-w-6xl xl:max-w-7xl">
							{heroImages[currentImage].subtext}
						</p>
					</div>
				</div>
			</div>
			{/* SEO Meta */}
			<meta
				name="description"
				content="Beacon Global is a leading food consultancy, providing strategic guidance and innovative solutions to businesses across the food industry. We help our clients thrive in a dynamic market by leveraging deep industry expertise and a passion for culinary excellence."
			/>
		</section>
	);
};

export default Hero;
