import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import AddDestination from "./pages/AddDestination";
import DestinationDetails from "./pages/DestinationDetails";
import "./App.css";

export default function App() {
  return (
    <div className="app">
      <header className="app-header">
        <Link to="/" className="logo">
          Travel Bucket List
        </Link>
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/add">Add Destination</Link>
        </nav>
      </header>

      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/add" element={<AddDestination />} />
          <Route path="/destination/:id" element={<DestinationDetails />} />
        </Routes>
      </main>

      <footer className="app-footer">
        <p>Travel Bucket List | Plan your next adventure</p>
      </footer>
    </div>
  );
}
