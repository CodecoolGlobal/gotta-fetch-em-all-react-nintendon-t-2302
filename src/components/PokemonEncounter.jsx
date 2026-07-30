import { use, useEffect, useState } from "react";
import { createEncounter, fetchToState, getBattleStats, getRandomEncounter, randomInRange } from "../utils/utils"
import UsersPokemon from "./UsersPokemon";
import PokemonBattle from "./PokemonBattle";

function PokemonEncounter({ownedPokemons, currentLocation, setLocation, catchPokemon, addBattleRewards}){

    const [encounter, setEncounter] = useState(null);
    const [selectedPokemon, setSelectedPokemon] = useState(null);
    const [usedPokemon, setUsedPokemon] = useState([]);
    const [battle, setBattle] = useState(null);

    useEffect(() => {
      if (encounter && selectedPokemon) {
          setBattle({
              ...battle,
              own: getBattleStats(selectedPokemon),
              playerAttacking: true,
          });
      }
    }, [selectedPokemon]);

    useEffect(() =>{
      if (encounter) setBattle({ enemy:getBattleStats(encounter) })
    }, [encounter])

    function endEncounter(){
        setEncounter(null);
        setLocation({});
        setUsedPokemon([]);
    }

    function selectNewPokemon(){
      setSelectedPokemon(null);
      setBattle({enemy: battle.enemy})
    }

    useEffect(() =>{
      const rollEncounter = async () => {
        const randomEncounter = getRandomEncounter(currentLocation, "red")
        if (randomEncounter){
          setEncounter(await createEncounter(randomEncounter, "red"));
        };
      }
      rollEncounter();
    }
    ,[currentLocation])

    return <>
    {encounter
    ? (
        <>
        {battle && battle.enemy && battle.own
        ? (<PokemonBattle 
            ownedPokemons={ownedPokemons}
            selectNewPokemon={selectNewPokemon}
            catchPokemon={catchPokemon}
            endEncounter={endEncounter}
            usedPokemon={usedPokemon}
            battle={battle}
            setBattle={setBattle}
            ownPokemon={selectedPokemon}
            enemyPokemon={encounter}
            addBattleRewards={addBattleRewards}
          />)
        : (<UsersPokemon ownedPokemons={ownedPokemons} setSelectedPokemon={setSelectedPokemon} setUsedPokemon={setUsedPokemon} usedPokemon={usedPokemon}/>)
        }
        </>
    )
    : (null)}
    </>
}


export default PokemonEncounter