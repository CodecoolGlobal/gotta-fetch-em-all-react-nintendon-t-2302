import { useEffect, useState } from "react";
import { fetchToState } from "../utils/utils";
import PokemonCard from "./PokemonCard";


function Pokemons({ onSelectPokemon}) {

    const [availablePokemons, setAvailablePokemons] = useState({results:[]})

    useEffect(() => {
        fetchToState("https://pokeapi.co/api/v2/pokemon?offset=0&limit=151", setAvailablePokemons)
    }, []);

    return <div>
        <h2>Choose a starter Pokemon!</h2>

        <div className="pokemon-grid">
            {availablePokemons.results.map(pokemon =>
            <PokemonCard
                key={pokemon.url}
                pokemon={pokemon}
                onSelect={onSelectPokemon} 
                />
        )}
        </div>
    </div>
}

export default Pokemons;