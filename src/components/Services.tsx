import React, { useState } from 'react';
import { Truck, Shield, Globe, Zap, Users, Settings, ArrowRight, CheckCircle, Wheat, Cog, Package as LucidePackage } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';

// New Service Data (reference image)
const serviceCards = [
	{
		title: 'IDEATION',
		image: 'src/components/ideation.png', // brainstorming
		description:
			'From understanding consumer demand to competitive landscape analysis, we help you conceptualize and innovate.',
		link: '#', // Update link as needed
	},
	{
		title: 'PRODUCT DEVELOPMENT AND PACKAGING',
		image: 'public/lovable-uploads/Pachaging.png', // pasta/product
		description:
			'Our team specializes in new product development, reformulation, and packaging, ensuring quality and market readiness.',
		link: '#',
	},
	{
		title: 'PLANT SETUP AND FULL-SCALE COMMERCIALIZATION',
		image: 'public/lovable-uploads/Plant Setuo.png', // factory/facility
		description:
			'Whether it\'s copacker selection or plant design, we provide end-to-end support for your manufacturing needs.',
		link: '#',
	},
	{
		title: 'FOOD SAFETY, QUALITY AND REGULATIONS',
		image: 'public/lovable-uploads/Quality.png', // food scientist
		description:
			'Assuring compliance with the highest standards and regulations for safe, quality food production.',
		link: '#',
	},
	{
		title: 'LABELLING, LICENSING AND CERTIFICATION',
		image: 'public/lovable-uploads/Labelling.png', // nutrition label
		description:
			'Expertise in product labelling, licensing, and regulatory certification to launch and scale with confidence.',
		link: '#',
	},
];

