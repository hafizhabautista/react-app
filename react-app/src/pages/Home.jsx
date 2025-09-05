import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTravel } from "../context/TravelContext";
import { exportCSV, exportPDF } from "../utils/exportUtils";
import "./Home.css";

export default function Home() {
  const { destinations, addDestination, deleteDestination, toggleCompleted } =
    useTravel();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", notes: "" });

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim()) return;
    addDestination(form);
    setForm({ name: "", notes: "" });
  }

  return (
    <main className="home">
      <header className="home__header">
        <h2>📍 My Destinations</h2>

        <form onSubmit={handleSubmit} className="home__form">
          <input
            type="text"
            className="input"
            placeholder="Destination name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            type="text"
            className="input"
            placeholder="Notes (optional)"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
          />
          <button type="submit" className="btn btn--primary">
            Add
          </button>
        </form>

        {destinations.length > 0 && (
          <div className="home__exports">
            <button
              className="btn btn--small"
              onClick={() => exportCSV(destinations, true)}
            >
              Export All (CSV)
            </button>
            <button
              className="btn btn--small"
              onClick={() => exportPDF(destinations, true)}
            >
              Export All (PDF)
            </button>
          </div>
        )}
      </header>

      {destinations.length === 0 ? (
        <p className="home__empty">No destinations yet. Add one above!</p>
      ) : (
        <div className="home__grid">
          {destinations.map((dest) => (
            <article key={dest.id} className="destination-card">
              <div
                className="destination-card__media"
                onClick={() => navigate(`/destination/${dest.id}`)}
              >
                {dest.coverImage ? (
                  <img src={dest.coverImage} alt={dest.name} />
                ) : (
                  <div className="destination-card__placeholder">📍</div>
                )}
              </div>

              <div className="destination-card__body">
                <h3
                  className={`destination-card__title ${
                    dest.completed ? "destination-card__title--completed" : ""
                  }`}
                  onClick={() => navigate(`/destination/${dest.id}`)}
                >
                  {dest.name}
                </h3>
                {dest.notes && (
                  <p className="destination-card__notes">{dest.notes}</p>
                )}

                <div className="destination-card__meta">
                  <span className="badge">
                    {dest.itinerary.length} Itinerary
                  </span>
                  <span className="badge">{dest.files.length} Files</span>
                </div>

                <div className="destination-card__actions">
                  <button
                    className="btn btn--small"
                    onClick={() => toggleCompleted(dest.id)}
                  >
                    {dest.completed ? "Undo" : "Complete"}
                  </button>
                  <button
                    className="btn btn--danger btn--small"
                    onClick={() => deleteDestination(dest.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
