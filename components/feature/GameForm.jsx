import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { backendAPI } from "../../libs/var.js";
import "../../style/GameForm.css"
import { useEffect } from "react";
import { useAuth0 } from "@auth0/auth0-react";


export default function GameForm({updateId}) {
    const navigate = useNavigate();
    const {isLoading, isAuthenticated} = useAuth0()

  const [fields, setFields] = useState({
    name: "",
    description: "",
    price: "",
    categoryId: 0,
    image: null,
  });

  const [categories, setCategories] = useState([])
  const [actualImage, setActualImage] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const response = await fetch(`${backendAPI}categories`);
      const data = await response.json();
      setCategories(data);

      if (updateId) {
        const response = await fetch(`${backendAPI}games/${updateId}`)
        const data = await response.json()

        setFields({
        name: data.name,
        description: data.description,
        price: data.price,
        categoryId: data.category.id
        })

   setActualImage(data.image)     
      } else {
        setFields(actual => ({ ...actual, categoryId: data[0].id}) )
      }
      
    }

    fetchData()
  }, [updateId]);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

  const callURL = updateId 
  ? `${backendAPI}games/${updateId}` 
  : `${backendAPI}games` ; 

  const method = updateId ? "PATCH" : "POST";

  const formaData = new FormData();

  for (const key in fields) {
    if (fields[key] !== null) {
      formaData.append(key, fields[key])
    }
  }


    try {
      
      const response = await fetch(callURL, {
       method,
        body: formaData
      });

      const data = await response.json();

      if (response.ok) {
        navigate(`/games/${data.id}`);
      }
    } catch (error) {
      console.error("Errore salvataggio gioco:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isLoading && !isAuthenticated) {
    navigate('/*')
  } 

  return (
     
      <section className="new-game-card">

        <form onSubmit={handleSubmit} className="new-game-form">
          {/* Title */}
          <div className="Form-field">
            <label htmlFor="title" className="form-label">
              Titolo del Gioco
            </label>
            <input
              id="title"
              type="text"
              required
              placeholder="Es. Hollow Knight: Silksong"
              className="form-control"
              value={fields.name}
              onChange={(e) =>
                setFields((actual) => ({ ...actual, name: e.target.value }))
              }
            />
          </div>

          <div className="form-grid">
            {/* Price */}
            <div className="Form-field">
              <label htmlFor="price" className="form-label">
                Prezzo
              </label>
              <input
                id="price"
                type="number"
                step="0.01"
                min="0"
                required
                placeholder="29.99"
                className="form-control"
                value={fields.price}
                onChange={(e) =>
                  setFields((actual) => ({ ...actual, price: e.target.value }))
                }
              />
            </div>

            {/* Category */}
            <div className="Form-field">
              <label htmlFor="category" className="form-label">
                Genere
              </label>
              <select
                id="category"
                className="form-control form-select"
                value={fields.categoryId}
                onChange={(e) =>
                  setFields((actual) => ({
                    ...actual,
                    categoryId: Number(e.target.value),
                  }))
                }
              >
                <option value={0} disabled>
                  Seleziona genere
                </option>
                {categories.map(cat => (
                  <option key={cat.id} value={cat.id}>
                  {cat.name}
                  </option>
                ))}
                
              </select>
            </div>
          </div>

          {/* Description */}
          <div className="Form-field">
            <label htmlFor="description" className="form-label">
              Descrizione del Gioco
            </label>
            <textarea
              id="description"
              rows={6}
              required
              placeholder="Scrivi una breve descrizione del videogioco..."
              className="form-control"
              value={fields.description}
              onChange={(e) =>
                setFields((actual) => ({
                  ...actual,
                  description: e.target.value,
                }))
              }
            />
          </div>

          {/* Image */}
            <div className="form-image-container">
              <label htmlFor="image" className="form-label">
                Immagine del gioco
              </label>

              <div className="form-image-field">
                {actualImage && (
                  <img
                    className="game-image-preview"
                    src={actualImage.startsWith("blob:") ? actualImage : backendAPI + actualImage}
                    alt={fields.name}
                  />
                )}
                <input
                  type="file"
                  id="image"
                  required={!updateId}
                  className="form-control"
                  accept="image/*"
                  onChange={(e) => {
                    const file = e.target.files[0];
                    setFields((actual) => ({
                      ...actual,
                      image: file,
                    }));
                    if (file) setActualImage(URL.createObjectURL(file));
                  }}
                />
              </div>
            </div>

          {/* Form Actions */}
          <div className="form-actions">
            <Link to="/games" className="btn-secondary">
              Annulla
            </Link>
            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary"
            >
              
              <span>{isSubmitting ? "Salvataggio..." : "Salva nel catalogo"}</span>
            </button>
          </div>
        </form>
      </section>
  )
}
