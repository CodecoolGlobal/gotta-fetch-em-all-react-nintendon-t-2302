import { useEffect, useState } from "react";
import { fetchToState } from "../utils/utils";
import LocationCard from "./LocationCard";
function Locations( {onSelectLocation, subLocations} ){
    
    const [availableLocations, setAvailableLocations] = useState(null);
    useEffect(() =>{
        if (subLocations){
            setAvailableLocations({locations: subLocations});
        }
        else{
            fetchToState("https://pokeapi.co/api/v2/region/1", setAvailableLocations)
            
        }
    }, [subLocations]);
    
    return <div>
        <h2>Choose a destination!</h2>
        {availableLocations ? (<div className="location-grid">{availableLocations.locations.length ? (availableLocations.locations.map(location =>
            <LocationCard key={location.url} location={location} onSelect={onSelectLocation}/>
        )) : (<h2>No areas found</h2>)}</div>) : (null)}
    </div>
    
}

export default Locations
