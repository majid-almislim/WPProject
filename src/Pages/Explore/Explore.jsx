import { useState } from "react";
import PlaceCard from "../../Components/PlaceCard/PlaceCard";
import "./Explore.css";

const ExploreData = [
    {
    id: 1,
    name: "Ithra (King Abdulaziz Center)",
    city: "Khobar",
    category: "Culture & Art",
    priceLevel: "$$",
    description: "A world-class cultural center featuring museums, a library, and breathtaking contemporary architecture.",
    image: "https://www.aramco.com/-/jssmedia/images/sustainability/used/15---aerial-golden-hour---fine-art-by-ahmad-alnaji.jpg?cx=0.5&cy=0.5"
  },
  {
    id: 2,
    name: "Al-Qara Hill Caves",
    city: "Al-Ahsa",
    category: "Nature & History",
    priceLevel: "$",
    description: "Walk through the stunning, naturally cool limestone caves surrounded by the world's largest date palm oasis.",
    image: "https://scth.scene7.com/is/image/scth/qarah-mountain-five:crop-760x570?defaultImage=qarah-mountain-five"
  },
  {
    id: 3,
    name: "Tarout Castle",
    city: "Qatif",
    category: "Heritage",
    priceLevel: "Free",
    description: "Explore the ruins of a historic fortress that dates back thousands of years.",
    image: "https://www.islamicarchitecturalheritage.com/wp-content/uploads/2020/10/tarout-castle.jpg"
  },
  {
    id: 4,
    name: "Fanateer Beach",
    city: "Jubail",
    category: "Parks & Beaches",
    priceLevel: "Free",
    description: "A pristine, beautifully landscaped beach featuring a modern corniche and waterfront dining.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800&auto=format&fit=crop"
  }
];

export default function Explore() {
    const [activeCity, setActiveCity] = useState('All');

    const filteredPlaces = activeCity === 'All'
        ? ExploreData
        : ExploreData.filter(place => place.city === activeCity);
    
    const cityFilters = ['All', 'Khobar', 'Qatif', 'Al-Ahsa', 'Jubail'];

    return (
        <div className="explore-page">
            <div className="explore-header">
                <h1>Discover Sharqiyah</h1>
                <p>Filter by city to find the place that suits you best</p>
            </div>

            <div className="city-filter-bar">
                {cityFilters.map(city => (
                    <button
                        key={city}
                        className={`city-btn ${activeCity === city ? 'active' : ''}`}
                        onClick={() => setActiveCity(city)}
                    >
                        {city}
                    </button>
            
                ))}
            </div>
            <div className="explore-grid">
                {filteredPlaces.length > 0 ? (
                    filteredPlaces.map(place => (
                        <PlaceCard
                            key={place.id}
                            image={place.image}
                            name={place.name}
                            city={place.city}
                            category={place.category}
                            priceLevel={place.priceLevel}
                            description={place.description}
                        />
                    ))
                ) : (
                    <div className="empty-state">
                        <p>No places found for this city yet... check again soon!</p>
                    </div>
                )}
            </div>
        </div>
    );
}