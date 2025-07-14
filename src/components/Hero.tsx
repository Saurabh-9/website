import React, { useEffect, useState } from 'react';
import WhyChooseUs from './WhyChooseUs';

const heroImages = [
	{
		src: '/lovable-uploads/jayed-jadu-K0nCJ6jsnRI-unsplash.jpg',
		alt: 'Floating gourmet burger on dark background',
		heading: 'Beacon Global: Food Innovation for Tomorrow',
		subtext:
			'Beacon Global Food Consultancy pioneers science-led product development, helping brands launch market-ready foods with speed, safety, and creativity. Our team of experts delivers breakthrough solutions for every stage of the food journey.',
	},
	{
		src: '/lovable-uploads/ella-olsson-C1Q3qOTlegg-unsplash.jpg',
		alt: 'Fresh salad bowl',
		heading: 'Global Food Safety & Regulatory Leadership',
		subtext:
			'Our CFTRI-trained consultants ensure your products meet global safety and regulatory standards, protecting your brand and unlocking new markets worldwide.',
	},
	{
		src: '/lovable-uploads/cdc-wCo9UwZEa18-unsplash.jpg',
		alt: 'Indian sweets',
		heading: 'Celebrating Heritage, Delivering Excellence',
		subtext:
			'Beacon Global blends Indian food heritage with modern technology, offering multi-generational expertise and a proven track record in global food innovation.',
	},
	{
		src: '/lovable-uploads/r.png',
		alt: 'Confectionery treats',
		heading: 'Trusted by Leading Food Brands Worldwide',
		subtext:
			'Our alumni have led innovations at ITC, Britannia, Olam, Firmenich, and Doehler. Partner with Beacon Global for world-class food science and consultancy.',
	},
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
		<>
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
							alt={img.alt}
							className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${
								currentImage === idx ? 'opacity-100' : 'opacity-0'
							}`}
							loading={idx === 0 ? 'eager' : 'lazy'}
							style={{ zIndex: currentImage === idx ? 2 : 1 }}
						/>
					))}
					<div className="absolute inset-0 bg-black/40" />
				</div>
				{/* Hero Content */}
				<div
					className="absolute left-0 bottom-0 w-full max-w-7xl px-8 pb-16 z-10 flex flex-col items-start justify-end"
					style={{ pointerEvents: 'none' }}
					aria-label="Beacon Global Food Consultancy Hero Content"
				>
					<h1 className="text-2xl md:text-3xl lg:text-6xl font-extrabold mb-6 text-white drop-shadow-lg text-left leading-relaxed tracking-tight">
						{heroImages[currentImage].heading}
					</h1>
					<p className="text-lg md:text-xl text-white/90 mb-8 leading-relaxed text-left max-w-4xl lg:max-w-6xl xl:max-w-7xl">
						{heroImages[currentImage].subtext}
					</p>
				</div>
				{/* SEO Meta */}
				<meta
					name="description"
					content="Beacon Global is a leading food consultancy, providing strategic guidance and innovative solutions to businesses across the food industry. We help our clients thrive in a dynamic market by leveraging deep industry expertise and a passion for culinary excellence."
				/>
			</section>
			<WhyChooseUs />
		</>
	);
};

export default Hero;
