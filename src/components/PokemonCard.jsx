function PokemonCard({ pokemon, onSelect}){
    
function handleClick() {
    onSelect(pokemon);
}

    return (
        <button
            className="pokemon-card"
            onClick={handleClick}
        >
            {pokemon.name}
        </button>
    );
 
}
export default PokemonCard;