const Services = () => {
	const [openModal, setOpenModal] = useState<null | number>(null);
	return (
		<section id="services" className="section-padding">
			<div className="container-custom">
				{/* Header */}
				<div className="text-center mb-16 animate-on-scroll">
					<span className="text-beacon-green-600 font-semibold text-sm uppercase tracking-wide">
						Our Services
					</span>
					<h2 className="text-4xl md:text-5xl font-bold mt-2 mb-6">
						Comprehensive Food
						<span className="gradient-text"> Distribution Solutions</span>
					</h2>
					<p className="text-gray-600 text-lg max-w-3xl mx-auto">
						From ideation to full-scale commercialization, our expert team delivers
						tailored solutions for every stage of your food business journey.
					</p>
				</div>
				{/* New Services Row - Horizontal Scroll */}
				<div className="flex flex-row gap-8 mb-20 overflow-x-auto pb-2 hide-scrollbar">
					{serviceCards.map((service, idx) => (
						<div
							key={service.title}
							className="flex flex-col bg-white rounded-2xl shadow-xl overflow-hidden animate-fade-in-up min-w-[220px] max-w-[240px] w-full"
							style={{
								animationDelay: `${idx * 0.15}s`,
								animationDuration: '0.8s',
								animationFillMode: 'both',
							}}
						>
							<div className="w-full h-32 bg-gray-100 overflow-hidden">
								<img
									src={service.image}
									alt={service.title}
									className="w-full h-full object-cover scale-100 hover:scale-105 transition-transform duration-500"
									loading="lazy"
								/>
							</div>
							<div className="flex flex-col flex-1 px-4 py-4 items-center text-center">
								<h3 className="font-black text-base md:text-lg uppercase mb-2 text-gray-900 tracking-tight">
									{service.title}
								</h3>
								<p className="text-gray-700 mb-4 text-xs md:text-sm">
									{service.description}
								</p>
								<button
									onClick={() => setOpenModal(idx)}
									className="mt-auto text-beacon-gold-600 font-semibold flex items-center gap-1 hover:underline hover:text-beacon-gold-800 transition-colors group focus:outline-none"
									tabIndex={0}
								>
									<span className="inline-block group-hover:translate-x-1 transition-transform">
										&rarr;
									</span>
									<span>Learn More</span>
								</button>
							</div>
						</div>
					))}
				</div>
				{/* Modal for Ideation card (idx === 0) */}
				<Dialog open={openModal === 0} onOpenChange={() => setOpenModal(null)}>
					{openModal === 0 && (
						<div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40">
							<div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8 relative">
								<button
									className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-2xl font-bold"
									onClick={() => setOpenModal(null)}
								>
									&times;
								</button>
								<img
									src="public/lovable-uploads/ideation 2.jpeg"
									alt="Ideation"
									className="w-full h-48 object-cover rounded-xl mb-6"
								/>
								<h3 className="text-2xl font-bold mb-4 text-beacon-green-700">
									IDEATION
								</h3>
								<p className="mb-4 text-gray-700">
									From understanding consumer demand to competitive landscape
									analysis, we help you conceptualize and innovate.
								</p>
								<ul className="list-disc pl-6 text-gray-700 space-y-1">
									<li>Market research & Consumer Insight</li>
									<li>Understanding Consumer Demand</li>
									<li>Trend Analysis</li>
									<li>Competitive Landscape</li>
									<li>Ingredients Insight</li>
								</ul>
							</div>
						</div>
					)}
				</Dialog>
				{/* Modal for Product Development and Packaging card (idx === 1) */}
				<Dialog open={openModal === 1} onOpenChange={() => setOpenModal(null)}>
					{openModal === 1 && (
						<div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40">
							<div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8 relative">
								<button
									className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-2xl font-bold"
									onClick={() => setOpenModal(null)}
								>
									&times;
								</button>
								<img
									src="public/lovable-uploads/product 2.webp"
									alt="Product Development and Packaging"
									className="w-full h-48 object-cover rounded-xl mb-6"
								/>
								<h3 className="text-2xl font-bold mb-4 text-beacon-green-700">
									PRODUCT DEVELOPMENT AND PACKAGING
								</h3>
								<p className="mb-4 text-gray-700">
									Our team specializes in new product development, reformulation, and packaging, ensuring quality and market readiness.
								</p>
								<ul className="list-disc pl-6 text-gray-700 space-y-1">
									<li>Product development (Formulation or Reformulation)</li>
									<li>Ingredient Selection</li>
									<li>Prototype generation</li>
									<li>Product cost optimization</li>
									<li>Process optimization</li>
									<li>Overall Lab Sample Closure</li>
									<li>Packaging selection</li>
									<li>Shelf Life study & Enhancement</li>
								</ul>
							</div>
						</div>
					)}
				</Dialog>
				{/* Modal for Plant Setup and Full-Scale Commercialization card (idx === 2) */}
				<Dialog open={openModal === 2} onOpenChange={() => setOpenModal(null)}>
					{openModal === 2 && (
						<div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40">
							<div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8 relative">
								<button
									className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-2xl font-bold"
									onClick={() => setOpenModal(null)}
								>
									&times;
								</button>
								<img
									src="public/lovable-uploads/fulls scale2.jpg"
									alt="Plant Setup and Full-Scale Commercialization"
									className="w-full h-48 object-cover rounded-xl mb-6"
								/>
								<h3 className="text-2xl font-bold mb-4 text-beacon-green-700">
									PLANT SETUP AND FULL-SCALE COMMERCIALIZATION
								</h3>
								<p className="mb-4 text-gray-700">
									Whether it's copacker selection or plant design, we provide end-to-end support for your manufacturing needs.
								</p>
								<ul className="list-disc pl-6 text-gray-700 space-y-1">
									<li>Plant design layout</li>
									<li>Machinery Selection</li>
									<li>Turnkey Projects</li>
									<li>Green and brown field Projects</li>
									<li>Pilot Plant / Commercialization</li>
									<li>Copacker Selection</li>
								</ul>
							</div>
						</div>
					)}
				</Dialog>
				{/* Modal for Food Safety, Quality and Regulations card (idx === 3) */}
				<Dialog open={openModal === 3} onOpenChange={() => setOpenModal(null)}>
					{openModal === 3 && (
						<div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40">
							<div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8 relative">
								<button
									className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-2xl font-bold"
									onClick={() => setOpenModal(null)}
								>
									&times;
								</button>
								<img
									src="public/lovable-uploads/food 2.jpg"
									alt="Food Safety, Quality and Regulations"
									className="w-full h-48 object-cover rounded-xl mb-6"
								/>
								<h3 className="text-2xl font-bold mb-4 text-beacon-green-700">
									FOOD SAFETY, QUALITY AND REGULATIONS
								</h3>
								<p className="mb-4 text-gray-700">
									From training to documentation, we ensure compliance with food safety standards and regulations.
								</p>
								<ul className="list-disc pl-6 text-gray-700 space-y-1">
									<li>Incoming raw material checks</li>
									<li>Finished goods / Final product release parameters</li>
									<li>Regulatory compliance of food ingredient</li>
									<li>Setting up analytical / chemical testing</li>
									<li>FoSTaC & food safety related training</li>
								</ul>
							</div>
						</div>
					)}
				</Dialog>
				{/* Modal for Labelling, Licensing and Certification card (idx === 4) */}
				<Dialog open={openModal === 4} onOpenChange={() => setOpenModal(null)}>
					{openModal === 4 && (
						<div className="fixed inset-0 flex items-center justify-center z-50 bg-black/40">
							<div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8 relative">
								<button
									className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-2xl font-bold"
									onClick={() => setOpenModal(null)}
								>
									&times;
								</button>
								<img
									src="public/lovable-uploads/lebelling 2.avif"
									alt="Labelling, Licensing and Certification"
									className="w-full h-48 object-cover rounded-xl mb-6"
								/>
								<h3 className="text-2xl font-bold mb-4 text-beacon-green-700">
									LABELLING, LICENSING AND CERTIFICATION
								</h3>
								<p className="mb-4 text-gray-700">
									Let us assist you in obtaining necessary certifications and ensuring compliance with labeling and licensing requirements.
								</p>
								<ul className="list-disc pl-6 text-gray-700 space-y-1">
									<li>Product labelling</li>
									<li>Nutritional Labelling</li>
									<li>Claim substantiation</li>
									<li>FSSAI, ISO, FDA, Halal, Kosher etc</li>
								</ul>
							</div>
						</div>
					)}
				</Dialog>
			</div>
		</section>
	);
};

export default Services;

/* Add this to your global CSS (e.g., index.css or App.css):
.animate-fade-in-up {
  opacity: 0;
  transform: translateY(40px);
  animation-name: fadeInUp;
}
@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: none;
  }
}
*/
