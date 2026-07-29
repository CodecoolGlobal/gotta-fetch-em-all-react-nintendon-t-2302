function LocationCard({ location, onSelect}){
    return (
        <button onClick={() => onSelect(location)}>
            {location.name}
        </button>
    );
}
export default LocationCard;
