import { useEffect, useState } from "react";
import "./Pokedex.css";

const POKEDEX_URL = "https://pokeapi.co/api/v2/pokedex/2";

function Pokedex({ onSelectPokemon }) {
  const [pokedexEntries, setPokedexEntries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    async function fetchPokedex() {
      try {
        setIsLoading(true);
        setErrorMessage("");

        const response = await fetch(POKEDEX_URL);

        if (!response.ok) {
          throw new Error("Failed to load the Pokédex.");
        }

        const pokedexData = await response.json();

        setPokedexEntries(pokedexData.pokemon_entries);
      } catch (error) {
        setErrorMessage(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    fetchPokedex();
  }, []);

  function formatPokedexNumber(entryNumber) {
    return String(entryNumber).padStart(3, "0");
  }

  function createPokemonImageUrl(entryNumber) {
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${entryNumber}.png`;
  }

  if (isLoading) {
    return <p>Loading Pokédex...</p>;
  }

  if (errorMessage) {
    return <p>{errorMessage}</p>;
  }

  return (
    <section className="pokedex">
      <h2 className="pokedex-title">Kanto Pokédex</h2>

      <div className="pokedex-list">
        {pokedexEntries.map((entry) => (
          <button
            className="pokedex-entry"
            key={entry.entry_number}
            type="button"
            onClick={() => onSelectPokemon(entry.pokemon_species.name)}
          >
            <span className="pokedex-number">
              No. {formatPokedexNumber(entry.entry_number)}
            </span>

            <img
              className="pokedex-image"
              src={createPokemonImageUrl(entry.entry_number)}
              alt={entry.pokemon_species.name}
            />

            <strong className="pokedex-name">
              {entry.pokemon_species.name}
            </strong>
          </button>
        ))}
      </div>
    </section>
  );
}

export default Pokedex;
