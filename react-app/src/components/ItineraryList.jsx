import { useState } from "react";
import "./ItineraryList.css";

export default function ItineraryList({
  items,
  onAddItem,
  onRemoveItem,
  onUpdateItem,
}) {
  const [newItem, setNewItem] = useState({
    title: "",
    date: "",
    notes: "",
  });

  function handleSubmit(e) {
    e.preventDefault();
    if (!newItem.title.trim()) return;

    const item = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      ...newItem,
    };

    onAddItem(item);

    setNewItem({ title: "", date: "", notes: "" });
  }

  function handleUpdate(id, field, value) {
    onUpdateItem(id, { [field]: value });
  }

  const grouped = items.reduce((acc, item) => {
    const key = item.date || "No Date";
    if (!acc[key]) acc[key] = [];
    acc[key].push(item);
    return acc;
  }, {});

  const sortedDates = Object.keys(grouped).sort((a, b) => {
    if (a === "No Date") return 1;
    if (b === "No Date") return -1;
    return new Date(a) - new Date(b);
  });

  return (
    <section className="itinerary">
      <h3>Itinerary</h3>

      <form className="itinerary__form" onSubmit={handleSubmit}>
        <input
          className="input"
          type="text"
          placeholder="Activity / Plan"
          value={newItem.title}
          onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
        />
        <input
          className="input"
          type="date"
          value={newItem.date}
          onChange={(e) => setNewItem({ ...newItem, date: e.target.value })}
        />
        <input
          className="input"
          type="text"
          placeholder="Notes (optional)"
          value={newItem.notes}
          onChange={(e) => setNewItem({ ...newItem, notes: e.target.value })}
        />
        <button className="btn" type="submit">
          Add
        </button>
      </form>

      {items.length === 0 ? (
        <p className="itinerary__empty">No itinerary items yet.</p>
      ) : (
        <div className="itinerary__groups">
          {sortedDates.map((date) => (
            <div key={date} className="itinerary__group">
              <h4 className="itinerary__date">
                {date === "No Date"
                  ? "Unscheduled"
                  : new Date(date).toDateString()}
              </h4>
              <ul className="itinerary__list">
                {grouped[date].map((item) => (
                  <li key={item.id} className="itinerary__item">
                    <input
                      type="text"
                      className="itinerary__input"
                      value={item.title}
                      onChange={(e) =>
                        handleUpdate(item.id, "title", e.target.value)
                      }
                    />
                    <input
                      type="text"
                      className="itinerary__input"
                      value={item.notes}
                      placeholder="Notes"
                      onChange={(e) =>
                        handleUpdate(item.id, "notes", e.target.value)
                      }
                    />
                    <button
                      type="button"
                      className="btn btn--danger btn--small"
                      onClick={() => onRemoveItem(item.id)}
                    >
                      Remove
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
