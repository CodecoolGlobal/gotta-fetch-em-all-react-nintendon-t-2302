import PokemonCard from "./PokemonCard"

function UsersPokemon({ownedPokemons, setSelectedPokemon, setUsedPokemon, usedPokemon}){
    return <>
        {ownedPokemons.filter(pokemon => !usedPokemon.includes(pokemon)).map(pokemon => 
            <PokemonCard key={pokemon.name} pokemon={pokemon} onSelect={() => {setSelectedPokemon(pokemon); setUsedPokemon([...usedPokemon, pokemon]);} }/>
        )}
    </>
}

export default UsersPokemon