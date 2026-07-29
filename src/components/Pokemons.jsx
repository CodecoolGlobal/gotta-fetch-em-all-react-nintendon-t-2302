import { useEffect, useState } from "react";
import { fetchToState } from "../utils/utils";
function Pokemons(props) {

    const [wildPokemon, setWildPokemon] = useState({results:[]})

    useEffect(() => {
        fetchToState("https://pokeapi.co/api/v2/pokemon?offset=0&limit=151", setWildPokemon)
    }, [])
    return <div>
        <h2>Choose a starter Pokemon!</h2>
        <div>{wildPokemon.results.map((pokemon, index) =>
            <LocationCard key={index} pokemon={pokemon}/>
        )}</div>
    </div>
}

export default Pokemons