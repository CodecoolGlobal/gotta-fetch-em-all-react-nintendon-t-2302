import PokemonCard from "./PokemonCard"

function UsersPokemon({ownedPokemons, setSelectedPokemon, setUsedPokemon, usedPokemon}){
    return <>
        {ownedPokemons.filter((pokemon, index) => !usedPokemon.includes(pokemon)).map(pokemon => 
            <PokemonCard key={index} pokemon={pokemon} onSelect={() => {setSelectedPokemon(pokemon); setUsedPokemon([...usedPokemon, pokemon]);} }/>
        )}
    </>
}

export default UsersPokemon