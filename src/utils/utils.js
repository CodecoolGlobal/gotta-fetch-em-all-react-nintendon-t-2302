export async function fetchToState(url, setterFunction) {
    try {
        const response = await fetch(url)
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        const result = await response.json()
        setterFunction(result)
    } catch (error) {
        console.error(error.message)
    }
}

export function getRandomEncounter(location, version){
    const possibleEncounters = location.pokemon_encounters.filter(encounter => {
        for (let versionDetail of encounter.version_details){
            if (versionDetail.version.name.includes(version)) return true
        }
        return false
    });
    const randomIndex = Math.floor(Math.random() * possibleEncounters.length);
    return possibleEncounters[randomIndex].pokemon
}

export function doCombatStep(attacker, defender){
    const attackStrength = Math.floor(Math.random() * 39 + 217)
    const damage = Math.floor(((((2/5+2)*attacker.attack*60/defender.defense)/50)+2)*attackStrength/255);
    return {...defender, currentHp: Math.max(0, defender.currentHp - damage)}
}

export function getBattleStats(pokemon) {
    const stats = pokemon.stats.reduce((acc, { stat, base_stat }) => {
        acc[stat.name] = base_stat;
        return acc;
    }, {});

    return {
        ...stats,
        currentHp: stats.hp,
    };
}