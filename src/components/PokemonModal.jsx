import { useEffect, useState } from "react";

function PokemonModal({ pokemon, onClose }) {
  const [speciesData, setSpeciesData] = useState(null);
  const [evolutionData, setEvolutionData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [evolutionChain, setEvolutionChain] = useState([]);

  useEffect(() => {
    async function fetchAdditionalPokemonData() {
      try {
        setIsLoading(true);
        setErrorMessage("");

        const speciesResponse = await fetch(pokemon.species.url);

        if (!speciesResponse.ok) {
          throw new Error("Failed to load Pokémon species data.");
        }

        const species = await speciesResponse.json();
        setSpeciesData(species);

        const evolutionResponse = await fetch(
          species.evolution_chain.url,
        );

        if (!evolutionResponse.ok) {
          throw new Error("Failed to load evolution data.");
        }

        const evolution = await evolutionResponse.json();
        const formattedEvolutionChain = createEvolutionChain(evolution)

        setEvolutionChain(formattedEvolutionChain)

        setEvolutionData(evolution);
      } catch (error) {
        setErrorMessage(error.message);
      } finally {
        setIsLoading(false);
      }
    }

    fetchAdditionalPokemonData();
  }, [pokemon]);

  useEffect(() => {
    function handleEscapeKey(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    window.addEventListener("keydown", handleEscapeKey);

    return () => {
      window.removeEventListener("keydown", handleEscapeKey);
    };
  }, [onClose]);

  function formatName(name) {
    return name
      .split("-")
      .map(
        (word) =>
          word.charAt(0).toUpperCase() + word.slice(1),
      )
      .join(" ");
  }

  function formatPokemonNumber(id) {
    return String(id).padStart(3, "0");
  }

  function getEnglishDescription() {
    const englishDescription =
      speciesData.flavor_text_entries.find(
        (entry) => entry.language.name === "en",
      );

    return englishDescription
      ? englishDescription.flavor_text
          .replaceAll("\n", " ")
          .replaceAll("\f", " ")
      : "No description available.";
  }

  function getEvolutionNames(chain) {
    const evolutionNames = [];
    let currentEvolution = chain;

    while (currentEvolution) {
      evolutionNames.push(currentEvolution.species.name);

      currentEvolution =
        currentEvolution.evolves_to.length > 0
          ? currentEvolution.evolves_to[0]
          : null;
    }

    return evolutionNames;
  }

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  function createEvolutionChain(evolutionData) {
    const evolutionPokemon = []
    function collectPokemon(evolutionStage) {
        const pokemonUrlParts = evolutionStage.species.url
        .split("/")
        .filter(Boolean)
        const pokemonId = pokemonUrlParts[pokemonUrlParts.length-1]
        evolutionPokemon.push({
            id: pokemonId,
            name: evolutionStage.species.name,
            image: `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemonId}.png`,
        })

        evolutionStage.evolves_to.forEach((nextEvolutionStage) => {
            collectPokemon(nextEvolutionStage)
        })
    }
    collectPokemon(evolutionData.chain)
    return evolutionPokemon
  }

  const officialArtwork =
    pokemon.sprites.other["official-artwork"].front_default;

  const shinyArtwork =
    pokemon.sprites.other["official-artwork"].front_shiny;

  const evolutionNames = evolutionData
    ? getEvolutionNames(evolutionData.chain)
    : [];

  return (
    <div
      className="pokemon-modal-backdrop"
      onClick={handleBackdropClick}
    >
      <article className="pokemon-modal">
        <button
          className="pokemon-modal-close"
          type="button"
          onClick={onClose}
        >
          ×
        </button>

        <header className="pokemon-modal-header">
          <p>No. {formatPokemonNumber(pokemon.id)}</p>

          <h2>{formatName(pokemon.name)}</h2>
        </header>

        {isLoading && <p>Loading Pokémon details...</p>}

        {errorMessage && <p>{errorMessage}</p>}

        {!isLoading && !errorMessage && (
          <div className="pokemon-modal-content">
            <section className="pokemon-modal-images">
              <div>
                <h3>Normal</h3>

                <img
                  src={officialArtwork}
                  alt={pokemon.name}
                />
              </div>

              {shinyArtwork && (
                <div>
                  <h3>Shiny</h3>

                  <img
                    src={shinyArtwork}
                    alt={`Shiny ${pokemon.name}`}
                  />
                </div>
              )}
            </section>

            <section>
              <h3>Description</h3>
              <p>{getEnglishDescription()}</p>
            </section>

            <section>
              <h3>Types</h3>

              <ul>
                {pokemon.types.map((typeInfo) => (
                  <li key={typeInfo.type.name}>
                    {formatName(typeInfo.type.name)}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3>Basic information</h3>

              <p>
                <strong>Height:</strong> {pokemon.height / 10} m
              </p>

              <p>
                <strong>Weight:</strong> {pokemon.weight / 10} kg
              </p>

              <p>
                <strong>Base experience:</strong>{" "}
                {pokemon.base_experience}
              </p>

              <p>
                <strong>Capture rate:</strong>{" "}
                {speciesData.capture_rate}
              </p>

              <p>
                <strong>Habitat:</strong>{" "}
                {speciesData.habitat
                  ? formatName(speciesData.habitat.name)
                  : "Unknown"}
              </p>

              <p>
                <strong>Growth rate:</strong>{" "}
                {formatName(speciesData.growth_rate.name)}
              </p>
            </section>

            <section>
              <h3>Abilities</h3>

              <ul>
                {pokemon.abilities.map((abilityInfo) => (
                  <li key={abilityInfo.ability.name}>
                    {formatName(abilityInfo.ability.name)}
                    {abilityInfo.is_hidden
                      ? " — Hidden ability"
                      : ""}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3>Base stats</h3>

              <ul>
                {pokemon.stats.map((statInfo) => (
                  <li key={statInfo.stat.name}>
                    {formatName(statInfo.stat.name)}:{" "}
                    {statInfo.base_stat}
                  </li>
                ))}
              </ul>
            </section>

            <section className="pokemon-modal-evolution-section">
              <h3>Evolution chain</h3>

              <div className="pokemon-evolution-chain">
                {evolutionChain.map((evolutionPokemon, index) => (
                    <div
                    className="pokemon-evolution-stage-wrapper"
                    key={evolutionPokemon.id}>
                        <div className="pokemon-evolution-stage">
                            <img 
                            src={evolutionPokemon.image} 
                            alt={evolutionPokemon.name} 
                            />

                            <span className="pokemon-evolution-number">
                                No. {String(evolutionPokemon.id).padStart(3, "0")}
                            </span>

                            <strong>{evolutionPokemon.name}</strong>
                        </div>

                        {index < evolutionChain.length - 1 && (
                            <span className="pokemon-evolution-arrow">→</span>
                        )}
                    </div>
                ))}
              </div>
            </section>

            <section>
              <h3>Moves</h3>

              <p>{pokemon.moves.length} available moves</p>

              <div className="pokemon-modal-moves">
                {pokemon.moves.map((moveInfo) => (
                  <span key={moveInfo.move.name}>
                    {formatName(moveInfo.move.name)}
                  </span>
                ))}
              </div>
            </section>
          </div>
        )}
      </article>
    </div>
  );
}

export default PokemonModal;