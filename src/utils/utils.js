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