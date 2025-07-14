import React from "react";
import Header from "@/components/Header";
import Footer from "../../components/Footer";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { ClipboardList, PackageCheck, ShieldCheck, RefreshCw, BookCheck, Lightbulb, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import 'aos/dist/aos.css';
import AOS from 'aos';

const bulletCards = [
	{
		icon: (
			<ClipboardList className="w-12 h-12 text-[#FFA500] mb-3 animate-bounce-once" />
		),
		text: "End-to-end project management",
		info: "We manage your product development from concept to launch, ensuring every step is seamless and efficient.",
	},
	{
		icon: (
			<PackageCheck className="w-12 h-12 text-beacon-gold-600 mb-3 animate-bounce-once" />
		),
		text: "Collaboration with packaging suppliers",
		info: "We work closely with trusted packaging suppliers to deliver innovative and compliant packaging solutions.",
	},
	{
		icon: (
			<ShieldCheck className="w-12 h-12 text-[#FFA500] mb-3 animate-bounce-once" />
		),
		text: "Regulatory and nutritional compliance",
		info: "Our team ensures your products meet all regulatory and nutritional standards for market readiness.",
	},
	{
		icon: (
			<RefreshCw className="w-12 h-12 text-beacon-gold-600 mb-3 animate-bounce-once" />
		),
		text: "Iterative prototyping and feedback loops",
		info: "We use iterative prototyping and feedback to refine your product for optimal quality and performance.",
	},
	
];

const aboutCards = [
	{
		key: 'mission',
		icon: <Lightbulb className="w-12 h-12 text-[#FFA500] mb-3" />,
		title: 'Our Mission',
		text: 'To empower innovation and quality in product development, delivering exceptional value and satisfaction.',
		aos: 'fade-up',
	},
	{
		key: 'vision',
		icon: <BookCheck className="w-12 h-12 text-beacon-gold-600 mb-3" />,
		title: 'Our Vision',
		text: 'To be a global leader in product development and packaging solutions, renowned for our expertise and customer-centric approach.',
		aos: 'fade-up',
	},
	{
		key: 'purpose',
		icon: <CheckCircle className="w-12 h-12 text-[#FFA500] mb-3" />,
		title: 'Our Purpose',
		text: 'To transform ideas into successful products through innovative development, strategic guidance, and comprehensive support.',
		aos: 'fade-up',
	},
];

const ServiceProductDev = () => {
	useScrollAnimation();
	React.useEffect(() => {
		window.scrollTo({ top: 0, behavior: "smooth" });
		AOS.init({ duration: 600, once: true });
	}, []);
	const [activeCard, setActiveCard] = React.useState<number|null>(null);
	return (
		<>
			<motion.header
				initial={{ opacity: 0, y: -40 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ duration: 0.7, ease: "easeOut" }}
			>
				<Header />
			</motion.header>
			<main className="min-h-screen bg-white pt-24 pb-16 font-['Playfair_Display'] flex flex-col" style={{ background: 'linear-gradient(135deg, #FFA500 0%, #001f3f 100%)' }}>
				<div className="flex flex-col md:flex-row w-full max-w-7xl mx-auto rounded-3xl shadow-2xl overflow-hidden animate-fade-in-up">
					{/* Left visuals */}
					<div className="md:w-1/2 w-full flex flex-col items-center justify-center p-0 bg-[#FFD966] min-h-[400px] relative">
						<div className="absolute inset-0 w-full h-full">
							<img
								src="/lovable-uploads/product 2.webp"
								alt="Product Packaging Visuals"
								className="w-full h-full object-cover rounded-2xl shadow-xl"
								style={{ minHeight: 0, minWidth: 0 }}
							/>
						</div>
					</div>
					{/* Right content */}
					<div className="md:w-1/2 w-full flex flex-col justify-center p-10 bg-white">
						<h1 className="text-4xl md:text-5xl font-extrabold text-beacon-green-700 mb-6 leading-tight animate-fade-in-up">
							Product Development
							<br className="hidden md:block" />
							and Packaging
						</h1>
						<p className="text-lg md:text-xl text-gray-700 mb-8 animate-fade-in-up">
							Our team specializes in new product development, reformulation, and
							packaging, ensuring quality and market readiness. We guide you from
							concept to shelf, focusing on innovative, quality, and
							cost-effectiveness.
						</p>
						<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
							{bulletCards.map((card, idx) => (
								<div
									key={idx}
									className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center animate-on-scroll hover:scale-105 transition-transform duration-300 relative cursor-pointer"
									data-aos={idx % 2 === 0 ? "fade-up" : "zoom-in"}
									style={{ position: 'relative' }}
									onMouseEnter={() => setActiveCard(idx)}
									onMouseLeave={() => setActiveCard(null)}
								>
									{card.icon}
									<div className="text-base md:text-lg font-semibold text-[#001f3f] animate-on-scroll">{card.text}</div>
									<div
										className={`absolute left-0 bottom-0 w-full bg-white border border-[#FFA500] rounded-xl shadow-2xl p-4 z-10 transition-all duration-300 ease-in-out ${activeCard === idx ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8 pointer-events-none'}`}
										style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.18)', minHeight: '60px' }}
									>
										<div className="text-sm text-gray-700 font-medium">{card.info}</div>
									</div>
								</div>
							))}
						</div>
					</div>
				</div>
				
				
			</main>
			<Footer />
		</>
	);
};

export default ServiceProductDev;
