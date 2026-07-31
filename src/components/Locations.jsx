import { useEffect, useState } from "react";
import { fetchToState } from "../utils/utils";
import LocationCard from "./LocationCard";
function Locations( {onSelectLocation, currentLocation} ){
    
    const [availableLocations, setAvailableLocations] = useState(null);
    useEffect(() =>{
        if (currentLocation.areas){
            setAvailableLocations({locations: currentLocation.areas});
        }
        else{
            fetchToState("https://pokeapi.co/api/v2/region/1", setAvailableLocations)
            
        }
    }, [currentLocation]);
    
    function goBack(){
        if (currentLocation.location){
            onSelectLocation(currentLocation.location)
        }
        else{
            onSelectLocation(currentLocation.region)
        }
    }

    return <div>
        <h2>Choose a destination!</h2>
        {availableLocations
        ? (<div className="location-grid">{availableLocations.locations.length
            ? (availableLocations.locations.map(location =>
            <LocationCard key={location.url} location={location} onSelect={onSelectLocation}/>
            ))
            : (<h2>No areas found</h2>)}</div>)
        : (null)}
        {currentLocation.name && !currentLocation.locations
        ? (<LocationCard location={{"name":"Back"}} onSelect={goBack}/>)
        : (null)}
    </div>
    
}

export default Locations
