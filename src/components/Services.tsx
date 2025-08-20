import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { Lightbulb, Package, Factory, ShieldCheck, BadgeCheck } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Dialog } from '@/components/ui/dialog';
import gsap from 'gsap';
import SplitType from 'split-type';
import AnimatedServiceSection from './AnimatedServiceSection';

const serviceIcons = [
  {
	label: 'Ideation',
	icon: Lightbulb,
	link: '/services/ideation',
	description: 'From understanding consumer demand to competitive landscape analysis, we help you conceptualize and innovate.',
  },
  {
	label: 'Product Development & Packaging',
	icon: Package,
	link: '/services/product-development-packaging',
	description: 'Our team specializes in new product development, reformulation, and packaging, ensuring quality and market readiness.',
  },
  {
	label: 'Plant Setup & Full-Scale',
	icon: Factory,
	link: '/services/plant-setup-full-scale',
	description: 'Whether it\'s copacker selection or plant design, we provide end-to-end support for your manufacturing needs.',
  },
  {
	label: 'Food Safety & Quality',
	icon: ShieldCheck,
	link: '/services/food-safety-quality',
	description: 'Assuring compliance with the highest standards and regulations for safe, quality food production.',
  },
  {
	label: 'Labelling & Certification',
	icon: BadgeCheck,
	link: '/services/labelling-licensing',
	description: 'Expertise in product labelling, licensing, and regulatory certification to launch and scale with confidence.',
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
		AOS.init({ duration: 800, once: true });
	}, []);

	return (
		<section id="services" className="section-padding mb-16" data-aos="fade-up" data-aos-delay="100" data-aos-duration="900" data-aos-easing="ease-in-out">
			<div className="container-custom">
				{/* Header */}
				<div className="text-center mb-16 animate-on-scroll">
					<span
						id="services-title"
						className="font-['Playfair_Display'] serif text-5xl sm:text-6xl font-bold tracking-wide split-reveal-heading text-[#001f3f]"
					>
						Our Services
					</span>

					
					<p className="text-gray-600 text-lg max-w-3xl mx-auto">
						From ideation to full-scale commercialization, our expert team delivers
						tailored solutions for every stage of your food business journey.
					</p>
				</div>
				{/* Circular Icon Service Section */}
				<div className="relative flex flex-row flex-nowrap justify-between gap-4 sm:gap-8 w-full max-w-5xl mx-auto overflow-x-auto py-8">
				  {/* Connecting line behind circles */}
				  <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-[#FFA500]/30 via-[#FFA500]/60 to-[#FFA500]/30 z-0" style={{transform: 'translateY(-50%)'}} />
				  {serviceIcons.map((service, idx) => {
					const Icon = service.icon;
					return (
					  <div key={service.label} className="relative group flex flex-col items-center justify-end min-w-[8rem] z-10">
						<Link
						  to={service.link}
						  className="flex flex-col items-center justify-center w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-[#FFA500] shadow-lg group-hover:-translate-y-3 hover:scale-105 hover:shadow-2xl transition-transform duration-300 group border-4 border-[#FFA500] hover:border-[#e69500] cursor-pointer"
						  style={{ minWidth: 100, minHeight: 100 }}
						  data-aos="zoom-in-up"
						>
						  <span className="inline-block">
							<Icon className="w-12 h-12 sm:w-14 sm:h-14 text-white mb-2 z-10 group-hover:animate-bounce" />
						  </span>
						  <span className="text-sm sm:text-base font-['Playfair_Display'] serif font-bold text-white text-center px-2 leading-tight z-10">
							{service.label}
						  </span>
						</Link>
						{/* Plain text info below the circle, no box */}
						<span className="block text-[#FFA500] text-xs sm:text-sm font-semibold text-center mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
						  {service.description}
						</span>
					  </div>
					);
				  })}
				</div>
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
