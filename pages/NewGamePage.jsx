import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Plus } from "lucide-react";
import { backendAPI } from "../libs/var.js";
import "../style/NewGamePage.css";
import { useEffect } from "react";

export default function NewGamePage() {
  const navigate = useNavigate();

  const [fields, setFields] = useState({
    name: "",
    description: "",
    price: "",
    categoryId: 0,
  });

  const [categories, setCategories] = useState([])

  useEffect(() => {
    async function fetchCategories() {
      const response = await fetch(`${backendAPI}categories`);
      const data = await response.json();
      setCategories(data);
    }

    fetchCategories()
  }, []);

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const payload = {
        name: fields.name.trim(),
        description: fields.description.trim(),
        price: parseFloat(fields.price) || 0,
        categoryId: parseInt(fields.categoryId, 10) || 1,
      };

      const response = await fetch(`${backendAPI}games`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        navigate("/games");
      }
    } catch (error) {
      console.error("Errore salvataggio gioco:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="new-game-container">
      {/* Back Navigation */}
      <div>
        <Link to="/games" className="new-game-back">
          <ArrowLeft size={18} aria-hidden="true" />
          <span>Torna al catalogo Games</span>
        </Link>
      </div>

      {/* Form Card */}
      <section className="new-game-card">
        <header className="new-game-header">
          <h1 className="new-game-title">Aggiungi nuovo gioco</h1>
          <p className="new-game-description">
            Compila i campi principali per inserire un nuovo titolo nel catalogo GamePulse.
          </p>
        </header>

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
              <Plus size={18} aria-hidden="true" />
              <span>{isSubmitting ? "Salvataggio..." : "Salva nel catalogo"}</span>
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
