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
		img: "/lovable-uploads/label.jpg",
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
		   style={{ height: `${services.length * 90}vh` }}
	   >
		   <section className="sticky top-0 h-[90vh] w-full overflow-y-auto">
				<AnimatePresence mode="wait">
				   <motion.img
					   key={services[currentIndex]?.img}
					   src={services[currentIndex]?.img}
					   alt={services[currentIndex]?.alt}
					   className="absolute inset-0 m-auto object-contain z-0 rounded-2xl pt-10 md:pt-16"
					   style={{
						   maxWidth: "640px",
						   maxHeight: "50vh",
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
					   className="relative w-full h-full grid grid-cols-1 md:grid-cols-2 grid-rows-2 md:grid-rows-1 gap-0 px-4 md:px-16"
					   initial={{ opacity: 0, y: 40 }}
					   animate={{ opacity: 1, y: 0 }}
					   exit={{ opacity: 0, y: -40 }}
					   transition={{ duration: 0.7, ease: "easeInOut" }}
				   >
					   {/* Large number left */}
					   <div className="hidden md:block absolute left-0 top-1/2 -translate-y-1/2 text-[12rem] font-bold text-black/10 select-none leading-none z-0 pointer-events-none">
						   {`0${currentIndex + 1}`}
					   </div>

					   {/* Heading top-left */}
					   <div className="flex flex-col items-start justify-start md:justify-start md:items-start md:col-start-1 md:row-start-1 md:row-end-2 md:col-end-2 z-10 pt-16 md:pt-24">
						   <motion.h2
							   className="font-sans font-bold text-[#0b1a4a] text-3xl md:text-6xl tracking-tight mb-4 md:mb-0 whitespace-normal bg-white/80 px-3 py-2 rounded-lg shadow-md"
							   initial={{ opacity: 0, x: -40 }}
							   animate={{ opacity: 1, x: 0 }}
							   transition={{ duration: 0.7, delay: 0.1, ease: "easeInOut" }}
						   >
							   {services[currentIndex]?.title}
						   </motion.h2>
					   </div>

					   {/* Description bottom-right */}
					   <div className="flex flex-col items-end justify-end md:col-start-2 md:row-start-1 md:row-end-2 md:col-end-3 z-10 h-full w-full px-2 md:px-0">
						   <motion.div
							   className="bg-white/80 rounded-lg shadow-md p-4 md:p-8 w-full max-w-[90vw] md:max-w-xl mb-2 md:mb-8 ml-0 md:ml-auto overflow-x-auto"
							   style={{ boxSizing: 'border-box' }}
							   initial={{ opacity: 0, y: 40 }}
							   animate={{ opacity: 1, y: 0 }}
							   transition={{ duration: 0.7, delay: 0.2, ease: "easeInOut" }}
							   whileHover={{ scale: 1.03, boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.15)" }}
						   >
							   <p className="text-black text-base md:text-lg font-medium mb-2 text-right break-words whitespace-pre-line">
								   {services[currentIndex]?.desc}
							   </p>
							   <span className="text-black/60 text-xs md:text-sm font-mono text-right block">
								   Service {currentIndex + 1} of {services.length}
							   </span>
						   </motion.div>
					   </div>
				   </motion.section>
			   </div>
			</section>
		</div>
	);
};

export default AnimatedServiceSection;
