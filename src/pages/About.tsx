import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaWhatsapp } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Lightbulb, Target, TrendingUp } from "lucide-react";
import AboutUsSection from "../components/AboutUsSection";

const aboutCards = [
	{
		key: "mission",
		title: "Mission",
		icon: <Target className="w-8 h-8 md:w-10 md:h-10 text-[#FFA500]" />,
		text: "To drive food innovation through science-backed strategies and sustainable product development.",
		aos: "fade-up",
	},
	{
		key: "vision",
		title: "Vision",
		icon: <TrendingUp className="w-8 h-8 md:w-10 md:h-10 text-[#001f3f]" />,
		text: "To be the most trusted food consultancy shaping the future of nutrition, safety, and taste globally.",
		aos: "zoom-in",
	},
	{
		key: "purpose",
		title: "Purpose",
		icon: <Lightbulb className="w-8 h-8 md:w-10 md:h-10 text-[#FFA500]" />,
		text: "Empowering food businesses to deliver excellence with integrity, efficiency, and impact.",
		aos: "fade-up",
	},
];

const AboutPage = () => {
	const location = useLocation();
	const [activeCard, setActiveCard] = React.useState<string | null>(null);
	const [hoveredCard, setHoveredCard] = React.useState<string | null>(null);
	useScrollAnimation();
	React.useEffect(() => {
		window.scrollTo({ top: 0, behavior: "smooth" });
		if (window.AOS) {
			window.AOS.refresh();
		}
		// Ensure AOS is initialized
		import('aos').then(AOS => {
			AOS.init({ duration: 700, once: true });
		});
	}, [location.pathname]);

	return (
		<>
			<Header />
			<main
				key={location.pathname}
				className="min-h-screen bg-white pt-24 pb-16 font-['Playfair_Display']"
			>
				{/* Redesigned About Us Section */}
				<section className="relative w-full max-w-5xl mx-auto mb-16 px-4 sm:px-6 lg:px-0">
					<div
						className="relative w-full h-[340px] md:h-[420px] lg:h-[520px] flex items-center justify-center overflow-hidden rounded-3xl shadow-2xl animate-on-scroll"
						data-aos="fade-in"
					>
						{/* SVG Wave/Blob Overlay */}
						<svg
							className="absolute top-0 left-0 w-full h-32 md:h-48 lg:h-64 z-10"
							viewBox="0 0 1440 320"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
						>
							<path
								fill="#FFA500"
								fillOpacity="0.18"
								d="M0,64L48,74.7C96,85,192,107,288,117.3C384,128,480,128,576,117.3C672,107,768,85,864,101.3C960,117,1056,171,1152,186.7C1248,203,1344,181,1392,170.7L1440,160L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
							/>
						</svg>
						<img
							src="/lovable-uploads/about-hands.jpg"
							alt="Teamwork and partnership"
							className="absolute inset-0 w-full h-full object-cover object-center z-0 rounded-3xl"
							style={{ filter: "brightness(0.55)" }}
						/>
						<div className="absolute inset-0 flex items-center justify-center z-20 px-6">
							<h1 className="text-3xl md:text-5xl font-extrabold text-white drop-shadow-lg tracking-tight font-['Playfair_Display'] animate-on-scroll text-center md:text-left">
								About Us
							</h1>
						</div>
					</div>
					<div
						className="w-full max-w-4xl mx-auto mt-8 animate-on-scroll"
						data-aos="slide-up"
					>
						<p
							className="text-base md:text-lg text-gray-800 font-medium font-inter font-sans text-justify md:text-center bg-white rounded-xl shadow-lg p-6 md:p-8"
							style={{
								fontSize: "clamp(1rem, 2vw, 1.15rem)",
								margin: "0 auto",
							}}
						>
							Beacon Global Food is a CFTRI-alumni-led food innovation and consulting company that helps brands transform ideas into successful products. With 120+ years of collective expertise across FMCG giants and global food companies, our team combines science, strategy, and execution to empower businesses at every stage — from startups to large-scale manufacturers.
Our leadership brings deep international experience from India, Africa, and Australia, supported by a strong global CFTRI network. We don’t just advise — we co-create, delivering end-to-end solutions that turn concepts into market-ready realities.
							<br />
							<br />
							We offer a comprehensive range of services from new product
							development to process scale-up, designed to help businesses navigate
							the complexities of the food sector with ease. Our multi-generational,
							diverse team is committed to delivering tailored solutions, backed by
							hands-on experience and a deep understanding of industry
							challenges.
							<br />
							<br />
							At Beacon, you’re not just partnering with a consultancy—you’re
							accessing a legacy of CFTRI excellence and a team driven by a shared
							passion for innovation. Let us help you achieve new milestones in
							growth and success in the dynamic world of food and beverages.
						</p>
					</div>
				</section>
				{/* Mission, Vision, Purpose Cards */}
				<section className="relative w-full max-w-5xl mx-auto px-2 sm:px-6 lg:px-0 py-16 z-10 bg-white/90 rounded-3xl shadow-lg mt-8">
					{/* Decorative blob SVG behind cards */}
					<svg
						className="absolute left-1/2 top-0 -translate-x-1/2 -z-10 w-96 h-96 opacity-20"
						viewBox="0 0 200 200"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path
							fill="#FFA500"
							d="M44.8,-56.7C57.2,-47.7,65.7,-32.2,67.2,-17.2C68.7,-2.2,63.2,12.3,55.2,25.2C47.2,38.1,36.7,49.4,23.7,56.7C10.7,64,-5,67.3,-19.2,62.7C-33.4,58.1,-46.1,45.6,-54.2,31.2C-62.3,16.8,-65.8,0.5,-62.7,-14.2C-59.6,-28.9,-49.9,-42,-37.1,-51.2C-24.3,-60.4,-8.4,-65.7,6.7,-67.2C21.8,-68.7,43.4,-65.7,44.8,-56.7Z"
							transform="translate(100 100)"
						/>
					</svg>
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
						{aboutCards.map((card, idx) => (
							<div
								key={card.key}
								className="bg-white rounded-3xl shadow-xl p-8 flex flex-col items-center text-center transition-all duration-300 cursor-pointer relative group hover:scale-105 hover:shadow-2xl hover:bg-gradient-to-br hover:from-[#FFA500]/10 hover:to-[#001f3f]/10"
								data-aos={card.aos}
								data-aos-delay={idx * 100}
								style={{ minHeight: "180px" }}
							>
								<div className="mb-4 flex items-center justify-center">
									{card.icon}
								</div>
								<h2 className="text-xl md:text-2xl font-bold mb-2 bg-gradient-to-r from-[#FFA500] via-[#FFD966] to-[#001f3f] bg-clip-text text-transparent">
									{card.title}
								</h2>
								<p
									className="text-gray-700 text-base md:text-lg font-medium"
									style={{
										fontSize: "clamp(1rem, 2vw, 1.15rem)",
									}}
								>
									{card.text}
								</p>
							</div>
						))}
					</div>
				</section>

				{/* Core Values Section */}
				<section className="w-full max-w-5xl mx-auto py-16 z-10 bg-white/90 rounded-3xl shadow-lg mt-8">
					<h2 className="text-3xl md:text-4xl font-extrabold text-[#001f3f] mb-10 text-center bg-gradient-to-r from-[#FFA500] via-[#FFD966] to-[#001f3f] text-transparent bg-clip-text">
						Our Core Values
					</h2>
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
						<div
							className="bg-white rounded-2xl shadow-xl p-6 flex flex-col items-center text-center transition-all duration-300 cursor-pointer group hover:scale-105 hover:shadow-2xl hover:bg-gradient-to-br hover:from-[#FFA500]/10 hover:to-[#001f3f]/10"
							data-aos="fade-up"
						>
							<Lightbulb className="w-10 h-10 text-[#FFA500] mb-3" />
							<h3 className="text-lg font-bold text-[#001f3f] mb-2">
								Innovation
							</h3>
							<p className="text-gray-700">
								We foster creativity and forward-thinking in every project.
							</p>
						</div>
						<div
							className="bg-white rounded-2xl shadow-xl p-6 flex flex-col items-center text-center transition-all duration-300 cursor-pointer group hover:scale-105 hover:shadow-2xl hover:bg-gradient-to-br hover:from-[#FFA500]/10 hover:to-[#001f3f]/10"
							data-aos="fade-up"
							data-aos-delay="100"
						>
							<Target className="w-10 h-10 text-[#001f3f] mb-3" />
							<h3 className="text-lg font-bold text-[#001f3f] mb-2">
								Quality
							</h3>
							<p className="text-gray-700">
								We are committed to delivering the highest standards in all our
								services.
							</p>
						</div>
						<div
							className="bg-white rounded-2xl shadow-xl p-6 flex flex-col items-center text-center transition-all duration-300 cursor-pointer group hover:scale-105 hover:shadow-2xl hover:bg-gradient-to-br hover:from-[#FFA500]/10 hover:to-[#001f3f]/10"
							data-aos="fade-up"
							data-aos-delay="200"
						>
							<TrendingUp className="w-10 h-10 text-[#FFA500] mb-3" />
							<h3 className="text-lg font-bold text-[#001f3f] mb-2">
								Integrity
							</h3>
							<p className="text-gray-700">
								We operate with transparency and honesty in all our partnerships.
							</p>
						</div>
						<div
							className="bg-white rounded-2xl shadow-xl p-6 flex flex-col items-center text-center transition-all duration-300 cursor-pointer group hover:scale-105 hover:shadow-2xl hover:bg-gradient-to-br hover:from-[#FFA500]/10 hover:to-[#001f3f]/10"
							data-aos="fade-up"
							data-aos-delay="300"
						>
							<Lightbulb className="w-10 h-10 text-[#001f3f] mb-3" />
							<h3 className="text-lg font-bold text-[#001f3f] mb-2">
								Adaptability
							</h3>
							<p className="text-gray-700">
								We embrace change and continuously improve our processes.
							</p>
						</div>
					</div>
				</section>
			</main>

			{/* WhatsApp Floating Button */}
			<a
				href="https://wa.me/919731129776"
				target="_blank"
				rel="noopener noreferrer"
				aria-label="Chat on WhatsApp"
				className="fixed left-6 bottom-6 z-50 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-2xl hover:bg-[#1ebe57] transition-colors"
				style={{ boxShadow: "0 8px 32px 0 rgba(37,211,102,0.18)" }}
			>
				<FaWhatsapp className="w-8 h-8 text-white" />
			</a>
			<Footer />
		</>
	);
};

export default AboutPage;


