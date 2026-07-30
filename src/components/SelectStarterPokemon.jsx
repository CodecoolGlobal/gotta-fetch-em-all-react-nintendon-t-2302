import { useEffect, useState } from "react";
import { fetchToState } from "../utils/utils";
import Pokemons from "./Pokemons";

function SelectStarterPokemon({onSelectPokemon}){
   const url1 = "https://pokeapi.co/api/v2/pokemon/bulbasaur";
   const url2 = "https://pokeapi.co/api/v2/pokemon/charmander";
   const url3 = "https://pokeapi.co/api/v2/pokemon/squirtle";
    
    return <>
    <h2>Choose a starter Pokemon!</h2>
    <div>
        <Pokemons onSelectPokemon={onSelectPokemon} url={url1} />
        <Pokemons onSelectPokemon={onSelectPokemon} url={url2} />
        <Pokemons onSelectPokemon={onSelectPokemon} url={url3} />
    </div>
    </>
}

export default SelectStarterPokemon;