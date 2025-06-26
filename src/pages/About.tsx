import React from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { FaWhatsapp } from "react-icons/fa";
import { useLocation } from "react-router-dom";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { FaBullseye, FaEye, FaHandsHelping } from "react-icons/fa";
import AboutUsSection from "../components/AboutUsSection";

const aboutCards = [
	{
		key: "mission",
		title: "Our Mission",
		icon: <FaBullseye className="w-10 h-10 text-beacon-green-700 mb-2" />,
		bg: "bg-beacon-green-50",
		border: "border-beacon-green-200",
		text: "To deliver premium, safe, and innovative food solutions that empower our clients to thrive in a dynamic global market. We are committed to quality, reliability, and building lasting partnerships across the food industry.",
	},
	{
		key: "vision",
		title: "Our Vision",
		icon: <FaEye className="w-10 h-10 text-beacon-gold-700 mb-2" />,
		bg: "bg-beacon-gold-50",
		border: "border-beacon-gold-200",
		text: "To be the most trusted and forward-thinking food distribution partner, setting new standards in service, sustainability, and customer satisfaction worldwide.",
	},
	{
		key: "purpose",
		title: "Our Purpose",
		icon: <FaHandsHelping className="w-10 h-10 text-beacon-green-900 mb-2" />,
		bg: "bg-beacon-green-100",
		border: "border-beacon-green-300",
		text: "We exist to bridge the gap between food producers and consumers, ensuring access to quality products, supporting food safety, and driving innovation for a healthier, more sustainable future.",
	},
];

