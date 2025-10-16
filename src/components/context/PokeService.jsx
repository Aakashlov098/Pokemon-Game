import axios from "axios"

export const fetchPokemon = async ()=>{
    let random = Math.floor(Math.random() * 249 + 1)
    let data = await axios(`https://pokeapi.co/api/v2/pokemon/${random}`)
    // console.log(data)
    // let data  = await response.json()    
    return{
        name : data.data.name,
        imageURL : data.data.sprites.other.dream_world.front_default,

    }
}
