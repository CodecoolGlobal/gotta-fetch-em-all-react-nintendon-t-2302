function BattleCard({pokemonStats, pokemon, enemy}){
    const pokemonImage = enemy ? pokemon.sprites.front_default : pokemon.sprites.back_default;
     return <div className={`battle-card ${enemy ? "battle-card--enemy" : "battle-card--player"}`}>
        <img className="battle-card-image" src={pokemonImage} alt={pokemon.name} />
        <h2>{pokemon.name}</h2>
        <h2>Level: {pokemon.level}</h2>
        <div>HP: {pokemonStats.currentHp}/{pokemonStats.hp}</div>
        <progress max={pokemonStats.hp} value={pokemonStats.currentHp}></progress>
    </div>
}

export default BattleCard;