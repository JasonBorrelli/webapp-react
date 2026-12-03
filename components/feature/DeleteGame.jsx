import { Trash } from "lucide-react";
import { backendAPI } from "../../libs/var.js";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";


export default function DeleteGame({ id }) {  
   const navigate = useNavigate()
   async  function handleDelete(e) {
        e.preventDefault();

      
      const hasAccepted = confirm("Sei sicuro di voler eliminare il gioco?"); 
      console.log(hasAccepted)
      if(!hasAccepted) return

      const response = await fetch(`${backendAPI}games/${id}`, 
   {     
    method: "DELETE",        
   })
 if (!response.ok) {
      return {
        success: false,
        message: "Errore durante l'eliminazione",
      };
    }
      navigate ('/games')
      toast.success('Gioco eliminato con successo')

    }




  return (
    <form onSubmit= {handleDelete}>
        <button  className="gamepulse-delete-btn"> Delete Game <Trash size={18}/> </button>
    </form>
  )
}
