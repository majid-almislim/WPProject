import React from "react";
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from "./Components/Navbar/Navbar";
import Home from "./Pages/Home/Home";
import Book from "./Pages/Book/Book";
import Dine from "./Pages/Dining/Dine";
import Explore from "./Pages/Explore/Explore";
import Events from "./Pages/Events/Events";

function App() {
	return (
<Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/dine" element={<Dine />} />
        <Route path="/events" element={<Events />} />
        <Route path="/book" element={<Book />} />
      </Routes>
    </Router>
	);
}
export default App;

