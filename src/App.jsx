import { useState } from "react";
import "./App.css";

import Locations from "./components/Locations";
import PokemonEncounter from "./components/PokemonEncounter";
import Pokemons from "./components/Pokemons";
import PokemonDetailsCard from "./components/PokemonDetailsCard";
import Pokedex from "./components/Pokedex";
import PokemonModal from "./components/PokemonModal";
import SelectStarterPokemon from "./components/SelectStarterPokemon";

import { calculateBattleRewards, fetchToState } from "./utils/utils";

function App() {
  const [currentLocation, setLocation] = useState({});
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [ownedPokemons, setOwnedPokemons] = useState([]);

  const [currentView, setCurrentView] = useState(null);
  const [pokedexPokemon, setPokedexPokemon] = useState(null);
  const [isPokemonModalOpen, setIsPokemonModalOpen] = useState(false);

  function handleLocationSelect(location) {
    fetchToState(location.url, setLocation);
  }

  function handlePokedexPokemonSelect(pokemonName) {
    const pokemonUrl = `https://pokeapi.co/api/v2/pokemon/${pokemonName}`;

    setIsPokemonModalOpen(false);
    fetchToState(pokemonUrl, setPokedexPokemon);
  }

  function catchPokemon(pokemon, level) {
    setOwnedPokemons([
      ...ownedPokemons,
      { ...pokemon, level: level, experience: 0 },
    ]);
  }

  function addBattleRewards(targetPokemon) {
    const updatedPokemon = calculateBattleRewards(targetPokemon);
    setOwnedPokemons(
      ownedPokemons.map((pokemon) =>
        pokemon === targetPokemon ? updatedPokemon : pokemon,
      ),
    );
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <h1 className="app-title">Gotta fetch 'Em All</h1>
        <p className="app-subtitle">
          Catch, battle, and explore the Kanto region.
        </p>
      </header>
      {ownedPokemons.length === 0
      ? (
        <SelectStarterPokemon
          onSelectPokemon={(pokemon) => catchPokemon(pokemon, 5)}
        />
      )
      :(<nav className="main-navigation">
        <button type="button" onClick={() => setCurrentView("locations")}>
          Locations
        </button>

        <button type="button" onClick={() => setCurrentView("pokedex")}>
          Pokédex
        </button>
      </nav>
      )}
      {currentView === "locations" && (
        <>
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
              <PokemonEncounter
                ownedPokemons={ownedPokemons}
                catchPokemon={catchPokemon}
                currentLocation={currentLocation}
                setLocation={setLocation}
                addBattleRewards={addBattleRewards}
              />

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
              currentLocation={currentLocation}
            />
          )}
        </>
      )}

      {currentView === "pokedex" && (
        <section>
          <Pokedex onSelectPokemon={handlePokedexPokemonSelect} />

          {pokedexPokemon && (
            <PokemonDetailsCard
              pokemon={pokedexPokemon}
              title="Pokédex Entry"
              onShowDetails={() => setIsPokemonModalOpen(true)}
            />
          )}

          {pokedexPokemon && isPokemonModalOpen && (
            <PokemonModal
              pokemon={pokedexPokemon}
              onClose={() => setIsPokemonModalOpen(false)}
            />
          )}
        </section>
      )}
    </main>
  );
}

export default App;
