import { use, useEffect, useState } from "react";
import {
  createEncounter,
  fetchToState,
  getBattleStats,
  getRandomEncounter,
  randomInRange,
} from "../utils/utils";
import UsersPokemon from "./UsersPokemon";
import PokemonBattle from "./PokemonBattle";

function PokemonEncounter({
  ownedPokemons,
  currentLocation,
  setLocation,
  catchPokemon,
  addBattleRewards,
}) {
  const [encounter, setEncounter] = useState(null);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [usedPokemon, setUsedPokemon] = useState([]);
  const [battle, setBattle] = useState(null);
  const [hasNoEncounter, setHasNoEncounter] = useState(false);

  useEffect(() => {
    if (encounter && selectedPokemon) {
      setBattle({
        ...battle,
        own: getBattleStats(selectedPokemon),
        playerAttacking: true,
        state:"Ongoing"
      });
    }
  }, [selectedPokemon]);

  useEffect(() => {
    console.log("new enemy")
    if (encounter) setBattle({ enemy: getBattleStats(encounter), state:"Found"});
  }, [encounter]);

  function endEncounter() {
    setEncounter(null);
    setLocation({});
    setUsedPokemon([]);
    setHasNoEncounter(false);
  }

  function selectNewPokemon() {
    setSelectedPokemon(null);
    setBattle({...battle, enemy: battle.enemy, state:"Found" });
  }

  useEffect(() => {
    const rollEncounter = async () => {
      const randomEncounter = getRandomEncounter(currentLocation, "red");
      if (randomEncounter) {
        setEncounter(await createEncounter(randomEncounter, "red"));
      } else {
        setHasNoEncounter(true);
      }
    };
    rollEncounter();
  }, [currentLocation]);

  if (hasNoEncounter) {
    return (
      <section className="encounter-state">
        <p>This location doesn't seem to have any pokémon</p>
        <button type="button" onClick={endEncounter}>
          Return to Locations
        </button>
      </section>
    );
  }
  if (!encounter || !battle) return <></>
  switch (battle.state){
    case "Ongoing":
      return <PokemonBattle
              ownedPokemons={ownedPokemons}
              usedPokemon={usedPokemon}
              battle={battle}
              setBattle={setBattle}
              ownPokemon={selectedPokemon}
              enemyPokemon={encounter}
            />
    case "Found":
      return <>
              <h2>Encountered a {encounter.name}!</h2>
              <UsersPokemon
                ownedPokemons={ownedPokemons}
                setSelectedPokemon={setSelectedPokemon}
                setUsedPokemon={setUsedPokemon}
                usedPokemon={usedPokemon}
              />
            </>
    case "Win":
      return <>
          <h2>Victory!</h2>
          <button onClick={() => {addBattleRewards(selectedPokemon); catchPokemon(encounter, encounter.level); endEncounter()}}>Capture</button>
          <button onClick={() => {addBattleRewards(selectedPokemon); endEncounter()}}>Release</button>
          </>
    case "Lose":
      return <>
          <h2>You lose!</h2>
          {usedPokemon.length !== ownedPokemons.length && (<button onClick={selectNewPokemon}>Select next pokemon</button>)}
          <button onClick={() => endEncounter()}>Leave</button>
        </>
    default:
      return <></>
  }
}

export default PokemonEncounter;
