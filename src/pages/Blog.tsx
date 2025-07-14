import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Link } from 'react-router-dom';

const blogPosts = [
	{
		id: 'future-of-food',
		title: 'The Future of Food Innovation',
		image: '/lovable-uploads/foodtech.jpg',
		description:
			'Explore how science and technology are shaping the next generation of food products and consumer experiences.',
		},
	{
		id: 'sustainable-packaging',
		title: 'Sustainable Packaging Trends in 2025',
		image: '/lovable-uploads/Packaging.webp',
		description:
			'Discover the latest in eco-friendly packaging and how brands are reducing their environmental impact.',
		},
	{
		id: 'global-flavors',
		title: 'Global Flavors: Bringing the World to Your Table',
		image: '/lovable-uploads/Spices.jpg',
		description:
			'A look at how international cuisines and ingredients are influencing modern food innovation.',
		},
	
];

const cardVariants = {
	hidden: { opacity: 0, y: 40 },
	visible: { opacity: 1, y: 0 },
};

const Blog: React.FC = () => {
	useEffect(() => {
		// Always scroll to top on mount
		window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
	}, []);

	return (
		<>
			<Header />
			<main className="min-h-screen bg-gradient-to-br from-white to-[#F4F7FB] pt-24 pb-16">
				<div className="container-custom max-w-6xl mx-auto px-4">
					<motion.h1
						className="text-5xl md:text-6xl font-extrabold text-center mb-12 font-['Playfair_Display']"
						initial={{ opacity: 0, y: 40 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.7, ease: 'easeOut' }}
					>
						Blog & Insights
					</motion.h1>
					<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
						{blogPosts.map((post, i) => (
							<motion.div
								key={post.id}
								className="bg-white rounded-3xl shadow-2xl hover:shadow-[#3b4a8b]/30 transition-shadow duration-300 overflow-hidden flex flex-col group border border-gray-100 hover:-translate-y-2 transform"
								initial="hidden"
								whileInView="visible"
								viewport={{ once: false, amount: 0.3 }}
								variants={cardVariants}
								transition={{
									delay: 0.1 * i,
									type: 'spring',
									stiffness: 80,
									damping: 16,
								}}
							>
								<div className="h-56 w-full overflow-hidden">
									<img
										src={post.image}
										alt={post.title}
										className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
										loading="lazy"
									/>
								</div>
								<div className="flex-1 flex flex-col p-6">
									<h2 className="text-2xl font-bold mb-2 font-['Playfair_Display'] text-[#3b4a8b] group-hover:text-[#1a225a] transition-colors">
										{post.title}
									</h2>
									<p className="text-gray-600 mb-6 flex-1">
										{post.description}
									</p>
									<Button
										asChild
										className="mt-auto px-6 py-2 rounded-full bg-[#FFA500] text-[#070432] font-semibold shadow hover:bg-[#ffb733] transition-colors duration-200"
									>
										<Link to={`/blog/${post.id}`}>Read More</Link>
									</Button>
								</div>
							</motion.div>
						))}
					</div>
				</div>
			</main>
			<Footer />
		</>
	);
};

export { blogPosts };
export default Blog;
