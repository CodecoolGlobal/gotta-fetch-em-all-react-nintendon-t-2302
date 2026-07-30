import { useEffect, useState } from "react";
import { doCombatStep, getBattleStats } from "../utils/utils";
import BattleCard from "./BattleCard";
function PokemonBattle({battle, setBattle, usedPokemon, endEncounter, selectNewPokemon, catchPokemon, ownedPokemons, enemyPokemon, ownPokemon, addBattleRewards}){
    useEffect(() => {
        const id = setInterval(() => {
            setBattle(prev => {
                const next = prev.playerAttacking
                    ? {
                        ...prev,
                        enemy: doCombatStep(prev.own, prev.enemy),
                        playerAttacking: false,
                    }
                    : {
                        ...prev,
                        own: doCombatStep(prev.enemy, prev.own),
                        playerAttacking: true,
                    };

                if (next.own.currentHp <= 0 || next.enemy.currentHp <= 0) {
                    clearInterval(id);
                }
                return next;
            });
        }, 500);

        return () => clearInterval(id);
    }, []);

    return <>{(battle.enemy.currentHp > 0 && battle.own.currentHp > 0)
    ? (<>
    <BattleCard pokemonStats={battle.enemy} pokemon={enemyPokemon} enemy={true}/>
    <BattleCard pokemonStats={battle.own} pokemon={ownPokemon} enemy={false} />
    </>)
    : (battle.enemy.currentHp === 0
        ? (<>
          <h2>Victory!</h2>
          <button onClick={() => {addBattleRewards(ownPokemon); catchPokemon(enemyPokemon, enemyPokemon.level); endEncounter()}}>Capture</button>
          <button onClick={() => {addBattleRewards(ownPokemon); endEncounter()}}>Release</button></>)
        : (<>
          <h2>You lose!</h2>
          {usedPokemon.length !== ownedPokemons.length && (<button onClick={selectNewPokemon}>Select next pokemon</button>)}
          <button onClick={() => endEncounter()}>Leave</button>
        </>)
    )}</>;    
}
export default PokemonBattle