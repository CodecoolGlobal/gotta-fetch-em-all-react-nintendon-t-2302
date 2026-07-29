function BattleCard({pokemonStats, pokemonImage, pokemonName}){
    return <>
    <div>
        <img src={pokemonImage}></img>
        <h2>{pokemonName}</h2>
        <h2>HP: {pokemonStats.currentHp}</h2>
    </div>
    </>
}

export default BattleCard;