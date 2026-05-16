import { useState } from "react";
import { Calendar, Users, MapPin, CreditCard, CheckCircle } from 'lucide-react';
import "./Book.css";
const Packages = [
	{
		id: 'ahsa-oasis',
		name: 'Al-Ahsa Oasis Heritage Tour',
		price: 250,
		description: 'A full day embracing everything Al-Ahsa has to offer'
	},
	{
		id: 'khobar-coastal',
		name: 'Khobar Luxurious Coastal Vacation',
		price: 850,
		description: '2 nights of opulence and luxury at a premium 5 star sea-view hotel'
	},
	{
		id: 'jubail-nature',
		name: 'Jubail Nature Retreat',
		price: 320,
		description: "Immerse yourself in the Jubail's Natural Beauty"

	}
];
export default function Book() {
	const [formData, setFormData] = useState({
		fullName: '',
		email: '',
		packageId: '',
		date: '',
		guests: 1,
	});

	const [isSubmitted, setIsSubmitted] = useState(false);
	const selectedPackage = Packages.find(pkg => pkg.id === formData.packageId);
	const totalPrice = selectedPackage ? selectedPackage.price * formData.guests : 0;

	const handleChange = (e) => {
		const { name, value } = e.target;
		setFormData(prev => ({
			...prev,
			[name]: value
		}));
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		setIsSubmitted(true);
	};

	if (isSubmitted) {
		return (
			<div className="success-container">
				<div className="success-card">
					<CheckCircle className="success-icon" size={64} />
					<h2>Booking Confirmed!</h2>
					<p>
						Thank you, {formData.fullName}. Your trip to the Eastern Province is locked in. We've sent an itinerary to {formData.email}.
					</p>
					<button className="btn-primary" onClick={() => setIsSubmitted(false)}>
						Book Another Trip
					</button>
				</div>
			</div>
		);
	}

	return (
		<div className="booking-page">
			<div className="booking-header">
				<h1>Book Your Experience</h1>
				<p>Reserve your exclusive bundle package in Sharqiyah.</p>
			</div>

			<div className="booking-grid">

				<div className="booking-form-wrapper">
					<form className="booking-form" onSubmit={handleSubmit}>

						<div className="form-group full-width">
							<label><MapPin size={18} /> Select a Package</label>
							<select name="packageId" value={formData.packageId} onChange={handleChange} required>
								<option value="" disabled>-- Choose a destination --</option>
								{Packages.map(pkg => (
									<option key={pkg.id} value={pkg.id}>{pkg.name} - {pkg.price} SAR / person</option>
								))}
							</select>
						</div>

						<div className="form-row">
							<div className="form-group">
								<label><Calendar size={18} /> Travel Date</label>
								<input type="date" name="date" value={formData.date} onChange={handleChange} required />
							</div>
							<div className="form-group">
								<label><Users size={18} /> Number of Guests</label>
								<input type="number" name="guests" min="1" max="10" value={formData.guests} onChange={handleChange} required />
							</div>
						</div>

						<div className="form-row">
							<div className="form-group">
								<label>Full Name</label>
								<input type="text" name="fullName" placeholder="e.g. Tariq Al-Dosari" value={formData.fullName} onChange={handleChange} required />
							</div>
							<div className="form-group">
								<label>Email Address</label>
								<input type="email" name="email" placeholder="tariq@example.com" value={formData.email} onChange={handleChange} required />
							</div>
						</div>

						<button type="submit" className="btn-submit">
							<CreditCard size={20} /> Confirm & Checkout
						</button>
					</form>
				</div>

				<div className="booking-summary-wrapper">
					<div className="summary-card">
						<h3>Booking Summary</h3>

						{selectedPackage ? (
							<div className="summary-details">
								<div className="summary-item">
									<span>Package</span>
									<strong>{selectedPackage.name}</strong>
								</div>
								<div className="summary-item">
									<span>Date</span>
									<strong>{formData.date || 'Not selected'}</strong>
								</div>
								<div className="summary-total-section">
									<div className="guests-calc">
										<span>Guests x {formData.guests}</span>
										<span>{selectedPackage.price} SAR / ea</span>
									</div>
									<div className="total-price">
										<span>Total</span>
										<strong>{totalPrice} <em>SAR</em></strong>
									</div>
								</div>
							</div>
						) : (
							<div className="empty-summary">
								<MapPin size={40} className="empty-icon" />
								<p>Select a package to see your summary.</p>
							</div>
						)}
					</div>
				</div>

			</div>
		</div>
	);
}
