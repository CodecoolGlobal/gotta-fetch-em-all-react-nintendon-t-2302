import "./PokemonDetailsCard.css";

function PokemonDetailsCard({ pokemon, title, onShowDetails }) {
  function getStat(statName) {
    return pokemon.stats.find((statInfo) => statInfo.stat.name === statName)
      ?.base_stat;
  }

  function getPokemonId() {
    return String(pokemon.id).padStart(3, "0");
  }

  const hp = getStat("hp");

  return (
    <section className="selected-pokemon-section">
      <h2>{title}</h2>

      <div className="selected-pokemon-card">
        <img
          className="selected-pokemon-image"
          src={
            pokemon.sprites.other["official-artwork"].front_default ||
            pokemon.sprites.front_default
          }
          alt={pokemon.name}
        />

        <p className="pokemon-number">No. {getPokemonId()}</p>

        <h3 className="selected-pokemon-name">{pokemon.name}</h3>

        <div className="pokemon-types">
          {pokemon.types.map((typeInfo) => (
            <span
              key={typeInfo.type.name}
              className={`pokemon-type pokemon-type-${typeInfo.type.name}`}
            >
              {typeInfo.type.name}
            </span>
          ))}
        </div>

        <div className="pokemon-hp">
          <div className="pokemon-hp-header">
            <span>HP</span>

            <strong>
              {hp} / {hp}
            </strong>
          </div>

          <div className="pokemon-hp-bar">
            <div className="pokemon-hp-fill"></div>
          </div>
        </div>

        <div className="pokemon-stats">
          <p>
            <span>Attack</span>
            <strong>{getStat("attack")}</strong>
          </p>

          <p>
            <span>Defense</span>
            <strong>{getStat("defense")}</strong>
          </p>

          <p>
            <span>Speed</span>
            <strong>{getStat("speed")}</strong>
          </p>
        </div>

        {onShowDetails && (
          <button
            className="pokemon-details-button"
            type="button"
            onClick={onShowDetails}
          >
            Details
          </button>
        )}
      </div>
    </section>
  );
}

export default PokemonDetailsCard;
