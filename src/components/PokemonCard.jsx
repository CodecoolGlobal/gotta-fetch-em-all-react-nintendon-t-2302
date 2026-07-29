function PokemonCard({ pokemon, onSelect}){
    return (
        <div onClick={() => onSelect(location)}>
            {pokemon.name}
        </div>
    );
}
export default PokemonCard;
