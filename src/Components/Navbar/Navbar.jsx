import { useState } from "react";
import {NavLink, Link } from "react-router-dom";
import { Compass, Menu, X } from "lucide-react";
import "./Navbar.css";

export default function Navbar(){
    const [isOpen, setIsOpen] = useState(false);

    const closeMenu = () => setIsOpen(false);

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo" onClick={closeMenu}>
                    <Compass className="logo-icon" size={28} />
                    <span>Sharqiyah Guide</span>
                </Link>
                <button className="mobile-menu-btn" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>

                <ul className={`nav-menu ${isOpen ? 'active' : ''}`}>
                    <li className="nav-item">
                        <NavLink to="/" className="nav-link" onClick={closeMenu}>
                            Home
                        </NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink to="/explore" className="nav-link" onClick={closeMenu}>
                            Explore
                        </NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink to="/dine" className="nav-link" onClick={closeMenu}>
                            Dining
                        </NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink to="/events" className="nav-link" onClick={closeMenu}>
                            Events
                        </NavLink>
                    </li>
                    <li className="nav-item nav-item-btn">
                        <NavLink to="/book" className="nav-btn" onClick={closeMenu}>
                            Book Trip
                        </NavLink>
                    </li>
                </ul>

            </div>
        </nav>
    );
}