import { useEffect, useState } from "react";
import { fetchToState } from "../utils/utils";
import Pokemons from "./Pokemons";

function SelectStarterPokemon({ onSelectPokemon }) {
  const url1 = "https://pokeapi.co/api/v2/pokemon/bulbasaur";
  const url2 = "https://pokeapi.co/api/v2/pokemon/charmander";
  const url3 = "https://pokeapi.co/api/v2/pokemon/squirtle";

  return (
    <section className="starter-section">
      <h2 className="view-heading">Choose a starter Pokémon!</h2>
      <div className="starter-grid">
        <Pokemons onSelectPokemon={onSelectPokemon} url={url1} />
        <Pokemons onSelectPokemon={onSelectPokemon} url={url2} />
        <Pokemons onSelectPokemon={onSelectPokemon} url={url3} />
      </div>
    </section>
  );
}

export default SelectStarterPokemon;
