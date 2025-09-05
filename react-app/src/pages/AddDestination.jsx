import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTravel } from "../context/TravelContext";
import "./AddDestination.css";

export default function AddDestination() {
  const { addDestination } = useTravel();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [notes, setNotes] = useState("");
  const [coverImage, setCoverImage] = useState("");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);

  const CLOUD_NAME = import.meta.env.VITE_CLOUDINARY_CLOUD_NAME;
  const UPLOAD_PRESET = import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET;

  async function handleFileChange(e) {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);
    setError(null);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", UPLOAD_PRESET);

    try {
      const res = await fetch(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/upload`,
        { method: "POST", body: formData }
      );
      const data = await res.json();

      if (data.secure_url) {
        setCoverImage(data.secure_url);
      } else {
        throw new Error("Upload failed");
      }
    } catch (err) {
      setError("Upload failed. Please try again.");
      console.error(err);
    } finally {
      setUploading(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim()) return;

    addDestination({
      name: name.trim(),
      notes: notes.trim(),
      coverImage: coverImage || "",
    });

    navigate("/");
  }

  return (
    <main className="add-destination">
      <h2>Add Destination</h2>

      <form className="add-destination__form" onSubmit={handleSubmit}>
        <label className="form-field">
          <span>Name *</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="input"
            placeholder="e.g., Kyoto, Japan"
          />
        </label>

        <label className="form-field">
          <span>Notes</span>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="input"
            placeholder="Why do you want to visit? Any plans?"
          />
        </label>

        <label className="form-field">
          <span>Upload Cover Image</span>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            disabled={uploading}
          />
        </label>

        {uploading && <p>Uploading...</p>}
        {error && <p className="error-text">{error}</p>}
        {coverImage && (
          <img
            src={coverImage}
            alt="Cover Preview"
            className="details__cover-preview"
          />
        )}

        <div className="form-actions">
          <button type="submit" className="btn btn--primary">
            Save
          </button>
          <button type="button" className="btn" onClick={() => navigate("/")}>
            Cancel
          </button>
        </div>
      </form>
    </main>
  );
}
