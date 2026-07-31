import "./LocationCard.css";

function LocationCard({ location, onSelect }) {
  return (
    <button className="location-card" onClick={() => onSelect(location)}>
      {location.name}
    </button>
  );
}

export default LocationCard;
