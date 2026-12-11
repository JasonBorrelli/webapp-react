import { Trash } from "lucide-react";
import { backendAPI } from "../../libs/var.js";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import { useAuth0 } from "@auth0/auth0-react";


export default function DeleteGame({ id }) {  
   const navigate = useNavigate()
   const { getAccessTokenSilently } = useAuth0();

   async  function handleDelete(e) {
        e.preventDefault();

      
      const hasAccepted = confirm("Sei sicuro di voler eliminare il gioco?"); 
      console.log(hasAccepted)
      if(!hasAccepted) return

      try {
        const token = await getAccessTokenSilently()
        const response = await fetch(`${backendAPI}games/${id}`, 
        {     
          method: "DELETE",
          headers: {
            authorization: `Bearer ${token}`,        
        }
      })

          if (!response.ok) {
            if (response.status === 404) {
              throw new Error('Gioco non trovato');      
          } else if (response.status === 401) {
              throw new Error('Richiesta non autorizzata'); 
          } else {
              throw new Error('Operazone non riuscita, riprova più tardi');      
          }
        }
            navigate ('/games')
            toast.success('Gioco eliminato con successo');
          
        } catch (error) { 
            toast.error(error.message || 'Errore durante l\'eliminazione del gioco');
      }
    }



  return (
    <form onSubmit= {handleDelete}>
        <button  className="gamepulse-delete-btn"> Delete Game <Trash size={18}/> </button>
    </form>
  )
}
