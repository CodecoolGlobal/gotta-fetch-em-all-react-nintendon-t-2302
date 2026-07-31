import "./PokemonCard.css";

function PokemonCard({ pokemon, onSelect }) {
  function handleClick() {
    onSelect(pokemon);
  }

  const imageUrl =
    pokemon.sprites?.other?.["official-artwork"]?.front_default ||
    pokemon.sprites?.front_default ||
    `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${pokemon.id}.png`;

  return (
    <button className="pokemon-card" onClick={handleClick} type="button">
      <img className="pokemon-card-image" src={imageUrl} alt={pokemon.name} />
      <span className="pokemon-card-name">{pokemon.name}</span>
    </button>
  );
}

export default PokemonCard;
