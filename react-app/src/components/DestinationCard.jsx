import { Link } from "react-router-dom";
import "./DestinationCard.css";

function truncate(text = "", max = 100) {
  if (text.length <= max) return text;
  return text.slice(0, max).trim() + "…";
}

export default function DestinationCard({ destination, onDelete }) {
  const {
    id,
    name,
    notes,
    files = [],
    itinerary = [],
    coverImage,
  } = destination;

  const previewImage =
    coverImage ||
    (files.length > 0
      ? files[0]?.url
      : "https://via.placeholder.com/640x360?text=No+Image");

  return (
    <article className="destination-card">
      <div className="destination-card__media">
        <img src={previewImage} alt={`${name} preview`} loading="lazy" />
      </div>

      <div className="destination-card__body">
        <h3 className="destination-card__title">{name}</h3>
        <p className="destination-card__notes">{truncate(notes, 120)}</p>

        <div className="destination-card__meta">
          <span className="badge">{itinerary.length} Itinerary</span>
          <span className="badge">{files.length} Files</span>
        </div>

        <div className="destination-card__actions">
          <Link to={`/destination/${id}`} className="btn btn--primary">
            View
          </Link>
          <button
            type="button"
            className="btn btn--danger"
            onClick={() => onDelete?.(id)}
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}
