import { MapPin, Utensils } from "lucide-react";
import './PlaceCard.css';

export default function PlaceCard({image, name, city, category, priceLevel, description}){
    return (
        <div className="place-card">
            <div className="place-card-image">
                <img src={image} alt={name}/>
                <div className="place-card-badge">{category}</div>
            </div>
            <div className="place-card-content">
                <div className="place-card-header">
                    <h3>{name}</h3>
                    <span className="price-level">{priceLevel}</span>
                </div>
                <p className="place-description">{description}</p>
                <div className="place-card-footer">
                    <span className="location-tag">
                        <MapPin size={16} /> {city}
                    </span>
                    <button className="btn-view">View Details</button>
                </div>
            </div>
        </div>
    );
}