const AboutPage = () => {
	const location = useLocation();
	const [activeCard, setActiveCard] = React.useState<string | null>(null);
	const [hoveredCard, setHoveredCard] = React.useState<string | null>(null);
	useScrollAnimation();
	React.useEffect(() => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	}, [location.pathname]);

	return (
		<>
			<Header />
			<main
				key={location.pathname}
				className="min-h-screen bg-white pt-24 pb-16 font-['Playfair_Display']"
			>
				{/* Full-width Hero Banner with Overlay Text */}
				<section className="relative w-full h-[420px] md:h-[520px] flex items-center justify-center mb-16 animate-on-scroll overflow-hidden">
					<img
						src="/lovable-uploads/about-hands.jpg"
						alt="Teamwork and partnership"
						className="absolute inset-0 w-full h-full object-cover object-center z-0 animate-on-scroll"
						style={{ filter: "brightness(0.55)" }}
					/>
					<div className="relative z-10 flex flex-col items-center justify-center w-full h-full px-4 text-center animate-on-scroll">
						<h1 className="text-3xl md:text-5xl font-extrabold text-white mb-3 drop-shadow-lg tracking-tight font-['Playfair_Display'] animate-on-scroll">
							About
						</h1>
						<p className="text-base md:text-lg text-white font-medium max-w-4xl mx-auto mb-6 drop-shadow-lg text-justify md:text-center font-inter font-sans animate-on-scroll">
							At Beacon Global Food Consultancy, our foundation is built on the
							expertise and passion of alumni from the prestigious Central Food
							Technological Research Institute (CFTRI), India. With over 100+
							years of collective experience in the food and beverage industry, our
							team has held key roles in leading FMCG and ingredient companies,
							including ITC, Britannia, Olam, DS Group, Synthite, Firmenich and
							Doehler.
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
						<a
							href="/contact"
							className="inline-block px-8 py-3 border-2 border-white text-white text-base md:text-lg font-semibold rounded-full hover:bg-white hover:text-beacon-green-700 transition-all duration-200 bg-opacity-60 backdrop-blur-md font-['Playfair_Display'] mt-2 animate-on-scroll"
						>
							Talk With Us
						</a>
					</div>
				</section>
				{/* Mission, Vision, Purpose - Stepper Style */}
				<section className="container-custom max-w-7xl mx-auto animate-on-scroll mt-8 mb-12">
					<div className="flex flex-col md:flex-row md:flex-wrap gap-8 justify-center items-stretch">
						{aboutCards.map((card) => (
							<div
								key={card.key}
								className={`flex-1 min-w-[260px] max-w-sm mx-auto ${card.bg} ${card.border} border-2 rounded-3xl shadow-lg flex flex-col items-center justify-start p-6 transition-all duration-500 cursor-pointer group relative font-['Playfair_Display'] animate-on-scroll`}
								onMouseEnter={() => setHoveredCard(card.key)}
								onMouseLeave={() => setHoveredCard(null)}
								tabIndex={0}
								onFocus={() => setHoveredCard(card.key)}
								onBlur={() => setHoveredCard(null)}
							>
								{card.icon}
								<h2 className="text-2xl font-bold mb-2 font-['Playfair_Display'] animate-on-scroll">
									{card.title}
								</h2>
								{/* Dialog-like popover on the card itself */}
								<div
									className={`absolute left-1/2 top-1/2 w-[95%] md:w-[110%] -translate-x-1/2 -translate-y-1/2 z-20 transition-all duration-300 ${
										hoveredCard === card.key
											? "opacity-100 scale-100 pointer-events-auto"
											: "opacity-0 scale-95 pointer-events-none"
									}`}
									style={{
										boxShadow:
											hoveredCard === card.key
												? "0 8px 32px 0 rgba(34,197,94,0.18)"
												: undefined,
									}}
								>
									<div className="bg-white rounded-3xl shadow-2xl border-2 border-beacon-green-200 p-6 font-['Playfair_Display'] animate-on-scroll">
										<h3 className="text-2xl font-bold mb-4 mt-2 text-beacon-green-800 font-['Playfair_Display'] animate-on-scroll">
											{card.title}
										</h3>
										<p className="text-gray-700 text-lg text-justify font-['Playfair_Display'] animate-on-scroll">
											{card.text}
										</p>
									</div>
								</div>
							</div>
						))}
					</div>
				</section>

				{/* About Our Founder Section */}
				<section className="container-custom max-w-5xl mx-auto bg-[#f5f4f1] rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-10 mb-16 animate-on-scroll">
					<div className="flex-shrink-0 w-full md:w-1/3 flex justify-center animate-on-scroll">
						<img
							src="/lovable-uploads/15b03643-e0e4-424f-b9d8-6bc6cec632cd.png"
							alt="Bonita Aranha Founder"
							className="rounded-xl object-cover w-72 h-96 md:w-64 md:h-80 shadow-lg border-4 border-white animate-on-scroll"
						/>
					</div>
					<div className="flex-1 animate-on-scroll">
						<div className="flex items-center gap-3 mb-2 animate-on-scroll">
							<h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-0 animate-on-scroll">
								About Our Founder
							</h2>
							<a
								href="https://www.linkedin.com/in/bonita-aranha-4ab10188/"
								target="_blank"
								rel="noopener noreferrer"
								className="animate-on-scroll"
							>
								<img
									src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/linkedin.svg"
									alt="LinkedIn"
									className="w-8 h-8 inline-block align-middle animate-on-scroll"
								/>
							</a>
						</div>
						<h3 className="text-2xl font-bold text-gray-800 mb-2 animate-on-scroll">
							Bonita Aranha
						</h3>
						<p className="text-gray-700 text-lg mb-4 font-inter font-sans animate-on-scroll">
							A passionate food technologist, Bonita is an alumni of the renowned
							food institute CSIR-CFTRI, Mysore.
						</p>
						<p className="text-gray-700 text-base mb-2 font-inter font-sans animate-on-scroll">
							Having learnt from the best, she went on to have a rich and varied
							experience working with FMCG giants like ITC Limited and then as an
							independent food consultant. During this time, Bonita earned a
							reputation as an expert, building her network and knowledge greatly
							and always had a dream to eventually become an entrepreneur.
						</p>
						<p className="text-gray-700 text-base mb-2 font-inter font-sans animate-on-scroll">
							Consequently, she decided to realize her dream and left her job to
							take the plunge and create her brainchild – Beacon Global Food
							consultancy.
						</p>
						<p className="text-gray-700 text-base mb-2 font-inter font-sans animate-on-scroll">
							At Beacon, Bonita and her team have been enabling entrepreneurs and
							FBOs to gain market entry and setting them up for success. Her
							clients highly value her extensive understanding about food trends
							and eye for innovation.
						</p>
						<p className="text-gray-700 text-base font-inter font-sans animate-on-scroll">
							Recently, Bonita added yet another feather in her cap, when she was
							nominated in the ‘Best Food Consultant’ category at the India Co
							founder Awards 2022 by the Navi Mumbai Chamber of Business &
							Industries (NMCBI).
						</p>
					</div>
				</section>

				{/* About Our Co-Founder Section */}
				<section className="container-custom max-w-5xl mx-auto bg-[#f5f4f1] rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-10 mb-16 animate-on-scroll">
					<div className="flex-shrink-0 w-full md:w-1/3 flex justify-center animate-on-scroll">
						<img
							src="/lovable-uploads/b5e3ce80-fb57-47d6-9d64-9b2ae8eb0f8b.png"
							alt="Dilip Malani Co-Founder"
							className="rounded-xl object-cover w-72 h-96 md:w-64 md:h-80 shadow-lg border-4 border-white animate-on-scroll"
						/>
					</div>
					<div className="flex-1 animate-on-scroll">
						<div className="flex items-center gap-3 mb-2 animate-on-scroll">
							<h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-0 animate-on-scroll">
								About Our Co-Founder
							</h2>
							<a
								href="https://www.linkedin.com/in/dilip-malani-25901282/"
								target="_blank"
								rel="noopener noreferrer"
								className="animate-on-scroll"
							>
								<img
									src="https://cdn.jsdelivr.net/gh/simple-icons/simple-icons/icons/linkedin.svg"
									alt="LinkedIn"
									className="w-8 h-8 inline-block align-middle animate-on-scroll"
								/>
							</a>
						</div>
						<h3 className="text-2xl font-bold text-gray-800 mb-2 animate-on-scroll">
							Dilip Malani
						</h3>
						<p className="text-gray-700 text-lg mb-4 font-inter font-sans animate-on-scroll">
							A dynamic leader in the food industry, Dilip brings decades of
							operational expertise and a proven track record in scaling food
							businesses.
						</p>
						<p className="text-gray-700 text-base mb-2 font-inter font-sans animate-on-scroll">
							Dilip has held key positions in top FMCG companies, where he honed
							his skills in supply chain management, business development, and
							strategic planning. His deep understanding of the food distribution
							landscape has been instrumental in driving Beacon’s growth and
							success.
						</p>
						<p className="text-gray-700 text-base mb-2 font-inter font-sans animate-on-scroll">
							As Co-Founder, Dilip is dedicated to empowering teams, fostering
							innovation, and building strong partnerships across the industry. His
							vision and leadership continue to shape Beacon’s journey as a trusted
							partner in the food sector.
						</p>
						<p className="text-gray-700 text-base font-inter font-sans animate-on-scroll">
							Dilip’s commitment to excellence and his passion for the food industry
							inspire everyone at Beacon to strive for new heights.
						</p>
					</div>
				</section>

				<AboutUsSection />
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

/* Add to your global CSS (e.g., src/index.css):
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}
.animate-pop {
  animation: popIn 0.25s cubic-bezier(.4,2,.6,1) both;
}
@keyframes popIn {
  0% { transform: scale(0.85); opacity: 0; }
  100% { transform: scale(1); opacity: 1; }
}
*/
