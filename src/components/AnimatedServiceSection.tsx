import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const services = [
	{
		title: "IDEATION",
		desc: "Expert-led food product development and innovation strategies for brands seeking market leadership. Unlock creative solutions and accelerate your go-to-market timeline.",
		img: "/lovable-uploads/f.webp",
		alt: "Food innovation and ideation session",
		bg: "rgba(0,0,0,0.35)",
	},
	{
		title: "PRODUCT DEVELOPMENT AND PACKAGING",
		desc: "Comprehensive food product development, packaging design, and prototyping for regulatory compliance and shelf impact. Ensure your products stand out and meet all standards.",
		img: "/lovable-uploads/development.jpg",
		alt: "Food packaging laboratory",
		bg: "rgba(0,0,0,0.35)",
	},
	{
		title: "PLANT SETUP AND FULL-SCALE COMMERCIALIZATION",
		desc: "Turnkey plant setup and full-scale commercialization for food brands. From facility planning to launch, we guide you through every step for operational excellence.",
		img: "/lovable-uploads/Commercialisation.jpg",
		alt: "Food manufacturing plant setup",
		bg: "rgba(0,0,0,0.35)",
	},
	{
		title: "FOOD SAFETY, QUALITY AND REGULATIONS",
		desc: "End-to-end food safety, quality assurance, and regulatory compliance. Protect your brand and ensure every product meets global standards and certifications.",
		img: "/lovable-uploads/gg.jpg",
		alt: "Food safety and quality control",
		bg: "rgba(0,0,0,0.35)",
	},
	{
		title: "LABELLING, LICENSING AND CERTIFICATION",
		desc: "Expert support for food labelling, licensing, and certification. Navigate regulatory requirements and launch with confidence in every market.",
		img: "/lovable-uploads/ff.png",
		alt: "Food certification and regulatory compliance",
		bg: "rgba(0,0,0,0.35)",
	},
];

const clamp = (num, min, max) => Math.max(min, Math.min(num, max));

const AnimatedServiceSection = () => {
	const containerRef = useRef(null);
	const [currentIndex, setCurrentIndex] = useState(0);

	useEffect(() => {
		const handleScroll = () => {
			if (!containerRef.current) return;
			const container = containerRef.current;
			const rect = container.getBoundingClientRect();
			const scrollY = window.scrollY || window.pageYOffset;
			const sectionTop = scrollY + rect.top;
			const sectionHeight = rect.height;
			const cardHeight = window.innerHeight;
			if (
				scrollY >= sectionTop &&
				scrollY < sectionTop + sectionHeight - cardHeight
			) {
				const progress =
					(scrollY - sectionTop) / (services.length * cardHeight);
				const idx = clamp(
					Math.floor(progress * services.length),
					0,
					services.length - 1
				);
				setCurrentIndex(idx);
			} else if (scrollY < sectionTop) {
				setCurrentIndex(0);
			} else {
				setCurrentIndex(services.length - 1);
			}
		};
		window.addEventListener("scroll", handleScroll);
		handleScroll();
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	return (
		<div
			ref={containerRef}
			className="relative w-full"
			style={{ height: `${services.length * 100}vh` }}
		>
			<section className="sticky top-0 h-screen w-full overflow-hidden">
				<AnimatePresence mode="wait">
					<motion.img
						key={services[currentIndex]?.img}
						src={services[currentIndex]?.img}
						alt={services[currentIndex]?.alt}
						className="absolute inset-0 m-auto object-contain z-0 rounded-2xl"
						style={{
							maxWidth: "640px",
							maxHeight: "70vh",
							width: "100%",
							height: "100%",
							left: "50%",
							top: "50%",
							transform: "translate(-50%, -50%)",
						}}
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						transition={{ duration: 0.7, ease: "easeInOut" }}
					/>
				</AnimatePresence>

				<div className="absolute inset-0 flex items-center justify-center z-10">
					<motion.section
						key={services[currentIndex]?.title}
						className="relative w-full h-full flex flex-col md:flex-row items-center justify-center text-left px-4 md:px-16"
						initial={{ opacity: 0, y: 40 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -40 }}
						transition={{ duration: 0.7, ease: "easeInOut" }}
					>
						{/* Large number left */}
						<div className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 text-[12rem] font-bold text-black/10 select-none leading-none z-0">
							{`0${currentIndex + 1}`}
						</div>

						{/* Content */}
						<div className="flex flex-col md:flex-row w-full items-center md:items-start justify-between relative z-10">
							<div className="flex flex-col items-center md:items-start md:justify-center md:w-1/4">
								<h2
									className="font-sans font-bold text-[#0b1a4a] text-3xl md:text-6xl tracking-tight mb-6 md:mb-0 whitespace-normal"
									style={{
										writingMode: "horizontal-tb",
										textOrientation: "mixed",
										whiteSpace: "normal",
										maxHeight: "80vh",
										overflow: "visible",
									}}
								>
									{services[currentIndex]?.title}
								</h2>
							</div>
							<div className="flex flex-col md:w-3/5 items-start md:items-end md:pl-16">
								<p className="text-black text-base md:text-lg font-medium mb-4 md:text-right">
									{services[currentIndex]?.desc}
								</p>
								<span className="text-black/60 text-xs md:text-sm font-mono md:text-right">
									Service {currentIndex + 1} of {services.length}
								</span>
							</div>
						</div>
					</motion.section>
				</div>
			</section>
		</div>
	);
};

export default AnimatedServiceSection;
