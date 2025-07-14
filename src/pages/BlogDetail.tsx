import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const blogContent = [
	{
		id: 'future-of-food',
		title: 'The Future of Food Innovation',
		image: '/lovable-uploads/foodtech.jpg',
		content: [
			'Why Food Innovation Matters Now More Than Ever',
			`The food industry is undergoing a technological transformation. From lab-grown meat to AI-enhanced nutrition planning, the next decade will redefine how we grow, process, and consume food. At Beacon Global Food Consultancy, we stay at the forefront of these innovations to help brands, startups, and manufacturers build future-ready food solutions.`,
			'1. Plant-Based & Alternative Proteins',
			`Plant-based foods are no longer niche—they're mainstream. The rise of vegan meats, dairy-free alternatives, and fermented proteins reflects a shift in consumer values toward health, sustainability, and ethics.`,
			'2. Precision Fermentation & AI in Food R&D',
			`With tools like AI-generated ingredient pairing and CRISPR editing, food innovation is becoming faster and smarter. Precision fermentation is being used to recreate dairy proteins and functional ingredients—without cows or additives.`,
			'3. Sustainability: From Buzzword to Backbone',
			`Today's consumers care about carbon footprints, clean labels, and zero-waste. Innovation is focused on upcycled ingredients, eco-packaging, and supply chain transparency.`,
			'4. Personalized Nutrition & Smart Kitchens',
			`Thanks to IoT devices, wearables, and food-tracking apps, consumers now expect personalized food plans. AI tools analyze genetic and health data to design optimized diets, while smart kitchen gadgets automate cooking.`,
			'5. Traceability, Transparency & Blockchain',
			`Blockchain-backed traceability is revolutionizing food safety and trust. Consumers want to know exactly where their food comes from, how it's processed, and whether it meets ethical standards.`,
			'6. Fast & Flexible Product Development',
			`Companies now demand rapid prototyping, agile development cycles, and market-ready validation. Whether it's launching a functional beverage or reformulating a clean-label snack, speed is key.`,
			'How Beacon Global Food Consultancy Can Help',
			`With a team of CFTRI alumni and veterans from ITC, Britannia, Olam, Synthite, and Firmenich, we provide:`,
			`- Concept-to-commercialization support\n- Ingredient sourcing & optimization\n- Regulatory consulting\n- Sensory evaluation & consumer testing\n- Product reformulation for clean-label and plant-based trends`,
			`Looking to launch your next breakthrough product? Contact us and let's shape the future of food together.`,
			'Final Thoughts',
			`The future of food is smart, sustainable, and personalized. Companies that adapt to these shifts will lead the industry, while those that lag will struggle to remain relevant. At Beacon Global, we don't just follow trends—we help create them.`,
		],
	},
	{
		id: 'sustainable-packaging',
		title: 'Sustainable Packaging Trends in 2025',
		image: '/lovable-uploads/Packaging.webp',
		content: [
			'Why Sustainable Packaging Matters Now More Than Ever',
			'The global food and beverage industry is under pressure to adopt sustainable packaging solutions. With growing consumer awareness, tightening regulations, and the climate crisis at the forefront, packaging is no longer just about protection—it’s about planet-friendly innovation. At Beacon Global Food Consultancy, we help brands design, source, and implement eco-conscious packaging that aligns with both consumer demand and environmental responsibility.',
			'1. Compostable & Biodegradable Materials',
			'Materials like PLA (polylactic acid), bagasse, mushroom packaging, and seaweed-based films are replacing conventional plastics. These materials decompose naturally without leaving toxic residue.',
			'2. Mono-Material & Recyclable Packaging',
			'2025 is seeing a surge in mono-material packaging—products made entirely from a single type of recyclable material (like PE or PP), making recycling easier and more efficient.',
			'3. Minimalist & Smart Labeling',
			'Brands are cutting down on excess inks, foils, and adhesives. Water-based inks, QR codes, and smart labels allow brands to reduce waste while offering traceability and transparency.',
			'4. Refill & Reuse Models',
			'Zero-waste stores and D2C brands are encouraging reusable containers and refillable pouches, offering incentives for customers to return or reuse packaging.',
			'5. Edible Packaging',
			'Innovative startups are experimenting with edible films made from starch, gelatin, or algae—designed to dissolve or be eaten along with the product. It’s a novel but fast-emerging trend.',
			'The Business Case for Going Green',
			'Investing in sustainable packaging isn’t just good for the planet—it’s good for business:',
			'- Boosts brand reputation\n- Reduces regulatory risk\n- Meets ESG (Environmental, Social, Governance) goals\n- Appeals to Gen Z & Millennial consumers',
			'At Beacon Global, we help brands balance cost, functionality, and sustainability—without sacrificing quality or compliance.',
			'How We Can Help',
			'Whether you’re a startup or an FMCG brand, we offer:',
			'- Material sourcing for sustainable packaging\n- Vendor partnerships with biodegradable packaging leaders\n- Regulatory compliance (FSSAI, EU, FDA)\n- Sustainable packaging design and testing\n- LCA (Life Cycle Assessment) support',
			'Want to reduce your packaging footprint? Contact our team to start your sustainable packaging transformation.',
			'Final Thoughts',
			'2025 is the year of action, not intention. Brands that take sustainability seriously will not only lead in innovation—but will also earn the trust of the next generation of conscious consumers. Let’s build a food ecosystem that’s not only delicious, but also cleaner, smarter, and greener—starting with the packaging.'
		]
	},
	{
		id: 'global-flavors',
		title: 'Global Flavors: Bringing the World to Your Table',
		image: '/lovable-uploads/Hero1.png', // You can update this image path as needed
		content: [
			'How international cuisines and ingredients are influencing modern food innovation',
			'In an increasingly interconnected world, food is one of the most powerful ways to experience different cultures. As consumers become more adventurous and curious about global cuisines, brands are innovating to bring authentic international flavors to local markets.',
			'🍲 The Rise of Global Tastes',
			'Modern consumers are hungry for authentic international experiences—and food is the most delicious way to explore the world. From Korean gochujang to Middle Eastern za’atar and Mexican mole, global flavors are not only expanding palates but also inspiring product innovation in every aisle of the supermarket.',
			'At Beacon Global Food Consultancy, we help brands tap into cross-cultural culinary trends to craft products that resonate globally and locally.',
			'1. Regional Authenticity Over Fusion',
			'Consumers want real, regional authenticity—not watered-down fusion versions. Dishes like Japanese okonomiyaki, South Indian podi masala, or West African jollof rice are entering mainstream menus with full cultural context.',
			
			'2. Functional Ingredients from Global Traditions',
			'Ancient ingredients like turmeric, ashwagandha, maca, and matcha are being reimagined in functional drinks, snacks, and supplements due to their wellness appeal.',
			
			'3. Cross-Border Street Food Inspiration',
			'Street food culture is influencing R&D with portable, flavorful formats: bao buns, bánh mì, empanadas, arepas, and elote. These ideas are scalable, craveable, and fit fast-casual formats perfectly.',
			
		]
	}
];

