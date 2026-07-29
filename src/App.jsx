import { useState } from "react";
import "./App.css";

import Locations from "./components/Locations";
import PokemonEncounter from "./components/PokemonEncounter";
import Pokemons from "./components/Pokemons";
import PokemonDetailsCard from "./components/PokemonDetailsCard";

import { fetchToState } from "./utils/utils";

function App() {
  const [currentLocation, setLocation] = useState({});
  const [selectedPokemon, setSelectedPokemon] = useState(null);

  function handleLocationSelect(location) {
    fetchToState(location.url, setLocation);
  }

  function handlePokemonSelect(pokemon) {
    fetchToState(pokemon.url, setSelectedPokemon);
  }

  return (
    <main>
      <h1 className="header">Gotta fetch 'Em All</h1>

      {currentLocation.names && (
        <h2>
          Current location:{" "}
          {
            currentLocation.names.find(
              (locationName) => locationName.language.name === "en",
            )?.name
          }
        </h2>
      )}

      {currentLocation.pokemon_encounters ? (
        <section>
          <PokemonEncounter currentLocation={currentLocation} />

          <Pokemons onSelectPokemon={handlePokemonSelect} />

          {selectedPokemon && (
            <PokemonDetailsCard
              pokemon={selectedPokemon}
              title="Selected Pokémon"
            />
          )}
        </section>
      ) : (
        <Locations
          onSelectLocation={handleLocationSelect}
          subLocations={currentLocation.areas}
        />
      )}
    </main>
  );
}

export default App;
