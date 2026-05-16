import { useState } from "react";
import PlaceCard from "../../Components/PlaceCard/PlaceCard";
import "./Dine.css";

const DiningData = [
    {
    id: 1,
    name: "Ajdan Walk Seafront",
    city: "Khobar",
    category: "Fine Dining",
    priceLevel: "$$$",
    description: "A luxury dining promenade featuring international upscale restaurants with stunning views of the Arabian Gulf.",
    image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Al Koot Heritage Hotel",
    city: "Al-Ahsa",
    category: "Traditional",
    priceLevel: "$$",
    description: "Experience authentic Hasawi cuisine inside a beautifully restored heritage building.",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Pattis France",
    city: "Khobar",
    category: "Cafe & Bakery",
    priceLevel: "$$",
    description: "One of the most famous breakfast spots in the province, offering incredible French pastries and coffee.",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "Shareyah Fish Market",
    city: "Dammam",
    category: "Traditional",
    priceLevel: "$",
    description: "Pick your fresh catch from the Arabian Gulf and have it cooked right in front of you.",
    image: "https://images.unsplash.com/photo-1599084993091-1cb5c0721cc6?q=80&w=800&auto=format&fit=crop"
  }
];

export default function Dine() {
    const [activeFilter, setActiveFilter] = useState('All');

    const filteredRestaurants = activeFilter === 'All'
        ? DiningData
        : DiningData.filter(item => item.category === activeFilter);
    
    const filterOptions = ['All', 'Traditional', 'Fine Dining', 'Cafe & Bakery'];

    return (
        <div className="dining-page">
            <div className="dining-header">
                <h1>Taste of the East</h1>
                <p>From the centuries old traditional dishes to world-class modern cuisine.</p>
            </div>

            <div className="filter-container">
                {filterOptions.map(option => (
                    <button
                    key={option}
                    className={`btn-filter ${activeFilter === option ? 'active' : ''}`}
                    onClick={() => setActiveFilter(option)}
                    >
                        {option}
                    </button>
                ))}
            </div>
            <div className="dining-grid">
                {filteredRestaurants.length > 0 ? (
                    filteredRestaurants.map(restaurant => (
                        <PlaceCard
                        key={restaurant.id}
                        image={restaurant.image}
                        name={restaurant.name}
                        city={restaurant.city}
                        category={restaurant.category}
                        priceLevel={restaurant.priceLevel}
                        description={restaurant.description}
                        />
                    ))
                ) : (
                    <p className="no-resaults"> No restaurants found for this category.</p>
                )}
            </div>
        </div>
    )
}