const BlogDetail = () => {
	const { id } = useParams();
	const navigate = useNavigate();
	const post = blogContent.find((p) => p.id === id);

	if (!post) {
		return (
			<div className="min-h-screen flex items-center justify-center">
				<button
					className="text-[#FFA500] hover:text-[#ffb733] font-semibold text-lg transition-colors"
					onClick={() => navigate('/blog')}
				>
					Back to Blog
				</button>
			</div>
		);
	}

	return (
		<>
			<Header />
			<AnimatePresence mode="wait">
				<motion.main
					key={post.id}
					
					initial="initial"
					animate="animate"
					exit="exit"
					className="min-h-screen bg-gradient-to-br from-white to-[#F4F7FB] pt-24 pb-16"
				>
					<div className="container-custom max-w-3xl mx-auto px-4">
						<button
							className="mb-8 text-[#FFA500] hover:text-[#ffb733] font-semibold text-lg transition-colors"
							onClick={() => navigate(-1)}
						>
							← Back
						</button>
						<h1 className="text-4xl md:text-5xl font-bold mb-6 font-['Playfair_Display'] text-[#3b4a8b] text-center">
							{post.title}
						</h1>
						<div className="w-full h-72 md:h-96 rounded-2xl overflow-hidden shadow-xl mb-8 flex items-center justify-center bg-[#f7fafd]">
							<img
								src={post.image}
								alt={post.title}
								className="object-cover w-full h-full"
							/>
						</div>
						<div className="prose prose-lg max-w-none text-gray-700 bg-white/80 rounded-xl p-8 shadow-lg">
							{post.content.map((para, i) =>
								para.startsWith('1.') ||
								para.startsWith('2.') ||
								para.startsWith('3.') ||
								para.startsWith('4.') ||
								para.startsWith('5.') ||
								para.startsWith('6.') ? (
									<h3
										key={i}
										className="mt-8 mb-2 text-xl font-bold text-[#3b4a8b]"
									>
										{para}
									</h3>
								) : para.startsWith('-') ? (
									<ul className="list-disc ml-6 text-base text-gray-700">
										{para.split('\\n').map((li, idx) => (
											<li key={idx}>{li.replace('-', '').trim()}</li>
										))}
									</ul>
								) : (
									<p key={i} className="mb-4">
										{para}
									</p>
								)
							)}
						</div>
					</div>
				</motion.main>
			</AnimatePresence>
			<Footer />
		</>
	);
};

export default BlogDetail;
