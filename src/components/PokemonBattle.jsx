import { useEffect, useState } from "react";
import { doCombatStep } from "../utils/utils";
import BattleCard from "./BattleCard";
function PokemonBattle({ownPokemonStats, enemyPokemonStats, ownPokemonImage, enemyPokemonImage}){

    const [battle, setBattle] = useState({
    own: ownPokemonStats,
    enemy: enemyPokemonStats,
    playerAttacking: true,
    });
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

    return<>
    <BattleCard pokemonStats={battle.enemy} pokemonImage={enemyPokemonImage} pokemonName={"Enemy"} />
    <BattleCard pokemonStats={battle.own} pokemonImage={ownPokemonImage} pokemonName={"Me"} />
    </>
}
export default PokemonBattle