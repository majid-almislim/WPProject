import { ArrowRight, Map, Sun, Compass } from "lucide-react";
import "./Home.css";
import HighlightCard from "../../Components/HighlightCard/HighlightCard";

const Highlights = [
	{
		id: 1,
		icon: Map,
		title: "Rich Heritage",
		description: "Enrich yourself in the cultural heritage of Al-Ahsa",
	},
	{
		id: 2,
		icon: Sun,
		title: "Coastal Beauty",
		description: "Relax at Half Moon Bay, stroll along the Dammam Corniche and enjoy the stunning coast of the Eastern Province"
	},
	{
		id: 3,
		icon: Compass,
		title: "Modern Marvels",
		description: "visit Ithra and enjoy Khobar's booming culinary scene"
	}
]
export default function Home() {
	return (
		<div className="home-page">
			<header className="header-section">
				<div className="header-content">
					<span className="header-badge">Welcome to Al Sharqiyah</span>
					<h1 className="header-title">Explore the heart of the eastern province</h1>
					<p className="header-subtitle">
						From the natural beauty of Al-Ahsa to the stunning coastlines of Khobar.
						Experience culture, nature, and modern luxury.
					</p>
					<div className="header-buttons">
						<button className="btn-explore">
							Start Exploring <ArrowRight size={20} />
						</button>
					</div>
				</div>
			</header>
			<section className="highlights-section">
				<div className="section-header">
					<h2>Why Visit Sharqiyah?</h2>
					<p> Where Ancient History meets modern elegance</p>
				</div>
				<div className="highlights-grid">
					{Highlights.map((feature) => (
						<HighlightCard
							key={feature.id}
							icon={feature.icon}
							title={feature.title}
							description={feature.description}
						/>
					))}
				</div>
			</section>
			<section className="cta-section">
				<div className="cta-content">
					<h2>Ready for your next adventure?</h2>
					<p>Book a curated bundle package and let us handle the itinerary.</p>
					<button className="btn-book"> View Packages</button>
				</div>
			</section>
		</div>
	);
}
