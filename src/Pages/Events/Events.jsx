import { Calendar, MapPin, Ticket } from "lucide-react";
import './Events.css';

const EventsData = [
    {
    id: 1,
    title: "Sharqiyah Season Closing Concert",
    date: "2026-05-28", 
    location: "Dammam Life Park",
    type: "Entertainment",
    description: "The grand finale of Sharqiyah Season featuring top regional artists, food trucks, and a spectacular drone show."
  },
  {
    id: 2,
    title: "Ithra Art Exhibition: 'Echoes of the Desert'",
    date: "2026-05-20", 
    location: "Ithra, Dhahran",
    type: "Culture",
    description: "A stunning visual journey through the history of the Arabian Peninsula, featuring interactive light installations."
  },
  {
    id: 3,
    title: "Khobar Coffee Festival",
    date: "2026-06-05", 
    location: "Ajdan Walk, Khobar",
    type: "Food & Drink",
    description: "Sample brews from over 50 local and international roasters right on the Khobar seafront."
  },
  {
    id: 4,
    title: "Al-Ahsa Date Harvest Celebration",
    date: "2026-06-15", 
    location: "Al-Qarah Village",
    type: "Heritage",
    description: "Celebrate the start of the harvest season with traditional Najdi folk dances, local crafts, and fresh date tasting."
  }
];

export default function Events() {
    
    const sortedEvents = [...EventsData].sort((a,b)=> new Date(a.date) - new Date(b.date));

    const formatDate = (dateString) => {
        const options = {month: 'long', day: 'numeric', year: 'numeric'};
        return new Date(dateString).toLocaleDateString('en-us', options);
    };

    return (
        <div className="events-page">
            <div className="events-header">
                <h1>Upcoming Events</h1>
                <p>Plan your trip around the most exciting festivals and exhibitions in the region.</p>
            </div>
            <div className="timeline-container">
                {sortedEvents.map((event, index) => (
                    <div key={event.id} className="timeline-item">
                        
                        <div className="timeline-marker">
                            <div className="timeline-dot"></div>
                            {index !== sortedEvents.length - 1 && <div className="timeline-line"></div>}
                        </div>
                        
                        <div className="timeline-content">
                            <div className="event-date-badge">
                                <Calendar size={16} />
                                <span>{formatDate(event.date)}</span>
                            </div>
                            <h2 className="event-title">{event.title}</h2>

                            <div className="event-meta">
                                <span className="event-location"><MapPin size= {16}/>{event.location}</span>
                                <span className="event-type">{event.type}</span>
                            </div>

                            <p className="event-description">{event.description}</p>
                            
                            <button className="btn-tickets">
                                <Ticket size={18} /> Get Tickets
                            </button>
                        </div>

                    </div>
                ))}
            </div>
        </div>
    );
}