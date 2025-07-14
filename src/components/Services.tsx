import React, { useState, useEffect } from 'react';
import { Truck, Shield, Globe, Zap, Users, Settings, ArrowRight, CheckCircle, Wheat, Cog, Package as LucidePackage } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import gsap from 'gsap';
import SplitType from 'split-type';
import AnimatedServiceSection from './AnimatedServiceSection';

// New Service Data (reference image)
const serviceCards = [
	{
		title: 'IDEATION',
		image: '/lovable-uploads/ideation.png', // brainstorming
		description:
			'From understanding consumer demand to competitive landscape analysis, we help you conceptualize and innovate.',
		link: '#', // Update link as needed
	},
	{
		title: 'PRODUCT DEVELOPMENT AND PACKAGING',
		image: '/lovable-uploads/Pachaging.png', // pasta/product
		description:
			'Our team specializes in new product development, reformulation, and packaging, ensuring quality and market readiness.',
		link: '#',
	},
	{
		title: 'PLANT SETUP AND FULL-SCALE COMMERCIALIZATION',
		image: '/lovable-uploads/PlantSetuo.png', // factory/facility
		description:
			'Whether it\'s copacker selection or plant design, we provide end-to-end support for your manufacturing needs.',
		link: '#',
	},
	{
		title: 'FOOD SAFETY, QUALITY AND REGULATIONS',
		image: '/lovable-uploads/Quality.png', // food scientist
		description:
			'Assuring compliance with the highest standards and regulations for safe, quality food production.',
		link: '#',
	},
	{
		title: 'LABELLING, LICENSING AND CERTIFICATION',
		image: '/lovable-uploads/Labelling.png', // nutrition label
		description:
			'Expertise in product labelling, licensing, and regulatory certification to launch and scale with confidence.',
		link: '#',
	},
];

const Services = () => {
	useEffect(() => {
		const splitTitle = new SplitType('#services-title', { types: 'words,chars' });
		const splitSubtitle = new SplitType('#services-subtitle', { types: 'words,chars' });
		const chars = document.querySelectorAll('#services-title .char, #services-subtitle .char');
		gsap.set(chars, { opacity: 0, y: 40, letterSpacing: '0.2em' });
		gsap.to(chars, {
			opacity: 1,
			y: 0,
			letterSpacing: '0.05em',
			stagger: 0.03,
			duration: 0.7,
			ease: 'power3.out',
			delay: 0.2,
		});
	}, []);

	return (
		<section id="services" className="section-padding" data-aos="fade-up" data-aos-delay="100" data-aos-duration="900" data-aos-easing="ease-in-out">
			<div className="container-custom">
				{/* Header */}
				<div className="text-center mb-16 animate-on-scroll">
					<span
						className="text-[#FFA500] font-semibold text-sm uppercase tracking-wide split-reveal-heading"
						id="services-title"
					>
						Our Services
					</span>
					<h2
						className="text-4xl md:text-5xl font-bold mt-2 mb-6 split-reveal-heading text-black"
						id="services-subtitle"
					>
						Comprehensive Food{' '}
						<span className="text-black">Distribution Solutions</span>
					</h2>
					<p className="text-gray-600 text-lg max-w-3xl mx-auto">
						From ideation to full-scale commercialization, our expert team delivers
						tailored solutions for every stage of your food business journey.
					</p>
				</div>
				{/* Immersive Scroll-Animated Service Section */}
				<AnimatedServiceSection />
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
