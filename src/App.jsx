import { useEffect, useState } from 'react'
import Locations from "./components/Locations";
import { fetchToState } from './utils/utils';
import PokemonEncounter from './components/PokemonEncounter';

function App() {

  const [currentLocation, setLocation] = useState({})


  function handleLocationSelect(location){
    fetchToState(location.url, setLocation);
  }
  return (
    <main>
      <h1 className='header'>Gotta fetch 'Em All</h1>
      {currentLocation.names ? (<h2>Current location: {currentLocation.names.find(loc => loc.language.name === "en").name}</h2>) : (null)}
      {(currentLocation && currentLocation.pokemon_encounters)
       ? (<PokemonEncounter currentLocation={currentLocation}/>)
       : (<Locations onSelectLocation={handleLocationSelect} subLocations={currentLocation.areas}/>
      )}
    </main>
  );
}

export default App

