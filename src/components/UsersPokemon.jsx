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
    </>
  );
}

export default UsersPokemon;
