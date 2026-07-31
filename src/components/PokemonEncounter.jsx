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
      });
    }
  }, [selectedPokemon]);

  useEffect(() => {
    if (encounter) setBattle({ enemy: getBattleStats(encounter) });
  }, [encounter]);

  function endEncounter() {
    setEncounter(null);
    setLocation({});
    setUsedPokemon([]);
    setHasNoEncounter(false);
  }

  function selectNewPokemon() {
    setSelectedPokemon(null);
    setBattle({ enemy: battle.enemy });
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
  return (
    <>
      {encounter ? (
        <>
          {battle && battle.enemy && battle.own ? (
            <PokemonBattle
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
            />
          ) : (
            <>
              <h2>Encountered a {encounter.name}!</h2>
              <UsersPokemon
                ownedPokemons={ownedPokemons}
                setSelectedPokemon={setSelectedPokemon}
                setUsedPokemon={setUsedPokemon}
                usedPokemon={usedPokemon}
              />
            </>
          )}
        </>
      ) : null}
    </>
  );
}

export default PokemonEncounter;
