import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import axios from "axios";
import URL from "../../utils/consts/Urls";
import { FIELD_GLOSSARY } from "../../utils/consts/ConfigForm";
import Styles from "./Glossaire.module.css";

const UpdateGlossary = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [glossary, setGlossary] = useState({
    term: "",
    def: "",
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [popup, setPopup] = useState(false);

  // Charger les données du terme actuel
  useEffect(() => {
    const fetchGlossaryItem = async () => {
      try {
        const { data } = await axios.get(`${URL.GET_BY_ID_GLOSSARY}/${id}`);
        setGlossary({
          term: data.term || "",
          def: data.def || "",
        });
      } catch (error) {
        console.error("Erreur lors de la récupération du terme:", error.message);
        alert("Impossible de charger les données de ce terme.");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchGlossaryItem();
    }
  }, [id]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setGlossary((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSubmitting(true);
    try {
      const token = localStorage.getItem("access_token");
      const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};
      const firstLetter = glossary.term.trim().charAt(0).toUpperCase();

      const payload = {
        ...glossary,
        letter: firstLetter,
      };

      await axios.put(`${URL.UPDATE_GLOSSARY}/${id}`, payload, config);
      window.scroll(0, 0);
      setPopup(true);
    } catch (error) {
      console.error(error.message);
      alert("Erreur lors de la modification du terme.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <p className="text-center mt-4">Chargement du terme...</p>;

  return (
    <div className={Styles.container}>
      <h1 className={Styles.titlePage}>Modifier le terme</h1>
      
      <form onSubmit={handleSubmit} className={Styles.formContainer}>
        {FIELD_GLOSSARY.map((field) => (
          <div key={field.id} className={Styles.formGroupRow} style={{ width: "100%" }}>
            <label htmlFor={`update-${field.id}`}>{field.label}</label>
            {field.type === "textarea" ? (
              <textarea
                className={Styles.inputForm}
                style={{ width: "80%", borderRadius: "15px", padding: "10px" }}
                id={`update-${field.id}`}
                name={field.name}
                onChange={handleChange}
                value={glossary[field.name]}
                required
              />
            ) : (
              <input
                className={Styles.inputForm}
                style={{ width: "80%", borderRadius: "15px", padding: "10px" }}
                id={`update-${field.id}`}
                name={field.name}
                type={field.type}
                onChange={handleChange}
                value={glossary[field.name]}
                required
              />
            )}
          </div>
        ))}

        <div className="d-flex gap-3 mt-3">
  <button 
    type="submit" 
    className={Styles.buttonForm}
    disabled={submitting}
  >
    {submitting ? "Mise à jour..." : "Mettre à jour le terme"}
  </button>
  <button
    type="button"
    className={Styles.buttonForm}
    onClick={() => navigate("/dashboard/glossaries")}
    disabled={submitting}
  >
    Annuler
  </button>
</div>
      </form>

      {/* Pop-up de confirmation de succès en fin de traitement */}
      {popup && (
        <div className={Styles.popupOverlay}>
          <div className={Styles.popupContent}>
            <h2 style={{ color: "purple" }}>Succès</h2>
            <hr />
            <p>Le terme a bien été mis à jour.</p>
            <button
              className={Styles.btnClosePopup}
              onClick={() => navigate("/dashboard/glossaries")}
            >
              Retour au glossaire
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UpdateGlossary;