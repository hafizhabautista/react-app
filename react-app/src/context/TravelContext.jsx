import { createContext, useContext, useReducer, useEffect } from "react";

const TravelContext = createContext();
const STORAGE_KEY = "travel_destinations";

function reducer(state, action) {
  switch (action.type) {
    case "ADD_DESTINATION":
      return [...state, action.payload];

    case "UPDATE_DESTINATION":
      return state.map((d) =>
        d.id === action.payload.id ? action.payload : d
      );

    case "DELETE_DESTINATION":
      return state.filter((d) => d.id !== action.payload);

    case "TOGGLE_COMPLETED":
      return state.map((d) =>
        d.id === action.payload ? { ...d, completed: !d.completed } : d
      );

    case "ADD_ITINERARY":
      return state.map((d) =>
        d.id === action.payload.destinationId
          ? { ...d, itinerary: [...d.itinerary, action.payload.item] }
          : d
      );

    case "REMOVE_ITINERARY":
      return state.map((d) =>
        d.id === action.payload.destinationId
          ? {
              ...d,
              itinerary: d.itinerary.filter(
                (i) => i.id !== action.payload.itemId
              ),
            }
          : d
      );

    case "UPDATE_ITINERARY":
      return state.map((d) =>
        d.id === action.payload.destinationId
          ? {
              ...d,
              itinerary: d.itinerary.map((i) =>
                i.id === action.payload.itemId
                  ? { ...i, ...action.payload.updated }
                  : i
              ),
            }
          : d
      );

    case "ADD_FILE":
      return state.map((d) =>
        d.id === action.payload.destinationId
          ? { ...d, files: [...d.files, action.payload.file] }
          : d
      );

    case "REMOVE_FILE":
      return state.map((d) =>
        d.id === action.payload.destinationId
          ? {
              ...d,
              files: d.files.filter((f) => f.id !== action.payload.fileId),
            }
          : d
      );

    default:
      return state;
  }
}

export function TravelProvider({ children }) {
  const saved = localStorage.getItem(STORAGE_KEY);
  const initialState = saved ? JSON.parse(saved) : [];

  const [destinations, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(destinations));
  }, [destinations]);

  function addDestination(data) {
    const newDest = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      name: data.name,
      notes: data.notes || "",
      itinerary: [],
      files: [],
      coverImage: data.coverImage || "",
      completed: false,
    };
    dispatch({ type: "ADD_DESTINATION", payload: newDest });
  }

  function updateDestination(dest) {
    dispatch({ type: "UPDATE_DESTINATION", payload: dest });
  }

  function deleteDestination(id) {
    dispatch({ type: "DELETE_DESTINATION", payload: id });
  }

  function toggleCompleted(id) {
    dispatch({ type: "TOGGLE_COMPLETED", payload: id });
  }

  function addItinerary(destinationId, item) {
    dispatch({ type: "ADD_ITINERARY", payload: { destinationId, item } });
  }

  function removeItinerary(destinationId, itemId) {
    dispatch({ type: "REMOVE_ITINERARY", payload: { destinationId, itemId } });
  }

  function updateItinerary(destinationId, itemId, updated) {
    dispatch({
      type: "UPDATE_ITINERARY",
      payload: { destinationId, itemId, updated },
    });
  }

  function addFile(destinationId, file) {
    dispatch({ type: "ADD_FILE", payload: { destinationId, file } });
  }

  function removeFile(destinationId, fileId) {
    dispatch({ type: "REMOVE_FILE", payload: { destinationId, fileId } });
  }

  return (
    <TravelContext.Provider
      value={{
        destinations,
        addDestination,
        updateDestination,
        deleteDestination,
        toggleCompleted,
        addItinerary,
        removeItinerary,
        updateItinerary,
        addFile,
        removeFile,
      }}
    >
      {children}
    </TravelContext.Provider>
  );
}

export function useTravel() {
  return useContext(TravelContext);
}
