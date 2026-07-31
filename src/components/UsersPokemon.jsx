import PokemonCard from "./PokemonCard";

function UsersPokemon({
  ownedPokemons,
  setSelectedPokemon,
  setUsedPokemon,
  usedPokemon,
}) {
  const availablePokemon = ownedPokemons.filter(
    (pokemon) => !usedPokemon.includes(pokemon),
  );

  return (
    <>
      <h2>Choose your Pokémon</h2>

       <div className="team-grid">
        {availablePokemon.map((pokemon) => (
          <PokemonCard
            key={`${pokemon.id}-${pokemon.level}`}
            pokemon={pokemon}
            onSelect={() => {
              setSelectedPokemon(pokemon);
              setUsedPokemon([...usedPokemon, pokemon]);
            }}
          />
        ))}
      </div>
    </>
  );
}

export default UsersPokemon;
