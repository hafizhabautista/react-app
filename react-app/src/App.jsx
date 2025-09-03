import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import AddDestination from "./pages/AddDestination";
import DestinationDetails from "./pages/DestinationDetails";
import "./App.css";

export default function App() {
  return (
    <div className="app-container">
      <header className="app-header">
        <Link to="/" className="app-logo">
          Travel Bucket List
        </Link>
        <Link to="/add" className="add-destination-button">
          Add Destination
        </Link>
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add" element={<AddDestination />} />
        <Route path="/destination/:id" element={<DestinationDetails />} />
      </Routes>
    </div>
  );
}
