import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { ClipboardList, PackageCheck, ShieldCheck, RefreshCw } from "lucide-react";

const bulletCards = [
	{
		icon: (
			<ClipboardList className="w-12 h-12 text-beacon-green-600 mb-3 animate-bounce-once" />
		), // End-to-end project management
		text: "End-to-end project management",
	},
	{
		icon: (
			<PackageCheck className="w-12 h-12 text-beacon-gold-600 mb-3 animate-bounce-once" />
		), // Collaboration with packaging suppliers
		text: "Collaboration with packaging suppliers",
	},
	{
		icon: (
			<ShieldCheck className="w-12 h-12 text-beacon-green-600 mb-3 animate-bounce-once" />
		), // Regulatory and nutritional compliance
		text: "Regulatory and nutritional compliance",
	},
	{
		icon: (
			<RefreshCw className="w-12 h-12 text-beacon-gold-600 mb-3 animate-bounce-once" />
		), // Iterative prototyping and feedback loops
		text: "Iterative prototyping and feedback loops",
	},
];

const ServiceProductDev = () => {
	useScrollAnimation();
	React.useEffect(() => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	}, []);
	return (
		<>
			<Header />
			<main className="min-h-screen bg-white pt-24 pb-16 font-['Playfair_Display'] flex flex-col">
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
									className="bg-white rounded-xl shadow-lg p-6 flex flex-col items-center text-center animate-on-scroll hover:scale-105 transition-transform duration-300"
								>
									{card.icon}
									<div className="text-base md:text-lg font-semibold text-beacon-green-700 animate-on-scroll">
										{card.text}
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
