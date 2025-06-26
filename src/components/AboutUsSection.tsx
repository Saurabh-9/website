import React from "react";

const features = [
	{
		title: "New Product Development",
		description:
			"We create custom recipes tailored to your target audience, blending culinary creativity with technical expertise to bring your food ideas to life.",
	},
	{
		title: "Prototype & Sampling",
		description:
			"Test flavors, textures, and shelf stability with our rapid prototyping and sampling process—ensuring your product is market-ready and delicious.",
	},
	{
		title: "Cost Modeling & Quotation",
		description:
			"Benefit from transparent costing and detailed planning. We help you understand every cost driver and optimize your product for profitability.",
	},
	{
		title: "Talk to a Food Expert",
		description:
			"Access our expert network of chefs, nutritionists, and food technologists for guidance at every stage of your product journey.",
	},
];

const AboutUsSection: React.FC = () => (
	<section
		className="w-full py-20 px-4 bg-white"
		style={{ fontFamily: "Times New Roman, Times, serif" }}
	>
		<div className="max-w-6xl mx-auto text-center mb-16">
			<h2 className="text-4xl md:text-5xl font-bold text-beacon-green-700 mb-4 font-['Playfair_Display'] tracking-tight">
				Why Partner with Beacon?
			</h2>
			<p className="text-2xl md:text-3xl text-gray-700 mb-6 font-['Playfair_Display']">
				Navigating the Food Industry with Confidence and Clarity
			</p>
			<p
				className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto font-['Playfair_Display']"
				style={{ fontSize: 18 }}
			>
				Beacon Global Food Consultancy empowers food businesses to innovate and
				grow. Our team of industry veterans guides you from concept to launch,
				ensuring every product is safe, delicious, and commercially viable. We
				combine deep technical knowledge with a passion for food, helping you
				overcome challenges and seize new opportunities in a dynamic market.
			</p>
		</div>
		<div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
			{features.map((feature) => (
				<div
					key={feature.title}
					className="bg-beacon-green-50 border border-beacon-green-200 rounded-3xl p-10 shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col items-start group min-h-[220px] md:min-h-[260px] mx-auto w-full"
				>
					<h3 className="text-2xl md:text-3xl font-bold text-beacon-green-700 mb-3 group-hover:text-beacon-green-900 transition-colors font-['Playfair_Display']">
						{feature.title}
					</h3>
					<p
						className="text-gray-700 text-lg md:text-xl font-['Playfair_Display']"
						style={{ fontSize: 18 }}
					>
						{feature.description}
					</p>
				</div>
			))}
		</div>
	</section>
);

export default AboutUsSection;
