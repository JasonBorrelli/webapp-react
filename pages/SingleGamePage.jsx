import { useState } from "react"
import { useParams } from "react-router-dom"
import { backendAPI } from "../libs/var.js"
import { useEffect } from "react"
import { gameImages } from "../libs/gameImages.js"


export default function SingleGamePage() {
    const { id } = useParams()

    const [game, setGame] = useState(null)

    useEffect(() => {
        async function fetchGame() {
            const response = await fetch(`${backendAPI}games/${id}`)
            const data = await response.json()
            setGame(data)
        }    

        fetchGame()
    }, [id])
     
    return (
        <section>
            {game !== null && (
                <>
                   
                    {gameImages[game.id]}
                    <h1>{game.name} {id}</h1>
                    <p>
                        {game.price}
                    </p>
                    <p>
                        {game.category.name}
                    </p>
                    <p>
                        {game.description}
                    </p>
                </>
            )}
            
        </section> 
    )
}
