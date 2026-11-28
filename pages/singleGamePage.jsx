import { useParams } from "react-router"

export default function SingleGamePage() {
    const { id } = useParams
     
    return (
        <section>
            <h1>Game {id}</h1>
        </section> 
  )
}
