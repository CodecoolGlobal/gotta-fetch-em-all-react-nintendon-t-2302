import { useEffect, useState } from "react";
import { fetchToState } from "../utils/utils";
import PokemonCard from "./PokemonCard";

const url = "https://pokeapi.co/api/v2/pokemon?offset=0&limit=151"
function Pokemons({ onSelectPokemon, url}) {

    const [pokemon, setPokemon] = useState(null)

    useEffect(() => {
        fetchToState(url, setPokemon)
    }, []);

    return <>{pokemon && (<div className="pokemon-grid">
            <PokemonCard
                key={pokemon.name}
                pokemon={pokemon}
                onSelect={onSelectPokemon} 
                />
        </div>)}</>
}

export default Pokemons;