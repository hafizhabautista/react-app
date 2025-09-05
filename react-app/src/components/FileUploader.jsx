import { useState } from "react";
import "./FileUploader.css";

export default function FileUploader({ onUpload }) {
  const [dragging, setDragging] = useState(false);

  function handleFiles(files) {
    const uploaded = Array.from(files).map((file) => ({
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      name: file.name,
      type: file.type,
      url: URL.createObjectURL(file),
    }));
    uploaded.forEach((f) => onUpload(f));
  }

  function handleChange(e) {
    if (e.target.files) {
      handleFiles(e.target.files);
      e.target.value = "";
    }
  }

  function handleDrop(e) {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
      e.dataTransfer.clearData();
    }
  }

  return (
    <div
      className={`uploader ${dragging ? "uploader--dragging" : ""}`}
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
    >
      <label className="uploader__label">
        <span className="uploader__text">
          Drag & drop files here, or{" "}
          <span className="uploader__browse">browse</span>
        </span>
        <input
          type="file"
          multiple
          onChange={handleChange}
          className="uploader__input"
        />
      </label>
    </div>
  );
}
