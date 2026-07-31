import { useEffect, useState } from "react";
import { doCombatStep, getBattleStats, randomInRange } from "../utils/utils";
import BattleCard from "./BattleCard";
function PokemonBattle({battle, setBattle, usedPokemon, ownedPokemons, enemyPokemon, ownPokemon}){
    useEffect(() => {
        const id = setInterval(() => {
            const attackStrength = randomInRange(217, 255)
            setBattle(prev => {
                const next = prev.playerAttacking
                    ? {
                        ...prev,
                        enemy: doCombatStep(prev.own, prev.enemy, attackStrength),
                        playerAttacking: false,
                    }
                    : {
                        ...prev,
                        own: doCombatStep(prev.enemy, prev.own, attackStrength),
                        playerAttacking: true,
                    };

                if (next.own.currentHp === 0 || next.enemy.currentHp === 0) {
                    clearInterval(id);
                    if (next.own.currentHp) setBattle({...battle, state:"Win"})
                    else if (ownedPokemons.length === usedPokemon.length) setBattle({...battle, state:"Lose"})
                    else setBattle({...battle, own: next.own, enemy:next.enemy, state:"Found"})
                }
                return next;
            });
        }, 500);

        return () => clearInterval(id);
    }, []);

    return <section className="battle-arena">
    <BattleCard pokemonStats={battle.own} pokemon={ownPokemon} enemy={false} />
    <BattleCard pokemonStats={battle.enemy} pokemon={enemyPokemon} enemy={true}/>
    </section>
}
export default PokemonBattle