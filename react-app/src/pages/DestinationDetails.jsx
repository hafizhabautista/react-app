import { useParams, useNavigate } from "react-router-dom";
import { exportCSV, exportPDF } from "../utils/exportUtils";
import { useTravel } from "../context/TravelContext";
import { useState, useEffect } from "react";
import ItineraryList from "../components/ItineraryList";
import FileUploader from "../components/FileUploader";

import "./DestinationDetails.css";

export default function DestinationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    destinations,
    deleteDestination,
    addItinerary,
    removeItinerary,
    updateItinerary,
    addFile,
    removeFile,
    updateDestination,
    toggleCompleted,
  } = useTravel();

  const destination = destinations.find((d) => d.id === id);

  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState({
    name: destination?.name || "",
    notes: destination?.notes || "",
    coverImage: destination?.coverImage || "",
  });
  const [preview, setPreview] = useState(destination?.coverImage || "");

  useEffect(() => {
    if (destination) {
      setForm({
        name: destination.name,
        notes: destination.notes,
        coverImage: destination.coverImage,
      });
      setPreview(destination.coverImage);
    }
  }, [destination, isEditing]);

  if (!destination) {
    return (
      <main className="details">
        <p>Destination not found.</p>
      </main>
    );
  }

  function handleDelete() {
    deleteDestination(id);
    navigate("/");
  }

  function handleCoverUpload(e) {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
        setForm((prev) => ({ ...prev, coverImage: reader.result })); // store base64 string
      };
      reader.readAsDataURL(file);
    }
  }

  function handleSave(e) {
    e.preventDefault();
    updateDestination({ ...destination, ...form });
    setIsEditing(false);
  }

  return (
    <main className="details">
      <header className="details__header">
        <h2>
          {destination.name}{" "}
          {destination.completed && <span className="badge">✓ Completed</span>}
        </h2>
        <div className="details__actions">
          <button
            className="btn"
            onClick={() => toggleCompleted(destination.id)}
          >
            {destination.completed ? "Mark as Incomplete" : "Mark as Completed"}
          </button>
          <button className="btn btn--danger" onClick={handleDelete}>
            Delete Destination
          </button>
          <button className="btn" onClick={() => setIsEditing((p) => !p)}>
            {isEditing ? "Cancel" : "Edit"}
          </button>
          <button className="btn" onClick={() => exportCSV(destination)}>
            Export CSV
          </button>
          <button className="btn" onClick={() => exportPDF(destination)}>
            Export PDF
          </button>
        </div>
      </header>

      {isEditing ? (
        <form className="edit-form" onSubmit={handleSave}>
          <input
            className="input"
            type="text"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Destination Name"
          />
          <textarea
            className="input"
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            placeholder="Notes"
          />

          <label className="file-label">
            Upload Cover Image:
            <input
              type="file"
              accept="image/*"
              onChange={handleCoverUpload}
              className="file-input"
            />
          </label>

          {preview && (
            <img
              src={preview}
              alt="Cover Preview"
              className="details__cover-preview"
            />
          )}

          <button className="btn" type="submit">
            Save Changes
          </button>
        </form>
      ) : (
        <>
          {destination.coverImage && (
            <img
              src={destination.coverImage}
              alt={destination.name}
              className="details__cover"
            />
          )}
          {destination.notes && (
            <p className="details__notes">{destination.notes}</p>
          )}
        </>
      )}

      <ItineraryList
        items={destination.itinerary}
        onAddItem={(item) => addItinerary(destination.id, item)}
        onRemoveItem={(itemId) => removeItinerary(destination.id, itemId)}
        onUpdateItem={(itemId, updated) =>
          updateItinerary(destination.id, itemId, updated)
        }
      />

      <section className="details__files">
        <h3>Files</h3>
        <FileUploader onUpload={(file) => addFile(destination.id, file)} />

        {destination.files.length === 0 ? (
          <p className="itinerary__empty">No files uploaded yet.</p>
        ) : (
          <ul className="file-list">
            {destination.files.map((file) => (
              <li key={file.id} className="file-item">
                {file.type.startsWith("image/") ? (
                  <img src={file.url} alt={file.name} className="file-thumb" />
                ) : (
                  <span className="file-icon">📄</span>
                )}

                <a
                  href={file.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="file-link"
                >
                  {file.name}
                </a>

                <button
                  type="button"
                  className="btn btn--danger btn--small"
                  onClick={() => removeFile(destination.id, file.id)}
                >
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </main>
  );
}
