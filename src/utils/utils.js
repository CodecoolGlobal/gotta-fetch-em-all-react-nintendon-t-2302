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

export async function fetchData(url) {
    try {
        const response = await fetch(url)
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }
        const result = await response.json()
        return result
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
    if (!possibleEncounters.length) return null
    const randomIndex = Math.floor(Math.random() * possibleEncounters.length);
    return possibleEncounters[randomIndex]
}

export function doCombatStep(attacker, defender){
    const attackStrength = randomInRange(217, 255)
    const damage = Math.floor(((((2/5+2)*attacker.attack*60/defender.defense)/50)+2)*attackStrength/255);
    return {...defender, currentHp: Math.max(0, defender.currentHp - damage)}
}

function calculateStat(level, baseStat){
    return Math.floor(((2 * baseStat) * level) / 100) + 5
}

function calculateMaxHP(level, baseStat){
    return Math.floor((2 * baseStat * level) / 100) + level + 10
}

export function getBattleStats(pokemon) {
    console.log(pokemon.stats);
    const stats = pokemon.stats.reduce((acc, { stat, base_stat }) => {
        acc[stat.name] = stat.name === "hp" ? calculateMaxHP(pokemon.level, base_stat) : calculateStat(pokemon.level, base_stat);
        return acc;
    }, {});
    console.log(stats)
    return {
        ...stats,
        currentHp: stats.hp,
        level: pokemon.level
    };
}

export function calculateBattleRewards(ownPokemon){
    if (ownPokemon.experience === 3) return {...ownPokemon, level:ownPokemon.level + 1, experience: 0};
    return {...ownPokemon, experience: ownPokemon.experience + 1};
}

export function randomInRange(min, max){
    return Math.floor(Math.random() * (max - min + 1) + min);
}

export async function createEncounter(rawEncounter, version){
    const versionEncounters = rawEncounter.version_details.find(encounter => encounter.version.name.includes(version)).encounter_details;
    const specificEncounter = versionEncounters[randomInRange(0,versionEncounters.length - 1)];
    const enemyLevel = randomInRange(specificEncounter.min_level, specificEncounter.max_level);
    return {...await fetchData(rawEncounter.pokemon.url), level:enemyLevel};

}