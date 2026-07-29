import { useEffect, useState } from "react";
import { fetchToState, getRandomEncounter } from "../utils/utils"

function PokemonEncounter({currentLocation}){

    const [encounter, setEncounter] = useState(null)
    useEffect(() =>{
        fetchToState(getRandomEncounter(currentLocation, "red").url, setEncounter);        
    }
    ,[])

    return <>
    {encounter ? (<h1>{encounter.name}</h1>) : (null)}
    </>
}

export default PokemonEncounter